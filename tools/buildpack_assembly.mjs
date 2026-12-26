#!/usr/bin/env node
// buildpack_assembly.mjs - REPO-SPECIFIC: compile one viewer manifest (exports/viewer/<mode>/manifest.json, schema 2) into the
// package's assembly.json (docs/BUILDPACK_SPEC.md). Uses the viewer's own pure maths (tools/viewer/js/anim.js) so the package
// plays exactly what the viewer plays; the round-trip test (tools/test_buildpack_roundtrip.mjs) holds it to that.
//   node tools/buildpack_assembly.mjs <manifest.json>   -> assembly.json on stdout
// Expressions are resolved to numbers here; the package carries none. A pose variable must belong to a control (sampled).
import fs from 'node:fs';
import { normKey, resolveDp, groupPose, expandOps } from './viewer/js/anim.js';
import { num } from './viewer/js/core/expr.js';

const man = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const params = man.params || {};
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const v6 = (a) => a.map(r6);
const q9 = (q) => q.map((x) => Math.round(x * 1e9) / 1e9);
const die = (msg) => { console.error(`buildpack_assembly: ${msg}`); process.exit(1); };

// controls and the poses they drive
const controls = (man.controls || []).map((c) => ({
  id: c.id, label: c.label, unit: c.unit || undefined, min: num(c.min, params), max: num(c.max, params), default: num(c.default, params),
  step: c.step || undefined, help: c.hint || c.help || undefined, steps: c.show_in || undefined,
  'x-short': c.short || undefined, 'x-digits': c.digits, 'x-live_in': c.live_in || undefined, 'x-seek': c.seek || undefined, _var: c.var,
}));
const ctlOfVar = new Map(controls.map((c) => [c._var, c]));
const poseCtl = new Map();
for (const [name, def] of Object.entries(man.poses || {})) {
  const vars = Object.keys(def.vars || {});
  if (vars.length > 1) die(`pose ${name} has ${vars.length} variables; a package pose follows one control`);
  if (vars.length === 1) {
    const c = ctlOfVar.get(vars[0]);
    if (!c) die(`pose ${name} has variable ${vars[0]} but no control drives it`);
    poseCtl.set(name, c);
  }
}
const allSteps = [...man.steps, ...(man.disassembly?.steps || [])];
const keyValue = (k, def) => {
  const v = Object.keys(def.vars)[0];
  const raw = k.vars?.[v] ?? k[v];
  return raw != null ? num(raw, params) : num(def.vars[v], params);
};
// widen each control's sample range to every value a key uses
const range = new Map(controls.map((c) => [c.id, [c.min, c.max]]));
for (const st of allSteps) for (const mv of st.moves || []) for (const n of mv.to) if (n.startsWith('@')) for (const k of mv.keys || []) {
  const pn = k.pose || man.groups?.[n.slice(1)]?.pose, c = poseCtl.get(pn);
  if (!c) continue;
  const v = keyValue(k, man.poses[pn]), r = range.get(c.id);
  r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v);
}
const poses = [];
for (const [name, def] of Object.entries(man.poses || {})) {
  const c = poseCtl.get(name);
  if (!c) {
    const p = groupPose(name, null, null, params, man.poses);
    poses.push({ id: name, title: def.title, position: v6(p.p), quaternion: q9(p.q) });
    continue;
  }
  const [lo, hi] = range.get(c.id), step = Math.min(1, c.step || 1), n = Math.ceil((hi - lo) / step - 1e-9);
  const samples = [];
  for (let k = 0; k <= n; k++) {
    const v = k === n ? hi : lo + k * step;
    const p = groupPose(name, { [c._var]: v }, null, params, man.poses);
    samples.push([r6(v), v6(p.p), q9(p.q)]);
  }
  poses.push({ id: name, title: def.title, control: c.id, samples });
}
const groups = Object.entries(man.groups || {}).map(([id, g]) => ({ id, title: g.title || id, rest: man.poses?.[g.pose] ? g.pose : undefined }));

const PROV = { CAD: 'designed', DERIVED: 'derived', HARDWARE: 'hardware', MEASURED: 'measured', ILLUSTRATIVE: 'illustrative' };
const instById = new Map(man.instances.map((i) => [i.id, i]));
const instances = man.instances.map((i) => ({
  id: i.id, part: i.part, mesh: i.mesh, group: i.group || undefined, label: i.label || undefined,
  provenance: PROV[i.pose] || die(`instance ${i.id}: unknown pose provenance ${i.pose}`), volume: i.vol, bbox: i.bbox,
}));

function step(st) {
  const motions = [];
  for (const mv of st.moves || []) {
    const names = mv.to, n = names.length, [a, b] = mv.t || [0, 1];
    const stg = Math.min(mv.stagger || 0, n > 1 ? 0.7 / (n - 1) : 0);
    names.forEach((name, k) => {
      const window = [r6(a + k * stg * (b - a)), r6(b - (n - 1 - k) * stg * (b - a))];
      const m = { target: name, window, easing: 'in_out' };
      if (mv.hideAfter) m.hide_after = true;
      if (name.startsWith('@')) {
        const g = name.slice(1);
        m.keys = mv.keys.map((k2) => {
          const pn = k2.pose || man.groups?.[g]?.pose;
          if (!man.poses?.[pn]) die(`step ${st.id}: group key without a named pose`);
          const key = { u: k2.t, pose: pn };
          if (poseCtl.has(pn)) key.value = r6(keyValue(k2, man.poses[pn]));
          const d = k2.dp ? resolveDp(k2.dp) : null;
          if (d && d.some((x) => x)) key.offset = v6(d);
          return key;
        }).sort((p, q) => p.u - q.u);
      } else {
        const center = instById.get(name)?.center || [0, 0, 0];
        const raw = mv.keys ? mv.keys : [{ t: 0, ...mv.from }, { t: 1 }];
        const keys = raw.map((k2) => normKey(k2, center)).sort((p, q) => p.t - q.t);
        const turned = keys.filter((k2) => k2.axis);
        if (turned.length) {
          const ax = JSON.stringify(turned[0].axis), pv = JSON.stringify(turned[0].pivot);
          if (turned.some((k2) => JSON.stringify(k2.axis) !== ax || JSON.stringify(k2.pivot) !== pv)) die(`step ${st.id}: one move turns about two different axes`);
          m.axis = turned[0].axis.slice(); m.pivot = turned[0].pivot.slice();
        }
        m.keys = keys.map((k2) => { const o = { u: k2.t, offset: v6(k2.dp) }; if (k2.axis && k2.deg) o.degrees = r6(k2.deg); return o; });
      }
      motions.push(m);
    });
  }
  const out = { id: st.id, stage: st.stage, title: st.title, text: st.text || undefined, warning: st.warn || undefined, source: st.src || undefined,
    duration: st.dur ?? 3, optional: st.optional || undefined };
  if (st.option) out.when = { option: st.option.replace(/^!/, ''), is: !st.option.startsWith('!') };
  if (st.camera) out.camera = { focus: st.camera.focus, az: st.camera.az, el: st.camera.el, zoom: st.camera.zoom, ...(st.camera.follow != null ? { 'x-follow': !!st.camera.follow } : {}), ...(st.camera.atEnd ? { 'x-atEnd': true } : {}) };
  const ev = {};
  if (st.verified) ev.verified = st.verified;
  if (st.notVerified) ev.not_verified = st.notVerified;
  if (st.derived?.length) ev.derived = st.derived;
  if (Object.keys(ev).length) out.evidence = ev;
  if (motions.length) out.motions = motions;
  const ops = expandOps(st.ops, params).map((o) => ({ type: o.type, window: v6(o.t), group: o.group || undefined, label: o.label || undefined, at: v6(o.at),
    axis: o.axis ? v6(o.axis) : undefined, diameter: o.dia, depth: o.depth, surface: o.surface, approach: o.approach, text: o.text }));
  if (ops.length) out.operations = ops;
  if (st.undo) out.undo = [].concat(st.undo);
  return out;
}
const stageList = (stages, steps) => Object.entries(stages || {}).filter(([id]) => steps.some((s) => s.stage === id)).map(([id, s]) => ({
  id, title: typeof s === 'string' ? s : s.title, phase: (typeof s === 'object' && s.kind === 'post_print') ? 'post_print' : 'assembly' }));

const asm = {
  units: 'mm', groups, poses,
  controls: controls.map(({ _var, ...c }) => c),
  options: (man.options || []).map((o) => ({ id: o.id, label: o.label, default: !!o.default, help: o.help, hardware: o.hardware })),
  instances,
  cameras: man.cameras,
  stages: stageList(man.stages, man.steps),
  steps: man.steps.map(step),
};
if (man.disassembly) asm.disassembly = { title: man.disassembly.title, stages: stageList(man.disassembly.stages, man.disassembly.steps), steps: man.disassembly.steps.map(step) };
if (man.demo) asm['x-demo'] = man.demo;   // pure declarative data (all numbers resolved): ignored by other 0.1.0 readers, played by vywr
process.stdout.write(JSON.stringify(asm, (k, v) => (v === undefined ? undefined : v), 1) + '\n');
