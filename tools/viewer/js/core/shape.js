// core/shape.js - Measure beyond two taps. Pure: no DOM, no three.js, node-tested (test/shape.test.mjs).
//   exact(solids, where)     a point nobody has to aim at: the centre, the outermost point on a side, or a middle plane
//   across(hit, axis)        cut the tapped object square to an axis and size the outline there: any shape, round or not
//   surface(hit)             the area of the tapped face, flat or curved, up to its sharp edges
//   whole(hit)               the area of the entire surface
import { topology, circleOf } from './measure.js';

const AXES = ['x', 'y', 'z'], SHARP = Math.cos(Math.PI / 6), FLAT = Math.cos((0.5 * Math.PI) / 180), ROUND = 0.02;
const world = (P, m, v, o) => { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; for (let k = 0; k < 3; k++) o[k] = m[k] * x + m[4 + k] * y + m[8 + k] * z + m[12 + k]; return o; };

// ---- points that need no aiming ----------------------------------------------------------------------------------------------------
export const SIDES = { left: [0, 0, 'Left'], right: [0, 1, 'Right'], front: [1, 0, 'Front'], back: [1, 1, 'Back'], bottom: [2, 0, 'Bottom'], top: [2, 1, 'Top'] };
const MIDDLE = ['middle, left to right', 'middle, front to back', 'middle of the height'];
/** solids: [{positions, index, matrix}]. where: 'centre', a side of SIDES, or 'mid-x' | 'mid-y' | 'mid-z'. Null when there is nothing */
export function exact(solids, where) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], p = [0, 0, 0];
  const each = (f) => { for (const s of solids) { const seen = new Uint8Array(s.positions.length / 3); for (const v of s.index) if (!seen[v]) { seen[v] = 1; f(world(s.positions, s.matrix, v, p)); } } };
  each((q) => { for (let k = 0; k < 3; k++) { if (q[k] < lo[k]) lo[k] = q[k]; if (q[k] > hi[k]) hi[k] = q[k]; } });
  if (!(hi[0] >= lo[0])) return null;
  const mid = lo.map((v, k) => (v + hi[k]) / 2);
  if (where === 'centre') return { kind: 'exact', point: mid, name: 'centre' };
  if (where.startsWith('mid-')) { const k = AXES.indexOf(where[4]); return { kind: 'face', plane: true, point: mid, normal: AXES.map((_, i) => +(i === k)), name: MIDDLE[k] }; }
  const [k, up, word] = SIDES[where], end = (up ? hi : lo)[k], tol = Math.max(0.005, (hi[k] - lo[k]) * 1e-5), a = [Infinity, Infinity, Infinity], b = [-Infinity, -Infinity, -Infinity];
  // a flat side has many outermost points: take the middle of them
  each((q) => { if (Math.abs(q[k] - end) <= tol) for (let i = 0; i < 3; i++) { if (q[i] < a[i]) a[i] = q[i]; if (q[i] > b[i]) b[i] = q[i]; } });
  const point = a.map((v, i) => (v + b[i]) / 2); point[k] = end;
  return { kind: 'exact', side: where, axis: k, point, name: `${word.toLowerCase()}most point`.replace('frontmost', 'front').replace('backmost', 'back').replace('topmost', 'highest').replace('bottommost', 'lowest') };
}

// ---- one outline, in 2D ------------------------------------------------------------------------------------------------------------
const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function hull(ps) {
  const s = [...ps].sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (l) => { const o = []; for (const p of l) { while (o.length > 1 && cross(o[o.length - 2], o[o.length - 1], p) <= 0) o.pop(); o.push(p); } o.pop(); return o; };
  return [...half(s), ...half(s.reverse())];
}
/** the smallest circle round the points (Welzl, without the shuffle: a hull is small) */
function around(ps) {
  const two = (a, b) => ({ c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r: dist(a, b) / 2 }), inside = (q, p) => dist(q.c, p) <= q.r * (1 + 1e-9) + 1e-9;
  const three = (a, b, c) => {
    const bx = b[0] - a[0], by = b[1] - a[1], cx = c[0] - a[0], cy = c[1] - a[1], d = 2 * (bx * cy - by * cx);
    if (Math.abs(d) < 1e-12) return [two(a, b), two(a, c), two(b, c)].sort((x, y) => y.r - x.r)[0];
    const x = (cy * (bx * bx + by * by) - by * (cx * cx + cy * cy)) / d, y = (bx * (cx * cx + cy * cy) - cx * (bx * bx + by * by)) / d;
    return { c: [a[0] + x, a[1] + y], r: Math.hypot(x, y) };
  };
  // far apart points first: the circle is nearly right from the start
  const l = ps.map((p, i) => [(i * 7919) % 1009, p]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  let q = { c: l[0], r: 0 };
  for (let i = 1; i < l.length; i++) if (!inside(q, l[i])) { q = { c: l[i], r: 0 }; for (let j = 0; j < i; j++) if (!inside(q, l[j])) { q = two(l[i], l[j]); for (let k = 0; k < j; k++) if (!inside(q, l[k])) q = three(l[i], l[j], l[k]); } }
  return q;
}
const toSeg = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = x * x + y * y, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / l)) : 0; return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); };
/** how far p is from the outline; negative outside */
function depth(p, ps) {
  let d = Infinity, odd = false;
  for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) { const a = ps[i], b = ps[j]; d = Math.min(d, toSeg(p, a, b)); if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) odd = !odd; }
  return odd ? d : -d;
}
/** the largest circle that fits inside: squares that cannot hold a better one are dropped, the rest are cut in four */
function within(ps, lo, hi) {
  const w = hi[0] - lo[0], h = hi[1] - lo[1], size = Math.min(w, h), fine = Math.max(0.002, Math.max(w, h) / 20000);
  if (!(size > 0)) return { c: lo, r: 0 };
  const cell = (x, y, s) => { const d = depth([x, y], ps); return { c: [x, y], s, d, most: d + s * Math.SQRT2 }; };
  let best = cell((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, 0);
  const open = [], s0 = size / 2;
  for (let x = lo[0] + s0; x < hi[0] + s0; x += size) for (let y = lo[1] + s0; y < hi[1] + s0; y += size) open.push(cell(x, y, s0));
  for (let i = 0; open.length && i < 1500; i++) {
    let k = 0; for (let j = 1; j < open.length; j++) if (open[j].most > open[k].most) k = j;
    const q = open[k]; open[k] = open[open.length - 1]; open.pop();
    if (q.d > best.d) best = q;
    if (q.most - best.d <= fine) break;
    const s = q.s / 2; for (const [dx, dy] of [[-s, -s], [s, -s], [-s, s], [s, s]]) { const n = cell(q.c[0] + dx, q.c[1] + dy, s); if (n.d > best.d) best = n; if (n.most - best.d > fine) open.push(n); }
  }
  return { c: best.c, r: Math.max(0, best.d) };
}
/** every size of a closed outline [[u, v], ...] */
export function outline(ps) {
  const lo = [Infinity, Infinity], hi = [-Infinity, -Infinity];
  let length = 0, area = 0;
  ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length]; length += dist(p, q); area += (p[0] * q[1] - q[0] * p[1]) / 2; for (let k = 0; k < 2; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); } });
  const H = hull(ps);
  let widest = 0, narrowest = Infinity;
  for (let i = 0; i < H.length; i++) {
    const a = H[i], b = H[(i + 1) % H.length], l = dist(a, b) || 1; let far = 0;
    for (const p of H) { const d = dist(a, p); if (d > widest) widest = d; const t = Math.abs(cross(a, b, p)) / l; if (t > far) far = t; }
    if (far < narrowest) narrowest = far;
  }
  const out = around(H), inn = within(ps, lo, hi);
  return { widest, narrowest, out, in: inn, length, area: Math.abs(area), round: ps.length >= 8 && out.r - inn.r < ROUND * out.r };
}

// ---- the cut ------------------------------------------------------------------------------------------------------------------------
/** closed outlines where the plane axis = at meets the mesh: [[u, v], ...] each, u and v the two other axes in order; open ends are dropped */
export function slice(hit, axis, at) {
  const { positions: P, index: X, matrix: m } = hit, k = AXES.indexOf(axis), [i0, i1] = [0, 1, 2].filter((i) => i !== k), n = P.length / 3;
  const d = new Float64Array(n);
  let lo = Infinity, hi = -Infinity;
  for (let v = 0; v < n; v++) { const z = m[k] * P[v * 3] + m[4 + k] * P[v * 3 + 1] + m[8 + k] * P[v * 3 + 2] + m[12 + k]; d[v] = z; if (z < lo) lo = z; if (z > hi) hi = z; }
  const e = Math.min(0.01, (hi - lo) / 1000);
  at = Math.max(lo + e, Math.min(hi - e, at));                   // a tap on the top still cuts the model
  const next = new Map(), pt = new Map(), a = [0, 0, 0], b = [0, 0, 0];
  const cut = (p, q) => {                                         // where an edge meets the plane; the same edge gives the same point in both its triangles
    if (p > q) [p, q] = [q, p];
    const key = p * n + q;
    if (!pt.has(key)) { world(P, m, p, a); world(P, m, q, b); const t = (at - d[p]) / (d[q] - d[p]); pt.set(key, [a[i0] + t * (b[i0] - a[i0]), a[i1] + t * (b[i1] - a[i1])]); }
    return key;
  };
  for (let t = 0; t < X.length; t += 3) {
    const u = X[t], v = X[t + 1], w = X[t + 2], A = d[u] >= at, B = d[v] >= at, C = d[w] >= at;
    if (A === B && B === C) continue;
    const ends = []; if (A !== B) ends.push(cut(u, v)); if (B !== C) ends.push(cut(v, w)); if (C !== A) ends.push(cut(w, u));
    for (const [x, y] of [ends, [ends[1], ends[0]]]) { const l = next.get(x); if (l) l.push(y); else next.set(x, [y]); }
  }
  const loops = [], used = new Set();
  let broken = 0;
  for (const s of next.keys()) {
    if (used.has(s)) continue;
    const keys = [s]; used.add(s);
    for (let cur = s; ;) { const q = next.get(cur).find((x) => !used.has(x)); if (q === undefined) break; used.add(q); keys.push(q); cur = q; }
    if (keys.length < 3 || !next.get(keys[keys.length - 1]).includes(s)) { broken++; continue; }
    const ps = keys.map((q) => pt.get(q)).filter((p, i, l) => dist(p, l[(i + 1) % l.length]) > 1e-6);
    if (ps.length > 2) loops.push(ps);
  }
  return { at, lo, hi, loops, broken };
}

/** the outline nearest to the tapped place, sized. Null when the surface there is not closed */
export function across(hit, axis) {
  const k = AXES.indexOf(axis), rest = [0, 1, 2].filter((i) => i !== k), c = slice(hit, axis, hit.point[k]), p = rest.map((i) => hit.point[i]);
  let best = null, near = Infinity;
  for (const l of c.loops) { const d = Math.abs(depth(p, l)); if (d < near) { near = d; best = l; } }
  if (!best) return null;
  const hole = c.loops.filter((l) => l !== best && depth(best[0], l) > 0).length % 2 === 1, o = outline(best);
  const up = ([u, v]) => { const q = [0, 0, 0]; q[k] = c.at; q[rest[0]] = u; q[rest[1]] = v; return q; };
  const main = hole ? o.in : o.out, r = o.round ? (circleOf(best.map(up))?.r ?? main.r) : main.r;
  const ring = Array.from({ length: 72 }, (_, i) => up([main.c[0] + main.r * Math.cos((i * Math.PI) / 36), main.c[1] + main.r * Math.sin((i * Math.PI) / 36)]));
  return { ...o, axis, hole, main: 2 * r, at: c.at, above: c.at - c.lo, loop: best.map(up), ring, centre: up(main.c) };
}

// ---- areas ---------------------------------------------------------------------------------------------------------------------------
function areas(hit) {
  const { positions: P, index: X, matrix: m } = hit, a = [0, 0, 0], b = [0, 0, 0], c = [0, 0, 0];
  /** the normal of triangle t into o, as long as twice its area */
  return (t, o) => {
    world(P, m, X[t * 3], a); world(P, m, X[t * 3 + 1], b); world(P, m, X[t * 3 + 2], c);
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2];
    o[0] = y1 * z2 - z1 * y2; o[1] = z1 * x2 - x1 * z2; o[2] = x1 * y2 - y1 * x2;
    return Math.hypot(o[0], o[1], o[2]);
  };
}
/** {area, flat, tris}: from the tapped triangle over its neighbours until a sharp edge. flat = one flat face, which also stops where a rounding starts */
export function surface(hit, flat = !!hit.flat) {
  const X = hit.index, { start, list } = topology(hit.positions, X), nrm = areas(hit), seen = new Uint8Array(X.length / 3), queue = [hit.triangle], n0 = [0, 0, 0], n = [0, 0, 0], o = [0, 0, 0];
  seen[hit.triangle] = 1;
  let area = 0; const l0 = nrm(hit.triangle, n0) || 1;
  for (let i = 0; i < queue.length; i++) {
    const t = queue[i], l = nrm(t, n) || 1;
    area += l / 2;
    for (let k = 0; k < 3; k++) {
      const a = X[t * 3 + k], b = X[t * 3 + ((k + 1) % 3)];
      for (let j = start[a]; j < start[a + 1]; j++) {
        const q = list[j];
        if (seen[q] || q === t || (X[q * 3] !== b && X[q * 3 + 1] !== b && X[q * 3 + 2] !== b)) continue;
        const lq = nrm(q, o), c = flat ? (o[0] * n0[0] + o[1] * n0[1] + o[2] * n0[2]) / (lq * l0) : (o[0] * n[0] + o[1] * n[1] + o[2] * n[2]) / (lq * l);
        if (lq < 1e-9 || c >= (flat ? FLAT : SHARP)) { seen[q] = 1; queue.push(q); }
      }
    }
  }
  return { area, flat, tris: Uint32Array.from(queue) };
}
export function whole(hit) { const f = areas(hit), o = [0, 0, 0]; let s = 0; for (let t = 0; t < hit.index.length / 3; t++) s += f(t, o); return s / 2; }
