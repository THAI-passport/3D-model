// importer.mjs - everything the viewer's import worker does, as one pure function (node-testable; the worker only wraps it).
// importBytes(bytes, name, {inflateRaw, onProgress, limits}) -> a plain, structured-cloneable result whose typed arrays can be
// transferred. A package goes through validatePackage first and is refused whole when it is invalid; a bare 3MF / STL / plain zip
// is read with the same strict readers and limits. Nothing here touches the DOM or the network.
import { LIMITS, newBudget } from './limits.mjs';
import { PackError } from './errors.mjs';
import { openZip, readEntry } from './zip.mjs';
import { extOf, cleanText, foldName } from './names.mjs';
import { read3mf, compose } from './threemf.mjs';
import { readStl } from './stl.mjs';
import { readBambu, plateAssigner, plateOffset } from './bambu.mjs';
import { weld, creaseEdges, CREASE_MAX_TRIANGLES } from './mesh.mjs';
import { validatePackage, fingerprint } from './validate.mjs';

/** a zip starts with a local header or, when empty, an end record; a zip with bytes in front (refused later) still ends with one */
function isZip(b) {
  if (b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && (b[2] === 3 || b[2] === 5) && (b[3] === 4 || b[3] === 6)) return true;
  if (b.length >= 5 && String.fromCharCode(b[0], b[1], b[2], b[3], b[4]).toLowerCase() === 'solid') return false;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 22 - 0xffff); i--) if (b[i] === 0x50 && b[i + 1] === 0x4b && b[i + 2] === 5 && b[i + 3] === 6) return true;
  return false;
}

function bboxOf(pos, m) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i], y = pos[i + 1], z = pos[i + 2];
    const v = m ? [x * m[0] + y * m[3] + z * m[6] + m[9], x * m[1] + y * m[4] + z * m[7] + m[10], x * m[2] + y * m[5] + z * m[8] + m[11]] : [x, y, z];
    for (let k = 0; k < 3; k++) { if (v[k] < lo[k]) lo[k] = v[k]; if (v[k] > hi[k]) hi[k] = v[k]; }
  }
  return [...lo, ...hi];
}

/** a 3MF object -> transferable mesh record */
function meshOf(id, name, verts, tris, ctx) {
  const t = tris.length / 3;
  const ce = ctx.edgesLeft >= t ? creaseEdges(verts, tris) : { edges: null, open: null };
  if (ce.edges) ctx.edgesLeft -= t; else ctx.notes.add('Outlines are left off the largest meshes (over 300,000 triangles): everything else works.');
  return { id, name: cleanText(name, 200), positions: verts, index: tris, edges: ce.edges, open: ce.open, triangles: t, bbox: bboxOf(verts) };
}

function stlOf(bytes, name, ctx) {
  const s = readStl(bytes, ctx.budget.limits, ctx.budget);
  if (s.trailing) ctx.warnings.push({ code: 'STL_TRAILING', where: name, message: `${name} has ${s.trailing} extra bytes after its last triangle: they were ignored` });
  ctx.notes.add('An STL stores no unit: its numbers are read as millimetres.');
  return s;
}

async function from3mf(bytes, name, ctx, prefix = '') {
  const t3 = await read3mf(bytes, { budget: ctx.budget, inflateRaw: ctx.inflateRaw, depth: ctx.depth, name, zip64: true });
  if (t3.units.size) ctx.warnings.push({ code: 'UNITS', where: name, message: `${name} is drawn in ${[...t3.units].join(' and ')} units: sizes are converted to millimetres` });
  ctx.progress('meshes', 0, t3.objects.size);
  let bam = null;
  try { bam = await readBambu(t3, ctx); } catch (e) { if (!(e instanceof PackError)) throw e; ctx.warnings.push({ code: 'BAMBU_UNREAD', where: name, message: `slicer plate data could not be read (${e.code}): shown as one plate` }); }
  const meshes = new Map();
  let k = 0;
  for (const o of t3.objects.values()) {
    if (o.verts && o.tris.length) meshes.set(o.key, meshOf(prefix + o.key, o.name, o.verts, o.tris, ctx));
    if (++k % 16 === 0) ctx.progress('meshes', k, t3.objects.size);
  }
  // placements: each build item, expanded through its components, with the Bambu plate it sits on (or plate 1)
  const nPlates = bam?.plates.length || 1, plateOf = bam?.plates.length ? plateAssigner(bam.plates) : () => 0;
  const bed = ctx.printer?.bed || bam?.printer?.bed || null;
  const items = [];
  for (const it of t3.items) {
    const at = plateOf(it.objectid), pi = Math.max(0, at);
    if (at < 0) ctx.warnings.push({ code: 'OFF_PLATE', where: name, message: `object ${it.objectid} is on no plate in the slicer data` });
    const off = bam?.plates.length && bed ? plateOffset(pi, nPlates, bed) : [0, 0];
    const label = bam?.names.get(it.objectid) || t3.objects.get(it.key)?.name || `object ${it.objectid}`;
    const text = bam?.text.has(it.objectid) || false;
    if (text) ctx.warnings.push({ code: 'TEXT_OBJECT', where: name, message: `"${cleanText(label, 80)}" is a slicer text object, not a part from the design: check that you meant to print it` });
    const walk = (key, m) => {
      const o = t3.objects.get(key);
      if (o.comps.length) { for (const c of o.comps) walk(c.key, compose(c.m, m)); return; }
      if (!meshes.has(key)) return;
      const local = m.slice(); local[9] -= off[0]; local[10] -= off[1];
      items.push({ mesh: prefix + key, name: cleanText(label, 200), object: it.objectid, plate: pi + 1, matrix: local, text, bbox: bboxOf(meshes.get(key).positions, local) });
    };
    walk(it.key, it.m);
  }
  const plates = (bam?.plates.length ? bam.plates : [{ index: 1, title: name }]).map((p, i) => ({ index: i + 1, title: cleanText(p.title || `Plate ${i + 1}`, 200) }));
  if (!bam) ctx.notes.add('No slicer plate data in this file: every object is shown on one plate.');
  return { meshes: [...meshes.values()], items, plates, printer: bam?.printer || null, ignored: t3.ignored, stats: t3.stats };
}

/**
 * @param bytes  Uint8Array of the file the person opened
 * @param name   its file name (display only; the extension is a hint, the bytes decide)
 * @param opts   {inflateRaw (required for zips), onProgress({stage, done, total}), limits}
 */
export async function importBytes(bytes, name, opts) {
  const limits = opts.limits || LIMITS;
  const ctx = { budget: newBudget(limits), inflateRaw: opts.inflateRaw, depth: 1, warnings: [], notes: new Set(), edgesLeft: CREASE_MAX_TRIANGLES * 4,
    progress: (stage, done, total) => opts.onProgress?.({ stage, done, total }) };
  const res = { ok: false, kind: null, name: cleanText(name, 200), size: bytes.length, errors: [], warnings: ctx.warnings, notes: [], ignored: [],
    meshes: [], items: [], plates: [], printer: null, package: null, stats: null };
  const done = () => { res.notes = [...ctx.notes]; return res; };
  try {
    if (bytes.length > limits.compressedInput) throw new PackError('ZIP_TOO_BIG', `the file is over ${limits.compressedInput / 1048576} MB`);
    ctx.progress('reading', 0, 1);
    if (isZip(bytes)) {
      const zip = openZip(bytes, { limits, zip64: true });      // a package is opened again by validatePackage, which refuses ZIP64
      if (zip.get('buildpack.json')) {
        res.kind = 'package';
        const v = await validatePackage(bytes, { inflateRaw: opts.inflateRaw, limits });
        res.ignored = v.ignored;
        if (!v.ok) { res.errors = v.errors; return done(); }
        for (const w of v.warnings) ctx.warnings.push(w);
        const mb = await readEntry(zip, zip.get('buildpack.json'), { budget: ctx.budget, inflateRaw: opts.inflateRaw });
        res.package = { manifest: v.manifest, model: v.model, plates: v.plates, assembly: v.assembly, fingerprint: await fingerprint(mb) };
        res.printer = v.manifest.printer || null;
        for (const [nm, o] of v.meshes || []) res.meshes.push(meshOf('parts:' + nm, nm, o.verts, o.tris, ctx));
        for (const [file, t3] of v.plateFiles) {
          for (const o of t3.objects.values()) if (o.verts && o.tris.length) res.meshes.push(meshOf(`${file}:${o.key}`, o.name, o.verts, o.tris, ctx));
        }
        // the package's own plates (plates.json: plate-local transforms of root objects), expanded through components to meshes
        if (v.plates) {
          const have = new Set(res.meshes.map((m) => m.id));
          for (const pl of v.plates.plates) {
            const t3 = v.plateFiles.get(pl.file);
            if (!t3) continue;
            for (const it of pl.items) {
              const walk = (key, m) => {
                const o = t3.objects.get(key);
                if (!o) return;
                if (o.comps.length) { for (const c of o.comps) walk(c.key, compose(c.m, m)); return; }
                const id = `${pl.file}:${key}`;
                if (!have.has(id)) return;
                const mesh = res.meshes.find((x) => x.id === id);
                res.items.push({ mesh: id, name: cleanText(it.name || it.part || `object ${it.object}`, 200), part: it.part || null, object: it.object, plate: pl.index, matrix: m, text: false, bbox: bboxOf(mesh.positions, m) });
              };
              walk(`${t3.root}#${it.object}`, it.transform);
            }
          }
          res.plates = v.plates.plates.map((p) => ({ index: p.index, title: cleanText(p.title || `Plate ${p.index}`, 200), hours: p.hours ?? null }));
        }
        res.stats = { triangles: ctx.budget.triangles, vertices: ctx.budget.vertices };
      } else if (zip.get('_rels/.rels')) {
        res.kind = '3mf';
        Object.assign(res, await from3mf(bytes, res.name, ctx));
      } else {
        // a plain zip: open the 3MF and STL files inside (one level), ignore everything else
        res.kind = 'zip';
        ctx.depth = 2;
        const seen = new Set();
        for (const e of zip.entries) {
          if (e.dir) continue;
          const x = extOf(e.name);
          if ((x !== '3mf' && x !== 'stl') || seen.has(foldName(e.name))) { res.ignored.push(e.name); continue; }
          seen.add(foldName(e.name));
          const b = await readEntry(zip, e, { budget: ctx.budget, inflateRaw: opts.inflateRaw });
          if (x === '3mf') {
            const r = await from3mf(b, e.name, ctx, e.name + ':');
            res.meshes.push(...r.meshes); res.items.push(...r.items); res.ignored.push(...r.ignored.map((n) => `${e.name}:${n}`));
            res.printer ||= r.printer;
          } else {
            const s = stlOf(b, e.name, ctx), wv = weld(s.positions);
            const m = meshOf(e.name, e.name, wv.positions, wv.index, ctx);
            res.meshes.push(m);
            res.items.push({ mesh: m.id, name: cleanText(e.name, 200), object: e.name, plate: 1, matrix: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], text: false, bbox: m.bbox });
          }
        }
        res.plates = [{ index: 1, title: res.name }];
        if (!res.meshes.length) throw new PackError('ZIP_NO_MODEL', 'the zip holds no .3mf, .stl or build package');
      }
    } else {
      res.kind = 'stl';
      const s = stlOf(bytes, res.name, ctx), wv = weld(s.positions);
      const m = meshOf('stl', res.name, wv.positions, wv.index, ctx);
      res.meshes = [m];
      res.items = [{ mesh: 'stl', name: res.name, object: 'stl', plate: 1, matrix: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], text: false, bbox: m.bbox }];
      res.plates = [{ index: 1, title: res.name }];
      res.stats = { triangles: s.triangles };
    }
    const rendered = res.items.reduce((s, it) => s + (res.meshes.find((m) => m.id === it.mesh)?.triangles || 0), 0);
    if (rendered > limits.renderedTriangles) throw new PackError('MF_RENDERED', `${rendered} rendered triangles, over the ${limits.renderedTriangles} limit`);
    res.ok = true;
  } catch (e) {
    if (!(e instanceof PackError)) { res.errors.push({ code: 'INTERNAL', where: '', message: 'the file could not be read (an unexpected error in the reader)' }); res.internal = String(e && e.stack || e).slice(0, 2000); }
    else res.errors.push({ code: e.code, where: cleanText(e.where || '', 300), message: cleanText(e.message, 500) });
    res.meshes = []; res.items = []; res.package = null;
  }
  return done();
}

/** the ArrayBuffers of a result, for postMessage(result, transfer) */
export function transferList(res) {
  const out = [];
  for (const m of res.meshes) for (const a of [m.positions, m.index, m.edges]) if (a && !out.includes(a.buffer)) out.push(a.buffer);
  return out;
}
