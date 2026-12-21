// inflate-node.mjs - the node implementation of readEntry's inflateRaw (zlib). The browser worker supplies its own (ticket B1).
import zlib from 'node:zlib';
import { fail } from './errors.mjs';
export async function inflateRaw(data, maxOut) {
  let r;
  try { r = zlib.inflateRawSync(data, { maxOutputLength: Math.max(1, maxOut + 1), info: true }); } catch (err) {
    if (err && (err.code === 'ERR_BUFFER_TOO_LARGE' || err instanceof RangeError)) fail('ZIP_TOO_BIG', 'entry or session byte limit reached');
    throw err;
  }
  return { out: new Uint8Array(r.buffer.buffer, r.buffer.byteOffset, r.buffer.length), consumed: r.engine.bytesWritten };
}
