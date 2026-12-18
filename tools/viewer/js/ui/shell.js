// ui/shell.js - page chrome shared by the views: loading states, toasts, the floating toolbar, popovers, the drawer and the
// timeline dock. Nothing here knows about assemblies or plates.
import { $, h, icon } from '../core/dom.js';

// ---- loading -----------------------------------------------------------------------------------------------------------------------
/** full-stage overlay (only until something can be drawn); text null hides it */
export function overlay(text, { error = false, retry = null } = {}) {
  const el = $('#loading');
  if (text == null) { el.hidden = true; return; }
  el.hidden = false;
  el.classList.toggle('error', error);
  el.replaceChildren(error ? icon('warn') : h('div', { class: 'spin' }), h('div', { class: 'msg' }, text),
    retry ? h('button', { class: 'btn primary', onclick: retry }, icon('refresh'), 'Try again') : null);
}

/** thin progress line at the top of the stage while meshes stream in; frac null hides it */
export function progress(frac, label = '') {
  const el = $('#loadbar');
  if (frac == null || frac >= 1) { el.classList.remove('on'); el.title = ''; return; }
  el.classList.add('on');
  el.firstElementChild.style.width = Math.max(3, frac * 100).toFixed(1) + '%';
  el.title = label;
}

export function toast(text, { kind = 'info', action = null, ms = 4500 } = {}) {
  const t = h('div', { class: 'toast ' + kind, role: kind === 'error' ? 'alert' : 'status' }, icon(kind === 'error' ? 'warn' : 'info'), h('span', {}, text),
    action ? h('button', { class: 'btn small', onclick: () => { t.remove(); action.run(); } }, action.label) : null,
    h('button', { class: 'x', 'aria-label': 'Dismiss', onclick: () => t.remove() }, icon('close')));
  $('#toasts').append(t);
  if (ms && !action) setTimeout(() => t.remove(), ms);
  return t;
}

// ---- toolbar -----------------------------------------------------------------------------------------------------------------------
/**
 * items: [{id, icon, label, key, pressed?: () => bool, onClick, popover?: () => Element}] or 'sep'.
 * Returns {sync()} to refresh pressed states.
 */
export function toolbar(items) {
  const bar = $('#toolbar');
  bar.replaceChildren();
  const btns = [];
  for (const it of items) {
    if (it === 'sep') { bar.append(h('span', { class: 'sep', role: 'separator' })); continue; }
    const b = h('button', { class: 'tool', 'data-tool': it.id, 'aria-label': it.label, title: it.label + (it.key ? `  (${it.key})` : '') }, icon(it.icon));
    if (it.pressed) b.setAttribute('aria-pressed', String(it.pressed()));
    b.addEventListener('click', (e) => {
      if (it.popover) { togglePopover(b, it.popover); return; }
      it.onClick(e);
      sync();
    });
    bar.append(b);
    btns.push([b, it]);
  }
  function sync() { for (const [b, it] of btns) if (it.pressed) b.setAttribute('aria-pressed', String(it.pressed())); }
  return { sync };
}

let pop = null;
export function closePopover() { if (pop) { pop.el.remove(); pop.btn.setAttribute('aria-expanded', 'false'); pop = null; } }
function togglePopover(btn, make) {
  const same = pop && pop.btn === btn;
  closePopover();
  if (same) return;
  const el = h('div', { class: 'popover', role: 'dialog' }, make());
  $('#stageWrap').append(el);
  const r = btn.getBoundingClientRect(), host = $('#stageWrap').getBoundingClientRect();
  el.style.left = r.right - host.left + 8 + 'px';
  el.style.top = Math.max(8, r.top - host.top - 4) + 'px';
  btn.setAttribute('aria-expanded', 'true');
  pop = { el, btn };
}
document.addEventListener('pointerdown', (e) => { if (pop && !pop.el.contains(e.target) && !pop.btn.contains(e.target)) closePopover(); });

/** a labelled range row for popovers and cards */
export function slider({ label, min, max, step = 1, value, unit = '', digits = 0, oninput, id }) {
  const out = h('output', { class: 'val' }, Number(value).toFixed(digits) + unit);
  const inp = h('input', { type: 'range', min, max, step, value, id, 'aria-label': label, oninput: (e) => { out.textContent = Number(e.target.value).toFixed(digits) + unit; oninput(+e.target.value); } });
  return h('label', { class: 'slider' }, h('span', { class: 'lbl' }, label), inp, out);
}

// ---- drawer (step list on narrow screens) -----------------------------------------------------------------------------------------
export function setDrawer(open) {
  document.body.classList.toggle('drawer-open', open);
  $('#btnSteps')?.setAttribute('aria-expanded', String(open));
}

// ---- dock (bottom transport bar) ---------------------------------------------------------------------------------------------------
export function dock(...kids) { $('#dock').replaceChildren(...kids); $('#dock').hidden = !kids.length; }

export function playButton(id, onClick) {
  return h('button', { class: 'tbtn play', id, 'aria-label': 'Play', title: 'Play / pause (Space)', onclick: onClick }, icon('play'));
}
export function setPlaying(id, on) {
  const b = document.getElementById(id);
  if (!b) return;
  b.replaceChildren(icon(on ? 'pause' : 'play'));
  b.setAttribute('aria-label', on ? 'Pause' : 'Play');
}

export function speedSelect(value, onChange) {
  return h('select', { class: 'speed', 'aria-label': 'Speed', title: 'Playback speed', onchange: (e) => onChange(parseFloat(e.target.value)) },
    ...[0.5, 1, 2, 4].map((v) => h('option', { value: v, selected: v === value }, v + '×')));
}
