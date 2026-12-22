// core/importer.js - the page's side of the import worker: start it lazily, send the bytes, watch the clock, cancel.
// Nothing here parses a file. A result reaches the caller only after the worker validated it (buildpack/importer.mjs).
import { LIMITS } from '../../../buildpack/limits.mjs';

export class ImportError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

/** the worker's URL, carrying the page script's own ?v=<build hash>: hosts cache dist/ for a year, and a worker without the hash would
 *  leave returning visitors on an old file reader after a fix. Run from the sources (no hash) the plain URL is used. */
export function workerUrl(moduleUrl, base) {
  const v = new URL(moduleUrl).searchParams.get('v');
  return new URL('dist/import.worker.js' + (v ? `?v=${encodeURIComponent(v)}` : ''), base).href;
}

/**
 * @param opts {workerUrl (default dist/import.worker.js next to the page), idleMs, ceilingMs, longCeilingMs}
 * open(file | {name, bytes}, onProgress) -> Promise<result>; cancel() stops the work at once (the worker is terminated).
 */
export function createImporter(opts = {}) {
  const url = opts.workerUrl || workerUrl(import.meta.url, document.baseURI);
  const idleMs = opts.idleMs ?? LIMITS.workerIdleMs, ceilingMs = opts.ceilingMs ?? LIMITS.workerCeilingMs;
  let worker = null, job = null, seq = 0;
  const kill = () => { if (worker) { worker.terminate(); worker = null; } };
  const finish = (fn, v) => {
    if (!job) return;
    clearTimeout(job.idle); clearTimeout(job.ceiling);
    const j = job; job = null;
    fn === 'ok' ? j.resolve(v) : j.reject(v);
  };
  const stop = (code, message) => { kill(); finish('err', new ImportError(code, message)); };
  const late = () => stop('TIMEOUT', job?.long ? 'This CAD file took too long and was stopped. Try it on a computer, or export an STL or 3MF from your CAD program.' : 'This file took too long and was stopped. Try a smaller file, or split it.');
  const armIdle = (times = 1) => { clearTimeout(job.idle); job.idle = setTimeout(late, idleMs * times); };
  const spawn = () => {
    worker = new Worker(url, { type: 'module', name: 'import' });
    worker.onmessage = (e) => {
      const m = e.data;
      if (!job || !m || m.id !== job.id) return;
      if (m.type === 'progress') {
        // the CAD engine comes over the line first, then works without a word: only the long ceiling and Cancel stop it
        if ((m.stage === 'engine' || m.stage === 'cad') && !job.long) { job.long = true; clearTimeout(job.ceiling); job.ceiling = setTimeout(late, opts.longCeilingMs ?? LIMITS.longCeilingMs); }
        if (m.stage === 'cad') clearTimeout(job.idle); else armIdle(job.long ? 3 : 1);
        job.onProgress?.(m);
      }
      else if (m.type === 'result') { kill(); finish('ok', m.result); }      // a finished worker keeps its heap: end it, the next file starts a fresh one
      else if (m.type === 'failed') stop('READ', `The file could not be read (${m.message}). Pick it again, or save it on this device first.`);
    };
    worker.onerror = (e) => { e.preventDefault?.(); stop('WORKER', 'The reader stopped unexpectedly. Nothing was opened.'); };
    worker.onmessageerror = () => stop('WORKER', 'The reader sent something unreadable. Nothing was opened.');
  };
  return {
    async open(file, onProgress) {
      if (job) throw new ImportError('BUSY', 'Another file is still opening.');
      if ((file.size ?? file.bytes?.byteLength ?? file.bytes?.size ?? 0) > LIMITS.compressedInput) throw new ImportError('ZIP_TOO_BIG', `The file is over ${LIMITS.compressedInput / 1048576} MB.`);
      // a picked File goes to the worker as it is and is read there: the page never holds its bytes (a phone tab has little room)
      const bytes = file instanceof Blob ? file : file.bytes;
      const buf = bytes instanceof ArrayBuffer || bytes instanceof Blob ? bytes : bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
      if (!worker) spawn();
      return new Promise((resolve, reject) => {
        job = { id: ++seq, resolve, reject, onProgress };
        armIdle();
        job.ceiling = setTimeout(late, ceilingMs);
        worker.postMessage({ type: 'open', id: job.id, name: String(file.name || ''), bytes: buf }, buf instanceof ArrayBuffer ? [buf] : []);
      });
    },
    cancel() { if (job) stop('CANCELLED', 'Stopped. Nothing was opened.'); },
    get busy() { return !!job; },
    dispose() { this.cancel(); kill(); },
  };
}
