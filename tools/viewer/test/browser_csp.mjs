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
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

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
  await page.evaluate(() => [...document.querySelectorAll('#loading button')].pop()?.click());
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
    check('printer picker lists the printers and a custom size', /A2L/.test(pr) && /Another size/.test(pr), pr.slice(0, 300));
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
    await page.evaluate(() => [...document.querySelectorAll('#loading button')].pop()?.click());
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
