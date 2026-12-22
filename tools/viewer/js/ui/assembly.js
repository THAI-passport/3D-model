// ui/assembly.js - panels for the assembly view: the step list (left), the step card (right), the timeline (dock) and the toolbar.
// Generic: stage titles, controls (sliders), post-print ops and tags all come from the manifest. No project names in here.
import * as THREE from '../three.js';
import { $, $$, h, fmt, icon } from '../core/dom.js';
import { toolbar, slider, dock, playButton, setPlaying, speedSelect, setDrawer, summary, phoneItems } from './shell.js';
import { viewsPanel } from './viewcube.js';
import { stepAt, optionValues, partSteps } from '../anim.js';
import { num } from '../core/expr.js';
import { VisUI } from './visibility.js';
import { tip } from './tooltip.js';

// `stages` is manifest.stages (or manifest.disassembly.stages): {id: "Title" | {title, kind}}
export const stageTitle = (stages, id) => { const v = stages[id]; return v == null ? id : typeof v === 'string' ? v : v.title || id; };
export const stageKind = (stages, id) => { const v = stages[id]; return v && typeof v === 'object' ? v.kind || null : null; };

export class AssemblyUI {
  /** ctx: {S, stage, onChange(), writeHash()} */
  constructor(ctx, asm, man) {
    this.ctx = ctx;
    this.a = asm;
    this.man = man;
    this.dis = asm.seq === 'disassembly' && !!man.disassembly;      // which sequence this panel shows
    this.steps = this.dis ? man.disassembly.steps : man.steps;
    this.stages = this.dis ? man.disassembly.stages : man.stages;
    this.single = !!man.model && this.steps.length < 2;             // one opened model: nothing to step through, so no list and no timeline
    this.key = '';
    this.vis = new VisUI(ctx, asm, this);
  }

  mount() {
    document.body.classList.toggle('single', this.single);
    this.buildLeft();
    this.buildDock();
    this.vis.mount();
    this.buildToolbar();
    this.update(true);
  }

  /** the hide / fade state changed (from any control, undo or a link): redraw what shows it */
  visChanged() {
    this.vis.sync();
    this.syncTools();
    this.update(true);
  }

  // ---- left: steps grouped by stage ---------------------------------------------------------------------------------------------
  buildLeft() {
    const a = this.a, man = this.man, left = $('#left');
    const idx = new Map(a.tl.steps.map((s) => [s.id, s.index]));
    const head = h('div', { class: 'panel-head' },
      h('div', { class: 'row' }, h('h2', {}, this.dis ? man.disassembly.title || 'Disassembly' : man.model ? 'Model' : 'Assembly'), h('span', { class: 'muted', id: 'stepCount' }, '')),
      h('div', { class: 'prog' }, h('i', { id: 'stepProg' })),
      this.optionsBlock());
    const list = h('ol', { class: 'steps', 'aria-label': (this.dis ? 'Disassembly' : man.model ? 'Model' : 'Assembly') + ' steps' });
    let prev = null, group = null, n = 0;
    for (const st of this.steps) {
      if (st.stage !== prev) {
        prev = st.stage;
        const kind = stageKind(this.stages, st.stage);
        const count = this.steps.filter((x) => x.stage === st.stage).length;
        group = h('ol', { class: 'stage-steps' });
        list.append(h('li', { class: 'stage' + (kind ? ' k-' + kind : '') },
          h('div', { class: 'stage-h' }, kind === 'post_print' ? icon('drill') : null, h('span', {}, stageTitle(this.stages, st.stage)),
            kind === 'post_print' ? h('span', { class: 'chip post' }, 'after printing') : null, h('span', { class: 'cnt' }, count)), group));
      }
      const on = idx.has(st.id);
      if (on) n++;
      const tags = [];
      if (st.optional) tags.push(h('span', { class: 'chip opt' }, 'optional'));
      const ol = this.optionLabel(st);
      if (ol) tags.push(h('span', { class: 'chip opt' }, ol));
      if (st.warn) tags.push(h('span', { class: 'chip warn' }, 'design finding'));
      if ((st.ops || []).some((o) => o.type === 'drill')) tags.push(h('span', { class: 'chip post' }, 'drill'));
      if (!on && this.dis && st.undo && !st.optional) tags.push(h('span', { class: 'chip' }, 'not needed'));
      const why = !on && st.option ? `Turn ${st.option.startsWith('!') ? 'off' : 'on'} "${this.optionLabel(st, true)}" above to include this step`
        : !on && this.dis ? 'Skipped: nothing to take out here with the options you chose' : '';
      const row = h('li', { class: 'step' + (on ? '' : ' off'), 'data-step': st.id, title: why },
        h('button', { class: 'step-b', disabled: !on, onclick: () => this.go(idx.get(st.id)) },
          h('span', { class: 'n' }, on ? n : '–'),
          h('span', { class: 't' }, h('span', { class: 'tt' }, st.title), tags.length ? h('span', { class: 'tags' }, tags) : null)));
      if (st.optional) {
        const sw = h('input', { type: 'checkbox', class: 'switch', title: on ? 'Skip this optional step' : 'Include this optional step', 'aria-label': 'Include ' + st.title,
          onchange: (e) => { a.setOption('optional', { ...a.opts.optional, [st.id]: e.target.checked }); this.buildLeft(); this.buildDock(); this.update(true); } });
        sw.checked = on;
        row.append(sw);
      }
      group.append(row);
    }
    left.replaceChildren(head, list);
  }

  /** the build options (manifest.options) as switches under the panel title; null when the design has none */
  optionsBlock() {
    const opts = this.man.options || [];
    if (!opts.length) return null;
    const vals = optionValues(this.man, this.ctx.S.options);
    const sum = opts.map((o) => `${o.label} ${vals[o.id] ? 'on' : 'off'}`).join(', ');
    const d = h('details', { class: 'opts', open: this.optsOpen || null, ontoggle: (e) => { this.optsOpen = e.target.open; } },
      h('summary', {}, h('span', { class: 'opts-h' }, 'Build options'), h('span', { class: 'os' }, sum)),
      ...opts.map((o) => {
        const sw = h('input', { type: 'checkbox', class: 'switch', id: 'opt-' + o.id, 'aria-describedby': o.help ? 'opth-' + o.id : null,
          onchange: (e) => this.setBuildOption(o.id, e.target.checked) });
        sw.checked = vals[o.id];
        return h('label', { class: 'opt', for: 'opt-' + o.id, title: o.help || '' }, sw, h('span', { class: 'ol' }, o.label),
          h('span', { class: 'onoff' + (vals[o.id] ? ' on' : '') }, vals[o.id] ? 'On' : 'Off'),
          o.hardware ? h('span', { class: 'oh', id: 'opth-' + o.id }, o.hardware) : null);
      }));
    return d;
  }

  /** a step's option as a short tag ("Ring screws", or "without Ring screws"); bare = the label alone */
  optionLabel(st, bare = false) {
    if (!st.option) return null;
    const id = st.option.replace(/^!/, '');
    const lab = (this.man.options || []).find((o) => o.id === id)?.label || id;
    return bare || !st.option.startsWith('!') ? lab : 'without ' + lab.toLowerCase();
  }

  setBuildOption(id, on) {
    const S = this.ctx.S;
    S.options = { ...S.options, [id]: on };
    S.playing = false;
    this.a.setOption('options', S.options);
    this.buildLeft();
    this.buildDock();
    this.update(true);
    $('#opt-' + id)?.focus();
  }

  /** step indices (0-based) where any copy of this part moves directly or as part of a @group */
  usedIn(partId) { return partSteps(this.a.tl, this.a.instById, partId); }
  /** one small button per step index: a click jumps to that step. `skip` leaves out the step already on screen */
  stepButtons(indices, skip = -1) {
    const a = this.a, kind = this.dis ? 'disassembly step' : 'step';
    return indices.filter((k) => k !== skip).map((k) => h('button', {
      type: 'button', class: 'chip link',
      ...tip(`Go to ${kind} ${k + 1}: ${a.tl.steps[k].title}`),
      onclick: () => this.go(k),
    }, String(k + 1)));
  }
  stepJumps(partId, skip = -1) { return this.stepButtons(this.usedIn(partId).direct, skip); }

  go(i, where) {
    const S = this.ctx.S;
    S.playing = false;
    this.a.seekStep(i, where);
    setDrawer(false);
    this.syncTools();
    this.update(true);
  }

  // ---- dock: proportional step segments --------------------------------------------------------------------------------------------
  buildDock() {
    if (this.single) { dock(); return; }
    const a = this.a, S = this.ctx.S;
    const track = h('div', { class: 'track', role: 'slider', tabindex: 0, 'aria-label': 'Timeline', 'aria-valuemin': 0, 'aria-valuemax': Math.round(a.total) });
    for (const s of a.tl.steps) {
      const kind = stageKind(this.stages, s.stage);
      track.append(h('button', { class: 'seg' + (s.raw.optional ? ' opt' : '') + (kind ? ' k-' + kind : ''), tabindex: -1, 'data-i': s.index, ...tip(`${s.index + 1}. ${s.title}`),
        style: { flexGrow: s.dur } }, h('i')));
    }
    let drag = false;
    const toT = (e) => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * a.total; };
    track.addEventListener('pointerdown', (e) => { drag = true; track.setPointerCapture(e.pointerId); S.playing = false; a.autoCam = true; a.setT(toT(e)); this.update(false); });
    track.addEventListener('pointermove', (e) => { if (drag) { a.setT(toT(e)); this.update(false); } });
    track.addEventListener('pointerup', () => { drag = false; this.update(true); });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'Home') this.go(0); else if (e.key === 'End') this.go(a.tl.steps.length - 1, 'end');
    });
    dock(
      h('button', { class: 'tbtn', ...tip('Previous step', '←'), onclick: () => this.stepBy(-1) }, icon('prev')),
      playButton('play', () => this.ctx.togglePlay()),
      h('button', { class: 'tbtn', ...tip('Next step', '→'), onclick: () => this.stepBy(1) }, icon('next')),
      track,
      h('span', { class: 'time', id: 'time' }),
      speedSelect(S.speed, (v) => { S.speed = v; }));
    setPlaying('play', S.playing);
  }

  stepBy(d) {
    const a = this.a;
    const cur = a.stepIndex;
    const target = d < 0 && a.T - a.step.t0 > 0.3 ? cur : cur + d;
    this.go(Math.max(0, Math.min(a.tl.steps.length - 1, target)));
  }

  // ---- toolbar ---------------------------------------------------------------------------------------------------------------------
  buildToolbar() {
    const a = this.a, one = this.single && this.man.instances.length < 2;      // one object: nothing to hide, see through or pull apart
    this.tools = toolbar([
      { group: 'View' },
      ...(this.single ? [] : [{ id: 'auto', icon: 'auto', label: 'Auto camera', pressed: () => a.autoCam, onClick: () => { a.autoCam = !a.autoCam; if (a.autoCam) a.applyCamera(0.5); } }]),
      { id: 'fit', icon: 'focus', label: 'Fit', key: 'F', phone: true, onClick: () => a.fit() },
      { id: 'views', icon: 'iso', label: 'Views', popover: () => viewsPanel(this.ctx.lookFrom) },
      { group: 'Show' },
      ...(one ? [] : [{ id: 'vis', icon: 'eye', label: 'Hide and fade', key: 'H', pressed: () => a.vis.any, popover: () => this.vis.railPanel() },
      { id: 'xray', icon: 'xray', label: 'X-ray', key: 'X', pressed: () => a.opts.xray, onClick: () => a.setOption('xray', !a.opts.xray) }]),
      ...(this.single ? [] : [{ id: 'ghost', icon: 'nextstep', label: 'Next step', key: 'G', pressed: () => a.opts.ghost, onClick: () => a.setOption('ghost', !a.opts.ghost) }]),
      { id: 'edges', icon: 'edges', label: 'Outlines', pressed: () => a.opts.edges, onClick: () => a.setOption('edges', !a.opts.edges) },
      { group: 'Section' },
      { id: 'measure', icon: 'measure', label: 'Measure', key: 'M', closes: true, pressed: () => this.ctx.measure.on, onClick: () => this.ctx.measure.toggle() },
      ...(this.man.model || this.ctx.hasPlates() ? [{ id: 'check', icon: 'overhang', label: 'Print check', key: 'P', closes: true, pressed: () => this.ctx.check.on, onClick: () => this.ctx.startCheck() }] : []),
      ...(one ? [] : [{ id: 'explode', icon: 'explode', label: 'Explode', key: 'E', pressed: () => a.opts.explode > 0, popover: () => {
        const s = slider({ label: 'Spread', min: 0, max: 150, step: 5, value: a.opts.explode * 100, unit: '%', exact: true, oninput: (v) => { a.setOption('explode', v / 100); this.syncTools(); } });
        return h('div', {}, h('h3', {}, 'Explode'), s, h('div', { class: 'mbtns' }, h('button', { class: 'btn small', type: 'button', onclick: () => s.set(0) }, 'Put back together'), h('button', { class: 'btn small', type: 'button', onclick: () => s.set(100) }, 'Full')));
      } }]),
      { id: 'section', icon: 'section', label: 'Section', pressed: () => a.opts.section.on, popover: () => this.sectionPop() },
      { group: 'Capture' },
      { id: 'shot', icon: 'shot', label: 'Picture', key: 'S', onClick: () => this.ctx.screenshot() },
      { id: 'link', icon: 'link', label: 'Copy link', onClick: () => this.ctx.copyLink() },
      ...(this.man.model ? [{ id: 'printer', icon: 'printer', label: 'Printer', more: true, onClick: () => this.ctx.pickPrinter() }] : []),
      ...phoneItems(this.ctx.setView),
    ]);
  }

  sectionPop() {
    const a = this.a, sc = a.opts.section;
    // the slider covers this model along the chosen axis, whatever its size, and counts from its own edge
    const range = (ax) => { const b = a.boundsOf(a.m.instances.map((i) => i.id)), k = 'xyz'.indexOf(ax); return b ? [b.lo[k], b.hi[k]] : [-400, 700]; };
    const [lo, hi] = range(sc.axis), at = sc.on && sc.pos >= lo && sc.pos <= hi ? sc.pos : (lo + hi) / 2;
    const set = (p) => { a.setOption('section', { ...a.opts.section, ...p }); box.checked = a.opts.section.on; this.syncTools(); };
    const box = h('input', { type: 'checkbox', checked: sc.on, onchange: (e) => set({ on: e.target.checked, pos: at }) });
    const place = slider({ label: { x: 'From the left', y: 'From the front', z: 'From the bottom' }[sc.axis], min: 0, max: hi - lo, step: 0.5, digits: 2, value: at - lo, unit: 'mm', exact: true, oninput: (v) => set({ pos: lo + v, on: true }) });
    const all = a.boundsOf(a.m.instances.map((i) => i.id));      // on a phone the panel would hide what is being cut
    if (all) requestAnimationFrame(() => { const el = place.closest('.popover'); if (el) this.ctx.stage.makeRoom(el, new THREE.Box3(new THREE.Vector3(...all.lo), new THREE.Vector3(...all.hi))); });
    return h('div', {}, h('h3', {}, 'Section'),
      h('label', { class: 'row-l' }, box, 'Cut the model'),
      h('div', { class: 'seg-ctl' }, ...[['x', 'across the width'], ['y', 'across the depth'], ['z', 'level']].map(([ax, name]) => h('button', { type: 'button', ...tip(`Cut ${name}`), 'aria-pressed': String(sc.axis === ax), onclick: (e) => { const [l, u] = range(ax); set({ axis: ax, on: true, pos: (l + u) / 2 }); e.target.closest('.popover').replaceChildren(this.sectionPop()); } }, ax.toUpperCase()))),
      place, h('div', { class: 'mbtns' }, h('button', { class: 'btn small', type: 'button', onclick: () => place.set((hi - lo) / 2) }, 'Middle'),
        h('button', { class: 'btn small', type: 'button', onclick: () => set({ flip: !a.opts.section.flip, on: true, pos: a.opts.section.on ? a.opts.section.pos : at }) }, 'Other half')));
  }

  syncTools() { this.tools?.sync(); }

  // ---- per-frame + per-step updates --------------------------------------------------------------------------------------------
  update(force) {
    const a = this.a, S = this.ctx.S, st = a.step;
    if (!st) return;
    const n = a.tl.steps.length;
    const tm = $('#time');
    if (tm) tm.textContent = `${st.index + 1} / ${n}`;
    const track = $('#dock .track');
    if (track) {
      track.setAttribute('aria-valuenow', Math.round(a.T));
      track.setAttribute('aria-valuetext', `Step ${st.index + 1} of ${n}: ${st.title}`);
      for (const seg of track.children) {
        const i = +seg.dataset.i, s = a.tl.steps[i];
        seg.classList.toggle('past', i < st.index);
        seg.classList.toggle('cur', i === st.index);
        seg.firstChild.style.width = i < st.index ? '100%' : i > st.index ? '0%' : (Math.min(1, (a.T - s.t0) / s.dur) * 100).toFixed(1) + '%';
      }
    }
    const key = st.id + '|' + (S.selInst || '') + '|' + a.vis.rev;   // not the slider values: rebuilding the card mid-drag would drop the slider
    if (!force && key === this.key) return;
    this.key = key;
    $('#stepCount').textContent = `step ${st.index + 1} of ${n}`;
    $('#stepProg').style.width = (((st.index + 1) / n) * 100).toFixed(1) + '%';
    for (const e of $$('#left .step')) {
      const i = a.tl.steps.findIndex((s) => s.id === e.dataset.step);
      const cur = i === st.index;
      e.classList.toggle('cur', cur);
      e.classList.toggle('past', i >= 0 && i < st.index);
      const b = e.firstChild;
      if (cur) { b.setAttribute('aria-current', 'step'); e.scrollIntoView({ block: 'nearest' }); } else b.removeAttribute('aria-current');
    }
    this.vis.sync();
    this.buildCard();
    this.ctx.writeHash();
  }

  // ---- right: the step card -------------------------------------------------------------------------------------------------------
  buildCard() {
    const a = this.a, man = this.man, st = a.step, raw = st.raw, S = this.ctx.S;
    const kind = stageKind(this.stages, st.stage);
    const insts = [...st.targets].map((id) => a.instById.get(id));
    const byPart = new Map();
    for (const i of insts) byPart.set(i.part, (byPart.get(i.part) || 0) + 1);
    const notice = this.vis.notice();
    const out = [
      notice,
      h('div', { class: 'card-top' }, h('span', { class: 'pill' + (kind ? ' k-' + kind : '') }, kind === 'post_print' ? icon('drill') : null, stageTitle(this.stages, st.stage)),
        h('span', { class: 'muted' }, `Step ${st.index + 1} of ${a.tl.steps.length}`), raw.optional ? h('span', { class: 'chip opt' }, 'optional') : null,
        this.optionLabel(raw) ? h('span', { class: 'chip opt' }, this.optionLabel(raw)) : null),
      h('h1', { class: 'step-title' }, st.title),
      h('p', { class: 'step-text' }, st.text),
    ];
    let line = [st.title, `step ${st.index + 1} of ${a.tl.steps.length}`];
    if (man.model) {
      const b = a.boundsOf(st.targets), size = b ? b.hi.map((v, k) => fmt(v - b.lo[k])).join(' × ') + ' mm' : '';
      // the bar has room for whole millimetres; the details have the decimals
      const short = b ? b.hi.map((v, k) => { const x = v - b.lo[k]; return fmt(x, x < 10 ? 1 : 0); }).join(' × ') + ' mm' : '';
      line = [short, insts.length > 1 ? `${insts.length} objects` : ''];
      if (this.single) out.splice(1, 1);
      out.push(h('dl', { class: 'kv' }, h('dt', {}, 'Size'), h('dd', {}, size), h('dt', {}, 'Volume'), h('dd', {}, fmt(insts.reduce((s, i) => s + i.vol, 0) / 1000) + ' cm³'),
        h('dt', {}, 'Triangles'), h('dd', {}, insts.reduce((s, i) => s + i.tris, 0).toLocaleString('en'))));
    }
    const fit = S.mem?.card.fit;
    if (man.model) {
      if (fit && !fit.easy) line[1] = fit.ok ? 'Check fit' : 'Does not fit';
      out.push(h('div', { class: 'card fit' }, h('h3', {}, fit ? 'Printer' : 'Does it fit your printer?'), fit ? h('p', { class: fit.easy ? 'okc' : 'warnc' }, icon(fit.easy ? 'check' : 'warn'), h('span', {}, fit.text)) : null,
        fit?.lines.length ? h('ul', { class: 'small' }, fit.lines.map((l) => h('li', {}, l))) : null,
        h('button', { class: 'btn', type: 'button', onclick: () => this.ctx.pickPrinter() }, fit ? 'Change printer' : 'Pick a printer')));
    }
    const picked = S.selInst && a.instById.get(S.selInst);
    if (picked) line = [picked.label || man.parts[picked.part]?.title || picked.part, picked.bbox.slice(3).map((v, k) => fmt(v - picked.bbox[k])).join(' × ') + ' mm'];
    summary(...line);
    // sliders from the spec ("controls"): shown in the steps they list
    for (const c of man.controls || []) {
      if (c.show_in && !c.show_in.includes(st.id)) continue;
      const ev = (x, d) => (x == null ? d : num(x, man.params));
      const v = a.opts.vars[c.var] ?? ev(c.default, 0);
      out.push(h('section', { class: 'card ctl' }, h('h3', {}, c.label),
        slider({ label: c.short || c.label, min: ev(c.min, 0), max: ev(c.max, 100), step: c.step || 1, value: v, unit: c.unit || '', digits: c.digits || 0, id: 'ctl-' + c.id,
          oninput: (x) => this.setControl(c, x) }),
        c.help ? h('p', { class: 'muted small' }, c.help) : null));
    }
    // post-print operations in this step
    const ops = a.tl.ops.filter((o) => o.step === st);
    const drills = ops.filter((o) => o.type === 'drill');
    if (drills.length) {
      const groups = new Map();
      for (const d of drills) { const k = `${fmt(d.dia, 1)}|${fmt(d.depth - d.surface, 1)}|${d.label}`; groups.set(k, [...(groups.get(k) || []), d]); }
      out.push(h('section', { class: 'card op' }, h('h3', {}, icon('drill'), 'Drilling'),
        ...[...groups.values()].map((g) => h('div', { class: 'op-row' }, h('span', { class: 'big' }, g.length + ' ×'),
          h('div', {}, h('div', {}, g[0].label || `Ø${fmt(g[0].dia)} mm`), h('div', { class: 'muted small' }, `Ø${fmt(g[0].dia)} mm bit, ${fmt(g[0].depth - g[0].surface)} mm into the part`)))),
        h('p', { class: 'muted small' }, 'Drill straight, with the part supported underneath. Clear the chips between holes.')));
    }
    for (const c of ops.filter((o) => o.type === 'callout')) out.push(h('section', { class: 'card op' }, h('h3', {}, icon('info'), 'Note'), c.text));
    if (!man.model && (byPart.size || st.groupTargets.size)) {
      const list = h('ul', { class: 'parts' });
      for (const [pid, cnt] of byPart) {
        const p = man.parts[pid] || { title: pid, color: 'var(--color-muted)', kind: 'printed' };
        list.append(h('li', {}, h('span', { class: 'sw' + (p.kind === 'hardware' ? ' hw' : ''), style: { background: p.color } }),
          h('span', { class: 'pn' }, (cnt > 1 ? cnt + ' × ' : '') + p.title), p.kind === 'hardware' ? h('span', { class: 'chip' }, 'buy') : null,
          ...(() => { const j = this.stepJumps(pid, st.index); return j.length ? [h('span', { class: 'also-wrap' }, h('span', { class: 'also muted small' }, this.dis ? 'also in disassembly step' : 'also in step'), ...j)] : []; })()));
      }
      if (st.groupTargets.size) list.append(h('li', { class: 'muted' }, 'The assembled ' + [...st.groupTargets].map((g) => man.groups[g]?.title || g).join(', ') + ' moves as one piece'));
      out.push(h('section', { class: 'card' }, h('h3', {}, kind === 'post_print' ? 'Parts and tools' : 'Parts in this step'), list));
    }
    // the faint parts in the 3D view are the NEXT step's parts (the "Next step" tool): say so, so they never read as part of this step
    if (a.opts.ghost && a.nextTargets?.size) {
      const names = [...new Set([...a.nextTargets].map((id) => man.parts[a.instById.get(id)?.part]?.title).filter(Boolean))];
      if (names.length) out.push(h('p', { class: 'muted small vpreview' }, `Faint in the 3D view: what the next step adds (${names.join(', ')}). It is not placed yet. Turn it off with the Next step tool (G).`));
    }
    if (insts.some((i) => i.pose === 'DERIVED'))
      out.push(h('section', { class: 'card note dv' }, h('h3', {}, 'Illustrative position'), 'The CAD does not place this part itself: its position is worked out from the pocket it goes into and checked on the Checks page.'));
    if (raw.verified) out.push(h('section', { class: 'card note ok' }, h('h3', {}, icon('check'), 'Verified in CAD'), raw.verified));
    if (raw.warn) out.push(h('section', { class: 'card note warn' }, h('h3', {}, icon('warn'), 'Design finding'), raw.warn));
    if (raw.notVerified) out.push(h('section', { class: 'card note warn' }, h('h3', {}, 'Not verified'), raw.notVerified));
    const pc = this.vis.partsCard();
    if (pc) out.push(pc);
    if (S.selInst && a.instById.has(S.selInst)) {
      const i = a.instById.get(S.selInst), p = man.parts[i.part] || {};
      const copies = a.copies(i.id).length, stepN = a.tl.steps.findIndex((s) => s.targets.has(i.id)) + 1;
      // read-only: what it is. The actions are in the bar over the 3D view and in the list above.
      out.push(h('section', { class: 'card sel', 'aria-label': 'Selected part' }, h('h3', {}, i.label || p.title || i.part), p.role ? h('p', {}, p.role) : null,
        h('dl', { class: 'kv' }, h('dt', {}, 'Kind'), h('dd', {}, p.kind === 'hardware' ? 'bought hardware' : 'printed part'),
          h('dt', {}, 'Volume'), h('dd', {}, fmt(i.vol / 1000) + ' cm³'),
          h('dt', {}, this.dis ? 'Taken out in' : 'Placed in'), h('dd', {}, stepN ? `step ${stepN}` : 'not in this sequence'),
          ...(() => {
            const { direct, group } = this.usedIn(i.part);
            const dj = this.stepButtons(direct), gj = this.stepButtons(group);
            const rows = [];
            if (dj.length) rows.push(h('dt', {}, this.dis ? 'In disassembly step' : 'Used in step'), h('dd', { class: 'jumps' }, ...dj));
            if (gj.length) rows.push(h('dt', {}, this.dis ? 'Moves with group (dis.)' : 'Moves with group'), h('dd', { class: 'jumps' }, ...gj));
            return rows;
          })(),
          h('dt', {}, 'Copies'), h('dd', {}, String(copies)),
          h('dt', {}, 'On screen'), h('dd', {}, { show: 'Shown', fade: 'Faded', hide: 'Hidden' }[a.userState(i.id)]))));
    }
    if (!man.model) out.push(h('p', { class: 'foot muted small' }, raw.src ? ['From ', h('code', {}, raw.src), '. '] : null, 'CAD only: nothing here has been printed or fit-tested.'));
    $('#right').replaceChildren(...out.filter(Boolean));
  }

  setControl(c, v) {
    const a = this.a, S = this.ctx.S;
    S.playing = false;
    setPlaying('play', false);
    const live = c.live_in || [];
    if (live.length && !live.includes(a.step.id) && c.seek) {
      const s = a.tl.steps.find((x) => x.id === c.seek);
      if (s) a.setT(s.t1 - 1e-6, { camera: false });
    }
    a.setVar(c.var, v);
    if (a.autoCam) a.applyCamera(0.3);
    this.update(false);
  }
}

export { stepAt };
