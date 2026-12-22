// workers/sw.js - the site's service worker: the viewer opens without a connection, and Android's "Share" can hand it a file.
// site/scripts/sync-viewer.mjs puts `self.__SHELL = {v, urls}` in front of the bundle and serves it as /sw.js. It never sends anything out.
import { addFile } from '../core/files.js';

const { v, urls } = self.__SHELL, PRE = 'vywr-shell-', NAME = PRE + v, CAD = 'vywr-cad';
const shell = new Set(urls);

self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(urls)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PRE) && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

/** a file shared from another app: keep it in My files (this browser only) and open it */
async function share(request) {
  try {
    const f = (await request.formData()).getAll('file').find((x) => x instanceof File && x.size);
    if (!f) return Response.redirect('/viewer/', 303);
    const id = await addFile({ name: f.name, size: f.size }, f);
    return Response.redirect(`/viewer/?file=${encodeURIComponent(id)}&new=1`, 303);
  } catch { return Response.redirect('/viewer/', 303); }
}

/** the network first, so a new version shows at once; the kept copy only when there is no connection */
async function fresh(request, path) {
  const c = await caches.open(NAME);
  try {
    const r = await fetch(request);
    if (r.ok && !r.redirected && (shell.has(path) || path.startsWith('/viewer/samples/'))) c.put(path, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    const kept = (await c.match(path)) || (request.mode === 'navigate' && (await c.match('/viewer/')));
    if (kept) return kept;
    throw err;
  }
}
/** the CAD engine is large and its address names its version: fetched once, when first needed, and kept through updates of the site */
async function engine(request, path) {
  const c = await caches.open(CAD), kept = await c.match(path);
  if (kept) return kept;
  const r = await fetch(request);
  if (r.ok) {
    const dir = path.slice(0, path.lastIndexOf('/') + 1);
    for (const k of await c.keys()) if (!new URL(k.url).pathname.startsWith(dir)) await c.delete(k);
    c.put(path, r.clone()).catch(() => {});
  }
  return r;
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  if (e.request.method === 'POST' && u.pathname === '/viewer/share/') { e.respondWith(share(e.request)); return; }
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  if (u.pathname.startsWith('/viewer/vendor/occt-')) { e.respondWith(engine(e.request, u.pathname)); return; }
  // files with their hash in the address never change
  if (u.search && shell.has(u.pathname + u.search)) { e.respondWith(caches.open(NAME).then((c) => c.match(e.request)).then((r) => r || fetch(e.request))); return; }
  e.respondWith(fresh(e.request, u.pathname));
});
