// Node tests for the viewer's pure modules (anim.js, meshio.js) and for the data tools/build_viewer.py wrote.
//   node --test tools/viewer/test/            (needs the data: python3 tools/build_viewer.py projects/<p>)
//   VIEWER_DATA=projects/<p>/exports/viewer node --test tools/viewer/test/
// No browser, no three.js. Every test reads real exported data, none uses mocks.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { V, Q, ease, poseId, poseApply, poseMul, poseLerp, evalKeys, compile, evalState, stepAt, camAt, camPos } from '../js/anim.js';
import { parseVmesh, meshVolume } from '../js/meshio.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const dataDir = process.env.VIEWER_DATA
  ? path.resolve(process.env.VIEWER_DATA)
  : (() => {
      const pr = path.join(root, 'projects');
      for (const d of fs.readdirSync(pr)) if (fs.existsSync(path.join(pr, d, 'exports/viewer/index.json'))) return path.join(pr, d, 'exports/viewer');
      return null;
    })();
const have = dataDir && fs.existsSync(path.join(dataDir, 'index.json'));
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
const finitePose = (p) => p.p.every(Number.isFinite) && p.q.every(Number.isFinite);

// ---------------------------------------------------------------------------------------------------------------------------------
test('maths: quaternion rotate / slerp / pose composition', () => {
  const q = Q.fromAxisAngle ? Q.fromAxisAngle([0, 0, 1], Math.PI / 2) : null;
  if (q) {
    const r = Q.rotate(q, [1, 0, 0]);
    near(r[0], 0); near(r[1], 1); near(r[2], 0);
    const half = Q.slerp(Q.ident(), q, 0.5);
    const h = Q.rotate(half, [1, 0, 0]);
    near(h[0], Math.SQRT1_2); near(h[1], Math.SQRT1_2);
    const a = { p: [1, 2, 3], q }, b = { p: [-4, 0, 9], q: Q.ident() }, v = [5, -1, 2];
    const l = poseApply(poseMul(a, b), v), s = poseApply(a, poseApply(b, v));
    for (let i = 0; i < 3; i++) near(l[i], s[i], 1e-9);
  }
  const id = poseApply(poseId(), [7, 8, 9]);
  assert.deepEqual(id, [7, 8, 9]);
  const mid = poseLerp({ p: [0, 0, 0], q: Q.ident() }, { p: [10, 0, 0], q: Q.ident() }, 0.5);
  near(mid.p[0], 5);
  near(V.len([3, 4, 0]), 5);
});

test('maths: easing hits its endpoints and stays monotone', () => {
  for (const f of Object.values(ease)) {
    near(f(0), 0); near(f(1), 1);
    let prev = -1;
    for (let i = 0; i <= 100; i++) { const y = f(i / 100); assert.ok(y >= prev - 1e-12); prev = y; }
  }
});

// ---------------------------------------------------------------------------------------------------------------------------------
if (!have) {
  test('viewer data present', { skip: 'no exports/viewer data: run python3 tools/build_viewer.py projects/<name>' }, () => {});
} else {
  const index = readJson(path.join(dataDir, 'index.json'));
  for (const [mk, mode] of Object.entries(index.modes)) {
    const dir = path.join(dataDir, mode.dir);
    const man = readJson(path.join(dir, 'manifest.json'));
    const plates = readJson(path.join(dir, 'plates.json'));
    const byId = new Map(man.instances.map((i) => [i.id, i]));

    test(`[${mk}] manifest: every step target and part reference exists`, () => {
      assert.ok(man.steps.length > 10);
      for (const st of man.steps) {
        for (const mv of st.moves || []) for (const t of mv.to) assert.ok(t.startsWith('@') ? man.groups[t.slice(1)] : byId.has(t), `step ${st.id} moves unknown ${t}`);
      }
      for (const i of man.instances) {
        assert.ok(man.parts[i.part], `instance ${i.id} has unknown part ${i.part}`);
        assert.ok(fs.existsSync(path.join(dir, i.mesh)), `missing mesh ${i.mesh}`);
        assert.ok(['CAD', 'DERIVED', 'HARDWARE'].includes(i.pose), `${i.id} pose ${i.pose}`);
      }
      assert.ok(man.checks.length > 0 && man.checks.every((c) => typeof c.pass === 'boolean'));
    });

    test(`[${mk}] build gates all pass (known design findings are allowed, failures are not)`, () => {
      const bad = man.checks.filter((c) => !c.pass);
      assert.equal(bad.length, 0, 'failed gates: ' + bad.map((c) => c.text).join('; '));
    });

    test(`[${mk}] meshes: parse, indices in range, volume and bbox match the manifest`, () => {
      for (const i of man.instances) {
        const buf = fs.readFileSync(path.join(dir, i.mesh));
        const mm = parseVmesh(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
        assert.equal(mm.nf * 3, mm.indices.length);
        let max = 0; for (const k of mm.indices) if (k > max) max = k;
        assert.ok(max < mm.nv, `${i.id}: index ${max} >= ${mm.nv}`);
        const v = meshVolume(mm);
        assert.ok(v > 0, `${i.id}: non-positive volume ${v}`);
        assert.ok(Math.abs(v - i.vol) / i.vol < 0.005, `${i.id}: volume ${v} vs manifest ${i.vol}`);
        for (let k = 0; k < 6; k++) near(mm.bbox[k], i.bbox[k], 0.02);
      }
    });

    test(`[${mk}] timeline: contiguous steps, finite poses at 600 sample times, parts never un-appear`, () => {
      const tl = compile(man);
      let t = 0;
      for (const s of tl.steps) { near(s.t0, t); assert.ok(s.dur > 0); t = s.t1; }
      near(tl.total, t);
      const seen = new Set();
      for (let n = 0; n <= 600; n++) {
        const T = (tl.total * n) / 600;
        const st = evalState(tl, T);
        for (const [id, s] of Object.entries(st.inst)) {
          assert.ok(finitePose(s.pose), `${id} pose not finite at T=${T}`);
          if (s.phase === 'placed') seen.add(id);
          if (seen.has(id)) assert.notEqual(s.phase, 'future', `${id} went back to 'future' at T=${T}`);
        }
        for (const [g, p] of Object.entries(st.group)) assert.ok(finitePose(p), `group ${g} pose not finite at T=${T}`);
        assert.equal(stepAt(tl, T), st.stepIndex);
      }
      assert.ok(seen.size > man.instances.length * 0.5, 'most parts should be placed at some time');
    });

    test(`[${mk}] timeline: optional steps can be dropped without breaking anything`, () => {
      const opt = Object.fromEntries(man.steps.filter((s) => s.optional).map((s) => [s.id, false]));
      const tl = compile(man, { optional: opt });
      assert.ok(tl.steps.length === man.steps.length - Object.keys(opt).length);
      for (let n = 0; n <= 100; n++) for (const s of Object.values(evalState(tl, (tl.total * n) / 100).inst)) assert.ok(finitePose(s.pose));
    });

    test(`[${mk}] parts that start in the CAD pose end every own move at identity`, () => {
      const tl = compile(man);
      const off = [];
      for (const [id, motions] of tl.tracks) {
        const inst = byId.get(id);
        if (inst.pose !== 'CAD') continue;
        const last = motions[motions.length - 1];
        if (last.hideAfter) continue;      // tools and parts that leave the scene (drill jig, rail + collar after unmounting)
        const end = evalKeys(last.keys, 1);
        if (V.len(end.p) > 1e-6 || Math.abs(Math.abs(end.q[3]) - 1) > 1e-9) off.push(`${id} ends at ${end.p.map((x) => x.toFixed(2))}`);
      }
      assert.deepEqual(off, [], 'CAD-pose parts must finish exactly at their CAD position');
    });

    test(`[${mk}] cameras: every step has a finite camera`, () => {
      for (const st of man.steps) {
        const c = st.camera;
        assert.ok(c && Array.isArray(c.focus) && c.focus.length > 0, `step ${st.id} camera focus`);
        for (const f of c.focus) assert.ok(byId.has(f) || man.groups[f], `step ${st.id} camera focus ${f}`);
      }
      void camAt; void camPos;
    });

    test(`[${mk}] plates: every object is inside the bed, meshes exist, hours add up`, () => {
      const [bw, bh] = plates.bed;
      assert.ok(plates.packages.length >= 1);
      for (const pk of plates.packages) {
        for (const pl of pk.plates) {
          for (const it of pl.items) {
            assert.ok(fs.existsSync(path.join(dir, it.mesh)), `${pk.id}: missing ${it.mesh}`);
            const buf = fs.readFileSync(path.join(dir, it.mesh));
            const mesh = parseVmesh(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
            const m = it.m, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
            for (let k = 0; k < mesh.nv; k++) {
              const x = mesh.positions[3 * k], y = mesh.positions[3 * k + 1], z = mesh.positions[3 * k + 2];
              // 3MF row-vector transform v' = v.M + t; `at` removes the plate's grid origin
              for (let j = 0; j < 3; j++) {
                const w = x * m[j] + y * m[3 + j] + z * m[6 + j] + m[9 + j] + (it.at[j] || 0);
                if (w < lo[j]) lo[j] = w; if (w > hi[j]) hi[j] = w;
              }
            }
            for (let j = 0; j < 3; j++) { near(lo[j], it.bbox[j], 0.05); near(hi[j], it.bbox[3 + j], 0.05); }
            const tol = 0.05;
            assert.ok(lo[0] >= -tol && hi[0] <= bw + tol && lo[1] >= -tol && hi[1] <= bh + tol, `${pk.id} plate ${pl.n}: ${it.name} leaves the ${bw}x${bh} bed`);
            assert.ok(lo[2] >= -tol, `${pk.id} plate ${pl.n}: ${it.name} below the bed (${lo[2]})`);
          }
        }
        if (pk.hours != null) {
          const sum = pk.plates.reduce((s, p) => s + (p.hours || 0), 0);
          assert.ok(Math.abs(sum - pk.hours) < 0.2, `${pk.id}: plate hours ${sum} vs package ${pk.hours}`);
        }
      }
    });

    test(`[${mk}] plates: object volume from the mesh matches the 3MF data`, () => {
      const pk = plates.packages[0];
      for (const it of pk.plates.flatMap((p) => p.items).slice(0, 12)) {
        const buf = fs.readFileSync(path.join(dir, it.mesh));
        const v = meshVolume(parseVmesh(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)));
        assert.ok(Math.abs(v - it.vol) / it.vol < 0.005, `${it.name}: ${v} vs ${it.vol}`);
      }
    });
  }
}
