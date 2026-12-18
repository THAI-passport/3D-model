// core/pack.js - reads the VPK1 mesh pack written by tools/build_viewer.py (format: docs/VIEWER.md "Data format"). No three.js, no DOM:
// node-testable. A pack is one gzip file holding many meshes; records are parsed as soon as their bytes arrive (streaming), so the
// first step's parts can be drawn while the rest is still downloading.
//
//   "VPK1" | u32 count | count x record
//   record: u32 len | u16 idLen | id (utf8) | u32 nv | u32 nf | u32 ne | u32 flags (bit0: u16 indices) | f32 bbox[6] (min xyz, max xyz)
//           | u16 xyz[nv*3] quantised over the bbox | indices[nf*3] | crease edges[ne*2] (vertex pairs for the outline lines)

const dec = new TextDecoder();

/** parse one record starting at byte `o` of `u8` (the record's u32 len included). -> {mesh, next} */
export function parseRecord(u8, o) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const len = dv.getUint32(o, true);
  let r = o + 4;
  const il = dv.getUint16(r, true);
  const id = dec.decode(u8.subarray(r + 2, r + 2 + il));
  r += 2 + il;
  const nv = dv.getUint32(r, true), nf = dv.getUint32(r + 4, true), ne = dv.getUint32(r + 8, true), flags = dv.getUint32(r + 12, true);
  r += 16;
  const bbox = [0, 1, 2, 3, 4, 5].map((k) => dv.getFloat32(r + k * 4, true));
  r += 24;
  // copy out: the record sits at an arbitrary (odd) offset and typed arrays need aligned memory
  const q = new Uint16Array(u8.slice(r, r + nv * 6).buffer);
  r += nv * 6;
  const w = flags & 1 ? 2 : 4, IA = flags & 1 ? Uint16Array : Uint32Array;
  const indices = new IA(u8.slice(r, r + nf * 3 * w).buffer);
  r += nf * 3 * w;
  const edges = new IA(u8.slice(r, r + ne * 2 * w).buffer);
  const positions = new Float32Array(nv * 3);
  for (let a = 0; a < 3; a++) {
    const lo = bbox[a], s = (bbox[a + 3] - bbox[a]) / 65535;
    for (let i = a; i < q.length; i += 3) positions[i] = lo + q[i] * s;
  }
  return { mesh: { id, positions, indices, edges, bbox, nv, nf, ne }, next: o + 4 + len };
}

/** whole pack in memory -> [mesh] */
export function parsePack(u8) {
  checkMagic(u8);
  const n = new DataView(u8.buffer, u8.byteOffset).getUint32(4, true);
  const out = [];
  let o = 8;
  for (let i = 0; i < n; i++) { const { mesh, next } = parseRecord(u8, o); out.push(mesh); o = next; }
  return out;
}

function checkMagic(u8) {
  const m = String.fromCharCode(u8[0], u8[1], u8[2], u8[3]);
  if (m !== 'VPK1') throw new Error('not a VPK1 mesh pack (magic ' + JSON.stringify(m) + ')');
}

/**
 * Stream a pack: `chunks` is an async iterable of Uint8Array (already decompressed). onMesh(mesh, i, count) is called per record
 * as soon as it is complete. Resolves with the record count.
 */
export async function readPackStream(chunks, onMesh) {
  let buf = new Uint8Array(1 << 16), have = 0, o = 0, count = -1, i = 0;
  for await (const c of chunks) {
    if (have + c.length > buf.length) {           // grow, dropping bytes already parsed
      const keep = have - o, nb = new Uint8Array(Math.max(buf.length * 2, keep + c.length));
      nb.set(buf.subarray(o, have));
      buf = nb; have = keep; o = 0;
    }
    buf.set(c, have);
    have += c.length;
    if (count < 0 && have - o >= 8) {
      checkMagic(buf.subarray(o));
      count = new DataView(buf.buffer).getUint32(o + 4, true);
      o += 8;
    }
    while (count >= 0 && i < count && have - o >= 4) {
      const len = new DataView(buf.buffer).getUint32(o, true);
      if (have - o < 4 + len) break;
      const { mesh, next } = parseRecord(buf.subarray(0, have), o);
      o = next;
      onMesh(mesh, i++, count);
    }
  }
  if (count < 0 || i !== count) throw new Error(`mesh pack ended early (${i} of ${count} records)`);
  return count;
}

/** signed volume (mm3) of a parsed mesh: the tests use it to prove a mesh survived the round trip */
export function meshVolume(m) {
  let v = 0;
  const p = m.positions, f = m.indices;
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i] * 3, b = f[i + 1] * 3, c = f[i + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return v / 6;
}
