// Real headless Chrome checks for the interactive Demo tab & home.html across desktop (1440), tablet (820), phone (390) and
// narrow phone (288 px): launches Spin Battle tops, verifies live RPM / trail / zero overflow / zero console errors, checks that
// projects without a demo keep the Demo tab hidden, and optionally writes screenshots to argv[2].
//   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/browser_demo.mjs [screenshot_dir]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const shots = process.argv[2] ? path.resolve(process.argv[2]) : null;
if (!process.env.CHROME_PATH || !process.env.PUPPETEER) { console.log('SKIP browser_demo: set CHROME_PATH and PUPPETEER'); process.exit(0); }
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/octet-stream' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  let p = path.join(repo, u);
  if (p.endsWith('/')) p += 'index.html';
  if (!p.startsWith(repo) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; }
  const head = { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' };
  if (u.endsWith('/index.html') || u.endsWith('/home.html')) {
    head['Content-Security-Policy'] = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
  }
  r.writeHead(200, head);
  fs.createReadStream(p).pipe(r);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });

let failed = 0;
const errors = [];
const check = (name, ok, info) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ': ' + JSON.stringify(info)}`); if (!ok) failed++; };
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const open = async (w, h, phone) => {
  const p = await browser.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  return p;
};

try {
  // 1. home.html: Spin Battle shows "Try interactive demo", print hours, zero 404 zip links
  {
    const p = await open(1440, 900, false);
    await p.goto(`${origin}/tools/viewer/home.html`);
    await p.waitForSelector('.h-proj', { timeout: 10000 });
    const info = await p.evaluate(() => {
      const cards = [...document.querySelectorAll('.h-proj')].map((c) => ({
        title: c.querySelector('h3')?.textContent,
        demoLink: !!c.querySelector('a[href*="#v=demo"]'),
        zipLink: !!c.querySelector('a[download]'),
        text: c.innerText,
      }));
      return { cards, wide: document.documentElement.scrollWidth - innerWidth };
    });
    const sb = info.cards.find((c) => c.title === 'Spin Battle');
    const fr = info.cards.find((c) => /Fresnel/.test(c.title));
    check('home.html: Spin Battle has Try interactive demo and no broken zip', sb?.demoLink && !sb?.zipLink && /1\.6 h/.test(sb?.text || ''), sb);
    check('home.html: Fresnel has no Demo link', fr && !fr.demoLink, fr);
    check('home.html: no horizontal overflow', info.wide <= 0, info.wide);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, 'home_1440.png') }); }
    await p.close();
  }

  // 2. Fresnel bezel (no demo): Demo tab stays hidden
  {
    const p = await open(1440, 900, false);
    await p.goto(`${origin}/tools/viewer/index.html?project=fresnel-300mm-bezel#v=assembly`);
    await p.waitForFunction(() => window.__viewer?.view === 'assembly' && document.querySelector('#loading').hidden, { timeout: 15000, polling: 100 });
    const demoHidden = await p.evaluate(() => [...document.querySelectorAll('button[data-view=demo]')].every((b) => b.hidden));
    check('Fresnel project hides Demo tab', demoHidden, demoHidden);
    await p.close();
  }

  // 3. Spin Battle Demo across 1440, 820, 390, and 288 px
  for (const [w, h, phone] of [[1440, 900, false], [820, 1100, true], [390, 780, true], [288, 560, true]]) {
    const p = await open(w, h, phone);
    await p.goto(`${origin}/tools/viewer/index.html?project=spin-battle#v=demo`);
    await p.waitForFunction(() => window.__viewer?.view === 'demo' && window.__viewer.data.A?.dmv?.ready && document.querySelector('#loading').hidden, { timeout: 15000, polling: 100 });
    await pause(250);
    const before = await p.evaluate(() => {
      const demoTab = [...document.querySelectorAll('button[data-view=demo]')].find((b) => !b.hidden && b.offsetParent);
      const launch = document.querySelector('#btnDemoLaunch');
      const r = launch?.getBoundingClientRect();
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        tabSelected: demoTab?.getAttribute('aria-selected'),
        launchOnFirstScreen: !!(r && r.bottom <= innerHeight && r.right <= innerWidth && r.width > 40),
        rpmText: document.querySelector('#demoRpm')?.textContent,
      };
    });
    check(`${w}px Demo ready: zero overflow, tab selected, Launch on first screen`, before.wide <= 0 && before.tabSelected === 'true' && before.launchOnFirstScreen, before);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, `demo_ready_${w}.png`) }); }

    // Adjust pull strength and angle through the real UI sliders, then launch!
    await p.evaluate(() => {
      const ui = window.__viewer.demoUI;
      ui.sliders.get('pull_speed')?.set(1.45);
      ui.sliders.get('launch_angle')?.set(9);
      ui.sliders.get('launch_dir')?.set(30);
    });
    await p.click('#btnDemoLaunch');
    await p.waitForFunction(() => window.__viewer.data.A.dmv.sim.phase === 'free' && window.__viewer.data.A.dmv.sim.active[0]?.trail.length >= 2, { timeout: 10000, polling: 100 });
    await pause(350);
    const after = await p.evaluate(() => {
      const sim = window.__viewer.data.A.dmv.sim, b = sim.active[0];
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        phase: b?.phase, rpm: Math.round(b?.rpm || 0), trail: b?.trail.length || 0,
        rpmLabel: document.querySelector('#demoRpm')?.textContent,
        canAnother: !document.querySelector('#btnDemoAnother')?.hidden,
      };
    });
    check(`${w}px Demo launched: top spinning (${after.rpm} rpm, ${after.trail} trail pts) and zero overflow`,
      after.wide <= 0 && after.phase === 'spinning' && after.rpm > 600 && after.trail >= 2, after);
    if (shots) await p.screenshot({ path: path.join(shots, `demo_spin_${w}.png`) });

    if (w === 1440 && after.canAnother) {
      await p.click('#btnDemoAnother');
      await pause(150);
      await p.click('#btnDemoLaunch');
      await p.waitForFunction(() => window.__viewer.data.A.dmv.sim.active.length === 2, { timeout: 10000, polling: 100 });
      await pause(300);
      const count = await p.evaluate(() => window.__viewer.data.A.dmv.sim.active.length);
      check('1440px Demo multi-top battle: 2 tops spinning simultaneously', count === 2, count);
      if (shots) await p.screenshot({ path: path.join(shots, 'demo_battle_1440.png') });
    }
    if (phone && w === 288) {
      await p.click('#sheetBtn');
      await pause(250);
      const sheet = await p.evaluate(() => ({ open: document.body.classList.contains('sheet-open'), wide: document.documentElement.scrollWidth - innerWidth }));
      check('288px Demo details sheet opens with zero horizontal overflow', sheet.open && sheet.wide <= 0, sheet);
      if (shots) await p.screenshot({ path: path.join(shots, 'demo_sheet_288.png') });
    }
    await p.close();
  }

  check('zero console or page errors across all viewports', errors.length === 0, errors);
} finally {
  await browser.close();
  server.close();
}
console.log(failed ? `browser_demo: ${failed} FAILED` : 'browser_demo: all checks passed');
process.exit(failed ? 1 : 0);
