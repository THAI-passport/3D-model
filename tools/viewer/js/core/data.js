// core/data.js - everything that touches the network. Data comes from tools/build_viewer.py (exports/viewer/):
//   index.json(.gz)                  project, modes, bed, build id
//   <mode>/manifest.json(.gz)        assembly spec + params + checks       <mode>/assembly.vpk.gz   meshes in first-use order
//   <mode>/plates.json(.gz)          3MF plates                            <mode>/plates.vpk.gz     plate meshes (loaded on demand)
// The .gz files are fetched as plain bytes and unpacked here (DecompressionStream), so any static server works. When a server
// already sends them with Content-Encoding: gzip, the browser unpacks them first and the magic-byte check skips the second unpack.
// Meshes are kept by content id (shared across modes and views), and finished downloads go into the Cache API keyed by the build id,
// so a reload of an unchanged build needs no network for meshes.
import { readPackStream } from './pack.js';

const qs = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');

/**
 * ?data=<url> is honoured only for this page's own origin, so a shared link can never make the viewer fetch from (and tell its IP
 * to) another host. Another origin is allowed only while the page itself runs on localhost, never because of a query flag
 * (brief S.2). connect-src 'self' in the Content-Security-Policy is the second lock. Returns the URL or null.
 */
export function allowedDataUrl(raw, loc = typeof location !== 'undefined' ? location : null) {
  if (!raw || !loc) return null;
  let u;
  try { u = new URL(raw, loc.href); } catch { return null; }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
  if (u.origin === loc.origin) return u.href;
  return ['localhost', '127.0.0.1', '[::1]'].includes(loc.hostname) ? u.href : null;
}
let cacheName = null;

export function setBuild(id) { cacheName = id ? 'viewer-' + id : null; }

async function cachedFetch(url) {
  if (cacheName && typeof caches !== 'undefined') {
    try {
      const c = await caches.open(cacheName);
      const hit = await c.match(url);
      if (hit) return hit;
      const r = await fetch(url);
      if (r.ok) { c.put(url, r.clone()).catch(() => {}); pruneCaches(); }
      return r;
    } catch { /* Cache API unavailable (file://, private mode): plain fetch */ }
  }
  return fetch(url);
}

let pruned = false;
function pruneCaches() {
  if (pruned) return;
  pruned = true;
  caches.keys().then((ks) => ks.filter((k) => k.startsWith('viewer-') && k !== cacheName).forEach((k) => caches.delete(k))).catch(() => {});
}

/** async iterable of decompressed chunks for a .gz url (or plain bytes when the server already decoded it) */
async function* gunzipChunks(body) {
  const reader = body.getReader();
  const first = await reader.read();
  if (first.done) return;
  const gz = first.value[0] === 0x1f && first.value[1] === 0x8b;
  if (!gz) {
    yield first.value;
    for (;;) { const { value, done } = await reader.read(); if (done) return; yield value; }
  }
  if (typeof DecompressionStream === 'undefined') throw new Error('this browser cannot unpack gzip (needs Chrome 80+, Firefox 113+ or Safari 16.4+)');
  const raw = new ReadableStream({
    start(ctl) { ctl.enqueue(first.value); },
    async pull(ctl) { const { value, done } = await reader.read(); if (done) ctl.close(); else ctl.enqueue(value); },
  });
  const out = raw.pipeThrough(new DecompressionStream('gzip')).getReader();
  for (;;) { const { value, done } = await out.read(); if (done) return; yield value; }
}

async function bytesOf(body) {
  const parts = [];
  let n = 0;
  for await (const c of gunzipChunks(body)) { parts.push(c); n += c.length; }
  const u8 = new Uint8Array(n);
  let o = 0;
  for (const p of parts) { u8.set(p, o); o += p.length; }
  return u8;
}

/** JSON from url.gz, falling back to the plain url (older data, or a server that hides .gz files) */
export async function getJson(url, { cache = false } = {}) {
  for (const u of [url + '.gz', url]) {
    try {
      const r = cache ? await cachedFetch(u) : await fetch(u, { cache: 'no-cache' });
      if (!r.ok) continue;
      const u8 = u.endsWith('.gz') ? await bytesOf(r.body) : new Uint8Array(await r.arrayBuffer());
      return JSON.parse(new TextDecoder().decode(u8));
    } catch { /* try the next form */ }
  }
  return null;
}

// ---- meshes ------------------------------------------------------------------------------------------------------------------------
const meshes = new Map();         // id -> {mesh} once parsed
const waiters = new Map();        // id -> [resolve]
const packs = new Map();          // url -> Promise(count)

function deliver(m) {
  meshes.set(m.id, m);
  for (const res of waiters.get(m.id) || []) res(m);
  waiters.delete(m.id);
}

/** forget every mesh (a new file replaces what was open): ids like "stl" repeat from file to file, so an old one must never answer */
export function clearMeshes() { meshes.clear(); waiters.clear(); packs.clear(); }

/** meshes that did not come from a pack (a file the person opened): delivered at once, and `url` is marked as loaded so the views
 *  that would fetch a pack find it done */
export function putMeshes(list, url = null) {
  for (const m of list) deliver(m);
  if (url) packs.set(url, Promise.resolve(list.length));
}

/** resolves when mesh `id` has arrived from any pack */
export function meshById(id) {
  if (meshes.has(id)) return Promise.resolve(meshes.get(id));
  return new Promise((res) => { if (!waiters.has(id)) waiters.set(id, []); waiters.get(id).push(res); });
}
export const hasMesh = (id) => meshes.has(id);

/**
 * download a pack once; onMesh(mesh, i, count) per record (also for records that were already known).
 * Throws with a readable message on HTTP errors.
 */
export function loadPack(url, onMesh) {
  if (!packs.has(url)) {
    packs.set(url, (async () => {
      const r = await cachedFetch(url);
      if (!r.ok) throw new Error(`${url.split('/').slice(-2).join('/')}: HTTP ${r.status}`);
      return readPackStream(gunzipChunks(r.body), (m, i, n) => { deliver(m); onMesh && onMesh(m, i, n); });
    })().catch((e) => { packs.delete(url); throw e; }));
  } else if (onMesh) {
    // a second caller: report progress from what is already parsed when the first download completes
    packs.get(url).then((n) => onMesh(null, n - 1, n)).catch(() => {});
  }
  return packs.get(url);
}

// ---- finding the data ----------------------------------------------------------------------------------------------------------------
export async function findData() {
  const cands = [];
  if (qs.get('data')) { const u = allowedDataUrl(qs.get('data')); if (u) cands.push(u); else console.warn('?data= ignored: only this site\'s own data can be opened by link'); }
  if (qs.get('project')) cands.push(`../../projects/${qs.get('project')}/exports/viewer`);
  if (!cands.length) {
    // plain index.html names no project: start empty (null), so a visitor's own file comes first. Projects are opened by link
    // (?project=) from the landing page. Only a standalone single-project bundle (--bundle out/, no projects list) shows its ./data.
    try {
      const r = await fetch('./projects.json', { cache: 'no-cache' });
      if (r.ok) {
        const j = await r.json();
        if (j.bundled && j.base) cands.push(j.base);
        else return null;
      }
    } catch { /* fall back below */ }
    if (!cands.length) cands.push('./data');
  }
  for (const c of cands) {
    const base = c.replace(/\/$/, '');
    const idx = await getJson(base + '/index.json');
    if (idx) return { base, idx };
  }
  try {   // a static server that lists directories: first project that has viewer data
    const t = await (await fetch('../../projects/')).text();
    for (const m of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)) {
      const base = `../../projects/${decodeURIComponent(m[1])}/exports/viewer`;
      const idx = await getJson(base + '/index.json');
      if (idx) return { base, idx };
    }
  } catch { /* ignore */ }
  return null;
}
