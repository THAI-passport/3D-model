// mesh.mjs - weld a triangle soup and find crease edges, with numeric keys and bounded memory (brief S.3). Pure.
const CREASE_COS = Math.cos((30 * Math.PI) / 180);
export const CREASE_MAX_TRIANGLES = 300000;   // above this, outlines are skipped (a notice says so); nothing else degrades

/** soup (9 floats per triangle) -> {positions (unique), index}; equal points within 1e-5 mm are merged */
export function weld(soup) {
  const n = soup.length / 3, q = 1e5;
  const buckets = new Map(), pos = [], index = new Uint32Array(n);
  for (let v = 0; v < n; v++) {
    const x = soup[v * 3], y = soup[v * 3 + 1], z = soup[v * 3 + 2];
    const key = ((Math.round(x * q) * 73856093) ^ (Math.round(y * q) * 19349663) ^ (Math.round(z * q) * 83492791)) >>> 0;
    let list = buckets.get(key), hit = -1;
    if (list) for (const j of list) if (pos[j * 3] === x && pos[j * 3 + 1] === y && pos[j * 3 + 2] === z) { hit = j; break; }
    if (hit < 0) {
      hit = pos.length / 3; pos.push(x, y, z);
      if (list) list.push(hit); else buckets.set(key, [hit]);
    }
    index[v] = hit;
  }
  return { positions: Float32Array.from(pos), index };
}

/** indexed mesh -> {edges: Uint32Array of vertex pairs where faces meet at more than 30 degrees or at an open edge, open: open edge
 *  count (0 = closed / watertight by edge pairing)}; edges is null when the mesh is over CREASE_MAX_TRIANGLES (open is then null too) */
export function creaseEdges(positions, index) {
  const nt = index.length / 3, nv = positions.length / 3;
  if (nt > CREASE_MAX_TRIANGLES) return { edges: null, open: null };
  const nrm = new Float32Array(nt * 3);
  for (let t = 0; t < nt; t++) {
    const a = index[t * 3] * 3, b = index[t * 3 + 1] * 3, c = index[t * 3 + 2] * 3;
    const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) || 1;
    nrm[t * 3] = x / l; nrm[t * 3 + 1] = y / l; nrm[t * 3 + 2] = z / l;
  }
  const first = new Map();                     // packed key lo * nv + hi (< 2^53 for nv <= 3e6) -> first face, or -1 once paired
  const out = [];
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
    const p = index[t * 3 + k], q = index[t * 3 + ((k + 1) % 3)];
    if (p === q) continue;
    const lo = Math.min(p, q), hi = Math.max(p, q), key = lo * nv + hi;
    const f = first.get(key);
    if (f === undefined) first.set(key, t);
    else if (f >= 0) {
      const d = nrm[f * 3] * nrm[t * 3] + nrm[f * 3 + 1] * nrm[t * 3 + 1] + nrm[f * 3 + 2] * nrm[t * 3 + 2];
      if (d < CREASE_COS) out.push(lo, hi);
      first.set(key, -1);
    }
  }
  let open = 0;
  for (const [key, f] of first) if (f >= 0) { out.push(Math.floor(key / nv), key % nv); open++; }
  return { edges: Uint32Array.from(out), open };
}
