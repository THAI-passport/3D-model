// meshfiles.mjs - strict readers for the plain triangle formats: OBJ, PLY, OFF, AMF and glTF (.glb / .gltf). Pure; same caps as the rest.
// Each returns {unit: 'mm' | 'cm' | 'in' | 'ft' | 'um' | 'm' (what one number means), sure (the file itself says so),
//   parts: [{key, name, verts: Float32Array, tris: Uint32Array, color?}], items: [{part: key, name, matrix (3MF row matrix), color?}]}.
// Pictures, materials, animation and scripts in a file are never opened.
import { fail } from './errors.mjs';
import { Scan, Grow } from './scan.mjs';
import { parseXml } from './xml.mjs';
import { parseJson } from './json.mjs';
import { compose } from './threemf.mjs';

export const ID = Object.freeze([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
/** millimetres in one unit */
export const MM = Object.freeze({ mm: 1, cm: 10, in: 25.4, ft: 304.8, m: 1000, um: 0.001 });

const point = (x, y, z, k, limits) => {
  if (!Number.isFinite(x + y + z)) fail('NUM_NONFINITE', `point ${k} has a coordinate that is not a number`);
  if (Math.abs(x) > limits.coordinate || Math.abs(y) > limits.coordinate || Math.abs(z) > limits.coordinate) fail('NUM_RANGE', `point ${k} has a coordinate over ${limits.coordinate}`);
};
const tooMany = (what, limit) => fail(what === 'triangles' ? 'MESH_TRIANGLES' : 'MESH_POINTS', `over the ${limit} ${what} limit`);

/** collects triangles; a face with more corners is cut up (a bent-in outline by ears, so that it is not covered over) */
function faces(verts, ctx) {
  const { limits } = ctx.budget, max = limits.triangles - ctx.budget.triangles, tris = new Grow(Uint32Array);
  const tri = (a, b, c) => { if (a === b || b === c || a === c) return; if (tris.n / 3 >= max) tooMany('triangles', limits.triangles); tris.push3(a, b, c); };
  const poly = (f, n) => {
    if (n < 3) return;
    if (n === 3) { tri(f[0], f[1], f[2]); return; }
    const v = verts.a;
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < n; i++) { const p = f[i] * 3, q = f[(i + 1) % n] * 3; nx += (v[p + 1] - v[q + 1]) * (v[p + 2] + v[q + 2]); ny += (v[p + 2] - v[q + 2]) * (v[p] + v[q]); nz += (v[p] - v[q]) * (v[p + 1] + v[q + 1]); }
    // flat coordinates along the two axes that the face covers most
    const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz), [i0, i1, up] = az >= ax && az >= ay ? [0, 1, nz] : ax >= ay ? [1, 2, nx] : [2, 0, ny], s = up < 0 ? -1 : 1;
    const turn = (a, b, c) => s * ((v[b * 3 + i0] - v[a * 3 + i0]) * (v[c * 3 + i1] - v[a * 3 + i1]) - (v[b * 3 + i1] - v[a * 3 + i1]) * (v[c * 3 + i0] - v[a * 3 + i0]));
    let bent = false;
    for (let i = 0; i < n && !bent; i++) bent = turn(f[i], f[(i + 1) % n], f[(i + 2) % n]) < 0;
    if (!bent || n > 1500) { if (bent) ctx.notes.add('A very large face with a bent-in outline is drawn roughly.'); for (let i = 1; i + 1 < n; i++) tri(f[0], f[i], f[i + 1]); return; }
    const left = Array.from({ length: n }, (_, i) => f[i]);
    while (left.length > 3) {
      let at = -1;
      for (let i = 0; i < left.length && at < 0; i++) {
        const a = left[(i + left.length - 1) % left.length], b = left[i], c = left[(i + 1) % left.length];
        if (turn(a, b, c) <= 0) continue;
        let clear = true;
        for (const p of left) if (p !== a && p !== b && p !== c && turn(a, b, p) >= 0 && turn(b, c, p) >= 0 && turn(c, a, p) >= 0) { clear = false; break; }
        if (clear) at = i;
      }
      if (at < 0) at = 0;      // a crossing outline: any cut will do
      tri(left[(at + left.length - 1) % left.length], left[at], left[(at + 1) % left.length]);
      left.splice(at, 1);
    }
    tri(left[0], left[1], left[2]);
  };
  return { tris, poly, tri };
}

/** the points a run of triangles uses, renumbered from 0 */
function part(key, name, verts, tris, seen) {
  const out = new Uint32Array(tris.length), v = new Grow(Float32Array, Math.min(verts.length, tris.length * 3) || 3);
  let n = 0;
  for (let i = 0; i < tris.length; i++) { const g = tris[i]; if (seen[g] < 0) { seen[g] = n++; v.push3(verts[g * 3], verts[g * 3 + 1], verts[g * 3 + 2]); } out[i] = seen[g]; }
  for (let i = 0; i < tris.length; i++) seen[tris[i]] = -1;
  return { key, name, verts: v.get(), tris: out };
}
const whole = (key, name, verts, tris) => part(key, name, verts, tris, new Int32Array(verts.length / 3).fill(-1));
const placed = (parts) => parts.map((p) => ({ part: p.key, name: p.name, matrix: ID.slice() }));
const none = (what) => fail('MESH_EMPTY', `${what} holds no surfaces`);

export function readObj(bytes, name, ctx) {
  const { limits } = ctx.budget, s = new Scan(bytes), verts = new Grow(Float32Array), f = faces(verts, ctx), objects = [{ name, from: 0 }], corner = [];
  let curved = false, lines = 0;
  while (s.toWord()) {
    if (++lines % 200000 === 0) ctx.progress('reading', s.i, s.n);
    const w = s.word();
    if (w === 'v') {
      const x = s.num(), y = s.num(), z = s.num(), k = verts.n / 3;
      point(x, y, z, k + 1, limits);
      if (k >= limits.vertices) tooMany('points', limits.vertices);
      verts.push3(x, y, z);
    } else if (w === 'f') {
      let n = 0;
      const count = verts.n / 3;
      while (!s.end()) {
        const r = s.int(), g = r > 0 ? r - 1 : count + r;
        if (!(g >= 0 && g < count) || r === 0) fail('MESH_INDEX', `a face on line ${lines} names a point that is not there`);
        corner[n++] = g; s.skipWord();
      }
      f.poly(corner, n);
    } else if (w === 'o') { const last = objects.at(-1), nm = s.rest(); if (last.from === f.tris.n) last.name = nm || last.name; else objects.push({ name: nm || name, from: f.tris.n }); }
    else if (w === 'surf' || w === 'curv') curved = true;
    s.nextLine();
  }
  if (curved) ctx.notes.add('Curved surfaces stored as formulas in this OBJ are not drawn.');
  if (!f.tris.n) none('the OBJ file');
  const v = verts.get(), seen = new Int32Array(v.length / 3).fill(-1);
  const parts = objects.map((o, i) => [o, objects[i + 1]?.from ?? f.tris.n]).filter(([o, to]) => to > o.from).map(([o, to], i) => part(String(i), o.name, v, f.tris.a.subarray(o.from, to), seen));
  return { unit: 'mm', sure: false, parts, items: placed(parts) };
}

export function readOff(bytes, name, ctx) {
  const { limits } = ctx.budget, s = new Scan(bytes), short = () => fail('MESH_SHORT', 'the OFF file ends too early');
  if (!s.toWord()) short();
  const magic = s.word();
  if (!magic.endsWith('OFF')) fail('MESH_KIND', 'the file does not start with "OFF"');
  if (/4|n/.test(magic.replace('OFF', ''))) fail('MESH_KIND', 'this OFF file is not three-dimensional');
  if (!s.end() && s.b[s.i] === 66) fail('MESH_KIND', 'binary OFF files cannot be read: save it as text');
  if (!s.toWord()) short();
  const nv = s.int(), nf = s.int();
  if (!(nv >= 0 && nf >= 0)) fail('MESH_COUNT', 'the OFF file does not say how many points and faces it has');
  if (nv > limits.vertices) tooMany('points', limits.vertices);
  s.nextLine();
  const verts = new Grow(Float32Array, Math.min(nv * 3, 1 << 20) || 3), f = faces(verts, ctx), corner = [];
  for (let i = 0; i < nv; i++) { if (!s.toWord()) short(); const x = s.num(), y = s.num(), z = s.num(); point(x, y, z, i + 1, limits); verts.push3(x, y, z); s.nextLine(); }
  for (let i = 0; i < nf; i++) {
    if (!s.toWord()) short();
    const n = s.int();
    if (!(n >= 0 && n <= nv)) fail('MESH_INDEX', `face ${i + 1} has an impossible number of corners`);
    for (let k = 0; k < n; k++) { const g = s.int(); if (!(g >= 0 && g < nv)) fail('MESH_INDEX', `face ${i + 1} names a point that is not there`); corner[k] = g; }
    f.poly(corner, n); s.nextLine();
  }
  if (!f.tris.n) none('the OFF file');
  const parts = [whole('0', name, verts.get(), f.tris.get())];
  return { unit: 'mm', sure: false, parts, items: placed(parts) };
}

const PLY = { char: 'Int8', int8: 'Int8', uchar: 'Uint8', uint8: 'Uint8', short: 'Int16', int16: 'Int16', ushort: 'Uint16', uint16: 'Uint16', int: 'Int32', int32: 'Int32', uint: 'Uint32', uint32: 'Uint32', float: 'Float32', float32: 'Float32', double: 'Float64', float64: 'Float64' };
const WIDTH = { Int8: 1, Uint8: 1, Int16: 2, Uint16: 2, Int32: 4, Uint32: 4, Float32: 4, Float64: 8 };

export function readPly(bytes, name, ctx) {
  const { limits } = ctx.budget, s = new Scan(bytes.subarray(0, 65536)), els = [], bad = (m) => fail('PLY_HEADER', m);
  let format = '', ended = false;
  s.nextLine();
  while (s.i < s.n && !ended) {
    const w = s.word();
    if (w === 'format') format = s.word();
    else if (w === 'element') { const e = { name: s.word(), count: s.int(), props: [] }; if (!(e.count >= 0)) bad('an element without a count'); els.push(e); }
    else if (w === 'property') {
      if (!els.length || els.at(-1).props.length > 256) bad('a property in the wrong place');
      let t = s.word(), len = null;
      if (t === 'list') { len = PLY[s.word()]; t = s.word(); if (!len) bad('a list without a length type'); }
      if (!PLY[t]) bad(`unknown number type "${t.slice(0, 20)}"`);
      els.at(-1).props.push({ len, type: PLY[t], name: s.word() });
    } else if (w === 'end_header') { ended = true; break; }
    s.nextLine();
  }
  if (!ended) bad('the header has no end');
  // exactly one line end: the numbers after it may start with any byte
  let at = s.i; if (bytes[at] === 13) at++; if (bytes[at] === 10) at++;
  const text = format === 'ascii', little = format === 'binary_little_endian';
  if (!text && !little && format !== 'binary_big_endian') bad('unknown format');
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), tx = text ? new Scan(bytes, at) : null;
  const short = () => fail('MESH_SHORT', 'the PLY file ends too early');
  const read = text ? () => { if (tx.end() && !tx.toWord()) short(); return tx.num(); }
    : (type) => { const w = WIDTH[type]; if (at + w > bytes.length) short(); const v = dv['get' + type](at, little); at += w; return v; };
  const ve = els.find((e) => e.name === 'vertex'), verts = new Grow(Float32Array), f = faces(verts, ctx), corner = [];
  if (!ve || !['x', 'y', 'z'].every((c) => ve.props.some((p) => p.name === c && !p.len))) bad('no points with x, y and z');
  if (ve.count > limits.vertices) tooMany('points', limits.vertices);
  let met = false, strips = false;
  for (const e of els) {
    if (e === ve) met = true;
    // an element cannot have more rows than there are bytes left, so a false count ends here instead of looping
    if (e.props.length && e.count > bytes.length) short();
    if (!e.props.length) continue;
    const xyz = [0, 0, 0];
    for (let i = 0; i < e.count; i++) {
      if (i % 200000 === 199999) ctx.progress('reading', text ? tx.i : at, bytes.length);
      for (const p of e.props) {
        if (!p.len) { const v = read(p.type); if (e === ve) { const k = p.name === 'x' ? 0 : p.name === 'y' ? 1 : p.name === 'z' ? 2 : -1; if (k >= 0) xyz[k] = v; } continue; }
        const n = read(p.len), mine = e.name === 'face' && (p.name === 'vertex_indices' || p.name === 'vertex_index');
        if (!(n >= 0 && n <= bytes.length)) fail('PLY_LIST', 'a list with an impossible length');
        if (e.name === 'tristrips') strips = true;
        for (let k = 0; k < n; k++) { const v = read(p.type); if (mine) { if (!met || !(v >= 0 && v < ve.count) || v % 1) fail('MESH_INDEX', `face ${i + 1} names a point that is not there`); corner[k] = v; } }
        if (mine) f.poly(corner, n);
      }
      if (e === ve) { point(xyz[0], xyz[1], xyz[2], i + 1, limits); verts.push3(xyz[0], xyz[1], xyz[2]); }
    }
  }
  if (!f.tris.n) fail('MESH_EMPTY', strips ? 'this PLY stores its surface as strips, which cannot be read: save it with plain faces' : 'this PLY is a cloud of points with no surface between them');
  const parts = [whole('0', name, verts.get(), f.tris.get())];
  return { unit: 'mm', sure: false, parts, items: placed(parts) };
}

const AMF_UNIT = { millimeter: 'mm', inch: 'in', feet: 'ft', foot: 'ft', meter: 'm', micron: 'um', micrometer: 'um' };
export function readAmf(bytes, name, ctx) {
  const { limits } = ctx.budget;
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { fail('XML_MALFORMED', 'the AMF file is not valid UTF-8'); }
  const objects = new Map(), groups = new Map(), path = [];
  let unit = 'mm', word = '', obj = null, group = null, inst = null, meta = '', xyz = [0, 0, 0], ids = [0, 0, 0], bent = false, budget = 0;
  parseXml(text, {
    onText: (t) => { word = t; },
    onOpen(n, a) {
      path.push(n); word = '';
      if (n === 'amf') { const u = a.get('unit'); if (u) unit = AMF_UNIT[u.toLowerCase()] || fail('AMF_UNIT', `unknown unit "${u.slice(0, 20)}"`); }
      else if (n === 'object') { const v = new Grow(Float32Array); obj = { id: a.get('id') || '', name: '', verts: v, f: faces(v, ctx) }; if (objects.has(obj.id)) fail('AMF_ID', 'two objects with one id'); objects.set(obj.id, obj); }
      else if (n === 'constellation') { group = { id: a.get('id') || '', name: '', of: [] }; groups.set(group.id, group); }
      else if (n === 'instance') inst = { to: a.get('objectid') || '', deltax: 0, deltay: 0, deltaz: 0, rx: 0, ry: 0, rz: 0 };
      else if (n === 'metadata') meta = a.get('type') || '';
      else if (n === 'vertex') xyz = [NaN, NaN, NaN];
      else if (n === 'triangle') ids = [NaN, NaN, NaN];
      else if (n === 'edge' || n === 'normal') bent = true;
    },
    onClose(n) {
      path.pop();
      const up = path.at(-1);
      if (up === 'coordinates') { const k = 'xyz'.indexOf(n); if (k >= 0) xyz[k] = Number(word || NaN); }
      else if (up === 'triangle') { const k = ['v1', 'v2', 'v3'].indexOf(n); if (k >= 0) ids[k] = Number(word || NaN); }
      else if (up === 'instance') { if (inst && n in inst && n !== 'to') { inst[n] = Number(word); if (!Number.isFinite(inst[n]) || Math.abs(inst[n]) > limits.coordinate) fail('NUM_RANGE', 'a copy is placed impossibly far away'); } }
      if (n === 'vertex' && obj) { const k = obj.verts.n / 3; point(...xyz, k + 1, limits); if (++budget > limits.vertices) tooMany('points', limits.vertices); obj.verts.push3(...xyz); }
      else if (n === 'triangle' && obj) { const c = obj.verts.n / 3; if (!ids.every((i) => Number.isInteger(i) && i >= 0 && i < c)) fail('MESH_INDEX', 'a triangle names a point that is not there'); obj.f.tri(...ids); }
      else if (n === 'object') { ctx.budget.triangles += obj.f.tris.n / 3; obj.count = obj.f.tris.n / 3; obj = null; }
      else if (n === 'constellation') group = null;
      else if (n === 'instance') { if (group && inst) { if (group.of.length >= limits.componentInstances) fail('MF_INSTANCES', 'too many copies'); group.of.push(inst); } inst = null; }
      else if (n === 'metadata' && /^name$/i.test(meta)) { if (up === 'object' && obj) obj.name = word; else if (up === 'constellation' && group) group.name = word; }
      word = '';
    },
  }, limits, name);
  for (const o of objects.values()) ctx.budget.triangles -= o.count;      // the caller counts them again, once for every reader
  if (bent) ctx.notes.add('Curved triangle edges in this AMF are drawn straight.');
  const parts = new Map(), items = [];
  let k = 0;
  for (const o of objects.values()) if (++k && o.f.tris.n) parts.set(o.id, whole(o.id, o.name || (objects.size > 1 ? `Object ${k}` : name), o.verts.get(), o.f.tris.get()));
  if (!parts.size) none('the AMF file');
  const used = new Set([...groups.values()].flatMap((g) => g.of.map((i) => i.to)));
  const walk = (id, m, depth) => {
    if (depth > limits.componentDepth) fail('MF_DEPTH', 'copies nested too deep');
    if (parts.has(id)) { if (items.length >= limits.componentInstances) fail('MF_INSTANCES', 'too many copies'); items.push({ part: id, name: parts.get(id).name, matrix: m }); return; }
    for (const i of groups.get(id)?.of || []) {
      const [a, b, c] = [i.rx, i.ry, i.rz].map((d) => (d * Math.PI) / 180), rot = (...r) => [...r, 0, 0, 0];
      let t = rot(1, 0, 0, 0, Math.cos(a), Math.sin(a), 0, -Math.sin(a), Math.cos(a));
      t = compose(t, rot(Math.cos(b), 0, -Math.sin(b), 0, 1, 0, Math.sin(b), 0, Math.cos(b)));
      t = compose(t, rot(Math.cos(c), Math.sin(c), 0, -Math.sin(c), Math.cos(c), 0, 0, 0, 1));
      t[9] = i.deltax; t[10] = i.deltay; t[11] = i.deltaz;
      walk(i.to, compose(t, m), depth + 1);
    }
  };
  for (const id of [...objects.keys(), ...groups.keys()]) if (!used.has(id)) walk(id, ID.slice(), 0);
  if (!items.length) none('the AMF file');
  return { unit, sure: true, parts: [...parts.values()], items };
}

const GL = { 5120: ['Int8', 127], 5121: ['Uint8', 255], 5122: ['Int16', 32767], 5123: ['Uint16', 65535], 5125: ['Uint32', 1], 5126: ['Float32', 1] };
const srgb = (c) => Math.round(255 * Math.max(0, Math.min(1, c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)));
/** three linear colour values (0..1) as #rrggbb */
export const hexOf = (c) => (Array.isArray(c) && c.length >= 3 && c.slice(0, 3).every(Number.isFinite) ? '#' + c.slice(0, 3).map((x) => srgb(x).toString(16).padStart(2, '0')).join('') : null);

/** near(file name) -> bytes | null finds a buffer file next to a .gltf inside the same zip */
export async function readGltf(bytes, name, ctx, near = async () => null) {
  const { limits } = ctx.budget, bad = (m) => fail('GLTF_BAD', m), list = (v) => (Array.isArray(v) ? v : []), dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let json = bytes, bin = null;
  if (dv.byteLength >= 12 && dv.getUint32(0, true) === 0x46546c67) {
    if (dv.getUint32(4, true) !== 2) fail('GLTF_VERSION', 'only version 2 of glTF can be read');
    json = null;
    for (let at = 12; at + 8 <= bytes.length;) {
      const n = dv.getUint32(at, true), type = dv.getUint32(at + 4, true);
      if (at + 8 + n > bytes.length) fail('MESH_SHORT', 'the GLB file ends too early');
      const c = bytes.subarray(at + 8, at + 8 + n);
      if (type === 0x4e4f534a && !json) json = c; else if (type === 0x004e4942 && !bin) bin = c;
      at += 8 + n + ((4 - (n % 4)) % 4);
    }
    if (!json) bad('no scene description');
  }
  const g = parseJson(json, name, { ...limits, jsonBytes: limits.entryBytes });      // a .gltf may carry its shape inside, as text
  if (!g || typeof g !== 'object') bad('no scene description');
  if (!/^2\./.test(String(g.asset?.version))) fail('GLTF_VERSION', 'only version 2 of glTF can be read');
  const packed = list(g.extensionsRequired).map(String).find((x) => /draco|meshopt/i.test(x));
  if (packed) fail('GLTF_PACKED', 'this glTF file is squeezed with a method (Draco or meshopt) that cannot be read here: export it again without compression');
  const bufs = [];
  const buffer = async (i) => {
    if (bufs[i]) return bufs[i];
    const b = list(g.buffers)[i];
    if (!b) bad('a missing buffer');
    if (b.uri == null) return (bufs[i] = i === 0 && bin ? bin : bad('a missing buffer'));
    const uri = String(b.uri), d = /^data:[^,]{0,100};base64,/.exec(uri.slice(0, 200));
    if (d) { let s; try { s = atob(uri.slice(d[0].length)); } catch { bad('a damaged buffer'); } const o = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) o[k] = s.charCodeAt(k); return (bufs[i] = o); }
    let file = uri; try { file = decodeURIComponent(uri); } catch { /* as it is */ }
    return (bufs[i] = (await near(file)) || fail('GLTF_PARTS', `this .gltf keeps its shape in another file (${file.slice(0, 80)}): put both in one zip, or save it as .glb`));
  };
  const accessor = async (i, width) => {
    const a = list(g.accessors)[i], bv = list(g.bufferViews)[a?.bufferView], t = GL[a?.componentType];
    if (!a || !t || !Number.isInteger(a.count) || a.count < 0 || a.type !== (width === 3 ? 'VEC3' : 'SCALAR')) bad('a damaged list of numbers');
    if (a.sparse) fail('GLTF_SPARSE', 'sparse glTF data cannot be read: export the file again');
    if (a.count > limits.vertices * 2) tooMany('points', limits.vertices);
    if (!bv) bad('a list of numbers without data');
    const b = await buffer(bv.buffer), size = WIDTH[t[0]], step = bv.byteStride || size * width, from = (bv.byteOffset || 0) + (a.byteOffset || 0);
    if (![step, from].every((x) => Number.isInteger(x) && x >= 0) || step < size * width || (a.count && from + step * (a.count - 1) + size * width > b.length)) fail('MESH_SHORT', 'the glTF file points past the end of its data');
    const d = new DataView(b.buffer, b.byteOffset, b.byteLength), get = 'get' + t[0], out = new (width === 3 ? Float32Array : Uint32Array)(a.count * width), k = a.normalized ? 1 / t[1] : 1;
    for (let r = 0, o = 0; r < a.count; r++) for (let c = 0; c < width; c++) out[o++] = d[get](from + r * step + c * size, true) * k;
    return out;
  };
  const parts = [], items = [], built = new Map();
  let points = 0;
  const mesh = async (mi) => {
    if (built.has(mi)) return built.get(mi);
    const m = list(g.meshes)[mi];
    if (!m) bad('a missing mesh');
    const verts = new Grow(Float32Array), f = faces(verts, ctx);
    let color = null;
    for (const p of list(m.primitives)) {
      const mode = p.mode ?? 4;
      if (mode < 4 || p.attributes?.POSITION == null) continue;      // points and lines
      const v = await accessor(p.attributes.POSITION, 3), base = verts.n / 3, n = v.length / 3;
      for (let i = 0; i < n; i++) point(v[i * 3], v[i * 3 + 1], v[i * 3 + 2], i + 1, limits);
      if ((points += n) > limits.vertices) tooMany('points', limits.vertices);
      verts.room(v.length); verts.a.set(v, verts.n); verts.n += v.length;
      const ix = p.indices == null ? null : await accessor(p.indices, 1), c = ix ? ix.length : n, at = (i) => { const q = ix ? ix[i] : i; if (q >= n) fail('MESH_INDEX', 'a triangle names a point that is not there'); return base + q; };
      if (mode === 4) for (let i = 0; i + 2 < c; i += 3) f.tri(at(i), at(i + 1), at(i + 2));
      else for (let i = 0; i + 2 < c; i++) mode === 5 ? f.tri(at(i + (i & 1)), at(i + 1 - (i & 1)), at(i + 2)) : f.tri(at(0), at(i + 1), at(i + 2));
      color ||= hexOf(list(g.materials)[p.material]?.pbrMetallicRoughness?.baseColorFactor);
    }
    if (list(m.weights).length || g.skins) ctx.notes.add('Poses and movement in this file are left out: it is shown in its resting shape.');
    const at = f.tris.n ? parts.push({ ...whole(String(mi), String(m.name || ''), verts.get(), f.tris.get()), color }) - 1 : -1;
    built.set(mi, at);
    if (at >= 0) ctx.budget.triangles += f.tris.n / 3;
    return at;
  };
  // metres with y up -> millimetres with z up
  const world = [1, 0, 0, 0, 0, 1, 0, -1, 0, 0, 0, 0], nodes = list(g.nodes);
  let steps = 0;
  const walk = async (ni, m, depth) => {
    const n = nodes[ni];
    if (!n) bad('a missing scene object');
    if (depth > 64 || ++steps > 20000) fail('GLTF_DEPTH', 'the scene is nested too deep or loops');
    let t = ID;
    if (Array.isArray(n.matrix) && n.matrix.length === 16) { const e = n.matrix; t = [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10], e[12], e[13], e[14]]; }
    else {
      const [x, y, z, w] = n.rotation || [0, 0, 0, 1], s = n.scale || [1, 1, 1], p = n.translation || [0, 0, 0];
      t = [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + z * w) * s[0], 2 * (x * z - y * w) * s[0], 2 * (x * y - z * w) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + x * w) * s[1],
        2 * (x * z + y * w) * s[2], 2 * (y * z - x * w) * s[2], (1 - 2 * (x * x + y * y)) * s[2], p[0], p[1], p[2]];
    }
    if (!t.every((v) => Number.isFinite(v) && Math.abs(v) <= limits.coordinate)) fail('NUM_RANGE', 'an object is placed impossibly far away');
    const here = compose(t, m);
    if (Number.isInteger(n.mesh)) {
      const k = await mesh(n.mesh);
      if (k >= 0) { if (items.length >= limits.componentInstances) fail('MF_INSTANCES', 'too many copies'); parts[k].name ||= String(n.name || ''); items.push({ part: parts[k].key, name: String(n.name || parts[k].name || ''), matrix: here, color: parts[k].color }); }
    }
    for (const c of list(n.children)) await walk(c, here, depth + 1);
  };
  const child = new Set(nodes.flatMap((n) => list(n?.children))), scene = list(g.scenes)[g.scene ?? 0];
  for (const r of scene ? list(scene.nodes) : nodes.map((_, i) => i).filter((i) => !child.has(i))) await walk(r, world, 0);
  for (const p of parts) ctx.budget.triangles -= p.tris.length / 3;      // the caller counts them again
  if (!items.length) none('the glTF file');
  for (const [i, it] of items.entries()) it.name ||= items.length > 1 ? `Object ${i + 1}` : name;
  return { unit: 'm', sure: false, parts, items };
}
