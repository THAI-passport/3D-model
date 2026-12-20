// main.js - the controller: boots the page, owns the state (S), switches modes and views, runs playback, keyboard and the URL hash.
// Views (views/*) draw; panels (ui/*) build the DOM; core/* fetch and parse. See tools/viewer/AGENTS.md for the map.
import { $, $$, h } from './core/dom.js';
import { findData, getJson, setBuild } from './core/data.js';
import { Stage } from './stage.js';
import { AssemblyView } from './views/assembly.js';
import { PlatesView } from './views/plates.js';
import { AssemblyUI } from './ui/assembly.js';
import { PlatesUI } from './ui/plates.js';
import { renderChecks } from './ui/checks.js';
import { overlay, progress, toast, setDrawer, closePopover, setPlaying, dock, toolbar } from './ui/shell.js';

const S = {
  stage: null, index: null, base: '', mode: null, view: null,
  data: {},            // mode -> {man, plates, asm, plv}
  asmUI: null, plUI: null,
  playing: false, printing: false, speed: 1, selInst: null, pkg: null, plate: 'all',
  options: {},         // build options the user changed from their defaults: {id: bool} (manifest.options)
  t0: performance.now(), marks: {},
};
const isAsm = (v) => v === 'assembly' || v === 'disassembly';      // the two sequences share one view and one UI
const mark = (k) => { if (!(k in S.marks)) S.marks[k] = Math.round(performance.now() - S.t0); };

// ---------------------------------------------------------------------------------------------------------------------------------
// boot
// ---------------------------------------------------------------------------------------------------------------------------------
async function boot() {
  S.stage = new Stage($('#stage'));
  overlay('Loading…');
  const found = await findData();
  if (!found) {
    overlay(null);
    $('#loading').hidden = false;
    $('#loading').replaceChildren(h('div', { class: 'empty' }, h('h1', {}, 'No viewer data found'),
      h('p', {}, 'Build it with ', h('code', {}, 'python3 tools/build_viewer.py projects/<name>'), ', then open ', h('code', {}, 'tools/viewer.sh <name>'), '.')));
    return;
  }
  S.base = found.base;
  S.index = found.idx;
  setBuild(found.idx.build);
  document.title = found.idx.title + ': assembly viewer';
  $('#title').textContent = found.idx.title;
  $('#subtitle').textContent = found.idx.printer ? `for ${found.idx.printer.replace(/_/g, ' ').toUpperCase()}` : '';
  mark('index');
  const keys = Object.keys(found.idx.modes);
  const seg = $('#modeSeg');
  seg.replaceChildren(...keys.map((k) => h('button', { 'data-mode': k, role: 'radio', 'aria-checked': 'false', title: found.idx.modes[k].label, onclick: () => setMode(k, S.view) },
    found.idx.modes[k].short || found.idx.modes[k].label)));
  $('#variant').hidden = keys.length < 2;
  for (const b of $$('[data-view]')) b.addEventListener('click', () => setView(b.dataset.view));
  $('#btnHelp').addEventListener('click', () => $('#help').showModal());
  $('#btnSteps').addEventListener('click', () => setDrawer(!document.body.classList.contains('drawer-open')));
  $('#scrim').addEventListener('click', () => setDrawer(false));
  S.stage.onFrame = frame;
  S.stage.onRender = drawLabels;
  S.stage.onUserCamera = () => { const a = cur()?.asm; if (a && a.autoCam && isAsm(S.view)) { a.autoCam = false; S.asmUI?.syncTools(); } };
  bindPointer();
  let rz = 0;
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { const a = cur()?.asm; if (a?.tl) { a.refreshCams(); if (isAsm(S.view) && a.autoCam) a.applyCamera(); } }, 120); }).observe($('#stage'));
  window.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', () => { if (location.hash.slice(1) !== S.lastHash) applyHash(); });
  await applyHash(true);
}

const cur = () => S.data[S.mode];

/** read #v=assembly&m=A&s=<step>&pk=<package>&pl=<plate> and go there */
async function applyHash(first) {
  const p = new URLSearchParams(location.hash.slice(1));
  const keys = Object.keys(S.index.modes);
  const mode = keys.includes(p.get('m')) ? p.get('m') : S.mode || keys[0];
  const view = ['assembly', 'disassembly', 'plates', 'checks'].includes(p.get('v')) ? p.get('v') : S.view || 'assembly';
  S.pkg = p.get('pk') || S.pkg;
  // o=ring_screws.0,safety_pins.1 : build options that differ from the default
  const o = {};
  for (const part of (p.get('o') || '').split(',')) { const m = /^([a-z][a-z0-9_]*)\.([01])$/.exec(part); if (m) o[m[1]] = m[2] === '1'; }
  const optsChanged = JSON.stringify(o) !== JSON.stringify(S.options);
  S.options = o;
  if (optsChanged && cur()?.asm?.tl) cur().asm.setOption('options', S.options);
  S.plate = p.get('pl') ? (p.get('pl') === 'all' ? 'all' : +p.get('pl') || 'all') : S.plate;
  await setMode(mode, view, { step: p.get('s'), first });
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
    const [man, plates] = await Promise.all([mi.manifest ? getJson(S.base + '/' + mi.manifest) : null, getJson(S.base + '/' + mi.plates)]);
    if (!plates || (mi.manifest && !man)) throw new Error(`the data for ${mi.label} is missing (run tools/build_viewer.py)`);
    d.man = man; d.plates = plates; d.dir = dir;
    if (man) {
      d.asm = new AssemblyView(S.stage, man, dir);
      d.asm.opts.options = S.options;
      const lp = d.asm.load((n, tot) => { if (S.mode === k) progress(n / tot, `Loading parts ${n} / ${tot}`); });
      d.first = lp.first; d.all = lp.all;
      d.all.then(() => { if (S.mode === k) progress(null); mark('all_' + k); }).catch((e) => meshError(e, k));
    }
    d.plv = new PlatesView(S.stage, plates, man, dir);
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
    const keepStep = prev?.asm && isAsm(S.view) ? prev.asm.step?.id : null;
    if (prev) { prev.asm?.setActive(false); prev.plv?.setActive(false); }
    S.mode = k;
    $$('#modeSeg button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === k)));
    S.view = null;
    $$('[data-view=disassembly]').forEach((b) => { b.hidden = !d.man?.disassembly; });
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
  if (!cur().man && view !== 'plates' && view !== 'checks') view = 'plates';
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
  S.view = v;
  S.playing = S.printing = false;
  closePopover();
  setDrawer(false);
  document.body.dataset.view = v;
  $$('[data-view]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.view === v)));
  if (isAsm(v) && d.asm) { if (d.asm.seq !== v) S.selInst = null; d.asm.setSequence(v); }
  d.asm?.setActive(isAsm(v));
  d.plv.setActive(v === 'plates');
  $('#checksView').hidden = v !== 'checks';
  $('#labels').replaceChildren();
  if (isAsm(v)) {
    S.asmUI = new AssemblyUI(ctx(), d.asm, d.man);
    S.asmUI.mount();
    d.asm.apply();
    d.asm.applyCamera();
  } else if (v === 'plates') {
    S.plUI = new PlatesUI(ctx(), d.plv, d.plates, d.man);
    if (!d.plates.packages.some((p) => p.id === S.pkg)) S.pkg = (d.plates.packages.find((p) => p.id === d.plates.default) || d.plates.packages[0]).id;
    S.plUI.mount();
    d.platesLoad = d.platesLoad || d.plv.loadMeshes((n, tot) => { if (S.view === 'plates') progress(n / tot, `Loading plates ${n} / ${tot}`); });
    d.platesLoad.then(() => progress(null)).catch((e) => toast('Plates did not load: ' + e.message, { kind: 'error', action: { label: 'Try again', run: () => { d.platesLoad = null; setView('plates', true); } } }));
    await showPlates();
  } else {
    renderChecks(d.man, d.plates, S.index);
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

function ctx() {
  return {
    S, stage: S.stage, index: S.index, writeHash, togglePlay, screenshot, showPlates,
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
  S.lastHash = p.toString();
  if (location.hash.slice(1) !== S.lastHash) history.replaceState(null, '', '#' + S.lastHash);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// playback (called by the stage only while something moves)
// ---------------------------------------------------------------------------------------------------------------------------------
function frame(dt) {
  const d = cur();
  if (!d) return false;
  if (isAsm(S.view) && S.playing && d.asm) {
    const a = d.asm;
    a.setT(a.T + dt * S.speed);
    if (a.T >= a.total - 1e-6) { S.playing = false; setPlaying('play', false); }
    S.asmUI.update(false);
    return S.playing;
  }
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
  cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; closePopover(); });
  cv.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) { down = null; return; }
    down = null;
    const d = cur();
    if (isAsm(S.view)) { S.selInst = d.asm.pick(ndc(e)); d.asm.select(S.selInst); S.asmUI.update(true); }
    else if (S.view === 'plates') { const o = d.plv.pick(ndc(e)); if (o) S.plUI.select(o); else { d.plv.select(null); S.plUI.buildRight(); } }
  });
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    ev = e;
    if (pending || down) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const tip = $('#tip'), d = cur();
      let text = null;
      if (isAsm(S.view) && d?.asm) {
        const id = d.asm.pick(ndc(ev));
        if (id) { const i = d.asm.instById.get(id), p = d.man.parts[i.part]; text = (i.label || p?.title || i.part) + (p?.kind === 'hardware' ? ' (bought part)' : ''); }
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

function onKey(e) {
  if (e.target.matches('input[type=text], textarea') || e.metaKey || e.ctrlKey || e.altKey || $('#help').open) return;
  const k = e.key.toLowerCase(), d = cur();
  if (!d) return;
  const onControl = e.target.matches('button, select, input, [role=slider]');
  if (k === ' ' && !onControl) { e.preventDefault(); togglePlay(); }
  else if (k === 'arrowright' && isAsm(S.view) && !e.target.matches('input, select')) S.asmUI.stepBy(1);
  else if (k === 'arrowleft' && isAsm(S.view) && !e.target.matches('input, select')) S.asmUI.stepBy(-1);
  else if (/^[1-4]$/.test(k)) { const tab = $$('nav.tabs [data-view]').filter((b) => !b.hidden)[+k - 1]; if (tab && (d.man || tab.dataset.view !== 'assembly')) setView(tab.dataset.view); }
  else if (/^[a-f]$/.test(k) && k !== 'e' && S.index.modes[k.toUpperCase()]) setMode(k.toUpperCase(), S.view);
  else if (k === 'x' && isAsm(S.view)) { d.asm.setOption('xray', !d.asm.opts.xray); S.asmUI.syncTools(); }
  else if (k === 'g' && isAsm(S.view)) { d.asm.setOption('ghost', !d.asm.opts.ghost); S.asmUI.syncTools(); }
  else if (k === 'e' && isAsm(S.view)) { d.asm.setOption('explode', d.asm.opts.explode > 0 ? 0 : 1); S.asmUI.syncTools(); }
  else if (k === 's') screenshot();
  else if (k === 'escape') { closePopover(); setDrawer(false); }
  else if (e.key === '?') $('#help').showModal();
}

function screenshot() {
  const url = S.stage.snapshot();
  const a = cur()?.asm;
  const el = h('a', { href: url, download: `${S.index.project}-${S.mode}-${S.view}${isAsm(S.view) && a?.step ? '-' + a.step.id : ''}.png` });
  document.body.append(el); el.click(); el.remove();
  toast('Picture saved');
}

window.__viewer = S;      // for debugging in the console: __viewer.marks holds load timings (ms since page start)
boot().catch((err) => { console.error(err); overlay('Something went wrong: ' + err.message, { error: true, retry: () => location.reload() }); });
