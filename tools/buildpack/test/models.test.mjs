// node --test tools/buildpack/test/models.test.mjs - every file type the viewer opens, on small files whose size, volume, parts and names
// are known (conformance/make_models.py). The same files run in a real browser worker: tools/viewer/test/browser_import.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importBytes, transferList } from '../importer.mjs';
import { inflateRaw } from '../inflate-node.mjs';
import { READS, sniff } from '../formats.mjs';
import { Scan } from '../scan.mjs';
import { cad } from './occt-node.mjs';

const conf = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'conformance'), exp = JSON.parse(fs.readFileSync(path.join(conf, 'expected_models.json'), 'utf8'));
const bytes = (f) => new Uint8Array(fs.readFileSync(path.join(conf, 'models', f)));
const open = (b, name) => importBytes(b, name, { inflateRaw, cad });
const boxOf = (r) => { const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (const i of r.items) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], i.bbox[k]); b[k + 3] = Math.max(b[k + 3], i.bbox[k + 3]); } return b; };
const det = (m) => Math.abs(m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]));

for (const [f, want] of Object.entries(exp)) test(`${f}: ${want.code || want.kind}`, async () => {
  const r = await open(bytes(f), f);
  assert.ok(!r.internal, r.internal);
  if (want.code) { assert.deepEqual(r.errors.map((e) => e.code), [want.code]); assert.equal(r.meshes.length, 0); return; }
  assert.ok(r.ok, JSON.stringify(r.errors));
  assert.equal(r.kind, want.kind);
  const b = boxOf(r), size = [0, 1, 2].map((k) => b[k + 3] - b[k]);
  want.size.forEach((s, k) => assert.ok(Math.abs(size[k] - s) < 0.002 * s, `size ${size} not ${want.size}`));
  assert.equal(r.items.length, want.parts);
  const by = new Map(r.meshes.map((m) => [m.id, m])), vol = r.items.reduce((s, i) => s + by.get(i.mesh).volume * det(i.matrix), 0);
  assert.ok(Math.abs(vol / want.volume - 1) < 0.01, `volume ${vol} not ${want.volume}`);
  for (const m of r.meshes) assert.equal(m.open, 0, `${m.name} is not closed`);
  if (want.names) assert.deepEqual(r.items.map((i) => i.name), want.names);
  if (want.colors) assert.deepEqual(r.items.map((i) => i.color), want.colors);
  if (want.ignored) assert.deepEqual(r.ignored, want.ignored);
  assert.ok(transferList(r).length >= r.meshes.length);
});

test('every type the picker offers has a file here, and the bytes tell the type without the name', () => {
  const kinds = new Set(Object.values(exp).map((e) => e.kind));
  for (const r of READS) if (!['3mf', 'stl'].includes(r.kind)) assert.ok(kinds.has(r.kind), r.kind);
  for (const [f, w] of Object.entries(exp)) if (w.kind && !/zip|fcstd/.test(w.kind) && !/z$/.test(f) && !/\.gltf$/.test(f)) assert.equal(sniff(bytes(f), 'x'), w.kind, f);
});

test('a wrong ending does not matter, and a CAD file without an engine says so', async () => {
  assert.equal((await open(bytes('plate.step'), 'plate.stl')).kind, 'step');
  assert.equal((await open(bytes('blocks.glb'), 'blocks.obj')).kind, 'gltf');
  assert.equal((await importBytes(bytes('plate.step'), 'a.step', { inflateRaw })).errors[0].code, 'CAD_ENGINE');
});

test('the CAD engine builds no code from text: its worker allows WebAssembly, not eval', () => {
  const js = fs.readFileSync(path.join(conf, '../../viewer/vendor/occt-0.0.23/occt-import-js.mjs'), 'utf8');
  assert.ok(!/newFunc\(Function|new Function|\beval\(/.test(js));      // embind hides it as newFunc(Function, ...)
});

test('numbers read from bytes equal the ones JavaScript reads', () => {
  const words = ['0', '-0', '1.5', '+2', '.5', '5.', '-12.000001', '1e3', '1E-3', '2.5e+10', '0.10000000149011612', '123456789012345678', '1e-30', '3.4028235e38', '0.000000000000000000000001'];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5000; i++) words.push(((rnd() - 0.5) * 10 ** Math.floor(rnd() * 12 - 5)).toString(), (rnd() * 1000).toFixed(Math.floor(rnd() * 18)));
  const s = new Scan(new TextEncoder().encode(words.join(' ')));
  for (const w of words) assert.equal(s.num(), Number(w), w);
  for (const w of ['nan', 'inf', '1,5', '1.2.3', '--1', 'e5', '1e', '0x10', '']) assert.ok(Number.isNaN(new Scan(new TextEncoder().encode(w)).num()), w);
});

test('a damaged file of any kind is refused or opened, never an internal error', async () => {
  let seed = 3; const rnd = (n) => { seed = (seed * 16807) % 2147483647; return seed % n; };
  for (const [f, w] of Object.entries(exp)) {
    if (!w.kind || w.kind === 'fcstd' || /igs|brep|st[e]?p|plate/.test(f)) continue;      // the CAD engine has its own test below
    for (let i = 0; i < 40; i++) {
      const b = bytes(f);
      for (let k = 0; k < 1 + rnd(4); k++) b[rnd(b.length)] = rnd(256);
      const r = await open(rnd(3) ? b : b.slice(0, rnd(b.length)), f);
      assert.ok(!r.internal, `${f}: ${r.internal}`);
    }
  }
});

test('a damaged CAD file is refused or opened, never an internal error', async () => {
  let seed = 5; const rnd = (n) => { seed = (seed * 16807) % 2147483647; return seed % n; };
  for (const f of ['plate.step', 'plate.igs', 'plate.brep']) for (let i = 0; i < 6; i++) {
    const b = bytes(f);
    for (let k = 0; k < 3; k++) b[200 + rnd(b.length - 200)] = 48 + rnd(10);
    const r = await open(b, f);
    assert.ok(!r.internal, `${f}: ${r.internal}`);
  }
});
