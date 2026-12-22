// mesh.mjs - weld a triangle soup, find crease edges, measure volume. Typed-array hash tables, not Maps: on a phone a Map with a
// million entries costs seconds and hundreds of MB (brief S.3). Pure.
const CREASE_COS = Math.cos((30 * Math.PI) / 180);
export const CREASE_MAX_TRIANGLES = 300000;   // above this, outlines are skipped (a notice says so); nothing else degrades

/** open-addressing table of int32 slots (-1 = empty) that holds up to half its size */
const table = (n) => { let c = 1024; while (c < n * 2) c *= 2; return new Int32Array(c).fill(-1); };

/** soup (9 floats per triangle) -> {positions (unique), index}; points with equal coordinates are merged, in first-seen order.
 *  A Float32Array soup is used as the work space (its contents are lost): a phone has no room for a second copy. */
export function weld(soup) {
  const p = soup instanceof Float32Array ? soup : Float32Array.from(soup), n = p.length / 3, index = new Uint32Array(n);
  for (let i = 0; i < p.length; i++) if (p[i] === 0) p[i] = 0;      // -0 and 0 are one place but two bit patterns
  const u = new Uint32Array(p.buffer, p.byteOffset, p.length);
  const hash = (o) => { let h = Math.imul(u[o], 0x9e3779b1) ^ Math.imul(u[o + 1], 0x85ebca6b) ^ Math.imul(u[o + 2], 0xc2b2ae35); h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); return h ^ (h >>> 13); };
  let slots = table(n / 6), mask = slots.length - 1, count = 0;
  for (let v = 0; v < n; v++) {
    const o = v * 3;
    let s = hash(o) & mask, k;
    while ((k = slots[s]) >= 0 && (u[k * 3] !== u[o] || u[k * 3 + 1] !== u[o + 1] || u[k * 3 + 2] !== u[o + 2])) s = (s + 1) & mask;
    if (k < 0) {
      k = count++;                                  // k <= v, so this never overwrites a point that is still to be read
      u[k * 3] = u[o]; u[k * 3 + 1] = u[o + 1]; u[k * 3 + 2] = u[o + 2];
      slots[s] = k;
      if (count * 2 > slots.length) {
        slots = table(slots.length); mask = slots.length - 1;
        for (let q = 0; q < count; q++) { let t = hash(q * 3) & mask; while (slots[t] >= 0) t = (t + 1) & mask; slots[t] = q; }
      }
    }
    index[v] = k;
  }
  return { positions: p.slice(0, count * 3), index };
}

/** indexed mesh -> {edges: Uint32Array of vertex pairs where faces meet at more than 30 degrees or at an open edge, open: open edge
 *  count (0 = closed / watertight by edge pairing), over: edges that more than two faces share}; edges is null when the mesh is over CREASE_MAX_TRIANGLES (open and over are then null too: edgeFaults) */
export function creaseEdges(positions, index) {
  const nt = index.length / 3, nv = positions.length / 3;
  if (nt > CREASE_MAX_TRIANGLES) return { edges: null, open: null, over: null };
  const nrm = new Float32Array(nt * 3);
  for (let t = 0; t < nt; t++) {
    const a = index[t * 3] * 3, b = index[t * 3 + 1] * 3, c = index[t * 3 + 2] * 3;
    const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) || 1;
    nrm[t * 3] = x / l; nrm[t * 3 + 1] = y / l; nrm[t * 3 + 2] = z / l;
  }
  // every edge once, in first-seen order: its two points and its first face (-1 once paired)
  const cap = nt * 3, eLo = new Uint32Array(cap), eHi = new Uint32Array(cap), face = new Int32Array(cap), slots = table(cap), mask = slots.length - 1;
  const out = [];
  let ne = 0, over = 0;
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
    const p = index[t * 3 + k], q = index[t * 3 + ((k + 1) % 3)];
    if (p === q) continue;
    const lo = p < q ? p : q, hi = p < q ? q : p;
    let h = Math.imul(lo, 0x9e3779b1) ^ Math.imul(hi, 0x85ebca6b), e;
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    let s = (h ^ (h >>> 13)) & mask;
    while ((e = slots[s]) >= 0 && (eLo[e] !== lo || eHi[e] !== hi)) s = (s + 1) & mask;
    if (e < 0) { eLo[ne] = lo; eHi[ne] = hi; face[ne] = t; slots[s] = ne++; continue; }
    const f = face[e];
    if (f < 0) { if (f === -1) { face[e] = -2; over++; } continue; }      // -1 = has its two faces, -2 = counted as shared by more
    const d = nrm[f * 3] * nrm[t * 3] + nrm[f * 3 + 1] * nrm[t * 3 + 1] + nrm[f * 3 + 2] * nrm[t * 3 + 2];
    if (d < CREASE_COS) out.push(lo, hi);
    face[e] = -1;
  }
  let open = 0;
  for (let e = 0; e < ne; e++) if (face[e] >= 0) { out.push(eLo[e], eHi[e]); open++; }
  return { edges: Uint32Array.from(out), open, over };
}

export const FAULTS_MAX_TRIANGLES = 1000000;  // counting needs about 60 bytes a triangle for a moment: above this the file is "not checked"
/** the same two counts without outlines, for meshes too large for those: {open, over} */
export function edgeFaults(index) {
  const n = index.length;
  let cap = Math.ceil(n * 0.55) + 16, eLo = new Uint32Array(cap), eHi = new Uint32Array(cap), uses = new Uint8Array(cap), slots = table(cap), mask = slots.length - 1, ne = 0;
  const at = (lo, hi) => { let h = Math.imul(lo, 0x9e3779b1) ^ Math.imul(hi, 0x85ebca6b); h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); return (h ^ (h >>> 13)) & mask; };
  for (let i = 0; i < n; i++) {
    const p = index[i], q = index[i % 3 === 2 ? i - 2 : i + 1];
    if (p === q) continue;
    const lo = p < q ? p : q, hi = p < q ? q : p;
    let s = at(lo, hi), e;
    while ((e = slots[s]) >= 0 && (eLo[e] !== lo || eHi[e] !== hi)) s = (s + 1) & mask;
    if (e >= 0) { if (uses[e] < 3) uses[e]++; continue; }
    if (ne === cap) {      // more edges than a closed mesh has (a broken one): make room
      cap = Math.min(n, cap * 2);
      const lo2 = new Uint32Array(cap), hi2 = new Uint32Array(cap), us2 = new Uint8Array(cap);
      lo2.set(eLo); hi2.set(eHi); us2.set(uses); eLo = lo2; eHi = hi2; uses = us2;
      slots = table(cap); mask = slots.length - 1;
      for (let k = 0; k < ne; k++) { let t = at(eLo[k], eHi[k]); while (slots[t] >= 0) t = (t + 1) & mask; slots[t] = k; }
      s = at(lo, hi); while (slots[s] >= 0) s = (s + 1) & mask;
    }
    eLo[ne] = lo; eHi[ne] = hi; uses[ne] = 1; slots[s] = ne++;
  }
  let open = 0, over = 0;
  for (let e = 0; e < ne; e++) { if (uses[e] === 1) open++; else if (uses[e] > 2) over++; }
  return { open, over };
}

/** enclosed volume in mm3 (signed tetrahedra; only meaningful for a closed mesh) */
export function volumeOf(p, idx) {
  let v = 0;
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return Math.abs(v / 6);
}

/** [x0, y0, z0, x1, y1, z1] of the points, after a 3MF row matrix when one is given */
export function bboxOf(pos, m = null) {
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < pos.length; i += 3) {
    let x = pos[i], y = pos[i + 1], z = pos[i + 2];
    if (m) { const a = x * m[0] + y * m[3] + z * m[6] + m[9], b = x * m[1] + y * m[4] + z * m[7] + m[10]; z = x * m[2] + y * m[5] + z * m[8] + m[11]; x = a; y = b; }
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
  }
  return [x0, y0, z0, x1, y1, z1];
}
