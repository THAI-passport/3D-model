// core/printcheck.js - what may go wrong when a shape is printed as it stands. Pure: no DOM, no three.js, node-tested (test/printcheck.test.mjs).
//   check(items, {angle})   a generator: it yields often, so the page stays alive while a large model is looked at. Its return value:
//     {overhangs, thin: [area], bridges (count, left unmarked), open: [{item, edges}], openCount, shared, contact mm², low: [item], unchecked}
//     area = {item, tris (Uint32Array), area mm², at [x, y, z], normal, r}
//   layDown(normal)         the turn that puts this side on the bed
// An item is {id, plate, positions, index, matrix (16, column-major, world), open, over}. World is millimetres, z is up.
import { topology } from './measure.js';

export const ANGLE = 45, THIN = 0.8, MIN_AREA = 4, NARROW = 0.5, BRIDGE = 10, MAX_TRIANGLES = 1000000;
const NEAR_BED = 0.3, TOUCH = 0.05, SLACK = 0.5, CHUNK = 20000;      // mm above the bed that is still first layer; a face lying on it; degrees that do not count
const rad = (d) => (d * Math.PI) / 180;

/** bounding boxes over triangles sorted along a space-filling curve: a heap-shaped tree, small and quick to make */
class Tree {
  constructor(P, idx) {
    const n = idx.length / 3, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < P.length; i++) { const k = i % 3; if (P[i] < lo[k]) lo[k] = P[i]; if (P[i] > hi[k]) hi[k] = P[i]; }
    const s = lo.map((v, k) => 1023 / (3 * (hi[k] - v) || 1)), spread = (x) => { x = (x | (x << 16)) & 0x30000ff; x = (x | (x << 8)) & 0x300f00f; x = (x | (x << 4)) & 0x30c30c3; return (x | (x << 2)) & 0x9249249; };
    const key = new Uint32Array(n);
    for (let t = 0; t < n; t++) {
      let c = 0;
      for (let k = 0; k < 3; k++) c |= spread(Math.min(1023, Math.max(0, (P[idx[t * 3] * 3 + k] + P[idx[t * 3 + 1] * 3 + k] + P[idx[t * 3 + 2] * 3 + k] - 3 * lo[k]) * s[k])) | 0) << k;
      key[t] = c;
    }
    let order = new Uint32Array(n), other = new Uint32Array(n);
    for (let t = 0; t < n; t++) order[t] = t;
    for (let sh = 0; sh < 30; sh += 10) {
      const count = new Uint32Array(1025);
      for (let t = 0; t < n; t++) count[((key[t] >>> sh) & 1023) + 1]++;
      for (let i = 0; i < 1024; i++) count[i + 1] += count[i];
      for (let i = 0; i < n; i++) other[count[(key[order[i]] >>> sh) & 1023]++] = order[i];
      [order, other] = [other, order];
    }
    let leaves = 1; while (leaves * 4 < n) leaves *= 2;
    const box = new Float32Array(leaves * 12);
    for (let i = leaves * 2 - 1; i > 0; i--) {
      const o = i * 6;
      for (let k = 0; k < 3; k++) { box[o + k] = Infinity; box[o + 3 + k] = -Infinity; }
      if (i >= leaves) for (let q = (i - leaves) * 4, e = Math.min(n, q + 4); q < e; q++) for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) { const v = P[idx[order[q] * 3 + c] * 3 + k]; if (v < box[o + k]) box[o + k] = v; if (v > box[o + 3 + k]) box[o + 3 + k] = v; }
      else for (let k = 0; k < 3; k++) { box[o + k] = Math.min(box[2 * o + k], box[2 * o + 6 + k]); box[o + 3 + k] = Math.max(box[2 * o + 3 + k], box[2 * o + 9 + k]); }
    }
    Object.assign(this, { P, idx, n, order, leaves, box, stack: new Int32Array(64), t: 0 });
  }
  /** the first triangle within `far` along a ray (not `skip`), or -1; this.t = how far */
  cast(x, y, z, dx, dy, dz, far, skip = -1) {
    const { P, idx, n, order, leaves, box, stack } = this, E = 1e-4;
    const x0 = Math.min(x, x + dx * far) - E, x1 = Math.max(x, x + dx * far) + E, y0 = Math.min(y, y + dy * far) - E, y1 = Math.max(y, y + dy * far) + E, z0 = Math.min(z, z + dz * far) - E, z1 = Math.max(z, z + dz * far) + E;
    let top = 0, best = -1; stack[top++] = 1; this.t = far;
    while (top) {
      const i = stack[--top], o = i * 6;
      if (box[o] > x1 || box[o + 3] < x0 || box[o + 1] > y1 || box[o + 4] < y0 || box[o + 2] > z1 || box[o + 5] < z0) continue;      // the rays are short: their own box is a good enough test
      if (i < leaves) { stack[top++] = 2 * i; stack[top++] = 2 * i + 1; continue; }
      for (let q = (i - leaves) * 4, e = Math.min(n, q + 4); q < e; q++) {
        const t = order[q];
        if (t === skip) continue;
        const a = idx[t * 3] * 3, b = idx[t * 3 + 1] * 3, c = idx[t * 3 + 2] * 3;
        const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
        const px = dy * vz - dz * vy, py = dz * vx - dx * vz, pz = dx * vy - dy * vx, det = ux * px + uy * py + uz * pz;
        if (Math.abs(det) < 1e-14) continue;
        const sx = x - P[a], sy = y - P[a + 1], sz = z - P[a + 2], u = (sx * px + sy * py + sz * pz) / det;
        if (u < -1e-6 || u > 1 + 1e-6) continue;
        const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, v = (dx * qx + dy * qy + dz * qz) / det;
        if (v < -1e-6 || u + v > 1 + 1e-6) continue;
        const d = (vx * qx + vy * qy + vz * qz) / det;
        if (d > 1e-3 && d < this.t) { this.t = d; best = t; }
      }
    }
    return best;
  }
}

/** a mesh in the way it is turned and scaled, without its place: copies share it */
class Shape {
  constructor(e) {
    const p = e.positions, m = e.matrix, P = this.P = new Float32Array(p.length), I = this.idx = e.index;
    for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) P[i + k] = m[k] * p[i] + m[4 + k] * p[i + 1] + m[8 + k] * p[i + 2];
    this.n = I.length / 3; this.top = topology(p, I); this.results = new Map(); this.nrm = [0, 0, 0];
    let v = 0;
    for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; v += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
    this.out = v < 0 ? -1 : 1;                   // mirrored, or written inside out: turn every face around
    this.lo = [Infinity, Infinity, Infinity]; this.hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < P.length; i++) { const k = i % 3; if (P[i] < this.lo[k]) this.lo[k] = P[i]; if (P[i] > this.hi[k]) this.hi[k] = P[i]; }
  }
  get tree() { return (this.tree_ ||= new Tree(this.P, this.idx)); }
  /** outward normal into this.nrm; returns the area */
  face(t) {
    const { P, idx, nrm } = this, a = idx[t * 3] * 3, b = idx[t * 3 + 1] * 3, c = idx[t * 3 + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.sqrt(x * x + y * y + z * z), k = this.out / (l || 1);
    nrm[0] = x * k; nrm[1] = y * k; nrm[2] = z * k;
    return l / 2;
  }
  zOf(t, c) { return this.P[this.idx[t * 3 + c] * 3 + 2]; }
  high(t) { return Math.max(this.zOf(t, 0), this.zOf(t, 1), this.zOf(t, 2)); }
  across(t, a, b) {
    const { start, list } = this.top, I = this.idx;
    for (let i = start[a]; i < start[a + 1]; i++) { const q = list[i] * 3; if (list[i] !== t && (I[q] === b || I[q + 1] === b || I[q + 2] === b)) return list[i]; }
    return -1;
  }
  /** k x k points spread evenly over a triangle */
  * spots(t, k) {
    const { P, idx } = this, a = idx[t * 3] * 3, b = idx[t * 3 + 1] * 3, c = idx[t * 3 + 2] * 3;
    for (let i = 0; i < k; i++) for (let j = 0; j < k - i; j++) for (let s = 0; s < (j < k - i - 1 ? 2 : 1); s++) {
      const u = (i + (s ? 2 : 1) / 3) / k, v = (j + (s ? 2 : 1) / 3) / k, w = 1 - u - v;
      yield [P[a] * w + P[b] * u + P[c] * v, P[a + 1] * w + P[b + 1] * u + P[c + 1] * v, P[a + 2] * w + P[b + 2] * u + P[c + 2] * v];
    }
  }
  /** flagged triangles -> the groups that touch. link: extra pairs that belong together. Each group: tris, rim (edges to unflagged triangles) */
  groups(list, link = null) {
    const slot = new Int32Array(this.n), up = Int32Array.from(list, (_, i) => i), I = this.idx, rims = [];
    list.forEach((t, i) => { slot[t] = i + 1; });
    const root = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; };
    list.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        const a = I[t * 3 + k], b = I[t * 3 + ((k + 1) % 3)], o = this.across(t, a, b);
        if (o >= 0 && slot[o]) up[root(i)] = root(slot[o] - 1); else rims.push([i, a, b, o]);
      }
      if (link && slot[link[i]]) up[root(i)] = root(slot[link[i]] - 1);
    });
    const by = new Map();
    list.forEach((t, i) => { const r = root(i); if (!by.has(r)) by.set(r, { tris: [], rim: [] }); by.get(r).tris.push(t); });
    for (const [i, a, b, o] of rims) by.get(root(i)).rim.push([a, b, o]);
    return [...by.values()];
  }
  describe(g) {
    let sum = 0; const c = [0, 0, 0], nn = [0, 0, 0], { P, idx } = this, mid = (t, k) => (P[idx[t * 3] * 3 + k] + P[idx[t * 3 + 1] * 3 + k] + P[idx[t * 3 + 2] * 3 + k]) / 3;
    for (const t of g.tris) { const a = this.face(t); sum += a; for (let k = 0; k < 3; k++) { c[k] += mid(t, k) * a; nn[k] += this.nrm[k] * a; } }
    for (let k = 0; k < 3; k++) { c[k] /= sum || 1; nn[k] /= sum || 1; }
    let near = Infinity, at = c, r = 0, mid0 = g.tris[0];           // the middle of a ring is not on the ring: name the triangle nearest to it
    for (const t of g.tris) { const m = [mid(t, 0), mid(t, 1), mid(t, 2)], d = Math.hypot(m[0] - c[0], m[1] - c[1], m[2] - c[2]); if (d < near) { near = d; at = m; mid0 = t; } for (let q = 0; q < 3; q++) { const v = idx[t * 3 + q] * 3; r = Math.max(r, Math.hypot(P[v] - c[0], P[v + 1] - c[1], P[v + 2] - c[2])); } }
    if (Math.hypot(...nn) < 0.3) { this.face(mid0); for (let k = 0; k < 3; k++) nn[k] = this.nrm[k]; }      // two sides of one wall cancel out: take one of them
    return { tris: Uint32Array.from(g.tris), area: sum, at, normal: nn, r };
  }
  /** how wide a group is on average: a long strip has two long sides */
  width(g, area) { let l = 0; for (const [a, b] of g.rim) l += Math.hypot(this.P[a * 3] - this.P[b * 3], this.P[a * 3 + 1] - this.P[b * 3 + 1], this.P[a * 3 + 2] - this.P[b * 3 + 2]); return l ? (2 * area) / l : Infinity; }
  /** is this underside held on two opposite sides, close enough together that a printer spans it? rim edges whose other face goes DOWN hold it */
  bridged(g, bed) {
    const { P, idx } = this, E = [];
    if (g.rim.length > 20000) return false;
    for (const [a, b, o] of g.rim) {
      let held = false;
      if (o >= 0) {
        const c = [0, 1, 2].map((k) => idx[o * 3 + k]).find((v) => v !== a && v !== b), A = a * 3, B = b * 3, C = c * 3;
        const e = [P[B] - P[A], P[B + 1] - P[A + 1], P[B + 2] - P[A + 2]], d = [P[C] - P[A], P[C + 1] - P[A + 1], P[C + 2] - P[A + 2]], l = e[0] ** 2 + e[1] ** 2 + e[2] ** 2 || 1;
        held = d[2] - (e[2] * (e[0] * d[0] + e[1] * d[1] + e[2] * d[2])) / l < -1e-3 || this.high(o) <= bed + NEAR_BED;
      }
      E.push([P[a * 3], P[a * 3 + 1], P[b * 3], P[b * 3 + 1], held]);
    }
    if (E.filter((e) => e[4]).length < 2) return false;
    let total = 0; const size = g.tris.map((t) => (total += this.face(t)));
    const N = 120; let good = 0, q = 0;
    for (let i = 0; i < N; i++) {
      while (q < size.length - 1 && size[q] < ((i + 0.5) / N) * total) q++;
      let u = ((i + 1) * 0.7548777) % 1, v = ((i + 1) * 0.5698403) % 1; if (u + v > 1) { u = 1 - u; v = 1 - v; }
      const a = idx[g.tris[q] * 3] * 3, b = idx[g.tris[q] * 3 + 1] * 3, c = idx[g.tris[q] * 3 + 2] * 3, x = P[a] + u * (P[b] - P[a]) + v * (P[c] - P[a]), y = P[a + 1] + u * (P[b + 1] - P[a + 1]) + v * (P[c + 1] - P[a + 1]);
      for (let k = 0; k < 8; k++) {
        const dx = Math.cos((k * Math.PI) / 8 + 0.001), dy = Math.sin((k * Math.PI) / 8 + 0.001);
        let f = Infinity, bk = Infinity, hf = false, hb = false;
        for (const [x0, y0, x1, y1, held] of E) {
          const ex = x1 - x0, ey = y1 - y0, det = ex * dy - ey * dx;
          if (Math.abs(det) < 1e-12) continue;
          const s = ((x - x0) * dy - (y - y0) * dx) / det;
          if (s < 0 || s > 1) continue;
          const d = ((x - x0) * ey - (y - y0) * ex) / det;
          if (d >= 0) { if (d < f) { f = d; hf = held; } } else if (-d < bk) { bk = -d; hb = held; }
        }
        if (hf && hb && f + bk <= BRIDGE) { good++; break; }
      }
    }
    return good >= 0.9 * N;
  }
}

/** undersides that lean too far, and what lies on the bed. rest([x, y, z], triangle) = is there something right under this place? */
function* undersides(s, angle, bed, rest) {
  const lim = -Math.sin(rad(Math.min(89, angle + SLACK))), list = [], free = new Map();      // free: the share of a triangle that has nothing under it, when not all of it
  let contact = 0;
  for (let t = 0; t < s.n; t++) {
    if (t % CHUNK === 0) yield;
    const a = s.face(t), z = s.nrm[2];
    if (z >= lim || !a) continue;
    const high = s.high(t);
    if (z < -0.99 && high < bed + TOUCH) contact += a;
    if (high <= bed + NEAR_BED) continue;
    { let on = 0, all = 0; for (const p of s.spots(t, a > 100 ? 8 : a > 4 ? 3 : 1)) { all++; if (rest(p, t)) on++; } if (on >= 0.95 * all) continue; if (on) free.set(t, 1 - on / all); }
    list.push(t);
  }
  yield;
  const areas = [];
  let bridges = 0;
  for (const g of s.groups(list)) {
    const d = s.describe(g);
    for (const t of g.tris) if (free.has(t)) d.area -= s.face(t) * (1 - free.get(t));
    if (d.area < MIN_AREA || s.width(g, d.area) < NARROW) continue;      // a lip about one printed line wide holds itself
    yield;
    if (s.bridged(g, bed)) bridges++; else areas.push(d);
  }
  return { areas, bridges, contact };
}

/** upright walls thinner than the limit: from each face straight in, how soon is the opposite face? Flat sheets lying down are no trouble */
function* thinWalls(s, limit) {
  const list = [], link = [], tree = s.tree;
  yield;
  for (let t = 0; t < s.n; t++) {
    if (t % 2000 === 0) yield;
    const a = s.face(t), [x, y, z] = s.nrm;
    if (!a || Math.abs(z) > 0.7) continue;
    let hit = 0, all = 0, other = -1;
    for (const p of s.spots(t, a < 1 ? 1 : a < 16 ? 2 : 4)) {
      all++;
      const o = tree.cast(p[0], p[1], p[2], -x, -y, -z, limit - 0.02, t);
      if (o < 0) continue;
      s.face(o);
      if (s.nrm[0] * x + s.nrm[1] * y + s.nrm[2] * z < -0.9) { hit++; other = o; }      // the far side of a wall, not the slope of an edge that runs out
    }
    if (hit >= 0.5 * all) { list.push(t); link.push(other); }
  }
  yield;
  return s.groups(list, link).map((g) => s.describe(g)).filter((d) => d.area >= MIN_AREA);
}

/** the edges that only one face has, as pairs of points */
function* openEdges(s) {
  const out = [];
  for (let t = 0; t < s.n; t++) {
    if (t % CHUNK === 0) yield;
    for (let k = 0; k < 3; k++) { const a = s.idx[t * 3 + k], b = s.idx[t * 3 + ((k + 1) % 3)]; if (a !== b && s.across(t, a, b) < 0) out.push(a, b); }
  }
  return Uint32Array.from(out);
}

let shapes = new WeakMap();                      // index array -> {turned key: Shape}: moving the angle slider does not start over
/** give the memory back when the tool closes */
export function forget() { shapes = new WeakMap(); }
function shapeOf(e) {
  let by = shapes.get(e.index);
  if (!by) shapes.set(e.index, by = new Map());
  const key = [0, 1, 2, 4, 5, 6, 8, 9, 10].map((k) => e.matrix[k].toFixed(6)).join();
  if (!by.has(key)) by.set(key, new Shape(e));
  return by.get(key);
}
function* once(s, key, make) { if (!s.results.has(key)) s.results.set(key, yield* make()); return s.results.get(key); }

export function* check(items, { angle = ANGLE, thin = THIN } = {}) {
  const res = { overhangs: [], thin: [], bridges: 0, open: [], openCount: 0, shared: 0, contact: 0, low: [], unchecked: 0 };
  const on = [], bed = new Map();
  for (const e of items) {
    if (e.index.length / 3 > MAX_TRIANGLES) { res.unchecked++; continue; }
    const s = shapeOf(e), at = [e.matrix[12], e.matrix[13], e.matrix[14]];
    on.push({ e, s, at, lo: s.lo.map((v, k) => v + at[k]), hi: s.hi.map((v, k) => v + at[k]) });
    bed.set(e.plate, Math.min(bed.get(e.plate) ?? Infinity, s.lo[2] + at[2]));
    yield;
  }
  const placed = (i, list) => list.map((a) => ({ ...a, item: i.e.id, at: a.at.map((v, k) => v + i.at[k]) }));
  for (const i of on) {
    const { s, at, e } = i, z = bed.get(e.plate) - at[2];
    const under = on.filter((o) => o !== i && o.e.plate === e.plate && o.lo[2] < i.hi[2] && o.lo[0] < i.hi[0] && o.hi[0] > i.lo[0] && o.lo[1] < i.hi[1] && o.hi[1] > i.lo[1]);
    // resting on another object, or on another body of the same mesh (many files are bodies that only touch)
    const top = (q, d, p, skip) => { const t = q.tree.cast(p[0] + d[0], p[1] + d[1], p[2] + d[2] + 0.05, 0, 0, -1, 0.35, skip); return t >= 0 && (q.face(t), q.nrm[2] > 0.1); };
    const own = (p, t) => top(s, [0, 0, 0], p, t), rest = (p, t) => own(p, t) || under.some((o) => top(o.s, at.map((v, k) => v - o.at[k]), p, -1));
    const u = under.length ? yield* undersides(s, angle, z, rest) : yield* once(s, `u${angle}|${z.toFixed(3)}`, () => undersides(s, angle, z, own));
    res.overhangs.push(...placed(i, u.areas)); res.bridges += u.bridges; res.contact += u.contact;
    if (u.contact < Math.min(20, 0.02 * (i.hi[0] - i.lo[0]) * (i.hi[1] - i.lo[1])) && i.lo[2] < bed.get(e.plate) + NEAR_BED) res.low.push(e.id);
    res.thin.push(...placed(i, yield* once(s, `thin${thin}`, () => thinWalls(s, thin))));
    if (e.open !== 0) { const edges = yield* once(s, 'open', () => openEdges(s)); if (edges.length) { res.open.push({ item: e.id, edges, at: [...s.P.subarray(edges[0] * 3, edges[0] * 3 + 3)].map((v, k) => v + at[k]) }); res.openCount += edges.length / 2; } }
    res.shared += e.over || 0;
  }
  for (const k of ['overhangs', 'thin']) res[k].sort((a, b) => b.area - a.area);
  return res;
}

/** the turn (3MF row matrix, 9 numbers: v' = v.M) that points this outward normal straight down */
export function layDown(n) {
  const l = Math.hypot(...n), [x, y, z] = n.map((v) => v / l), c = -z;      // cosine between the normal and "down"
  if (c > 1 - 1e-12) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  if (c < -1 + 1e-12) return [1, 0, 0, 0, -1, 0, 0, 0, -1];
  // about n x down = (-y, x, 0)
  const a = -y, b = x, k = 1 / (1 + c);
  return [c + a * a * k, a * b * k, -b, a * b * k, c + b * b * k, a, b, -a, c];
}
