// meshio.js - reads the .vmesh binary written by tools/build_viewer.py (format in docs/VIEWER.md). No three.js: node-testable.
//   "VMS1" | u32 nverts | u32 nfaces | u32 flags (bit0: uint16 indices) | f32 bbox[6] (min xyz, max xyz) | f32 xyz[nverts*3] | indices[nfaces*3]

export function parseVmesh(buf) {
  const dv = new DataView(buf);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== 'VMS1') throw new Error('not a VMS1 mesh (magic ' + magic + ')');
  const nv = dv.getUint32(4, true), nf = dv.getUint32(8, true), flags = dv.getUint32(12, true);
  const bbox = Array.from({ length: 6 }, (_, i) => dv.getFloat32(16 + i * 4, true));
  let o = 40;
  const positions = new Float32Array(buf.slice(o, o + nv * 12));
  o += nv * 12;
  const indices = flags & 1 ? new Uint16Array(buf.slice(o, o + nf * 6)) : new Uint32Array(buf.slice(o, o + nf * 12));
  return { positions, indices, bbox, nv, nf };
}

/** signed volume (mm3) of a parsed mesh: used by the tests to prove a mesh survived the round trip */
export function meshVolume(m) {
  let v = 0;
  const p = m.positions, f = m.indices;
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i] * 3, b = f[i + 1] * 3, c = f[i + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return v / 6;
}

const cache = new Map();
/** fetch + parse with a cache keyed by url (plate objects share meshes by content hash) */
export function loadMesh(url) {
  if (!cache.has(url)) {
    cache.set(url, fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
      return r.arrayBuffer();
    }).then(parseVmesh));
  }
  return cache.get(url);
}
