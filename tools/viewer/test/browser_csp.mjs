// The viewer page as shipped, under its strict Content-Security-Policy (sent as a header too), in a real browser:
//   - the built-in project loads with zero policy violations and no request off this origin;
//   - a slicer file (the owner's a2l_kit_first.3mf, if present) and the toy build package open through the file input, at 390, 820
//     and 1440 px, with the File card, My files and the printer picker working;
//   - the package whose every string is markup opens as plain text: no element from it, no dialog, nothing ran;
//   - a broken file is refused with its error code shown, and the page still works;
//   - ?data= pointing at another site never fetches it (on 127.0.0.1 the page allows it, so the policy's connect-src is what stops it).
//   CHROME_PATH=/path/to/chrome PUPPETEER=/path/to/node_modules/puppeteer-core node tools/viewer/test/browser_csp.mjs [shots-dir]
// Exit 0 = all green. Without CHROME_PATH / PUPPETEER it says so and exits 0.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { ball, stl } from '../samples/shapes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
if (!process.env.CHROME_PATH || !process.env.PUPPETEER) { console.log('browser_csp: set CHROME_PATH and PUPPETEER to run (skipped)'); process.exit(0); }
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
const shots = process.argv[2] || null;
if (shots) fs.mkdirSync(shots, { recursive: true });

const html = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8');
const CSP = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i)[1];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x'), p = path.join(repo, decodeURIComponent(u.pathname));
  if (!p.startsWith(repo + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Content-Security-Policy': CSP });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const viewerUrl = `${origin}/tools/viewer/index.html`;
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });

let fails = 0;
const check = (name, cond, info) => { if (!cond) { fails++; console.log(`FAIL ${name}: ${JSON.stringify(info ?? null).slice(0, 400)}`); } else console.log(`ok   ${name}`); };

async function newPage(width) {
  const page = await b.newPage();
  await page.setViewport({ width, height: width < 600 ? 844 : 900, deviceScaleFactor: 1, isMobile: width < 600, hasTouch: width < 600 });
  const log = { requests: [], errors: [], dialogs: [] };
  page.on('request', (r) => log.requests.push(r.url()));
  page.on('pageerror', (e) => log.errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') log.errors.push(m.text()); });
  page.on('dialog', (d) => { log.dialogs.push(d.message()); d.dismiss(); });
  await page.evaluateOnNewDocument(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
  });
  return { page, log };
}
const ready = (page) => page.waitForFunction(() => window.__viewer && document.querySelector('#loading')?.hidden, { timeout: 30000 });
async function openFile(page, file) {
  const before = await page.evaluate(() => window.__viewer.mem);
  await page.evaluate(() => { window.__viewer.__opened = null; });
  const input = await page.$('input[type=file]');
  await input.uploadFile(file);
  await page.waitForFunction((prev) => (window.__viewer.mem && window.__viewer.mem !== prev && document.querySelector('#loading').hidden)
    || document.querySelector('#loading.error:not([hidden])'), { timeout: 30000 }, before ?? null);
  return page.evaluate(() => ({ ok: !document.querySelector('#loading.error:not([hidden])'), title: document.querySelector('#title')?.textContent,
    err: [...document.querySelectorAll('#loading .errs code')].map((c) => c.textContent) }));
}
const studio = path.join(repo, 'projects/fresnel-300mm-bezel/exports/toolless_twist_lock/a2l_kit_first.3mf');
const toy = path.join(repo, 'tools/buildpack/examples/toy_assembly.buildpack.zip');
const xss = path.join(repo, 'tools/buildpack/conformance/import/package_xss_strings.zip');
const bad = path.join(repo, 'tools/buildpack/conformance/bad/bad_crc.zip');

for (const width of [1440, 390]) {   // no project named: an empty start that opens a file, never somebody's model
  const { page, log } = await newPage(width);
  await page.goto(viewerUrl);
  await page.waitForSelector('#loading .dropzone', { timeout: 15000 }).catch(() => {});
  const e = await page.evaluate(() => ({ zone: !!document.querySelector('#loading .dropzone'), data: Object.keys(window.__viewer.data).length,
    tabs: [...document.querySelectorAll('button[data-view]')].filter((x) => x.offsetParent).length, wide: document.documentElement.scrollWidth <= innerWidth }));
  check(`${width}px: the bare viewer starts empty, without tabs`, e.zone && e.data === 0 && e.tabs === 0 && e.wide, e);
  if (shots) await page.screenshot({ path: path.join(shots, `empty_${width}.png`) });
  const x = await openFile(page, bad);
  await page.evaluate(() => [...document.querySelectorAll('#loading button')].find((b) => b.textContent === 'Close')?.click());
  check(`${width}px: closing a refused file returns to the drop area`, !x.ok && (await page.evaluate(() => !!document.querySelector('#loading:not([hidden]) .dropzone'))), x);
  const o = await openFile(page, toy);
  const t = await page.evaluate(() => [...document.querySelectorAll('button[data-view]')].filter((q) => q.offsetParent).length);
  check(`${width}px: a file opens from the empty start and the tabs appear`, o.ok && t >= 3, { o, t });
  check(`${width}px: the import worker is requested with the build hash`, log.requests.some((u) => /import\.worker\.js\?v=[0-9a-f]{12}$/.test(u)), log.requests.filter((u) => /worker/.test(u)));
  check(`${width}px: empty start, no script errors`, log.errors.length === 0, log.errors);
  await page.close();
}

for (const width of [1440, 820, 390]) {
  const { page, log } = await newPage(width);
  await page.goto(`${viewerUrl}?project=fresnel-300mm-bezel#v=assembly&m=A`);
  await ready(page);
  check(`${width}px: built-in project loads under the policy`, (await page.evaluate(() => Object.keys(window.__viewer.data).length)) > 0);
  if (shots) await page.screenshot({ path: path.join(shots, `builtin_${width}.png`) });

  const file = fs.existsSync(studio) ? studio : toy;
  const s = await openFile(page, file);
  check(`${width}px: ${path.basename(file)} opens through the file input, titled by its name`, s.ok && s.title === path.basename(file), s);
  await new Promise((r) => setTimeout(r, 400));
  if (shots) await page.screenshot({ path: path.join(shots, `opened_${width}.png`) });

  await page.evaluate(() => document.querySelector('[data-view=checks]:not([hidden])')?.click());
  await page.waitForFunction(() => /CAD only|Not checked by this viewer/.test(document.body.innerText), { timeout: 5000 }).catch(() => {});
  const card = await page.evaluate(() => document.body.innerText);
  check(`${width}px: the File card shows the honesty lines`, /Not checked by this viewer/.test(card), card.slice(0, 200));
  if (shots) await page.screenshot({ path: path.join(shots, `file_card_${width}.png`) });

  if (width === 1440) {
    const t = await openFile(page, toy);
    check('toy build package opens with steps (assembly tab)', t.ok && (await page.evaluate(() => !!window.__viewer.mem.man)), t);
    await page.evaluate(() => document.querySelector('#subtitle button')?.click());
    await page.waitForSelector('dialog[open]', { timeout: 5000 }).catch(() => {});
    const pr = await page.evaluate(() => { const d = document.querySelector('dialog[open]'); return d ? d.innerText : ''; });
    check('printer picker lists the printers and a custom size', /Bambu Lab/.test(pr) && /Prusa/.test(pr) && /Another size/.test(pr), pr.slice(0, 300));
    if (shots) await page.screenshot({ path: path.join(shots, 'printer_picker_1440.png') });
    await page.keyboard.press('Escape');

    await page.click('#btnFiles');
    await page.waitForFunction(() => document.querySelectorAll('#filesDlg[open] .frow').length >= 2, { timeout: 5000 }).catch(() => {});
    const n = await page.evaluate(() => document.querySelectorAll('#filesDlg[open] .frow').length);
    check('My files keeps the opened files', n >= 2, n);
    if (shots) await page.screenshot({ path: path.join(shots, 'my_files_1440.png') });
    await page.keyboard.press('Escape');

    const x = await openFile(page, xss);
    await new Promise((r) => setTimeout(r, 300));
    const inj = await page.evaluate(() => ({ img: document.querySelectorAll('img[src="x"]').length, scripts: [...document.scripts].map((s) => s.src),
      shown: document.body.innerText.includes('<img src=x') || JSON.stringify(window.__viewer.mem.man || {}).includes('<img') }));
    check('markup strings open as plain text: no element, no script, no dialog', x.ok && inj.img === 0 && inj.scripts.every((u) => u.startsWith(origin + '/tools/viewer/dist/')) && inj.shown && !log.dialogs.length, { x, inj, d: log.dialogs });

    const e = await openFile(page, bad);
    check('a broken package is refused with its error code', !e.ok && e.err.includes('ZIP_CRC'), e);
    await page.evaluate(() => [...document.querySelectorAll('#loading button')].find((b) => b.textContent === 'Close')?.click());
    const again = await openFile(page, toy);
    check('the page still opens a file after a refusal', again.ok, again);
  }
  const csp = await page.evaluate(() => window.__csp);
  check(`${width}px: zero policy violations`, csp.length === 0, csp);
  const foreign = log.requests.filter((u) => !u.startsWith(origin + '/') && !u.startsWith('blob:') && !u.startsWith('data:'));
  check(`${width}px: no request left this origin`, foreign.length === 0, foreign);
  check(`${width}px: no script errors`, log.errors.filter((x) => !/favicon/.test(x)).length === 0, log.errors);
  await page.close();
}

{   // a phone: the model gets the screen, the tools are few and named, every side is one tap away, and files never mix
  const { page, log } = await newPage(390);
  await page.goto(`${viewerUrl}?sample=moon-garden`);
  await ready(page);
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const settled = () => page.waitForFunction(() => !window.__viewer.stage.glide, { timeout: 15000 });      // a busy machine draws the turn slowly: wait for its end, not for a time
  await pause(300);
  const m = await page.evaluate(() => {
    const seen = (q) => [...document.querySelectorAll(q)].filter((e) => e.offsetParent && getComputedStyle(e).visibility === 'visible');
    const S = window.__viewer, st = S.stage, a = S.data.A.asm, box = a.boundsOf(a.shownIds()), pts = [];
    for (let k = 0; k < 8; k++) pts.push(st.project([0, 1, 2].map((i) => (k >> i & 1 ? box.hi[i] : box.lo[i]))));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    return { title: document.querySelector('#title').textContent, stage: st.host.clientHeight / innerHeight, tools: seen('#toolbar .tool').map((b) => b.innerText.trim()), dock: seen('#dock').length, tabs: seen('#tabbar').length, right: seen('#right').length,
      sum: document.querySelector('#sheetBtn').innerText, fills: (Math.max(...xs) - Math.min(...xs)) / st.host.clientWidth, inside: Math.min(...xs, ...ys) >= 0 && Math.max(...xs) <= st.host.clientWidth && Math.max(...ys) <= st.host.clientHeight,
      meshes: new Set([...a.objs.values()].map((o) => o.mesh.geometry.uuid)).size, objects: a.objs.size, small: seen('button').filter((b) => !b.closest('#cube')).filter((b) => b.getBoundingClientRect().height < 40).map((b) => b.className + b.id) };
  });
  check('phone: a sample opens by its name, on over 70% of the screen height, without a timeline or an open panel', m.title === 'Moon Garden' && m.stage > 0.7 && !m.dock && !m.right, m);
  check('phone: two named tools beside the size, no tabs for a single model', m.tools.join() === 'Fit,Tools' && !m.tabs && /155 × 16[12] × 29 mm/.test(m.sum), m);
  check('phone: the model fills the width and stays inside', m.fills > 0.6 && m.inside, m);
  check('phone: copies share their mesh (34 objects, 3 meshes)', m.objects === 34 && m.meshes === 3, m);
  check('phone: no button is under 40 px tall', m.small.length === 0, m.small);
  if (shots) await page.screenshot({ path: path.join(shots, 'phone_model.png') });
  const face = await page.evaluate(() => { const r = document.querySelector('.cf-right').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await page.touchscreen.tap(...face); await settled();
  const az = await page.evaluate(() => window.__viewer.stage.view());
  check('phone: a tap on the cube looks from that side', Math.abs(az.az - 90) < 0.5 && Math.abs(az.el) < 0.5, az);
  for (const [name, a, e] of [['Top', 0, 89.9], ['Back', 180, 0]]) {
    await page.tap('[data-tool=more]');
    await page.evaluate(() => [...document.querySelectorAll('.popover .btn')].find((b) => b.innerText.trim() === 'Views').click());
    await page.evaluate((n) => [...document.querySelectorAll('.popover .btn')].find((b) => b.textContent === n).click(), name); await settled();
    const v = await page.evaluate(() => window.__viewer.stage.view());
    check(`phone: Views, ${name}`, Math.abs(Math.abs(v.az) - a) < 0.5 && Math.abs(v.el - e) < 0.5, v);
    await page.touchscreen.tap(100, 150); await pause(100);
  }
  await page.tap('#sheetBtn'); await pause(400);
  check('phone: the details bar opens the panel', await page.evaluate(() => getComputedStyle(document.querySelector('#right')).visibility === 'visible' && /Volume/.test(document.querySelector('#right').innerText)));
  await page.tap('#sheetBtn');
  // two STLs in a row have the same mesh id: the second must draw its own shape, and the first must be gone from the graphics memory
  const wide = () => page.evaluate(() => { const o = [...window.__viewer.data.A.asm.objs.values()][0], p = o.mesh.geometry.attributes.position.array; let hi = -1e9, lo = 1e9; for (let i = 0; i < p.length; i += 3) { hi = Math.max(hi, p[i]); lo = Math.min(lo, p[i]); } return { w: hi - lo, geos: window.__viewer.stage.renderer.info.memory.geometries }; });
  check('phone: the address names the sample', new URL(page.url()).search === '?sample=moon-garden', page.url());
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'two-'));
  fs.writeFileSync(path.join(dir, 'a.stl'), stl(ball(2000, 10))); fs.writeFileSync(path.join(dir, 'b.stl'), stl(ball(2000, 50)));
  await openFile(page, path.join(dir, 'a.stl')); await pause(200); const w1 = await wide();
  await openFile(page, path.join(dir, 'b.stl')); await pause(200); const w2 = await wide();
  fs.rmSync(dir, { recursive: true, force: true });
  check('a second STL draws its own shape, and the first is freed', w2.w > 4 * w1.w && w2.geos <= w1.geos, { w1, w2 });
  await page.waitForFunction(() => /\?file=/.test(location.search), { timeout: 5000 }).catch(() => {});
  await page.reload(); await page.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden, { timeout: 15000 }).catch(() => {});
  check('a page the phone reloads brings the open file back', (await page.evaluate(() => document.querySelector('#title').textContent)) === 'b.stl' && Math.abs((await wide()).w - w2.w) < 0.01, page.url());
  await page.goto(`${viewerUrl}?sample=${encodeURIComponent('../../../projects')}`);
  await page.waitForSelector('#loading .dropzone', { timeout: 5000 }).catch(() => {});
  check('an unknown ?sample= shows the empty start and fetches nothing', (await page.evaluate(() => !!document.querySelector('#loading .dropzone'))) && !log.requests.some((u) => /samples\/.*projects/.test(u)));
  // the printer: search, pick, and a plain answer for a model that is too big, then for one that is not
  await page.goto(`${viewerUrl}?sample=moon-garden`); await ready(page);
  const pick = async (q) => { await page.evaluate(() => window.__viewer.impUI.pickPrinter()); await page.waitForSelector('.pfind'); await page.type('.pfind', q); await page.evaluate(() => document.querySelector('.pgroups .btn').click()); await pause(700); return page.evaluate(() => ({ bar: document.querySelector('#sheetBtn').innerText, card: document.querySelector('.card.fit').textContent, toast: document.querySelector('#toasts').innerText })); };
  const f1 = await pick('sovol zero'), f2 = await pick('a1 mini');
  check('phone: a printer that is too small says by what', /Every part fits the Sovol Zero, but not in this arrangement/.test(f1.toast) && /Check fit/.test(f1.bar), f1);
  check('phone: a printer that is large enough says so, and is remembered', /Every part fits the Bambu Lab A1 mini\./.test(f2.card) && /34 objects/.test(f2.bar), f2);
  check('phone: no script errors, no policy violations', log.errors.length === 0 && (await page.evaluate(() => window.__csp.length)) === 0, log.errors);
  await page.close();
}

{   // ?data= at another site: the policy stops the fetch (the page itself allows it only because it runs on 127.0.0.1)
  const { page, log } = await newPage(1440);
  await page.goto(`${viewerUrl}?data=${encodeURIComponent('https://other.example/viewer')}&project=fresnel-300mm-bezel`);
  await ready(page);
  const csp = await page.evaluate(() => window.__csp);
  const got = log.requests.filter((u) => u.includes('other.example'));
  check('?data= at another site is blocked by connect-src and the built-in data still loads',
    csp.some((v) => /connect-src/.test(v) && /other\.example/.test(v)) && (await page.evaluate(() => Object.keys(window.__viewer.data).length)) > 0, { csp, got });
  await page.close();
}

await b.close(); server.close();
console.log(fails ? `browser_csp: ${fails} failed` : 'browser_csp: all checks passed');
process.exit(fails ? 1 : 0);
