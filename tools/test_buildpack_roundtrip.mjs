// Round trip: a package made by tools/export_buildpack.py must show what the viewer shows from its own data folder.
//   BUILDPACK=<x.buildpack.zip> VIEWER_DATA=projects/<p>/exports/viewer node --test tools/test_buildpack_roundtrip.mjs
// Compares (1) plates: same objects per plate, plate-local transforms and boxes within 0.01 mm; (2) for many option / skip / control
// combinations, both sequences: the same steps with the same durations, and at 7 times in every step the same visibility and the
// same world position of three points of every instance (centre and two box corners) within 0.01 mm; (3) the tilted pose at min,
// default and max of every control. A positive control breaks one transform and one key and expects the comparison to fail.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validatePackage } from './buildpack/validate.mjs';
import { inflateRaw } from './buildpack/inflate-node.mjs';
import * as P from './buildpack/player.mjs';
import { compile, endState, evalState, poseApply, poseId } from './viewer/js/anim.js';
import { num } from './viewer/js/core/expr.js';

const PKG = process.env.BUILDPACK, VD = process.env.VIEWER_DATA;
const skip = !PKG || !VD ? 'set BUILDPACK and VIEWER_DATA' : false;
const TOL = 0.01;

async function load() {
  const r = await validatePackage(fs.readFileSync(PKG), { inflateRaw });
  assert.ok(r.ok, JSON.stringify(r.errors.slice(0, 5)));
  const index = JSON.parse(fs.readFileSync(path.join(VD, 'index.json'), 'utf8'));
  const mode = Object.values(index.modes)[0];
  const man = JSON.parse(fs.readFileSync(path.join(VD, mode.manifest), 'utf8'));
  const vplates = JSON.parse(fs.readFileSync(path.join(VD, mode.plates), 'utf8'));
  return { r, man, vplates, name: path.basename(PKG).replace(/\.buildpack\.zip$/, '') };
}

function comparePlates(pk, vplates, name) {
  const vp = vplates.packages.find((p) => p.id === name);
  if (!vp) return [`viewer data has no plate set ${name}`];
  const bad = [];
  if (vp.plates.length !== pk.plates.length) bad.push(`${vp.plates.length} plates in the viewer, ${pk.plates.length} in the package`);
  vp.plates.forEach((pl, k) => {
    const q = pk.plates[k];
    if (!q || q.items.length !== pl.items.length) { bad.push(`plate ${k + 1}: item count differs`); return; }
    pl.items.forEach((it, j) => {
      const b = q.items[j], m = it.m.slice();
      m[9] += it.at[0]; m[10] += it.at[1];
      if (it.name !== b.name) bad.push(`plate ${k + 1} item ${j}: ${it.name} vs ${b.name}`);
      for (let e = 0; e < 12; e++) if (Math.abs(m[e] - b.transform[e]) > (e < 9 ? 1e-5 : TOL)) bad.push(`plate ${k + 1} ${it.name}: transform[${e}] ${m[e]} vs ${b.transform[e]}`);
      for (let e = 0; e < 6; e++) if (Math.abs(it.bbox[e] - b.bbox[e]) > TOL) bad.push(`plate ${k + 1} ${it.name}: bbox[${e}] ${it.bbox[e]} vs ${b.bbox[e]}`);
    });
  });
  return bad;
}

function compareSequences(man, asm, combo) {
  const bad = [];
  const vars = {};
  for (const c of man.controls || []) if (combo.controls?.[c.id] != null) vars[c.var] = combo.controls[c.id];
  const vAsm = compile(man, { options: combo.options, optional: combo.optional });
  const seqs = [['assembly', vAsm, P.timeline(asm, { options: combo.options, skip: combo.skip, controls: combo.controls })]];
  if (man.disassembly) seqs.push(['disassembly', compile(man, { options: combo.options, optional: combo.optional, steps: man.disassembly.steps, initial: endState(vAsm, vars) }),
    P.timeline(asm, { options: combo.options, skip: combo.skip, controls: combo.controls, sequence: 'disassembly' })]);
  for (const [seq, vt, pt] of seqs) {
    const ids = (t) => t.steps.map((s) => `${s.id}:${(s.dur ?? s.raw.duration)}`).join(' ');
    if (ids(vt) !== ids(pt)) { bad.push(`${seq}: steps differ\n viewer  ${ids(vt)}\n package ${ids(pt)}`); continue; }
    for (const s of vt.steps) for (const f of [0.0001, 0.1, 0.3, 0.5, 0.7, 0.9, 0.9999]) {
      const T = s.t0 + f * s.dur, a = evalState(vt, T, { vars }), b = P.stateAt(pt, T);
      for (const i of man.instances) {
        const va = !!a.inst[i.id]?.visible, vb = !!b.inst[i.id]?.visible;
        if (va !== vb) { bad.push(`${seq} ${s.id} t=${f}: ${i.id} visible ${va} vs ${vb}`); continue; }
        if (!va) continue;
        const g = a.group[i.group] || poseId(), ip = a.inst[i.id].pose, wb = P.worldPose(pt, b, i.id);
        const bb = i.bbox;
        for (const pnt of [i.center, bb.slice(0, 3), bb.slice(3, 6)]) {
          const x = poseApply(g, poseApply(ip, pnt)), y = P.poseApply(wb, pnt);
          const d = Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
          if (d > TOL) { bad.push(`${seq} ${s.id} t=${f}: ${i.id} is ${d.toFixed(4)} mm off`); break; }
        }
      }
      if (bad.length > 20) return bad;
    }
  }
  return bad;
}

function combos(man) {
  const opts = man.options || [];
  const out = [{ name: 'defaults' }];
  out.push({ name: 'all options on', options: Object.fromEntries(opts.map((o) => [o.id, true])) });
  out.push({ name: 'all options off', options: Object.fromEntries(opts.map((o) => [o.id, false])) });
  for (const o of opts) out.push({ name: `${o.id} flipped`, options: { [o.id]: !o.default } });
  const optional = man.steps.filter((s) => s.optional).map((s) => s.id);
  if (optional.length) out.push({ name: 'optional steps skipped', optional: Object.fromEntries(optional.map((id) => [id, false])), skip: Object.fromEntries(optional.map((id) => [id, true])) });
  for (const c of man.controls || []) for (const k of ['min', 'default', 'max'])
    out.push({ name: `control ${c.id} at ${k}`, controls: { [c.id]: num(c[k], man.params || {}) } });
  return out;
}

test('plates in the package match the viewer data within 0.01 mm', { skip }, async (t) => {
  const { r, vplates, name } = await load();
  if (!vplates.packages.some((p) => p.id === name)) { t.diagnostic(`the viewer shows no plate set ${name} (a single-part print file): plates not compared`); return; }
  assert.deepEqual(comparePlates(r.plates, vplates, name), [], 'if the print file changed after the viewer data was built, rebuild it: tools/build_viewer.py <project> --plates-only');
});

test('assembly and disassembly match the viewer for every option, skip and control combination', { skip }, async () => {
  const { r, man } = await load();
  for (const c of combos(man)) assert.deepEqual(compareSequences(man, r.assembly, c), [], c.name);
  assert.equal(r.assembly.disassembly?.steps.length ?? 0, man.disassembly?.steps.length ?? 0, 'disassembly step count');
});

test('positive control: a broken transform and a broken key are caught', { skip }, async () => {
  const { r, man, vplates, name } = await load();
  const plates = structuredClone(r.plates);
  plates.plates[0].items[0].transform[9] += 0.05;
  assert.ok(comparePlates(plates, vplates, name).length > 0, 'a 0.05 mm plate shift must be caught');
  const asm = structuredClone(r.assembly);
  const m = asm.steps.flatMap((s) => s.motions || []).find((x) => !x.target.startsWith('@'));
  m.keys[m.keys.length - 1].offset[0] += 0.05;
  assert.ok(compareSequences(man, asm, { name: 'defaults' }).length > 0, 'a 0.05 mm key shift must be caught');
  const asm2 = structuredClone(r.assembly);
  const cp = asm2.poses.find((p) => p.control);
  if (cp) { cp.samples[cp.samples.length - 1][1][2] += 0.05; assert.ok(compareSequences(man, asm2, combos(man).find((c) => c.name.endsWith('at max'))).length > 0, 'a 0.05 mm sample shift must be caught'); }
});
