// ui/visibility.js - the hide / fade controls of the assembly view. State lives in core/visibility.js (pure) and views/assembly.js
// (rendering); this file is only buttons: the selection bar over the stage, the "N hidden" chip, the parts list in the right panel,
// the active-step notice, the context menu and the toasts with Undo. Generic: names come from the manifest.
import { $, $$, h, icon } from '../core/dom.js';
import { toast, togglePopover } from './shell.js';
import { tip } from './tooltip.js';
import { describe, hiddenActive } from '../core/visibility.js';

const STATE_ICON = { show: 'eye', fade: 'eyefade', hide: 'eyeoff' };
const STATE_WORD = { show: 'Shown', fade: 'Faded', hide: 'Hidden' };
const NEXT = { show: 'fade', fade: 'hide', hide: 'show' };

export class VisUI {
  /** ctx: the viewer context; asm: AssemblyView; ui: the AssemblyUI that owns the right panel */
  constructor(ctx, asm, ui) {
    this.ctx = ctx;
    this.a = asm;
    this.ui = ui;
    this.menu = null;
  }

  get S() { return this.ctx.S; }
  get man() { return this.ui.man; }
  get all() { return this.a.vis.scopeAll; }
  name(id) { const i = this.a.instById.get(id), p = this.man.parts[i?.part]; return i?.label || p?.title || i?.part || id; }
  partName(pid) { return this.man.parts[pid]?.title || pid; }
  sel() { return this.S.selInst && this.a.instById.has(this.S.selInst) ? this.S.selInst : null; }
  copies(id) { return this.a.copies(id); }
  scope(id) { return this.a.vis.targetIds(this.a.m.instances, id); }

  // ---- actions (every one is one undo step) --------------------------------------------------------------------------------------
  /** set the selected part to a state; choosing the state it already has puts it back to shown */
  setSel(state) {
    const id = this.sel();
    if (!id) return;
    const ids = this.scope(id);
    const target = ids.every((i) => this.a.userState(i) === state) ? 'show' : state;
    this.run(ids, target);
  }
  run(ids, state) {
    if (!this.a.setVis(ids, state)) return;
    const n = ids.length, nm = n > 1 ? `${n} copies of ${this.partName(this.a.instById.get(ids[0]).part)}` : this.name(ids[0]);
    this.say(describe(state, nm));
  }
  toggleKey(state) { this.setSel(state); }
  isolate() {
    const id = this.sel();
    if (!id) return;
    const ids = this.scope(id);
    if (!this.a.isolate(ids)) return;
    const c = this.a.vis.counts();
    const nm = ids.length > 1 ? `all ${ids.length} copies of ${this.partName(this.a.instById.get(id).part)}` : this.name(id);
    this.say(c.hidden || c.faded ? `Showing only ${nm}` : 'All parts shown again');
  }
  focus() { const id = this.sel(); if (id) this.a.focus(id); this.sync(); }
  showAll() { if (this.a.resetVis()) this.say('All parts shown'); }
  undo() { if (this.a.undoVis()) this.say('Undone'); }
  redo() { if (this.a.redoVis()) this.say('Redone'); }
  setScope(all) {
    this.a.vis.setScope(all);
    this.sync();
    this.refreshMenu();
    const id = this.sel(), n = id ? this.copies(id).length : 0;
    if (this.live) this.live.textContent = all && n > 1 ? `Scope changed: fade and hide now apply to all ${n} copies.` : 'Scope changed: fade and hide now apply to this piece only.';
  }

  say(text) {
    const tipEl = $('#tip');
    if (tipEl) tipEl.hidden = true;          // the hover label may name a part that just went out of sight
    this.toastEl?.remove();
    this.toastEl = toast(text, { action: { label: 'Undo', run: () => { this.a.undoVis(); } }, ms: 6000 });
  }

  // ---- the strip over the stage ---------------------------------------------------------------------------------------------------
  mount() {
    let hud = $('#vishud');
    if (!hud) { hud = h('div', { id: 'vishud' }); $('#stageWrap').append(hud); }
    this.hud = hud;
    this.chip = h('div', { class: 'vchip', role: 'group', 'aria-label': 'Hidden parts', hidden: true });
    this.bar = h('div', { id: 'selbar', role: 'toolbar', 'aria-label': 'Selected part', hidden: true });
    this.live = h('div', { class: 'sr-only', role: 'status', 'aria-live': 'polite' });
    hud.replaceChildren(this.chip, this.bar, this.live);
    this.sync();
  }
  unmount() { this.hud?.replaceChildren(); this.menu?.remove(); }

  btn(label, ic, onClick, extra = {}) {
    return h('button', { class: 'vb' + (extra.icon ? ' ionly' : ''), type: 'button', ...tip(label, extra.key), 'aria-pressed': extra.pressed == null ? null : String(extra.pressed), disabled: extra.disabled || null, onclick: onClick },
      ic ? icon(ic) : null, h('span', { class: 'vt' }, extra.text || label));
  }

  /** the Show | Fade | Hide switch for the current part (also the first row of the More sheet) */
  seg(id) {
    const st = this.a.userState(id), ids = this.scope(id), all = ids.length > 1;
    const noun = all ? `all ${ids.length} copies` : 'this piece';
    return h('div', { class: 'vseg', role: 'group', 'aria-label': 'On screen' },
      ...['show', 'fade', 'hide'].map((s) => h('button', { type: 'button', 'aria-pressed': String(st === s), class: 'vsb', 'data-vs': s,
        ...(s === 'show' ? tip(`Show ${noun}`) : tip(s === 'fade' ? `Fade ${noun}` : `Hide ${noun}`, s === 'fade' ? 'T' : 'H')),
        onclick: () => (s === 'show' ? this.run(this.scope(id), 'show') : this.setSel(s)) }, icon(STATE_ICON[s]), h('span', {}, s === 'show' ? 'Show' : s === 'fade' ? 'Fade' : 'Hide'))));
  }

  /** which pieces Fade and Hide act on: just the selected one, or every copy of the part (a visible two-way switch, not a hidden toggle) */
  scopeSeg(n) {
    return h('div', { class: 'vseg vscope', role: 'group', 'aria-label': 'Fade or hide applies to' },
      h('button', { type: 'button', class: 'vsb', 'aria-pressed': String(!this.all), ...tip('Fade or hide only the selected piece'), onclick: () => this.setScope(false) }, h('span', {}, 'This piece')),
      h('button', { type: 'button', class: 'vsb', 'aria-pressed': String(this.all), ...tip(`Fade or hide all ${n} copies of this part together`), onclick: () => this.setScope(true) }, h('span', {}, `All ${n}`)));
  }

  extras(id) {
    const a = this.a, n = this.copies(id).length;
    return [
      n > 1 ? this.scopeSeg(n) : null,
      this.btn('Show only this part', 'isolate', () => this.isolate(), { key: 'I', text: 'Isolate', icon: true }),
      this.btn('Focus on this part', 'focus', () => this.focus(), { key: 'Z', text: 'Focus', icon: true }),
      this.btn('Undo', 'undo', () => this.undo(), { key: 'Ctrl Z', disabled: !a.vis.canUndo, text: 'Undo', icon: true }),
      this.btn('Redo', 'redo', () => this.redo(), { key: 'Ctrl Shift Z', disabled: !a.vis.canRedo, text: 'Redo', icon: true }),
    ];
  }

  sync() {
    if (!this.bar) return;
    const a = this.a, id = this.sel(), c = a.vis.counts();
    const partNow = id ? a.instById.get(id)?.part : null;
    a.vis.selectPart(partNow);   // a new part starts as "this piece"; the choice sticks only while you stay on the same part
    // chip: "2 hidden, 1 faded" + Show all + Undo (words are hidden on a phone, the count stays)
    const parts = [c.hidden ? `${c.hidden} hidden` : null, c.faded ? `${c.faded} faded` : null].filter(Boolean);
    this.chip.hidden = !parts.length;
    this.chip.replaceChildren(h('span', { class: 'vc', role: 'status', 'aria-label': parts.join(', ') }, icon('eyeoff'), h('span', { class: 'vn' }, parts.join(', ')), h('span', { class: 'vtotal', 'aria-hidden': 'true' }, String(c.hidden + c.faded))),
      this.btn('Show all parts', 'eye', () => this.showAll(), { key: 'Shift H', text: 'Show all' }),
      this.btn('Undo', 'undo', () => this.undo(), { key: 'Ctrl Z', disabled: !a.vis.canUndo, text: 'Undo' }),
      this.btn('Redo', 'redo', () => this.redo(), { key: 'Ctrl Shift Z', disabled: !a.vis.canRedo, text: 'Redo' }));
    // selection bar
    this.bar.hidden = !id;
    if (id) {
      const more = this.btn('More actions', null, (e) => togglePopover(e.currentTarget, () => this.moreSheet()), { text: 'More' });
      more.classList.add('vmore');
      more.setAttribute('aria-haspopup', 'dialog');
      this.bar.replaceChildren(h('span', { class: 'vname', title: this.name(id) }, this.name(id)),   // the state is the pressed button of the segment, not a second chip
        this.seg(id), h('span', { class: 'vx' }, ...this.extras(id)), more,
        this.btn('Clear selection', 'close', () => this.deselect(), { key: 'Esc', text: 'Clear selection', icon: true }));
      this.bar.lastChild.classList.add('vclear');
    }
    this.railSync?.();
  }

  moreSheet() {
    const id = this.sel();
    if (!id) return h('div', {}, h('p', { class: 'muted small' }, 'Select a part first.'));
    return h('div', { class: 'vsheet' }, h('h3', {}, this.name(id)), this.seg(id), h('div', { class: 'vlist-b' }, ...this.extras(id)),
      this.chipSummary());
  }
  chipSummary() {
    const c = this.a.vis.counts();
    return h('p', { class: 'muted small' }, c.hidden || c.faded ? [c.hidden ? `${c.hidden} hidden` : null, c.faded ? `${c.faded} faded` : null].filter(Boolean).join(', ') : 'Nothing is hidden or faded.');
  }
  refreshMenu() { /* the More sheet is rebuilt on open; nothing live to refresh */ }

  deselect() {
    this.S.selInst = null;
    this.a.select(null);
    this.ui.update(true);
  }

  /** the rail tool's popover */
  railPanel() {
    const id = this.sel();
    const c = this.a.vis.counts();
    return h('div', { class: 'vsheet' }, h('h3', {}, 'Hide and fade'),
      id ? [h('p', { class: 'small' }, this.name(id)), this.seg(id), h('div', { class: 'vlist-b' }, ...this.extras(id))] : h('p', { class: 'muted small' }, 'Click a part in the 3D view, or use the list of parts in the details panel.'),
      h('div', { class: 'vlist-b' }, this.btn('Show all parts', 'eye', () => this.showAll(), { key: 'Shift H', text: 'Show all', disabled: !(c.hidden || c.faded) }),
        ...(id ? [] : [this.btn('Undo', 'undo', () => this.undo(), { key: 'Ctrl Z', disabled: !this.a.vis.canUndo, text: 'Undo' }), this.btn('Redo', 'redo', () => this.redo(), { key: 'Ctrl Shift Z', disabled: !this.a.vis.canRedo, text: 'Redo' })])));
  }

  // ---- right panel: the parts list and the step notice ---------------------------------------------------------------------------
  /** parts present at this step, plus any part the user changed, each with a three-state eye */
  partsCard() {
    const a = this.a, st = a.state;
    if (!st) return null;
    const byPart = new Map();
    for (const inst of a.m.instances) {
      const s = st.inst[inst.id], u = a.userState(inst.id);
      if (!(s?.visible) && u === 'show') continue;
      const e = byPart.get(inst.part) || { ids: [], states: new Set() };
      e.ids.push(inst.id); e.states.add(u);
      byPart.set(inst.part, e);
    }
    if (!byPart.size) return null;
    const list = h('ul', { class: 'vlist', 'aria-label': 'Parts on screen' });
    for (const [pid, e] of byPart) {
      const p = this.man.parts[pid] || { title: pid, color: 'var(--color-muted)' };
      const mixed = e.states.size > 1, state = mixed ? 'mixed' : [...e.states][0];
      const word = mixed ? 'Mixed' : STATE_WORD[state];
      const next = mixed ? 'show' : NEXT[state];
      const row = h('li', { class: 'vrow' + (state === 'show' ? '' : ' changed') },
        h('span', { class: 'sw' + (p.kind === 'hardware' ? ' hw' : ''), style: { background: p.color } }),
        h('span', { class: 'pn' }, (e.ids.length > 1 ? e.ids.length + ' × ' : '') + p.title),
        state !== 'show' ? h('span', { class: 'chip' }, word) : null,
        h('button', { type: 'button', class: 'eye', 'data-state': state, 'aria-pressed': String(state !== 'show'),
          'aria-label': `${p.title}: ${word.toLowerCase()}. ${next === 'show' ? 'Show' : next === 'fade' ? 'Fade' : 'Hide'} it`,
          onclick: () => { this.run(e.ids, next); } }, icon(mixed ? 'eyefade' : STATE_ICON[state])));
      row.addEventListener('pointerenter', () => { this.a.setHover(e.ids[0]); });
      row.addEventListener('pointerleave', () => { this.a.setHover(null); });
      row.querySelector('.eye').addEventListener('focus', () => this.a.setHover(e.ids[0]));
      row.querySelector('.eye').addEventListener('blur', () => this.a.setHover(null));
      list.append(row);
    }
    return h('section', { class: 'card vparts' }, h('h3', {}, 'On screen'), list,
      h('p', { class: 'muted small' }, 'The eye goes from shown to faded to hidden.' + (this.man.model ? '' : ' It changes only what you see: the steps, the timeline and the camera stay as they are.')));
  }

  /** "1 active part is hidden. Show": the current step is about a part the user hid or faded */
  notice() {
    const a = this.a, st = a.step;
    if (!st) return null;
    const hit = hiddenActive(st.targets, (i) => a.userState(i));
    if (!hit.length) return null;
    const word = hit.every((i) => a.userState(i) === 'fade') ? 'faded' : 'hidden';
    return h('section', { class: 'card note vnote', role: 'status' }, h('h3', {}, icon('eyeoff'), 'Hidden in this step'),
      h('p', {}, `${hit.length} part${hit.length > 1 ? 's' : ''} this step is about ${hit.length > 1 ? 'are' : 'is'} ${word}.`),
      h('button', { class: 'btn small', onclick: () => this.run(hit, 'show') }, hit.length > 1 ? 'Show them' : 'Show it'));
  }

  // ---- context menu (desktop, right-click on a part) -----------------------------------------------------------------------------
  openMenu(id, x, y) {
    this.closeMenu();
    if (!id) return;
    this.S.selInst = id;
    this.a.select(id);
    this.ui.update(true);
    const st = this.a.userState(id), host = $('#stageWrap').getBoundingClientRect();
    const n = this.copies(id).length, multi = this.all && n > 1;
    const suffix = multi ? ` (all ${n})` : '';
    const item = (label, fn, key) => h('button', { role: 'menuitem', type: 'button', class: 'mi', onclick: () => { this.closeMenu(); fn(); } }, h('span', {}, label), key ? h('kbd', {}, key) : null);
    const m = h('div', { class: 'popover ctxmenu', role: 'menu', 'aria-label': this.name(id) },
      h('div', { class: 'mh' }, this.name(id)),
      item((st === 'hide' ? 'Show' : 'Hide') + suffix, () => this.setSel('hide'), 'H'),
      item((st === 'fade' ? 'Show' : 'Fade') + suffix, () => this.setSel('fade'), 'T'),
      item((multi ? `Show only all ${n} copies` : 'Show only this part'), () => this.isolate(), 'I'),
      item('Focus on this part', () => this.focus(), 'Z'),
      n > 1 ? item(this.all ? 'Scope: switch to this piece only' : `Scope: switch to all ${n} copies`, () => this.setScope(!this.all)) : null,
      item('Show all parts', () => this.showAll(), 'Shift H'));
    m.style.left = Math.min(x - host.left, host.width - 230) + 'px';
    m.style.top = Math.min(y - host.top, host.height - 240) + 'px';
    $('#stageWrap').append(m);
    this.menu = m;
    this.menuFrom = document.activeElement;
    m.querySelector('button')?.focus();
    m.addEventListener('keydown', (e) => {
      const items = $$('[role=menuitem]', m), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { items[(i + 1) % items.length].focus(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { items[(i - 1 + items.length) % items.length].focus(); e.preventDefault(); }
      else if (e.key === 'Escape') { this.closeMenu(true); e.stopPropagation(); }
    });
    this.outside = (e) => { if (!m.contains(e.target)) this.closeMenu(); };
    setTimeout(() => document.addEventListener('pointerdown', this.outside), 0);
  }
  closeMenu(restore) {
    if (!this.menu) return;
    this.menu.remove();
    this.menu = null;
    document.removeEventListener('pointerdown', this.outside);
    if (restore) this.menuFrom?.focus?.();
  }
}
