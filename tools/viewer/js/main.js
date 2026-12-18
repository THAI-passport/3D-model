// main.js - boot, data loading, views, panels, playback, keyboard, URL state.
import { Stage } from './stage.js';
import { AssemblyView } from './assembly.js';
import { PlatesView } from './plates.js';

const $ = (s) => document.querySelector(s);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(kid));
  return e;
}
const fmt = (x, d = 1) => (x == null ? '–' : Number(x).toFixed(d));
const qs = new URLSearchParams(location.search);

const S = {
  stage: null, index: null, base: '', mode: null, view: null, man: {}, plates: {}, asm: null, plv: null,
  playing: false, speed: 1, last: 0, selInst: null, pkg: null, plate: 'all', printing: false, curStepId: null, hover: null,
  panelKey: '',
};

// ---------------------------------------------------------------------------------------------------------------------------------
// data
// ---------------------------------------------------------------------------------------------------------------------------------
async function tryJson(url) { try { const r = await fetch(url); return r.ok ? await r.json() : null; } catch { return null; } }

async function findData() {
  const cands = [];
  if (qs.get('data')) cands.push(qs.get('data'));
  if (qs.get('project')) cands.push(`../../projects/${qs.get('project')}/exports/viewer`);
  cands.push('./data');
  for (const c of cands) {
    const base = c.replace(/\/$/, '');
    const idx = await tryJson(base + '/index.json');
    if (idx) return { base, idx };
  }
  try {   // last resort for a static server that lists directories: first project that has viewer data
    const t = await (await fetch('../../projects/')).text();
    for (const m of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)) {
      const base = `../../projects/${decodeURIComponent(m[1])}/exports/viewer`;
      const idx = await tryJson(base + '/index.json');
      if (idx) return { base, idx };
    }
  } catch { /* ignore */ }
  return null;
}

function setLoading(text) {
  const el = $('#loading');
  if (text == null) { el.classList.add('done'); return; }
  el.classList.remove('done');
  $('#loadingText').textContent = text;
}

// ---------------------------------------------------------------------------------------------------------------------------------
// boot
// ---------------------------------------------------------------------------------------------------------------------------------
async function boot() {
  S.stage = new Stage($('#stage'));
  const found = await findData();
  if (!found) {
    $('#loadingText').innerHTML = '';
    $('#loadingText').append(h('div', { style: { maxWidth: '520px', textAlign: 'center' } },
      h('b', {}, 'No viewer data found.'), h('br'), 'Build it with ', h('code', {}, 'python3 tools/build_viewer.py projects/<name>'),
      ' and open this page with ', h('code', {}, '?project=<name>'), ' (or use ', h('code', {}, 'tools/viewer.sh <name>'), ').'));
    document.querySelector('.spin').remove();
    return;
  }
  S.base = found.base;
  S.index = found.idx;
  document.title = found.idx.title + ' – viewer';
  $('#title').textContent = found.idx.title;
  const hash = new URLSearchParams(location.hash.slice(1));
  const keys = Object.keys(found.idx.modes);
  const mode = keys.includes(hash.get('m')) ? hash.get('m') : keys[0];
  $('#modeSeg').append(...keys.map((k) => h('button', { 'data-mode': k, role: 'tab', onclick: () => setMode(k) }, found.idx.modes[k].label)));
  document.querySelectorAll('#viewSeg button').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#btnShot').addEventListener('click', screenshot);
  $('#btnHelp').addEventListener('click', () => $('#help').showModal());
  S.stage.onFrame = frame;
  S.stage.onUserCamera = () => { if (S.asm && S.asm.autoCam) { S.asm.autoCam = false; syncHud(); } };
  bindPointer();
  let rz = 0;
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (S.asm && S.asm.tl) { S.asm.cams = S.asm.tl.steps.map((s) => S.asm.stepCamera(s)); if (S.view === 'assembly' && S.asm.autoCam) S.asm.applyCamera(); } }, 120); }).observe($('#stage'));
  window.addEventListener('keydown', onKey);
  S.initial = { view: hash.get('v') || 'assembly', step: hash.get('s'), pkg: hash.get('pk'), plate: hash.get('pl') };
  await setMode(mode, S.initial.view);
}

async function setMode(k, view) {
  if (S.mode === k && S.asm) { if (view) await setView(view); return; }
  setLoading('Loading ' + S.index.modes[k].label + '…');
  S.playing = false;
  if (S.asm) S.asm.dispose();
  if (S.plv) S.plv.dispose();
  S.asm = S.plv = null;
  const dir = S.base + '/' + S.index.modes[k].dir;
  if (!S.man[k]) {
    const [m, p] = await Promise.all([tryJson(dir + '/manifest.json'), tryJson(dir + '/plates.json')]);
    if (!m || !p) { setLoading('Missing data for ' + k + ' (run tools/build_viewer.py)'); return; }
    S.man[k] = m; S.plates[k] = p;
  }
  S.mode = k;
  document.querySelectorAll('#modeSeg button').forEach((b) => b.setAttribute('aria-selected', b.dataset.mode === k));
  const man = S.man[k];
  S.asm = new AssemblyView(S.stage, man, dir);
  S.asm.autoCam = true;
  await S.asm.load((n, tot) => setLoading(`Loading meshes ${n}/${tot}…`));
  S.plv = new PlatesView(S.stage, S.plates[k], man, dir);
  S.pkg = (S.initial?.pkg && S.plates[k].packages.find((p) => p.id === S.initial.pkg)?.id) || S.pkg || (S.plates[k].packages.find((p) => p.id === 'print_a2l') || S.plates[k].packages[0]).id;
  if (!S.plates[k].packages.find((p) => p.id === S.pkg)) S.pkg = S.plates[k].packages[0].id;
  S.view = null;
  await setView(view || 'assembly', true);
  if (S.initial?.step) { const i = S.asm.tl.steps.findIndex((s) => s.id === S.initial.step); if (i >= 0) S.asm.seekStep(i); S.initial.step = null; }
  setLoading(null);
}

async function setView(v, force) {
  if (!force && S.view === v) return;
  S.view = v;
  document.querySelectorAll('#viewSeg button').forEach((b) => b.setAttribute('aria-selected', b.dataset.view === v));
  S.playing = false;
  S.asm.setActive(v === 'assembly');
  S.plv.setActive(v === 'plates');
  $('#checksView').hidden = v !== 'checks';
  $('#main').classList.toggle('checks', v === 'checks');
  $('#stage').style.visibility = v === 'checks' ? 'hidden' : '';
  S.panelKey = '';
  if (v === 'assembly') {
    buildAssemblyLeft(); buildAssemblyBar(); buildAssemblyHud();
    S.asm.apply(); S.asm.applyCamera();
    updateAssembly(true);
  } else if (v === 'plates') {
    await showPlates();
  } else {
    buildChecks();
    $('#left').replaceChildren(); $('#hud').replaceChildren(); $('#bar').replaceChildren(); $('#bar').style.display = 'none';
  }
  $('#bar').style.display = v === 'checks' ? 'none' : '';
  writeHash();
}

function writeHash() {
  const p = new URLSearchParams({ v: S.view, m: S.mode });
  if (S.view === 'assembly' && S.asm?.step) p.set('s', S.asm.step.id);
  if (S.view === 'plates') { p.set('pk', S.pkg); p.set('pl', S.plate); }
  history.replaceState(null, '', '#' + p.toString());
}

// ---------------------------------------------------------------------------------------------------------------------------------
// frame loop
// ---------------------------------------------------------------------------------------------------------------------------------
function frame(ms) {
  const dt = S.last ? Math.min(0.25, (ms - S.last) / 1000) : 0;
  S.last = ms;
  if (S.view === 'assembly' && S.playing && S.asm) {
    const a = S.asm;
    a.opts.tiltOverride = null;
    a.setT(a.T + dt * S.speed);
    if (a.T >= a.total - 1e-6) { S.playing = false; syncPlay(); }
    updateAssembly(false);
  } else if (S.view === 'plates' && S.printing && S.plv) {
    const maxZ = S.plv.maxZ;
    let z = (S.plv.layerMM ?? 0) + dt * Math.max(2, maxZ / 14) * S.speed;
    if (z >= maxZ) { z = maxZ; S.printing = false; }
    S.plv.setLayerMM(z);
    syncLayer();
  }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// assembly UI
// ---------------------------------------------------------------------------------------------------------------------------------
function stageLabel(man, id) { return man.stages[id] || id; }

function buildAssemblyLeft() {
  const a = S.asm, man = S.man[S.mode];
  const left = $('#left');
  left.replaceChildren();
  let prev = null, n = 0;
  const idx = new Map(a.tl.steps.map((s) => [s.id, s.index]));
  for (const st of man.steps) {
    if (st.stage !== prev) { left.append(h('div', { class: 'stage-h' }, stageLabel(man, st.stage))); prev = st.stage; }
    const on = idx.has(st.id);
    if (on) n++;
    const tags = [];
    if (st.optional) tags.push(h('span', { class: 'tag opt' }, 'optional'));
    if (st.warn) tags.push(h('span', { class: 'tag warn' }, 'design finding'));
    if ((st.derived || []).length) tags.push(h('span', { class: 'tag derived' }, 'derived pose'));
    const row = h('button', { class: 'step' + (on ? '' : ' off'), 'data-step': st.id, onclick: () => { if (on) { S.playing = false; syncPlay(); a.autoCam = true; syncHud(); a.seekStep(idx.get(st.id)); updateAssembly(true); } } },
      h('span', { class: 'n' }, on ? n : '–'),
      h('span', { class: 't' }, h('b', {}, st.title), h('span', {}, tags)));
    if (st.optional) {
      const cb = h('input', { type: 'checkbox', class: 'optbox', title: 'Include this optional step', onclick: (e) => e.stopPropagation(), onchange: (e) => { a.setOption('optional', { ...a.opts.optional, [st.id]: e.target.checked }); buildAssemblyLeft(); buildAssemblyBar(); updateAssembly(true); } });
      cb.checked = on;
      row.append(cb);
    }
    left.append(row);
  }
}

function buildAssemblyBar() {
  const a = S.asm, bar = $('#bar');
  bar.replaceChildren();
  const tick = h('div', { class: 'ticks' });
  a.tl.steps.forEach((s) => tick.append(h('i', { class: s.raw.optional ? 'opt' : '', style: { left: (s.t0 / a.total * 100) + '%' } })));
  const scrub = h('input', { type: 'range', min: 0, max: 1000, value: 0, id: 'scrub', 'aria-label': 'Timeline', oninput: (e) => { S.playing = false; syncPlay(); a.opts.tiltOverride = null; a.setT(e.target.value / 1000 * a.total); updateAssembly(false); } });
  bar.append(
    h('button', { title: 'Previous step (←)', onclick: () => stepBy(-1) }, '⏮'),
    h('button', { class: 'play primary', id: 'play', title: 'Play / pause (Space)', onclick: togglePlay }, '▶'),
    h('button', { title: 'Next step (→)', onclick: () => stepBy(1) }, '⏭'),
    h('div', { class: 'scrub' }, scrub, tick),
    h('span', { class: 'time', id: 'time' }, ''),
    h('select', { id: 'speed', title: 'Speed', onchange: (e) => { S.speed = parseFloat(e.target.value); } },
      ...[0.5, 1, 2, 4].map((v) => h('option', { value: v, selected: v === S.speed }, v + '×'))));
  syncPlay();
}

function syncPlay() { const b = $('#play'); if (b) b.textContent = S.playing ? '⏸' : '▶'; }
function togglePlay() {
  const a = S.asm;
  if (S.view === 'plates') { S.printing = !S.printing; if (S.printing && (S.plv.layerMM == null || S.plv.layerMM >= S.plv.maxZ)) S.plv.setLayerMM(0); syncLayer(); return; }
  if (S.view !== 'assembly') return;
  if (!S.playing && a.T >= a.total - 1e-3) a.seekStep(0);
  S.playing = !S.playing;
  if (S.playing) a.autoCam = true;
  syncPlay(); syncHud();
}
function stepBy(d) {
  const a = S.asm;
  S.playing = false; syncPlay();
  const cur = a.stepIndex;
  const withinStart = a.T - a.step.t0 > 0.3;
  const target = d < 0 && withinStart ? cur : cur + d;
  a.autoCam = true; syncHud();
  a.seekStep(Math.max(0, Math.min(a.tl.steps.length - 1, target)));
  updateAssembly(true);
}

function buildAssemblyHud() {
  const a = S.asm, hud = $('#hud');
  hud.replaceChildren();
  const tog = (id, label, key, get) => h('span', { class: 'tog', role: 'button', tabindex: 0, 'data-tog': id, 'aria-pressed': String(get()), onclick: () => flip(id), onkeydown: (e) => { if (e.key === 'Enter') flip(id); } }, label);
  const row = h('div', { class: 'chip-row' },
    tog('xray', 'X-ray', 'x', () => a.opts.xray), tog('ghost', 'Ghosts', 'g', () => a.opts.ghost),
    tog('edges', 'Edges', '', () => a.opts.edges), tog('auto', 'Auto camera', '', () => a.autoCam));
  const exp = h('div', { class: 'hudcard' }, h('label', {}, h('span', { class: 'lbl' }, 'Explode'),
    h('input', { type: 'range', min: 0, max: 1.5, step: 0.05, value: a.opts.explode, id: 'explode', oninput: (e) => { a.setOption('explode', parseFloat(e.target.value)); $('#explodeV').textContent = (+e.target.value).toFixed(2); } }),
    h('span', { class: 'val', id: 'explodeV' }, (+a.opts.explode).toFixed(2))));
  const sec = h('div', { class: 'hudcard' },
    h('label', {}, h('span', { class: 'lbl' }, 'Section'), h('input', { type: 'checkbox', id: 'secOn', onchange: (e) => setSection({ on: e.target.checked }) }),
      h('select', { id: 'secAxis', onchange: (e) => setSection({ axis: e.target.value }) }, ...['x', 'y', 'z'].map((v) => h('option', { value: v }, v.toUpperCase() + ' ≤'))),
      h('span', { class: 'val', id: 'secV' }, '0')),
    h('label', {}, h('span', { class: 'lbl' }), h('input', { type: 'range', min: -400, max: 700, step: 1, value: 0, id: 'secPos', oninput: (e) => setSection({ pos: +e.target.value }) })));
  const views = h('div', { class: 'chip-row' }, ...[['Iso', 38, 34], ['Top', 0, 89], ['Front', 0, 10], ['Side', 90, 10]].map(([n, az, el]) => h('span', { class: 'tog', role: 'button', tabindex: 0, onclick: () => { a.autoCam = false; syncHud(); const c = currentCam(); S.stage.setView({ ...c, az, el }); }, onkeydown: (e) => { if (e.key === 'Enter') e.target.click(); } }, n)));
  const more = h('div', { style: { display: S.hudMore ? 'flex' : 'none', flexDirection: 'column', gap: '8px' } }, exp, sec);
  const moreTog = h('span', { class: 'tog', role: 'button', tabindex: 0, 'aria-pressed': String(!!S.hudMore), onclick: (e) => { S.hudMore = !S.hudMore; more.style.display = S.hudMore ? 'flex' : 'none'; e.currentTarget.setAttribute('aria-pressed', String(S.hudMore)); }, onkeydown: (e) => { if (e.key === 'Enter') e.target.click(); } }, 'Explode / section');
  views.append(moreTog);
  hud.append(row, views, more);
}
function currentCam() {
  const c = S.stage.camera.position, t = S.stage.controls.target;
  const d = Math.hypot(c.x - t.x, c.y - t.y, c.z - t.z);
  return { target: [t.x, t.y, t.z], az: 0, el: 30, dist: d };
}
function setSection(p) {
  const a = S.asm;
  a.setOption('section', { ...a.opts.section, ...p });
  $('#secV').textContent = a.opts.section.pos;
}
function flip(id) {
  const a = S.asm;
  if (id === 'auto') { a.autoCam = !a.autoCam; if (a.autoCam) a.applyCamera(); } else a.setOption(id, !a.opts[id]);
  syncHud();
}
function syncHud() {
  const a = S.asm;
  if (!a) return;
  const map = { xray: a.opts.xray, ghost: a.opts.ghost, edges: a.opts.edges, auto: a.autoCam };
  document.querySelectorAll('[data-tog]').forEach((e) => e.setAttribute('aria-pressed', String(map[e.dataset.tog])));
}

function updateAssembly(force) {
  const a = S.asm;
  if (!a) return;
  const st = a.step;
  const sc = $('#scrub');
  if (sc && document.activeElement !== sc) sc.value = Math.round(a.T / a.total * 1000);
  const tm = $('#time');
  if (tm) tm.textContent = `${st.index + 1}/${a.tl.steps.length} · ${fmt(a.T)}/${fmt(a.total)} s`;
  const key = st.id + '|' + a.opts.tiltOverride + '|' + (S.selInst || '');
  if (force || key !== S.panelKey) {
    S.panelKey = key;
    document.querySelectorAll('.step').forEach((e) => {
      const cur = e.dataset.step === st.id;
      if (cur) { e.setAttribute('aria-current', 'step'); if (force || S.playing) e.scrollIntoView({ block: 'nearest' }); } else e.removeAttribute('aria-current');
      const i = a.tl.steps.findIndex((s) => s.id === e.dataset.step);
      e.classList.toggle('past', i >= 0 && i < st.index);
    });
    buildStepPanel();
    writeHash();
  }
}

function buildStepPanel() {
  const a = S.asm, man = S.man[S.mode], st = a.step, raw = st.raw, right = $('#right');
  right.replaceChildren();
  const insts = [...st.targets].map((id) => a.instById.get(id));
  const byPart = new Map();
  for (const i of insts) byPart.set(i.part, (byPart.get(i.part) || 0) + 1);
  const derived = insts.filter((i) => i.pose === 'DERIVED');
  right.append(
    h('div', {}, h('span', { class: 'stagepill' }, stageLabel(man, st.stage)), ' ', h('span', { class: 'muted' }, `step ${st.index + 1} of ${a.tl.steps.length}${raw.optional ? ' · optional' : ''}`)),
    h('div', { class: 'stepTitle' }, st.title),
    h('p', { style: { margin: '0 0 12px' } }, st.text));
  if (byPart.size || st.groupTargets.size) {
    const list = h('div', { class: 'parts' });
    for (const [pid, cnt] of byPart) {
      const p = man.parts[pid] || { title: pid, color: '#888', kind: 'printed' };
      list.append(h('div', { class: 'partrow' }, h('span', { class: 'sw' + (p.kind === 'hardware' ? ' hw' : ''), style: { background: p.color } }), h('span', {}, `${cnt > 1 ? cnt + ' × ' : ''}${p.title}`), p.kind === 'hardware' ? h('span', { class: 'tag' }, 'not printed') : null));
    }
    if (st.groupTargets.size) list.append(h('div', { class: 'partrow muted' }, '… and the assembled ' + [...st.groupTargets].join(', ') + ' moves as one piece'));
    right.append(h('div', { class: 'card' }, h('h4', {}, 'Parts in this step'), list));
  }
  if (derived.length) right.append(h('div', { class: 'card dv' }, h('h4', {}, 'Illustrative pose'), `The CAD never places ${[...new Set(derived.map((i) => (man.parts[i.part] || {}).title || i.part))].join(', ')}: the position shown is derived from the pocket it goes into, and checked for clearance on the Checks page (key 3).`));
  if (raw.verified) right.append(h('div', { class: 'card ok' }, h('h4', {}, 'Verified in CAD'), raw.verified));
  if (raw.warn) right.append(h('div', { class: 'card warnc' }, h('h4', {}, 'Design finding'), raw.warn));
  if (raw.notVerified) right.append(h('div', { class: 'card warnc' }, h('h4', {}, 'Not verified'), raw.notVerified));
  if (['mount', 'pivot', 'tilt'].includes(st.id) || a.opts.tiltOverride != null) {
    const v = a.opts.tiltOverride ?? man.params.stand_tilt ?? 30;
    right.append(h('div', { class: 'card' }, h('h4', {}, 'Tilt angle'), h('div', { class: 'hudcard', style: { background: 'transparent', border: 0, padding: 0 } }, h('label', {},
      h('input', { type: 'range', min: man.params.stand_tilt_min ?? -30, max: man.params.stand_tilt_max ?? 60, step: 1, value: v, id: 'tilt', 'aria-label': 'Tilt angle', oninput: (e) => setTilt(+e.target.value) }),
      h('span', { class: 'val', id: 'tiltV' }, v + '°'))), h('div', { class: 'muted' }, 'Drag to set the stand angle yourself (jumps to the end of the tilt step).')));
  }
  if (S.selInst) {
    const i = a.instById.get(S.selInst), p = man.parts[i.part] || {};
    right.append(h('div', { class: 'card' }, h('h4', {}, 'Selected: ' + (i.label || p.title || i.part)), h('p', { style: { margin: '0 0 8px' } }, p.role || ''),
      h('dl', { class: 'kv' }, h('dt', {}, 'Kind'), h('dd', {}, p.kind === 'hardware' ? 'bought hardware (not printed)' : 'printed part'), h('dt', {}, 'Pose'), h('dd', {}, { CAD: 'from the CAD', DERIVED: 'derived', HARDWARE: 'hardware model' }[i.pose] || i.pose),
        h('dt', {}, 'Volume'), h('dd', {}, fmt(i.vol / 1000) + ' cm³'), h('dt', {}, 'Triangles'), h('dd', {}, i.tris), h('dt', {}, 'Source'), h('dd', {}, i.source)),
      h('button', { class: 'bigbtn', onclick: () => { S.selInst = null; S.panelKey = ''; updateAssembly(true); } }, 'Clear selection')));
  }
  if (raw.src) right.append(h('div', { class: 'muted', style: { fontSize: '12px' } }, 'Source text: ', h('code', {}, raw.src)));
  right.append(h('div', { class: 'muted', style: { fontSize: '12px', marginTop: '10px' } }, 'CAD only. Nothing shown here has been printed or fit-tested.'));
}

function setTilt(v) {
  const a = S.asm;
  S.playing = false; syncPlay();
  const tl = a.tl, tilt = tl.steps.find((s) => s.id === 'tilt'), mount = tl.steps.find((s) => s.id === 'mount'), un = tl.steps.find((s) => s.id === 'unmount');
  if (tilt && (a.T < (mount ? mount.t1 : 0) || (un && a.T >= un.t0 - 1e-6))) a.setT(tilt.t1 - 1e-6, { camera: false });
  a.opts.tiltOverride = v;
  a.apply();
  const tv = $('#tiltV'); if (tv) tv.textContent = v + '°';
}

// ---------------------------------------------------------------------------------------------------------------------------------
// plates UI
// ---------------------------------------------------------------------------------------------------------------------------------
async function showPlates() {
  const doc = S.plates[S.mode];
  if (S.initial?.plate && S.view === 'plates' && !S.platesInit) { S.platesInit = true; const v = S.initial.plate; S.plate = v === 'all' ? 'all' : +v || 'all'; }
  $('#hud').replaceChildren(); $('#bar').replaceChildren();
  buildPlatesLeft(doc);
  buildPlatesBar();
  setLoading('Placing parts…');
  S.plv.setLayerMM(null);
  const view = await S.plv.show(S.pkg, S.plate);
  S.stage.setView(view);
  S.stage.controls.update();
  setLoading(null);
  buildPlatesHud();
  buildPlatesRight();
  syncLayer();
  writeHash();
}

function buildPlatesLeft(doc) {
  const left = $('#left');
  left.replaceChildren(h('div', { class: 'stage-h' }, 'Print packages · bed ' + doc.bed.join(' × ') + ' mm'));
  for (const pk of doc.packages) {
    const cur = pk.id === S.pkg;
    const card = h('div', { class: 'pkg', role: 'button', tabindex: 0, 'aria-current': String(cur), onclick: () => { if (!cur) { S.pkg = pk.id; S.plate = 'all'; showPlates(); } }, onkeydown: (e) => { if (e.key === 'Enter') e.currentTarget.click(); } },
      h('div', { class: 'row' }, h('span', {}, pk.title), h('span', { class: 'h' }, fmt(pk.hours) + ' h')),
      h('div', { class: 'muted' }, `${pk.plates.length} plate${pk.plates.length > 1 ? 's' : ''} · ${pk.plates.reduce((n, p) => n + p.items.length, 0)} objects`));
    if (cur) {
      const btns = h('div', { class: 'platebtns' });
      if (pk.plates.length > 1) btns.append(h('button', { 'aria-pressed': String(S.plate === 'all'), onclick: (e) => { e.stopPropagation(); S.plate = 'all'; showPlates(); } }, 'All'));
      pk.plates.forEach((pl) => btns.append(h('button', { 'aria-pressed': String(S.plate === pl.n), title: pl.name, onclick: (e) => { e.stopPropagation(); S.plate = pl.n; showPlates(); } }, `${pl.n}${pl.hours != null ? ' · ' + pl.hours + ' h' : ''}`)));
      card.append(btns);
    }
    left.append(card);
  }
}

function buildPlatesBar() {
  const bar = $('#bar');
  bar.replaceChildren(
    h('button', { class: 'play primary', id: 'play', title: 'Simulate the print layer by layer (Space)', onclick: togglePlay }, '▶'),
    h('div', { class: 'scrub' }, h('input', { type: 'range', id: 'layer', min: 0, max: 100, step: 0.2, value: 100, 'aria-label': 'Layer height', oninput: (e) => { S.printing = false; S.plv.setLayerMM(+e.target.value >= S.plv.maxZ ? null : +e.target.value); syncLayer(); } })),
    h('span', { class: 'time', id: 'time' }, ''),
    h('button', { onclick: () => { S.printing = false; S.plv.setLayerMM(null); syncLayer(); } }, 'Full'),
    h('select', { title: 'Speed', onchange: (e) => { S.speed = parseFloat(e.target.value); } }, ...[0.5, 1, 2, 4].map((v) => h('option', { value: v, selected: v === S.speed }, v + '×'))));
  syncLayer();
}
function syncLayer() {
  const p = S.plv; if (!p) return;
  const sl = $('#layer'), tm = $('#time'), pl = $('#play');
  if (sl) { sl.max = Math.ceil(p.maxZ); if (document.activeElement !== sl) sl.value = p.layerMM ?? p.maxZ; }
  if (tm) tm.textContent = p.layerMM == null ? `full · ${fmt(p.maxZ)} mm` : `layer ${Math.round(p.layerMM / 0.2)} · ${fmt(p.layerMM)} mm`;
  if (pl) pl.textContent = S.printing ? '⏸' : '▶';
}

function buildPlatesHud() {
  const hud = $('#hud');
  hud.replaceChildren(h('div', { class: 'chip-row' }, ...[['Top', 90], ['Iso', 45]].map(([n, el]) => h('span', { class: 'tog', role: 'button', tabindex: 0, onclick: () => S.stage.setView(S.plv.view(el) && { ...S.plv.view(el), az: el === 90 ? 0 : 20 }), onkeydown: (e) => { if (e.key === 'Enter') e.target.click(); } }, n))));
}

function buildPlatesRight(sel) {
  const p = S.plv, doc = S.plates[S.mode], man = S.man[S.mode], right = $('#right');
  const pkg = doc.packages.find((x) => x.id === S.pkg);
  const plates = S.plate === 'all' ? pkg.plates : [pkg.plates[S.plate - 1]];
  const items = plates.flatMap((pl) => pl.items.map((it, idx) => ({ pl, it, idx })));
  const vol = items.reduce((s, x) => s + x.it.vol, 0);
  const hours = plates.reduce((s, pl) => s + (pl.hours || 0), 0);
  const marginMin = Math.min(...plates.map((pl) => pl.margin ?? 999));
  const tall = Math.max(...items.map((x) => x.it.bbox[5]));
  right.replaceChildren(...[
    h('div', { class: 'stepTitle' }, S.plate === 'all' ? pkg.title : `${pkg.title} · plate ${S.plate}`),
    S.plate !== 'all' && plates[0].name ? h('p', { class: 'muted', style: { margin: '0 0 10px' } }, plates[0].name) : null,
    h('div', { class: 'card' }, h('dl', { class: 'kv' },
      h('dt', {}, 'Print time'), h('dd', {}, fmt(hours) + ' h (model, ±10 %)'),
      h('dt', {}, 'Objects'), h('dd', {}, items.length),
      h('dt', {}, 'Solid volume'), h('dd', {}, fmt(vol / 1000, 0) + ' cm³'),
      h('dt', {}, 'Tallest'), h('dd', {}, fmt(tall) + ' mm'),
      h('dt', {}, 'Edge margin'), h('dd', { style: { color: marginMin < (S.index.min_margin || 0) ? 'var(--warn)' : '' } }, fmt(marginMin) + ' mm')))].filter(Boolean));
  const list = h('div', { class: 'card' }, h('h4', {}, 'Objects'));
  const rows = h('div', { class: 'parts' });
  items.forEach(({ pl, it, idx }) => {
    const part = man.parts[it.part] || { title: it.part, color: '#999' };
    const row = h('div', { class: 'partrow', style: { cursor: 'pointer' }, onclick: () => selectPlateItem(p.byKey(pl.n, idx)), onpointerenter: () => p.highlight(p.byKey(pl.n, idx)), onpointerleave: () => p.highlight(null) },
      h('span', { class: 'sw', style: { background: part.color } }), h('span', {}, it.name), S.plate === 'all' ? h('span', { class: 'muted' }, 'plate ' + pl.n) : null);
    rows.append(row);
  });
  list.append(rows);
  right.append(list);
  if (sel) {
    const it = sel.it, part = man.parts[it.part] || { title: it.part, role: '' };
    const size = [it.bbox[3] - it.bbox[0], it.bbox[4] - it.bbox[1], it.bbox[5] - it.bbox[2]];
    const asmStep = S.asm.stepOfPart(it.part);
    right.append(h('div', { class: 'card' }, h('h4', {}, 'Selected: ' + part.title), h('p', { style: { margin: '0 0 8px' } }, part.role || ''),
      h('dl', { class: 'kv' }, h('dt', {}, 'Object'), h('dd', {}, it.name), h('dt', {}, 'Size'), h('dd', {}, size.map((x) => fmt(x)).join(' × ')),
        h('dt', {}, 'Volume'), h('dd', {}, fmt(it.vol / 1000) + ' cm³'), h('dt', {}, 'Walls / top'), h('dd', {}, `${it.walls ?? '–'} / ${it.top ?? '–'} layers`), h('dt', {}, 'Infill'), h('dd', {}, it.infill ?? '–')),
      asmStep >= 0 ? h('button', { class: 'bigbtn primary', onclick: () => { setView('assembly').then(() => { S.asm.autoCam = true; S.asm.seekStep(asmStep, 'end'); S.selInst = [...S.asm.tl.steps[asmStep].targets].find((t) => S.asm.instById.get(t).part === it.part); updateAssembly(true); }); } }, 'Show where it goes in the assembly →') : h('div', { class: 'muted' }, 'Not part of the assembly steps (fit kit / spare).')));
  }
}
function selectPlateItem(obj) {
  S.plv.select(obj);
  buildPlatesRight(obj);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// checks page
// ---------------------------------------------------------------------------------------------------------------------------------
function buildChecks() {
  const man = S.man[S.mode], el = $('#checksView');
  const tri = man.instances.reduce((n, i) => n + i.tris, 0);
  const rows = man.checks.map((c) => {
    const known = c.known && c.pass;
    return h('tr', {}, h('td', {}, h('span', { class: 'badge ' + (c.pass ? (known ? 'known' : 'pass') : 'fail') }, known ? 'KNOWN' : c.pass ? 'PASS' : 'FAIL')), h('td', {}, c.text, known ? h('div', { class: 'muted' }, '⚠ ' + c.known) : null), h('td', { class: 'muted' }, c.detail));
  });
  const findings = man.steps.filter((s) => s.warn || s.notVerified);
  el.replaceChildren(h('div', { class: 'wrap' },
    h('h3', { style: { fontSize: '20px' } }, `What was checked – ${man.label}`),
    h('p', { class: 'muted' }, 'All checks are numeric, on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or force-tested.'),
    h('h2', {}, 'Build gates'),
    h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Result'), h('th', {}, 'Check'), h('th', {}, 'Numbers'))), h('tbody', {}, rows)),
    h('p', { class: 'muted' }, 'Parts marked “CAD” are the design’s own poses and are proved to sit inside its assembly module; “derived” poses (wedges, pins, bowtie keys, nuts, bolts) are not placed anywhere in the design, so they are checked against the pockets they go into, each with a positive control (the part nudged 2–3 mm must then collide).'),
    h('h2', {}, 'Findings and open points'),
    h('table', {}, h('tbody', {}, findings.map((s) => h('tr', {}, h('td', {}, h('b', {}, s.title)), h('td', {}, s.warn ? h('div', {}, '⚠ ' + s.warn) : null, s.notVerified ? h('div', { class: 'muted' }, 'Not verified: ' + s.notVerified) : null))))),
    h('h2', {}, 'Data'),
    h('dl', { class: 'kv', style: { maxWidth: '520px' } }, h('dt', {}, 'Mode'), h('dd', {}, man.fastener_mode), h('dt', {}, 'Instances'), h('dd', {}, man.instances.length), h('dt', {}, 'Triangles'), h('dd', {}, tri.toLocaleString()),
      h('dt', {}, 'Design file hash'), h('dd', {}, man.sources?.scad_sha1 || '–'), h('dt', {}, 'Steps'), h('dd', {}, man.steps.length)),
    h('h2', {}, 'Notes'), h('ul', {}, (man.notes || []).map((n) => h('li', {}, n)))));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// pointer, keyboard, screenshot
// ---------------------------------------------------------------------------------------------------------------------------------
function bindPointer() {
  const cv = $('#stage');
  let down = null, pending = false, ev = null;
  const ndc = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -(((e.clientY - r.top) / r.height) * 2 - 1) }; };
  cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4) { down = null; return; }
    down = null;
    if (S.view === 'assembly') { S.selInst = S.asm.pick(ndc(e)); S.panelKey = ''; updateAssembly(true); }
    else if (S.view === 'plates') { const o = S.plv.pick(ndc(e)); if (o) selectPlateItem(o); else { S.plv.select(null); buildPlatesRight(); } }
  });
  cv.addEventListener('pointermove', (e) => {
    ev = e;
    if (pending || down) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const tip = $('#tip');
      let text = null;
      if (S.view === 'assembly' && S.asm) {
        const id = S.asm.pick(ndc(ev));
        if (id) { const i = S.asm.instById.get(id), p = S.man[S.mode].parts[i.part]; text = (i.label || p?.title || i.part) + (i.pose === 'DERIVED' ? ' · derived pose' : p?.kind === 'hardware' ? ' · not printed' : ''); }
      } else if (S.view === 'plates' && S.plv) {
        const o = S.plv.pick(ndc(ev));
        S.plv.highlight(o);
        if (o) text = `${o.part.title || o.it.part} · ${o.it.name}`;
      }
      if (text) { const r = cv.getBoundingClientRect(); tip.hidden = false; tip.textContent = text; tip.style.left = Math.min(r.width - 290, ev.clientX - r.left + 14) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; } else tip.hidden = true;
    });
  });
  cv.addEventListener('pointerleave', () => { $('#tip').hidden = true; });
}

function onKey(e) {
  if (e.target.matches('input[type=text], textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === ' ' && !(e.target.matches('button, select, input'))) { e.preventDefault(); togglePlay(); }
  else if (k === 'ArrowRight' && S.view === 'assembly' && !e.target.matches('input, select')) stepBy(1);
  else if (k === 'ArrowLeft' && S.view === 'assembly' && !e.target.matches('input, select')) stepBy(-1);
  else if (k === '1') setView('assembly'); else if (k === '2') setView('plates'); else if (k === '3') setView('checks');
  else if (k === 'a' || k === 'A') { if (S.index.modes.A) setMode('A', S.view); } else if (k === 'b' || k === 'B') { if (S.index.modes.B) setMode('B', S.view); }
  else if ((k === 'x' || k === 'X') && S.view === 'assembly') flip('xray');
  else if ((k === 'g' || k === 'G') && S.view === 'assembly') flip('ghost');
  else if ((k === 'e' || k === 'E') && S.view === 'assembly') { const v = S.asm.opts.explode > 0 ? 0 : 1; S.asm.setOption('explode', v); const sl = $('#explode'); if (sl) { sl.value = v; $('#explodeV').textContent = v.toFixed(2); } }
  else if (k === 's' || k === 'S') screenshot();
  else if (k === '?') $('#help').showModal();
}

function screenshot() {
  const url = S.stage.snapshot();
  const a = h('a', { href: url, download: `${S.mode}-${S.view}${S.view === 'assembly' && S.asm.step ? '-' + S.asm.step.id : ''}.png` });
  document.body.append(a); a.click(); a.remove();
}

window.__viewer = S;      // for tests and debugging in the console
boot().catch((err) => { console.error(err); setLoading('Error: ' + err.message); });
