// anim.js - pure animation maths for the assembly player. No three.js, no DOM: runs under node (tools/viewer/test).
// Nothing in here knows any project: group poses, sliders and post-print operations all come from the manifest (viewer.json).
//
// Conventions: vectors [x,y,z]; quaternions [x,y,z,w]; a pose is {p, q} meaning  v' = rotate(q, v) + p.
// An instance's REST pose is the identity (the meshes are exported already placed in the assembled position, in the coordinates of
// their group). A motion moves an instance away from rest and back; the group (a whole sub-assembly, say) has its own pose on top.
//
// viewer.json step "moves" (see docs/VIEWER.md):
//   { to: [ids | "@group"], from: {...}, t: [a,b], stagger: s }      from-offset -> rest over the window [a,b] of the step
//   { to: [...], keys: [{t, dp, rot}, ...], hideAfter: true }         explicit keyframes, t in 0..1 over the move window
//   group moves use keys {t, pose: <name in manifest.poses>, vars: {name: value}, dp}   (a bare {tilt: 30} key field is read as a var)
//   manifest.poses[name] = {vars: {v: default-expr}, chain: [{t:[x,y,z]} | {rx|ry|rz: deg} | {rot: {axis, deg, pivot}}]}
//   the chain is applied to a point in order, first entry first; every number may be an expression (core/expr.js)
//   disassembly: compile(manifest, {steps: manifest.disassembly.steps, initial: endState(assemblyTimeline)}) plays a second sequence that
//   STARTS from where the assembly ended (parts visible at their end pose, groups at their end pose); see docs/VIEWER.md 3.6
//   dp  = [x,y,z] | {outx: r, dz: z} | {radial: r, dz: z}           outx = sign(cx) * r in x, radial = unit xy of the bbox centre * r
//   rot = {axis: [x,y,z], deg, pivot: [x,y,z]}                       rotation about a pivot (default the origin)

import { num, vec, fillText } from './core/expr.js';

export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  scale: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  lerp: (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
};

export const Q = {
  ident: () => [0, 0, 0, 1],
  fromAxisAngle(axis, rad) {
    const l = Math.hypot(axis[0], axis[1], axis[2]) || 1, s = Math.sin(rad / 2) / l;
    return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(rad / 2)];
  },
  mul(a, b) {
    return [
      a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
      a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
      a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
      a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
    ];
  },
  rotate(q, v) {
    // v' = v + 2w(u x v) + 2 u x (u x v)
    const [x, y, z, w] = q;
    const tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
    return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)];
  },
  slerp(a, b, s) {
    let [bx, by, bz, bw] = b, d = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw;
    if (d < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; d = -d; }
    let k0, k1;
    if (d > 0.9995) { k0 = 1 - s; k1 = s; } else {
      const th = Math.acos(d), sn = Math.sin(th);
      k0 = Math.sin((1 - s) * th) / sn; k1 = Math.sin(s * th) / sn;
    }
    const r = [a[0] * k0 + bx * k1, a[1] * k0 + by * k1, a[2] * k0 + bz * k1, a[3] * k0 + bw * k1];
    const l = Math.hypot(...r) || 1;
    return r.map((x) => x / l);
  },
};

export const ease = {
  linear: (t) => t,
  inOut: (t) => t * t * (3 - 2 * t),
  out: (t) => 1 - (1 - t) * (1 - t),
};
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const rad = (d) => (d * Math.PI) / 180;

export const poseId = () => ({ p: [0, 0, 0], q: Q.ident() });
export const poseApply = (pose, v) => V.add(Q.rotate(pose.q, v), pose.p);
/** a o b : apply b first, then a */
export const poseMul = (a, b) => ({ q: Q.mul(a.q, b.q), p: V.add(Q.rotate(a.q, b.p), a.p) });
export function poseLerp(a, b, s) { return { p: V.lerp(a.p, b.p, s), q: Q.slerp(a.q, b.q, s) }; }

// ---------------------------------------------------------------------------------------------------------------------------------
// instance offsets (keys are parameter sets so that rotations about a pivot stay circular when interpolated)
// ---------------------------------------------------------------------------------------------------------------------------------
/** raw dp spec -> [x,y,z] for an instance whose rest bbox centre is `center` */
export function resolveDp(dp, center = [0, 0, 0]) {
  if (!dp) return [0, 0, 0];
  if (Array.isArray(dp)) return dp.slice(0, 3);
  let out = [0, 0, dp.dz || 0];
  if (dp.outx !== undefined) out[0] = (center[0] >= 0 ? 1 : -1) * dp.outx;
  if (dp.radial !== undefined) {
    const l = Math.hypot(center[0], center[1]);
    const u = l > 1e-6 ? [center[0] / l, center[1] / l] : [1, 0];
    out[0] += u[0] * dp.radial; out[1] += u[1] * dp.radial;
  }
  if (dp.dx !== undefined) out[0] += dp.dx;
  if (dp.dy !== undefined) out[1] += dp.dy;
  return out;
}

/** raw key -> {t, dp, deg, axis, pivot} */
export function normKey(raw, center) {
  const r = raw.rot || null;
  let dp = raw.dp;
  if (dp === undefined) {
    if (raw.radial !== undefined || raw.outx !== undefined) dp = { radial: raw.radial, outx: raw.outx, dz: raw.dz };
    if (dp) { for (const k of Object.keys(dp)) if (dp[k] === undefined) delete dp[k]; }
  }
  return { t: raw.t ?? 0, dp: resolveDp(dp, center), deg: r ? r.deg : 0, axis: r ? r.axis : null, pivot: r ? r.pivot || [0, 0, 0] : null };
}

export function keyPose(k) {
  if (!k.axis || !k.deg) return { p: k.dp.slice(), q: Q.ident() };
  const q = Q.fromAxisAngle(k.axis, rad(k.deg));
  const c = k.pivot || [0, 0, 0];
  return { q, p: V.add(V.sub(c, Q.rotate(q, c)), k.dp) };
}

function lerpKey(a, b, s) {
  return { t: 0, dp: V.lerp(a.dp, b.dp, s), deg: a.deg + (b.deg - a.deg) * s, axis: a.axis || b.axis, pivot: a.pivot || b.pivot };
}

/** keys (normalised, sorted by t) at window fraction u in 0..1 -> pose */
export function evalKeys(keys, u, easing = ease.inOut) {
  if (u <= keys[0].t) return keyPose(keys[0]);
  const last = keys[keys.length - 1];
  if (u >= last.t) return keyPose(last);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (u >= a.t && u <= b.t) {
      const s = b.t > a.t ? (u - a.t) / (b.t - a.t) : 1;
      return keyPose(lerpKey(a, b, easing(s)));
    }
  }
  return keyPose(last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// group poses
// ---------------------------------------------------------------------------------------------------------------------------------
/** pose of a named group pose. poses = manifest.poses, params = VIEWERPARAM numbers, vars = pose variables (missing -> defaults). */
export function groupPose(name, vars, dp, params, poses = {}) {
  const def = poses[name];
  let pose = poseId();
  if (def?.fixed) pose = { p: def.fixed.p.slice(), q: def.fixed.q.slice() };          // a resolved pose (opened build packages)
  else if (def?.samples) pose = samplePose(def.samples, poseVars(def, vars, params)[Object.keys(def.vars)[0]]);
  else if (def) {
    const scope = { ...params, ...poseVars(def, vars, params) };
    for (const op of def.chain || []) {
      let step;
      if (op.t) step = { q: Q.ident(), p: vec(op.t, scope) };
      else if (op.rx !== undefined || op.ry !== undefined || op.rz !== undefined) {
        const axis = op.rx !== undefined ? [1, 0, 0] : op.ry !== undefined ? [0, 1, 0] : [0, 0, 1];
        step = { q: Q.fromAxisAngle(axis, rad(num(op.rx ?? op.ry ?? op.rz, scope))), p: [0, 0, 0] };
      } else if (op.rot) {
        const q = Q.fromAxisAngle(vec(op.rot.axis, scope), rad(num(op.rot.deg, scope)));
        const c = op.rot.pivot ? vec(op.rot.pivot, scope) : [0, 0, 0];
        step = { q, p: V.sub(c, Q.rotate(q, c)) };
      } else throw new Error(`pose ${name}: unknown chain entry ${JSON.stringify(op)}`);
      pose = poseMul(step, pose);
    }
  }
  const d = dp ? resolveDp(dp) : [0, 0, 0];
  return { q: pose.q, p: V.add(pose.p, d) };
}

/** a pose sampled against one variable: [[value, [x,y,z], [x,y,z,w]], ...], values increasing; linear + slerp between, clamped outside
 *  (the controlled poses of an opened build package, docs/BUILDPACK_SPEC.md 6) */
export function samplePose(S, v) {
  if (!(v > S[0][0])) return { p: S[0][1].slice(), q: S[0][2].slice() };
  const L = S[S.length - 1];
  if (v >= L[0]) return { p: L[1].slice(), q: L[2].slice() };
  let lo = 0, hi = S.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid][0] <= v) lo = mid; else hi = mid; }
  const s = (v - S[lo][0]) / (S[hi][0] - S[lo][0]);
  return { p: V.lerp(S[lo][1], S[hi][1], s), q: Q.slerp(S[lo][2], S[hi][2], s) };
}

/** the variables of a pose: defaults (expressions in params) overridden by the given values */
export function poseVars(def, vars, params) {
  const out = {};
  for (const [k, e] of Object.entries(def?.vars || {})) out[k] = vars && vars[k] != null ? vars[k] : num(e, params);
  return out;
}

function keyVars(k, def, params, override) {
  const v = {};
  for (const name of Object.keys(def?.vars || {})) {
    const raw = k.vars?.[name] ?? k[name];
    v[name] = override && override[name] != null ? override[name] : raw != null ? num(raw, params) : null;
  }
  return poseVars(def, v, params);
}

function evalGroupKeys(keys, u, params, poses, override) {
  const at = (k) => groupPose(k.pose, keyVars(k, poses[k.pose], params, override), k.dp, params, poses);
  if (u <= keys[0].t) return at(keys[0]);
  const last = keys[keys.length - 1];
  if (u >= last.t) return at(last);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (u >= a.t && u <= b.t) {
      const s = ease.inOut(b.t > a.t ? (u - a.t) / (b.t - a.t) : 1);
      if (a.pose === b.pose) {          // same pose: interpolate its variables and the offset, so a tilt sweeps through the angles
        const def = poses[a.pose], va = keyVars(a, def, params, override), vb = keyVars(b, def, params, override), vs = {};
        for (const n of Object.keys(va)) vs[n] = va[n] + (vb[n] - va[n]) * s;
        const da = a.dp ? resolveDp(a.dp) : [0, 0, 0], db = b.dp ? resolveDp(b.dp) : [0, 0, 0];
        return groupPose(a.pose, vs, V.lerp(da, db, s), params, poses);
      }
      return poseLerp(at(a), at(b), s);
    }
  }
  return at(last);
}

/** rest pose of a group: groups[g].pose when that names a pose, else identity */
export function restPose(tl, g) {
  const name = tl.groups[g]?.pose;
  return tl.poses[name] ? groupPose(name, null, null, tl.params, tl.poses) : poseId();
}

/** pose of a group before its first motion: where the assembly left it (a disassembly timeline) or its rest pose */
export function basePose(tl, g) {
  return tl.initial?.group[g] || restPose(tl, g);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// post-print operations (step "ops"): drill, callout
// ---------------------------------------------------------------------------------------------------------------------------------
/** expand "repeat": {"k": [0, 1, 2, 3]} into one op per value; resolve every expression with params (+ the repeat variable) */
export function expandOps(raw, params) {
  const out = [];
  for (const op of raw || []) {
    const rep = op.repeat ? Object.entries(op.repeat)[0] : null;
    const values = rep ? rep[1] : [null];
    values.forEach((val, n) => {
      const scope = rep ? { ...params, [rep[0]]: val } : params;
      const r = { type: op.type, group: op.group || null, index: n, label: op.label ? fillText(op.label, scope) : '' };
      const t = op.t ? vec(op.t, scope) : [0, 1];
      r.t = [Math.max(0, Math.min(1, t[0])), Math.max(0, Math.min(1, t[1]))];
      r.at = vec(op.at || [0, 0, 0], scope);
      if (op.type === 'drill') {
        const ax = vec(op.axis || [0, 0, -1], scope), l = V.len(ax) || 1;
        r.axis = V.scale(ax, 1 / l);
        r.dia = num(op.dia ?? 3, scope);
        r.depth = num(op.depth ?? 10, scope);
        r.surface = num(op.surface ?? 0, scope);       // distance along the axis from `at` to the part's face (where the hole shows)
        r.approach = num(op.approach ?? 12, scope);    // the bit starts this far above `at`
      } else if (op.type === 'callout') {
        r.text = fillText(op.text || '', scope);
      } else throw new Error(`unknown op type ${op.type}`);
      out.push(r);
    });
  }
  return out;
}

/** depth of a drill tip below `at` (negative = above) at window fraction u: approach, drill, retract */
export function drillTip(op, u) {
  if (u <= 0.15) return -op.approach * (1 - ease.inOut(u / 0.15));
  if (u <= 0.75) return op.depth * ease.inOut((u - 0.15) / 0.6);
  return op.depth - (op.depth + op.approach) * ease.inOut((u - 0.75) / 0.25);
}

/** every op of the steps up to T: {op, phase: 'pending'|'active'|'done', u, tip, hole} (hole: depth drilled so far, 0 = none yet) */
export function opsAt(tl, T) {
  const out = [];
  for (const o of tl.ops) {
    if (T < o.step.t0) break;
    const len = o.t1 - o.t0;
    const u = len > 0 ? clamp01((T - o.t0) / len) : 1;
    const phase = T < o.t0 ? 'pending' : T >= o.t1 ? 'done' : 'active';
    const r = { op: o, phase, u };
    if (o.type === 'drill') {
      r.tip = phase === 'active' ? drillTip(o, u) : null;
      const reached = phase === 'done' ? o.depth : phase === 'active' ? Math.max(...[0.15, 0.75].map((x) => drillTip(o, Math.min(u, x)))) : 0;
      r.hole = Math.max(0, reached - o.surface);
    }
    out.push(r);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------------------------
// compile: manifest steps -> timeline
// ---------------------------------------------------------------------------------------------------------------------------------
/**
 * @param manifest  {instances, steps, params, groups}
 * @param opts      {optional: {stepId: false}}   steps flagged "optional" are skipped when false
 *                  {options: {optionId: bool}}    build options (manifest.options): a step with option "x" plays only while x is
 *                                                 on, one with option "!x" only while it is off; a missing id takes its default
 *                  {steps}    the step list to play instead of manifest.steps (the disassembly sequence)
 *                  {initial}  endState() of the assembly: the sequence starts from that state instead of from an empty bench.
 *                             Instances hidden at that point are never shown (their moves are ignored) and a step whose moves
 *                             all fall away is skipped (for example the undo of an optional step that was left out).
 *                  evalState opts.vars = {name: value} overrides a pose variable everywhere (the spec's "controls" sliders)
 * @returns {steps, total, tracks: Map(id -> motions[]), groupTracks: Map(group -> motions[]), absent: Set, idle: Set, initial}
 *          idle = visible from the start and never moved by this sequence (only with `initial`)
 */
/** the build options with their current values: {id: bool}, defaults from manifest.options overridden by `chosen` */
export function optionValues(manifest, chosen = {}) {
  const out = {};
  for (const o of manifest.options || []) out[o.id] = typeof chosen[o.id] === 'boolean' ? chosen[o.id] : !!o.default;
  return out;
}

/** does step `st` play under these option values? (no `option` key: always) */
export function stepInOptions(st, values) {
  if (!st.option) return true;
  const neg = st.option.startsWith('!');
  const on = !!values[neg ? st.option.slice(1) : st.option];
  return neg ? !on : on;
}

export function compile(manifest, opts = {}) {
  const optional = opts.optional || {};
  const optv = optionValues(manifest, opts.options);
  const keep = (st) => !(st.optional && optional[st.id] === false) && stepInOptions(st, optv);
  // a part whose first move is in a step that is left out never gets onto the model, so later steps cannot move it either
  // (the rail kit that a "carry" step takes off, when the rail option is off)
  const firstMover = new Map();
  for (const st of opts.steps || manifest.steps) for (const mv of st.moves || []) for (const n of mv.to) if (!n.startsWith('@') && !firstMover.has(n)) firstMover.set(n, st);
  const dropped = new Set([...firstMover].filter(([, st]) => !keep(st)).map(([n]) => n));
  const ini = opts.initial || null;
  const inst = new Map(manifest.instances.map((i) => [i.id, i]));
  const steps = [], tracks = new Map(), groupTracks = new Map(), ops = [];
  let t = 0;
  for (const st of opts.steps || manifest.steps) {
    if (!keep(st)) continue;
    const dur = st.dur ?? 3;
    const s = { id: st.id, index: steps.length, stage: st.stage, title: st.title, text: st.text || '', dur, t0: t, t1: t + dur, raw: st, targets: new Set(), groupTargets: new Set() };
    const added = [];
    for (const mv of st.moves || []) {
      const names = mv.to;
      const n = names.length;
      const [a, b] = mv.t || [0, 1];
      const stg = Math.min(mv.stagger || 0, n > 1 ? 0.7 / (n - 1) : 0);
      for (let k = 0; k < n; k++) {
        const name = names[k];
        if (dropped.has(name) && !ini) continue;
        const w0 = a + k * stg * (b - a), w1 = b - (n - 1 - k) * stg * (b - a);
        const motion = { step: s, t0: t + w0 * dur, t1: t + w1 * dur, hideAfter: !!mv.hideAfter };
        if (name.startsWith('@')) {
          const g = name.slice(1);
          motion.keys = mv.keys.map((k2) => ({ ...k2, pose: k2.pose || manifest.groups?.[g]?.pose })).sort((p, q) => p.t - q.t);
          if (!groupTracks.has(g)) groupTracks.set(g, []);
          groupTracks.get(g).push(motion);
          added.push(groupTracks.get(g));
          s.groupTargets.add(g);
        } else {
          if (ini && !ini.inst[name]?.visible) continue;       // not there when the sequence starts: nothing to move
          const center = inst.get(name)?.center || [0, 0, 0];
          let keys;
          if (mv.keys) keys = mv.keys.map((k2) => normKey(k2, center));
          else keys = [normKey({ t: 0, ...mv.from }, center), normKey({ t: 1 }, center)];
          keys.sort((p, q) => p.t - q.t);
          motion.keys = keys;
          if (!tracks.has(name)) tracks.set(name, []);
          tracks.get(name).push(motion);
          s.targets.add(name);
        }
      }
    }
    const sops = expandOps(st.ops, manifest.params || {});
    if ((st.moves || []).length && !s.targets.size && !s.groupTargets.size && !sops.length) continue;   // everything it moves is gone or never came
    for (const op of sops) {
      ops.push({ ...op, step: s, t0: t + op.t[0] * dur, t1: t + op.t[1] * dur });
      s.ops = (s.ops || 0) + 1;
    }
    steps.push(s);
    t += dur;
  }
  for (const list of tracks.values()) list.sort((p, q) => p.step.t0 - q.step.t0 || p.t0 - q.t0);
  for (const list of groupTracks.values()) list.sort((p, q) => p.step.t0 - q.step.t0 || p.t0 - q.t0);
  const idle = new Set(), absent = new Set();
  for (const i of manifest.instances) {
    if (tracks.has(i.id)) continue;
    if (ini && ini.inst[i.id]?.visible) idle.add(i.id); else absent.add(i.id);
  }
  ops.sort((a, b) => a.step.t0 - b.step.t0 || a.t0 - b.t0);
  return { steps, total: t, tracks, groupTracks, absent, idle, initial: ini, ops, params: manifest.params || {}, poses: manifest.poses || {}, groups: manifest.groups || {} };
}

/** the state a timeline ends in, in the shape compile({initial}) takes: {inst: {id: {visible, pose}}, group: {g: pose}} */
export function endState(tl, vars) {
  const s = evalState(tl, tl.total, { vars });
  const inst = {};
  for (const [id, v] of Object.entries(s.inst)) inst[id] = { visible: v.visible, pose: v.pose };
  return { inst, group: s.group };
}

/** index of the step containing T (the last step at T = total) */
export function stepAt(tl, T) {
  if (!tl.steps.length) return -1;
  for (let i = tl.steps.length - 1; i >= 0; i--) if (T >= tl.steps[i].t0) return i;
  return 0;
}

/** full state at time T: per instance {visible, absent, pose, active}, per group pose, current step */
export function evalState(tl, T, opts = {}) {
  const inst = {}, group = {};
  const si = stepAt(tl, T);
  const cur = tl.steps[si];
  for (const [id, motions] of tl.tracks) {
    const i0 = tl.initial?.inst[id];
    let pose = i0 ? i0.pose : poseId(), visible = !!i0, active = false, phase = i0 ? 'placed' : 'future';
    for (const m of motions) {
      if (T < m.step.t0) break;
      visible = true; phase = 'placed';
      const len = m.t1 - m.t0;
      const u = len > 0 ? clamp01((T - m.t0) / len) : T >= m.t1 ? 1 : 0;
      pose = evalKeys(m.keys, u);
      if (T > m.t0 && T < m.t1) active = true;
      if (m.hideAfter && T >= m.t1) { visible = false; phase = 'gone'; }
    }
    inst[id] = { visible, absent: false, phase, pose, active };
  }
  for (const id of tl.absent) inst[id] = { visible: false, absent: true, phase: 'absent', pose: poseId(), active: false };
  for (const id of tl.idle || []) inst[id] = { visible: true, absent: false, phase: 'placed', pose: tl.initial.inst[id].pose, active: false };
  for (const g of Object.keys(tl.initial?.group || {})) if (!tl.groupTracks.has(g)) group[g] = tl.initial.group[g];
  for (const [g, motions] of tl.groupTracks) {
    let pose = basePose(tl, g);
    for (const m of motions) {
      if (T < m.step.t0) break;
      const len = m.t1 - m.t0;
      const u = len > 0 ? clamp01((T - m.t0) / len) : T >= m.t1 ? 1 : 0;
      pose = evalGroupKeys(m.keys, u, tl.params, tl.poses, opts.vars);
    }
    group[g] = pose;
  }
  // instances of a group that has no moves keep an identity group pose
  return { T, stepIndex: si, step: cur, inst, group };
}

// ---------------------------------------------------------------------------------------------------------------------------------
// camera
// ---------------------------------------------------------------------------------------------------------------------------------
const angDiff = (a, b) => ((((b - a) % 360) + 540) % 360) - 180;
export function lerpCam(a, b, s) {
  return { target: V.lerp(a.target, b.target, s), az: a.az + angDiff(a.az, b.az) * s, el: a.el + (b.el - a.el) * s, dist: a.dist + (b.dist - a.dist) * s };
}
/** cams: one {target, az, el, dist} per step; the camera glides to step i's view during the first part of that step */
export function camAt(tl, cams, T) {
  if (!cams.length) return null;
  const i = stepAt(tl, T), st = tl.steps[i];
  const to = cams[i], from = cams[Math.max(0, i - 1)];
  const glide = Math.min(2.4, st.dur * 0.7);
  const s = glide > 0 ? ease.inOut(clamp01((T - st.t0) / glide)) : 1;
  return lerpCam(from, to, i === 0 ? 1 : s);
}

export function camPos(c) {
  const az = rad(c.az), el = rad(c.el);
  return [c.target[0] + c.dist * Math.sin(az) * Math.cos(el), c.target[1] - c.dist * Math.cos(az) * Math.cos(el), c.target[2] + c.dist * Math.sin(el)];
}

/** world bounds {lo, hi, n, center, radius} of the focus instances in one evaluated state (optional explode offset) */
export function focusBounds(st, instById, focus, explodeOff = null, explode = 0) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  let n = 0;
  for (const id of focus) {
    const inst = instById.get(id), s = st.inst[id];
    if (!inst || !s || !s.visible) continue;
    const g = st.group[inst.group] || poseId();
    const off = explode && explodeOff ? explodeOff.get(id) : null;
    const p = off ? { p: V.add(s.pose.p, V.scale(off, explode)), q: s.pose.q } : s.pose;
    const pose = poseMul(g, p), b = inst.bbox;
    for (let k = 0; k < 8; k++) {
      const w = poseApply(pose, [k & 1 ? b[3] : b[0], k & 2 ? b[4] : b[1], k & 4 ? b[5] : b[2]]);
      for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], w[a]); hi[a] = Math.max(hi[a], w[a]); }
    }
    n++;
  }
  const center = n ? [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2] : [0, 0, 0];
  const radius = n ? V.len(V.sub(hi, lo)) / 2 : 0;
  return { lo, hi, n, center, radius };
}

/**
 * Pure step camera planner (node-tested). Samples start, mid and end poses of the step so both long translations and lift/flip arcs
 * are measured. When the focus centre travels farther than max(120 mm, 0.6 x single-pose radius), the step switches to `follow: true`:
 * the view is sized for one pose and tracks the focus live in `cameraAt()`. Never reads user hide/fade state.
 */
export function planStepCamera(tl, step, instById, { fov = 38, aspect = 1.5, opts = {}, allIds = null } = {}) {
  const spec = step.raw.camera || {};
  const times = [step.t0 + 1e-6, (step.t0 + step.t1) / 2, step.t1 - 1e-6];
  const states = times.map((T) => evalState(tl, T, opts));
  const focus = spec.focus && spec.focus.length ? spec.focus : (allIds || [...instById.keys()]);
  const per = states.map((st) => focusBounds(st, instById, focus)).filter((b) => b.n);
  if (!per.length) return { target: [0, 0, 100], endTarget: [0, 0, 100], az: spec.az ?? 38, el: spec.el ?? 35, dist: 1200, follow: false, focus, travel: 0, rOne: 0 };
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const b of per) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], b.lo[a]); hi[a] = Math.max(hi[a], b.hi[a]); }
  const target = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
  const tanHalf = Math.tan(rad(fov) / 2);
  const half = Math.min(tanHalf, tanHalf * (aspect || 1));
  const effFov = 2 * Math.atan(half);
  const distFor = (r) => Math.max(220, ((Math.max(60, r) / Math.sin(effFov / 2)) * 1.05) / (spec.zoom || 1));
  const radius = V.len(V.sub(hi, lo)) / 2;
  const rOne = Math.max(...per.map((b) => b.radius));
  let travel = 0;
  for (let i = 0; i < per.length; i++) for (let j = i + 1; j < per.length; j++) travel = Math.max(travel, V.len(V.sub(per[i].center, per[j].center)));
  const follow = spec.follow != null ? !!spec.follow : travel > Math.max(120, rOne * 0.6);
  const endB = focusBounds(states[states.length - 1], instById, focus);
  const endTarget = follow && endB.n ? endB.center : target;
  return { target, endTarget, az: spec.az ?? 38, el: spec.el ?? 35, dist: distFor(follow ? rOne * 1.15 : radius), follow, focus, travel, rOne };
}

/**
 * Pure camera pose at time T, including live focus tracking for `follow` steps and seamless hand-off across step boundaries.
 * Eases in from the previous step's `endTarget` over the opening glide, so forward play, reverse scrub and disassembly never jump.
 */
export function cameraAt(tl, cams, T, instById, { state = null, opts = {}, explodeOff = null, explode = 0 } = {}) {
  const c = camAt(tl, cams, T);
  if (!c) return null;
  const i = stepAt(tl, T), cam = cams[i];
  const prevFollows = i > 0 && cams[i - 1].follow;
  if (cam?.follow || prevFollows) {
    const st = state || evalState(tl, T, opts);
    let goal = cam.target;
    if (cam.follow) {
      const b = focusBounds(st, instById, cam.focus, explodeOff, explode);
      if (b.n) goal = b.center;
    }
    const step = tl.steps[i], g = Math.min(2.4, step.dur * 0.7);
    const e = ease.inOut(g > 0 ? clamp01((T - step.t0) / g) : 1);
    const prev = i === 0 ? goal : (cams[i - 1].endTarget || cams[i - 1].target);
    c.target = V.lerp(prev, goal, e);
  }
  return c;
}

/**
 * Steps (0-based indices) that move a part:
 * - `direct`: steps where any instance of `partId` is in `step.targets` (placed, fastened or removed directly)
 * - `group`:  steps (not in `direct`) where a visible instance of `partId` moves as part of a `@group`
 */
export function partSteps(tl, instById, partId) {
  const direct = [], group = [];
  const partInsts = [...instById.values()].filter((i) => i.part === partId);
  if (!partInsts.length) return { direct, group };
  for (let k = 0; k < tl.steps.length; k++) {
    const st = tl.steps[k];
    if ([...st.targets].some((id) => instById.get(id)?.part === partId)) { direct.push(k); continue; }
    if (!st.groupTargets.size) continue;
    const inMovedGroup = partInsts.filter((i) => i.group && st.groupTargets.has(i.group));
    if (!inMovedGroup.length) continue;
    const state = evalState(tl, st.t0 + 1e-6);
    if (inMovedGroup.some((i) => state.inst[i.id]?.visible)) group.push(k);
  }
  return { direct, group };
}
