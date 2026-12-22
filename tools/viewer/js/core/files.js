// core/files.js - "My files": the files the person opened, kept in this browser's IndexedDB (their own bytes and a small index).
// Nothing is uploaded anywhere. A file is never opened by itself at launch: the list is shown, and the person picks (brief S.8).
const DB = 'viewer-files', V = 1;
let dbp = null;

function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') { rej(new Error('This browser keeps no files for this page (private mode or storage turned off).')); return; }
    const r = indexedDB.open(DB, V);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('meta', { keyPath: 'id' }); d.createObjectStore('bytes'); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error || new Error('The file store could not be opened.'));
  });
  return dbp;
}
const tx = async (stores, mode, fn) => {
  const d = await db();
  return new Promise((res, rej) => {
    const t = d.transaction(stores, mode);
    let out;
    Promise.resolve(fn(t)).then((v) => { out = v; });
    t.oncomplete = () => res(out);
    t.onabort = t.onerror = () => {
      const e = t.error;
      rej(e && e.name === 'QuotaExceededError' ? new Error('This browser has no room left for this site. Remove a file in My files, then try again.') : e || new Error('The file store failed.'));
    };
  });
};
const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });

/** meta: {name, size, kind, title, capabilities}; bytes: ArrayBuffer | Blob -> id */
export async function addFile(meta, bytes) {
  const id = (globalThis.crypto?.randomUUID?.() || String(Date.now()) + Math.random().toString(16).slice(2));
  await tx(['meta', 'bytes'], 'readwrite', (t) => {
    t.objectStore('meta').put({ id, name: String(meta.name || 'file').slice(0, 200), size: meta.size | 0, kind: meta.kind || '', title: String(meta.title || '').slice(0, 200),
      capabilities: (meta.capabilities || []).slice(0, 8), added: Date.now() });
    t.objectStore('bytes').put(bytes instanceof Blob ? bytes : new Blob([bytes]), id);
  });
  return id;
}
export async function listFiles() {
  const all = await tx(['meta'], 'readonly', (t) => req(t.objectStore('meta').getAll()));
  return (all || []).sort((a, b) => b.added - a.added);
}
/** the stored file as a Blob: nothing is read into memory here */
export async function getBlob(id) {
  const blob = await tx(['bytes'], 'readonly', (t) => req(t.objectStore('bytes').get(id)));
  if (!blob) throw new Error('That file is no longer stored in this browser.');
  return blob;
}
/** what the reader found out about a file that was stored before it was read */
export async function describeFile(id, { kind, title, capabilities }) {
  await tx(['meta'], 'readwrite', async (t) => { const s = t.objectStore('meta'), m = await req(s.get(id)); if (m) s.put({ ...m, kind, title: String(title || '').slice(0, 200), capabilities: (capabilities || []).slice(0, 8) }); });
}
/** the unit the person gave a file that names none ('mm', 'cm', 'in', 'm'), kept with the file */
export async function setUnit(id, unit) {
  await tx(['meta'], 'readwrite', async (t) => { const s = t.objectStore('meta'), m = await req(s.get(id)); if (m) s.put({ ...m, unit }); });
}
/** how the person turned a model (9 numbers), or null = as in the file */
export async function setTurn(id, turn) {
  await tx(['meta'], 'readwrite', async (t) => { const s = t.objectStore('meta'), m = await req(s.get(id)); if (m) s.put({ ...m, turn }); });
}
export async function turnOf(id) { const t = (await tx(['meta'], 'readonly', (t) => req(t.objectStore('meta').get(id))))?.turn; return Array.isArray(t) && t.length === 9 && t.every(Number.isFinite) ? t : null; }
export async function unitOf(id) { return (await tx(['meta'], 'readonly', (t) => req(t.objectStore('meta').get(id))))?.unit || null; }
export async function renameFile(id, name) {
  await tx(['meta'], 'readwrite', async (t) => { const s = t.objectStore('meta'), m = await req(s.get(id)); if (m) { m.name = String(name).slice(0, 200); s.put(m); } });
}
export async function removeFile(id) {
  await tx(['meta', 'bytes'], 'readwrite', (t) => { t.objectStore('meta').delete(id); t.objectStore('bytes').delete(id); });
}
/** {used, quota} in bytes, or null when the browser does not say */
export async function usage() {
  try { const e = await navigator.storage.estimate(); return { used: e.usage || 0, quota: e.quota || 0 }; } catch { return null; }
}
/** ask the browser to keep the files when space runs low; true when it agreed (it may still clear them) */
export async function askToKeep() {
  try { return (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch { return false; }
}
