// workers/import.worker.js - the ONE place where bytes from a file the person opened are parsed (brief S.4). No DOM, no network.
// Protocol: in  {type: 'open', id, name, bytes: ArrayBuffer}
//           out {type: 'progress', id, stage, done, total}   at most every 100 ms
//               {type: 'result', id, result}                  typed arrays transferred, never copied
// The page terminates this worker on Cancel, after 10 s with no progress and at a 45 s ceiling (js/core/importer.js).
import { importBytes, transferList } from '../../../buildpack/importer.mjs';
import { LIMITS } from '../../../buildpack/limits.mjs';
import { PackError } from '../../../buildpack/errors.mjs';

/** inflateRaw for zip.mjs: DecompressionStream with a counter that stops the moment real output passes maxOut */
async function inflateRaw(data, maxOut) {
  const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > maxOut) { reader.cancel().catch(() => {}); throw new PackError('ZIP_TOO_BIG', 'entry or session byte limit reached'); }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  // the stream errors on trailing bytes and on a truncated stream, so reaching here means it consumed exactly the bytes given
  return { out, consumed: data.length };
}

self.onmessage = async (e) => {
  const m = e.data || {};
  if (m.type !== 'open' || !(m.bytes instanceof ArrayBuffer)) return;
  let last = 0;
  const onProgress = (p) => {
    const now = Date.now();
    if (now - last < LIMITS.progressEveryMs) return;
    last = now;
    self.postMessage({ type: 'progress', id: m.id, stage: p.stage, done: p.done, total: p.total });
  };
  self.postMessage({ type: 'progress', id: m.id, stage: 'start', done: 0, total: 1 });
  const result = await importBytes(new Uint8Array(m.bytes), String(m.name || ''), { inflateRaw, onProgress });
  self.postMessage({ type: 'result', id: m.id, result }, transferList(result));
};
