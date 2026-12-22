// ui/shell.js - page chrome shared by the views: loading states, toasts, the floating toolbar, popovers, the drawer and the
// timeline dock. Nothing here knows about assemblies or plates.
import { $, h, icon } from '../core/dom.js';
import { tip } from './tooltip.js';
import { TOOL_HELP } from './toolhelp.js';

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
  // an error with a retry button stays; a toast with an undo button stays at least 6 s so it can be reached; the rest go after ms
  const life = action ? (kind === 'error' ? 0 : Math.max(ms, 6000)) : ms;
  if (life) setTimeout(() => t.remove(), life);
  return t;
}

// ---- toolbar -----------------------------------------------------------------------------------------------------------------------
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode: the choice just is not remembered */ } },
};

/**
 * items: [{id, icon, label, key, pressed?: () => bool, onClick, popover?: () => Element, closes?: true = the phone's Tools panel goes away}], 'sep', or {group: 'Name'} which starts a named
 * group (a role=group with a name; the name shows when the rail is widened). Every button gets its name as a tooltip (ui/tooltip.js).
 * "Explain the tools" at the foot widens the rail into icon + name + what it does (ui/toolhelp.js); it is remembered in localStorage.
 * On a phone only the items marked `phone` stay on the screen, as icon over name; "More" opens the rest as a labelled grid.
 * Items marked `more` (what a phone has no room for in its header) are only in that grid.
 * Returns {sync()} to refresh pressed states.
 */
export function toolbar(items) {
  const bar = $('#toolbar');
  bar.replaceChildren();
  bar.classList.toggle('labelled', store.get('viewer.railLabels') === '1');
  const btns = [], extra = [];
  let host = bar;
  for (const it of items) {
    if (it === 'sep') { bar.append(h('span', { class: 'sep', role: 'separator' })); host = bar; continue; }
    if (it.group) {
      host = h('div', { class: 'tgroup', role: 'group', 'aria-label': it.group }, h('span', { class: 'gn', 'aria-hidden': 'true' }, it.group));
      bar.append(host);
      continue;
    }
    if (it.more) { extra.push([null, it]); continue; }
    const b = h('button', { class: 'tool' + (it.phone ? ' ph' : ''), 'data-tool': it.id, ...tip(it.label, it.key, TOOL_HELP[it.id]) }, icon(it.icon), h('span', { class: 'tl', 'aria-hidden': 'true' }, it.label, h('small', { class: 'tw' }, TOOL_HELP[it.id])));
    if (it.pressed) b.setAttribute('aria-pressed', String(it.pressed()));
    b.addEventListener('click', (e) => {
      if (it.popover) { togglePopover(b, it.popover); return; }
      it.onClick(e);
      sync();
    });
    host.append(b);
    btns.push([b, it]);
  }
  const rest = [...btns.filter(([, it]) => !it.phone), ...extra];
  if (rest.length) {
    const more = h('button', { class: 'tool ph tmore', 'data-tool': 'more', ...tip('Tools') }, icon('more'), h('span', { class: 'tl', 'aria-hidden': 'true' }, 'Tools'));
    const grid = () => {
      const box = h('div', { class: 'tools' + (store.get('viewer.toolHelp') === '1' ? ' explained' : '') });
      const ask = h('button', { type: 'button', class: 'task', 'aria-expanded': String(box.classList.contains('explained')), onclick: () => {
        const on = box.classList.toggle('explained');
        ask.setAttribute('aria-expanded', String(on));
        store.set('viewer.toolHelp', on ? '1' : '0');
      } }, h('span', {}, 'What do these do?'), icon('down'));
      box.append(ask, h('div', { class: 'tgrid tiles' }, rest.map(([, it]) => {
      const g = h('button', { type: 'button', class: 'btn', 'aria-pressed': it.pressed ? String(it.pressed()) : null, onclick: (e) => {
        if (it.popover) { closePopover(); togglePopover(more, it.popover); return; }
        it.onClick(e); sync();
        if (it.pressed && !it.closes) g.setAttribute('aria-pressed', String(it.pressed())); else closePopover();
      } }, icon(it.icon), h('span', { class: 'tn' }, it.label), h('small', { class: 'tw' }, TOOL_HELP[it.id]));
      return g;
    })));
      return box;
    };
    more.addEventListener('click', () => togglePopover(more, grid));
    bar.append(more);
  }
  if (items.length) {
    const lb = h('button', { class: 'tool', 'data-tool': 'labels', ...tip('Explain the tools', null, 'Shows the name of every tool and what it does.'), 'aria-pressed': String(bar.classList.contains('labelled')) }, icon('labels'), h('span', { class: 'tl', 'aria-hidden': 'true' }, 'Explain the tools'));
    lb.addEventListener('click', () => {
      const on = bar.classList.toggle('labelled');
      lb.setAttribute('aria-pressed', String(on));
      store.set('viewer.railLabels', on ? '1' : '0');
    });
    bar.append(h('div', { class: 'tgroup', role: 'group', 'aria-label': 'Rail' }, lb));
  }
  function sync() { for (const [b, it] of btns) if (it.pressed) b.setAttribute('aria-pressed', String(it.pressed())); }
  return { sync };
}

let pop = null;
export function closePopover() { if (pop) { pop.el.remove(); pop.btn.setAttribute('aria-expanded', 'false'); pop = null; } }
export function togglePopover(btn, make) {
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
export function slider({ label, min, max, step = 1, value, unit = '', digits = 0, oninput, id, exact = false }) {
  if (exact) {      // the same range with its number to type, and a button either side for one step
    const clamp = (v) => Math.max(min, Math.min(max, v)), show = (v) => { num.value = Number(v).toFixed(digits); range.value = v; }, set = (v) => { if (!Number.isFinite(v)) { show(now); return; } now = clamp(v); show(now); oninput(now); };
    let now = value;
    const num = h('input', { type: 'number', inputmode: 'decimal', min, max, step: 'any', 'aria-label': `${label}, ${unit}`, onchange: () => set(parseFloat(num.value)) });
    const range = h('input', { type: 'range', min, max, step: 'any', 'aria-label': label, oninput: () => { now = clamp(Math.round(+range.value / step) * step); num.value = now.toFixed(digits); oninput(now); } });
    const by = (d, name, ic) => h('button', { class: 'icon-b', type: 'button', ...tip(name), onclick: () => set(Math.round((now + d * step) / step) * step) }, icon(ic));
    show(value);
    const el = h('div', { class: 'xslider' }, h('span', { class: 'lbl' }, label), h('div', { class: 'xnum' }, by(-1, 'Less', 'minus'), num, h('span', { class: 'muted' }, unit), by(1, 'More', 'plus')), range);
    el.set = set;
    return el;
  }
  const out = h('output', { class: 'val' }, Number(value).toFixed(digits) + unit);
  const inp = h('input', { type: 'range', min, max, step, value, id, 'aria-label': label, oninput: (e) => { out.textContent = Number(e.target.value).toFixed(digits) + unit; oninput(+e.target.value); } });
  return h('label', { class: 'slider' }, h('span', { class: 'lbl' }, label), inp, out);
}

// ---- drawer (step list on narrow screens) -----------------------------------------------------------------------------------------
export function setDrawer(open) {
  document.body.classList.toggle('drawer-open', open);
  $('#btnSteps')?.setAttribute('aria-expanded', String(open));
}

// ---- details sheet (the right panel on a phone) ------------------------------------------------------------------------------------
export function setSheet(open) {
  document.body.classList.toggle('sheet-open', open);
  $('#sheetBtn')?.setAttribute('aria-expanded', String(open));
}
/** the one line a phone shows of the closed sheet: what is open, and its size */
export function summary(main, side = '') { $('#sheetBtn .sm').textContent = main; $('#sheetBtn .ss').textContent = side; }
/** tap opens or closes; a drag up opens, a drag down closes */
export function bindSheet() {
  const b = $('#sheetBtn');
  let y0 = null, dragged = false;
  b.addEventListener('pointerdown', (e) => { y0 = e.clientY; dragged = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', (e) => { if (y0 != null && Math.abs(e.clientY - y0) > 24) { dragged = true; setSheet(e.clientY < y0); y0 = e.clientY; } });
  for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { y0 = null; });
  b.addEventListener('click', () => { if (!dragged) setSheet(!document.body.classList.contains('sheet-open')); dragged = false; });
}

/** what a phone keeps out of its header */
export const phoneItems = (setView) => [
  { id: 'about', icon: 'info', label: 'About this file', more: true, onClick: () => setView('checks') },
  { id: 'files', icon: 'files', label: 'My files', more: true, onClick: () => $('#btnFiles').click() },
  { id: 'help', icon: 'help', label: 'Help', more: true, onClick: () => $('#btnHelp').click() },
];

// ---- dock (bottom transport bar) ---------------------------------------------------------------------------------------------------
export function dock(...kids) { $('#dock').replaceChildren(...kids); $('#dock').hidden = !kids.length; }

export function playButton(id, onClick) {
  return h('button', { class: 'tbtn play', id, ...tip('Play', 'Space'), onclick: onClick }, icon('play'));
}
export function setPlaying(id, on) {
  const b = document.getElementById(id);
  if (!b) return;
  b.replaceChildren(icon(on ? 'pause' : 'play'));
  b.setAttribute('aria-label', on ? 'Pause' : 'Play');
  b.dataset.tip = on ? 'Pause' : 'Play';
}

export function speedSelect(value, onChange) {
  return h('select', { class: 'speed', ...tip('Playback speed'), onchange: (e) => onChange(parseFloat(e.target.value)) },
    ...[0.5, 1, 2, 4].map((v) => h('option', { value: v, selected: v === value }, v + '×')));
}
