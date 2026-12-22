// core/measure.js - the geometry behind Measure. Pure: no DOM, no three.js, node-tested (test/measure.test.mjs).
//   snap(hit, view)  what was tapped, in world millimetres: a round rim, a corner, a straight edge, a flat face or just the point
//   between(a, b)    what the two taps say together
//   single(a)        what one tap already says
// It works on the triangles themselves, so it needs no outlines and works for meshes too large to have them. Only the surface you can see
// joined to the tapped triangle is searched: an edge on the far side is never picked by mistake.
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(a[0], a[1], a[2]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cosd = (d) => Math.cos((d * Math.PI) / 180), deg = (c) => (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI;

const CREASE = cosd(30), FLAT = cosd(0.5), STRAIGHT = cosd(1), TURN = cosd(30);
const REACH = 24, EDGE_REACH = 12;               // a finger's reach in screen pixels, for rims and corners; straight edges must leave room to tap a face
const MAX_NEAR = 4000, MAX_FACE = 200000, MAX_LOOP = 4000;      // how far a search may walk
const ROUND = 0.01, MIN_SIDES = 8;               // a rim is round when every corner is within 1 % of the radius, with at least 8 of them

/** which triangles meet at each point, made once per mesh when it is first measured */
const topo = new WeakMap();
export function topology(pos, idx) {
  let t = topo.get(idx);
  if (t) return t;
  const nv = pos.length / 3, start = new Uint32Array(nv + 1), list = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) start[idx[i] + 1]++;
  for (let v = 0; v < nv; v++) start[v + 1] += start[v];
  const at = start.slice(0, nv);
  for (let i = 0; i < idx.length; i++) list[at[idx[i]]++] = (i / 3) | 0;
  t = { start, list };
  topo.set(idx, t);
  return t;
}

/** a mesh where it stands: m = its world matrix, column-major as three.js keeps it */
class Solid {
  constructor(pos, idx, m) { this.pos = pos; this.idx = idx; this.m = m; this.t = topology(pos, idx); this.pts = new Map(); this.nrm = new Map(); }
  point(v) {
    let p = this.pts.get(v);
    if (!p) { const x = this.pos[v * 3], y = this.pos[v * 3 + 1], z = this.pos[v * 3 + 2], m = this.m; p = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]; this.pts.set(v, p); }
    return p;
  }
  tri(t) { return [this.idx[t * 3], this.idx[t * 3 + 1], this.idx[t * 3 + 2]]; }
  normal(t) { let n = this.nrm.get(t); if (!n) { const [a, b, c] = this.tri(t).map((v) => this.point(v)); n = unit(cross(sub(b, a), sub(c, a))); this.nrm.set(t, n); } return n; }
  has(t, v) { const i = t * 3; return this.idx[i] === v || this.idx[i + 1] === v || this.idx[i + 2] === v; }
  /** the triangle on the other side of edge a-b, or -1 */
  across(t, a, b) {
    const { start, list } = this.t;
    for (let i = start[a]; i < start[a + 1]; i++) if (list[i] !== t && this.has(list[i], b)) return list[i];
    return -1;
  }
  sharp(t, o) { return o < 0 || dot(this.normal(t), this.normal(o)) < CREASE; }
  /** the points joined to v by a sharp edge */
  sharpFrom(v) {
    const { start, list } = this.t, out = new Set();
    for (let i = start[v]; i < start[v + 1]; i++) for (const w of this.tri(list[i])) if (w !== v && !out.has(w) && this.sharp(list[i], this.across(list[i], v, w))) out.add(w);
    return [...out];
  }
}

const seg2 = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, s = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / q)) : 0; return Math.hypot(p[0] - a[0] - s * x, p[1] - a[1] - s * y); };
const area2 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/** follow sharp edges from a over b, always straight on, back to a: the points of the loop, or null */
function loop(s, a, b) {
  const out = [a, b], seen = new Set(out);
  for (let prev = a, cur = b; out.length < MAX_LOOP;) {
    const d = unit(sub(s.point(cur), s.point(prev)));
    let best = -1, most = -0.5;
    for (const w of s.sharpFrom(cur)) if (w !== prev) { const c = dot(d, unit(sub(s.point(w), s.point(cur)))); if (c > most) { most = c; best = w; } }
    if (best < 0) return null;
    if (best === a) return out;
    if (seen.has(best)) return null;
    out.push(best); seen.add(best); prev = cur; cur = best;
  }
  return null;
}

/** the circle through a closed loop of points, or null when it is not round. Through the corners: the middles of the sides would read small */
export function circleOf(ps) {
  if (ps.length < MIN_SIDES) return null;
  const c = [0, 0, 0], n = [0, 0, 0];
  for (const p of ps) for (let k = 0; k < 3; k++) c[k] += p[k] / ps.length;
  for (let i = 0; i < ps.length; i++) { const q = cross(sub(ps[i], c), sub(ps[(i + 1) % ps.length], c)); for (let k = 0; k < 3; k++) n[k] += q[k]; }
  const z = unit(n), x = unit(cross(Math.abs(z[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], z)), y = cross(z, x);
  // least squares: u² + v² = 2au + 2bv + d
  let suu = 0, suv = 0, svv = 0, su = 0, sv = 0, sw = 0, suw = 0, svw = 0;
  const uv = ps.map((p) => { const d = sub(p, c); return [dot(d, x), dot(d, y), dot(d, z)]; }), N = uv.length;
  for (const [u, v] of uv) { const w = u * u + v * v; suu += u * u; suv += u * v; svv += v * v; su += u; sv += v; sw += w; suw += u * w; svw += v * w; }
  const A = suu - (su * su) / N, B = suv - (su * sv) / N, C = svv - (sv * sv) / N, D = (suw - (su * sw) / N) / 2, E = (svw - (sv * sw) / N) / 2, det = A * C - B * B;
  if (!(Math.abs(det) > 1e-12 * (A + C) ** 2)) return null;
  const a = (D * C - E * B) / det, b = (A * E - B * D) / det, r = Math.sqrt(Math.max(0, (sw - 2 * a * su - 2 * b * sv) / N + a * a + b * b));
  if (!(r > 0) || uv.some(([u, v, w]) => Math.abs(Math.hypot(u - a, v - b) - r) > ROUND * r || Math.abs(w) > ROUND * r)) return null;
  return { center: add(add(c, x, a), y, b), normal: z, r };
}

/** from one rim of a round hole along its wall to the rim that faces the person: {ring, circle}, or null when this one does */
function mouth(s, ring, c, from) {
  const wall = [], seen = new Set(), own = new Set(ring), done = new Set();
  const { start, list } = s.t;
  for (let i = 0; i < ring.length; i++) for (let q = start[ring[i]]; q < start[ring[i] + 1]; q++) { const t = list[q]; if (s.has(t, ring[(i + 1) % ring.length]) && Math.abs(dot(s.normal(t), c.normal)) < 0.7 && !seen.has(t)) { seen.add(t); wall.push(t); } }
  let best = null, dist = len(sub(c.center, from)) - 0.005;
  for (let i = 0; i < wall.length && i < MAX_FACE / 10; i++) {
    const v = s.tri(wall[i]);
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], o = s.across(wall[i], a, b);
      if (!s.sharp(wall[i], o)) { if (!seen.has(o)) { seen.add(o); wall.push(o); } continue; }
      if ((own.has(a) && own.has(b)) || done.has(a)) continue;
      const r = loop(s, a, b), d = r && circleOf(r.map((q) => s.point(q)));
      for (const q of r || [a]) done.add(q);
      if (d && Math.abs(dot(d.normal, c.normal)) > FLAT && Math.abs(d.r - c.r) < ROUND * c.r && len(sub(d.center, from)) < dist) { dist = len(sub(d.center, from)); best = { ring: r, circle: d }; }
    }
  }
  return best;
}

/** the flat face around a triangle, or null when the surface there is curved */
export function isFlat(hit) { return !!flatFace(new Solid(hit.positions, hit.index, hit.matrix), hit.triangle); }
function flatFace(s, t0) {
  const n = s.normal(t0), seen = new Set([t0]), queue = [t0], rim = [];
  for (let i = 0; i < queue.length; i++) {
    const t = queue[i], v = s.tri(t);
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], o = s.across(t, a, b);
      if (o >= 0 && seen.has(o)) continue;
      if (o >= 0 && dot(n, s.normal(o)) >= FLAT) { if (seen.size >= MAX_FACE) return null; seen.add(o); queue.push(o); } else rim.push([a, b, t, o]);
    }
  }
  // One strip of a round wall is flat too. A real face ends at sharp edges, or is much wider than the strip that rounds it off.
  let all = 0, good = 0;
  const pts = rim.map(([a]) => s.point(a));
  for (const [a, b, t, o] of rim) {
    const A = s.point(a), e = sub(s.point(b), A), l = len(e);
    all += l;
    if (s.sharp(t, o)) { good += l; continue; }
    const side = unit(cross(n, e)), far = s.tri(o).find((v) => v !== a && v !== b);
    let lo = Infinity, hi = -Infinity;
    for (const p of pts) { const d = dot(sub(p, A), side); if (d < lo) lo = d; if (d > hi) hi = d; }
    if (len(cross(e, sub(s.point(far), A))) / (l || 1) < 0.5 * (hi - lo)) good += l;
  }
  return good >= 0.8 * all ? { normal: n } : null;
}

/** the straight sharp edge that runs through a-b, to both its ends */
function straight(s, a, b) {
  const run = (from, to) => {
    const d = unit(sub(s.point(to), s.point(from)));
    for (let i = 0, prev = from; i < MAX_LOOP; i++) {
      const w = s.sharpFrom(to).find((q) => q !== prev && dot(d, unit(sub(s.point(q), s.point(to)))) > STRAIGHT);
      if (w === undefined) break;
      prev = to; to = w;
    }
    return to;
  };
  return [s.point(run(b, a)), s.point(run(a, b))];
}
/** the point of segment a-b closest to a ray */
function onSegment(a, b, ray) {
  const u = sub(b, a), w = sub(a, ray.origin), uu = dot(u, u), ud = dot(u, ray.dir), den = uu - ud * ud;
  const s = den > 1e-12 * uu ? (ud * dot(w, ray.dir) - dot(w, u)) / den : 0;
  return add(a, u, Math.max(0, Math.min(1, s)));
}

/**
 * @param hit  {positions, index, matrix (16, column-major), triangle, point}   where the ray met the mesh
 * @param view {project(p) -> [x, y] in pixels or null, tap: [x, y], ray: {origin, dir}, reach}
 */
export function snap(hit, view) {
  const s = new Solid(hit.positions, hit.index, hit.matrix), reach = view.reach ?? REACH, tap = view.tap, flat = new Map();
  const at = (v) => { let p = flat.get(v); if (p === undefined) { p = view.project(s.point(v)); flat.set(v, p); } return p; };
  const facing = (t) => { const [a, b, c] = s.tri(t).map(at); return a && b && c ? Math.sign(area2(a, b, c)) : 0; };
  const side = facing(hit.triangle), seen = new Set([hit.triangle]), queue = [hit.triangle];
  let edge = null, near = Infinity;
  const ends = new Map();
  for (let i = 0; i < queue.length && i < MAX_NEAR; i++) {
    const t = queue[i], v = s.tri(t);
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], A = at(a), B = at(b);
      if (!A || !B) continue;
      const d = seg2(tap, A, B);
      if (d > reach) continue;
      const o = s.across(t, a, b);
      if (s.sharp(t, o)) {
        if (d < near) { near = d; edge = [a, b]; }
        for (const [q, Q] of [[a, A], [b, B]]) { const e = Math.hypot(tap[0] - Q[0], tap[1] - Q[1]); if (e <= reach) ends.set(q, e); }
      }
      if (o >= 0 && !seen.has(o) && facing(o) === side) { seen.add(o); queue.push(o); }
    }
  }
  if (edge) {
    let ring = loop(s, edge[0], edge[1]), c = ring && circleOf(ring.map((v) => s.point(v)));
    if (c) {
      // the wall beside the rim looks at the axis in a hole, and away from it on a pin
      let turn = 0;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i], b = ring[(i + 1) % ring.length], { start, list } = s.t, out = unit(sub(s.point(a), c.center));
        for (let q = start[a]; q < start[a + 1]; q++) if (s.has(list[q], b)) { const n = s.normal(list[q]); if (Math.abs(dot(n, c.normal)) < 0.7) turn += dot(n, out); }
      }
      const f = Math.abs(turn) < ring.length * 0.2 ? 'circle' : turn < 0 ? 'hole' : 'round';
      const m = f === 'hole' && mouth(s, ring, c, view.ray.origin);
      if (m) { ring = m.ring; c = m.circle; }
      return { kind: 'circle', form: f, point: c.center, normal: c.normal, r: c.r, sides: ring.length, ring: ring.map((v) => s.point(v)) };
    }
    // a corner: where sharp edges meet, or one of them turns
    let corner = null, best = Infinity;
    for (const [v, d] of ends) if (d < best) {
      const w = s.sharpFrom(v);
      if (w.length !== 2 || dot(unit(sub(s.point(v), s.point(w[0]))), unit(sub(s.point(w[1]), s.point(v)))) < TURN) { best = d; corner = v; }
    }
    if (corner != null) return { kind: 'corner', point: s.point(corner) };
    const [a, b] = near <= Math.min(reach, EDGE_REACH) ? straight(s, edge[0], edge[1]) : [];
    if (a) return { kind: 'edge', point: onSegment(s.point(edge[0]), s.point(edge[1]), view.ray), a, b, dir: unit(sub(b, a)), length: len(sub(b, a)) };
  }
  const f = flatFace(s, hit.triangle);
  return f ? { kind: 'face', point: hit.point, normal: f.normal } : { kind: 'point', point: hit.point };
}

export const mm = (x) => `${Math.abs(x) < 0.005 ? '0.00' : x.toFixed(2)}\u00a0mm`;      // the number and its unit stay on one line
const FORM = { hole: 'Hole', round: 'Round edge', circle: 'Circle' };
const NAME = { corner: 'corner', edge: 'edge', face: 'face', point: 'point' };
const nameOf = (a) => a.name || (a.kind === 'circle' ? (a.form === 'hole' ? 'hole centre' : 'centre of the circle') : NAME[a.kind]);

/** {text, note}: what one tap says by itself; text is '' for a plain point */
export function single(a) {
  if (a.name) return { text: a.name[0].toUpperCase() + a.name.slice(1), note: a.plane ? 'A flat plane through the centre.' : '' };
  if (a.kind === 'circle') {
    const across = 2 * a.r * Math.cos(Math.PI / a.sides);
    return { text: `${FORM[a.form]}, ${mm(2 * a.r)} across`, note: a.sides < 24 && a.sides % 2 === 0 ? `Drawn with ${a.sides} straight sides: ${mm(across)} between flats.` : '' };
  }
  if (a.kind === 'edge') return { text: `Edge, ${mm(a.length)} long`, note: '' };
  return { text: { corner: 'Corner', face: 'Flat face' }[a.kind] || 'Point', note: '' };
}

/** {text, note, axes, from, to}: what two taps say; from and to are the ends of the line to draw */
export function between(a, b) {
  const plain = (what) => ({ value: len(sub(b.point, a.point)), from: a.point, to: b.point, what });
  let r = null;
  if (a.side && b.side && a.axis === b.axis && a.side !== b.side) {      // left to right is the width, even where the two points do not lie opposite each other
    const to = a.point.slice(); to[a.axis] = b.point[a.axis];
    r = { value: Math.abs(b.point[a.axis] - a.point[a.axis]), from: a.point, to, what: `Full ${['width', 'depth', 'height'][a.axis]}, ${a.side} to ${b.side}.` };
  } else if (a.kind === 'face' && b.kind === 'face') {
    const c = Math.abs(dot(a.normal, b.normal));
    if (c < FLAT) return { angle: deg(dot(a.normal, b.normal)), text: `${(180 - deg(dot(a.normal, b.normal))).toFixed(1)}°`, note: 'Angle between the two faces.', from: a.point, to: b.point };
    const d = dot(sub(b.point, a.point), a.normal);
    if (Math.abs(d) > 0.005) r = { value: Math.abs(d), from: a.point, to: add(a.point, a.normal, d), what: a.name || b.name ? `From the ${nameOf(a)} straight to the ${nameOf(b)}.` : 'Between the two faces, straight across.' };
  } else if (a.kind === 'face' || b.kind === 'face') {
    const [f, p] = a.kind === 'face' ? [a, b] : [b, a], d = dot(sub(p.point, f.point), f.normal);
    if (Math.abs(d) > 0.005) r = { value: Math.abs(d), from: p.point, to: add(p.point, f.normal, -d), what: `From the ${nameOf(p)} straight to the ${nameOf(f)}.` };
  } else if (a.kind === 'edge' || b.kind === 'edge') {
    const [e, p] = a.kind === 'edge' ? [a, b] : [b, a];
    if (p.kind !== 'edge' || Math.abs(dot(e.dir, p.dir)) >= FLAT) {
      const s = dot(sub(p.point, e.a), e.dir), foot = add(e.a, e.dir, s), d = len(sub(p.point, foot));
      if (d > 0.005 && s >= -1e-6 && s <= e.length + 1e-6) r = { value: d, from: p.point, to: foot, what: p.kind === 'edge' ? 'Between the two edges, straight across.' : `From the ${nameOf(p)} straight to the edge.` };
    }
  }
  if (!r && a.kind === 'circle' && b.kind === 'circle' && Math.abs(dot(a.normal, b.normal)) > FLAT) {
    // two holes that run the same way: how far apart they are, whichever end of each was tapped
    const d = dot(sub(b.point, a.point), a.normal), to = add(b.point, a.normal, -d), v = len(sub(to, a.point));
    if (Math.abs(d) > 0.005 && v > 0.005) r = { value: v, from: a.point, to, what: `Between the two centres, seen along the holes. They end ${mm(Math.abs(d))} apart in depth.` };
  }
  r ||= plain(a.kind === 'circle' && b.kind === 'circle' ? 'Between the two centres.' : a.kind === b.kind && !a.name && !b.name ? `Between the two ${nameOf(a)}s.` : `From the ${nameOf(a)} to the ${nameOf(b)}.`);
  const d = sub(r.to, r.from).map((x) => Math.abs(x));
  return { ...r, text: mm(r.value), note: r.what, axes: ['X', 'Y', 'Z'].map((n, k) => `${n} ${d[k].toFixed(2)}`) };
}
