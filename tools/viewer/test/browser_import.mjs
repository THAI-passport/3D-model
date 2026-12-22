// The import worker in a real browser: every import fixture and every package conformance fixture through dist/import.worker.js,
// the four owner-style Studio 3MFs, the deadline (a worker that never answers), Cancel mid-parse, and the network log.
//   CHROME_PATH=/path/to/chrome PUPPETEER=/path/to/node_modules/puppeteer-core node tools/viewer/test/browser_import.mjs
// Exit 0 = all green. Without CHROME_PATH / PUPPETEER it says so and exits 0 (the node tests cover the same logic in node).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
if (!process.env.CHROME_PATH || !process.env.PUPPETEER) { console.log('browser_import: set CHROME_PATH and PUPPETEER to run (skipped)'); process.exit(0); }
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x'), p = path.join(repo, decodeURIComponent(u.pathname));
  if (!p.startsWith(repo + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const page = await b.newPage();
const requests = [], errors = [];
page.on('request', (r) => requests.push(r.url()));
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`${origin}/tools/viewer/test/import_harness.html`);
await page.waitForFunction(() => window.harness);
const run = (url, o = {}) => page.evaluate((u, oo) => window.harness.open(u, oo), url, o);
let fails = 0;
const check = (name, cond, info) => { if (!cond) { fails++; console.log(`FAIL ${name}: ${JSON.stringify(info).slice(0, 300)}`); } };

const conf = '/tools/buildpack/conformance';
const imp = JSON.parse(fs.readFileSync(path.join(repo, conf, 'expected_import.json'), 'utf8'));
for (const [f, want] of Object.entries(imp)) {
  const s = await run(`${conf}/import/${f}`);
  check(f, !s.internal && (want === 'OK' ? s.ok && s.typed : !s.ok && s.codes.includes(want) && s.meshes === 0), s);
}
// every other file type (conformance/make_models.py), the CAD ones through the engine in vendor/
const models = JSON.parse(fs.readFileSync(path.join(repo, conf, 'expected_models.json'), 'utf8'));
let cadMs = 0;
for (const [f, want] of Object.entries(models)) {
  const s = await run(`${conf}/models/${f}`);
  check(f, !s.internal && (want.kind ? s.ok && s.typed && s.kind === want.kind && s.items === want.parts : !s.ok && s.codes.includes(want.code) && s.meshes === 0), s);
  if (f === 'plate.step') cadMs = s.ms;
}
console.log(`plate.step opened in ${cadMs} ms, engine included`);
const slow = await run(`${conf}/models/plate.step`, { longCeilingMs: 5, again: `${conf}/models/block.obj` });
check('a CAD file past its own time limit is stopped, and the next file opens', slow.thrown === 'TIMEOUT' && slow.again === true, slow);
const exp = JSON.parse(fs.readFileSync(path.join(repo, conf, 'expected.json'), 'utf8'));
for (const [n, want] of Object.entries(exp)) {
  const s = await run(`${conf}/${want === 'VALID' ? 'good' : 'bad'}/${n}.zip`);
  check(n, !s.internal && (want === 'VALID' ? s.ok : !s.ok && s.codes.includes(want)), s);
}
const studio = '/projects/fresnel-300mm-bezel/exports/toolless_twist_lock';
for (const [f, text] of [['a2l_kit_first', true], ['a2l_bezel', true], ['print_a2l', false], ['print_a2l_next', false]]) {
  if (!fs.existsSync(path.join(repo, studio, f + '.3mf'))) continue;
  const s = await run(`${studio}/${f}.3mf`);
  check(f, s.ok && s.ms < 10000 && s.warnings.includes('TEXT_OBJECT') === text && s.plates >= 2, s);
  if (f === 'a2l_kit_first') console.log(`a2l_kit_first.3mf (3.5 MB) opened in the worker in ${s.ms} ms, ${s.meshes} meshes, ${s.items} objects, ${s.plates} plates`);
}
const hang = await run(`${conf}/import/ok.3mf`, { workerUrl: './hang.worker.js', idleMs: 300, again: `${conf}/import/ok.3mf` });
check('deadline: a worker that never answers is stopped', hang.thrown === 'TIMEOUT' && hang.ms < 2000, hang);
const cut = await run(`${studio}/a2l_kit_first.3mf`, { cancelAfterMs: 50, again: `${conf}/import/ok.3mf` });
check('cancel mid-parse stops it and the next file still opens', cut.thrown === 'CANCELLED' && cut.again === true, cut);
check('a string from a file never ran as code', (await page.evaluate(() => window.flag)) === false, null);
const foreign = requests.filter((u) => !u.startsWith(origin + '/'));
check('no request leaves the page origin', foreign.length === 0, foreign);
check('no console or page errors', errors.length === 0, errors);
console.log(`browser_import: ${Object.keys(imp).length + Object.keys(models).length + Object.keys(exp).length + 8} checks, ${fails} failed, ${requests.length} same-origin requests`);
await b.close(); server.close();
process.exit(fails ? 1 : 0);
