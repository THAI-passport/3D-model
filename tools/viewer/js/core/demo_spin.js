// core/demo_spin.js - pure rigid-body simulation for declarative spin_launcher demos (no three.js, no DOM: node-testable).
// Matches the symmetric ball-tip top model in projects/spin-battle/verify/spin.py:
//   gravity, rolling/sliding Coulomb tip friction, Hertz pivot friction, laminar disc air drag, release spindle drag,
//   rim-touchdown detection + settle, arena boundary wall bounce, and multi-top rim-to-rim battle collisions.
// All internal physics uses SI units (metres, kg, seconds, radians); pose outputs are in millimetres + unit quaternions.
import { Q, V, poseMul } from '../anim.js';

export const G = 9.81;
const AIR_RHO = 1.2;
const AIR_NU = 1.5e-5;
const E_MAT = 1.0e9;
const SLIP_EPS = 5e-3;
const DEG = Math.PI / 180;
const RPM = 60 / (2 * Math.PI);

/** laminar disc air-drag torque magnitude (N*m) for angular speed |w| (rad/s) and outer radius r (m) */
export function dragTorque(w, r, factor = 2.0) {
  const aw = Math.abs(w);
  if (aw <= 1e-9 || r <= 0 || factor <= 0) return 0;
  return factor * 0.5 * AIR_RHO * aw * aw * Math.pow(r, 5) * 3.87 / Math.sqrt(Math.max((aw * r * r) / AIR_NU, 1));
}

/** angular speed left after the launcher spindle rubs during releaseDelay seconds (exact match to spin.py after_release) */
export function afterRelease(w0, payloadPhys, spindlePhys, mu, releaseDelay) {
  const aw = Math.abs(w0);
  if (aw <= 0) return 0;
  const torque = Math.max(0, mu) * spindlePhys.mass_kg * G * (spindlePhys.rub_r * 1e-3);
  const denom = Math.max(1e-12, payloadPhys.Ia + spindlePhys.Ia);
  const rem = Math.max(0, aw - (torque / denom) * Math.max(0, releaseDelay));
  return Math.sign(w0) * rem;
}

/** shortest-arc unit quaternion turning unit vector `a` onto unit vector `b` */
export function quatBetween(a, b) {
  const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  if (d > 0.999999) return [0, 0, 0, 1];
  if (d < -0.999999) {
    const ax = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const cx = a[1] * ax[2] - a[2] * ax[1], cy = a[2] * ax[0] - a[0] * ax[2], cz = a[0] * ax[1] - a[1] * ax[0];
    const l = Math.hypot(cx, cy, cz) || 1;
    return [cx / l, cy / l, cz / l, 0];
  }
  const cx = a[1] * b[2] - a[2] * b[1], cy = a[2] * b[0] - a[0] * b[2], cz = a[0] * b[1] - a[1] * b[0];
  const q = [cx, cy, cz, 1 + d];
  const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
}

function normQ(q) {
  const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
}

/** create one simulated rigid symmetric top from a resolved manifest.demo payload */
export function createTopBody(payload, { xMm = 0, yMm = 0, w0 = 0, leanDeg = 5, dirDeg = 0, mu = 0.3, launchKick = 0, lossless = false } = {}) {
  const ph = payload.physics;
  const m = ph.mass_kg, Ia = ph.Ia, It = ph.It, l = ph.l_m, r = ph.rim_r_m, R = payload.tip_r * 1e-3;
  const limitDeg = ph.limit_deg, cap = Math.cos(limitDeg * DEG);
  const th = Math.max(0, Math.min(85, leanDeg)) * DEG;
  const dr = dirDeg * DEG;
  const nx = Math.sin(th) * Math.cos(dr), ny = Math.sin(th) * Math.sin(dr), nz = Math.cos(th);
  const bx = xMm * 1e-3, by = yMm * 1e-3;
  // initial CoM position so ball tip kisses the table at (xMm, yMm)
  const x = bx + l * nx, y = by + l * ny;
  const vx = launchKick * Math.cos(dr), vy = launchKick * Math.sin(dr);
  const Lx = Ia * w0 * nx, Ly = Ia * w0 * ny, Lz = Ia * w0 * nz;
  const aHertz = Math.pow((3 * m * G * R) / (4 * E_MAT), 1 / 3);
  const q = quatBetween([0, 0, 1], [nx, ny, nz]);
  return {
    id: payload.id,
    label: payload.label,
    instances: payload.instances,
    pivotMm: payload.pivot.slice(),
    tipRMm: payload.tip_r,
    rimZMm: ph.rim_z_mm,
    dragFactor: lossless ? 0 : (payload.drag_factor ?? 2.0),
    mu: lossless ? 0 : Math.max(0, mu),
    m, Ia, It, l, r, R, limitDeg, cap, aHertz, lossless,
    // RK4 state: [nx, ny, nz, Lx, Ly, Lz, vx, vy, x, y]
    y: [nx, ny, nz, Lx, Ly, Lz, vx, vy, x, y],
    q,
    t: 0,
    spinTime: null,
    phase: Math.abs(w0) > 1e-3 && nz >= cap ? 'spinning' : 'tumbling',
    leanDeg: th / DEG,
    rpm: Math.abs(w0) * RPM,
    hoverMm: 0,
    collisions: 0,
    trail: [[xMm, yMm]],
    trailAcc: 0,
  };
}

/** mechanical energy (J) of a spinning top body (for lossless energy-conservation tests) */
export function topEnergy(body) {
  const [nx, ny, nz, Lx, Ly, Lz, vx, vy] = body.y;
  const La = Lx * nx + Ly * ny + Lz * nz;
  const L2 = Lx * Lx + Ly * Ly + Lz * Lz;
  const d = (Lx * ny - Ly * nx) / body.It;
  return (La * La) / (2 * body.Ia) + Math.max(0, L2 - La * La) / (2 * body.It) + body.m * G * body.l * nz
    + 0.5 * body.m * (vx * vx + vy * vy + (body.l * d) * (body.l * d));
}

function deriv(body, s, out) {
  const [nx, ny, nz, Lx, Ly, Lz, vx, vy] = s;
  const { m, Ia, It, l, r, R, mu, aHertz, dragFactor, lossless } = body;
  const La = Lx * nx + Ly * ny + Lz * nz;
  const k = La * (1 / Ia - 1 / It);
  const wx = Lx / It + k * nx, wy = Ly / It + k * ny, wz = Lz / It + k * nz;
  const rx = -l * nx, ry = -l * ny, rz = -l * nz - R;
  const cx = vx + wy * rz - wz * ry, cy = vy + wz * rx - wx * rz;
  const c = Math.sqrt(cx * cx + cy * cy + SLIP_EPS * SLIP_EPS);
  const fx = -mu * cx / c, fy = -mu * cy / c;
  const tz = -(3 * Math.PI / 16) * mu * aHertz * Math.max(-1, Math.min(1, wz));
  const T1x = ry - rz * fy, T1y = rz * fx - rx, T1z = rx * fy - ry * fx + tz;
  const D = lossless ? 0 : Math.sign(La) * dragTorque(La / Ia, r, dragFactor);
  const dx = wy * nz - wz * ny, dy = wz * nx - wx * nz, dz = wx * ny - wy * nx;
  const A = (T1x * ny - T1y * nx) / It;
  const B = (Lx * dy - Ly * dx) / It;
  const denom = 1 - m * l * A;
  const N = denom > 0.05 ? Math.max(0, (m * (G + l * B)) / denom) : m * G;
  out[0] = dx; out[1] = dy; out[2] = dz;
  out[3] = N * T1x - D * nx;
  out[4] = N * T1y - D * ny;
  out[5] = N * T1z - D * nz;
  out[6] = (N * fx) / m;
  out[7] = (N * fy) / m;
  out[8] = vx;
  out[9] = vy;
}

const _k1 = new Float64Array(10), _k2 = new Float64Array(10), _k3 = new Float64Array(10), _k4 = new Float64Array(10), _tmp = new Float64Array(10);

function rk4Substep(body, h) {
  const y = body.y;
  deriv(body, y, _k1);
  for (let i = 0; i < 10; i++) _tmp[i] = y[i] + 0.5 * h * _k1[i];
  deriv(body, _tmp, _k2);
  for (let i = 0; i < 10; i++) _tmp[i] = y[i] + 0.5 * h * _k2[i];
  deriv(body, _tmp, _k3);
  for (let i = 0; i < 10; i++) _tmp[i] = y[i] + h * _k3[i];
  deriv(body, _tmp, _k4);
  for (let i = 0; i < 10; i++) y[i] += (h / 6) * (_k1[i] + 2 * _k2[i] + 2 * _k3[i] + _k4[i]);
  const nLen = Math.hypot(y[0], y[1], y[2]) || 1;
  y[0] /= nLen; y[1] /= nLen; y[2] /= nLen;
  // advance visual orientation quaternion by angular velocity omega, then align z-axis gently onto exact RK4 normal n
  const La = y[3] * y[0] + y[4] * y[1] + y[5] * y[2];
  const kk = La * (1 / body.Ia - 1 / body.It);
  const wx = y[3] / body.It + kk * y[0], wy = y[4] / body.It + kk * y[1], wz = y[5] / body.It + kk * y[2];
  const [qx, qy, qz, qw] = body.q;
  const dq0 = 0.5 * (wx * qw + wy * qz - wz * qy);
  const dq1 = 0.5 * (-wx * qz + wy * qw + wz * qx);
  const dq2 = 0.5 * (wx * qy - wy * qx + wz * qw);
  const dq3 = 0.5 * (-wx * qx - wy * qy - wz * qz);
  let q = normQ([qx + h * dq0, qy + h * dq1, qz + h * dq2, qw + h * dq3]);
  const curN = Q.rotate(q, [0, 0, 1]);
  q = normQ(Q.mul(quatBetween(curN, [y[0], y[1], y[2]]), q));
  body.q = q;
  body.t += h;
}

/** advance one top body by dt seconds (sub-stepped at <= hMax); handles free spin, rim touchdown, arena wall and settle */
export function stepTopBody(body, dt, { arenaRadiusM = 0.18, hMax = 8e-4 } = {}) {
  if (body.phase === 'stopped' || dt <= 0) return;
  if (body.hoverMm > 0) body.hoverMm = Math.max(0, body.hoverMm - dt * 140);
  if (body.phase === 'spinning') {
    const steps = Math.max(1, Math.ceil(dt / hMax));
    const h = dt / steps;
    for (let k = 0; k < steps; k++) {
      rk4Substep(body, h);
      if (body.y[2] < body.cap) {
        body.phase = 'tumbling';
        body.spinTime = body.t;
        break;
      }
      // soft arena wall bounce on the ball-tip + rim circle
      if (arenaRadiusM > 0) {
        const bx = body.y[8] - body.l * body.y[0], by = body.y[9] - body.l * body.y[1];
        const dist = Math.hypot(bx, by), lim = Math.max(0.01, arenaRadiusM - body.r);
        if (dist > lim) {
          const ux = bx / dist, uy = by / dist;
          const over = dist - lim;
          body.y[8] -= ux * over; body.y[9] -= uy * over;
          const vn = body.y[6] * ux + body.y[7] * uy;
          if (vn > 0) {
            body.y[6] -= 1.65 * vn * ux; body.y[7] -= 1.65 * vn * uy;
            // slight nutation kick from wall bump
            body.y[3] += uy * vn * body.m * body.l * 0.35;
            body.y[4] -= ux * vn * body.m * body.l * 0.35;
          }
        }
      }
    }
  } else if (body.phase === 'tumbling') {
    // rim is rubbing on the table: settle lean toward rest angle (~limitDeg + 2 deg) while spin & translation damp rapidly
    const y = body.y;
    const dampW = Math.exp(-3.6 * dt), dampV = Math.exp(-4.5 * dt);
    y[3] *= dampW; y[4] *= dampW; y[5] *= dampW;
    y[6] *= dampV; y[7] *= dampV;
    y[8] += y[6] * dt; y[9] += y[7] * dt;
    // clamp inside arena
    if (arenaRadiusM > 0) {
      const bx = y[8] - body.l * y[0], by = y[9] - body.l * y[1], dist = Math.hypot(bx, by), lim = Math.max(0.01, arenaRadiusM - body.r);
      if (dist > lim) { const s = lim / dist; y[8] = bx * s + body.l * y[0]; y[9] = by * s + body.l * y[1]; y[6] *= -0.4; y[7] *= -0.4; }
    }
    const curLean = Math.acos(Math.max(-1, Math.min(1, y[2])));
    const restLean = Math.min(Math.PI * 0.46, (body.limitDeg + 1.5) * DEG);
    const nextLean = curLean + (restLean - curLean) * Math.min(1, dt * 8);
    const hxy = Math.hypot(y[0], y[1]);
    const ux = hxy > 1e-6 ? y[0] / hxy : 1, uy = hxy > 1e-6 ? y[1] / hxy : 0;
    y[0] = Math.sin(nextLean) * ux; y[1] = Math.sin(nextLean) * uy; y[2] = Math.cos(nextLean);
    const La = y[3] * y[0] + y[4] * y[1] + y[5] * y[2];
    const wSpin = La / body.Ia;
    const dq = Q.fromAxisAngle([y[0], y[1], y[2]], wSpin * dt);
    let q = normQ(Q.mul(dq, body.q));
    q = normQ(Q.mul(quatBetween(Q.rotate(q, [0, 0, 1]), [y[0], y[1], y[2]]), q));
    body.q = q;
    body.t += dt;
    if (Math.abs(wSpin) < 1.2 && Math.hypot(y[6], y[7]) < 0.004 && Math.abs(nextLean - restLean) < 0.01) {
      y[3] = y[4] = y[5] = y[6] = y[7] = 0;
      body.phase = 'stopped';
    }
  }
  const La = body.y[3] * body.y[0] + body.y[4] * body.y[1] + body.y[5] * body.y[2];
  body.rpm = Math.abs(La / body.Ia) * RPM;
  body.leanDeg = Math.acos(Math.max(-1, Math.min(1, body.y[2]))) / DEG;
  // sample floor trail every >= 2 mm (capped at 500 points)
  const bxMm = (body.y[8] - body.l * body.y[0]) * 1000, byMm = (body.y[9] - body.l * body.y[1]) * 1000;
  const last = body.trail[body.trail.length - 1];
  if (!last || Math.hypot(bxMm - last[0], byMm - last[1]) >= 2.0) {
    body.trail.push([bxMm, byMm]);
    if (body.trail.length > 500) body.trail.shift();
  }
}

/** resolve elastic rim-to-rim collisions between multiple active tops in the arena */
export function collideTops(bodies) {
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], b = bodies[j];
      if (a.phase === 'stopped' && b.phase === 'stopped') continue;
      const ax = a.y[8] - a.l * a.y[0], ay = a.y[9] - a.l * a.y[1];
      const bx = b.y[8] - b.l * b.y[0], by = b.y[9] - b.l * b.y[1];
      const dx = bx - ax, dy = by - ay;
      const d = Math.hypot(dx, dy);
      const minD = a.r + b.r;
      if (d >= minD) continue;
      const ux = d > 1e-6 ? dx / d : 1, uy = d > 1e-6 ? dy / d : 0;
      const invA = 1 / a.m, invB = 1 / b.m, invSum = invA + invB;
      const pen = minD - d + 1e-4;
      a.y[8] -= ux * pen * (invA / invSum); a.y[9] -= uy * pen * (invA / invSum);
      b.y[8] += ux * pen * (invB / invSum); b.y[9] += uy * pen * (invB / invSum);
      const rvx = b.y[6] - a.y[6], rvy = b.y[7] - a.y[7];
      const vn = rvx * ux + rvy * uy;
      if (vn < 0) {
        const jn = -(1 + 0.72) * vn / invSum;
        a.y[6] -= jn * invA * ux; a.y[7] -= jn * invA * uy;
        b.y[6] += jn * invB * ux; b.y[7] += jn * invB * uy;
        // tangential rim-spin clash kicks both tops sideways and drains a fraction of spin proportional to opponent's inertia
        const wa = (a.y[3] * a.y[0] + a.y[4] * a.y[1] + a.y[5] * a.y[2]) / a.Ia;
        const wb = (b.y[3] * b.y[0] + b.y[4] * b.y[1] + b.y[5] * b.y[2]) / b.Ia;
        const tx = -uy, ty = ux;
        const vtRim = (wa * a.r + wb * b.r) * 0.04;
        const jt = Math.max(-0.015, Math.min(0.015, vtRim * (1 / invSum)));
        a.y[6] += jt * invA * tx; a.y[7] += jt * invA * ty;
        b.y[6] -= jt * invB * tx; b.y[7] -= jt * invB * ty;
        // impact spin loss + nutation kick (heavier Ia holds spin better)
        const lossA = 1 - Math.min(0.12, 0.04 * (b.Ia / Math.max(1e-9, a.Ia)));
        const lossB = 1 - Math.min(0.12, 0.04 * (a.Ia / Math.max(1e-9, b.Ia)));
        for (let k = 3; k < 6; k++) { a.y[k] *= lossA; b.y[k] *= lossB; }
        a.y[3] += uy * jn * a.l * 0.5; a.y[4] -= ux * jn * a.l * 0.5;
        b.y[3] -= uy * jn * b.l * 0.5; b.y[4] += ux * jn * b.l * 0.5;
        a.collisions++; b.collisions++;
      }
    }
  }
}

/** world rigid pose {p, q} in mm that transforms a payload's CAD-assembled instances onto its live simulated body */
export function topWorldPose(body, surfaceZMm = 0) {
  const bx = (body.y[8] - body.l * body.y[0]) * 1000;
  const by = (body.y[9] - body.l * body.y[1]) * 1000;
  const th = Math.acos(Math.max(-1, Math.min(1, body.y[2])));
  // prevent rim clipping below surfaceZ when leaning past rim touchdown
  const rimLow = body.tipRMm + (body.rimZMm - body.tipRMm) * Math.cos(th) - (body.r * 1000) * Math.sin(th);
  const floorLift = rimLow < 0 ? -rimLow : 0;
  const bz = surfaceZMm + body.tipRMm + floorLift + body.hoverMm;
  const restBall = [body.pivotMm[0], body.pivotMm[1], surfaceZMm + body.tipRMm];
  const p = V.sub([bx, by, bz], Q.rotate(body.q, restBall));
  return { p, q: body.q };
}

/** fast spin-down duration estimate (seconds until rim touches, capped at tmax) for tests and previews */
export function simulateSpinTime(payload, { pullSpeed = 1.0, leanDeg = 5, mu = 0.3, spindle = null, releaseDelay = 0.35, pitchRadiusMm = 7.5, tmax = 60, hMax = 4e-4, lossless = false } = {}) {
  const wRaw = pullSpeed / (pitchRadiusMm * 1e-3);
  const w0 = spindle ? afterRelease(wRaw, payload.physics, spindle, mu, releaseDelay) : wRaw;
  const body = createTopBody(payload, { w0, leanDeg, mu, launchKick: 0, lossless });
  const e0 = topEnergy(body);
  const dt = 0.02;
  while (body.t < tmax && body.phase === 'spinning') stepTopBody(body, Math.min(dt, tmax - body.t), { arenaRadiusM: 0, hMax });
  const e1 = topEnergy(body);
  return {
    rpm0: Math.abs(w0) * RPM,
    time: body.spinTime ?? body.t,
    energyDrift: Math.abs(e1 - e0) / (body.m * G * body.l),
    phase: body.phase,
  };
}

/**
 * Complete spin_launcher demo controller state machine (pure, node-testable):
 *   phases: 'ready' (poised over active payload, live sliders tilt & aim launcher)
 *           'pulling' (ripcord pulled out in exact gear mesh, spindle & top spin up)
 *           'lifting' (launcher lifts straight up & parks aside; top coasts into release)
 *           'free' (one or more tops spinning/battling freely on the arena surface)
 */
export class SpinLauncherSim {
  constructor(demo) {
    this.demo = demo;
    this.values = Object.fromEntries((demo.controls || []).map((c) => [c.id, c.default]));
    const def = demo.payloads.find((p) => p.default) || demo.payloads[0];
    this.selectedId = def.id;
    this.phase = 'ready';
    this.phaseT = 0;
    this.pullDur = 0.28;
    this.liftDur = 0.35;
    this.spawnMm = [0, 0];
    this.active = [];        // SpinBody[] currently free on the arena
    this.lastSummary = null; // summary of the last finished top
    this.pullFrac = 0;
    this.liftFrac = 0;
    this.rackDispMm = 0;
    this.spindleDeg = 0;
    this.poisedSpinDeg = 0;
  }

  payload(id = this.selectedId) { return this.demo.payloads.find((p) => p.id === id) || this.demo.payloads[0]; }
  get pullSpeed() { return this.values.pull_speed ?? 1.0; }
  get launchAngle() { return this.values.launch_angle ?? 5; }
  get launchDir() { return this.values.launch_dir ?? 0; }
  get mu() { return this.values.surface_mu ?? this.demo.surface.mu ?? 0.30; }

  /** estimated RPM after pull & release for the current slider values */
  preview() {
    const ln = this.demo.launcher, pl = this.payload();
    const wRaw = this.pullSpeed / (ln.rack.pitch_radius * 1e-3);
    const wRel = afterRelease(wRaw, pl.physics, ln.spindle, this.mu, ln.release_delay);
    return {
      rpmRaw: Math.round(wRaw * RPM),
      rpmRelease: Math.round(wRel * RPM),
      massG: +(pl.physics.mass_kg * 1000).toFixed(1),
      limitDeg: pl.physics.limit_deg,
      willTipFast: this.launchAngle >= pl.physics.limit_deg - 1,
    };
  }

  selectPayload(id) {
    if (!this.demo.payloads.some((p) => p.id === id)) return;
    this.selectedId = id;
    if (this.phase === 'free') this.prepareAnother();
  }

  setValue(id, v) {
    const c = this.demo.controls.find((x) => x.id === id);
    if (!c || !Number.isFinite(v)) return;
    this.values[id] = Math.max(c.min, Math.min(c.max, v));
  }

  /** pick a clean spot on the arena away from any currently spinning tops */
  pickSpawn() {
    if (!this.active.length) return [0, 0];
    const R = Math.min(75, this.demo.surface.radius * 0.42);
    const candidates = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R], [R * 0.7, R * 0.7], [-R * 0.7, -R * 0.7]];
    let best = candidates[0], bestMin = -1;
    for (const [cx, cy] of candidates) {
      let md = Infinity;
      for (const b of this.active) {
        const bx = (b.y[8] - b.l * b.y[0]) * 1000, by = (b.y[9] - b.l * b.y[1]) * 1000;
        md = Math.min(md, Math.hypot(cx - bx, cy - by));
      }
      if (md > bestMin) { bestMin = md; best = [cx, cy]; }
    }
    return best;
  }

  /** ready the launcher over another unlaunched payload while existing tops keep spinning */
  prepareAnother() {
    // remove stopped tops of the newly selected id so it can be relaunched cleanly
    this.active = this.active.filter((b) => b.id !== this.selectedId);
    this.spawnMm = this.pickSpawn();
    this.phase = 'ready';
    this.phaseT = 0;
    this.pullFrac = 0; this.liftFrac = 0;
    this.rackDispMm = 0; this.spindleDeg = 0; this.poisedSpinDeg = 0;
  }

  /** trigger the ripcord pull & launch sequence */
  launch() {
    if (this.phase === 'pulling' || this.phase === 'lifting') return;
    // if re-launching the same top, replace its previous body in the arena
    this.active = this.active.filter((b) => b.id !== this.selectedId);
    if (this.phase === 'free') this.spawnMm = this.pickSpawn();
    const rk = this.demo.launcher.rack;
    this.pullDur = Math.max(0.14, Math.min(0.65, (rk.exit * 1e-3) / Math.max(0.25, this.pullSpeed)));
    this.liftDur = Math.max(0.22, this.demo.launcher.release_delay);
    this.phase = 'pulling';
    this.phaseT = 0;
    this.pullFrac = 0; this.liftFrac = 0;
    this.rackDispMm = 0; this.spindleDeg = 0; this.poisedSpinDeg = 0;
  }

  /** clear the arena and return to ready stance */
  reset() {
    this.active = [];
    this.lastSummary = null;
    this.spawnMm = [0, 0];
    this.phase = 'ready';
    this.phaseT = 0;
    this.pullFrac = 0; this.liftFrac = 0;
    this.rackDispMm = 0; this.spindleDeg = 0; this.poisedSpinDeg = 0;
  }

  get running() {
    return this.phase === 'pulling' || this.phase === 'lifting' || this.active.some((b) => b.phase !== 'stopped');
  }

  /** advance the demo by dt seconds (returns true while anything is still moving) */
  step(dt) {
    const stepDt = Math.min(0.05, Math.max(0, dt));
    const ln = this.demo.launcher, rk = ln.rack, sp = ln.spindle;
    const arenaM = this.demo.surface.radius * 1e-3;

    // step any already-free tops in the arena
    for (const b of this.active) stepTopBody(b, stepDt, { arenaRadiusM: arenaM });
    if (this.active.length > 1) collideTops(this.active);

    if (this.phase === 'pulling') {
      this.phaseT += stepDt;
      const u = Math.min(1, this.phaseT / this.pullDur);
      this.pullFrac = u;
      // accelerate smoothly across the stroke (s = u^1.5) so top visibly spins up
      const s = Math.pow(u, 1.45);
      this.rackDispMm = rk.exit * s;
      const engaged = Math.min(this.rackDispMm, rk.stroke);
      const turnsRad = engaged / rk.pitch_radius;
      this.spindleDeg = (sp.sign * turnsRad) / DEG;
      this.poisedSpinDeg = (ln.spin_sign * turnsRad) / DEG;
      if (u >= 1) {
        this.phase = 'lifting';
        this.phaseT = 0;
        // release the top onto the arena right as the ripcord exits and the launcher lifts
        const pl = this.payload();
        const wRaw = (ln.spin_sign * this.pullSpeed) / (rk.pitch_radius * 1e-3);
        const wRel = afterRelease(wRaw, pl.physics, sp, this.mu, ln.release_delay);
        const kick = 0.14 * this.pullSpeed * Math.sin(this.launchAngle * DEG);
        const body = createTopBody(pl, {
          xMm: this.spawnMm[0], yMm: this.spawnMm[1], w0: wRel,
          leanDeg: this.launchAngle, dirDeg: this.launchDir, mu: this.mu, launchKick: kick,
        });
        body.hoverMm = Math.min(14, Math.sin(this.launchAngle * DEG) * (ln.hover_r * 0.45));
        this.active.push(body);
      }
    } else if (this.phase === 'lifting') {
      this.phaseT += stepDt;
      this.liftFrac = Math.min(1, this.phaseT / this.liftDur);
      if (this.liftFrac >= 1) {
        this.phase = 'free';
        this.phaseT = 0;
      }
    }
    return this.running;
  }

  /** launcher tilt quaternion + poised height above surface for current launch_angle & launch_dir */
  poiseTransform() {
    const ln = this.demo.launcher;
    const th = this.launchAngle * DEG, dr = this.launchDir * DEG;
    const hover = Math.min(14, Math.sin(th) * (ln.hover_r * 0.45));
    // rotate around Y by +th (tilts +Z toward +X), then around Z by dr (points tilt toward launch_dir)
    const q = Q.mul(Q.fromAxisAngle([0, 0, 1], dr), Q.fromAxisAngle([0, 1, 0], th));
    return { q, hover, spawnMm: this.spawnMm };
  }

  /** posed rigid transforms for the launcher group, rack, spindle, and poised payload (before release) */
  launcherState(usePose) {
    const ln = this.demo.launcher, surfZ = this.demo.surface.z;
    const { q: qTilt, hover, spawnMm } = this.poiseTransform();
    const pl = this.payload();
    const tipWorld = [spawnMm[0], spawnMm[1], surfZ + pl.tip_r + hover];
    // shift `usePose` so launcher.origin sits on [spawnMm[0], spawnMm[1], surfZ + hover]
    const shift = [spawnMm[0] - ln.origin[0], spawnMm[1] - ln.origin[1], surfZ + hover - ln.origin[2]];
    let gPose = { p: V.add(usePose.p, shift), q: usePose.q.slice() };
    // tilt launcher around tipWorld
    const tiltPose = { q: qTilt, p: V.sub(tipWorld, Q.rotate(qTilt, tipWorld)) };
    gPose = poseMul(tiltPose, gPose);
    // during lifting, rise straight up and fade aside
    let visible = this.phase === 'ready' || this.phase === 'pulling' || this.phase === 'lifting';
    let opacity = 1;
    if (this.phase === 'lifting') {
      const s = this.liftFrac * this.liftFrac * (3 - 2 * this.liftFrac);
      gPose = { p: V.add(gPose.p, [0, -s * 40, s * ln.lift_z]), q: gPose.q };
      opacity = Math.max(0, 1 - s * 1.15);
    }
    const rk = ln.rack, sp = ln.spindle;
    const axLen = V.len(rk.axis) || 1;
    const rackPose = { p: V.scale(rk.axis, this.rackDispMm / axLen), q: Q.ident() };
    const spQ = Q.fromAxisAngle(sp.axis, this.spindleDeg * DEG);
    const spindlePose = { q: spQ, p: V.sub(sp.pivot, Q.rotate(spQ, sp.pivot)) };
    // poised payload pose (while phase is 'ready' or 'pulling', before it joins this.active)
    let poisedPose = null;
    if (this.phase === 'ready' || this.phase === 'pulling') {
      const qSpin = Q.fromAxisAngle([0, 0, 1], this.poisedSpinDeg * DEG);
      const qAll = Q.mul(qTilt, qSpin);
      const restBall = [pl.pivot[0], pl.pivot[1], surfZ + pl.tip_r];
      poisedPose = { q: qAll, p: V.sub(tipWorld, Q.rotate(qAll, restBall)) };
    }
    return { visible, opacity, groupPose: gPose, rackPose, spindlePose, poisedPose };
  }
}
