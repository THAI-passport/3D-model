// Print check against shapes whose answer is known: node --test tools/viewer/test/printcheck.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { check, layDown, ANGLE } from '../js/core/printcheck.js';
import { weld, creaseEdges } from '../../buildpack/mesh.mjs';

const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const at = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= (tol ?? Math.max(0.01, b * 0.005)), `${a} is not ${b}`);
function item(soup, more = {}) { const w = weld(Float32Array.from(soup.flat(Infinity))), c = creaseEdges(w.positions, w.index); return { id: 'a', plate: 1, matrix: I, open: c.open, over: c.over, ...w, ...more }; }
const run = (items, o) => { const g = check([].concat(items), o); let r; do r = g.next(); while (!r.done); return r.value; };
/** an outline (counter-clockwise, x and z; may be concave, given with its own triangles) pushed along y */
function push(ps, tris, y0, y1) {
  const out = [], P = (i, y) => [ps[i][0], y, ps[i][1]], n = ps.length;
  for (const [a, b, c] of tris) out.push([P(a, y0), P(b, y0), P(c, y0)], [P(a, y1), P(c, y1), P(b, y1)]);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; out.push([P(i, y0), P(i, y1), P(j, y1)], [P(i, y0), P(j, y1), P(j, y0)]); }
  return out;
}
const box = (x0, y0, z0, x1, y1, z1) => push([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], [[0, 1, 2], [0, 2, 3]], y0, y1);
/** a T, 20 deep: a 10 wide stem 20 tall under a 40 wide bar 5 thick: 15 mm sticks out on each side */
const T = push([[15, 0], [25, 0], [25, 20], [40, 20], [40, 25], [0, 25], [0, 20], [15, 20]], [[0, 1, 2], [0, 2, 7], [7, 2, 4], [2, 3, 4], [7, 4, 5], [7, 5, 6]], 0, 20);
/** a round shape about z from (radius, height) pairs, bottom to top */
function lathe(ps, n = 64) {
  const out = [], P = (i, k) => [ps[i][0] * Math.cos((2 * Math.PI * k) / n), ps[i][0] * Math.sin((2 * Math.PI * k) / n), ps[i][1]];
  for (let i = 0; i + 1 < ps.length; i++) for (let k = 0; k < n; k++) { const [a, b, c, d] = [P(i, k), P(i, (k + 1) % n), P(i + 1, (k + 1) % n), P(i + 1, k)]; if (ps[i][0]) out.push([a, b, c]); if (ps[i + 1][0]) out.push([a, c, d]); }
  return out;
}
/** a wall 30 wide, 30 tall, `deep` thick, with a round hole of radius r lying down through it */
function wall(r, deep, n = 48) {
  const out = [], q = (k) => { const a = (2 * Math.PI * k) / n; return [15 + r * Math.cos(a), 15 + r * Math.sin(a)]; }, s = (k) => { const a = (2 * Math.PI * k) / n, m = 15 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return [15 + m * Math.cos(a), 15 + m * Math.sin(a)]; };
  for (let k = 0; k < n; k++) {
    const [a, b, c, d] = [q(k), q(k + 1), s(k + 1), s(k)].map((p) => (y) => [p[0], y, p[1]]);
    out.push([a(0), c(0), b(0)], [a(0), d(0), c(0)], [a(deep), b(deep), c(deep)], [a(deep), c(deep), d(deep)], [a(0), b(0), b(deep)], [a(0), b(deep), a(deep)], [d(0), c(deep), c(0)], [d(0), d(deep), c(deep)]);
  }
  return out;
}

test('a T has two overhangs of a known size; upside down it has none', () => {
  const t = item(T), r = run(t);
  assert.equal(t.open, 0);
  assert.equal(r.overhangs.length, 2); for (const o of r.overhangs) { near(o.area, 300); near(o.at[2], 20); near(o.normal[2], -1); }
  near(r.contact, 200); assert.deepEqual([r.thin.length, r.openCount, r.low.length, r.bridges], [0, 0, 0, 0]);
  const M = [1, 0, 0, 0, 0, -1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1], u = run({ ...t, matrix: M });
  assert.equal(u.overhangs.length, 0); near(u.contact, 800);
  // written inside out, mirrored, and read in inches: the same answer, in real millimetres
  const inside = { ...t, index: t.index.map((_, i, a) => a[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]) };
  assert.deepEqual(run(inside).overhangs.map((o) => Math.round(o.area)), [300, 300]);
  const k = 25.4, inch = run({ ...t, matrix: [-k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 9, 9, 9, 1] });
  assert.equal(inch.overhangs.length, 2); near(inch.overhangs[0].area, 300 * k * k);
});

test('the angle: a 45 degree cone passes at 45, and is found at 40', () => {
  const cone = item(lathe([[0, 0], [5, 0], [20, 15], [20, 20], [0, 20]]));
  assert.equal(cone.open, 0); assert.equal(ANGLE, 45);
  assert.equal(run(cone).overhangs.length, 0); assert.equal(run(cone, { angle: 40 }).overhangs.length, 1);
  const flat = item(lathe([[0, 0], [5, 0], [20, 12], [20, 20], [0, 20]]));
  assert.equal(run(flat).overhangs.length, 1); assert.equal(run(flat, { angle: 60 }).overhangs.length, 0);
});

test('short bridges are counted and left alone, long ones and loose ends are not', () => {
  const small = run(item(wall(2, 10))); assert.deepEqual([small.overhangs.length, small.bridges], [0, 1], 'the top of a 4 mm screw hole');
  const big = run(item(wall(12, 10))); assert.deepEqual([big.overhangs.length, big.bridges], [1, 0], 'the top of a 24 mm hole');
  const gate = (w) => item(push([[0, 0], [5, 0], [5, 10], [5 + w, 10], [5 + w, 0], [10 + w, 0], [10 + w, 15], [0, 15]], [[0, 1, 2], [0, 2, 7], [7, 2, 6], [2, 3, 6], [3, 4, 5], [3, 5, 6]], 0, 20));
  assert.deepEqual([run(gate(8)).overhangs.length, run(gate(8)).bridges], [0, 1]); assert.equal(run(gate(16)).overhangs.length, 1);
  const lip = (w) => item(push([[0, 0], [10, 0], [10, 10], [10 + w, 10], [10 + w, 20], [0, 20]], [[0, 1, 2], [0, 2, 5], [2, 3, 4], [2, 4, 5]], 0, 20));
  assert.equal(run(lip(0.3)).overhangs.length, 0, 'a 0.3 mm lip'); assert.equal(run(lip(0.7)).overhangs.length, 1, 'a 0.7 mm lip');
  assert.equal(run(lip(3)).overhangs.length, 1, 'a 3 mm lip is narrow, but nothing holds its outer edge');
});

test('thin walls: only upright ones, only under 0.8 mm, and not the tip of a wedge', () => {
  for (const [w, n] of [[0.4, 1], [0.6, 1], [0.8, 0], [1.2, 0]]) { const r = run(item(box(0, 0, 0, 30, w, 20))); assert.equal(r.thin.length, n, `${w} mm`); if (n) near(r.thin[0].area, 1200); }
  assert.equal(run(item(box(0, 0, 0, 30, 30, 0.4))).thin.length, 0, 'a flat sheet on the bed');
  assert.equal(run(item(push([[0, 0], [30, 0], [0, 30]], [[0, 1, 2]], 0, 20))).thin.length, 0, 'a 45 degree wedge');
  const tube = lathe([[9.5, 0], [10, 0], [10, 20], [9.5, 20], [9.5, 0]]); assert.equal(run(item(tube)).thin.length, 1, 'both sides of one tube are one wall');
});

test('open edges are found where they are', () => {
  const r = run(item(box(0, 0, 0, 10, 10, 10).slice(1)));
  assert.equal(r.openCount, 3); assert.equal(r.open[0].edges.length, 6);
  const bad = run(item([...box(0, 0, 0, 10, 10, 10), ...box(10, 10, 0, 20, 20, 10)])); assert.ok(bad.shared > 0);
});

test('what stands on the bed, on a point, or on another part', () => {
  const ball = []; for (let i = 0; i <= 24; i++) { const a = (Math.PI * i) / 24; ball.push([i % 24 ? 10 * Math.sin(a) : 0, 10 - 10 * Math.cos(a)]); }
  const b = run(item(lathe(ball))); assert.deepEqual(b.low, ['a']); assert.equal(b.overhangs.length, 1);
  assert.deepEqual(run(item(box(0, 0, 0, 1, 1, 1))).low, [], 'a small part that stands on all of itself');
  const base = item(box(0, 0, 0, 40, 40, 5)), lid = item(box(0, 0, 0, 30, 30, 5), { id: 'b', matrix: at(5, 5, 5) });
  const two = run([base, lid]); assert.deepEqual([two.overhangs.length, two.low.length], [0, 0]); near(two.contact, 1600);
  assert.equal(run(item([...box(0, 0, 0, 40, 40, 5), ...box(5, 5, 5, 35, 35, 10)])).overhangs.length, 0, 'two bodies in one file that only touch');
  const bar = run(item([...box(15, 0, 0, 25, 20, 20), ...box(0, 0, 20, 40, 20, 25)])); assert.equal(bar.overhangs.length, 1); near(bar.overhangs[0].area, 600, 40);      // held in the middle: only the rest counts
  assert.equal(run([base, { ...lid, matrix: at(5, 5, 8) }]).overhangs.length, 1, 'the same part 3 mm higher hangs');
  assert.equal(run([base, { ...lid, plate: 2 }]).overhangs.length, 0, 'every plate has its own bed');
});

test('turning: the tapped side ends up facing down', () => {
  const ns = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [0, -1, 0], [0.3, -0.5, 0.8], [0.001, 0, 1]];
  for (const n of ns) {
    const m = layDown(n), l = Math.hypot(...n), v = [0, 1, 2].map((k) => (n[0] * m[k] + n[1] * m[3 + k] + n[2] * m[6 + k]) / l);
    near(v[0], 0, 1e-9); near(v[1], 0, 1e-9); near(v[2], -1, 1e-9);
    near(m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]), 1, 1e-9);
  }
});

/** processor time of this process in ms: other tests running beside this one do not count */
const cpu = () => process.cpuUsage().user / 1000;
test('half a million triangles, in slices that do not freeze the page', () => {
  const n = 500, pos = new Float32Array(n * n * 3), idx = new Uint32Array((n - 1) * (n - 1) * 6);
  let k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { pos[k++] = i * 0.2; pos[k++] = j * 0.2; pos[k++] = Math.sin(i / 9) * 4 * Math.cos(j / 9); }
  k = 0; for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j; idx.set([a, a + n, a + n + 1, a, a + n + 1, a + 1], k); k += 6; }
  const g = check([{ id: 'a', plate: 1, matrix: I, positions: pos, index: idx, open: 0, over: 0 }]), t0 = cpu();
  let r, last = t0, worst = 0; do { r = g.next(); const now = cpu(); worst = Math.max(worst, now - last); last = now; } while (!r.done);
  console.log(`# 498,002 triangles: ${(last - t0).toFixed(0)} ms in all, longest slice ${worst.toFixed(0)} ms, ${r.value.overhangs.length} areas`);
  assert.ok(last - t0 < 8000 && worst < 1500);
});
