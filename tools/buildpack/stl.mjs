// stl.mjs - read an STL (binary or ASCII) as a triangle soup, strictly and without building one big string (brief S.3).
// Binary is recognised by its size (84 + 50 n, plus at most STL_TRAILING stray bytes some exporters append, which are reported);
// anything else must be ASCII "solid ... facet ... vertex", in any letter case. Pure.
import { LIMITS } from './limits.mjs';
import { fail } from './errors.mjs';

const STL_TRAILING = 1024;
const isWord = (w, want) => w === want || (w !== null && w.length === want.length && w.toLowerCase() === want);

/** -> {positions: Float32Array (9 per triangle), triangles, name, trailing: bytes after the last triangle} */
export function readStl(bytes, limits = LIMITS, budget = null) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length > limits.compressedInput) fail('STL_TOO_BIG', 'file over the size limit');
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const room = limits.triangles - (budget?.triangles || 0);
  if (b.length >= 84) {
    const n = dv.getUint32(80, true);
    // four text characters read as a count are over 150 million, so a count that fits the file is a real binary header
    const trailing = b.length - (84 + 50 * n);
    if (trailing >= 0 && trailing <= STL_TRAILING) {
      if (!n) fail('STL_MALFORMED', 'the file says it has no triangles');
      if (n > room) fail('STL_TRIANGLES', `${n} triangles, over the ${limits.triangles} limit`);
      const pos = new Float32Array(n * 9);
      for (let i = 0; i < n; i++) {
        const o = 84 + 50 * i + 12;
        for (let k = 0; k < 9; k++) {
          const v = dv.getFloat32(o + 4 * k, true);
          if (!Number.isFinite(v)) fail('NUM_NONFINITE', `triangle ${i} has a non-finite coordinate`);
          if (Math.abs(v) > limits.coordinate) fail('NUM_RANGE', `triangle ${i} has a coordinate over ${limits.coordinate} mm`);
          pos[i * 9 + k] = v;
        }
      }
      if (budget) budget.triangles += n;
      return { positions: pos, triangles: n, name: '', trailing };
    }
    // a binary header whose count does not match the size: refuse rather than guess, unless it reads as ASCII
    const head = String.fromCharCode(...b.subarray(0, 5));
    if (!isWord(head, 'solid')) fail('STL_SIZE', `binary STL says ${n} triangles but the file is ${b.length} bytes`);
  }
  // ASCII, scanned byte by byte: words separated by whitespace; numbers after "vertex"
  let i = 0, word = '', words = 0, vcount = 0, out = new Float32Array(9 * 1024), tri = 0;
  const isWs = (c) => c === 32 || c === 9 || c === 10 || c === 13;
  const next = () => {
    while (i < b.length && isWs(b[i])) i++;
    const s = i;
    while (i < b.length && !isWs(b[i])) i++;
    if (i - s > 64) fail('STL_MALFORMED', 'a word longer than 64 characters');
    return i > s ? String.fromCharCode(...b.subarray(s, i)) : null;
  };
  // the rest of a "solid <name>" / "endsolid <name>" line is a free-text name: skip it, or a part called "vertex guard" is read as numbers.
  // A line over 1024 characters is not a name but a whole file on one line: read on.
  const skipName = () => { for (let k = i; k < b.length && k - i <= 1024; k++) if (b[k] === 10 || b[k] === 13) { i = k; return; } };
  if (!isWord(next(), 'solid')) fail('STL_MALFORMED', 'not a binary STL (size) and not an ASCII one ("solid")');
  skipName();
  while ((word = next()) !== null) {
    if (isWord(word, 'solid') || isWord(word, 'endsolid')) { skipName(); continue; }
    if (!isWord(word, 'vertex')) continue;
    for (let k = 0; k < 3; k++) {
      const t = next(), v = Number(t);
      if (t === null || t === '' || !Number.isFinite(v)) fail('NUM_NONFINITE', `bad vertex number ${String(t).slice(0, 20)}`);
      if (Math.abs(v) > limits.coordinate) fail('NUM_RANGE', `vertex coordinate over ${limits.coordinate} mm`);
      if (vcount * 3 + k >= out.length) { const o2 = new Float32Array(out.length * 2); o2.set(out); out = o2; }
      out[vcount * 3 + k] = v;
    }
    vcount++;
    if (vcount % 3 === 0 && ++tri > room) fail('STL_TRIANGLES', `over the ${limits.triangles} triangle limit`);
  }
  if (vcount % 3) fail('STL_MALFORMED', 'vertex count is not a multiple of 3');
  if (!tri) fail('STL_MALFORMED', 'no triangles found');
  if (budget) budget.triangles += tri;
  return { positions: out.slice(0, vcount * 3), triangles: tri, name: '', trailing: 0 };
}
