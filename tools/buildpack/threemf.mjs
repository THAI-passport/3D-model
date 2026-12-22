// threemf.mjs - read the core of a 3MF (objects, meshes, components, build items) from a zip, strictly (brief S.3, S.4).
// Production-extension p:path references are followed only inside the archive; component cycles are found globally by
// (model path, object id); fan-out, depth, triangle, vertex and rendered-triangle caps are checked without expanding a bomb.
// Slicer metadata (Bambu's Metadata/*.config, thumbnails) is never parsed here.
import { LIMITS } from './limits.mjs';
import { fail } from './errors.mjs';
import { openZip, readEntry } from './zip.mjs';
import { parseXml } from './xml.mjs';
import { checkName, foldName } from './names.mjs';

const utf8 = new TextDecoder('utf-8', { fatal: true });
const local = (n) => n.slice(n.lastIndexOf(':') + 1);
/** the 3MF core units, in mm; a model without the attribute is in millimetres */
const UNIT_MM = new Map([['micron', 0.001], ['millimeter', 1], ['centimeter', 10], ['inch', 25.4], ['foot', 304.8], ['meter', 1000]]);
const IDENT = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];

function num(s, where, lim) {
  const v = Number(s);
  if (s === undefined || s === '' || !Number.isFinite(v)) fail('NUM_NONFINITE', `not a finite number: ${String(s).slice(0, 20)}`, where);
  if (Math.abs(v) > lim) fail('NUM_RANGE', `number ${v} is over the ${lim} limit`, where);
  return v;
}
function transform(s, where, lim, mm = 1) {
  if (s === undefined) return IDENT;
  const p = s.trim().split(/\s+/);
  if (p.length !== 12) fail('MF_TRANSFORM', 'a transform has 12 numbers', where);
  return p.map((x, i) => (i < 9 ? num(x, where, lim) : num(x, where, lim) * mm));
}
/** child transform a applied first, then b (3MF row-vector convention v' = v.M + t) */
export function compose(a, b) {
  const o = new Array(12);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    let s = r === 3 ? b[9 + c] : 0;
    for (let k = 0; k < 3; k++) s += a[r * 3 + k] * b[k * 3 + c];
    o[r * 3 + c] = s;
  }
  return o;
}
export const applyT = (m, v) => [0, 1, 2].map((c) => v[0] * m[c] + v[1] * m[3 + c] + v[2] * m[6 + c] + m[9 + c]);

/** normalise a model path from a relationship target or p:path; refuses anything that could leave the archive */
function modelPath(raw, where) {
  if (typeof raw !== 'string' || !raw.startsWith('/')) fail('MF_PATH', 'model path must be absolute inside the package', where);
  if (/%(2e|2f|5c)/i.test(raw)) fail('MF_PATH', 'percent-encoded ".", "/" or "\\" in a model path', where);
  const p = raw.slice(1);
  checkName(p);
  if (!p.toLowerCase().endsWith('.model')) fail('MF_PATH', 'a model path must name a .model file', where);
  return p;
}

/**
 * @param bytes   the 3MF file
 * @param ctx     {budget, inflateRaw, depth (1 = top level), name, zip64 (true: read ZIP64 records, for a file that is not in a package)}
 * @returns {root, objects: Map(key -> obj), items: [{key, objectid, m}], leaves: [{key, m}], stats, units: Set of the non-mm units converted, ignored: [names], zip (for adapters)}
 *          every vertex and translation is returned in millimetres, whatever unit each model file declares
 *          obj = {key, path, id, name, type, verts: Float32Array|null, tris: Uint32Array|null, comps: [{key, m}]}
 */
export async function read3mf(bytes, ctx) {
  const limits = ctx.budget.limits;
  const name = ctx.name || '3mf';
  if ((ctx.depth || 1) > limits.nesting) fail('PKG_NESTING', 'archive nested too deep', name);
  const zip = openZip(bytes, { limits, zip64: ctx.zip64 });
  const text = async (ent) => {
    const b = await readEntry(zip, ent, ctx);
    try { return utf8.decode(b); } catch { fail('XML_MALFORMED', 'not valid UTF-8', `${name}:${ent.name}`); }
  };
  // root model from the package relationships
  const relEnt = zip.get('_rels/.rels');
  if (!relEnt) fail('MF_NO_MODEL', 'no _rels/.rels', name);
  let target = null;
  parseXml(await text(relEnt), { onOpen(n, a) { if (local(n) === 'Relationship' && (a.get('Type') || '').endsWith('/3dmodel') && !target) target = a.get('Target'); } }, limits, `${name}:_rels/.rels`);
  if (!target) fail('MF_NO_MODEL', 'no 3D model relationship', name);
  const root = modelPath(target.startsWith('/') ? target : '/' + target, `${name}:_rels/.rels`);
  const objects = new Map(), parsed = new Set(), items = [];
  const stats = { triangles: 0, vertices: 0 }, units = new Set();
  const queue = [root];
  while (queue.length) {
    const path = queue.shift();
    if (parsed.has(foldName(path))) continue;
    parsed.add(foldName(path));
    const ent = zip.get(path);
    if (!ent) fail('MF_PATH', `model file ${path} is not in the archive`, name);
    const where = `${name}:${path}`;
    let mm = 0, obj = null, inMesh = false, inBuild = false, verts = null, tris = null;
    parseXml(await text(ent), {
      onOpen(n, a) {
        const ln = local(n);
        if (!mm) {                         // the root element: <model unit="...">
          const u = a.get('unit') || 'millimeter';
          mm = UNIT_MM.get(u);
          if (!mm) fail('MF_UNIT', `unknown unit "${u.slice(0, 20)}"`, where);
          if (mm !== 1) units.add(u);
        }
        if (ln === 'object') {
          const id = a.get('id');
          if (!id) fail('MF_OBJECT', 'object without id', where);
          const key = `${path}#${id}`;
          if (objects.has(key)) fail('MF_OBJECT', `duplicate object id ${id}`, where);
          obj = { key, path, id, name: (a.get('name') || '').slice(0, limits.string), type: a.get('type') || 'model', verts: null, tris: null, comps: [] };
          objects.set(key, obj);
        } else if (ln === 'mesh' && obj) { inMesh = true; verts = []; tris = []; }
        else if (ln === 'vertex' && inMesh) {
          for (const k of ['x', 'y', 'z']) {
            const v = num(a.get(k), where, limits.coordinate) * mm;
            if (Math.abs(v) > limits.coordinate) fail('NUM_RANGE', `coordinate over ${limits.coordinate} mm`, where);
            verts.push(v);
          }
          if (++stats.vertices + ctx.budget.vertices > limits.vertices) fail('MF_VERTICES', 'vertex limit reached', where);
        } else if (ln === 'triangle' && inMesh) {
          for (const k of ['v1', 'v2', 'v3']) {
            const s = a.get(k), v = Number(s);
            if (!Number.isInteger(v) || v < 0 || String(v) !== s) fail('MF_INDEX', `bad triangle index ${String(s).slice(0, 12)}`, where);
            tris.push(v);
          }
          if (++stats.triangles + ctx.budget.triangles > limits.triangles) fail('MF_TRIANGLES', 'triangle limit reached', where);
        } else if (ln === 'component' && obj) {
          const pp = [...a.keys()].find((k) => local(k) === 'path');
          const cpath = pp ? modelPath(a.get(pp), where) : path;
          const cid = a.get('objectid');
          if (!cid) fail('MF_OBJECT', 'component without objectid', where);
          obj.comps.push({ key: `${cpath}#${cid}`, m: transform(a.get('transform'), where, limits.coordinate, mm) });
          if (cpath !== path) queue.push(cpath);
        } else if (ln === 'build') inBuild = true;
        else if (ln === 'item' && inBuild) {
          if (path !== root) fail('MF_OBJECT', 'build items outside the root model', where);
          const pp = [...a.keys()].find((k) => local(k) === 'path');
          const ipath = pp ? modelPath(a.get(pp), where) : path;
          if (ipath !== path) queue.push(ipath);
          items.push({ key: `${ipath}#${a.get('objectid')}`, objectid: a.get('objectid'), m: transform(a.get('transform'), where, limits.coordinate, mm) });
        }
      },
      onClose(n) {
        const ln = local(n);
        if (ln === 'mesh' && obj) {
          inMesh = false;
          const nv = verts.length / 3;
          for (const v of tris) if (v >= nv) fail('MF_INDEX', `triangle index ${v} is past the ${nv} vertices`, where);
          obj.verts = Float32Array.from(verts); obj.tris = Uint32Array.from(tris);
        } else if (ln === 'object') obj = null;
        else if (ln === 'build') inBuild = false;
      },
    }, limits, where);
  }
  ctx.budget.vertices += stats.vertices; ctx.budget.triangles += stats.triangles;
  // fan-out, depth, cycles: memoised over the DAG, never expanded blindly
  const memo = new Map(), state = new Map();
  const visit = (key, where) => {
    if (memo.has(key)) return memo.get(key);
    if (state.get(key) === 1) fail('MF_CYCLE', 'component cycle', key);
    const o = objects.get(key);
    if (!o) fail('MF_OBJECT', `reference to a missing object ${key}`, where);
    state.set(key, 1);
    let r;
    if (o.comps.length) {
      r = { count: 0, tris: 0, depth: 0 };
      for (const c of o.comps) {
        const s = visit(c.key, key);
        r.count += s.count; r.tris += s.tris; r.depth = Math.max(r.depth, s.depth + 1);
        if (r.count > limits.componentInstances) fail('MF_INSTANCES', 'too many expanded component instances', key);
        if (r.depth > limits.componentDepth) fail('MF_DEPTH', 'components nested too deep', key);
      }
    } else r = { count: 1, tris: o.tris ? o.tris.length / 3 : 0, depth: 0 };
    state.set(key, 2); memo.set(key, r);
    return r;
  };
  let count = 0;
  for (const it of items) {
    count += visit(it.key, `${name}: build item`).count;
    if (count > limits.componentInstances) fail('MF_INSTANCES', 'too many expanded instances', name);
  }
  stats.instances = count;
  // rendered triangles = unique triangles x expanded instances (a bounded number of leaves, so enumerate them now)
  const leaves = [];
  const expand = (key, m) => {
    const o = objects.get(key);
    if (o.comps.length) for (const c of o.comps) expand(c.key, compose(c.m, m));
    else leaves.push({ key, m });
  };
  for (const it of items) expand(it.key, it.m);
  stats.rendered = leaves.reduce((s, l) => s + (objects.get(l.key).tris?.length || 0) / 3, 0);
  if (stats.rendered > limits.renderedTriangles) fail('MF_RENDERED', `${stats.rendered} rendered triangles, over the ${limits.renderedTriangles} limit`, name);
  const ignored = zip.entries.filter((e) => !e.dir && !parsed.has(foldName(e.name)) && foldName(e.name) !== foldName('_rels/.rels')).map((e) => e.name);
  return { root, objects, items, leaves, stats, units, ignored, zip };
}
