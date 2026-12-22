// site.js - the small script on the site's own pages (site/): the live shape on the home page, "Open a 3D file" straight from there, the
// install button and the service worker. Without it every control is still a plain link to the viewer.
import { addFile } from './core/files.js';
import { fileFilter } from './core/device.js';

const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];

// ---- open a file from any page: keep it in My files (this browser), then let the viewer read it ------------------------------------
const picks = $$('[data-pick]');
if (picks.length) {
  const input = document.createElement('input');
  input.type = 'file'; input.hidden = true;
  if (fileFilter()) input.accept = fileFilter();
  document.body.append(input);
  let from = null;
  for (const a of picks) a.addEventListener('click', (e) => { e.preventDefault(); from = a; input.click(); });
  input.addEventListener('change', async () => {
    const f = input.files[0];
    if (!f) return;
    const text = from.textContent;
    from.textContent = 'Opening…';
    try { location.href = `/viewer/?file=${encodeURIComponent(await addFile({ name: f.name, size: f.size }, f))}&new=1`; }
    catch { location.href = '/viewer/'; }      // a browser that keeps nothing (private mode): the viewer opens files without keeping them
    input.value = '';
    setTimeout(() => { from.textContent = text; }, 1500);      // for the way back
  });
}

// ---- the live shape: a picture first, the viewer in a frame when the page is done and the picture is on screen -----------------------
const demo = $('.s-demo');
if (demo) {
  const view = demo.querySelector('.s-demo-view'), poster = view.querySelector('img'), tabs = [...demo.querySelectorAll('[data-sample]')];
  let frame = null, id = tabs[0].dataset.sample;
  const url = () => `/viewer/?sample=${id}&embed=1`;
  const mount = () => {
    if (frame) { frame.contentWindow.location.replace(url()); return; }      // replace: the back button leaves the page, not the shape
    frame = document.createElement('iframe');
    frame.title = 'Live 3D shape'; frame.src = url(); frame.tabIndex = -1;
    view.append(frame, grab);
  };
  // the frame itself takes no touches. An oval lies over the shape: a drag that starts on it turns the shape any way and the page stays
  // still; a drag anywhere else in the picture scrolls the page as usual
  const grab = document.createElement('div');
  grab.className = 's-demo-grab'; grab.hidden = true;
  let last = null, sum = [0, 0], raf = 0;
  const place = ([x0, y0, x1, y1]) => {
    const pc = (n) => `${(100 * Math.max(0, Math.min(1, n))).toFixed(2)}%`;
    grab.style.left = pc(x0); grab.style.top = pc(y0); grab.style.right = pc(1 - x1); grab.style.bottom = pc(1 - y1);
    grab.hidden = false;
  };
  grab.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; grab.setPointerCapture(e.pointerId); last = [e.clientX, e.clientY]; });
  grab.addEventListener('pointermove', (e) => {
    if (!last || !e.isPrimary) return;
    sum[0] += e.clientX - last[0]; sum[1] += e.clientY - last[1]; last = [e.clientX, e.clientY];
    raf ||= requestAnimationFrame(() => { raf = 0; const k = 270 / view.clientHeight; frame.contentWindow.postMessage({ turn: [-sum[0] * k, sum[1] * k] }, location.origin); sum = [0, 0]; });
  });
  for (const t of ['pointerup', 'pointercancel']) grab.addEventListener(t, () => { last = null; });
  window.addEventListener('message', (e) => { if (frame && e.origin === location.origin && e.source === frame.contentWindow && e.data?.vywr) { if (e.data.vywr === 'ready') frame.classList.add('ready'); if (!last) place(e.data.at); } });
  for (const t of tabs) t.addEventListener('click', (e) => {
    e.preventDefault();
    id = t.dataset.sample;
    for (const x of tabs) x.setAttribute('aria-current', String(x === t));
    frame?.classList.remove('ready'); grab.hidden = true;
    poster.src = `/viewer/samples/${id}.webp`; poster.alt = t.textContent;
    demo.querySelector('.s-demo-full').href = `/viewer/?sample=${id}`;
    mount();
  });
  const start = () => new IntersectionObserver((es, o) => { if (es.some((x) => x.isIntersecting)) { o.disconnect(); if (!frame) mount(); } }).observe(view);
  if (navigator.connection?.saveData) view.addEventListener('click', () => { if (!frame) mount(); });
  else if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
}

// ---- install ----------------------------------------------------------------------------------------------------------------------
const box = $('#install');
window.addEventListener('beforeinstallprompt', (e) => {
  if (!box) return;
  e.preventDefault();
  box.hidden = false;
  box.querySelector('button').onclick = async () => { e.prompt(); await e.userChoice; box.hidden = true; };
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
