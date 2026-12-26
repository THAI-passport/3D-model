// main.js - the controller: boots the page, owns the state (S), switches modes and views, runs playback, keyboard and the URL hash.
// Views (views/*) draw; panels (ui/*) build the DOM; core/* fetch and parse. See tools/viewer/AGENTS.md for the map.
import { $, $$, h } from './core/dom.js';
import { findData, getJson, setBuild, putMeshes, clearMeshes } from './core/data.js';
import { isTouch } from './core/device.js';
import { Stage, disposeGeometry } from './stage.js';
import { AssemblyView } from './views/assembly.js';
import { PlatesView } from './views/plates.js';
import { DemoView } from './views/demo.js';
import { AssemblyUI } from './ui/assembly.js';
import { PlatesUI } from './ui/plates.js';
import { DemoUI } from './ui/demo.js';
import { renderChecks } from './ui/checks.js';
import { overlay, progress, toast, setDrawer, closePopover, setPlaying, dock, toolbar, setSheet, bindSheet } from './ui/shell.js';
import { mountCube, turnCube } from './ui/viewcube.js';
import { initTooltips, tip } from './ui/tooltip.js';
import { ImportUI } from './ui/import.js';
import { Measure } from './ui/measure.js';
import { PrintCheck } from './ui/printcheck.js';
import { layDown, ANGLE, THIN } from './core/printcheck.js';
import { listFiles, getBlob } from './core/files.js';

const S = {
  stage: null, index: null, base: '', mode: null, view: null,
  data: {},            // mode -> {man, plates, asm, plv, dmv}
  asmUI: null, plUI: null, demoUI: null,
  playing: false, printing: false, speed: 1, selInst: null, pkg: null, plate: 'all',
  options: {},         // build options the user changed from their defaults: {id: bool} (manifest.options)
  mem: null,           // a file the person opened: {index, man, plates, meshes, card} (core/imported.js); null = the built-in data
  builtIn: null,       // the built-in project's title, for "Back to ..."
  impUI: null,
  t0: performance.now(), marks: {},
};
const isAsm = (v) => v === 'assembly' || v === 'disassembly';      // the two sequences share one view and one UI
const mark = (k) => { if (!(k in S.marks)) S.marks[k] = Math.round(performance.now() - S.t0); };

// ---------------------------------------------------------------------------------------------------------------------------------
// boot
// ---------------------------------------------------------------------------------------------------------------------------------
const EMBED = new URLSearchParams(location.search).has('embed');      // the model alone, inside one of the site's own pages
async function boot() {
  document.body.classList.toggle('embed', EMBED);
  try { S.stage = new Stage($('#stage')); } catch (e) { if (!/webgl/i.test(e.message)) throw e; console.warn(e.message); showNo3D(); return; }
  S.impUI = new ImportUI({ install, opened, hasView: () => !!S.view, showEmpty, about: () => setView('checks'), stage: () => S.stage, get builtIn() { return S.builtIn; } });
  S.impUI.mount();
  initTooltips();
  overlay('Loading…');
  const query = new URLSearchParams(location.search), fileId = query.get('file'), sample = query.get('sample');
  if (sample) {
    bindChrome();
    const s = (await getSamples()).find((x) => x.id === sample);
    if (s) await openSample(s); else showEmpty();
    if (EMBED && S.mem) { S.stage.showcase(); if (window.parent !== window) embedded(); }
    return;
  }
  if (fileId) {
    bindChrome();
    try {
      const files = await listFiles();
      const meta = files.find((f) => f.id === fileId);
      if (!meta) throw new Error('Saved file not found in this browser.');
      const bytes = await getBlob(fileId);
      await S.impUI.open({ name: meta.name, bytes }, { fileId, fresh: query.has('new') });
      return;
    } catch (e) {
      overlay(`Could not open saved file: ${e.message}`, { error: true, retry: () => { location.href = $('#btnHome').href; } });
      return;
    }
  }
  const found = await findData();
  if (!found) {
    showEmpty();
    bindChrome();
    return;
  }
  S.builtIn = { title: found.idx.title };
  S.base = found.base;
  S.index = found.idx;
  setBuild(found.idx.build);
  document.title = found.idx.title + ': assembly viewer';
  $('#title').textContent = found.idx.title;
  $('#subtitle').textContent = found.idx.printer ? `for ${found.idx.printer.replace(/_/g, ' ').toUpperCase()}` : '';
  mark('index');
  setModes(found.idx);
  bindChrome();
  bindStage();
  window.addEventListener('hashchange', () => { if (!S.mem && location.hash.slice(1) !== S.lastHash) applyHash(); });
  await applyHash(true);
  if (EMBED && cur()?.asm) {
    await (cur().all || Promise.resolve());
    cur().asm.seekStep(cur().asm.tl.steps.length - 1, 'end');
    cur().asm.fit({ az: 32, el: 30 }, 0);
    S.stage.showcase();
    if (window.parent !== window) embedded();
  }
}

/** keep the address in step with what is open: a phone reloads a page it dropped in the background, and the same model comes back.
 *  Not over a built-in project: there a reload is the way back to it */
function opened(query) {
  if (!S.builtIn && !EMBED) history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
}

/** inside the site's own page: the page catches the drag (js/site.js), so that a drag on the shape turns it and a drag beside it scrolls the
 *  page. This tells the page where the shape is, as fractions of the frame, and turns it when asked. */
function embedded() {
  const st = S.stage, objs = [...cur().asm.objs.values()].map((o) => o.mesh), v = objs[0].position.clone();
  const step = Math.max(1, Math.ceil(objs.reduce((n, m) => n + m.geometry.attributes.position.count, 0) / 3000));
  const floor = [];
  st.scene.traverse((o) => { if (o.type === 'GridHelper') floor.push(o); });
  const tell = (ready) => {
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    st.camera.updateMatrixWorld();
    for (const m of objs) {
      const p = m.geometry.attributes.position;
      for (let i = 0; i < p.count; i += step) {
        v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(st.camera);
        const x = (v.x + 1) / 2, y = (1 - v.y) / 2;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
    }
    window.parent.postMessage({ vywr: ready ? 'ready' : 'at', at: [x0, y0, x1, y1] }, location.origin);
  };
  window.addEventListener('message', (e) => {
    if (e.source !== window.parent || e.origin !== location.origin || !Array.isArray(e.data?.turn)) return;
    const [az, el] = e.data.turn.map(Number);
    if (!Number.isFinite(az) || !Number.isFinite(el)) return;
    st.turn(az, el);
    for (const g of floor) g.visible = st.view().el > 0;      // from below the floor would lie over the shape
    tell();
  });
  new ResizeObserver(() => requestAnimationFrame(() => tell())).observe($('#stage'));
  requestAnimationFrame(() => tell(true));
}

/** the site's own sample shapes (samples/samples.json); a link can only name one of them by id, never a file elsewhere */
async function getSamples() {
  try { const r = await fetch('samples/samples.json', { cache: 'no-cache' }); return r.ok ? (await r.json()).samples : []; } catch { return []; }
}
async function openSample(s) {
  try {
    const r = await fetch(`samples/${s.id}.3mf`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await S.impUI.open({ name: s.title, bytes: await r.blob() }, { keep: false, link: 'sample=' + s.id });
  } catch (e) { overlay(`${s.title} did not load: ${e.message}`, { error: true, retry: () => openSample(s) }); }
}

/** nothing open yet: one drop area and no tabs (install() brings them back) */
function showEmpty() {
  document.body.dataset.view = 'empty';
  $('#title').textContent = 'Viewer';
  const el = $('#loading');
  el.hidden = false; el.classList.remove('error');
  const tries = h('div', { class: 'tries', hidden: true }, h('p', { class: 'muted small' }, 'No file at hand? Try one of these.'));
  getSamples().then((list) => { if (list.length) { tries.append(h('div', { class: 'shapes' }, list.map((s) => h('button', { class: 'btn', type: 'button', onclick: () => openSample(s) }, h('img', { src: `samples/${s.id}.webp`, alt: '', width: '640', height: '480' }), h('span', {}, s.title))))); tries.hidden = false; } });
  el.replaceChildren(h('div', { class: 'empty dropzone' }, h('h1', {}, isTouch() ? 'Open a 3D file' : 'Drop a 3D file here'),
    h('p', {}, '3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, or a zip of them'),
    h('button', { class: 'btn primary', type: 'button', onclick: () => $('#btnOpen').click() }, 'Choose a file'),
    h('p', { class: 'muted small' }, 'The file is read on this device. Nothing is uploaded.'), tries));
}

/** the browser draws no 3D (WebGL is off, or a search engine reads the page): say what this is and what to do */
function showNo3D() {
  document.body.dataset.view = 'empty';
  $('#title').textContent = 'Viewer';
  const el = $('#loading');
  el.hidden = false;
  el.replaceChildren(h('div', { class: 'empty' }, h('h1', {}, 'Open a 3D file'),
    h('p', {}, '3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, read on this device. Nothing is uploaded.'),
    h('p', {}, 'This browser is not drawing 3D at the moment. Turn on graphics (hardware) acceleration in its settings, or open this page in another browser.'),
    h('button', { class: 'btn', type: 'button', onclick: () => location.reload() }, 'Try again')));
}

/** hook the views up to the stage and the keyboard, once: at boot with built-in data, or when the first file opens */
let stageBound = false;
function bindStage() {
  if (stageBound) return;
  stageBound = true;
  S.stage.onFrame = frame;
  const view = () => (isAsm(S.view) ? cur()?.asm : S.view === 'plates' ? cur()?.plv : null), changed = () => (isAsm(S.view) ? S.asmUI?.syncTools() : S.plUI?.tools?.sync());
  S.measure = new Measure({ stage: S.stage, view, changed,
    before: () => {      // nothing may move while it is measured, and a pulled-apart model would give wrong distances
      S.check.toggle(false);
      S.playing = S.printing = false; setPlaying('play', false); closePopover(); setSheet(false);
      const a = cur()?.asm;
      if (isAsm(S.view) && a) { a.select(S.selInst = null); if (a.opts.explode > 0) { a.setOption('explode', 0); toast('Explode is off while you measure.'); } S.asmUI.update(true); }
    } });
  const turn = async (m, stay = false) => { S.check.toggle(false); await S.impUI.turn(m); S.check.toggle(true); if (stay) S.check.setTurning(true); };
  const QUARTER = [[1, 0, 0, 0, 0, 1, 0, -1, 0], [0, 0, -1, 0, 1, 0, 1, 0, 0], [0, 1, 0, -1, 0, 0, 0, 0, 1]];
  S.check = new PrintCheck({ stage: S.stage, view, changed, turn: { can: () => S.impUI.canTurn(), on: () => !!S.impUI.current?.turn, by: (n) => turn(layDown(n)), quarter: (k) => turn(QUARTER[k], true), canBack: () => !!S.impUI.current?.turns?.length, back: () => turn('back', true), reset: () => turn(null) },
    before: () => {
      S.measure.toggle(false);
      S.playing = S.printing = false; setPlaying('play', false); closePopover(); setSheet(false);
      const a = cur()?.asm;
      if (isAsm(S.view) && a) { a.select(S.selInst = null); if (a.opts.explode > 0) a.setOption('explode', 0); S.asmUI.update(true); }
      else { cur().plv.setLayerMM(null); S.plUI.sync(); }
    } });
  S.stage.onRender = () => { drawLabels(); S.measure.draw(); S.check.draw(); turnCube(S.stage.view()); };
  mountCube(lookFrom);
  bindSheet();
  S.stage.onUserCamera = () => { const a = cur()?.asm; if (a && a.autoCam && isAsm(S.view)) { a.autoCam = false; S.asmUI?.syncTools(); } };
  if (!EMBED) { bindPointer(); if (isTouch()) gestureHint(); }
  let rz = 0;
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { const a = cur()?.asm; if (a?.tl) { a.refreshCams(); if (isAsm(S.view) && a.autoCam) a.applyCamera(); } }, 120); }).observe($('#stage'));
  window.addEventListener('keydown', onKey);
}

/** turn the camera to a standard view; an opened model is framed again too */
function lookFrom(az, el) {
  const a = cur()?.asm;
  if (isAsm(S.view) && a) { a.autoCam = false; S.asmUI?.syncTools(); if (S.mem && a.fit({ az, el })) return; }
  S.stage.setView({ ...S.stage.view(), az, el }, 0.45);
}

/** once per browser, on touch screens: how to move the model */
function gestureHint() {
  try { if (localStorage.getItem('viewer.hinted')) return; localStorage.setItem('viewer.hinted', '1'); } catch { return; }
  toast('Drag to turn, pinch to zoom.', { ms: 4000 });
}

/** the version switch in the header, from an index */
function setModes(idx) {
  const keys = Object.keys(idx.modes);
  const seg = $('#modeSeg');
  seg.replaceChildren(...keys.map((k) => h('button', { 'data-mode': k, role: 'radio', 'aria-checked': 'false', title: idx.modes[k].label, onclick: () => setMode(k, S.view) },
    idx.modes[k].short || idx.modes[k].label)));
  $('#variant').hidden = keys.length < 2;
}

let chromeBound = false;
function bindChrome() {
  if (chromeBound) return;
  chromeBound = true;
  for (const b of $$('button[data-view]')) b.addEventListener('click', () => setView(b.dataset.view));
  $('#btnHelp').addEventListener('click', () => $('#help').showModal());
  $('#btnSteps').addEventListener('click', () => setDrawer(!document.body.classList.contains('drawer-open')));
  $('#scrim').addEventListener('click', () => setDrawer(false));
}

/** show a file the person opened: replaces the built-in data for this page until they reload or go back from My files */
async function install(data, info) {
  S.measure?.toggle(false); S.check?.toggle(false);
  if (S.check && S.info !== info) { S.check.angle = ANGLE; S.check.wall = THIN; }      // a looser limit was meant for the other file
  S.info = info;
  for (const d of Object.values(S.data)) { d.asm?.setActive(false); d.plv?.setActive(false); d.dmv?.setActive(false); d.asm?.dispose(); d.plv?.dispose(); d.dmv?.dispose(); }
  clearMeshes(); disposeGeometry();
  S.stage.resetSpeed();
  S.asmUI = null; S.demoUI = null;
  bindStage();
  S.data = {}; S.mode = null; S.view = null; S.selInst = null; S.options = {}; S.pkg = null; S.plate = 'all';
  S.mem = data; S.index = data.index; S.base = 'mem';
  putMeshes(data.meshes, 'mem/mem/plates.vpk.gz');
  document.title = `${data.index.title}: opened file`;
  $('#title').textContent = data.index.title;
  const pr = S.impUI.printer() || data.card.printer;
  $('#subtitle').replaceChildren(h('button', { class: 'linkb', type: 'button', ...tip(pr ? 'Change the printer' : 'Pick a printer to check the bed fit'), onclick: () => S.impUI.pickPrinter() },
    pr ? `for ${pr.name}` : 'printer not known: pick one'));
  setModes(data.index);
  const label = (v, text) => $$(`button[data-view=${v}]`).forEach((b) => { const sp = b.querySelector('span'); (sp || b).textContent = text; });
  label('assembly', data.man?.model ? 'Model' : 'Assembly');
  label('checks', 'File');
  $$('button[data-view=plates]').forEach((b) => { b.hidden = !data.plates.packages.length || (!data.plates.bed[0] && data.plates.packages[0].plates.length < 2); });      // one plate on no known bed shows nothing the model does not
  document.body.classList.toggle('model', !!data.man?.model);
  document.body.classList.toggle('lone', !!data.man?.model && (data.plates.packages[0]?.plates.length ?? 0) < 2 && (!pr || pr.source === 'chosen'));      // nothing to switch between: a phone shows no tabs
  $('#loading').hidden = true;
  await setMode('A', data.man ? 'assembly' : 'checks', { first: false });
  if (data.card.warnings.length) toast(`${data.card.warnings.length} warning${data.card.warnings.length > 1 ? 's' : ''} about this file: see the File tab.`, { action: { label: 'Show', run: () => setView('checks') } });
}

const cur = () => S.data[S.mode];

/** read #v=assembly&m=A&s=<step>&pk=<package>&pl=<plate> and go there */
async function applyHash(first) {
  const p = new URLSearchParams(location.hash.slice(1));
  const keys = Object.keys(S.index.modes);
  const mode = keys.includes(p.get('m')) ? p.get('m') : S.mode || keys[0];
  const view = ['assembly', 'disassembly', 'demo', 'plates', 'checks'].includes(p.get('v')) ? p.get('v') : S.view || 'assembly';
  S.pkg = p.get('pk') || S.pkg;
  // o=ring_screws.0,safety_pins.1 : build options that differ from the default
  const o = {};
  for (const part of (p.get('o') || '').split(',')) { const m = /^([a-z][a-z0-9_]*)\.([01])$/.exec(part); if (m) o[m[1]] = m[2] === '1'; }
  const optsChanged = JSON.stringify(o) !== JSON.stringify(S.options);
  S.options = o;
  if (optsChanged && cur()?.asm?.tl) cur().asm.setOption('options', S.options);
  S.plate = p.get('pl') ? (p.get('pl') === 'all' ? 'all' : +p.get('pl') || 'all') : S.plate;
  await setMode(mode, view, { step: p.get('s'), first });
  applyViewParams(p);
}

/** hide=, fade= (what the person hid), xr / gh / ed (x-ray, next-step preview, outlines) and cam= (az,el,dist,x,y,z) from a shared link */
function applyViewParams(p) {
  const a = cur()?.asm;
  if (!a || !isAsm(S.view)) return;
  if (p.has('hide') || p.has('fade')) a.restoreVis(p);
  for (const [k, opt] of [['xr', 'xray'], ['gh', 'ghost'], ['ed', 'edges']]) if (p.has(k)) a.setOption(opt, p.get(k) === '1');
  const c = (p.get('cam') || '').split(',').map(Number);
  if (c.length === 6 && c.every(Number.isFinite)) { a.autoCam = false; S.stage.setView({ az: c[0], el: c[1], dist: c[2], target: c.slice(3) }, 0); S.asmUI?.syncTools(); }
}

const visKey = (k) => `viewer.vis.${S.index.project}.${k}`;
function saveVis(k, a) {
  try { const v = a.vis.serialize(); if (v) sessionStorage.setItem(visKey(k), v); else sessionStorage.removeItem(visKey(k)); } catch { /* storage off: the state just does not survive a reload */ }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// modes and views
// ---------------------------------------------------------------------------------------------------------------------------------
async function loadMode(k) {
  if (S.data[k]?.ready) return S.data[k];
  if (!S.data[k]) S.data[k] = {};
  const d = S.data[k];
  d.ready = d.ready || (async () => {
    const dir = S.base + '/' + S.index.modes[k].dir;
    const mi = S.index.modes[k];
    const [man, plates] = S.mem ? [S.mem.man, S.mem.plates] : await Promise.all([mi.manifest ? getJson(S.base + '/' + mi.manifest) : null, getJson(S.base + '/' + mi.plates)]);
    if (!plates || (mi.manifest && !man)) throw new Error(`the data for ${mi.label} is missing (run tools/build_viewer.py)`);
    d.man = man; d.plates = plates; d.dir = dir;
    if (man) {
      d.asm = new AssemblyView(S.stage, man, dir);
      d.asm.opts.options = S.options;
      try { const raw = sessionStorage.getItem(visKey(k)); if (raw) d.asm.vis.restore(raw, man.instances.map((i) => i.id)); } catch { /* none saved */ }
      d.asm.onVis = () => {
        saveVis(k, d.asm);
        if (S.mode === k && cur()?.asm === d.asm && isAsm(S.view)) S.asmUI?.visChanged();
      };
      const lp = d.asm.load((n, tot) => { if (S.mode === k) progress(n / tot, `Loading parts ${n} / ${tot}`); });
      d.first = lp.first; d.all = lp.all;
      d.all.then(() => { if (S.mode === k) progress(null); mark('all_' + k); }).catch((e) => meshError(e, k));
    }
    d.plv = new PlatesView(S.stage, plates, man, dir);
    if (man?.demo) d.dmv = new DemoView(S.stage, man);
    return d;
  })();
  try { return await d.ready; } catch (e) { delete S.data[k]; throw e; }
}

function meshError(e, k) {
  console.error(e);
  toast(`Some parts did not load: ${e.message}`, { kind: 'error', action: { label: 'Try again', run: () => { delete S.data[k]; S.mode = null; setMode(k, S.view); } } });
}

async function setMode(k, view = S.view || 'assembly', { step = null, first = false } = {}) {
  const switching = S.mode !== k;
  if (switching) {
    S.playing = S.printing = false;
    if (!S.data[k]?.man && !S.data[k]?.plates) overlay(`Loading ${S.index.modes[k].label}…`);
    let d;
    try { d = await loadMode(k); } catch (e) {
      overlay(`Could not load ${S.index.modes[k].label}: ${e.message}`, { error: true, retry: () => setMode(k, view, { step }) });
      return;
    }
    const prev = cur();
    if (prev?.asm?.vis.any) {      // what was hidden or faded belongs to one version of the design: start the next one clean
      prev.asm.vis.reset();
      saveVis(S.mode, prev.asm);
      toast(`Hidden and faded parts were reset for ${S.index.modes[k].label}.`);
    }
    const keepStep = prev?.asm && isAsm(S.view) ? prev.asm.step?.id : null;
    if (prev) { prev.asm?.setActive(false); prev.plv?.setActive(false); prev.dmv?.setActive(false); }
    S.mode = k;
    $$('#modeSeg button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === k)));
    S.view = null;
    $$('button[data-view=disassembly]').forEach((b) => { b.hidden = !d.man?.disassembly; });
    $$('button[data-view=demo]').forEach((b) => {
      b.hidden = !d.man?.demo;
      const sp = b.querySelector('span');
      (sp || b).textContent = d.man?.demo?.tab_label || 'Demo';
    });
    step = step || keepStep;
    if (d.asm) {
      d.asm.opts = { ...d.asm.opts, ...(prev?.asm ? { xray: prev.asm.opts.xray, ghost: prev.asm.opts.ghost, edges: prev.asm.opts.edges, vars: prev.asm.opts.vars } : {}) };
      if (d.asm.opts.options !== S.options && d.asm.tl) d.asm.setOption('options', S.options); else d.asm.opts.options = S.options;
      await (d.first || Promise.resolve());
      mark('first_step');
    }
    overlay(null);
    if (first) setTimeout(prefetchOthers, 1500);
  }
  if (view === 'disassembly' && !cur().man?.disassembly) view = 'assembly';
  if (view === 'demo' && !cur().man?.demo) view = 'assembly';
  if (!cur().man && view !== 'plates' && view !== 'checks') view = 'plates';
  if (view === 'plates' && !cur().plates.packages.length) view = cur().man ? 'assembly' : 'checks';
  await setView(view, true);
  if (step && isAsm(S.view)) {
    const a = cur().asm, i = a.tl.steps.findIndex((s) => s.id === step);
    if (i >= 0) { a.seekStep(i); a.applyCamera(); S.asmUI.update(true); }
  }
}

/** after the first view is up: fetch the other modes' manifests and meshes in the background, so switching is instant */
function prefetchOthers() {
  for (const k of Object.keys(S.index.modes)) if (k !== S.mode) loadMode(k).catch(() => {});
}

async function setView(v, force) {
  if (!force && S.view === v) return;
  const d = cur();
  S.measure?.toggle(false); S.check?.toggle(false);
  S.view = v;
  S.playing = S.printing = false;
  closePopover();
  setDrawer(false);
  setSheet(false);
  document.body.dataset.view = v;
  $$('button[data-view]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.view === v)));
  if (isAsm(v) && d.asm) { if (d.asm.seq !== v) S.selInst = null; d.asm.setSequence(v); }
  d.asm?.setActive(isAsm(v));
  d.plv.setActive(v === 'plates');
  d.dmv?.setActive(v === 'demo');
  $('#checksView').hidden = v !== 'checks';
  $('#labels').replaceChildren();
  if (!isAsm(v)) $('#vishud')?.replaceChildren();
  if (isAsm(v)) {
    S.asmUI = new AssemblyUI(ctx(), d.asm, d.man);
    S.asmUI.mount();
    d.asm.apply();
    d.asm.applyCamera();
  } else if (v === 'demo' && d.dmv) {
    S.demoUI = new DemoUI(ctx(), d.dmv, d.man);
    await d.dmv.ensureBuilt();
    d.dmv.setActive(true);
    S.demoUI.mount();
    d.dmv.fit(0);
  } else if (v === 'plates') {
    S.plUI = new PlatesUI(ctx(), d.plv, d.plates, d.man);
    if (!d.plates.packages.some((p) => p.id === S.pkg)) S.pkg = (d.plates.packages.find((p) => p.id === d.plates.default) || d.plates.packages[0]).id;
    S.plUI.mount();
    d.platesLoad = d.platesLoad || d.plv.loadMeshes((n, tot) => { if (S.view === 'plates') progress(n / tot, `Loading plates ${n} / ${tot}`); });
    d.platesLoad.then(() => progress(null)).catch((e) => toast('Plates did not load: ' + e.message, { kind: 'error', action: { label: 'Try again', run: () => { d.platesLoad = null; setView('plates', true); } } }));
    await showPlates();
  } else {
    if (S.mem) S.impUI.renderCard(); else renderChecks(d.man, d.plates, S.index);
    $('#left').replaceChildren();
    $('#right').replaceChildren();
    dock();
    toolbar([]);
  }
  writeHash();
}

async function showPlates() {
  const d = cur();
  if (S.plate !== 'all' && !d.plates.packages.find((p) => p.id === S.pkg)?.plates[S.plate - 1]) S.plate = 'all';
  S.plUI.buildLeft();
  d.plv.setLayerMM(null);
  const view = await d.plv.show(S.pkg, S.plate);
  S.stage.setView(view, S.platesShown ? 0.4 : 0);
  S.platesShown = true;
  S.plUI.buildRight();
  S.plUI.sync();
  writeHash();
}

/** Print check looks at parts as they are printed: in an assembly they are not, so it goes to the plates */
async function startCheck() {
  if (isAsm(S.view) && !S.asmUI.single) {
    if (!cur().plates.packages.length) { toast('Print check needs the parts as they are printed, and this file has no plates.'); return; }
    await setView('plates');
  }
  S.check.toggle();
}

function ctx() {
  return {
    S, lookFrom, setView, pickPrinter: () => S.impUI.pickPrinter(), stage: S.stage, index: S.index, writeHash, togglePlay, screenshot, measure: S.measure, check: S.check, startCheck, hasPlates: () => !!cur().plates.packages.length, showPlates, copyLink,
    stepOfPart: (part) => cur().asm?.stepOfPart(part) ?? -1,
    gotoAssemblyPart: async (part, step) => {
      await setView('assembly');
      const a = cur().asm;
      a.seekStep(step, 'end');
      S.selInst = [...a.tl.steps[step].targets].find((t) => a.instById.get(t).part === part) || null;
      a.select(S.selInst);
      S.asmUI.update(true);
    },
  };
}

function writeHash() {
  const p = new URLSearchParams({ v: S.view, m: S.mode });
  const a = cur()?.asm;
  if (isAsm(S.view) && a?.step) p.set('s', a.step.id);
  if (S.view === 'plates') { p.set('pk', S.pkg); p.set('pl', S.plate); }
  const man = cur()?.man;
  if (man?.options?.length) {
    const changed = man.options.filter((o) => typeof S.options[o.id] === 'boolean' && S.options[o.id] !== !!o.default);
    if (changed.length) p.set('o', changed.map((o) => `${o.id}.${S.options[o.id] ? 1 : 0}`).join(','));
  }
  // what the person hid or faded is NOT written into the address bar: it lives in the tab's session storage (it survives a reload) and goes
  // into a link only through Copy link, so an ordinary URL never opens with parts missing
  S.lastHash = p.toString();
  if (location.hash.slice(1) !== S.lastHash) history.replaceState(null, '', '#' + S.lastHash);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// playback (called by the stage only while something moves)
// ---------------------------------------------------------------------------------------------------------------------------------
function frame(dt) {
  const d = cur();
  if (!d) return false;
  const easing = isAsm(S.view) && d.asm ? d.asm.tick(dt) : false;     // the 120 ms ease of a hide or fade
  if (isAsm(S.view) && S.playing && d.asm) {
    const a = d.asm;
    a.setT(a.T + dt * S.speed);
    if (a.T >= a.total - 1e-6) { S.playing = false; setPlaying('play', false); }
    S.asmUI.update(false);
    return S.playing || easing;
  }
  if (easing) return true;
  if (S.view === 'demo' && d.dmv) return d.dmv.tick(dt);
  if (S.view === 'plates' && S.printing) {
    const p = d.plv;
    let z = (p.layerMM ?? 0) + dt * Math.max(2, p.maxZ / 14) * S.speed;
    if (z >= p.maxZ) { z = p.maxZ; S.printing = false; }
    p.setLayerMM(z);
    S.plUI.sync();
    return S.printing;
  }
  return false;
}

function togglePlay() {
  const d = cur();
  if (S.view === 'plates') {
    S.printing = !S.printing;
    if (S.printing && (d.plv.layerMM == null || d.plv.layerMM >= d.plv.maxZ)) d.plv.setLayerMM(0);
    S.plUI.sync();
  } else if (isAsm(S.view)) {
    const a = d.asm;
    if (!S.playing && a.T >= a.total - 1e-3) a.seekStep(0);
    S.playing = !S.playing;
    if (S.playing) { a.autoCam = true; S.asmUI.syncTools(); }
    setPlaying('play', S.playing);
  }
  S.stage.request();
}

// ---------------------------------------------------------------------------------------------------------------------------------
// labels (post-print callouts), pointer, keyboard, screenshot
// ---------------------------------------------------------------------------------------------------------------------------------
function drawLabels() {
  const host = $('#labels');
  const a = cur()?.asm;
  const ls = isAsm(S.view) && a ? a.screenLabels() : [];
  while (host.children.length > ls.length) host.lastChild.remove();
  ls.forEach((l, i) => {
    let el = host.children[i];
    if (!el) { el = h('div', { class: 'callout' }, h('span')); host.append(el); }
    el.className = 'callout ' + l.kind + (l.active ? ' active' : '');
    if (el.firstChild.textContent !== l.text) el.firstChild.textContent = l.text;
    el.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px)`;
  });
}

function bindPointer() {
  const cv = $('#stage');
  let down = null, pending = false, ev = null;
  const ndc = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -(((e.clientY - r.top) / r.height) * 2 - 1) }; };
  let last = null;        // the previous click: two on the same part focus it (double-click, or tap twice)
  cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, button: e.button }; closePopover(); S.asmUI?.vis.closeMenu(); });
  cv.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) { down = null; return; }
    const btn = down.button;
    down = null;
    const d = cur();
    if (btn === 2) {       // a right-click that did not drag (a drag pans): the part menu, on a mouse
      if (isAsm(S.view) && e.pointerType === 'mouse') { const id = d.asm.pick(ndc(e), { through: true }); if (id) S.asmUI.vis.openMenu(id, e.clientX, e.clientY); }
      return;
    }
    if (btn !== 0) return;
    if (S.measure.on) { S.measure.tap(e.clientX, e.clientY); return; }
    if (S.check.on) { S.check.tap(ndc(e)); return; }
    if (isAsm(S.view)) {
      // a faded part is not in the way of a click; hold Alt to click through to it
      const id = d.asm.pick(ndc(e), { through: e.altKey });
      const now = performance.now();
      if (id && last && last.id === id && now - last.t < 380 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 14) {
        last = null;
        S.selInst = id; d.asm.select(id); S.asmUI.update(true);
        d.asm.focus(id); S.asmUI.syncTools();
        return;
      }
      if (!id && !S.selInst && last && !last.id && now - last.t < 380 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 24) { last = null; d.asm.fit(); S.asmUI.syncTools(); return; }
      last = { id, t: now, x: e.clientX, y: e.clientY };
      S.selInst = id; d.asm.select(S.selInst); S.asmUI.update(true);
    }
    else if (S.view === 'plates') { const o = d.plv.pick(ndc(e)); if (o) S.plUI.select(o); else { d.plv.select(null); S.plUI.buildRight(); } }
  });
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    ev = e;
    if (pending || down) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const tip = $('#tip'), d = cur();
      let text = null;
      if (S.measure.on) text = S.measure.hover(ev.clientX, ev.clientY);
      else if (isAsm(S.view) && d?.asm) {
        const id = d.asm.pick(ndc(ev));
        if (id) { const i = d.asm.instById.get(id), p = d.man.parts[i.part]; const nm = i.label || p?.title || i.part; text = nm + (p?.kind === 'hardware' && !/\bbought\b/i.test(nm) ? ' (bought part)' : ''); }
      } else if (S.view === 'plates' && d?.plv) {
        const o = d.plv.pick(ndc(ev));
        d.plv.highlight(o);
        if (o) text = `${o.part.title || o.it.part}, ${o.it.name}`;
      }
      if (text) { const r = cv.getBoundingClientRect(); tip.hidden = false; tip.textContent = text; tip.style.left = Math.min(r.width - 240, ev.clientX - r.left + 14) + 'px'; tip.style.top = ev.clientY - r.top + 16 + 'px'; } else tip.hidden = true;
    });
  });
  cv.addEventListener('pointerleave', () => { $('#tip').hidden = true; });
}

const isTyping = (t) => t instanceof Element && t.matches('input[type=text], input[type=search], textarea, [contenteditable=true]');

function onKey(e) {
  if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'o') { e.preventDefault(); $('#btnOpen').click(); return; }
  if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'z' && S.measure?.on && !isTyping(e.target)) { e.preventDefault(); S.measure.undo(); return; }
  // undo / redo of hide and fade: before the modifier early-return below, and never while typing in a field or with the help open
  if ((e.metaKey || e.ctrlKey) && !e.altKey && !isTyping(e.target) && !$('#help').open && isAsm(S.view) && S.asmUI) {
    const z = e.key.toLowerCase();
    if (z === 'z' || (z === 'y' && e.ctrlKey)) { e.preventDefault(); if (z === 'y' || e.shiftKey) S.asmUI.vis.redo(); else S.asmUI.vis.undo(); return; }
  }
  if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey || $('#help').open) return;
  const k = e.key.toLowerCase(), d = cur();
  if (!d) return;
  const onControl = e.target instanceof Element && e.target.matches('button, select, input, [role=slider]');
  if (k === ' ' && !onControl) {
    e.preventDefault();
    if (S.view === 'demo' && S.demoUI) {
      if (d.man?.demo?.kind === 'spin_launcher') S.demoUI.launch();
      else S.demoUI.toggleSweep();
    } else togglePlay();
  }
  else if (k === 'r' && S.view === 'demo' && S.demoUI) {
    if (d.man?.demo?.kind === 'spin_launcher') S.demoUI.reset();
    else S.demoUI.resetMechanism();
  }
  else if (k === 'f' && S.view === 'demo' && d.dmv) d.dmv.fit();
  else if (k === 'arrowright' && isAsm(S.view) && !e.target.matches('input, select')) S.asmUI.stepBy(1);
  else if (k === 'arrowleft' && isAsm(S.view) && !e.target.matches('input, select')) S.asmUI.stepBy(-1);
  else if (/^[1-5]$/.test(k)) { const tab = $$('nav.tabs [data-view]').filter((b) => !b.hidden)[+k - 1]; if (tab && (d.man || tab.dataset.view !== 'assembly')) setView(tab.dataset.view); }
  else if (/^[a-d]$/.test(k) && S.index.modes[k.toUpperCase()]) setMode(k.toUpperCase(), S.view);
  else if (k === 'x' && isAsm(S.view)) { d.asm.setOption('xray', !d.asm.opts.xray); S.asmUI.syncTools(); }
  else if (k === 'g' && isAsm(S.view)) { d.asm.setOption('ghost', !d.asm.opts.ghost); S.asmUI.syncTools(); }
  else if (k === 'e' && isAsm(S.view)) { d.asm.setOption('explode', d.asm.opts.explode > 0 ? 0 : 1); S.asmUI.syncTools(); }
  else if (k === 'h' && isAsm(S.view)) { if (e.shiftKey) S.asmUI.vis.showAll(); else S.asmUI.vis.toggleKey('hide'); }
  else if (k === 't' && isAsm(S.view)) S.asmUI.vis.toggleKey('fade');
  else if (k === 'i' && isAsm(S.view)) S.asmUI.vis.isolate();
  else if (k === 'z' && isAsm(S.view)) S.asmUI.vis.focus();
  else if (k === 'f' && isAsm(S.view)) { d.asm.fit(); S.asmUI.syncTools(); }
  else if (k === 's') screenshot();
  else if (k === 'm' && (isAsm(S.view) || S.view === 'plates')) S.measure.toggle();
  else if (k === 'p' && (isAsm(S.view) || S.view === 'plates')) startCheck();
  else if (k === 'escape') {
    if ($('.popover')) closePopover();
    else if (S.measure.on) S.measure.back();
    else if (S.check.on) S.check.back();
    else if (isAsm(S.view) && S.selInst) S.asmUI.vis.deselect();
    setDrawer(false);
  }
  else if (e.key === '?') $('#help').showModal();
}

/** copy a link that reopens this exact view: step, options, what is hidden or faded, x-ray / outline flags and the camera */
async function copyLink() {
  const a = cur()?.asm;
  if (!a || !isAsm(S.view)) { writeHash(); }
  else {
    const p = new URLSearchParams(S.lastHash || '');
    for (const k of ['hide', 'fade']) p.delete(k);
    for (const [k, v] of new URLSearchParams(a.vis.serialize())) p.set(k, v);
    p.set('xr', a.opts.xray ? '1' : '0'); p.set('gh', a.opts.ghost ? '1' : '0'); p.set('ed', a.opts.edges ? '1' : '0');
    const v = S.stage.view();
    p.set('cam', [v.az, v.el, v.dist, ...v.target].map((x) => +x.toFixed(1)).join(','));
    S.lastHash = S.lastHash || '';
    history.replaceState(null, '', '#' + p.toString());
    S.lastHash = p.toString();
  }
  const url = location.href;
  const own = new URLSearchParams(location.search).has('file');      // My files live in this browser: say so before someone sends the link
  try { await navigator.clipboard.writeText(url); toast(own ? 'Link copied. It opens only in this browser: your file was never uploaded.' : 'Link copied'); }
  catch { toast('The link is in the address bar: copy it from there.'); }
}

function screenshot() {
  const url = S.stage.snapshot(S.measure.on ? (g, k) => S.measure.paint(g, k) : null);
  const a = cur()?.asm;
  const el = h('a', { href: url, download: `${S.index.project}-${S.mode}-${S.view}${isAsm(S.view) && a?.step ? '-' + a.step.id : ''}.png` });
  document.body.append(el); el.click(); el.remove();
  toast('Picture saved');
}

window.__viewer = S;      // for debugging in the console: __viewer.marks holds load timings (ms since page start)
boot().catch((err) => { console.error(err); overlay('Something went wrong: ' + err.message, { error: true, retry: () => location.reload() }); });
