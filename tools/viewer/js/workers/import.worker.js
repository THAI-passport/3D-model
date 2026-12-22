// workers/import.worker.js - the ONE place where bytes from a file the person opened are parsed (brief S.4). No DOM, no network.
// Protocol: in  {type: 'open', id, name, bytes: ArrayBuffer | Blob}   a Blob (the picked File) is read here, so the page never holds a copy
//           out {type: 'progress', id, stage, done, total}   at most every 100 ms
//               {type: 'result', id, result}                  typed arrays transferred, never copied
// The page terminates this worker on Cancel, after 10 s with no progress and at a 45 s ceiling (js/core/importer.js).
import { importBytes, transferList } from '../../../buildpack/importer.mjs';
import { LIMITS } from '../../../buildpack/limits.mjs';
import { PackError } from '../../../buildpack/errors.mjs';

/** inflateRaw for zip.mjs: DecompressionStream with a counter that stops the moment real output passes maxOut. The output goes straight
 *  into one buffer of the size the directory claims (capped by maxOut); an entry that turns out longer than it claims is refused. */
async function inflateRaw(data, maxOut, size) {
  const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const out = new Uint8Array(Math.min(size, maxOut));
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > maxOut) { reader.cancel().catch(() => {}); throw new PackError('ZIP_TOO_BIG', 'entry or session byte limit reached'); }
    if (total <= out.length) out.set(value, total - value.length);
  }
  if (total > out.length) throw new PackError('ZIP_SIZE', `entry is ${total} bytes, the directory says ${size}`);
  // the stream errors on trailing bytes and on a truncated stream, so reaching here means it consumed exactly the bytes given
  return { out: total === out.length ? out : out.subarray(0, total), consumed: data.length };
}

self.onmessage = async (e) => {
  const m = e.data || {};
  if (m.type !== 'open' || !(m.bytes instanceof ArrayBuffer || m.bytes instanceof Blob)) return;
  let last = 0;
  const onProgress = (p) => {
    const now = Date.now();
    if (now - last < LIMITS.progressEveryMs) return;
    last = now;
    self.postMessage({ type: 'progress', id: m.id, stage: p.stage, done: p.done, total: p.total });
  };
  self.postMessage({ type: 'progress', id: m.id, stage: 'start', done: 0, total: 1 });
  let result;
  try {
    const buf = m.bytes instanceof Blob ? await m.bytes.arrayBuffer() : m.bytes;
    m.bytes = null;
    result = await importBytes(new Uint8Array(buf), String(m.name || ''), { inflateRaw, onProgress });
  } catch (err) {
    self.postMessage({ type: 'failed', id: m.id, message: String(err?.message || err).slice(0, 200) });
    return;
  }
  self.postMessage({ type: 'result', id: m.id, result }, transferList(result));
};
