// holes and over-shared edges are found at every size, by both counters
import test from 'node:test';
import assert from 'node:assert/strict';
import { creaseEdges, edgeFaults, FAULTS_MAX_TRIANGLES } from '../mesh.mjs';

/** a closed box whose top and bottom are an n x n grid */
function slab(n) {
  const w = n + 1, pos = [], idx = [], at = (i, j, k) => k * w * w + i * w + j;
  for (let k = 0; k < 2; k++) for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) pos.push(i, j, k * 5);
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { quad(at(i, j, 1), at(i + 1, j, 1), at(i + 1, j + 1, 1), at(i, j + 1, 1)); quad(at(i, j, 0), at(i, j + 1, 0), at(i + 1, j + 1, 0), at(i + 1, j, 0)); }
  for (let i = 0; i < n; i++) { quad(at(i, 0, 0), at(i + 1, 0, 0), at(i + 1, 0, 1), at(i, 0, 1)); quad(at(i + 1, n, 0), at(i, n, 0), at(i, n, 1), at(i + 1, n, 1));
    quad(at(0, i + 1, 0), at(0, i, 0), at(0, i, 1), at(0, i + 1, 1)); quad(at(n, i, 0), at(n, i + 1, 0), at(n, i + 1, 1), at(n, i, 1)); }
  return { pos: Float32Array.from(pos), idx: Uint32Array.from(idx) };
}
const both = (m) => { const c = creaseEdges(m.pos, m.idx), f = edgeFaults(m.idx); assert.deepEqual({ open: c.open, over: c.over }, f); return f; };

test('a closed mesh has no faults, one missing triangle is three open edges, two boxes on one edge share it', () => {
  const m = slab(12);
  assert.deepEqual(both(m), { open: 0, over: 0 });
  assert.deepEqual(both({ pos: m.pos, idx: m.idx.slice(3) }), { open: 3, over: 0 });
  // a second unit box that touches the first along one upright edge only: 1 edge, 4 faces
  const a = slab(1), n = 8, map = (v) => { const [x, y, z] = [a.pos[v * 3], a.pos[v * 3 + 1], a.pos[v * 3 + 2]]; return x === 0 && y === 0 ? (z ? 7 : 3) : n + v; };
  assert.deepEqual([...a.pos.slice(9, 12), ...a.pos.slice(21, 24)], [1, 1, 0, 1, 1, 5]);
  const pos = [...a.pos]; for (let v = 0; v < 8; v++) pos.push(a.pos[v * 3] + 1, a.pos[v * 3 + 1] + 1, a.pos[v * 3 + 2]);
  assert.deepEqual(both({ pos: Float32Array.from(pos), idx: Uint32Array.from([...a.idx, ...[...a.idx].map(map)]) }), { open: 0, over: 1 });
  // every triangle on its own: more edges than a closed mesh has, so the table must grow
  const loose = Uint32Array.from({ length: 9000 }, (_, i) => i);
  assert.deepEqual(edgeFaults(loose), { open: 9000, over: 0 });
});

test('a mesh too large for outlines is still checked for holes', () => {
  const m = slab(480), t = performance.now();      // 924,480 triangles
  assert.ok(m.idx.length / 3 > 900000 && m.idx.length / 3 < FAULTS_MAX_TRIANGLES);
  assert.deepEqual(edgeFaults(m.idx), { open: 0, over: 0 });
  assert.deepEqual(edgeFaults(m.idx.slice(3)), { open: 3, over: 0 });
  console.log(`# ${m.idx.length / 3} triangles twice: ${Math.round(performance.now() - t)} ms`);
});
