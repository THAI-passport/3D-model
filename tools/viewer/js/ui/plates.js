// ui/plates.js - panels for the plates view: packages and plates (left), plate facts, colour legend and objects (right), the layer
// simulation (dock) and the toolbar.
import { $, h, fmt, icon } from '../core/dom.js';
import { toolbar, dock, playButton, setPlaying, speedSelect, setDrawer, summary, phoneItems } from './shell.js';

export class PlatesUI {
  /** ctx: {S, stage, index, writeHash, showPlates(), gotoAssemblyPart(part)} */
  constructor(ctx, plv, doc, man) {
    this.ctx = ctx;
    this.p = plv;
    this.doc = doc;
    this.man = man;
  }

  parts() { return this.man?.parts || {}; }

  mount() {
    this.buildLeft();
    this.buildDock();
    const st = this.ctx.stage;
    this.tools = toolbar([
      { id: 'top', icon: 'top', label: 'Top', onClick: () => st.setView({ ...this.p.view(90), az: 0 }, 0.5) },
      { id: 'iso', icon: 'iso', label: 'Angled', phone: true, onClick: () => st.setView({ ...this.p.view(45), az: 20 }, 0.5) },
      { id: 'measure', icon: 'measure', label: 'Measure', key: 'M', closes: true, pressed: () => this.ctx.measure.on, onClick: () => this.ctx.measure.toggle() },
      { id: 'check', icon: 'overhang', label: 'Print check', key: 'P', closes: true, pressed: () => this.ctx.check.on, onClick: () => this.ctx.startCheck() },
      'sep',
      { id: 'shot', icon: 'shot', label: 'Save a picture', key: 'S', onClick: () => this.ctx.screenshot() },
      ...phoneItems(this.ctx.setView),
    ]);
  }

  buildLeft() {
    const S = this.ctx.S, doc = this.doc;
    const list = h('ul', { class: 'pkgs' });
    for (const pk of doc.packages) {
      const cur = pk.id === S.pkg;
      const objs = pk.plates.reduce((n, p) => n + p.items.length, 0);
      const li = h('li', { class: 'pkg' + (cur ? ' cur' : '') },
        h('button', { class: 'pkg-b', 'aria-current': cur ? 'true' : null, onclick: () => { if (!cur) { S.pkg = pk.id; S.plate = 'all'; this.ctx.showPlates(); setDrawer(false); } } },
          h('span', { class: 'pt' }, pk.title), pk.hours != null ? h('span', { class: 'ph' }, fmt(pk.hours) + ' h') : null,
          h('span', { class: 'muted small' }, `${pk.plates.length} plate${pk.plates.length > 1 ? 's' : ''}, ${objs} objects`)));
      if (cur) {
        const chips = h('div', { class: 'plate-chips', role: 'group', 'aria-label': 'Plates' });
        if (pk.plates.length > 1) chips.append(h('button', { 'aria-pressed': String(S.plate === 'all'), onclick: () => { S.plate = 'all'; this.ctx.showPlates(); } }, 'All'));
        for (const pl of pk.plates) {
          const tight = pl.margin != null && pl.margin < (this.ctx.index.min_margin || 0);
          chips.append(h('button', { 'aria-pressed': String(S.plate === pl.n), title: pl.name, class: tight ? 'tight' : '', onclick: () => { S.plate = pl.n; this.ctx.showPlates(); setDrawer(false); } },
            h('b', {}, pl.n), pl.hours != null ? h('span', {}, pl.hours + ' h') : null));
        }
        li.append(chips);
      }
      list.append(li);
    }
    $('#left').replaceChildren(h('div', { class: 'panel-head' }, h('div', { class: 'row' }, h('h2', {}, 'Print plates'), h('span', { class: 'muted' }, doc.bed[0] ? 'bed ' + doc.bed.join(' × ') + ' mm' : 'bed not known'))), list);
  }

  buildDock() {
    const S = this.ctx.S;
    const range = h('input', { type: 'range', class: 'layer', id: 'layer', min: 0, max: 100, step: 0.2, value: 100, 'aria-label': 'Print height',
      oninput: (e) => { S.printing = false; this.p.setLayerMM(+e.target.value >= this.p.maxZ ? null : +e.target.value); this.sync(); } });
    dock(playButton('play', () => this.ctx.togglePlay()), h('span', { class: 'dock-l' }, icon('layers'), 'Print'), range, h('span', { class: 'time', id: 'time' }),
      h('button', { class: 'btn small', onclick: () => { S.printing = false; this.p.setLayerMM(null); this.sync(); } }, 'Finished'),
      speedSelect(S.speed, (v) => { S.speed = v; }));
    this.sync();
  }

  sync() {
    const p = this.p, S = this.ctx.S;
    const sl = $('#layer'), tm = $('#time');
    if (sl) { sl.max = Math.ceil(p.maxZ || 1); if (document.activeElement !== sl) sl.value = p.layerMM ?? p.maxZ; }
    if (tm) tm.textContent = p.layerMM == null ? `${fmt(p.maxZ)} mm tall` : `layer ${Math.round(p.layerMM / 0.2)} at ${fmt(p.layerMM)} mm`;
    setPlaying('play', S.printing);
  }

  buildRight(sel) {
    const p = this.p, S = this.ctx.S, doc = this.doc, parts = this.parts();
    const pkg = doc.packages.find((x) => x.id === S.pkg);
    const plates = S.plate === 'all' ? pkg.plates : [pkg.plates[S.plate - 1]];
    const items = plates.flatMap((pl) => pl.items.map((it, idx) => ({ pl, it, idx })));
    const hours = plates.reduce((s, pl) => s + (pl.hours || 0), 0);
    const known = plates.some((pl) => pl.hours != null), margins = plates.map((pl) => pl.margin).filter((m) => m != null), marginMin = margins.length ? Math.min(...margins) : null;
    const tall = Math.max(...items.map((x) => x.it.bbox[5]));
    const minM = this.ctx.index.min_margin || 0;
    const out = [
      h('div', { class: 'card-top' }, h('span', { class: 'pill' }, icon('layers'), pkg.title), S.plate !== 'all' ? h('span', { class: 'muted' }, `plate ${S.plate} of ${pkg.plates.length}`) : null),
      h('h1', { class: 'step-title' }, S.plate === 'all' ? `${pkg.plates.length} plate${pkg.plates.length > 1 ? 's' : ''}` : plates[0].name || `Plate ${S.plate}`),
      h('div', { class: 'stats' },
        known ? h('div', {}, h('b', {}, fmt(hours) + ' h'), h('span', {}, 'print time')) : null,
        h('div', {}, h('b', {}, items.length), h('span', {}, 'objects')),
        marginMin != null ? h('div', { class: marginMin < minM ? 'bad' : '' }, h('b', {}, fmt(marginMin) + ' mm'), h('span', {}, 'edge margin')) : null,
        h('div', {}, h('b', {}, fmt(tall) + ' mm'), h('span', {}, 'tallest'))),
      h('p', { class: 'muted small' }, (known ? 'Times are the slicer-model estimate (±10 %). ' : '') + 'Layouts are read from the 3MF files, so this is exactly what the printer gets.'),
    ];
    summary(sel ? sel.it.name : S.plate === 'all' && plates.length > 1 ? `${plates.length} plates` : plates[0].name || `Plate ${plates[0].n}`, `${items.length} object${items.length > 1 ? 's' : ''}`);
    // legend: one row per part, with its count; hover highlights every copy
    const byPart = new Map();
    for (const x of items) byPart.set(x.it.part, [...(byPart.get(x.it.part) || []), x]);
    const legend = h('ul', { class: 'legend' });
    for (const [pid, xs] of byPart) {
      const part = parts[pid] || { title: pid, color: 'var(--color-muted)' };
      legend.append(h('li', { tabindex: 0, onpointerenter: () => p.highlightMany(xs.map((x) => p.byKey(x.pl.n, x.idx))), onpointerleave: () => p.highlight(null),
        onclick: () => this.select(p.byKey(xs[0].pl.n, xs[0].idx)), onkeydown: (e) => { if (e.key === 'Enter') e.currentTarget.click(); } },
        h('span', { class: 'sw', style: { background: part.color } }), h('span', { class: 'pn' }, part.title), h('span', { class: 'cnt' }, '× ' + xs.length)));
    }
    out.push(h('section', { class: 'card' }, h('h3', {}, 'On this plate'), legend));
    if (sel) {
      const it = sel.it, part = parts[it.part] || { title: it.part, role: '' };
      const size = [it.bbox[3] - it.bbox[0], it.bbox[4] - it.bbox[1], it.bbox[5] - it.bbox[2]];
      const step = this.ctx.stepOfPart(it.part);
      out.push(h('section', { class: 'card sel' }, h('h3', {}, part.title), part.role ? h('p', {}, part.role) : null,
        h('dl', { class: 'kv' }, h('dt', {}, 'Object'), h('dd', {}, it.name), h('dt', {}, 'Size'), h('dd', {}, size.map((x) => fmt(x)).join(' × ') + ' mm'),
          h('dt', {}, 'Volume'), h('dd', {}, fmt(it.vol / 1000) + ' cm³'), h('dt', {}, 'Walls / top'), h('dd', {}, `${it.walls ?? '–'} / ${it.top ?? '–'} layers`), h('dt', {}, 'Infill'), h('dd', {}, it.infill ?? '–')),
        step >= 0 ? h('button', { class: 'btn primary', onclick: () => this.ctx.gotoAssemblyPart(it.part, step) }, 'Show where it goes', icon('next')) : h('p', { class: 'muted small' }, 'Not used in the assembly steps (fit kit or spare).')));
    }
    $('#right').replaceChildren(...out);
  }

  select(obj) { this.p.select(obj); this.buildRight(obj); }
}
