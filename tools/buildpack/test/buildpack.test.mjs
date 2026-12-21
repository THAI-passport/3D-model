// node --test tools/buildpack/test/buildpack.test.mjs  - conformance fixtures, the examples, the zip / XML / 3MF readers under hostile input.
// fetch is replaced by a function that throws: nothing in the reader may touch the network.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { validatePackage } from '../validate.mjs';
import { inflateRaw } from '../inflate-node.mjs';
import { LIMITS, newBudget } from '../limits.mjs';
import { openZip, readEntry } from '../zip.mjs';
import { parseXml } from '../xml.mjs';
import { parseJson } from '../json.mjs';
import { PackError } from '../errors.mjs';
import * as P from '../player.mjs';

globalThis.fetch = () => { throw new Error('network access from the buildpack reader'); };
const here = path.dirname(fileURLToPath(import.meta.url));
const conf = path.join(here, '..', 'conformance');
const expected = JSON.parse(fs.readFileSync(path.join(conf, 'expected.json'), 'utf8'));
const validate = (b, limits) => validatePackage(b, { inflateRaw, limits });

test('every conformance fixture gives its own expected result', async () => {
  const codes = new Set();
  for (const [name, want] of Object.entries(expected)) {
    const dir = want === 'VALID' ? 'good' : 'bad';
    const r = await validate(fs.readFileSync(path.join(conf, dir, name + '.zip')));
    if (want === 'VALID') assert.ok(r.ok, `${name}: ${JSON.stringify(r.errors)}`);
    else {
      assert.ok(!r.ok, `${name} should fail with ${want}`);
      assert.ok(r.errors.some((e) => e.code === want), `${name}: wanted ${want}, got ${r.errors.map((e) => e.code).join(', ')}`);
      codes.add(want);
    }
  }
  for (const c of ['NAME_TRAVERSAL', 'NAME_DUPLICATE', 'PKG_HASH', 'JSON_PROTO', 'PKG_VERSION', 'CLAIMS_MISSING', 'PKG_ENTRY_TYPE', 'EXPR_STRING'])
    assert.ok(codes.has(c), `the acceptance list needs a fixture for ${c}`);
});

test('the three examples validate and the toy plays', async () => {
  for (const f of ['model_only', 'print_only', 'toy_assembly']) {
    const r = await validate(fs.readFileSync(path.join(here, '..', 'examples', f + '.buildpack.zip')));
    assert.ok(r.ok, `${f}: ${JSON.stringify(r.errors)}`);
  }
  const r = await validate(fs.readFileSync(path.join(here, '..', 'examples', 'toy_assembly.buildpack.zip')));
  const tl = P.timeline(r.assembly);
  assert.deepEqual(tl.steps.map((s) => s.id), ['drill', 'post', 'screw', 'lid', 'open', 'turn']);
  assert.deepEqual(P.timeline(r.assembly, { options: { screw: false } }).steps.map((s) => s.id), ['drill', 'post', 'lid', 'open', 'turn']);
  // the lid swings on an arc: half way through "open" its front edge is above the hinge, not on the chord
  const open = tl.steps.find((s) => s.id === 'open');
  const st = P.stateAt(tl, open.t0 + open.raw.duration / 2);
  const front = P.poseApply(P.worldPose(tl, st, 'lid'), [0, 0, 0]);
  assert.ok(Math.abs(front[1] - 40) < 1e-6 && Math.abs(front[2] - 80) < 1e-6, `lid front edge ${front}`);
  // the post turn is an arc about its own axis: its centre stays put while it turns
  const turn = tl.steps.find((s) => s.id === 'turn');
  const mid = P.poseApply(P.worldPose(tl, P.stateAt(tl, turn.t0 + 1.2), 'post'), [30, 20, 10]);
  assert.ok(Math.hypot(mid[0] - 30, mid[1] - 20) < 1e-9);
  // the control moves the lid when the user sets it
  const tl45 = P.timeline(r.assembly, { controls: { lid_angle: 45 } });
  const e45 = P.poseApply(P.worldPose(tl45, P.stateAt(tl45, tl45.total), 'lid'), [0, 0, 0]);
  assert.ok(Math.abs(e45[2] - (40 + 40 * Math.sin(Math.PI / 4))) < 0.01, `lid at 45: ${e45}`);
  // disassembly starts where the assembly ended and reverses it
  const d = P.timeline(r.assembly, { sequence: 'disassembly' });
  assert.equal(d.steps.length, 3);
  const s0 = P.stateAt(d, 0);
  assert.ok(s0.inst.post.visible && s0.inst.screw.visible && s0.inst.lid.visible);
  const s1 = P.stateAt(d, d.total);
  assert.ok(!s1.inst.post.visible && !s1.inst.screw.visible && !s1.inst.lid.visible && s1.inst.base.visible);
});

test('a lying-header zip bomb (1 KB declared, 1 GB real) stops at the byte budget, not after 1 GB', async () => {
  const gb = zlib.deflateRawSync(Buffer.alloc(64 * 1024 * 1024), { level: 9 });   // 64 MB real (1 GB takes too long to build in a test)
  const name = Buffer.from('bomb.txt');
  const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(8, 8);
  local.writeUInt32LE(0, 14); local.writeUInt32LE(gb.length, 18); local.writeUInt32LE(1024, 22); local.writeUInt16LE(name.length, 26);
  const cen = Buffer.alloc(46); cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(8, 10);
  cen.writeUInt32LE(0, 16); cen.writeUInt32LE(gb.length, 20); cen.writeUInt32LE(1024, 24); cen.writeUInt16LE(name.length, 28);
  const body = Buffer.concat([local, name, gb]);
  const eocd = Buffer.alloc(22); eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(1, 8); eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(46 + name.length, 12); eocd.writeUInt32LE(body.length, 16);
  const zipb = Buffer.concat([body, cen, name, eocd]);
  const z = openZip(zipb);
  const limits = { ...LIMITS, entryBytes: 8 * 1024 * 1024 };
  const t = Date.now();
  await assert.rejects(readEntry(z, z.entries[0], { budget: newBudget(limits), inflateRaw }), (e) => e instanceof PackError && e.code === 'ZIP_TOO_BIG');
  assert.ok(Date.now() - t < 5000);
});

test('the session byte budget is shared by nested reads', async () => {
  const r = await validate(fs.readFileSync(path.join(here, '..', 'examples', 'toy_assembly.buildpack.zip')), { ...LIMITS, sessionBytes: 2000 });
  assert.ok(!r.ok && r.errors.some((e) => e.code === 'ZIP_TOO_BIG'));
});

test('XML tokenizer: truncated at every byte offset, never a crash or a hang, always a PackError or a clean parse', () => {
  const doc = '<?xml version="1.0"?><model a="1&amp;2"><!-- c --><r><o id="1" name="x &#x41;"/><t>t&lt;x</t></r></model>';
  for (let i = 0; i <= doc.length; i++) {
    for (const s of [doc.slice(0, i), doc.slice(0, i) + 'X' + doc.slice(i + 1)]) {
      try { parseXml(s, {}); } catch (e) { assert.ok(e instanceof PackError, `offset ${i}: ${e}`); }
    }
  }
  // seeded random byte flips
  let seed = 7;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let k = 0; k < 3000; k++) {
    const a = doc.split('');
    for (let j = 0; j < 3; j++) a[Math.floor(rnd() * a.length)] = String.fromCharCode(Math.floor(rnd() * 128));
    try { parseXml(a.join(''), {}); } catch (e) { assert.ok(e instanceof PackError, String(e)); }
  }
});

test('XML refuses a 10 MB attribute and accepts comments', () => {
  assert.throws(() => parseXml(`<a b="${'x'.repeat(10 * 1024 * 1024)}"/>`), (e) => e.code === 'XML_TEXT');
  assert.doesNotThrow(() => parseXml('<a><!-- ok --></a><!-- after -->'));
});

test('JSON: __proto__ never reaches a prototype, objects have no prototype', () => {
  const v = parseJson(Buffer.from('{"a": {"b": 1}}'));
  assert.equal(Object.getPrototypeOf(v), null);
  assert.equal(Object.getPrototypeOf(v.a), null);
  assert.throws(() => parseJson(Buffer.from('{"x": [{"__proto__": {"polluted": 1}}]}')), (e) => e.code === 'JSON_PROTO');
  assert.equal({}.polluted, undefined);
  assert.throws(() => parseJson(Buffer.from('['.repeat(100000) + ']'.repeat(100000))), (e) => e.code === 'JSON_DEPTH');
});

test('the owner-style Studio 3MF layout (bit-3 descriptors on every entry, no descriptor signature) opens', async () => {
  const r = await validate(fs.readFileSync(path.join(conf, 'good', 'data_descriptors_and_dirs.zip')));
  assert.ok(r.ok, JSON.stringify(r.errors));
});
