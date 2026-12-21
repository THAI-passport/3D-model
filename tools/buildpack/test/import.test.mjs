// node --test tools/buildpack/test/import.test.mjs - the import worker's logic (importer.mjs) on files that are not packages, on hostile
// packages, and on the owner-style Studio 3MFs. The same fixtures run in a real browser worker: tools/viewer/test/browser_import.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importBytes, transferList } from '../importer.mjs';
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
