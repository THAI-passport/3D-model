// core/imported.js - turn what the import worker returns (buildpack/importer.mjs) into the viewer's own data shapes, so a file the
// person opened plays through the same views as the built-in projects (brief B2: "a seam, not a fork"). Pure: no DOM, node-testable.
//   toViewerData(result, {printer}) -> {index, man (null without steps), plates, meshes: [viewer mesh records], card}
// A package with assembly.json becomes a manifest (schema 2) with resolved poses; a file without steps becomes a MODEL: one step per
// plate that brings its objects in. Every string stays plain data; the UI shows it with text nodes only.
import { cleanText } from '../../../buildpack/names.mjs';
import { css } from './theme.js';

/** every string of a package as display-safe text (control / bidi characters out, capped); numbers and arrays as they are */
function cleanDeep(v, key = '') {
  if (typeof v === 'string') return key === 'full' ? v : cleanText(v, 4000);
  if (Array.isArray(v)) return v.map((x) => cleanDeep(x));
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = cleanDeep(v[k], k); return o; }
  return v;
}

// part colours come from the --3d-pal-1..8 tokens in css/viewer.css (core/theme.js); the fallbacks are only for node tests
const PAL = [() => css('pal-1', 0xd8d4c8), () => css('pal-2', 0x8fb4d6), () => css('pal-3', 0xe0c040), () => css('pal-4', 0xc9a27a),
  () => css('pal-5', 0x9fd0b0), () => css('pal-6', 0xd69fb4), () => css('pal-7', 0xb4a7e0), () => css('pal-8', 0xe6a96b)];
const pal = (k) => PAL[k % PAL.length]();
/** a package's own part colour is used only when it is a plain #rrggbb */
const okColor = (c) => (typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c) ? c : null);
const PROV = { designed: 'CAD', measured: 'CAD', derived: 'DERIVED', illustrative: 'DERIVED', hardware: 'HARDWARE' };
const ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;

function bake(m, matrix, id) {
  const p = m.positions, out = new Float32Array(p.length);
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    out[i] = x * matrix[0] + y * matrix[3] + z * matrix[6] + matrix[9];
    out[i + 1] = x * matrix[1] + y * matrix[4] + z * matrix[7] + matrix[10];
    out[i + 2] = x * matrix[2] + y * matrix[5] + z * matrix[8] + matrix[11];
  }
  return record(id, out, m.index, m.edges);
}
function record(id, positions, indices, edges) {
  const bb = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) for (let k = 0; k < 3; k++) { const v = positions[i + k]; if (v < bb[k]) bb[k] = v; if (v > bb[k + 3]) bb[k + 3] = v; }
  const e = edges || new Uint32Array(0);
  return { id, positions, indices, edges: e, bbox: bb, nv: positions.length / 3, nf: indices.length / 3, ne: e.length / 2 };
}
export function volumeOf(positions, idx) {
  let v = 0;
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3, p = positions;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return Math.abs(v / 6);
}
const center = (b) => [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2];
const slug = (s, i) => { const x = String(s || '').replace(/\s+\d+$/, '').toLowerCase().replace(/[^a-z0-9_.-]+/g, '_').replace(/^[^a-z0-9]+/, '').slice(0, 60); return ID.test(x) ? x : `part_${i}`; };
const qMul3 = (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)]; };
/** a rest pose (position + quaternion) as a 3MF-style row matrix */
function restMatrix(r) {
  const ex = qMul3(r.quaternion, [1, 0, 0]), ey = qMul3(r.quaternion, [0, 1, 0]), ez = qMul3(r.quaternion, [0, 0, 1]);
  return [...ex, ...ey, ...ez, ...r.position];
}

/** plates in the shape of the viewer's plates.json (one package: the opened file) */
function platesDoc(res, title, bed) {
  const meshes = new Map(res.meshes.map((m) => [m.id, m]));
  const plates = res.plates.map((p) => {
    const items = res.items.filter((it) => it.plate === p.index).map((it) => {
      const m = meshes.get(it.mesh);
      return { part: it.part || slug(it.name, 0), name: it.name, mesh: it.mesh, m: it.matrix, at: [0, 0], bbox: it.bbox.map((x) => Math.round(x * 100) / 100), vol: Math.round(volumeOf(m.positions, m.index) * 10) / 10 };
    });
    let margin = null, height = 0;
    for (const it of items) {
      if (bed) { const mg = Math.min(it.bbox[0], it.bbox[1], bed[0] - it.bbox[3], bed[1] - it.bbox[4]); margin = margin == null ? mg : Math.min(margin, mg); }
      height = Math.max(height, it.bbox[5]);
    }
    return { n: p.index, name: p.title, hours: p.hours ?? null, margin: margin == null ? null : Math.round(margin * 10) / 10, height: Math.round(height * 10) / 10, items };
  });
  return { bed: bed || [0, 0], packages: [{ id: 'file', title, file: title, plates, hours: null }], default: 'file' };
}

/** findings the viewer itself can see in the geometry: outside the bed, below it, open edges (overlaps are NOT checked: boxes of
 *  nested curved parts overlap all the time, and a mesh-against-mesh test is not done here) */
function findings(res, bed) {
  const out = [];
  if (bed) for (const it of res.items) {
    const b = it.bbox;
    if (b[0] < -0.01 || b[1] < -0.01 || b[3] > bed[0] + 0.01 || b[4] > bed[1] + 0.01) out.push(`${it.name} (plate ${it.plate}) is outside the ${bed[0]} x ${bed[1]} mm bed.`);
    if (b[2] < -0.01) out.push(`${it.name} (plate ${it.plate}) goes below the bed.`);
  }
  for (const m of res.meshes) if (m.open) out.push(`${m.name || m.id}: ${m.open} open edge${m.open > 1 ? 's' : ''}: the mesh is not closed (may slice badly).`);
  return out;
}

function modelManifest(res, title, bed, meshes, parts) {
  const instances = [], steps = [], src = new Map(res.meshes.map((m) => [m.id, m]));
  const pitch = bed ? bed[0] * 1.15 : 0;
  const nameToPart = new Map();
  res.items.forEach((it, k) => {
    let pid = it.part && ID.test(it.part) ? it.part : slug(it.name, nameToPart.size);
    if (!parts[pid]) parts[pid] = { title: it.part ? it.part.replace(/_/g, ' ') : String(it.name).replace(/\s+\d+$/, ''), kind: 'printed', color: pal(Object.keys(parts).length) };
    nameToPart.set(it.name, pid);
    const mat = it.matrix.slice(); mat[9] += (it.plate - 1) * pitch;
    const rec = bake(src.get(it.mesh), mat, `${it.mesh}@${k}`);
    meshes.push(rec);
    instances.push({ id: `i${k}`, part: pid, label: it.name, group: null, pose: 'CAD', mesh: rec.id, vol: volumeOf(rec.positions, rec.indices), bbox: rec.bbox, center: center(rec.bbox), tris: rec.nf, plate: it.plate });
  });
  for (const p of res.plates) {
    const ids = instances.filter((i) => i.plate === p.index).map((i) => i.id);
    if (ids.length) steps.push({ id: `plate${p.index}`, stage: 'model', title: res.plates.length > 1 ? `Plate ${p.index}: ${String(p.title).replace(new RegExp(`^${p.index}\\s+`), '')}` : title, dur: 2, text: `${ids.length} object${ids.length > 1 ? 's' : ''} as they sit on the plate.`,
      moves: [{ to: ids, from: { dp: [0, 0, 30] }, t: [0, 1], stagger: Math.min(0.05, 0.7 / Math.max(1, ids.length - 1)) }] });
  }
  return { schema: 2, model: true, project: 'imported', mode: 'A', label: title, short: title, params: {}, parts, stages: { model: 'Model' }, groups: {}, poses: {}, controls: [], options: [],
    cameras: { iso: { az: 38, el: 34 } }, instances, steps, checks: [], notes: [], bed: bed || null };
}

function assemblyManifest(pk, res, meshes, parts) {
  const a = pk.assembly, partMesh = new Map(res.meshes.map((m) => [m.id, m]));
  const controls = (a.controls || []).map((c) => ({ id: c.id, label: c.label, var: c.id, unit: c.unit || '', min: c.min, max: c.max, default: c.default, step: c.step || 1, show_in: c.steps, hint: c.help }));
  const poses = {};
  for (const p of a.poses || []) {
    if (p.control) { const c = controls.find((x) => x.id === p.control); poses[p.id] = { title: p.title || p.id, vars: { [p.control]: c ? c.default : p.samples[0][0] }, samples: p.samples }; }
    else poses[p.id] = { title: p.title || p.id, fixed: { p: p.position, q: p.quaternion } };
  }
  const groups = {};
  for (const g of a.groups || []) groups[g.id] = { title: g.title, pose: g.rest || 'world' };
  const instances = a.instances.map((i) => {
    let rec = null;
    const src = i.mesh ? partMesh.get('parts:' + i.mesh) : null;
    if (src) {
      rec = i.rest ? bake(src, restMatrix(i.rest), `parts:${i.mesh}@${i.id}`) : record('parts:' + i.mesh, src.positions, src.index, src.edges);
      if (!meshes.some((m) => m.id === rec.id)) meshes.push(rec);
    }
    return { id: i.id, part: i.part, label: i.label || null, group: i.group || null, pose: PROV[i.provenance] || 'CAD', mesh: rec ? rec.id : null,
      vol: i.volume ?? (rec ? volumeOf(rec.positions, rec.indices) : 0), bbox: i.bbox || rec?.bbox || [0, 0, 0, 0, 0, 0], center: center(i.bbox || rec?.bbox || [0, 0, 0, 0, 0, 0]), tris: rec ? rec.nf : 0 };
  }).filter((i) => i.mesh);
  const keep = new Set(instances.map((i) => i.id));
  const step = (s) => {
    const moves = (s.motions || []).filter((m) => m.target.startsWith('@') || keep.has(m.target)).map((m) => {
      const mv = { to: [m.target], t: m.window, hideAfter: !!m.hide_after };
      if (m.target.startsWith('@')) mv.keys = m.keys.map((k) => ({ t: k.u, pose: k.pose, ...(k.value != null ? { vars: { [((a.poses || []).find((p) => p.id === k.pose) || {}).control]: k.value } } : {}), ...(k.offset ? { dp: k.offset } : {}) }));
      else mv.keys = m.keys.map((k) => ({ t: k.u, dp: k.offset, ...(m.axis && k.degrees ? { rot: { axis: m.axis, deg: k.degrees, pivot: m.pivot || [0, 0, 0] } } : {}) }));
      return mv;
    });
    const ev = s.evidence || {};
    return { id: s.id, stage: s.stage, title: s.title, text: s.text || '', dur: s.duration, optional: !!s.optional, option: s.when ? (s.when.is ? '' : '!') + s.when.option : undefined,
      camera: s.camera, warn: s.warning, verified: ev.verified, notVerified: ev.not_verified, derived: ev.derived, src: s.source, moves,
      ops: (s.operations || []).filter((o) => o.type === 'drill' || o.type === 'callout').map((o) => ({ type: o.type, t: o.window || [0, 1], group: o.group, label: o.label, at: o.at, axis: o.axis, dia: o.diameter, depth: o.depth, surface: o.surface, approach: o.approach, text: o.type === 'callout' ? o.text || o.label || '' : undefined })),
      unknownOps: (s.operations || []).filter((o) => o.type !== 'drill' && o.type !== 'callout').map((o) => `${o.type}: ${o.label || o.text || ''}`), undo: s.undo };
  };
  const stages = (list) => Object.fromEntries((list || []).map((s) => [s.id, s.phase === 'post_print' ? { title: s.title, kind: 'post_print' } : s.title]));
  const man = { schema: 2, project: 'imported', mode: 'A', label: pk.manifest.title, short: pk.manifest.title, params: {}, parts, stages: stages(a.stages), groups, poses, controls,
    options: (a.options || []).map((o) => ({ id: o.id, label: o.label, default: o.default, help: o.help, hardware: o.hardware })), cameras: a.cameras || { iso: { az: 38, el: 34 } },
    instances, steps: a.steps.map(step), checks: [], notes: pk.manifest.notes || [], bed: pk.manifest.printer?.bed || null };
  if (a.disassembly) man.disassembly = { title: a.disassembly.title || 'Taking it apart', stages: stages(a.disassembly.stages), steps: a.disassembly.steps.map(step) };
  return man;
}

/**
 * @param res  importBytes() result (ok)
 * @param opts {printer: {name, bed, origin, source}} the printer the person picked, when the file names none
 */
export function toViewerData(res, opts = {}) {
  const pk = res.package ? cleanDeep(res.package) : null;
  const printer = res.printer || opts.printer || null;
  const bed = printer?.bed ? printer.bed.slice(0, 2) : null;
  const title = pk ? pk.manifest.title : res.name;
  const meshes = res.meshes.map((m) => record(m.id, m.positions, m.index, m.edges));
  const parts = {};
  (pk?.model?.parts || []).forEach((p, k) => { parts[p.id] = { title: p.title, kind: p.kind, color: okColor(p.color) || pal(k), role: p.description || (p.hardware ? p.hardware.spec : undefined) }; });
  const extra = [];
  // a model-only package has parts but no plates: show its parts as they are, side by side as stored
  const shown = res.items.length || !pk ? res : { ...res, plates: [{ index: 1, title }], items: res.meshes.filter((m) => m.id.startsWith('parts:')).map((m, k) => ({
    mesh: m.id, name: m.name, part: (pk.model?.meshes.objects.find((o) => 'parts:' + o.object === m.id) || {}).part || null, object: String(k), plate: 1, matrix: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], bbox: m.bbox })) };
  const man = pk?.assembly ? assemblyManifest(pk, res, extra, parts) : shown.items.length ? modelManifest(shown, title, null, extra, parts) : null;
  const plates = res.items.length ? platesDoc(res, title, bed) : { bed: bed || [0, 0], packages: [], default: null };
  const index = { format: 2, project: 'imported', title, imported: true, modes: { A: { label: title, short: title, dir: 'mem', manifest: man ? 'manifest' : null, plates: 'plates' } },
    bed: bed || [0, 0], min_margin: printer?.margin_mm ?? 0, printer: printer?.name || null, notes: pk?.manifest.notes || [], build: null };
  const card = {
    kind: res.kind, name: res.name, size: res.size, title,
    read: [res.kind === 'package' ? `Build package, format ${pk.manifest.version}: ${pk.manifest.capabilities.join(', ')}` : res.kind === '3mf' ? '3MF model' : res.kind === 'stl' ? 'STL mesh' : 'Zip with model files',
      `${res.meshes.length} mesh${res.meshes.length === 1 ? '' : 'es'}, ${res.items.length} placed object${res.items.length === 1 ? '' : 's'} on ${res.plates.length} plate${res.plates.length === 1 ? '' : 's'}`],
    assumed: [], ignored: res.ignored || [], warnings: [...(res.warnings || []).map((w) => w.message), ...findings(res, bed)], notes: res.notes || [],
    printer, package: pk ? { title: pk.manifest.title, version: pk.manifest.version, generator: pk.manifest.generator, created: pk.manifest.created, licence: pk.manifest.licence,
      capabilities: pk.manifest.capabilities, claims: pk.manifest.claims, fingerprint: pk.fingerprint, notes: pk.manifest.notes || [] } : null,
  };
  if (!printer) card.assumed.push('No printer named in the file: pick one to check the bed fit.');
  else if (printer.source === 'chosen' && !res.printer) card.assumed.push(`Printer chosen by you: ${printer.name}.`);
  if (!pk?.assembly) card.assumed.push(man ? 'No assembly steps in this file: the Model view shows each plate as it is laid out.' : 'Nothing to place.');
  if (pk) for (const s of [...(pk.assembly?.steps || []), ...(pk.assembly?.disassembly?.steps || [])]) for (const o of s.operations || []) if (o.type !== 'drill' && o.type !== 'callout') card.warnings.push(`Step "${s.title}": unknown operation "${o.type}" is shown as text only.`);
  return { index, man, plates, meshes: [...meshes, ...extra], card };
}
