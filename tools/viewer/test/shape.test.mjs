// Sizes across, areas and exact points against shapes whose sizes are known: node --test tools/viewer/test/shape.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { exact, across, surface, whole, outline, slice } from '../js/core/shape.js';
import { between, isFlat } from '../js/core/measure.js';
import { importBytes } from '../../buildpack/importer.mjs';
import { inflateRaw } from '../../buildpack/inflate-node.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} is not ${b}`);
/** a tube of `n` sides: radius(angle, z), wall 0 = solid */
function tube(R, h, { n = 96, rows = 4, inner = null } = {}) {
  const pos = [], idx = [], skin = (f, flip) => { const at = pos.length / 3; for (let i = 0; i <= rows; i++) for (let k = 0; k < n; k++) { const a = (k / n) * 2 * Math.PI, z = (h * i) / rows, r = f(a, z); pos.push(r * Math.cos(a), r * Math.sin(a), z); }
    for (let i = 0; i < rows; i++) for (let k = 0; k < n; k++) { const a = at + i * n + k, b = at + i * n + ((k + 1) % n), c = a + n, d = b + n; idx.push(...(flip ? [a, d, b, a, c, d] : [a, b, d, a, d, c])); } return at; };
  const o = skin(R, false), top = rows * n;
  if (inner) { const q = skin(inner, true); for (let k = 0; k < n; k++) { const l = (k + 1) % n; idx.push(o + l, o + k, q + k, o + l, q + k, q + l, o + top + k, o + top + l, q + top + l, o + top + k, q + top + l, q + top + k); } }
  else { const c = pos.length / 3; pos.push(0, 0, 0, 0, 0, h); for (let k = 0; k < n; k++) idx.push(c, o + ((k + 1) % n), o + k, c + 1, o + top + k, o + top + ((k + 1) % n)); }
  return { positions: Float32Array.from(pos), index: Uint32Array.from(idx), matrix: I };
}
const box = (x, y, z) => ({ positions: Float32Array.from([0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => [i & 1 ? x : 0, i & 2 ? y : 0, i & 4 ? z : 0])), index: Uint32Array.from([0, 2, 3, 0, 3, 1, 4, 5, 7, 4, 7, 6, 0, 1, 5, 0, 5, 4, 2, 6, 7, 2, 7, 3, 0, 4, 6, 0, 6, 2, 1, 3, 7, 1, 7, 5]), matrix: I });

/** processor time in ms: other tests running beside this one do not count */
const cpu = () => process.cpuUsage().user / 1000;
test('a round bar, and the same bar lying down and moved', () => {
  const t = tube(() => 20, 50), c = across({ ...t, point: [20, 0, 25] }, 'z');
  assert.ok(c.round && !c.hole); near(c.main, 40, 0.02); near(c.above, 25); near(c.length, 2 * Math.PI * 20, 0.05); near(c.area, Math.PI * 400, 1.5);
  const lying = { ...t, matrix: [0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 7, 8, 9, 1] };      // z of the bar is x of the world
  const d = across({ ...lying, point: [30, 8, 29] }, 'x'); assert.ok(d.round); near(d.main, 40, 0.02); near(d.centre[1], 8, 0.02); near(d.centre[2], 9, 0.02);
});
test('a lobed vase: the circle round it, the circle inside it, and the opening from inside', () => {
  const R = (a) => 35 + 4 * Math.cos(7 * a), v = tube(R, 100, { n: 420, inner: (a) => R(a) - 2.4 });
  const o = across({ ...v, point: [39, 0, 60] }, 'z'); assert.ok(!o.round && !o.hole); near(o.main, 78, 0.05); near(2 * o.in.r, 62, 0.1); assert.ok(o.widest < 78 && o.widest > 74 && o.narrowest < o.widest);
  const i = across({ ...v, point: [36.6, 0, 60] }, 'z'); assert.ok(i.hole); near(i.main, 57.2, 0.1);
  assert.equal(slice(v, 'z', 1e9).loops.length, 2, 'a tap above the top still cuts the model');
});
test('a box: widest is its diagonal, narrowest its short side', () => {
  const c = across({ ...box(40, 30, 10), point: [40, 10, 5] }, 'z');
  near(c.widest, 50); near(c.narrowest, 30); near(c.main, 50); near(2 * c.in.r, 30, 0.02); near(c.length, 140); near(c.area, 1200); assert.ok(!c.round);
});
test('an open surface has no outline to size', () => { const b = box(10, 10, 10); assert.equal(across({ ...b, index: b.index.slice(12), point: [5, 0, 5] }, 'z') === null, false); assert.equal(across({ ...b, index: b.index.slice(0, 21), point: [5, 0, 5] }, 'z'), null); });
test('areas: one face, a round wall, the whole surface', () => {
  const b = box(40, 30, 10), top = { ...b, triangle: 2, point: [5, 5, 10] };
  assert.ok(isFlat(top)); const f = surface(top, true); near(f.area, 1200); assert.equal(f.tris.length, 2); near(whole(b), 2 * (1200 + 400 + 300));
  const t = tube(() => 20, 50), wall = { ...t, triangle: 0, point: [20, 0, 1] };
  assert.ok(!isFlat(wall)); near(surface(wall, false).area, 2 * Math.PI * 20 * 50, 3); near(whole(t), 2 * Math.PI * 20 * 50 + 2 * Math.PI * 400, 6);
});
test('exact points: centre, sides, middle planes, and what two of them say', () => {
  const s = [{ ...box(40, 30, 10), matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 100, 0, 0, 1] }], at = (w) => exact(s, w);
  assert.deepEqual(at('centre').point, [120, 15, 5]); assert.deepEqual(at('left').point, [100, 15, 5]); assert.deepEqual(at('top').point, [120, 15, 10]);
  const say = (a, b) => { const r = between(at(a), at(b)); return `${r.text} ${r.note}`.replace(/\u00a0/g, ' '); };
  assert.equal(say('left', 'right'), '40.00 mm Full width, left to right.'); assert.match(say('centre', 'top'), /^5\.00 mm From the centre to the highest point/);
  assert.equal(say('mid-x', 'right'), '20.00 mm From the rightmost point straight to the middle, left to right.');
  // outermost points that do not face each other still give the full width
  const v = [tube((a) => 35 + 4 * Math.cos(7 * a), 100, { n: 420 })], r = between(exact(v, 'left'), exact(v, 'right')); near(r.value, exact(v, 'right').point[0] - exact(v, 'left').point[0]);
  assert.equal(exact([], 'centre'), null);
});
test('the helix vase, and half a million triangles while a point is dragged', async () => {
  const r = await importBytes(new Uint8Array(fs.readFileSync(path.resolve(here, '../samples/helix-vase.3mf'))), 'helix-vase.3mf', { inflateRaw }), m = r.meshes[0], b = m.bbox;
  const hit = { positions: m.positions, index: m.index, matrix: I }, k = [0, 1, 2].map((i) => (m.bbox ? (b[i] + b[3 + i]) / 2 : 0));
  const p = exact([hit], 'right').point, c = across({ ...hit, point: [p[0], p[1], k[2]] }, 'z');
  console.log(`# helix vase at ${c.above.toFixed(1)} mm: around ${c.main.toFixed(2)}, inside ${(2 * c.in.r).toFixed(2)}, edge ${c.length.toFixed(1)}`);
  assert.ok(!c.hole && c.main > 50 && c.main < 80);
  const big = tube((a, z) => 30 + 3 * Math.cos(5 * a + z / 20), 100, { n: 1000, rows: 249 }), t = cpu(); for (let i = 0; i < 5; i++) across({ ...big, point: [33, 0, 10 + 15 * i] }, 'z');
  const each = (cpu() - t) / 5; console.log(`# ${(big.index.length / 3).toLocaleString('en')} triangles: ${each.toFixed(0)} ms a cut`); assert.ok(each < 400);
});
test('the outline of a thin slot', () => { const o = outline([[0, 0], [30, 0], [30, 2], [0, 2]]); near(2 * o.in.r, 2, 0.01); near(o.narrowest, 2); });
