// importer.mjs - everything the viewer's import worker does, as one pure function (node-testable; the worker only wraps it).
// importBytes(bytes, name, {inflateRaw, onProgress, limits}) -> a plain, structured-cloneable result whose typed arrays can be
// transferred. A package goes through validatePackage first and is refused whole when it is invalid; a bare 3MF / STL / plain zip
// is read with the same strict readers and limits. Nothing here touches the DOM or the network. Which file types there are: formats.mjs.
import { LIMITS, newBudget } from './limits.mjs';
import { PackError } from './errors.mjs';
import { crc32 } from './crc32.mjs';
import { openZip, readEntry } from './zip.mjs';
import { extOf, cleanText, foldName } from './names.mjs';
import { read3mf, compose } from './threemf.mjs';
import { readStl } from './stl.mjs';
import { readObj, readPly, readOff, readAmf, readGltf, ID, MM } from './meshfiles.mjs';
import { readCad, readFreecad } from './cad.mjs';
import { sniff, kindOfName, otherAdvice } from './formats.mjs';
import { readBambu, plateAssigner, plateOffset } from './bambu.mjs';
import { weld, creaseEdges, edgeFaults, volumeOf, bboxOf, CREASE_MAX_TRIANGLES, FAULTS_MAX_TRIANGLES } from './mesh.mjs';
import { validatePackage, fingerprint } from './validate.mjs';

/** a zip starts with a local header or, when empty, an end record; a zip with bytes in front (refused later) still ends with one */
function isZip(b) {
  if (b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && (b[2] === 3 || b[2] === 5) && (b[3] === 4 || b[3] === 6)) return true;
  if (b.length >= 5 && String.fromCharCode(b[0], b[1], b[2], b[3], b[4]).toLowerCase() === 'solid') return false;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 22 - 0xffff); i--) if (b[i] === 0x50 && b[i + 1] === 0x4b && b[i + 2] === 5 && b[i + 3] === 6) return true;
  return false;
}

/** a 3MF object -> transferable mesh record */
function meshOf(id, name, verts, tris, ctx) {
  const t = tris.length / 3;
  const ce = ctx.edgesLeft >= t ? creaseEdges(verts, tris) : { edges: null, open: null, over: null };
  if (ce.edges) ctx.edgesLeft -= t; else ctx.notes.add('Outlines are left off the largest meshes (over 300,000 triangles): everything else works.');
  if (!ce.edges) {
    if ((ctx.faultsLeft ??= FAULTS_MAX_TRIANGLES) >= t) { ctx.faultsLeft -= t; Object.assign(ce, edgeFaults(tris)); }
    else ctx.notes.add('The largest meshes (over 1 million triangles) were not checked for holes.');
  }
  return { id, name: cleanText(name, 200), positions: verts, index: tris, edges: ce.edges, open: ce.open, over: ce.over, triangles: t, bbox: bboxOf(verts), volume: volumeOf(verts, tris) };
}

/** STL as the other readers give it (meshfiles.mjs) */
function stlOf(bytes, name, ctx) {
  const s = readStl(bytes, ctx.budget.limits, { triangles: ctx.budget.triangles });
  if (s.trailing) ctx.warnings.push({ code: 'STL_TRAILING', where: name, message: `${name} has ${s.trailing} extra bytes after its last triangle: they were ignored` });
  return { unit: 'mm', sure: false, parts: [{ key: '0', name, verts: s.positions, tris: null }], items: [{ part: '0', name, matrix: ID.slice() }] };
}

/** one point for each place (writers repeat points at every edge), so that open edges, outlines and volume mean something */
function joined(p) {
  const w = weld(p.verts);
  if (!p.tris) return w;
  const t = new Uint32Array(p.tris.length);
  let n = 0;
  for (let i = 0; i < p.tris.length; i += 3) {
    const a = w.index[p.tris[i]], b = w.index[p.tris[i + 1]], c = w.index[p.tris[i + 2]];
    if (a !== b && b !== c && a !== c) { t[n++] = a; t[n++] = b; t[n++] = c; }
  }
  return { positions: w.positions, index: t.slice(0, n) };
}

const UNIT = { mm: 'millimetres', cm: 'centimetres', in: 'inches', ft: 'feet', m: 'metres', um: 'micrometres' };
const WITHOUT = { stl: 'An STL', obj: 'An OBJ', ply: 'A PLY', off: 'An OFF', brep: 'A BREP file' };

/** a file of any kind but 3MF and package -> {meshes, items} on one plate */
async function fromOther(kind, bytes, name, ctx, prefix = '', zip = null, near) {
  const r = kind === 'fcstd' ? await readFreecad(zip, name, ctx) : kind === 'stl' ? stlOf(bytes, name, ctx) : kind === 'obj' ? readObj(bytes, name, ctx) : kind === 'ply' ? readPly(bytes, name, ctx)
    : kind === 'off' ? readOff(bytes, name, ctx) : kind === 'amf' ? readAmf(bytes, name, ctx) : kind === 'gltf' ? await readGltf(bytes, name, ctx, near) : await readCad(kind, bytes, name, ctx);
  const k = MM[r.unit], meshes = new Map();
  if (WITHOUT[kind]) ctx.notes.add(`${WITHOUT[kind]} stores no unit: its numbers are read as millimetres.`);
  else if (kind === 'gltf') ctx.notes.add('A glTF file counts in metres by its rules, but many programs do not keep to them: check the size.');
  else if (r.sure && r.unit !== 'mm') ctx.warnings.push({ code: 'UNITS', where: name, message: `${name} is drawn in ${UNIT[r.unit]}: sizes are converted to millimetres` });
  let n = 0;
  for (const p of r.parts) {
    ctx.progress('meshes', n++, r.parts.length);
    const w = joined(p);
    if (!w.index.length) continue;
    ctx.budget.triangles += w.index.length / 3; ctx.budget.vertices += w.positions.length / 3;
    meshes.set(p.key, meshOf(prefix + p.key, p.name, w.positions, w.index, ctx));
  }
  if (!meshes.size) throw new PackError('MESH_EMPTY', `${name} holds no surfaces`);
  // colours say something only when the parts differ
  const colors = new Set(r.items.map((i) => i.color).filter(Boolean)), items = [];
  for (const it of r.items) {
    const m = meshes.get(it.part);
    if (!m) continue;
    const matrix = it.matrix.map((v) => v * k), nm = cleanText(it.name, 200);
    items.push({ mesh: m.id, name: nm, object: prefix + it.part, plate: 1, matrix, text: false, bbox: bboxOf(m.positions, matrix), ...(r.sure ? {} : { unit: r.unit }), ...(colors.size > 1 && it.color ? { color: it.color } : {}) });
  }
  return { meshes: [...meshes.values()], items };
}

/** .stpz and other gzip files: the one file inside */
async function gunzip(b, ctx) {
  let at = 10;
  const flags = b[3], dv = new DataView(b.buffer, b.byteOffset, b.byteLength), bad = () => { throw new PackError('ZIP_DEFLATE', 'the compressed file is damaged'); };
  if (b.length < 20 || b[2] !== 8) bad();
  if (flags & 4) at += 2 + dv.getUint16(at, true);
  for (const f of [8, 16]) if (flags & f) { while (at < b.length && b[at]) at++; at++; }
  if (flags & 2) at += 2;
  if (at > b.length - 8) bad();
  const { limits } = ctx.budget, size = dv.getUint32(b.length - 4, true), data = b.subarray(at, b.length - 8);
  if (size > limits.entryBytes) throw new PackError('ZIP_TOO_BIG', 'the file inside is too big');
  if (size > limits.expansionFloor && size > limits.expansionRatio * data.length) throw new PackError('ZIP_TOO_BIG', 'expansion ratio over the limit');
  let r;
  try { r = await ctx.inflateRaw(data, limits.entryBytes, size); } catch (e) { if (e instanceof PackError) throw e; bad(); }
  if (r.out.length !== size || crc32(r.out) !== dv.getUint32(b.length - 8, true)) bad();
  ctx.budget.bytes += size;
  return r.out;
}

async function from3mf(bytes, name, ctx, prefix = '') {
  const t3 = await read3mf(bytes, { budget: ctx.budget, inflateRaw: ctx.inflateRaw, depth: ctx.depth, name, zip64: true, progress: ctx.progress });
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
 * @param opts   {inflateRaw (required for zips), cad() -> the CAD engine (cad.mjs), onProgress({stage, done, total}), limits}
 */
export async function importBytes(bytes, name, opts) {
  const limits = opts.limits || LIMITS;
  const ctx = { budget: newBudget(limits), inflateRaw: opts.inflateRaw, cad: opts.cad, depth: 1, warnings: [], notes: new Set(), edgesLeft: CREASE_MAX_TRIANGLES * 4,
    progress: (stage, done, total) => opts.onProgress?.({ stage, done, total }) };
  const res = { ok: false, kind: null, name: cleanText(name, 200), size: bytes.length, errors: [], warnings: ctx.warnings, notes: [], ignored: [],
    meshes: [], items: [], plates: [], printer: null, package: null, stats: null };
  const done = () => { res.notes = [...ctx.notes]; return res; };
  try {
    if (bytes.length > limits.compressedInput) throw new PackError('ZIP_TOO_BIG', `the file is over ${limits.compressedInput / 1048576} MB`);
    ctx.progress('reading', 0, 1);
    const advice = otherAdvice(res.name);      // some of these are zips too: say what they are before looking inside
    if (advice) throw new PackError('FORMAT_OTHER', advice);
    if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = await gunzip(bytes, ctx);
    if (isZip(bytes)) {
      const zip = openZip(bytes, { limits: { ...limits, entries: limits.looseEntries }, zip64: true });      // a package is opened again by validatePackage, which refuses ZIP64
      if (zip.get('buildpack.json')) {
        res.kind = 'package';
        const v = await validatePackage(bytes, { inflateRaw: opts.inflateRaw, limits, progress: ctx.progress });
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
      } else if (zip.get('Document.xml') && (extOf(res.name) === 'fcstd' || zip.get('GuiDocument.xml'))) {
        res.kind = 'fcstd';
        Object.assign(res, await fromOther('fcstd', bytes, res.name, ctx, '', zip));
        res.plates = [{ index: 1, title: res.name }];
      } else {
        // a plain zip: open the model files inside (one level), ignore everything else
        res.kind = 'zip';
        ctx.depth = 2;
        const seen = new Set();
        const used = new Set();
        for (const e of zip.entries) {
          if (e.dir) continue;
          const x = kindOfName(e.name);
          if (!x || extOf(e.name) === 'stpz' || seen.has(foldName(e.name)) || /(^|\/)(__MACOSX\/|\._)/.test(e.name)) { res.ignored.push(e.name); continue; }
          seen.add(foldName(e.name));
          const b = await readEntry(zip, e, { budget: ctx.budget, inflateRaw: opts.inflateRaw });
          if (x === '3mf') {
            const r = await from3mf(b, e.name, ctx, e.name + ':');
            res.meshes.push(...r.meshes); res.items.push(...r.items); res.ignored.push(...r.ignored.map((n) => `${e.name}:${n}`));
            res.printer ||= r.printer;
          } else {
            const near = async (f) => {
              const n = [...e.name.split('/').slice(0, -1), ...f.split('/').filter((p) => p !== '.')].join('/'), q = zip.get(n);
              if (!q || n.includes('..')) return null;
              used.add(q.name);
              return readEntry(zip, q, ctx);
            };
            const r = await fromOther(x, b, e.name, ctx, e.name + ':', x === 'fcstd' ? openZip(b, { limits: { ...limits, entries: limits.looseEntries }, zip64: true }) : null, near);
            res.meshes.push(...r.meshes); res.items.push(...r.items);
          }
        }
        res.ignored = res.ignored.filter((n) => !used.has(n));
        res.plates = [{ index: 1, title: res.name }];
        if (!res.meshes.length) throw new PackError('ZIP_NO_MODEL', 'the zip holds no file that can be opened here');
      }
    } else {
      const kind = sniff(bytes, res.name);
      if (!kind) throw new PackError('FORMAT_UNKNOWN', `this does not look like a 3D file that can be opened here${extOf(res.name) ? ` (.${extOf(res.name).slice(0, 12)})` : ''}`);
      res.kind = kind;
      Object.assign(res, await fromOther(kind, bytes, res.name, ctx));
      res.plates = [{ index: 1, title: res.name }];
      res.stats = { triangles: ctx.budget.triangles };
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
