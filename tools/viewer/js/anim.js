// anim.js - pure animation maths for the assembly player. No three.js, no DOM: runs under node (tools/viewer/test).
//
// Conventions: vectors [x,y,z]; quaternions [x,y,z,w]; a pose is {p, q} meaning  v' = rotate(q, v) + p.
// An instance's REST pose is the identity (the meshes are exported already placed in the assembled position, in the coordinates of
// their group). A motion moves an instance away from rest and back; the group (the whole bezel, say) has its own pose on top.
//
// viewer.json step "moves" (see docs/VIEWER.md):
//   { to: [ids | "@group"], from: {...}, t: [a,b], stagger: s }      from-offset -> rest over the window [a,b] of the step
//   { to: [...], keys: [{t, dp, rot}, ...], hideAfter: true }         explicit keyframes, t in 0..1 over the move window
//   group moves use keys {t, pose: "bench|flipped|stand", tilt, dp}
//   dp  = [x,y,z] | {outx: r, dz: z} | {radial: r, dz: z}           outx = sign(cx) * r in x, radial = unit xy of the bbox centre * r
//   rot = {axis: [x,y,z], deg, pivot: [x,y,z]}                       rotation about a pivot (default the origin)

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
/** named group pose. params come from the manifest (VIEWERPARAM lines of export_parts.scad). */
export function groupPose(name, tilt, dp, params) {
  const d = dp ? resolveDp(dp) : [0, 0, 0];
  let pose;
  if (name === 'flipped') {
    pose = { q: Q.fromAxisAngle([1, 0, 0], Math.PI), p: [0, 0, params.bracket_z_top ?? 0] };
  } else if (name === 'stand') {
    // tilt_frame(e) = translate([0,0,pivot_h]) rotate([90+e,0,0]) translate([0,0,-z_pivot_ring])
    const q = Q.fromAxisAngle([1, 0, 0], rad(90 + (tilt ?? params.stand_tilt ?? 30)));
    pose = { q, p: V.add(Q.rotate(q, [0, 0, -(params.z_pivot_ring ?? 0)]), [0, 0, params.stand_pivot_h ?? 0]) };
  } else pose = poseId();
  return { q: pose.q, p: V.add(pose.p, d) };
}

function evalGroupKeys(keys, u, params, tiltOverride) {
  const at = (k) => groupPose(k.pose, tiltOverride != null && k.pose === 'stand' ? tiltOverride : k.tilt, k.dp, params);
  if (u <= keys[0].t) return at(keys[0]);
  const last = keys[keys.length - 1];
  if (u >= last.t) return at(last);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (u >= a.t && u <= b.t) {
      const s = ease.inOut(b.t > a.t ? (u - a.t) / (b.t - a.t) : 1);
      if (a.pose === b.pose) {
        const ta = tiltOverride != null && a.pose === 'stand' ? tiltOverride : a.tilt ?? params.stand_tilt ?? 30;
        const tb = tiltOverride != null && b.pose === 'stand' ? tiltOverride : b.tilt ?? params.stand_tilt ?? 30;
        const da = a.dp ? resolveDp(a.dp) : [0, 0, 0], db = b.dp ? resolveDp(b.dp) : [0, 0, 0];
        return groupPose(a.pose, ta + (tb - ta) * s, V.lerp(da, db, s), params);
      }
      return poseLerp(at(a), at(b), s);
    }
  }
  return at(last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// compile: manifest steps -> timeline
// ---------------------------------------------------------------------------------------------------------------------------------
/**
 * @param manifest  {instances, steps, params, groups}
 * @param opts      {optional: {stepId: false}}   steps flagged "optional" are skipped when false
 * @returns {steps, total, tracks: Map(id -> motions[]), groupTracks: Map(group -> motions[]), absent: Set}
 */
export function compile(manifest, opts = {}) {
  const optional = opts.optional || {};
  const inst = new Map(manifest.instances.map((i) => [i.id, i]));
  const steps = [], tracks = new Map(), groupTracks = new Map();
  let t = 0;
  for (const st of manifest.steps) {
    if (st.optional && optional[st.id] === false) continue;
    const dur = st.dur ?? 3;
    const s = { id: st.id, index: steps.length, stage: st.stage, title: st.title, text: st.text || '', dur, t0: t, t1: t + dur, raw: st, targets: new Set(), groupTargets: new Set() };
    for (const mv of st.moves || []) {
      const names = mv.to;
      const n = names.length;
      const [a, b] = mv.t || [0, 1];
      const stg = Math.min(mv.stagger || 0, n > 1 ? 0.7 / (n - 1) : 0);
      for (let k = 0; k < n; k++) {
        const name = names[k];
        const w0 = a + k * stg * (b - a), w1 = b - (n - 1 - k) * stg * (b - a);
        const motion = { step: s, t0: t + w0 * dur, t1: t + w1 * dur, hideAfter: !!mv.hideAfter };
        if (name.startsWith('@')) {
          const g = name.slice(1);
          motion.keys = mv.keys.map((k2) => ({ t: k2.t, pose: k2.pose || 'bench', tilt: k2.tilt, dp: k2.dp })).sort((p, q) => p.t - q.t);
          if (!groupTracks.has(g)) groupTracks.set(g, []);
          groupTracks.get(g).push(motion);
          s.groupTargets.add(g);
        } else {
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
    steps.push(s);
    t += dur;
  }
  for (const list of tracks.values()) list.sort((p, q) => p.step.t0 - q.step.t0 || p.t0 - q.t0);
  for (const list of groupTracks.values()) list.sort((p, q) => p.step.t0 - q.step.t0 || p.t0 - q.t0);
  const absent = new Set(manifest.instances.filter((i) => !tracks.has(i.id)).map((i) => i.id));
  return { steps, total: t, tracks, groupTracks, absent, params: manifest.params || {} };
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
    let pose = poseId(), visible = false, active = false, phase = 'future';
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
  for (const [g, motions] of tl.groupTracks) {
    let pose = groupPose('bench', 0, null, tl.params);
    for (const m of motions) {
      if (T < m.step.t0) break;
      const len = m.t1 - m.t0;
      const u = len > 0 ? clamp01((T - m.t0) / len) : T >= m.t1 ? 1 : 0;
      pose = evalGroupKeys(m.keys, u, tl.params, opts.tiltOverride);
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
