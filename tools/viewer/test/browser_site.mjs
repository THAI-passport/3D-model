// The built site (site/dist) in a real browser, with the headers of site/public/_headers: the live shape on the home page, a file opened
// straight from there, the viewer without a connection, a file handed over by Android's Share. Build the site first.
//   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/browser_site.mjs [screenshot folder]
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { ball, stl } from '../samples/shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../site/dist'), shots = process.argv[2];
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const rules = []; for (const l of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) { if (/^\//.test(l)) rules.push([l.trim().replace(/\*$/, ''), l.trim().endsWith('*'), {}]); else if (/^\s+\S/.test(l)) { const i = l.indexOf(':'); rules.at(-1)[2][l.slice(0, i).trim()] = l.slice(i + 1).trim(); } }
const server = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  let p = path.join(root, u); if (p.endsWith('/')) p += 'index.html';
  if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; }
  const head = { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' };
  for (const [pre, star, h] of rules) if (star ? u.startsWith(pre) : u === pre) Object.assign(head, h);
  r.writeHead(200, head); fs.createReadStream(p).pipe(r);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;      // localhost counts as secure: service workers run
let failed = 0;
const check = (name, ok, info) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ': ' + JSON.stringify(info)}`); if (!ok) failed++; };
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const errors = [];
const open = async (w, h, phone) => { const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone }); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text())); return p; };
const live = (p) => p.waitForSelector('.s-demo iframe.ready', { timeout: 20000 });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const model = (p) => p.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden, { timeout: 20000 });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
try {
  for (const [w, h, phone] of [[1440, 900, false], [820, 1100, true], [390, 780, true]]) {
    const p = await open(w, h, phone);
    await p.goto(origin + '/'); await live(p); await pause(700);
    const r = await p.evaluate(() => { const v = document.querySelector('.s-demo-view').getBoundingClientRect(); return { top: v.top, seen: (Math.min(innerHeight, v.bottom) - v.top) / v.height, wide: document.documentElement.scrollWidth - innerWidth }; });
    check(`${w}px: the live shape is on the first screen and nothing runs off the side`, r.seen > 0.85 && r.wide <= 0, r);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, `home_${w}.png`) }); await p.screenshot({ path: path.join(shots, `home_${w}_full.png`), fullPage: true }); }
    if (w !== 390) { await p.close(); continue; }
    const frame = () => p.frames().find((f) => /embed=1/.test(f.url()));
    const e = await frame().evaluate(() => ({ chrome: [...document.querySelectorAll('#top, #toolbar, #tabbar, #sheetBtn, #cube, #right')].filter((x) => getComputedStyle(x).display !== 'none').map((x) => x.id), touch: getComputedStyle(document.querySelector('#stage canvas')).touchAction, zoom: window.__viewer.stage.controls.enableZoom }));
    check('the shape is alone in its frame, and a drag up or down still scrolls the page', !e.chrome.length && e.touch === 'pan-y' && !e.zoom, e);
    const before = await p.evaluate(() => history.length);
    await p.evaluate(() => document.querySelector('[data-sample=helix-vase]').click()); await pause(200); await live(p);
    check('another shape: shown, and the back button still leaves the page', (await frame().evaluate(() => document.querySelector('#title').textContent)) === 'Helix Vase' && (await p.evaluate(() => history.length)) === before);
    // open a file from the home page
    const f = path.join(dir, 'pebble.stl'); fs.writeFileSync(f, stl(ball(2000, 12)));
    const [ch] = await Promise.all([p.waitForFileChooser(), p.evaluate(() => document.querySelector('.s-home [data-pick]').click())]);
    await ch.accept([f]); await p.waitForFunction(() => location.pathname === '/viewer/', { timeout: 10000 }); await model(p); await pause(300);
    check('a file picked on the home page opens in the viewer', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'pebble.stl' && /^\?file=[^&]+$/.test(new URL(p.url()).search), p.url());
    // Android's Share: the phone posts the file to /viewer/share/, the service worker keeps and opens it
    await p.waitForFunction(() => navigator.serviceWorker.controller, { timeout: 15000 });
    const post = (name, text) => p.evaluate(async (n, t) => { const d = new FormData(); d.append('file', new File([Uint8Array.from(atob(t), (c) => c.charCodeAt(0))], n)); return (await fetch('/viewer/share/', { method: 'POST', body: d })).url; }, name, Buffer.from(text).toString('base64'));
    await p.goto(await post('shared.stl', stl(ball(1200, 30)))); await model(p);
    check('a file shared from another app opens', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'shared.stl', p.url());
    const kept = () => p.evaluate(async () => new Promise((r) => { const q = indexedDB.open('viewer-files', 1); q.onsuccess = () => { const g = q.result.transaction('meta').objectStore('meta').getAll(); g.onsuccess = () => r(g.result.map((x) => x.name + ':' + x.kind).sort()); }; }));
    await p.goto(await post('junk.stl', 'not a model')); await p.waitForSelector('#loading.error:not([hidden])', { timeout: 15000 });
    check('a shared file that cannot be read says so and is not kept', JSON.stringify(await kept()) === JSON.stringify(['pebble.stl:stl', 'shared.stl:stl']), await kept());
    // no connection
    const n = errors.length;
    server.closeAllConnections(); await new Promise((r) => server.close(r));
    await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone', { timeout: 10000 });
    const input = await p.$('input[type=file]'); await input.uploadFile(f); await model(p);
    check('without a connection the viewer still starts and opens a file', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'pebble.stl');
    errors.length = n;
  }
  const m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest')));
  check('the manifest: start, icons and share target exist', m.icons.every((i) => fs.existsSync(path.join(root, i.src))) && m.share_target.action === '/viewer/share/');
  check('no script errors, no policy violations', !errors.length, errors);
} catch (e) { check('the run finished', false, e.message + ' ' + JSON.stringify(errors)); }
await b.close(); server.close(); fs.rmSync(dir, { recursive: true, force: true });
console.log(failed ? `browser_site: ${failed} failed` : 'browser_site: all checks passed'); process.exit(failed ? 1 : 0);
