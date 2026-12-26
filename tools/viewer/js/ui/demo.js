// ui/demo.js - generic Blueprint UI panel & dock for interactive device demos (spin_launcher and mechanism).
// Uses only :root CSS tokens, h() DOM builders, slider({exact: true}) and TOOL_HELP ids. Zero project names hardcoded.
import { $, h, fmt, icon } from '../core/dom.js';
import { toolbar, slider, dock, speedSelect, summary, phoneItems } from './shell.js';
import { viewsPanel } from './viewcube.js';
import { tip } from './tooltip.js';
import { num } from '../core/expr.js';

export class DemoUI {
  constructor(ctx, view, man) {
    this.ctx = ctx;
    this.v = view;
    this.man = man;
    this.demo = man.demo;
    this.edges = true;
    this.sliders = new Map();
    this.hud = null;
  }

  mount() {
    $('#left').replaceChildren();
    this.buildToolbar();
    this.buildDock();
    this.buildRight();
    this.v.onTick = () => this.syncLive();
    this.syncLive();
  }

  buildToolbar() {
    this.tools = toolbar([
      { group: 'View' },
      { id: 'fit', icon: 'focus', label: 'Fit', key: 'F', phone: true, onClick: () => this.v.fit() },
      { id: 'views', icon: 'iso', label: 'Views', popover: () => viewsPanel(this.ctx.lookFrom) },
      { group: 'Show' },
      { id: 'edges', icon: 'edges', label: 'Outlines', pressed: () => this.edges, onClick: () => { this.edges = !this.edges; this.v.setEdges(this.edges); } },
      { group: 'Capture' },
      { id: 'shot', icon: 'shot', label: 'Picture', key: 'S', onClick: () => this.ctx.screenshot() },
      { id: 'link', icon: 'link', label: 'Copy link', onClick: () => this.ctx.copyLink() },
      ...phoneItems(this.ctx.setView),
    ]);
  }

  buildDock() {
    if (this.demo.kind === 'spin_launcher') {
      const sim = this.v.sim;
      const btnLaunch = h('button', { class: 'btn primary small', id: 'btnDemoLaunch', type: 'button', ...tip('Launch with the current strength and angle', 'Space'), onclick: () => this.launch() },
        icon('play'), h('span', {}, 'Launch'));
      const btnAnother = h('button', { class: 'btn small', id: 'btnDemoAnother', type: 'button', hidden: true, ...tip('Load another top into the same arena'), onclick: () => this.another() }, h('span', { class: 'dl-wide' }, 'Launch another'), h('span', { class: 'dl-thin' }, '+ Top'));
      const btnReset = h('button', { class: 'btn small', id: 'btnDemoReset', type: 'button', ...tip('Clear the arena and reset', 'R'), onclick: () => this.reset() },
        icon('refresh'), h('span', { class: 'dl-wide' }, 'Reset'));
      const spd = h('select', { class: 'speed', ...tip('Simulation speed'), onchange: (e) => { this.v.speed = parseFloat(e.target.value); } },
        ...[0.25, 0.5, 1, 2].map((x) => h('option', { value: x, selected: x === this.v.speed }, x + '×')));
      dock(btnLaunch, btnAnother, btnReset, spd);
      return;
    }
    // mechanism kind
    if (this.demo.sweep) {
      const btn = h('button', { class: 'btn primary small', id: 'btnDemoSweep', type: 'button', ...tip('Sweep smoothly across the range', 'Space'), onclick: () => this.toggleSweep() },
        icon('play'), h('span', {}, 'Sweep'));
      const rst = h('button', { class: 'btn small', type: 'button', ...tip('Reset to defaults', 'R'), onclick: () => this.resetMechanism() },
        icon('refresh'), h('span', {}, 'Reset'));
      dock(btn, rst);
    } else dock();
  }

  buildRight() {
    const dm = this.demo;
    const out = [
      h('div', { class: 'card-top' },
        h('span', { class: 'pill' }, dm.tab_label || 'Demo'),
        h('span', { class: 'chip warn' }, 'CAD simulation')),
      h('h1', { class: 'step-title' }, dm.title),
      dm.text ? h('p', { class: 'step-text' }, dm.text) : null,
    ];

    if (dm.kind === 'spin_launcher') {
      const sim = this.v.sim;
      // 1. Live telemetry block
      const speedVal = h('b', { id: 'demoRpm' }, '–');
      const timeVal = h('b', { id: 'demoTime' }, '0.0 s');
      const tiltVal = h('b', { id: 'demoTilt' }, '–');
      const stateVal = h('b', { id: 'demoState' }, 'Ready');
      this.hud = { speedVal, timeVal, tiltVal, stateVal };
      out.push(h('div', { class: 'stats demo-stats', 'aria-live': 'polite' },
        h('div', {}, speedVal, h('span', {}, 'spin speed')),
        h('div', {}, timeVal, h('span', {}, 'spin time')),
        h('div', {}, tiltVal, h('span', {}, 'tilt angle')),
        h('div', {}, stateVal, h('span', {}, 'status'))));

      // 2. Payload picker (when > 1 payload)
      if (dm.payloads.length > 1) {
        const list = h('div', { class: 'demo-picks', role: 'radiogroup', 'aria-label': 'Choose item to launch' },
          dm.payloads.map((pl) => {
            const on = pl.id === sim.selectedId;
            return h('button', {
              type: 'button', class: 'demo-pick', role: 'radio', 'aria-checked': String(on), 'data-payload': pl.id,
              onclick: () => { sim.selectPayload(pl.id); this.v.sync(); this.syncPicks(); this.syncLive(); },
            },
            h('span', { class: 'dp-t' }, pl.label),
            h('span', { class: 'dp-m mono' }, `${fmt(pl.physics.mass_kg * 1000, 1)} g`),
            pl.note ? h('span', { class: 'dp-n muted small' }, pl.note) : null);
          }));
        out.push(h('section', { class: 'card' }, h('h3', {}, 'Choose top'), list));
      }

      // 3. Interactive sliders (pull strength, launch tilt, direction, grip)
      this.sliders.clear();
      const ctrlWrap = h('section', { class: 'card demo-ctls' }, h('h3', {}, 'Launch settings'));
      for (const c of dm.controls) {
        const s = slider({
          label: c.label, min: c.min, max: c.max, step: c.step || 1, digits: c.digits || 0,
          value: sim.values[c.id], unit: c.unit || '', exact: true,
          oninput: (val) => { sim.setValue(c.id, val); this.v.sync(); this.syncLive(); },
        });
        this.sliders.set(c.id, s);
        ctrlWrap.append(s, c.help ? h('p', { class: 'muted small demo-help' }, c.help) : null);
      }
      out.push(ctrlWrap);

      // 4. Arena battle list (when 2+ tops launched)
      const arenaCard = h('section', { class: 'card', id: 'demoArenaCard', hidden: true },
        h('h3', {}, 'In the arena'), h('ul', { class: 'demo-arena', id: 'demoArenaList' }));
      out.push(arenaCard);

      // 5. Primary launch action inside panel too (handy on phones when sheet is open)
      out.push(h('div', { class: 'demo-actions' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => this.launch() }, icon('play'), 'Launch'),
        h('button', { class: 'btn', type: 'button', onclick: () => this.reset() }, icon('refresh'), 'Reset')));
    } else {
      // mechanism kind
      this.sliders.clear();
      const ctrlWrap = h('section', { class: 'card demo-ctls' }, h('h3', {}, 'Controls'));
      for (const cid of dm.controls) {
        const c = (this.man.controls || []).find((x) => x.id === cid);
        if (!c) continue;
        const lo = num(c.min, this.man.params || {}), hi = num(c.max, this.man.params || {});
        const s = slider({
          label: c.label, min: lo, max: hi, step: c.step || 1, digits: c.digits || 0,
          value: this.v.mech.vars[c.var], unit: c.unit || '', exact: true,
          oninput: (val) => { this.v.mech.sweeping = false; this.v.mech.vars[c.var] = val; this.v.sync(); this.syncLive(); },
        });
        this.sliders.set(c.var, s);
        ctrlWrap.append(s, c.help ? h('p', { class: 'muted small demo-help' }, c.help) : null);
      }
      out.push(ctrlWrap);
      if (dm.presets?.length) {
        out.push(h('section', { class: 'card' }, h('h3', {}, 'Presets'),
          h('div', { class: 'demo-presets' }, dm.presets.map((pr) => h('button', {
            class: 'btn small', type: 'button',
            onclick: () => {
              this.v.mech.sweeping = false;
              Object.assign(this.v.mech.vars, pr.vars);
              for (const [k, val] of Object.entries(pr.vars)) this.sliders.get(k)?.set(val);
              this.v.sync(); this.syncLive();
            },
          }, pr.label)))));
      }
    }

    // Honesty caveat (mandatory)
    out.push(h('section', { class: 'card note warn' }, h('h3', {}, icon('warn'), 'Simulated in CAD'), dm.caveat));
    if (dm.surface?.label) out.push(h('p', { class: 'foot muted small' }, `${dm.surface.label}. CAD only: not physically tested.`));
    $('#right').replaceChildren(...out.filter(Boolean));
  }

  syncPicks() {
    const id = this.v.sim.selectedId;
    for (const b of document.querySelectorAll('.demo-pick')) b.setAttribute('aria-checked', String(b.dataset.payload === id));
  }

  launch() {
    if (this.demo.kind !== 'spin_launcher') return;
    this.v.sim.launch();
    this.v.sync();
    this.syncLive();
    this.ctx.stage.request();
  }

  another() {
    if (this.demo.kind !== 'spin_launcher') return;
    const sim = this.v.sim;
    const activeIds = new Set(sim.active.filter((b) => b.phase !== 'stopped').map((b) => b.id));
    const next = this.demo.payloads.find((p) => !activeIds.has(p.id)) || this.demo.payloads[0];
    sim.selectedId = next.id;
    sim.prepareAnother();
    this.syncPicks();
    this.v.sync();
    this.syncLive();
  }

  reset() {
    if (this.demo.kind !== 'spin_launcher') return;
    this.v.sim.reset();
    this.v.sync();
    this.syncLive();
  }

  toggleSweep() {
    if (!this.v.mech) return;
    this.v.mech.sweeping = !this.v.mech.sweeping;
    this.syncLive();
    this.ctx.stage.request();
  }

  resetMechanism() {
    if (!this.v.mech) return;
    this.v.mech.sweeping = false;
    for (const cid of this.demo.controls || []) {
      const c = (this.man.controls || []).find((x) => x.id === cid);
      if (!c) continue;
      const def = num(c.default ?? c.min ?? 0, this.man.params || {});
      this.v.mech.vars[c.var] = def;
      this.sliders.get(c.var)?.set(def);
    }
    this.v.sync();
    this.syncLive();
  }

  syncLive() {
    if (this.demo.kind === 'spin_launcher') {
      const sim = this.v.sim, hud = this.hud;
      const focus = sim.active[sim.active.length - 1] || null;
      const pv = sim.preview();
      if (hud) {
        if (sim.phase === 'ready') {
          hud.speedVal.textContent = `~${pv.rpmRelease.toLocaleString('en')} rpm`;
          hud.timeVal.textContent = '0.0 s';
          hud.tiltVal.textContent = `${fmt(sim.launchAngle, 0)}°`;
          hud.stateVal.textContent = pv.willTipFast ? 'Steep tilt' : 'Ready';
        } else if (sim.phase === 'pulling') {
          hud.speedVal.textContent = `${Math.round(pv.rpmRaw * sim.pullFrac).toLocaleString('en')} rpm`;
          hud.timeVal.textContent = '0.0 s';
          hud.tiltVal.textContent = `${fmt(sim.launchAngle, 0)}°`;
          hud.stateVal.textContent = 'Pulling';
        } else if (focus) {
          hud.speedVal.textContent = `${Math.round(focus.rpm).toLocaleString('en')} rpm`;
          hud.timeVal.textContent = `${fmt(focus.spinTime ?? focus.t, 1)} s`;
          hud.tiltVal.textContent = `${fmt(focus.leanDeg, 1)}°`;
          hud.stateVal.textContent = focus.phase === 'spinning' ? (focus.leanDeg > focus.limitDeg * 0.65 ? 'Wobbling' : 'Spinning')
            : focus.phase === 'tumbling' ? 'Rim down' : 'Stopped';
        }
      }
      // phone bottom bar summary
      if (sim.phase === 'ready') summary(`${sim.payload().label}, ~${pv.rpmRelease.toLocaleString('en')} rpm`, `${fmt(sim.launchAngle, 0)}° tilt`);
      else if (focus) summary(`${focus.label}, ${Math.round(focus.rpm).toLocaleString('en')} rpm`, `${fmt(focus.spinTime ?? focus.t, 1)} s`);
      // show "Launch another" when at least one top is spinning and we have another payload
      const anotherBtn = $('#btnDemoAnother');
      if (anotherBtn) {
        const canAdd = this.demo.payloads.length > 1 && sim.phase === 'free' && sim.active.some((b) => b.phase === 'spinning') && sim.active.length < this.demo.payloads.length;
        anotherBtn.hidden = !canAdd;
      }
      const launchBtn = $('#btnDemoLaunch');
      if (launchBtn) {
        const busy = sim.phase === 'pulling' || sim.phase === 'lifting';
        launchBtn.disabled = busy;
        launchBtn.lastChild.textContent = sim.phase === 'free' ? 'Launch again' : 'Launch';
      }
      const arenaCard = $('#demoArenaCard'), arenaList = $('#demoArenaList');
      if (arenaCard && arenaList) {
        arenaCard.hidden = sim.active.length < 2;
        if (!arenaCard.hidden) {
          arenaList.replaceChildren(...sim.active.map((b) => h('li', {},
            h('span', { class: 'da-n' }, b.label),
            h('span', { class: 'mono' }, `${Math.round(b.rpm)} rpm, ${fmt(b.spinTime ?? b.t, 1)} s`),
            h('span', { class: 'chip' + (b.phase === 'spinning' ? '' : ' opt') }, b.phase === 'spinning' ? 'up' : 'down'))));
        }
      }
      return;
    }
    // mechanism kind
    const btn = $('#btnDemoSweep');
    if (btn) {
      btn.replaceChildren(icon(this.v.mech.sweeping ? 'pause' : 'play'), h('span', {}, this.v.mech.sweeping ? 'Pause' : 'Sweep'));
    }
    if (this.v.mech.sweeping && this.demo.sweep) {
      const s = this.sliders.get(this.demo.sweep.var);
      if (s) s.set(this.v.mech.vars[this.demo.sweep.var]);
    }
    summary(this.demo.title, this.v.mech.sweeping ? 'Sweeping' : 'Interactive');
  }
}
