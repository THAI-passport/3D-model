// node --test tools/buildpack/test/import.test.mjs - the import worker's logic (importer.mjs) on files that are not packages, on hostile
// packages, and on the owner-style Studio 3MFs. The same fixtures run in a real browser worker: tools/viewer/test/browser_import.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importBytes, transferList } from '../importer.mjs';
import { plateAssigner } from '../bambu.mjs';
import { inflateRaw } from '../inflate-node.mjs';

globalThis.fetch = () => { throw new Error('network access from the import worker'); };
const here = path.dirname(fileURLToPath(import.meta.url));
const conf = path.join(here, '..', 'conformance');
const repo = path.join(here, '..', '..', '..');
const run = (file, name) => importBytes(new Uint8Array(fs.readFileSync(file)), name || path.basename(file), { inflateRaw });

test('import fixtures: each opens or fails with its expected code, never an internal error', async () => {
  const exp = JSON.parse(fs.readFileSync(path.join(conf, 'expected_import.json'), 'utf8'));
  for (const [f, want] of Object.entries(exp)) {
    const r = await run(path.join(conf, 'import', f));
    assert.ok(!r.internal, `${f}: internal error ${r.internal}`);
    if (want === 'OK') assert.ok(r.ok, `${f}: ${JSON.stringify(r.errors)}`);
    else assert.ok(!r.ok && r.errors.some((e) => e.code === want), `${f}: wanted ${want}, got ${JSON.stringify(r.errors)}`);
    if (!r.ok) assert.equal(r.meshes.length, 0, `${f}: a refused file hands nothing to the page`);
  }
});

test('units, copies on two plates and stray bytes: the geometry is right, not only accepted', async () => {
  const f = (n) => run(path.join(conf, 'import', n));
  const box = (r, k = 0) => r.items[k].bbox.map((v) => Math.round(v * 100) / 100);
  const mm = box(await f('zip64_full.3mf')), inch = await f('unit_inch.3mf'), b = box(inch);
  for (const a of [0, 1, 2]) assert.ok(Math.abs((b[a + 3] - b[a]) - 25.4 * (mm[a + 3] - mm[a])) < 0.02, `inch axis ${a}: ${b} vs ${mm}`);
  assert.ok(Math.abs(b[0] - 25.4 * (mm[0] + 2)) < 0.02, 'the item translation is in inches too');
  assert.ok(inch.warnings.some((w) => w.code === 'UNITS'));
  const two = await f('two_plates_one_object.3mf');
  assert.deepEqual(two.items.map((i) => i.plate), [1, 2]);
  assert.deepEqual(two.items.map((_, k) => box(two, k).slice(0, 2)), [[50, 50], [350 - 1.2 * 256, 50].map((v) => Math.round(v * 100) / 100)]);
  const tr = await f('binary_trailing.stl');
  assert.equal(tr.stats.triangles, 1);
  assert.ok(tr.warnings.some((w) => w.code === 'STL_TRAILING'));
  assert.equal((await f('ascii_name_vertex.stl')).stats.triangles, 2);
  assert.equal((await f('ascii_one_line.stl')).stats.triangles, 12);
});

test('plate assignment: missing or repeated instance ids fall back to file order; an unlisted copy is on no plate', () => {
  const mk = (...l) => plateAssigner(l.map((n) => ({ instances: [{ object: '7', instance: n }] })));
  const seq = (at) => [at('7'), at('7'), at('7')];
  assert.deepEqual(seq(mk(1, 0)), [1, 0, -1]);
  assert.deepEqual(seq(mk(0, 0)), [0, 1, -1]);
  assert.deepEqual(seq(mk(null, null)), [0, 1, -1]);
  assert.equal(mk(0)('8'), -1);
});

test('ignored entries are listed and never read (.vpk gzip bomb, 65535 x 65535 .png, a zip inside a zip)', async () => {
  const p = await run(path.join(conf, 'import', 'package_with_vpk_and_png.zip'));
  assert.deepEqual([...p.ignored].sort(), ['data.vpk', 'thumb.png']);
  const z = await run(path.join(conf, 'import', 'third_level_ignored.zip'));
  assert.ok(z.ok && z.ignored.includes('inner.zip') && z.meshes.length === 1);
});

test('every package conformance fixture gives the same verdict through the importer', async () => {
  const exp = JSON.parse(fs.readFileSync(path.join(conf, 'expected.json'), 'utf8'));
  for (const [name, want] of Object.entries(exp)) {
    const r = await run(path.join(conf, want === 'VALID' ? 'good' : 'bad', name + '.zip'), name + '.zip');
    assert.ok(!r.internal, `${name}: ${r.internal}`);
    if (want === 'VALID') assert.ok(r.ok, name); else assert.ok(!r.ok && r.errors.some((e) => e.code === want), `${name}: ${JSON.stringify(r.errors)}`);
  }
});

test('strings from a file reach the page as plain data, control and bidi characters removed', async () => {
  const r = await run(path.join(conf, 'import', 'package_xss_strings.zip'));
  assert.ok(r.ok);
  assert.ok(r.package.model.parts[0].title.includes('<img'), 'the text is kept as text (the page renders it with textContent)');
  const t = await importBytes(new TextEncoder().encode('solid x\nvertex 0 0 0\nvertex 1 0 0\nvertex 0 1 0\nendsolid'), 'a\u202eb\u0000c.stl', { inflateRaw });
  assert.equal(t.name, 'abc.stl');
});

test('the four Studio-saved 3MFs open fast and clean; the stray Text object is flagged; plates are read', async () => {
  const dir = path.join(repo, 'projects/fresnel-300mm-bezel/exports/toolless_twist_lock');
  if (!fs.existsSync(dir)) return;
  for (const [f, text] of [['a2l_kit_first', true], ['a2l_bezel', true], ['print_a2l', false], ['print_a2l_next', false]]) {
    const t0 = Date.now(), r = await run(path.join(dir, f + '.3mf'));
    assert.ok(r.ok, `${f}: ${JSON.stringify(r.errors)}`);
    assert.ok(Date.now() - t0 < 5000, `${f} took ${Date.now() - t0} ms`);
    assert.equal(r.warnings.some((w) => w.code === 'TEXT_OBJECT'), text, `${f}: text object flag`);
    assert.ok(r.plates.length >= 2 && r.printer?.source === 'slicer-file' && r.printer.bed[0] === 330);
    for (const it of r.items) assert.ok(it.bbox[0] > -0.01 && it.bbox[1] > -0.01 && it.bbox[3] < 330.01 && it.bbox[4] < 320.01, `${f}: ${it.name} off its plate`);
    assert.ok(transferList(r).length >= r.meshes.length);
  }
});

test('positive control: the repo\'s own print file read by the importer matches the exporter\'s plates.json within 0.01 mm', async () => {
  const dir = path.join(repo, 'projects/fresnel-300mm-bezel/exports/toolless_twist_lock');
  if (!fs.existsSync(path.join(dir, 'complete.3mf'))) return;
  const r = await run(path.join(dir, 'complete.3mf'));
  const { execFileSync } = await import('node:child_process');
  const plates = JSON.parse(execFileSync('python3', ['-c', `import sys, json; sys.path.insert(0, ${JSON.stringify(path.join(repo, 'tools'))}); import export_buildpack as e
print(json.dumps(e.plates_doc(${JSON.stringify(path.join(dir, 'complete.3mf'))}, [330.0, 320.0], "plates/complete.3mf")[0]))`], { maxBuffer: 1 << 26 }).toString());
  const cmp = (items) => {
    let worst = 0;
    for (const pl of plates.plates) for (const it of pl.items) {
      const m = items.find((x) => x.object === it.object && x.plate === pl.index);
      if (!m) return Infinity;
      for (let e = 0; e < 12; e++) worst = Math.max(worst, Math.abs(m.matrix[e] - it.transform[e]));
    }
    return worst;
  };
  assert.ok(cmp(r.items) < 0.01);
  const broken = r.items.map((x, i) => (i === 3 ? { ...x, matrix: x.matrix.map((v, k) => (k === 9 ? v + 0.05 : v)) } : x));
  assert.ok(cmp(broken) >= 0.01, 'a 0.05 mm shift must be caught');
});

test('the quick path for plain vertices and triangles reads exactly what the strict one does', async () => {
  const { read3mf } = await import('../threemf.mjs');
  const { rawModel } = await import('../../viewer/samples/shapes.mjs');
  const { newBudget } = await import('../limits.mjs');
  const nums = ['0', '-0', '1.5', '-12.000001', '0.1', '123456.789', '3.4028', '99999.99999', '-0.3333333333333', '7'];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 300; i++) nums.push((rnd() * 10 ** Math.floor(rnd() * 6) * (rnd() < 0.5 ? -1 : 1)).toFixed(Math.floor(rnd() * 10)));
  while (nums.length % 3) nums.push('1');
  // one file in the slicers' shape, one with an extra attribute on every element so that each goes through the strict parser
  const zip = (extra) => { const v = []; for (let i = 0; i < nums.length; i += 3) v.push(`<vertex x="${nums[i]}" y="${nums[i + 1]}" z="${nums[i + 2]}"${extra}/>`); return rawModel(`<vertices>${v.join('\n')}</vertices><triangles><triangle v1="0" v2="1" v3="2"${extra}/></triangles>`); };
  const get = async (b) => [...(await read3mf(new Uint8Array(b), { budget: newBudget(), inflateRaw })).objects.values()][0];
  const a = await get(zip('')), b = await get(zip(' note="1"'));
  assert.deepEqual(a.verts, b.verts); assert.deepEqual(a.tris, b.tris);
  assert.deepEqual([...a.verts], [...Float32Array.from(nums.map(Number))]);
  for (const bad of ['<triangle v1="0" v2="01" v3="2"/>', '<triangle v1="0" v2="1.0" v3="2"/>', '<triangle v1="0" v2="1" v3="9"/>', '<triangle v1="0" v2="-1" v3="2"/>'])
    await assert.rejects(get(rawModel(`<vertices>${'<vertex x="0" y="0" z="0"/>'.repeat(3)}</vertices><triangles>${bad}</triangles>`)), { code: 'MF_INDEX' }, bad);
  await assert.rejects(get(rawModel('<vertices><vertex x="1000001" y="0" z="0"/></vertices><triangles></triangles>')), { code: 'NUM_RANGE' });
});
