// An opened file plays like the viewer's own data: core/imported.js turns an import result into a manifest + plates, and the same
// engine (anim.js) must then put every part where the viewer puts it from the project's own data folder (within 0.01 mm), for every
// option and every control value. Builds the package with tools/export_buildpack.py into a temp folder (about 10 s).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { importBytes } from '../../buildpack/importer.mjs';
import { inflateRaw } from '../../buildpack/inflate-node.mjs';
import { toViewerData } from '../js/core/imported.js';
import { compile, endState, evalState, poseApply, poseId, samplePose } from '../js/anim.js';
import { workerUrl } from '../js/core/importer.js';
import { num } from '../js/core/expr.js';
import { layDown } from '../js/core/printcheck.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const VD = process.env.VIEWER_DATA;
const skip = !VD ? 'set VIEWER_DATA' : false;

test('samplePose clamps and interpolates', () => {
  const S = [[0, [0, 0, 0], [0, 0, 0, 1]], [10, [10, 0, 0], [0, 0, 0, 1]]];
  assert.deepEqual(samplePose(S, -5).p, [0, 0, 0]);
  assert.deepEqual(samplePose(S, 15).p, [10, 0, 0]);
  assert.ok(Math.abs(samplePose(S, 2.5).p[0] - 2.5) < 1e-12);
});

test('a turned model stands on the bed where it stood; a project with plates is never turned', async () => {
  const read = async (f) => importBytes(new Uint8Array(fs.readFileSync(path.join(repo, f))), path.basename(f), { inflateRaw });
  const res = await read('tools/viewer/samples/helix-vase.3mf');
  const items = (turn, r = res) => toViewerData(r, { turn }).plates.packages.flatMap((k) => k.plates.flatMap((q) => q.items.map((o) => o.bbox)));
  const all = (l) => [0, 1, 2, 3, 4, 5].map((k) => (k < 3 ? Math.min : Math.max)(...l.map((b) => b[k]))), was = all(items(null)), now = all(items(layDown([1, 0, 0])));
  const size = (b) => [b[3] - b[0], b[4] - b[1], b[5] - b[2]], near = (a, b) => assert.ok(Math.abs(a - b) < 0.02, `${a} is not ${b}`);
  near(size(now)[2], size(was)[0]); near(size(now)[0], size(was)[2]); near(size(now)[1], size(was)[1]);      // the side facing +x is down now
  near(now[2], 0); for (const k of [0, 1]) near(now[k] + now[k + 3], was[k] + was[k + 3]);
  const kit = await read('projects/fresnel-300mm-bezel/exports/toolless_twist_lock/v3_kit.3mf');
  assert.equal(JSON.stringify(toViewerData(kit, { turn: layDown([1, 0, 0]) }).plates), JSON.stringify(toViewerData(kit, {}).plates));
});

test('the import worker carries the page script\'s build hash, so a year-long cache cannot keep an old reader', () => {
  const base = 'https://viewer.example/viewer/';
  assert.equal(workerUrl(base + 'dist/app.js?v=abc123', base), base + 'dist/import.worker.js?v=abc123');
  assert.equal(workerUrl(base + 'js/core/importer.js', base), base + 'dist/import.worker.js');
});

test('a bare STL and the toy package become viewer data with steps', async () => {
  const stl = await importBytes(fs.readFileSync(path.join(repo, 'tools/buildpack/conformance/import/binary_ok.stl')), 'a.stl', { inflateRaw });
  const d = toViewerData(stl);
  assert.ok(d.man.model && d.man.steps.length === 1 && d.plates.packages[0].plates.length === 1);
  assert.ok(d.card.assumed.some((s) => /No printer/.test(s)));
  const toy = await importBytes(fs.readFileSync(path.join(repo, 'tools/buildpack/examples/toy_assembly.buildpack.zip')), 'toy.zip', { inflateRaw });
  const t = toViewerData(toy);
  assert.equal(compile(t.man).steps.length, 6);
  assert.ok(t.card.package.fingerprint.short.match(/^[0-9a-f]{4}(-[0-9a-f]{4}){3}$/));
});

test('the exported package, opened, plays exactly like the viewer data (all options, controls at min / default / max)', { skip, timeout: 180000 }, async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bp-'));
  const index = JSON.parse(fs.readFileSync(path.join(VD, 'index.json'), 'utf8'));
  const mode = Object.values(index.modes)[0];
  const proj = path.resolve(VD, '../..');
  execFileSync('python3', [path.join(repo, 'tools/export_buildpack.py'), proj, '--mode', mode.fastener_mode, '--names', index.modes && JSON.parse(fs.readFileSync(path.join(VD, mode.plates), 'utf8')).packages[0].id, '--out', tmp], { stdio: 'ignore' });
  const zip = fs.readdirSync(tmp).find((f) => f.endsWith('.buildpack.zip'));
  const res = await importBytes(fs.readFileSync(path.join(tmp, zip)), zip, { inflateRaw });
  assert.ok(res.ok, JSON.stringify(res.errors));
  const d = toViewerData(res);
  const man = JSON.parse(fs.readFileSync(path.join(VD, mode.manifest), 'utf8'));
  const combos = [{}, { options: Object.fromEntries((man.options || []).map((o) => [o.id, !o.default])) }];
  for (const c of man.controls || []) for (const k of ['min', 'default', 'max']) combos.push({ vars: { [c.var]: num(c[k], man.params) }, pvars: { [c.id]: num(c[k], man.params) } });
  let worst = 0, checked = 0;
  for (const c of combos) for (const seq of ['assembly', 'disassembly']) {
    const mk = (m, vars) => { const a = compile(m, { options: c.options }); return seq === 'assembly' ? a : compile(m, { options: c.options, steps: m.disassembly.steps, initial: endState(a, vars) }); };
    const A = mk(man, c.vars), B = mk(d.man, c.pvars);
    assert.deepEqual(B.steps.map((s) => s.id), A.steps.map((s) => s.id), `${seq} steps`);
    for (const s of A.steps) for (const f of [0.01, 0.5, 0.99]) {
      const T = s.t0 + f * s.dur, x = evalState(A, T, { vars: c.vars }), y = evalState(B, T, { vars: c.pvars });
      for (const i of man.instances) {
        assert.equal(!!y.inst[i.id]?.visible, !!x.inst[i.id]?.visible, `${seq} ${s.id} ${i.id} visible`);
        if (!x.inst[i.id]?.visible) continue;
        const p = poseApply(x.group[i.group] || poseId(), poseApply(x.inst[i.id].pose, i.center));
        const q = poseApply(y.group[i.group] || poseId(), poseApply(y.inst[i.id].pose, i.center));
        worst = Math.max(worst, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])); checked++;
      }
    }
  }
  assert.ok(worst < 0.01, `worst ${worst} mm over ${checked} positions`);
  // plates: the opened package's plates are the exporter's plate-local transforms
  const vp = JSON.parse(fs.readFileSync(path.join(VD, mode.plates), 'utf8')).packages[0];
  let pw = 0;
  vp.plates.forEach((pl, k) => pl.items.forEach((it, j) => { const b = d.plates.packages[0].plates[k].items[j]; for (let e = 0; e < 6; e++) pw = Math.max(pw, Math.abs(it.bbox[e] - b.bbox[e])); }));
  assert.ok(pw < 0.02, `plate boxes differ by ${pw} mm`);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('?data= opens only this site\'s own data, except when the page itself runs on localhost', async () => {
  const { allowedDataUrl } = await import('../js/core/data.js');
  const site = { href: 'https://viewer.example/tools/viewer/index.html', origin: 'https://viewer.example', hostname: 'viewer.example' };
  const local = { href: 'http://127.0.0.1:8765/tools/viewer/index.html', origin: 'http://127.0.0.1:8765', hostname: '127.0.0.1' };
  assert.equal(allowedDataUrl('../../projects/p/exports/viewer', site), 'https://viewer.example/projects/p/exports/viewer');
  assert.equal(allowedDataUrl('https://other.example/data', site), null);
  assert.equal(allowedDataUrl('//other.example/data', site), null);
  assert.equal(allowedDataUrl('javascript:alert(1)', site), null);
  assert.equal(allowedDataUrl('data:text/plain,x', site), null);
  assert.equal(allowedDataUrl('https://other.example/data', local), 'https://other.example/data');   // CSP connect-src is the second lock
});

test('fit: a model against a printer, as placed, turned, on its side, too big; round beds; copies are measured once', async () => {
  const { fitObject, sentence, fitFile } = await import('../js/core/fit.js');
  const box = (w, d, h) => { const p = []; for (let k = 0; k < 8; k++) p.push(k & 1 ? w : 0, k & 2 ? d : 0, k & 4 ? h : 0); return Float32Array.from(p); };
  const mini = [180, 180, 180];
  const a = fitObject(box(100, 60, 170), null, mini);
  assert.equal(a.how, 'placed'); assert.equal(a.spare, 10);
  // 230 x 5 bar: 23 % too long, but 235 / sqrt 2 = 166 on the diagonal
  const b = fitObject(box(230, 5, 20), null, mini);
  assert.equal(b.how, 'turned'); assert.deepEqual(b.over, ['50.0 mm too wide']); assert.ok(Math.abs(b.angle - 45) < 10 || Math.abs(b.angle - 135) < 10);
  assert.equal(fitObject(box(300, 250, 40), null, [250, 310, 200]).how, 'turned');
  const c = fitObject(box(100, 100, 200), null, [250, 210, 150]);
  assert.equal(c.how, 'side'); assert.match(sentence(c, 'X'), /50\.0 mm too tall/);
  const d = fitObject(box(360, 360, 360), null, mini);
  assert.equal(d.how, 'no'); assert.ok(Math.abs(d.scale - 0.5) < 1e-6); assert.match(sentence(d, 'X'), /180\.0 mm too wide, 180\.0 mm too deep and 180\.0 mm too tall.*50%/);
  // control: exactly the bed fits, a tenth more does not
  assert.equal(fitObject(box(180, 180, 180), null, mini).how, 'placed'); assert.equal(fitObject(box(180.1, 180.1, 180.1), null, mini).how, 'no');
  // a round bed judges the circle around the part, not its box
  assert.equal(fitObject(box(140, 140, 10), null, [200, 200, 200], true).how, 'placed'); assert.equal(fitObject(box(142, 142, 142), null, [200, 200, 200], true).how, 'no');
  // the placement in the file counts: standing on end by a 90 degree turn about X
  assert.equal(fitObject(box(20, 170, 5), [1, 0, 0, 0, 0, 1, 0, -1, 0, 0, 0, 0], [180, 180, 100]).how, 'side');
  // unknown height: only the footprint is judged
  assert.equal(fitObject(box(100, 100, 900), null, [180, 180]).how, 'placed');
  const I = [1, 0, 0, 0, 1, 0, 0, 0, 1], items = [0, 100, 200].map((x) => ({ mesh: 'm', name: 'cube', plate: 1, matrix: [...I, x, 0, 0], bbox: [x, 0, 0, x + 90, 90, 90] }));
  const r = fitFile(items, new Map([['m', { positions: box(90, 90, 90) }]]), { name: 'Mini', bed: mini });
  assert.ok(r.ok && !r.easy); assert.match(r.text, /Every part fits the Mini, but not in this arrangement/);
});

test('the printer list: many makers, sane sizes, no doubles, and printers/*.conf wins', () => {
  const list = JSON.parse(fs.readFileSync(new URL('../printers.json', import.meta.url))).printers;
  assert.ok(list.length > 200 && new Set(list.map((p) => p.brand)).size > 20);
  assert.equal(new Set(list.map((p) => p.name)).size, list.length);
  for (const p of list) assert.ok(p.bed.length === 3 && p.bed.every((x) => x >= 90 && x <= 1100) && ['round', 'rectangular'].includes(p.bed_shape) && ['corner', 'centre'].includes(p.origin), p.name);
  for (const n of ['Bambu Lab A1 mini', 'Prusa MK4S', 'Creality K1 Max', 'Creality Ender-3 V3 SE', 'FlashForge Adventurer 5M', 'Sovol SV08', 'Snapmaker U1', 'ELEGOO Centauri Carbon']) assert.ok(list.some((p) => p.name === n), n);
  assert.equal(list.find((p) => p.name === 'Bambu Lab A2L').margin_mm, 3);
});
