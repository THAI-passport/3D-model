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
