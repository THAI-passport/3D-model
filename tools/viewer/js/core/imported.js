// core/imported.js - turn what the import worker returns (buildpack/importer.mjs) into the viewer's own data shapes, so a file the
// person opened plays through the same views as the built-in projects (brief B2: "a seam, not a fork"). Pure: no DOM, node-testable.
//   toViewerData(result, {printer, unit}) -> {index, man (null without steps), plates, meshes: [viewer mesh records], card}
// A package with assembly.json becomes a manifest (schema 2) with resolved poses; a file without steps becomes a MODEL: one step per
// plate that brings its objects in. Every string stays plain data; the UI shows it with text nodes only.
import { cleanText } from '../../../buildpack/names.mjs';
import { fitFile } from './fit.js';
import { volumeOf, bboxOf } from '../../../buildpack/mesh.mjs';
import { MM } from '../../../buildpack/meshfiles.mjs';
import { labelOf } from '../../../buildpack/formats.mjs';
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

/** a viewer mesh record. The arrays are the import worker's own: an instance carries its matrix (`m`) instead of a moved copy, so sixty
 *  copies of a part are one mesh in memory and on the graphics chip */
function record(m) {
  const e = m.edges || new Uint32Array(0);
  return { id: m.id, positions: m.positions, indices: m.index, edges: e, bbox: m.bbox, volume: m.volume ?? volumeOf(m.positions, m.index), nv: m.positions.length / 3, nf: m.index.length / 3, ne: e.length / 2, open: m.open, over: m.over };
}
/** how much a row matrix scales a volume */
const scaleOf = (m) => Math.abs(m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]));
const center = (b) => [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2];
const slug = (s, i) => { const x = String(s || '').replace(/\s+\d+$/, '').toLowerCase().replace(/[^a-z0-9_.-]+/g, '_').replace(/^[^a-z0-9]+/, '').slice(0, 60); return ID.test(x) ? x : `part_${i}`; };
const qMul3 = (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)]; };
/** a rest pose (position + quaternion) as a 3MF-style row matrix */
function restMatrix(r) {
  const ex = qMul3(r.quaternion, [1, 0, 0]), ey = qMul3(r.quaternion, [0, 1, 0]), ez = qMul3(r.quaternion, [0, 0, 1]);
  return [...ex, ...ey, ...ez, ...r.position];
}

/** one model with no place of its own on a bed: anything but a slicer's 3MF, a package or a zip of files */
const isLoose = (res) => !['3mf', 'package', 'zip'].includes(res.kind);
/** may the person turn it? Also a plain 3MF from a CAD program: one plate and no printer named, so no slicer has laid it out */
export const canTurn = (res) => isLoose(res) || (res.kind === '3mf' && !res.printer && res.plates.length === 1);
const around = (items) => items.reduce((b, i) => [Math.min(b[0], i.bbox[0]), Math.min(b[1], i.bbox[1]), Math.min(b[2], i.bbox[2]), Math.max(b[3], i.bbox[3]), Math.max(b[4], i.bbox[4]), Math.max(b[5], i.bbox[5])], [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]);
/** the same result with the objects whose file names no unit read in `unit` instead */
function inUnit(res, unit) {
  if (!MM[unit]) return res;
  return { ...res, items: res.items.map((it) => { if (!it.unit || it.unit === unit) return it; const k = MM[unit] / MM[it.unit]; return { ...it, unit, matrix: it.matrix.map((v) => v * k), bbox: it.bbox.map((v) => v * k) }; }) };
}

/** the model turned as the person asked (3MF row matrix, 9 numbers), standing where it stood, on z = 0. A slicer's layout stays */
function turned(res, r) {
  if (!r || !canTurn(res) || !res.items.length) return res;
  const pos = new Map(res.meshes.map((m) => [m.id, m.positions])), was = around(res.items), mul = (a, k) => [0, 1, 2].map((c) => a[k] * r[c] + a[k + 1] * r[3 + c] + a[k + 2] * r[6 + c]);
  const items = res.items.map((it) => { const matrix = [0, 3, 6, 9].flatMap((k) => mul(it.matrix, k)); return { ...it, matrix, bbox: bboxOf(pos.get(it.mesh), matrix) }; });
  const b = around(items), d = [(was[0] + was[3] - b[0] - b[3]) / 2, (was[1] + was[4] - b[1] - b[4]) / 2, -b[2]];
  for (const it of items) for (let k = 0; k < 3; k++) { it.matrix[9 + k] += d[k]; it.bbox[k] += d[k]; it.bbox[3 + k] += d[k]; }
  return { ...res, items };
}

/** plates in the shape of the viewer's plates.json (one package: the opened file) */
function platesDoc(res, title, bed, meshes, printer) {
  const plates = res.plates.map((p) => {
    const own = res.items.filter((it) => it.plate === p.index);
    // on a printer the person picked, a single model (which has no place of its own) goes to the middle, standing on the bed, and a bed with 0, 0 at its centre moves over
    let dx = 0, dy = 0, dz = 0;
    if (bed && !res.printer && isLoose(res)) { const b = around(own); dx = (bed[0] - b[0] - b[3]) / 2; dy = (bed[1] - b[1] - b[4]) / 2; dz = -b[2]; }
    else if (bed && !res.printer && printer.origin === 'centre') { dx = bed[0] / 2; dy = bed[1] / 2; }
    const items = own.map((o) => {
      const it = { ...o, matrix: o.matrix.slice(), bbox: [o.bbox[0] + dx, o.bbox[1] + dy, o.bbox[2] + dz, o.bbox[3] + dx, o.bbox[4] + dy, o.bbox[5] + dz] };
      it.matrix[9] += dx; it.matrix[10] += dy; it.matrix[11] += dz;
      const m = meshes.get(it.mesh);
      return { part: it.part || slug(it.name, 0), name: it.name, mesh: it.mesh, m: it.matrix, at: [0, 0], bbox: it.bbox.map((x) => Math.round(x * 100) / 100), vol: Math.round(m.volume * scaleOf(it.matrix) * 10) / 10 };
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
  for (const m of res.meshes) if (m.over) out.push(`${m.name || m.id}: ${m.over} edge${m.over > 1 ? 's' : ''} shared by more than two faces: shapes touch or overlap there (a slicer may call it non-manifold).`);
  return out;
}

function modelManifest(res, title, bed, meshes, parts) {
  const instances = [], steps = [];
  const pitch = bed ? bed[0] * 1.15 : 0;
  const nameToPart = new Map();
  res.items.forEach((it, k) => {
    let pid = it.part && ID.test(it.part) ? it.part : slug(it.name, nameToPart.size);
    if (!parts[pid]) parts[pid] = { title: it.part ? it.part.replace(/_/g, ' ') : String(it.name).replace(/\s+\d+$/, ''), kind: 'printed', color: okColor(it.color) || pal(Object.keys(parts).length) };
    nameToPart.set(it.name, pid);
    const dx = (it.plate - 1) * pitch, mat = it.matrix.slice(), rec = meshes.get(it.mesh); mat[9] += dx;
    const bbox = [it.bbox[0] + dx, it.bbox[1], it.bbox[2], it.bbox[3] + dx, it.bbox[4], it.bbox[5]];
    instances.push({ id: `i${k}`, part: pid, label: it.name, group: null, pose: 'CAD', mesh: rec.id, m: mat, vol: rec.volume * scaleOf(mat), bbox, center: center(bbox), tris: rec.nf, plate: it.plate });
  });
  for (const p of res.plates) {
    const ids = instances.filter((i) => i.plate === p.index).map((i) => i.id);
    if (ids.length) steps.push({ id: `plate${p.index}`, stage: 'model', title: res.plates.length > 1 ? `Plate ${p.index}: ${String(p.title).replace(new RegExp(`^${p.index}\\s+`), '')}` : title, dur: 2, text: ids.length > 1 ? `${ids.length} objects, placed as in the file.` : 'One object, placed as in the file.',
      moves: [{ to: ids, from: { dp: [0, 0, 0] }, t: [0, 1] }] });
  }
  return { schema: 2, model: true, project: 'imported', mode: 'A', label: title, short: title, params: {}, parts, stages: { model: 'Model' }, groups: {}, poses: {}, controls: [], options: [],
    cameras: { iso: { az: 38, el: 34 } }, instances, steps, checks: [], notes: [], bed: bed || null };
}

function assemblyManifest(pk, res, meshes, parts) {
  const a = pk.assembly;
  const controls = (a.controls || []).map((c) => ({
    id: c.id, label: c.label, short: c['x-short'] || undefined, var: c.id, unit: c.unit || '',
    min: c.min, max: c.max, default: c.default, step: c.step || 1, digits: c['x-digits'] || 0,
    show_in: c.steps, live_in: c['x-live_in'] || undefined, seek: c['x-seek'] || undefined, hint: c.help,
  }));
  const poses = {};
  for (const p of a.poses || []) {
    if (p.control) { const c = controls.find((x) => x.id === p.control); poses[p.id] = { title: p.title || p.id, vars: { [p.control]: c ? c.default : p.samples[0][0] }, samples: p.samples }; }
    else poses[p.id] = { title: p.title || p.id, fixed: { p: p.position, q: p.quaternion } };
  }
  const groups = {};
  for (const g of a.groups || []) groups[g.id] = { title: g.title, pose: g.rest || 'world' };
  const instances = a.instances.map((i) => {
    const rec = (i.mesh && meshes.get('parts:' + i.mesh)) || null, m = rec && i.rest ? restMatrix(i.rest) : null;
    const bbox = i.bbox || (rec ? (m ? bboxOf(rec.positions, m) : rec.bbox) : [0, 0, 0, 0, 0, 0]);
    return { id: i.id, part: i.part, label: i.label || null, group: i.group || null, pose: PROV[i.provenance] || 'CAD', mesh: rec ? rec.id : null, m,
      vol: i.volume ?? (rec ? rec.volume : 0), bbox, center: center(bbox), tris: rec ? rec.nf : 0 };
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
    const cam = s.camera ? { focus: s.camera.focus, az: s.camera.az, el: s.camera.el, zoom: s.camera.zoom, ...(s.camera['x-follow'] != null ? { follow: !!s.camera['x-follow'] } : {}), ...(s.camera['x-atEnd'] ? { atEnd: true } : {}) } : undefined;
    return { id: s.id, stage: s.stage, title: s.title, text: s.text || '', dur: s.duration, optional: !!s.optional, option: s.when ? (s.when.is ? '' : '!') + s.when.option : undefined,
      camera: cam, warn: s.warning, verified: ev.verified, notVerified: ev.not_verified, derived: ev.derived, src: s.source, moves,
      ops: (s.operations || []).filter((o) => o.type === 'drill' || o.type === 'callout').map((o) => ({ type: o.type, t: o.window || [0, 1], group: o.group, label: o.label, at: o.at, axis: o.axis, dia: o.diameter, depth: o.depth, surface: o.surface, approach: o.approach, text: o.type === 'callout' ? o.text || o.label || '' : undefined })),
      unknownOps: (s.operations || []).filter((o) => o.type !== 'drill' && o.type !== 'callout').map((o) => `${o.type}: ${o.label || o.text || ''}`), undo: s.undo };
  };
  const stages = (list) => Object.fromEntries((list || []).map((s) => [s.id, s.phase === 'post_print' ? { title: s.title, kind: 'post_print' } : s.title]));
  const man = { schema: 2, project: 'imported', mode: 'A', label: pk.manifest.title, short: pk.manifest.title, params: {}, parts, stages: stages(a.stages), groups, poses, controls,
    options: (a.options || []).map((o) => ({ id: o.id, label: o.label, default: o.default, help: o.help, hardware: o.hardware })), cameras: a.cameras || { iso: { az: 38, el: 34 } },
    instances, steps: a.steps.map(step), checks: [], notes: pk.manifest.notes || [], bed: pk.manifest.printer?.bed || null };
  if (a.disassembly) man.disassembly = { title: a.disassembly.title || 'Taking it apart', stages: stages(a.disassembly.stages), steps: a.disassembly.steps.map(step) };
  if (a['x-demo'] && typeof a['x-demo'] === 'object' && ['spin_launcher', 'mechanism'].includes(a['x-demo'].kind)) man.demo = sanitizeDemo(a['x-demo'], keep, groups, poses, controls);
  return man;
}

/** sanitize an untrusted x-demo extension from an opened buildpack: only known finite fields and valid ids survive */
function sanitizeDemo(raw, keep, groups, poses, controls) {
  const fin = (x, d, lo = -1e6, hi = 1e6) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d);
  const v3 = (a, d) => (Array.isArray(a) && a.length === 3 ? a.map((x, i) => fin(x, d[i])) : d);
  const base = { kind: raw.kind, title: String(raw.title || 'Interactive demo').slice(0, 120), tab_label: String(raw.tab_label || 'Demo').slice(0, 24),
    text: String(raw.text || '').slice(0, 600), caveat: String(raw.caveat || 'Simulated in CAD: not physically tested.').slice(0, 600) };
  if (raw.camera && typeof raw.camera === 'object') {
    base.camera = { az: fin(raw.camera.az, 28, -360, 360), el: fin(raw.camera.el, 34, -85, 85), dist: fin(raw.camera.dist, 280, 10, 50000), ...(raw.camera.target ? { target: v3(raw.camera.target, [0, 0, 0]) } : {}) };
  }
  if (raw.kind === 'mechanism') {
    const cids = new Set(controls.map((c) => c.id));
    const list = (Array.isArray(raw.controls) ? raw.controls : []).filter((id) => cids.has(id));
    if (!list.length) return null;
    base.controls = list;
    if (typeof raw.step === 'string') base.step = raw.step;
    if (Array.isArray(raw.presets)) base.presets = raw.presets.slice(0, 12).filter((p) => p && typeof p.label === 'string' && p.vars && typeof p.vars === 'object')
      .map((p) => ({ label: p.label.slice(0, 60), vars: Object.fromEntries(Object.entries(p.vars).filter(([, v]) => typeof v === 'number' && Number.isFinite(v))) }));
    if (raw.sweep && typeof raw.sweep.var === 'string') base.sweep = { var: raw.sweep.var, period: fin(raw.sweep.period, 6, 1, 60) };
    return base;
  }
  const ln = raw.launcher, rk = ln?.rack, sp = ln?.spindle, sf = raw.surface;
  if (!ln || !rk || !sp || !sf || !groups[ln.group] || !poses[ln.pose] || !keep.has(rk.instance) || !keep.has(sp.instance)) return null;
  const payloads = (Array.isArray(raw.payloads) ? raw.payloads : []).slice(0, 16).filter((p) => p && Array.isArray(p.instances) && p.instances.length && p.instances.every((id) => keep.has(id)) && p.physics)
    .map((p) => ({
      id: String(p.id || 'p').slice(0, 40), label: String(p.label || p.id || 'Item').slice(0, 60), note: String(p.note || '').slice(0, 200), default: !!p.default,
      instances: p.instances.slice(), pivot: v3(p.pivot, [0, 0, 0]), tip_r: fin(p.tip_r, 1.2, 0.1, 50), drag_factor: fin(p.drag_factor, 2.0, 0, 20),
      physics: {
        mass_kg: fin(p.physics.mass_kg, 0.005, 1e-5, 50), Ia: fin(p.physics.Ia, 1e-6, 1e-10, 10), It: fin(p.physics.It, 1e-6, 1e-10, 10),
        l_m: fin(p.physics.l_m, 0.005, 1e-4, 1), rim_r_m: fin(p.physics.rim_r_m, 0.02, 1e-3, 1),
        rim_z_mm: fin(p.physics.rim_z_mm, 5, 0.1, 500), limit_deg: fin(p.physics.limit_deg, 15, 2, 85),
        com_mm: v3(p.physics.com_mm, [0, 0, 5]),
      },
    }));
  if (!payloads.length) return null;
  const ctrls = (Array.isArray(raw.controls) ? raw.controls : []).slice(0, 12).filter((c) => c && typeof c.id === 'string' && typeof c.min === 'number' && typeof c.max === 'number' && c.max > c.min)
    .map((c) => ({ id: c.id.slice(0, 40), label: String(c.label || c.id).slice(0, 60), unit: String(c.unit || '').slice(0, 16),
      min: fin(c.min, 0), max: fin(c.max, 1), default: fin(c.default, c.min, c.min, c.max), step: fin(c.step, 1, 1e-4, 1e4),
      digits: Math.round(fin(c.digits, 0, 0, 4)), help: String(c.help || '').slice(0, 240) }));
  if (!ctrls.length) return null;
  return {
    ...base,
    rho: fin(raw.rho, 1270, 100, 25000),
    surface: { z: fin(sf.z, 0), radius: fin(sf.radius, 180, 20, 5000), mu: fin(sf.mu, 0.3, 0.02, 1.5), label: String(sf.label || '').slice(0, 120) },
    launcher: {
      group: ln.group, pose: ln.pose, standby_pose: poses[ln.standby_pose] ? ln.standby_pose : ln.pose,
      origin: v3(ln.origin, [0, 0, 0]), lift_z: fin(ln.lift_z, 70, 5, 500), hover_r: fin(ln.hover_r, 28, 0, 200),
      release_delay: fin(ln.release_delay, 0.35, 0, 5), spin_sign: ln.spin_sign === -1 ? -1 : 1,
      rack: { instance: rk.instance, axis: v3(rk.axis, [1, 0, 0]), stroke: fin(rk.stroke, 150, 1, 2000), exit: fin(rk.exit, 200, 1, 3000), pitch_radius: fin(rk.pitch_radius, 7.5, 0.5, 500) },
      spindle: { instance: sp.instance, axis: v3(sp.axis, [0, 0, 1]), pivot: v3(sp.pivot, [0, 0, 0]), sign: sp.sign === 1 ? 1 : -1, fill: fin(sp.fill, 1, 0.05, 1),
        rub_r: fin(sp.rub_r, 7.3, 0.1, 200), mass_kg: fin(sp.mass_kg, 0.002, 1e-5, 10), Ia: fin(sp.Ia, 1e-7, 1e-11, 1) },
    },
    payloads, controls: ctrls,
  };
}

/**
 * @param res  importBytes() result (ok)
 * @param opts {printer: {name, bed, bed_shape, origin}} the printer the person picked: the size check uses it. The plates keep the printer
 *             the file names, because that is what they were laid out for
 *             {unit} the unit the person picked for a file that names none; {turn} how they turned the model (Print check)
 */
export function toViewerData(res, opts = {}) {
  res = turned(inUnit(res, opts.unit), opts.turn);
  const pk = res.package ? cleanDeep(res.package) : null;
  const printer = res.printer || opts.printer || null;
  const bed = printer?.bed ? printer.bed.slice(0, 2) : null;
  const title = pk ? pk.manifest.title : res.name;
  const meshes = new Map(res.meshes.map((m) => [m.id, record(m)]));
  const parts = {};
  (pk?.model?.parts || []).forEach((p, k) => { parts[p.id] = { title: p.title, kind: p.kind, color: okColor(p.color) || pal(k), role: p.description || (p.hardware ? p.hardware.spec : undefined) }; });
  // a model-only package has parts but no plates: show its parts as they are, side by side as stored
  const shown = res.items.length || !pk ? res : { ...res, plates: [{ index: 1, title }], items: res.meshes.filter((m) => m.id.startsWith('parts:')).map((m, k) => ({
    mesh: m.id, name: m.name, part: (pk.model?.meshes.objects.find((o) => 'parts:' + o.object === m.id) || {}).part || null, object: String(k), plate: 1, matrix: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], bbox: m.bbox })) };
  const man = pk?.assembly ? assemblyManifest(pk, res, meshes, parts) : shown.items.length ? modelManifest(shown, title, null, meshes, parts) : null;
  const plates = res.items.length ? platesDoc(res, title, bed, meshes, printer) : { bed: bed || [0, 0], packages: [], default: null };
  const index = { format: 2, project: 'imported', title, imported: true, modes: { A: { label: title, short: title, dir: 'mem', manifest: man ? 'manifest' : null, plates: 'plates' } },
    bed: bed || [0, 0], min_margin: printer?.margin_mm ?? 0, printer: printer?.name || null, notes: pk?.manifest.notes || [], build: null };
  const card = {
    kind: res.kind, name: res.name, size: res.size, title,
    read: [res.kind === 'package' ? `Build package, format ${pk.manifest.version}: ${pk.manifest.capabilities.join(', ')}` : labelOf(res.kind),
      `${res.meshes.length} mesh${res.meshes.length === 1 ? '' : 'es'}, ${res.items.length} placed object${res.items.length === 1 ? '' : 's'} on ${res.plates.length} plate${res.plates.length === 1 ? '' : 's'}`],
    assumed: [], ignored: res.ignored || [], warnings: [...(res.warnings || []).map((w) => w.message), ...findings(res, res.printer ? bed : null)], notes: res.notes || [],
    printer, package: pk ? { title: pk.manifest.title, version: pk.manifest.version, generator: pk.manifest.generator, created: pk.manifest.created, licence: pk.manifest.licence,
      capabilities: pk.manifest.capabilities, claims: pk.manifest.claims, fingerprint: pk.fingerprint, notes: pk.manifest.notes || [] } : null,
  };
  const free = res.items.find((i) => i.unit), b = free ? around(res.items) : null;
  card.unit = free ? { now: free.unit, size: [b[3] - b[0], b[4] - b[1], b[5] - b[2]] } : null;
  const mine = opts.printer || res.printer;
  card.fit = mine?.bed && res.items.length ? fitFile(res.items, meshes, mine) : null;
  if (!printer) card.assumed.push('No printer named in the file: pick one to check the bed fit.');
  else if (printer.source === 'chosen' && !res.printer) card.assumed.push(`Printer chosen by you: ${printer.name}.`);
  if (opts.turn && canTurn(res)) card.assumed.push('Turned by you, not as in the file.');
  if (!pk?.assembly) card.assumed.push(man ? 'No assembly steps in this file: the Model view shows each plate as it is laid out.' : 'Nothing to place.');
  if (pk) for (const s of [...(pk.assembly?.steps || []), ...(pk.assembly?.disassembly?.steps || [])]) for (const o of s.operations || []) if (o.type !== 'drill' && o.type !== 'callout') card.warnings.push(`Step "${s.title}": unknown operation "${o.type}" is shown as text only.`);
  return { index, man, plates, meshes: [...meshes.values()], card };
}
