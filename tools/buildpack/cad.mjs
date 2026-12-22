// cad.mjs - CAD files (STEP, IGES, BREP, FreeCAD): exact curves, turned into triangles by the Open CASCADE engine (WebAssembly).
// The engine is handed in: ctx.cad() -> Promise<engine>, so it is loaded only when such a file is opened, and tests can bring their own.
// Same return shape as meshfiles.mjs. Lengths come out in millimetres; a BREP names no unit.
import { fail, PackError } from './errors.mjs';
import { ID, hexOf } from './meshfiles.mjs';
import { compose } from './threemf.mjs';
import { readEntry } from './zip.mjs';
import { parseXml } from './xml.mjs';

/** how finely curves are cut: at most 1/1000 of the model's size off the true surface, and at most 0.35 rad (20 degrees) a step,
 *  which stays well under the 30 degrees from which the viewer draws an outline */
export const FINE = Object.freeze({ linearUnit: 'millimeter', linearDeflectionType: 'bounding_box_ratio', linearDeflection: 0.001, angularDeflection: 0.35 });

const ROUND = 'Curves are drawn as small flat faces, so sizes and volumes of round parts are very close, not exact.';
/** the inverse of a turn and a shift */
const back = (m) => { const r = [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; return [...r, ...[0, 1, 2].map((c) => -(m[9] * r[c] + m[10] * r[3 + c] + m[11] * r[6 + c]))]; };

async function run(kind, bytes, ctx) {
  const { limits } = ctx.budget;
  if (bytes.length > limits.cadInput) fail('CAD_TOO_BIG', `this CAD file is over ${limits.cadInput / 1048576} MB, more than a browser can work through: export an STL or 3MF instead`);
  if (!ctx.cad) fail('CAD_ENGINE', 'CAD files cannot be read here');
  const engine = await ctx.cad();
  ctx.progress('cad', 0, 1);
  let r;
  try { r = engine.ReadFile(kind, bytes, FINE); } catch (e) {
    if (/memory|allocation|bad_alloc|enlarge/i.test(String(e?.message || e))) fail('CAD_MEMORY', 'this CAD file needs more memory than the browser gives: try a computer, or export an STL or 3MF');
    fail('CAD_READ', 'the CAD engine stopped on this file: export it again as STEP, or as STL');
  }
  if (!r?.success) fail('CAD_READ', 'the file is damaged, or is not a complete CAD file');
  return r;
}

/** the engine's answer -> bodies [{name, verts, tris, color}] */
function bodies(r, ctx) {
  const { limits } = ctx.budget, out = [], names = [];
  const walk = (n, depth) => { for (const i of n.meshes || []) names[i] = n.name; if (depth < 200) for (const c of n.children || []) walk(c, depth + 1); };
  walk(r.root, 0);
  let total = 0;
  for (const [i, m] of r.meshes.entries()) {
    const verts = Float32Array.from(m.attributes.position.array), tris = Uint32Array.from(m.index.array);
    if (!tris.length) continue;
    if ((total += tris.length / 3) + ctx.budget.triangles > limits.triangles) fail('MESH_TRIANGLES', `over the ${limits.triangles} triangles limit`);
    for (let k = 0; k < verts.length; k++) if (!(Math.abs(verts[k]) <= limits.coordinate)) fail('NUM_RANGE', `a coordinate over ${limits.coordinate} mm`);
    out.push({ name: String(m.name || names[i] || ''), verts, tris, color: hexOf(m.color) });
  }
  return out;
}

function pack(list, name, ctx, unit, sure) {
  if (!list.length) fail('CAD_EMPTY', 'this CAD file holds no surfaces: only lines or points, or an assembly whose parts are in other files');
  if (list.length > ctx.budget.limits.cadBodies) {
    ctx.notes.add(`${list.length} bodies are drawn as one, to keep the viewer quick.`);
    const verts = new Float32Array(list.reduce((s, b) => s + b.verts.length, 0)), tris = new Uint32Array(list.reduce((s, b) => s + b.tris.length, 0));
    let v = 0, t = 0;
    for (const b of list) { verts.set(b.verts, v); for (let k = 0; k < b.tris.length; k++) tris[t + k] = b.tris[k] + v / 3; v += b.verts.length; t += b.tris.length; }
    list = [{ name, verts, tris, color: null }];
  }
  ctx.notes.add(ROUND);
  const parts = list.map((b, i) => ({ key: String(i), name: b.name || (list.length > 1 ? `Body ${i + 1}` : name), verts: b.verts, tris: b.tris, color: b.color }));
  return { unit, sure, parts, items: parts.map((p) => ({ part: p.key, name: p.name, matrix: ID.slice(), color: p.color })) };
}

export async function readCad(kind, bytes, name, ctx) {
  return pack(bodies(await run(kind, bytes, ctx), ctx), name, ctx, 'mm', kind !== 'brep');
}

/** the objects of a FreeCAD Document.xml / GuiDocument.xml: name -> {type, label, shape (entry name), place, group: [names], tip,
 *  visible, color; for a link: to (name), away (in another file), moves (keeps the original's place too), linkPlace, many (an array)} */
function objectsOf(text, where, limits, into, gui) {
  const path = [];
  let o = null, prop = '';
  parseXml(text, {
    onOpen(n, a) {
      const up = path.at(-1);
      path.push(n);
      if (!gui && n === 'Object' && up === 'Objects') into.set(a.get('name'), { type: a.get('type') || '', label: '', shape: null, place: null, linkPlace: null, to: null, away: false, moves: false, many: 0, group: [], tip: null, visible: null, color: null });
      else if ((n === 'Object' && up === 'ObjectData') || n === 'ViewProvider') o = into.get(a.get('name')) || null;
      else if (n === 'Property') prop = a.get('name') || '';
      else if (o && up === 'Property') {
        if (gui) {
          if (prop === 'Visibility' && n === 'Bool') o.visible = a.get('value') === 'true';
          else if (prop === 'ShapeColor' && n === 'PropertyColor') o.color = '#' + (Number(a.get('value')) >>> 8).toString(16).padStart(6, '0').slice(-6);
        }
        else if (prop === 'Label' && n === 'String') o.label = a.get('value') || '';
        else if (prop === 'Shape' && n === 'Part') o.shape = a.get('file') || null;
        else if (prop === 'Tip' && n === 'Link') o.tip = a.get('value') || null;
        else if (prop === 'LinkedObject' && (n === 'XLink' || n === 'Link')) { o.to = a.get('name') || a.get('value') || null; o.away = !!a.get('file'); }
        else if (prop === 'LinkTransform' && n === 'Bool') o.moves = a.get('value') === 'true';
        else if (prop === 'ElementCount' && n === 'Integer') o.many = Number(a.get('value')) || 0;
        else if ((prop === 'Placement' || prop === 'LinkPlacement') && n === 'PropertyPlacement') {
          const v = (k) => Number(a.get(k)), [x, y, z, w] = [v('Q0'), v('Q1'), v('Q2'), v('Q3')];
          const t = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), v('Px'), v('Py'), v('Pz')];
          if (!t.every((q) => Number.isFinite(q) && Math.abs(q) <= limits.coordinate)) fail('NUM_RANGE', 'an object is placed impossibly far away', where);
          o[prop === 'Placement' ? 'place' : 'linkPlace'] = t;
        }
      } else if (o && !gui && prop === 'Group' && n === 'Link') o.group.push(a.get('value'));
    },
    onClose(n) { path.pop(); if ((n === 'Object' && path.at(-1) === 'ObjectData') || n === 'ViewProvider') o = null; },
  }, limits, where);
}

/** a FreeCAD file is a zip: a list of objects, and one BREP for each. Shown: what was visible when it was saved */
export async function readFreecad(zip, name, ctx) {
  const { limits } = ctx.budget, text = async (n) => { const e = zip.get(n); return e ? new TextDecoder().decode(await readEntry(zip, e, ctx)) : null; };
  const wide = { ...limits, xmlText: 16 * 1048576 };      // a building keeps long tables in one attribute
  const all = new Map(), doc = await text('Document.xml'), gui = await text('GuiDocument.xml');
  if (!doc) fail('CAD_READ', 'the FreeCAD file has no Document.xml');
  objectsOf(doc, 'Document.xml', wide, all, false);
  if (gui) objectsOf(gui, 'GuiDocument.xml', wide, all, true);
  const inside = new Set([...all.values()].flatMap((o) => o.group)), parts = [], items = [], read = new Map();
  let links = 0, unread = 0, hidden = 0;
  /** the bodies of one object's shape, read once however often it is placed */
  const shapeOf = async (n, o) => {
    if (read.has(n)) return read.get(n);
    const e = zip.get(o.shape), keys = [];
    read.set(n, keys);
    if (!e || !e.usize) return keys;
    if (!/\.brp$/i.test(o.shape)) { unread++; return keys; }
    let got;
    try { got = bodies(await run('brep', await readEntry(zip, e, ctx), ctx), ctx); } catch (x) { if (x instanceof PackError && x.code === 'CAD_READ') { unread++; return keys; } throw x; }
    for (const b of got) { ctx.budget.triangles += b.tris.length / 3; keys.push(parts.length); parts.push({ ...b, name: o.label || n, color: o.color }); }
    return keys;
  };
  /** m: where the containers put it; own: false when a link's place stands in for the object's own; as: the link's name */
  const show = async (n, m, own, as, depth) => {
    const o = all.get(n);
    if (!o || depth > limits.componentDepth) return;
    if (o.visible === false && !as) { hidden++; return; }
    const label = as || o.label || n;
    if (o.to || /^App::Link$/.test(o.type)) {
      if (!o.to || o.away || o.many || !all.has(o.to)) { links++; return; }
      const at = o.linkPlace || o.place || ID;
      await show(o.to, own ? compose(at, m) : m, o.moves, label, depth + 1);
      return;
    }
    if (/^(App::(Part|LinkGroup|DocumentObjectGroup)|Assembly::)/.test(o.type)) {
      const here = own && o.place ? compose(o.place, m) : m;
      for (const c of o.group) await show(c, here, true, null, depth + 1);
      return;
    }
    if (/^(Sketcher::|TechDraw::|PartDesign::(Plane|Line|Point|CoordinateSystem|ShapeBinder|SubShapeBinder))/.test(o.type)) return;
    if (o.shape && !/^App::/.test(o.type)) {
      const at = own || !o.place ? m : compose(back(o.place), m);      // a stored shape already stands at its object's own place
      for (const k of await shapeOf(n, o)) {
        if (items.length >= limits.componentInstances) fail('MF_INSTANCES', 'too many copies');
        items.push({ part: String(k), name: label, matrix: at.slice(), color: parts[k].color });
      }
    }
    if (o.type !== 'PartDesign::Body') for (const c of o.group) await show(c, m, true, null, depth + 1);      // a body shows its features itself
    ctx.progress('cad', 0, 1);
  };
  for (const n of all.keys()) if (!inside.has(n)) await show(n, ID, true, null, 0);
  for (const b of parts) ctx.budget.triangles -= b.tris.length / 3;      // the caller counts them again
  if (links) ctx.notes.add(`${links} linked ${links > 1 ? 'copies are' : 'copy is'} not shown: the original is in another file, or it is a repeated pattern.`);
  if (unread) ctx.notes.add(`${unread} ${unread > 1 ? 'shapes' : 'shape'} in this FreeCAD file could not be read.`);
  if (!items.length) fail('CAD_EMPTY', hidden ? 'everything in this FreeCAD file was hidden when it was saved: show the part in FreeCAD and save again' : 'this FreeCAD file holds no solid shapes');
  ctx.notes.add(ROUND);
  return { unit: 'mm', sure: true, parts: parts.map((p, k) => ({ key: String(k), ...p })), items };
}
