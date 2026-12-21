// player.mjs - the reference evaluation of assembly.json (docs/BUILDPACK_SPEC.md "Playing the steps"). Pure, no DOM.
// Given options, skipped optional steps and control values it answers: which steps play, for how long, and where every instance
// and group is at time T. A reader that draws a package must give the same poses (the round-trip test holds the repo to this).
// Poses are {p: [x,y,z], q: [x,y,z,w]} meaning v' = rotate(q, v) + p, all in millimetres, right-handed, Z up.

export const Q = {
  ident: () => [0, 0, 0, 1],
  axisAngle(axis, deg) {
    const l = Math.hypot(axis[0], axis[1], axis[2]) || 1, s = Math.sin((deg * Math.PI) / 360) / l;
    return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos((deg * Math.PI) / 360)];
  },
  mul: (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]],
  rotate(q, v) {
    const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
    return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)];
  },
  slerp(a, b, s) {
    let [bx, by, bz, bw] = b, d = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw;
    if (d < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; d = -d; }
    let k0 = 1 - s, k1 = s;
    if (d <= 0.9995) { const th = Math.acos(d), sn = Math.sin(th); k0 = Math.sin((1 - s) * th) / sn; k1 = Math.sin(s * th) / sn; }
    const r = [a[0] * k0 + bx * k1, a[1] * k0 + by * k1, a[2] * k0 + bz * k1, a[3] * k0 + bw * k1], l = Math.hypot(...r) || 1;
    return r.map((x) => x / l);
  },
};
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const lerp3 = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s];
const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const EASE = { in_out: (t) => t * t * (3 - 2 * t), linear: (t) => t };
export const poseId = () => ({ p: [0, 0, 0], q: Q.ident() });
/** a then b: apply a first */
export const poseThen = (a, b) => ({ q: Q.mul(b.q, a.q), p: add(Q.rotate(b.q, a.p), b.p) });
export const poseApply = (pose, v) => add(Q.rotate(pose.q, v), pose.p);
const poseLerp = (a, b, s) => ({ p: lerp3(a.p, b.p, s), q: Q.slerp(a.q, b.q, s) });

/** an instance key: T(offset) after a turn of `degrees` about `axis` through `pivot` */
function instKeyPose(m, offset, deg) {
  if (!m.axis || !deg) return { p: offset.slice(), q: Q.ident() };
  const q = Q.axisAngle(m.axis, deg), c = m.pivot || [0, 0, 0];
  return { q, p: add(sub(c, Q.rotate(q, c)), offset) };
}
function evalInstMotion(m, u) {
  const k = m.keys, ease = EASE[m.easing || 'in_out'];
  const at = (x) => instKeyPose(m, x.offset, x.degrees || 0);
  if (u <= k[0].u) return at(k[0]);
  if (u >= k[k.length - 1].u) return at(k[k.length - 1]);
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    if (u >= a.u && u <= b.u) {
      const s = ease(b.u > a.u ? (u - a.u) / (b.u - a.u) : 1);
      return instKeyPose(m, lerp3(a.offset, b.offset, s), (a.degrees || 0) + ((b.degrees || 0) - (a.degrees || 0)) * s);
    }
  }
  return at(k[k.length - 1]);
}

/** a named pose at a control value (controlled poses are sampled; outside the samples the value is clamped) */
export function poseAt(asm, id, value) {
  const p = (asm.poses || []).find((x) => x.id === id);
  if (!p) return poseId();
  if (!p.control) return { p: p.position.slice(), q: p.quaternion.slice() };
  const S = p.samples;
  if (value <= S[0][0]) return { p: S[0][1].slice(), q: S[0][2].slice() };
  if (value >= S[S.length - 1][0]) return { p: S[S.length - 1][1].slice(), q: S[S.length - 1][2].slice() };
  let lo = 0, hi = S.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid][0] <= value) lo = mid; else hi = mid; }
  const s = (value - S[lo][0]) / (S[hi][0] - S[lo][0]);
  return { p: lerp3(S[lo][1], S[hi][1], s), q: Q.slerp(S[lo][2], S[hi][2], s) };
}
function evalGroupMotion(asm, m, u, controls) {
  const k = m.keys, ease = EASE[m.easing || 'in_out'];
  const ctl = (key) => (asm.poses || []).find((x) => x.id === key.pose)?.control;
  const val = (key) => { const c = ctl(key); return c && controls[c] != null ? controls[c] : key.value; };
  const at = (key) => { const p = poseAt(asm, key.pose, val(key)); return { q: p.q, p: add(p.p, key.offset || [0, 0, 0]) }; };
  if (u <= k[0].u) return at(k[0]);
  if (u >= k[k.length - 1].u) return at(k[k.length - 1]);
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    if (u >= a.u && u <= b.u) {
      const s = ease(b.u > a.u ? (u - a.u) / (b.u - a.u) : 1);
      if (a.pose === b.pose) {
        const va = val(a), vb = val(b);
        const v = va == null ? null : va + (vb - va) * s;
        const p = poseAt(asm, a.pose, v);
        return { q: p.q, p: add(p.p, lerp3(a.offset || [0, 0, 0], b.offset || [0, 0, 0], s)) };
      }
      return poseLerp(at(a), at(b), s);
    }
  }
  return at(k[k.length - 1]);
}

export function optionValues(asm, chosen = {}) {
  const out = {};
  for (const o of asm.options || []) out[o.id] = typeof chosen[o.id] === 'boolean' ? chosen[o.id] : !!o.default;
  return out;
}
export function controlValues(asm, chosen = {}) {
  const out = {};
  for (const c of asm.controls || []) if (chosen[c.id] != null) out[c.id] = Math.min(c.max, Math.max(c.min, chosen[c.id]));
  return out;
}
function restOf(asm, g, controls) {
  const gr = (asm.groups || []).find((x) => x.id === g);
  if (!gr?.rest) return poseId();
  const p = (asm.poses || []).find((x) => x.id === gr.rest);
  const c = p?.control && (asm.controls || []).find((x) => x.id === p.control);
  return poseAt(asm, gr.rest, c ? (controls[c.id] ?? c.default) : 0);
}

/**
 * @param opts {options: {id: bool}, skip: {stepId: true}, controls: {id: value}, sequence: 'assembly' | 'disassembly'}
 * The disassembly starts from the end state of the assembly played with the same options, skips and controls.
 */
export function timeline(asm, opts = {}) {
  const optv = optionValues(asm, opts.options), controls = controlValues(asm, opts.controls), skip = opts.skip || {};
  const dis = opts.sequence === 'disassembly';
  const initial = dis ? endState(timeline(asm, { ...opts, sequence: 'assembly' })) : null;
  const seq = dis ? asm.disassembly?.steps || [] : asm.steps;
  const keep = (st) => !(st.optional && skip[st.id]) && (!st.when || optv[st.when.option] === st.when.is);
  const firstMover = new Map();
  for (const st of seq) for (const m of st.motions || []) if (!m.target.startsWith('@') && !firstMover.has(m.target)) firstMover.set(m.target, st);
  const dropped = new Set([...firstMover].filter(([, st]) => !keep(st)).map(([n]) => n));
  const steps = [], tracks = new Map(), gtracks = new Map(), ops = [];
  let t = 0;
  for (const st of seq) {
    if (!keep(st)) continue;
    const dur = st.duration, s = { id: st.id, index: steps.length, t0: t, t1: t + dur, raw: st, targets: new Set(), groups: new Set() };
    for (const m of st.motions || []) {
      const mm = { ...m, step: s, t0: t + m.window[0] * dur, t1: t + m.window[1] * dur };
      if (m.target.startsWith('@')) {
        const g = m.target.slice(1);
        if (!gtracks.has(g)) gtracks.set(g, []);
        gtracks.get(g).push(mm); s.groups.add(g);
      } else {
        if (!initial && dropped.has(m.target)) continue;
        if (initial && !initial.inst[m.target]?.visible) continue;
        if (!tracks.has(m.target)) tracks.set(m.target, []);
        tracks.get(m.target).push(mm); s.targets.add(m.target);
      }
    }
    if ((st.motions || []).length && !s.targets.size && !s.groups.size && !(st.operations || []).length) continue;
    for (const op of st.operations || []) ops.push({ ...op, step: s, t0: t + (op.window || [0, 1])[0] * dur, t1: t + (op.window || [0, 1])[1] * dur });
    steps.push(s);
    t += dur;
  }
  const byTime = (a, b) => a.step.t0 - b.step.t0 || a.t0 - b.t0;
  for (const l of tracks.values()) l.sort(byTime);
  for (const l of gtracks.values()) l.sort(byTime);
  return { asm, steps, total: t, tracks, gtracks, ops, initial, controls };
}

export function stepAt(tl, T) {
  for (let i = tl.steps.length - 1; i >= 0; i--) if (T >= tl.steps[i].t0) return i;
  return tl.steps.length ? 0 : -1;
}

/** state at time T: inst {id: {visible, pose}} (pose in the group frame, applied after the rest pose), group {id: pose} */
export function stateAt(tl, T) {
  const inst = {}, group = {};
  const ini = tl.initial;
  for (const i of tl.asm.instances) {
    const motions = tl.tracks.get(i.id);
    let pose = ini?.inst[i.id]?.pose || poseId(), visible = !!ini?.inst[i.id]?.visible;
    for (const m of motions || []) {
      if (T < m.step.t0) break;
      visible = true;
      const len = m.t1 - m.t0, u = len > 0 ? clamp01((T - m.t0) / len) : T >= m.t1 ? 1 : 0;
      pose = evalInstMotion(m, u);
      if (m.hide_after && T >= m.t1) visible = false;
    }
    inst[i.id] = { visible, pose };
  }
  for (const g of tl.asm.groups || []) {
    let pose = ini?.group[g.id] || restOf(tl.asm, g.id, tl.controls);
    for (const m of tl.gtracks.get(g.id) || []) {
      if (T < m.step.t0) break;
      const len = m.t1 - m.t0, u = len > 0 ? clamp01((T - m.t0) / len) : T >= m.t1 ? 1 : 0;
      pose = evalGroupMotion(tl.asm, m, u, tl.controls);
    }
    group[g.id] = pose;
  }
  return { T, step: stepAt(tl, T), inst, group };
}

export function endState(tl) { const s = stateAt(tl, tl.total); return { inst: s.inst, group: s.group }; }

/** world pose of an instance in a state: rest, then its motion pose, then its group's pose */
export function worldPose(tl, state, id) {
  const i = tl.asm.instances.find((x) => x.id === id);
  const rest = i.rest ? { p: i.rest.position, q: i.rest.quaternion } : poseId();
  const g = i.group ? state.group[i.group] || poseId() : poseId();
  return poseThen(poseThen(rest, state.inst[id].pose), g);
}
