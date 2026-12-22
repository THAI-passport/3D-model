// How the viewer copes with heavy files on a phone: a 390 x 844 touch page at 3x, main thread and import worker slowed down.
//   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/phone_bench.mjs [--slow 4] [--shots dir]
// For each generated file: ms until it is on screen, the longest main-thread stall, and the renderer process's peak memory. It also
// opens two different STLs in a row and FAILS (exit 1) if the second one draws the first one's shape. Numbers compare builds on one
// machine; they are not a real phone. Without CHROME_PATH / PUPPETEER it says so and exits 0.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { ball, stl, threemf } from '../samples/shapes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../..');
if (!process.env.CHROME_PATH || !process.env.PUPPETEER) { console.log('phone_bench: set CHROME_PATH and PUPPETEER to run (skipped)'); process.exit(0); }
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const SLOW = +arg('--slow', 4), shots = arg('--shots', null);
if (shots) fs.mkdirSync(shots, { recursive: true });

const mf = (mesh, copies) => threemf([{ name: 'ball', mesh, at: Array.from({ length: copies }, (_, k) => [(k % 8) * 40, Math.floor(k / 8) * 40]) }]);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'phone-'));
const put = (name, buf) => { const p = path.join(tmp, name); fs.writeFileSync(p, buf); return p; };
const files = [put('stl_200k.stl', stl(ball(2e5, 40))), put('stl_1m.stl', stl(ball(1e6, 40))), put('mf_500k.3mf', mf(ball(5e5, 40), 1)), put('mf_60_copies.3mf', mf(ball(4e4, 18), 60))];
const small = put('small.stl', stl(ball(2000, 10))), large = put('large.stl', stl(ball(2000, 55)));

// ---- page --------------------------------------------------------------------------------------------------------------------------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer((q, s) => {
  const p = path.join(repo, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!p.startsWith(repo + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/tools/viewer/index.html`;
let bad = 0;
async function session(fn) {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  try {
    const page = await b.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const slow = { worker: 'not slowed' };
    page.on('workercreated', (w) => w.client.send('Emulation.setCPUThrottlingRate', { rate: SLOW }).then(() => { slow.worker = 'slowed'; }, () => {}));
    await page.goto(url);
    await page.waitForSelector('#loading .dropzone');
    await page.emulateCPUThrottling(SLOW);
    const br = await b.target().createCDPSession();
    const pids = (await br.send('SystemInfo.getProcessInfo')).processInfo.filter((p) => p.type === 'renderer').map((p) => p.id);
    const rss = () => Math.max(...execFileSync('ps', ['-o', 'rss=', '-p', pids.join(',')]).toString().trim().split('\n').map(Number)) / 1024;
    await fn(page, rss, slow);
  } finally { await b.close(); }
}
const open = async (page, file) => {
  await page.evaluate(() => {
    window.__stall = 0; let last = performance.now();
    clearInterval(window.__beat); window.__beat = setInterval(() => { const n = performance.now(); window.__stall = Math.max(window.__stall, n - last - 20); last = n; }, 20);
    window.__was = window.__viewer.mem; window.__t0 = performance.now();
  });
  await (await page.$('input[type=file]')).uploadFile(file);
  await page.waitForFunction(() => document.querySelector('#loading.error:not([hidden])') || (window.__viewer.mem && window.__viewer.mem !== window.__was && document.querySelector('#loading').hidden), { timeout: 120000, polling: 20 });
  return page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r({ ms: Math.round(performance.now() - window.__t0), stall: Math.round(window.__stall), err: document.querySelector('#loading.error:not([hidden])')?.innerText || null })))));
};
for (const f of files) await session(async (page, rss, slow) => {
  const base = rss(); let peak = base;
  const iv = setInterval(() => { peak = Math.max(peak, rss()); }, 150);
  const r = await open(page, f);
  await new Promise((x) => setTimeout(x, 600));
  clearInterval(iv);
  console.log(`${path.basename(f).padEnd(18)} ${(fs.statSync(f).size / 1048576).toFixed(1).padStart(5)} MB  on screen ${String(r.ms).padStart(6)} ms  longest stall ${String(r.stall).padStart(5)} ms  peak memory +${Math.round(peak - base)} MB  worker ${slow.worker}${r.err ? '  REFUSED: ' + r.err.slice(0, 160) : ''}`);
  if (r.err) bad++;
  if (shots) await page.screenshot({ path: path.join(shots, path.basename(f) + '.png') });
});
await session(async (page) => {
  const drawn = () => page.evaluate(() => { const o = [...window.__viewer.data.A.asm.objs.values()][0]; o.mesh.geometry.computeBoundingBox(); const b = o.mesh.geometry.boundingBox; return Math.round(b.max.x - b.min.x); });
  await open(page, small); const a = await drawn();
  await open(page, large); const c = await drawn();
  const ok = c > 3 * a;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} a second STL draws its own shape: first ${a} mm wide, second ${c} mm (should be about 5 times wider)`);
});
server.close(); fs.rmSync(tmp, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
