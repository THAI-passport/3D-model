// samples/make_samples.mjs - writes the sample shapes the viewer and the site show: <id>.3mf and samples.json (names and one-line texts).
//   node tools/viewer/samples/make_samples.mjs [--pictures]     (--pictures also makes <id>.webp; needs CHROME_PATH and PUPPETEER)
// A sample opens by id only: /viewer/?sample=<id>. To add one, add it here and run this again. Never print-tested: say nothing else.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { ball, vase, threemf } from './shapes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const golden = Math.PI * (3 - Math.sqrt(5));
/** seats on a sunflower spiral, k = from .. to-1, `gap` mm apart */
const spiral = (from, to, gap) => Array.from({ length: to - from }, (_, i) => { const k = from + i, r = gap * Math.sqrt(k); return [r * Math.cos(k * golden), r * Math.sin(k * golden)]; });
const pits = (n) => (a, b) => { let s = 0; for (let k = 0; k < n; k++) { const pa = Math.acos(1 - (2 * (k + 0.5)) / n), pb = k * golden, c = Math.cos(a) * Math.cos(pa) + Math.sin(a) * Math.sin(pa) * Math.cos(b - pb), d = Math.acos(Math.min(1, Math.max(-1, c))) / (0.2 + 0.12 * ((k * 7) % 3)); if (d < 1) s -= 0.07 * (1 - d * d); } return s; };

const SAMPLES = [
  { id: 'dune-sphere', title: 'Dune Sphere', text: 'A palm-sized ball combed with wind ripples. Turn it to watch the ridges catch the light.',
    objects: [{ name: 'Dune Sphere', mesh: ball(26000, 40, (a, b) => 0.045 * Math.sin(11 * a + 5 * b + 0.8 * Math.sin(3 * b))), at: [[0, 0]] }] },
  { id: 'helix-vase', title: 'Helix Vase', text: 'A seven-lobed vase that twists a third of a turn as it climbs. Use Section to see its wall.',
    objects: [{ name: 'Helix Vase', mesh: vase(), at: [[0, 0]] }] },
  { id: 'moon-garden', title: 'Moon Garden', text: 'Thirty-four cratered moons in three sizes, set out like sunflower seeds. Tap one to pick it out.',
    objects: [{ name: 'Full moon', mesh: ball(9000, 15, pits(22)), at: [[0, 0]] }, { name: 'Harvest moon', mesh: ball(5000, 9, pits(16), 0.8), at: spiral(5, 17, 13) }, { name: 'New moon', mesh: ball(2600, 5.5, pits(11), 0.7), at: spiral(17, 38, 13) }] },
];
for (const s of SAMPLES) { const b = threemf(s.objects); fs.writeFileSync(path.join(here, s.id + '.3mf'), b); console.log(`${s.id}.3mf ${b.length} B`); }
fs.writeFileSync(path.join(here, 'samples.json'), JSON.stringify({ generated_from: 'tools/viewer/samples/make_samples.mjs', samples: SAMPLES.map(({ id, title, text }) => ({ id, title, text })) }, null, 1) + '\n');

if (process.argv.includes('--pictures')) {
  const viewer = path.resolve(here, '..'), puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2' };
  const server = http.createServer((q, r) => { const p = path.join(viewer, new URL(q.url, 'http://x').pathname); if (!p.startsWith(viewer) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const page = await b.newPage();
  await page.setViewport({ width: 1200, height: 720 });
  for (const s of SAMPLES) {
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html?sample=${s.id}`);
    await page.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden);
    // the model alone on a see-through ground, 4:3, at 640 x 480
    const url = await page.evaluate(async () => {
      const S = window.__viewer, st = S.stage, a = S.data.A.asm;
      a.root.children.find((c) => c.type === 'GridHelper').visible = false;
      Object.assign(st.host.style, { inset: 'auto', width: '640px', height: '480px' });
      await new Promise((r) => setTimeout(r, 300));
      a.fit(); await new Promise((r) => setTimeout(r, 900));
      const img = new Image(); img.src = st.snapshot(); await img.decode();
      const c = document.createElement('canvas'); c.width = 640; c.height = 480; c.getContext('2d').drawImage(img, 0, 0, 640, 480);
      return c.toDataURL('image/webp', 0.86);
    });
    fs.writeFileSync(path.join(here, s.id + '.webp'), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); server.close();
}
