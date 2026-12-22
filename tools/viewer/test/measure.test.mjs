// Measure against shapes whose sizes are known: node --test tools/viewer/test/measure.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as M from '../js/core/measure.js';
import { importBytes } from '../../buildpack/importer.mjs';
import { inflateRaw } from '../../buildpack/inflate-node.mjs';
import { cad } from '../../buildpack/test/occt-node.mjs';

const { snap, circleOf } = M;
const plain = (r) => ({ ...r, text: r.text.replace(/\u00a0/g, ' '), note: r.note.replace(/\u00a0/g, ' ') }), single = (a) => plain(M.single(a)), between = (a, b) => plain(M.between(a, b));

const models = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../buildpack/conformance/models');
const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} is not ${b}`);

/** look straight along `dir` at `at`, `px` pixels to the millimetre, and tap there: the ray against every triangle, then snap() */
function tap(mesh, at, dir, { px = 10, matrix = I } = {}) {
  const l = Math.hypot(...dir), d = dir.map((x) => x / l), x = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  let u = cr(d, x); const ul = Math.hypot(...u); u = u.map((q) => q / ul); const w = cr(d, u);
  const origin = at.map((q, k) => q - d[k] * 1000), P = mesh.positions, X = mesh.index, m = matrix;
  const wp = (v) => { const [a, b, c] = [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]; return [m[0] * a + m[4] * b + m[8] * c + m[12], m[1] * a + m[5] * b + m[9] * c + m[13], m[2] * a + m[6] * b + m[10] * c + m[14]]; };
  let best = null;
  for (let t = 0; t < X.length / 3; t++) {
    const a = wp(X[t * 3]), b = wp(X[t * 3 + 1]), c = wp(X[t * 3 + 2]), e1 = b.map((q, k) => q - a[k]), e2 = c.map((q, k) => q - a[k]), p = cr(d, e2), det = dt(e1, p);
    if (Math.abs(det) < 1e-12) continue;
    const s = origin.map((q, k) => q - a[k]), U = dt(s, p) / det, q = cr(s, e1), V = dt(d, q) / det, T = dt(e2, q) / det;
    if (U >= 0 && V >= 0 && U + V <= 1 && (!best || T < best.T)) best = { T, t };
  }
  assert.ok(best, 'the ray hits the shape');
  const project = (p) => [dt(p, u) * px, dt(p, w) * px];
  return snap({ positions: P, index: X, matrix, triangle: best.t, point: origin.map((q, k) => q + d[k] * best.T) }, { project, tap: project(at), ray: { origin, dir: d } });
}
const open = async (f) => { const r = await importBytes(new Uint8Array(fs.readFileSync(path.join(models, f))), f, { inflateRaw, cad }); assert.ok(r.ok); return r.meshes[0]; };
/** a wall between two loops of points, closed at both ends by fans: a prism, or with `hole` a square block with that hole through it */
function prism(ring, z0, z1) {
  const n = ring.length, pos = [], idx = [];
  for (const z of [z0, z1]) for (const [x, y] of ring) pos.push(x, y, z);
  pos.push(0, 0, z0, 0, 0, z1);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(i, j, n + j, i, n + j, n + i, 2 * n, j, i, 2 * n + 1, n + i, n + j); }
  return { positions: Float32Array.from(pos), index: Uint32Array.from(idx) };
}
const ngon = (n, a, b = a) => Array.from({ length: n }, (_, i) => [a * Math.cos((2 * Math.PI * i) / n), b * Math.sin((2 * Math.PI * i) / n)]);

/** processor time in ms: other tests running beside this one do not count */
const cpu = () => process.cpuUsage().user / 1000;
test('a real CAD plate (40 x 30 x 10, a 12 mm hole, 4 mm rounded upright edges)', async () => {
  const m = await open('plate.step'), b = m.bbox, cx = (b[0] + b[3]) / 2, cy = (b[1] + b[4]) / 2, top = b[5], down = [0, 0, -1];
  const hole = tap(m, [cx + 6.5, cy, top], down);
  assert.equal(hole.kind, 'circle'); assert.equal(hole.form, 'hole');
  near(2 * hole.r, 12, 0.12); near(hole.point[0], cx, 0.05); near(hole.point[1], cy, 0.05);
  assert.match(single(hole).text, /^Hole, 1[12]\.\d\d mm across$/);
  // a tap that went through the opening and met the wall near the far end: the rim that faces the person is meant, from either side
  const deep = [cx + 6, cy, b[2] + 0.5], slant = [0.05, 0, -1], through = tap(m, deep, slant), far = tap(m, [cx + 6, cy, top - 0.5], [0.05, 0, 1]);
  assert.deepEqual([through.kind, far.kind], ['circle', 'circle']); near(far.point[2], b[2]); near(through.point[2], top);
  const other = { ...hole, point: [hole.point[0] + 25, hole.point[1], b[2]] };      // a second hole, tapped at its other end
  near(between(hole, other).value, 25); assert.match(between(hole, other).note, /10\.00 mm apart in depth/);
  // face to face: thickness, and the full length and width
  const up = tap(m, [cx + 12, cy + 8, top], down), under = tap(m, [cx + 12, cy + 8, b[2]], [0, 0, 1]);
  assert.deepEqual([up.kind, under.kind], ['face', 'face']);
  near(between(up, under).value, 10);
  const l = tap(m, [b[0], cy, top - 5], [1, 0, 0]), r = tap(m, [b[3], cy + 3, top - 5], [-1, 0, 0]);
  near(between(l, r).value, 40);
  const f = tap(m, [cx, b[1], top - 5], [0, 1, 0]), k = tap(m, [cx + 2, b[4], top - 5], [0, -1, 0]);
  near(between(f, k).value, 30);
  assert.equal(between(l, f).text, '90.0°');
  // the distance people want most: from the hole to a side
  near(between(hole, l).value, 20, 0.05);
  assert.match(between(hole, l).note, /^From the hole centre straight to the face/);
  // a rounded corner is not flat and not a round rim
  assert.equal(tap(m, [b[0] + 1.17, b[1] + 1.17, top - 5], [1, 1, 0], { px: 100 }).kind, 'point');
});

test('corners, edges, and the straight way across', async () => {
  const m = await open('block.obj'), b = m.bbox, down = [0, 0, -1], top = b[5];
  const c = tap(m, [b[0] + 0.5, b[1] + 0.5, top], down), d = tap(m, [b[3] - 0.5, b[4] - 0.5, top], down);
  assert.deepEqual([c.kind, d.kind], ['corner', 'corner']);
  near(between(c, d).value, 50, 1e-4);
  assert.deepEqual(between(c, d).axes, ['X 40.00', 'Y 30.00', 'Z 0.00']);
  const e = tap(m, [(b[0] + b[3]) / 2, b[1] + 0.5, top], down), wide = tap(m, [(b[0] + b[3]) / 2, b[1] + 1.8, top], down), g = tap(m, [(b[0] + b[3]) / 2 + 7, b[4] - 0.5, top], down);
  assert.equal(wide.kind, 'face', 'beside an edge there is room to tap the face');
  assert.equal(e.kind, 'edge'); near(e.length, 40, 1e-4); assert.equal(single(e).text, 'Edge, 40.00 mm long');
  near(between(e, g).value, 30, 1e-4);
  near(between(d, e).value, 30, 1e-4);
  // the same shape read in inches and turned over: a unit or a copy's own place must not matter
  const k = 25.4, M = [0, k, 0, 0, -k, 0, 0, 0, 0, 0, k, 0, 5, 6, 7, 1];
  const w = (p) => [M[4] * p[1] + 5, M[1] * p[0] + 6, M[10] * p[2] + 7];
  const c2 = tap(m, w([b[0] + 0.01, b[1] + 0.01, top]), down, { matrix: M }), d2 = tap(m, w([b[3] - 0.01, b[4] - 0.01, top]), down, { matrix: M });
  near(between(c2, d2).value, 50 * k, 1e-2);
});

test('round or not: pins, coarse circles, ovals, hexagons, rounded squares', () => {
  const rim = (m, x) => tap(m, [x, 0, 10], [0, 0, -1]);
  const pin = rim(prism(ngon(48, 5), 0, 10), 4.9);
  assert.equal(pin.kind, 'circle'); assert.equal(pin.form, 'round'); near(2 * pin.r, 10, 1e-4); assert.equal(single(pin).note, '');
  const coarse = rim(prism(ngon(8, 2.5), 0, 10), 2.4);      // what OpenSCAD draws for a 5 mm circle: the corners are on it, the flats are not
  near(2 * coarse.r, 5, 1e-4); assert.equal(single(coarse).note, 'Drawn with 8 straight sides: 4.62 mm between flats.');
  assert.notEqual(rim(prism(ngon(48, 5, 4.5), 0, 10), 4.9).kind, 'circle', 'an oval');
  assert.notEqual(rim(prism(ngon(6, 5), 0, 10), 4.9).kind, 'circle', 'a hexagon');
  const sq = [];
  for (let q = 0; q < 4; q++) for (let i = 0; i <= 6; i++) { const a = ((q + i / 6) * Math.PI) / 2, s = [[1, 1], [-1, 1], [-1, -1], [1, -1]][q]; sq.push([s[0] * 4 + Math.cos(a), s[1] * 4 + Math.sin(a)]); }
  assert.notEqual(rim(prism(sq, 0, 10), 4.9).kind, 'circle', 'a rounded square');
  assert.equal(circleOf(ngon(20, 1).map(([x, y], i) => [x, y, i % 2 ? 0.1 : 0])), null, 'a zigzag that is round from above');
});

test('one strip of a round wall is not a flat face, a slab with softened edges is', () => {
  const pin = prism(ngon(24, 5), 0, 40);
  assert.equal(tap(pin, [5 * Math.cos(Math.PI / 24), 5 * Math.sin(Math.PI / 24), 20], [-1, -0.13, 0], { px: 100 }).kind, 'point');
  // a wide slab whose long sides are rounded in 15 degree steps
  const ring = [];
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 12; ring.push([20 + Math.cos(a), Math.sin(a)]); }
  for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 + (i * Math.PI) / 12; ring.push([-20 + Math.cos(a), Math.sin(a)]); }
  const slab = prism(ring, 0, 30), a = tap(slab, [3, 1, 15], [0, -1, 0]), b = tap(slab, [-4, -1, 12], [0, 1, 0]);
  assert.deepEqual([a.kind, b.kind], ['face', 'face']); near(between(a, b).value, 2, 1e-4);
});

test('an angle, and the two sides of one plane', () => {
  const wedge = prism([[0, 0], [30, 0], [30, 30 * Math.tan(Math.PI / 6)]].map(([x, y]) => [x - 20, y - 5]), 0, 10);
  const low = tap(wedge, [0, -5, 5], [0, 1, 0]), slope = tap(wedge, [0, -5 + 20 * Math.tan(Math.PI / 6), 5], [0, -1, 0]);
  assert.equal(between(low, slope).text, '30.0°');
  const p = tap(wedge, [-5, -5, 5], [0, 1, 0]);
  near(between(low, p).value, 5, 1e-3); assert.match(between(low, p).note, /^Between the two faces\./);
});

test('a large mesh is measured without a noticeable wait', () => {
  const n = 500, pos = new Float32Array(n * n * 3), idx = new Uint32Array((n - 1) * (n - 1) * 6);
  let k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { pos[k++] = i * 0.1; pos[k++] = j * 0.1; pos[k++] = Math.sin(i / 20) * 2; }
  k = 0; for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j; idx.set([a, a + n, a + n + 1, a, a + n + 1, a + 1], k); k += 6; }
  const hit = { positions: pos, index: idx, matrix: I, triangle: (n - 1) * n, point: [25, 25, 0] }, view = { project: (p) => [p[0] * 8, p[1] * 8], tap: [200, 200], ray: { origin: [25, 25, 100], dir: [0, 0, -1] } };
  const t0 = cpu(); snap(hit, view); const first = cpu() - t0, t1 = cpu(); snap(hit, view); const next = cpu() - t1;
  console.log(`# ${idx.length / 3} triangles: first tap ${first.toFixed(0)} ms, then ${next.toFixed(0)} ms`);
  assert.ok(first < 1500 && next < 300);
});
