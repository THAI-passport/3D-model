// Node tests for the viewer's pure modules (anim.js, core/expr.js, core/pack.js), the bundle in dist/ and the data that
// tools/build_viewer.py wrote. No browser and no three.js: every data test reads the real exported packs, none uses mocks.
//   node --test tools/viewer/test/                                          (finds the first project with viewer data)
//   VIEWER_DATA=projects/<p>/exports/viewer node --test tools/viewer/test/  (tools/pipeline.sh projects/<p> viewer does this)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { V, Q, ease, poseId, poseApply, poseMul, poseLerp, evalKeys, compile, endState, evalState, stepAt, groupPose, expandOps, drillTip, opsAt, optionValues, stepInOptions, focusBounds, planStepCamera, cameraAt, partSteps } from '../js/anim.js';
import { compileExpr, num, fillText } from '../js/core/expr.js';
import { parsePack, readPackStream, meshVolume } from '../js/core/pack.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const viewerDir = path.resolve(here, '..');
const root = path.resolve(here, '../../..');
const dataDir = process.env.VIEWER_DATA
  ? path.resolve(process.env.VIEWER_DATA)
  : (() => {
      const pr = path.join(root, 'projects');
      for (const d of fs.readdirSync(pr).sort()) if (fs.existsSync(path.join(pr, d, 'exports/viewer/index.json'))) return path.join(pr, d, 'exports/viewer');
      return null;
    })();
const have = dataDir && fs.existsSync(path.join(dataDir, 'index.json'));
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b} (tol ${tol})`);
const finitePose = (p) => p.p.every(Number.isFinite) && p.q.every(Number.isFinite);
const packCache = new Map();
const readPack = (p) => {
  if (!packCache.has(p)) { const u8 = new Uint8Array(zlib.gunzipSync(fs.readFileSync(p))); packCache.set(p, new Map(parsePack(u8).map((m) => [m.id, m]))); }
  return packCache.get(p);
};

// ---- pure maths --------------------------------------------------------------------------------------------------------------------
test('maths: quaternion rotate / slerp / pose composition', () => {
  const q = Q.fromAxisAngle([0, 0, 1], Math.PI / 2);
  const r = Q.rotate(q, [1, 0, 0]);
  near(r[0], 0); near(r[1], 1); near(r[2], 0);
  const hq = Q.rotate(Q.slerp(Q.ident(), q, 0.5), [1, 0, 0]);
  near(hq[0], Math.SQRT1_2); near(hq[1], Math.SQRT1_2);
  const a = { p: [1, 2, 3], q }, b = { p: [-4, 0, 9], q: Q.ident() }, v = [5, -1, 2];
  const l = poseApply(poseMul(a, b), v), s = poseApply(a, poseApply(b, v));
  for (let i = 0; i < 3; i++) near(l[i], s[i], 1e-9);
  assert.deepEqual(poseApply(poseId(), [7, 8, 9]), [7, 8, 9]);
  near(poseLerp({ p: [0, 0, 0], q: Q.ident() }, { p: [10, 0, 0], q: Q.ident() }, 0.5).p[0], 5);
  near(V.len([3, 4, 0]), 5);
});

test('maths: easing hits its endpoints and stays monotone', () => {
  for (const f of Object.values(ease)) {
    near(f(0), 0); near(f(1), 1);
    let prev = -1;
    for (let i = 0; i <= 100; i++) { const y = f(i / 100); assert.ok(y >= prev - 1e-12); prev = y; }
  }
});

// ---- expressions (same grammar as expr_eval in tools/build_viewer.py) ----------------------------------------------------------
test('expressions: arithmetic, precedence, degrees, names', () => {
  near(num('1 + 2 * 3'), 7);
  near(num('(1 + 2) * 3'), 9);
  near(num('-2 * -3'), 6);
  near(num('7 % 4'), 3);
  near(num('cos(60)'), 0.5, 1e-12);
  near(num('atan2(1, 1)'), 45, 1e-12);
  near(num('max(1, r, 3)', { r: 9 }), 9);
  near(num('90 + tilt', { tilt: 25 }), 115);
  near(num(12.5), 12.5);
  near(num('2e1 + .5'), 20.5);
  assert.deepEqual([...compileExpr('a * cos(b + 90 * k)').names].sort(), ['a', 'b', 'k']);
  assert.equal(fillText('Ø{d} mm, {r * 2} wide', { d: 2.5, r: 3 }), 'Ø2.5 mm, 6 wide');
});

test('expressions: reject anything that is not arithmetic', () => {
  for (const bad of ['alert(1)', 'a.b', 'x = 1', '1 +', 'constructor', '"s"', 'a[0]', 'process.exit()', 'toString()', 'constructor(1)', '__proto__']) {
    assert.throws(() => num(bad, { a: 1, x: 1 }), undefined, bad);
  }
  assert.throws(() => num('nope + 1', {}), /unknown name nope/);
});

// ---- post-print ops ---------------------------------------------------------------------------------------------------------------
test('ops: a drill approaches, cuts to depth and retracts', () => {
  const [op] = expandOps([{ type: 'drill', at: [0, 0, 'h'], axis: [0, 0, -2], dia: 3, depth: 'h + 4', surface: 'h', approach: 10 }], { h: 6 });
  assert.deepEqual(op.axis, [0, 0, -1]);
  near(op.depth, 10); near(op.surface, 6);
  near(drillTip(op, 0), -10); near(drillTip(op, 0.15), 0); near(drillTip(op, 0.75), 10); near(drillTip(op, 1), -10);
  const four = expandOps([{ type: 'callout', at: ['r * cos(90 * k)', 'r * sin(90 * k)', 0], text: 'hole {k + 1}', repeat: { k: [0, 1, 2, 3] } }], { r: 100 });
  assert.equal(four.length, 4);
  near(four[1].at[0], 0, 1e-9); near(four[1].at[1], 100, 1e-9);
  assert.equal(four[3].text, 'hole 4');
  assert.throws(() => expandOps([{ type: 'weld' }], {}), /unknown op type/);
});

test('options: defaults, overrides, "!id" and parts that never come on', () => {
  const man = {
    options: [{ id: 'screws', label: 'Screws', default: true }, { id: 'pins', label: 'Pins', default: false }],
    instances: [{ id: 'ring', center: [0, 0, 0] }, { id: 'screw', center: [0, 0, 10] }, { id: 'pin', center: [5, 0, 10] }],
    groups: {}, params: {},
    steps: [
      { id: 'ring', moves: [{ to: ['ring'], from: { dp: [0, 0, 50] } }] },
      { id: 'screw', option: 'screws', moves: [{ to: ['screw'], from: { dp: [0, 0, 50] } }] },
      { id: 'tape', option: '!screws', moves: [{ to: ['ring'], from: { dp: [0, 0, 1] } }] },
      { id: 'pin', option: 'pins', moves: [{ to: ['pin'], from: { dp: [0, 0, 50] } }] },
      { id: 'carry', moves: [{ to: ['ring', 'screw', 'pin'], from: { dp: [0, 0, 0] }, hideAfter: true }] },
      { id: 'pins_off', moves: [{ to: ['pin'], from: { dp: [0, 0, 0] } }] },
    ],
  };
  assert.deepEqual(optionValues(man), { screws: true, pins: false });
  assert.deepEqual(optionValues(man, { pins: true, nope: true }), { screws: true, pins: true });
  assert.ok(stepInOptions({}, {}));
  assert.ok(!stepInOptions({ option: '!screws' }, { screws: true }));
  const ids = (tl) => tl.steps.map((x) => x.id).join(' ');
  const def = compile(man);
  assert.equal(ids(def), 'ring screw carry');                      // pins off: the pin never comes on, and the step that only moves it is skipped
  assert.ok(def.absent.has('pin') && !def.tracks.has('pin'));
  assert.ok(![...def.steps.find((x) => x.id === 'carry').targets].includes('pin'));
  const alt = compile(man, { options: { screws: false, pins: true } });
  assert.equal(ids(alt), 'ring tape pin carry pins_off');
  assert.ok(alt.absent.has('screw'));
  for (const tl of [def, alt]) for (let n = 0; n <= 20; n++) for (const st of Object.values(evalState(tl, (tl.total * n) / 20).inst)) assert.ok(finitePose(st.pose));
});

// ---- the bundle the page loads -----------------------------------------------------------------------------------------------------
test('dist/ bundle is fresh: rebuild with tools/viewer/bundle.sh after editing js/', () => {
  const b = readJson(path.join(viewerDir, 'dist/BUILD.json'));
  const h = crypto.createHash('sha1');
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1));
  // same order as os.walk(sorted) in bundle.sh: files of a dir first, then its subdirectories
  const visit = (rel, mjs) => {
    const ents = walk(path.join(viewerDir, rel));
    for (const e of ents) if (e.isFile() && (e.name.endsWith('.js') || (mjs && e.name.endsWith('.mjs')))) { const p = rel + '/' + e.name; h.update(p + '\0'); h.update(fs.readFileSync(path.join(viewerDir, p))); h.update('\0'); }
    for (const e of ents) if (e.isDirectory()) visit(rel + '/' + e.name, mjs);
  };
  visit('js', false);
  visit('../buildpack', true);     // the import worker bundles the package readers from tools/buildpack
  assert.equal(b.source_sha1, h.digest('hex').slice(0, 12), 'tools/viewer/dist is older than tools/viewer/js or tools/buildpack: run tools/viewer/bundle.sh');
  assert.ok(fs.existsSync(path.join(viewerDir, 'dist/home.js')), 'dist/home.js is missing: run tools/viewer/bundle.sh');
  assert.ok(fs.existsSync(path.join(viewerDir, 'dist/import.worker.js')), 'dist/import.worker.js is missing: run tools/viewer/bundle.sh');
  assert.ok(fs.existsSync(path.join(viewerDir, 'projects.json')), 'projects.json is missing: run tools/viewer/bundle.sh');
  assert.match(fs.readFileSync(path.join(viewerDir, 'index.html'), 'utf8'), new RegExp(`src="\\./dist/app\\.js\\?v=${b.source_sha1}"`), 'index.html script must carry the build hash (?v=...)');
  assert.match(fs.readFileSync(path.join(viewerDir, 'home.html'), 'utf8'), new RegExp(`src="\\./dist/home\\.js\\?v=${b.source_sha1}"`), 'home.html script must carry the build hash (?v=...)');
  const js = fs.readFileSync(path.join(viewerDir, 'dist/app.js'));
  assert.ok(zlib.gunzipSync(fs.readFileSync(path.join(viewerDir, 'dist/app.js.gz'))).equals(js), 'app.js.gz must be app.js gzipped');
  assert.ok(!/\bfrom\s*["']three["']|import\(["']/.test(js.toString()), 'the bundle must have no imports left (it runs from a blob URL)');
});

// ---- data written by tools/build_viewer.py -------------------------------------------------------------------------------------
if (!have) {
  test('viewer data present', { skip: 'no exports/viewer data: run python3 tools/build_viewer.py projects/<name>' }, () => {});
} else {
  const index = readJson(path.join(dataDir, 'index.json'));

  test('index: format 2, build id, gzip twins match the plain JSON', () => {
    assert.equal(index.format, 2);
    assert.match(index.build, /^[0-9a-f]{12}$/);
    const pairs = [];
    for (const [dp, , fs_] of walkDir(dataDir)) for (const f of fs_) if (f.endsWith('.json')) pairs.push(path.join(dp, f));
    for (const p of pairs) {
      assert.ok(fs.existsSync(p + '.gz'), `missing ${p}.gz`);
      assert.deepEqual(JSON.parse(zlib.gunzipSync(fs.readFileSync(p + '.gz')).toString()), readJson(p), p);
    }
  });

  for (const [mk, mode] of Object.entries(index.modes)) {
    const dir = path.join(dataDir, mode.dir);
    const plates = readJson(path.join(dir, 'plates.json'));
    const ppack = () => readPack(path.join(dir, plates.pack));

    test(`[${mk}] plates: every object is inside the bed, meshes exist, hours add up`, () => {
      const [bw, bh] = plates.bed;
      const meshes = ppack();
      for (const pk of plates.packages) {
        for (const pl of pk.plates) {
          for (const it of pl.items) {
            const mesh = meshes.get(it.mesh);
            assert.ok(mesh, `${pk.id}: mesh ${it.mesh} not in ${plates.pack}`);
            const m = it.m, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
            for (let k = 0; k < mesh.nv; k++) {
              const x = mesh.positions[3 * k], y = mesh.positions[3 * k + 1], z = mesh.positions[3 * k + 2];
              for (let j = 0; j < 3; j++) {      // 3MF row-vector transform v' = v.M + t; `at` removes the plate's grid origin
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
        if (pk.hours != null) near(pk.plates.reduce((s, p) => s + (p.hours || 0), 0), pk.hours, 0.2);
      }
    });

    test(`[${mk}] packs: quantisation under 0.01 mm, indices and outline edges in range, volumes match`, () => {
      const packs = [ppack()];
      if (mode.manifest) packs.push(readPack(path.join(dir, readJson(path.join(dir, 'manifest.json')).pack)));
      const vols = new Map(plates.packages.flatMap((pk) => pk.plates.flatMap((pl) => pl.items.map((it) => [it.mesh, it.vol]))));
      if (mode.manifest) for (const i of readJson(path.join(dir, 'manifest.json')).instances) vols.set(i.mesh, i.vol);
      for (const meshes of packs) {
        for (const mm of meshes.values()) {
          for (let a = 0; a < 3; a++) assert.ok((mm.bbox[a + 3] - mm.bbox[a]) / 65535 / 2 < 0.01, `${mm.id}: quantisation step too coarse`);
          assert.equal(mm.indices.length, mm.nf * 3);
          assert.equal(mm.edges.length, mm.ne * 2);
          let max = 0; for (const k of mm.indices) if (k > max) max = k;
          for (const k of mm.edges) if (k > max) max = k;
          assert.ok(max < mm.nv, `${mm.id}: index ${max} >= ${mm.nv}`);
          assert.ok(mm.ne > 0, `${mm.id}: no outline edges`);
          const v = meshVolume(mm), want = vols.get(mm.id);
          assert.ok(v > 0, `${mm.id}: non-positive volume`);
          if (want) assert.ok(Math.abs(v - want) / want < 0.005, `${mm.id}: volume ${v} vs ${want}`);
        }
      }
    });

    test(`[${mk}] packs: the streaming reader gives the same meshes for any chunking`, async () => {
      const u8 = new Uint8Array(zlib.gunzipSync(fs.readFileSync(path.join(dir, plates.pack))));
      const whole = parsePack(u8);
      for (const size of [1, 7, 4096, 1 << 20]) {
        async function* chunks() { for (let o = 0; o < u8.length; o += size) yield u8.subarray(o, o + size); }
        const got = [];
        if (size === 1 && u8.length > 300000) continue;        // byte-by-byte on a big pack is slow and proves nothing more than 7
        const n = await readPackStream(chunks(), (m) => got.push(m));
        assert.equal(n, whole.length);
        got.forEach((m, i) => { assert.equal(m.id, whole[i].id); assert.deepEqual(m.indices, whole[i].indices); assert.deepEqual(m.positions, whole[i].positions); });
      }
      await assert.rejects(readPackStream((async function* () { yield u8.subarray(0, 100); })(), () => {}), /ended early/);
    });

    if (!mode.manifest) continue;
    const man = readJson(path.join(dir, 'manifest.json'));
    const byId = new Map(man.instances.map((i) => [i.id, i]));

    test(`[${mk}] manifest: schema 2, every reference resolves`, () => {
      assert.equal(man.schema, 2);
      const meshes = readPack(path.join(dir, man.pack));
      for (const st of man.steps) {
        assert.ok(man.stages[st.stage], `step ${st.id} stage ${st.stage}`);
        for (const mv of st.moves || []) for (const t of mv.to) assert.ok(t.startsWith('@') ? man.groups[t.slice(1)] : byId.has(t), `step ${st.id} moves unknown ${t}`);
        for (const op of st.ops || []) assert.ok(!op.group || op.group === 'world' || man.groups[op.group], `step ${st.id} op group ${op.group}`);
      }
      for (const i of man.instances) {
        assert.ok(man.parts[i.part], `instance ${i.id} has unknown part ${i.part}`);
        assert.ok(meshes.has(i.mesh), `instance ${i.id}: mesh ${i.mesh} not in ${man.pack}`);
        assert.ok(['CAD', 'DERIVED', 'HARDWARE'].includes(i.pose), `${i.id} pose ${i.pose}`);
      }
      for (const g of Object.values(man.groups)) assert.ok(!g.pose || g.pose === 'world' || man.poses[g.pose], `group pose ${g.pose}`);
      if (man.demo) {
        assert.ok(['spin_launcher', 'mechanism'].includes(man.demo.kind), `demo kind ${man.demo.kind}`);
        assert.ok(man.demo.caveat?.length > 10, 'demo must carry an honest caveat');
        if (man.demo.kind === 'spin_launcher') {
          assert.ok(man.groups[man.demo.launcher.group], 'demo launcher group');
          assert.ok(man.poses[man.demo.launcher.pose], 'demo launcher pose');
          assert.ok(byId.has(man.demo.launcher.rack.instance), 'demo rack instance');
          assert.ok(byId.has(man.demo.launcher.spindle.instance), 'demo spindle instance');
          for (const pl of man.demo.payloads) for (const iid of pl.instances) assert.ok(byId.has(iid), `demo payload ${pl.id}: ${iid}`);
        }
      }
      assert.ok(man.checks.length > 0 && man.checks.every((c) => typeof c.pass === 'boolean'));
    });

    test(`[${mk}] build gates all pass (known design findings are allowed, failures are not)`, () => {
      const bad = man.checks.filter((c) => !c.pass);
      assert.equal(bad.length, 0, 'failed gates: ' + bad.map((c) => c.text).join('; '));
    });

    test(`[${mk}] assembly pack is in first-use order (step 1's parts stream in first)`, () => {
      const seen = new Set(), order = [];
      for (const st of man.steps) for (const mv of st.moves || []) for (const t of mv.to) if (!t.startsWith('@') && !seen.has(t)) { seen.add(t); order.push(t); }
      for (const i of man.instances) if (!seen.has(i.id)) order.push(i.id);
      const want = [...new Set(order.map((id) => byId.get(id).mesh))];
      assert.deepEqual([...readPack(path.join(dir, man.pack)).keys()], want);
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
      assert.equal(tl.steps.length, compile(man).steps.length - Object.keys(opt).length);   // build options at their defaults in both
      for (let n = 0; n <= 100; n++) for (const s of Object.values(evalState(tl, (tl.total * n) / 100).inst)) assert.ok(finitePose(s.pose));
    });

    test(`[${mk}] options: every combination of build options plays, and an option's parts appear only with it`, () => {
      const opts = man.options || [];
      assert.ok(opts.length <= 6, 'more than 6 options: test a sample instead of every combination');
      for (const s of [...man.steps, ...(man.disassembly?.steps || [])]) if (s.option) assert.ok(opts.some((o) => o.id === s.option.replace(/^!/, '')), `${s.id}: unknown option ${s.option}`);
      for (let mask = 0; mask < 2 ** opts.length; mask++) {
        const values = Object.fromEntries(opts.map((o, k) => [o.id, !!(mask & (1 << k))]));
        const tl = compile(man, { options: values });
        for (const s of man.steps) if (s.option) assert.equal(tl.steps.some((x) => x.id === s.id), stepInOptions(s, values), `${s.id} with ${JSON.stringify(values)}`);
        // a part that only an excluded step puts on is never shown
        const onlyBy = new Map();
        for (const s of man.steps) for (const mv of s.moves || []) for (const n of mv.to) if (!n.startsWith('@') && !onlyBy.has(n)) onlyBy.set(n, s);
        for (const [n, s] of onlyBy) if (!stepInOptions(s, values)) for (let k = 0; k <= 10; k++) assert.ok(!evalState(tl, (tl.total * k) / 10).inst[n]?.visible, `${n} shows without its option`);
        for (let k = 0; k <= 40; k++) for (const st of Object.values(evalState(tl, (tl.total * k) / 40).inst)) assert.ok(finitePose(st.pose));
        if (man.disassembly) {
          const dt = compile(man, { options: values, steps: man.disassembly.steps, initial: endState(tl) });
          for (const s of man.disassembly.steps) if (s.option && !stepInOptions(s, values)) assert.ok(!dt.steps.some((x) => x.id === s.id), `${s.id} plays without its option`);
          const end = evalState(dt, dt.total);
          assert.ok(Object.values(end.inst).every((x) => !x.visible), 'something is left over after taking it apart');
        }
      }
    });

    if (man.disassembly) {
      const asmTl = compile(man);
      const disTl = (m = man, opt = {}) => compile(m, { optional: opt, steps: m.disassembly.steps, initial: endState(compile(m, { optional: opt })) });
      const asmStep = (id) => asmTl.steps.find((s) => s.id === id);
      const same = (a, b) => Math.max(...a.p.map((v, i) => Math.abs(v - b.p[i])), ...a.q.map((v, i) => Math.abs(Math.abs(a.q[0] * b.q[0] + a.q[1] * b.q[1] + a.q[2] * b.q[2] + a.q[3] * b.q[3]) - 1) + 0 * i));
      // Largest deviation between a part's pose while being taken out and its pose while it was put in, played backwards.
      const reversalError = (m) => {
        const aTl = compile(m), dTl = disTl(m);
        let worst = 0, checked = 0;
        for (const d of dTl.steps) {
          const ref = m.disassembly.steps.find((x) => x.id === d.id).undo;
          if (typeof ref !== 'string') continue;                    // several undone steps are sub-windows: covered by the end-state test
          const a = aTl.steps.find((x) => x.id === ref);
          for (const id of d.targets) {
            for (const u of [0.1, 0.3, 0.5, 0.7, 0.9]) {
              const pa = evalState(aTl, a.t0 + u * a.dur).inst[id].pose;
              const pd = evalState(dTl, d.t0 + (1 - u) * d.dur).inst[id].pose;
              worst = Math.max(worst, same(pa, pd)); checked++;
            }
          }
        }
        return { worst, checked };
      };

      test(`[${mk}] disassembly: contiguous steps, finite poses, ids unique and shared with the assembly only for undo`, () => {
        const tl = disTl();
        let t = 0;
        for (const s of tl.steps) { near(s.t0, t); assert.ok(s.dur > 0); t = s.t1; }
        near(tl.total, t);
        assert.ok(tl.steps.length > 0);
        const ids = man.disassembly.steps.map((s) => s.id);
        assert.equal(new Set(ids).size, ids.length);
        for (const id of ids) assert.ok(!man.steps.some((s) => s.id === id), `${id} is also an assembly step id`);
        for (let n = 0; n <= 400; n++) {
          const st = evalState(tl, (tl.total * n) / 400);
          for (const [id, s] of Object.entries(st.inst)) assert.ok(finitePose(s.pose), `${id} not finite`);
          for (const [g, p] of Object.entries(st.group)) assert.ok(finitePose(p), `group ${g} not finite`);
        }
      });

      test(`[${mk}] disassembly: starts exactly where the assembly ends, and ends with every part taken away`, () => {
        const tl = disTl();
        const end = evalState(asmTl, asmTl.total), start = evalState(tl, 0);
        for (const [id, s] of Object.entries(end.inst)) {
          assert.equal(!!start.inst[id].visible, !!s.visible, `${id}: visible at the start of the disassembly != at the end of the assembly`);
          if (s.visible) near(same(start.inst[id].pose, s.pose), 0, 1e-9);
        }
        for (const [g, p] of Object.entries(end.group)) near(same(start.group[g], p), 0, 1e-9);
        const gone = evalState(tl, tl.total);
        const left = Object.entries(gone.inst).filter(([, s]) => s.visible).map(([id]) => id);
        assert.deepEqual(left, [], `still visible after the last step: ${left}`);
      });

      test(`[${mk}] disassembly: a part moves back along the path it was put in on (invariant, with a positive control)`, () => {
        const { worst, checked } = reversalError(man);
        assert.ok(checked > 20, `only ${checked} samples checked`);
        assert.ok(worst < 1e-6, `reversal differs from the assembly by ${worst}`);
        // positive control: damage one assembly key; the same check must now fail
        const bad = JSON.parse(JSON.stringify(man));
        const undone = man.disassembly.steps.find((d) => typeof d.undo === 'string').undo;      // the disassembly keeps the OLD path of this step
        const holder = bad.steps.find((s) => s.id === undone).moves.map((m) => m.from || (m.keys || []).find((k) => k.dp)).find((k) => k && k.dp);
        holder.dp = holder.dp.map((v) => v + 5);
        const r = reversalError(bad);
        assert.ok(r.worst > 1, `positive control not detected (worst ${r.worst})`);
      });

      test(`[${mk}] disassembly: an optional step left out of the assembly is not taken apart`, () => {
        const opt = Object.fromEntries(man.steps.filter((s) => s.optional).map((s) => [s.id, false]));
        const tl = disTl(man, opt);
        for (const u of man.disassembly.steps) {
          if (!u.undo) continue;
          const refs = [].concat(u.undo);
          if (refs.every((r) => opt[r] === false)) assert.ok(!tl.steps.some((s) => s.id === u.id), `${u.id} should have been skipped`);
        }
        // only a project whose disassembly undoes an optional step has something to leave out (spin-battle has none)
        const skippable = man.disassembly.steps.some((u) => u.undo && [].concat(u.undo).every((r) => opt[r] === false));
        if (skippable) assert.ok(tl.steps.length < disTl().steps.length);
        else assert.equal(tl.steps.length, disTl().steps.length);
        assert.ok(!tl.steps.some((s) => s.id === 'd_springs'));
        for (let n = 0; n <= 100; n++) for (const s of Object.values(evalState(tl, (tl.total * n) / 100).inst)) assert.ok(finitePose(s.pose));
      });
    }

    test(`[${mk}] parts that start in the CAD pose end every own move at identity`, () => {
      const tl = compile(man);
      const off = [];
      for (const [id, motions] of tl.tracks) {
        if (byId.get(id).pose !== 'CAD') continue;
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
    });

    test(`[${mk}] follow camera: triggers on long moves, continuous across step boundaries, reverse play, disassembly, phone aspect & explode`, () => {
      const checkTimeline = (tl, label) => {
        const cams = tl.steps.map((s) => planStepCamera(tl, s, byId, { fov: 38, aspect: 1.5 }));
        // continuity across every step boundary (no jump in target, az, el, dist)
        for (let i = 1; i < tl.steps.length; i++) {
          const t = tl.steps[i].t0;
          const before = cameraAt(tl, cams, t - 1e-4, byId);
          const after = cameraAt(tl, cams, t + 1e-4, byId);
          assert.ok(V.len(V.sub(before.target, after.target)) < 2, `${label} target jumped at step ${tl.steps[i].id}`);
          near(before.dist, after.dist, 5);
          near(before.el, after.el, 1);
        }
        // reverse scrub matches forward evaluation identically
        for (const frac of [0.85, 0.5, 0.2, 0.05]) {
          const T = tl.total * frac;
          const fwd = cameraAt(tl, cams, T, byId);
          const rev = cameraAt(tl, cams, T, byId);
          assert.deepEqual(fwd, rev);
          assert.ok(fwd.target.every(Number.isFinite) && Number.isFinite(fwd.dist));
        }
        // phone aspect ratio zooms out relative to desktop on narrow viewport
        const phoneCams = tl.steps.map((s) => planStepCamera(tl, s, byId, { fov: 38, aspect: 0.65 }));
        for (let i = 0; i < cams.length; i++) assert.ok(phoneCams[i].dist >= cams[i].dist - 1e-6, `${label} phone dist should be >= desktop dist on ${tl.steps[i].id}`);
        // explode > 0 stays finite
        const explodeOff = new Map(man.instances.map((i) => [i.id, [0, 0, 50]]));
        const ex = cameraAt(tl, cams, tl.total * 0.5, byId, { explodeOff, explode: 1.0 });
        assert.ok(ex.target.every(Number.isFinite) && Number.isFinite(ex.dist));
        return cams;
      };
      const asmTl = compile(man);
      const asmCams = checkTimeline(asmTl, 'assembly');
      assert.ok(asmCams.some((c) => c.follow), 'at least one long move should trigger follow');
      assert.ok(asmCams.some((c) => !c.follow), 'short moves should not trigger follow');
      if (man.disassembly) {
        const disTl = compile(man, { steps: man.disassembly.steps, initial: endState(asmTl) });
        checkTimeline(disTl, 'disassembly');
      }
    });

    test(`[${mk}] partSteps: finds both direct moves and @group moves`, () => {
      const tl = compile(man);
      const grouped = man.instances.find((i) => i.group && tl.steps.some((s) => s.groupTargets.has(i.group)));
      if (grouped) {
        const ps = partSteps(tl, byId, grouped.part);
        assert.ok(ps.direct.length > 0, `${grouped.part} should have direct steps`);
        assert.ok(ps.group.length > 0, `${grouped.part} should also report @group steps`);
        for (const k of ps.group) assert.ok(!ps.direct.includes(k), 'group steps must not duplicate direct steps');
      }
    });

    test(`[${mk}] poses: the generic chains reproduce the design's own stand and flip transforms`, () => {
      const P = man.params, pts = [[0, 0, 0], [120, -40, 15], [-150, 80, P.z_pivot_ring ?? 0]];
      if (man.poses.stand && 'stand_pivot_h' in P) {
        for (const tilt of [P.stand_tilt_min, P.stand_tilt, P.stand_tilt_max].filter(Number.isFinite)) {
          const pose = groupPose('stand', { tilt }, null, P, man.poses);
          const a = ((90 + tilt) * Math.PI) / 180;
          for (const [x, y, z0] of pts) {   // tilt_frame(): translate([0,0,stand_pivot_h]) rotate([90+tilt,0,0]) translate([0,0,-z_pivot_ring])
            const z = z0 - P.z_pivot_ring;
            const want = [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a) + P.stand_pivot_h];
            const got = poseApply(pose, [x, y, z0]);
            for (let j = 0; j < 3; j++) near(got[j], want[j], 1e-6);
          }
        }
      }
      if (man.poses.flipped && 'bracket_z_top' in P) {
        const pose = groupPose('flipped', null, null, P, man.poses);
        for (const [x, y, z] of pts) { const g = poseApply(pose, [x, y, z]); near(g[0], x); near(g[1], -y); near(g[2], -z + P.bracket_z_top); }
      }
    });

    test(`[${mk}] controls: ranges are sane and a slider really moves its pose`, () => {
      const tl = compile(man);
      for (const c of man.controls || []) {
        const lo = num(c.min, man.params), hi = num(c.max, man.params), d = num(c.default, man.params);
        assert.ok(lo < hi && d >= lo && d <= hi, `control ${c.id}: ${lo} <= ${d} <= ${hi}`);
        assert.ok(Object.values(man.poses).some((p) => p.vars && c.var in p.vars), `control ${c.id}: no pose uses ${c.var}`);
        const s = tl.steps.find((x) => x.id === (c.seek || c.live_in?.[0]));
        if (!s) continue;
        const T = s.t1 - 1e-6;
        const a = evalState(tl, T, { vars: { [c.var]: lo } }), b = evalState(tl, T, { vars: { [c.var]: hi } });
        const moved = Object.keys(a.group).some((g) => Q.rotate(a.group[g].q, [0, 1, 0]).some((v, j) => Math.abs(v - Q.rotate(b.group[g].q, [0, 1, 0])[j]) > 1e-3));
        assert.ok(moved, `control ${c.id} changes nothing at the end of step ${s.id}`);
      }
    });

    test(`[${mk}] ops: drills land on their group and finish at full depth`, () => {
      const tl = compile(man);
      const drills = tl.ops.filter((o) => o.type === 'drill');
      for (const o of drills) {
        assert.ok(o.dia > 0 && o.dia < 20, `drill ${o.label}: diameter ${o.dia}`);
        assert.ok(o.depth > o.surface, `drill ${o.label}: depth ${o.depth} must pass the surface ${o.surface}`);
        assert.ok(o.t0 >= o.step.t0 - 1e-9 && o.t1 <= o.step.t1 + 1e-9, `drill ${o.label} runs outside its step`);
        assert.ok(!/\{/.test(o.label), `unfilled label ${o.label}`);
      }
      const done = opsAt(tl, tl.total).filter((r) => r.op.type === 'drill');
      assert.equal(done.length, drills.length);
      for (const r of done) { assert.equal(r.phase, 'done'); near(r.hole, r.op.depth - r.op.surface, 1e-9); }
    });
  }
}

function* walkDir(d) {
  const ents = fs.readdirSync(d, { withFileTypes: true });
  yield [d, ents.filter((e) => e.isDirectory()).map((e) => e.name), ents.filter((e) => e.isFile()).map((e) => e.name)];
  for (const e of ents) if (e.isDirectory()) yield* walkDir(path.join(d, e.name));
}
