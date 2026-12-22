// samples/shapes.mjs - closed test and sample solids from formulas, and the small 3MF / STL writers for them. Node only: used by
// make_samples.mjs (the site's sample shapes) and test/phone_bench.mjs (heavy files). Not part of the page.
import zlib from 'node:zlib';
import { crc32 } from '../../buildpack/crc32.mjs';

const TAU = 2 * Math.PI;
/** closed solid from rings: ring(i, angle) -> [x, y, z] for i in 0..n-1, m points each, one point closing each end */
function rings(n, m, ring, first, last) {
  const v = [first], t = [], at = (i, j) => 1 + i * m + (j % m);
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) v.push(ring(i, (TAU * j) / m));
  v.push(last);
  for (let j = 0; j < m; j++) {
    t.push([0, at(0, j + 1), at(0, j)], [v.length - 1, at(n - 1, j), at(n - 1, j + 1)]);
    for (let i = 0; i < n - 1; i++) t.push([at(i, j), at(i, j + 1), at(i + 1, j)], [at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)]);
  }
  return { v, t };
}
/** a ball of about `tris` triangles with a relief, cut flat at `cut` x radius below its middle and standing on z = 0 */
export function ball(tris, r, relief = (a, b) => 0.04 * Math.sin(9 * a) * Math.cos(8 * b), cut = 0.92) {
  const n = Math.max(6, Math.round(Math.sqrt(tris / 4))), m = 2 * n, base = cut * r;
  return rings(n, m, (i, b) => {
    const a = (Math.PI * (n - i)) / (n + 1), q = r * (1 + relief(a, b) * Math.sin(a));
    return [q * Math.sin(a) * Math.cos(b), q * Math.sin(a) * Math.sin(b), Math.max(0, q * Math.cos(a) + base)];
  }, [0, 0, 0], [0, 0, r + base]);
}
/** a twisted, lobed, open vase with a wall and a floor (mm) */
export function vase({ height = 120, wall = 2.4, floor = 3, lobes = 7, turns = 0.33, rows = 90, m = 168 } = {}) {
  const body = (z) => 26 + 11 * Math.sin((Math.PI * z) / height * 1.15 + 0.35), at = (z, b, inset) => {
    const q = body(z) + 2.6 * Math.cos(lobes * (b - TAU * turns * (z / height))) - inset;
    return [q * Math.cos(b), q * Math.sin(b), z];
  };
  return rings(2 * rows, m, (i, b) => (i < rows ? at((height * i) / (rows - 1), b, 0) : at(floor + ((height - floor) * (2 * rows - 1 - i)) / (rows - 1), b, wall)), [0, 0, 0], [0, 0, floor]);
}

export function stl({ v, t }) {
  const b = Buffer.alloc(84 + 50 * t.length); b.writeUInt32LE(t.length, 80);
  t.forEach((f, i) => f.forEach((k, c) => v[k].forEach((x, a) => b.writeFloatLE(x, 84 + 50 * i + 12 + 12 * c + 4 * a))));
  return b;
}
function zip(files) {
  const loc = [], cen = []; let off = 0;
  for (const [name, text] of files) {
    const raw = Buffer.from(text), z = zlib.deflateRawSync(raw, { level: 9 }), nm = Buffer.from(name), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(8, 8); h.writeUInt16LE(33, 12);
    h.writeUInt32LE(crc32(raw), 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(nm.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); h.copy(c, 6, 4, 30); c.writeUInt32LE(off, 42);
    loc.push(h, nm, z); cen.push(c, nm); off += 30 + nm.length + z.length;
  }
  const cd = Buffer.concat(cen), e = Buffer.alloc(22);
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(off, 16);
  return Buffer.concat([...loc, cd, e]);
}
/** objects: [{name, mesh, at: [[x, y], ...]}] -> a plain 3MF in millimetres */
export function threemf(objects) {
  const n = (x) => String(+x.toFixed(3)), obj = objects.map((o, k) => `<object id="${k + 1}" name="${o.name}" type="model"><mesh><vertices>\n${o.mesh.v.map((p) => `<vertex x="${n(p[0])}" y="${n(p[1])}" z="${n(p[2])}"/>`).join('\n')}\n</vertices><triangles>\n${o.mesh.t.map((f) => `<triangle v1="${f[0]}" v2="${f[1]}" v3="${f[2]}"/>`).join('\n')}\n</triangles></mesh></object>`);
  const items = objects.flatMap((o, k) => o.at.map(([x, y]) => `<item objectid="${k + 1}" transform="1 0 0 0 1 0 0 0 1 ${n(x)} ${n(y)} 0"/>`));
  return pack(obj.join(''), items.join(''));
}
/** one object from raw <mesh> content, for reader tests */
export const rawModel = (mesh) => pack(`<object id="1" type="model"><mesh>${mesh}</mesh></object>`, '<item objectid="1"/>');
function pack(objects, items) {
  return zip([['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="r0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],
    ['3D/3dmodel.model', `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>${objects}</resources><build>${items}</build></model>`]]);
}
