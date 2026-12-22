// ui/measure.js - the Measure tool on screen: tap two points or a round hole, size any shape across a cut, or add up
// faces. Every change can be taken back. One small panel, lines and numbers over the model, and
// points that can be dragged (a round enlarged view shows what is under the finger). What the taps mean is core/measure.js and core/shape.js.
import { $, h, icon } from '../core/dom.js';
import { isTouch } from '../core/device.js';
import { tip } from './tooltip.js';
import { col } from '../core/theme.js';
import { overlay, dropOverlay, FILL } from '../stage.js';
import { snap, between, single, isFlat, mm } from '../core/measure.js';
import { across, surface, whole, exact, SIDES } from '../core/shape.js';

const mm2 = (a) => `${a < 100 ? a.toFixed(2) : Math.round(a).toLocaleString('en')}\u00a0mm²`;
const KEEP = 20, LENS = 112, NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const TAP = isTouch() ? 'Tap' : 'Click';

export class Measure {
  /** ctx: {stage, view() -> the view on show ({pickPoint(ndc), poseKey}), before() = get ready (stop playing, no explode), changed() = the tool went on or off} */
  constructor(ctx) {
    this.ctx = ctx;
    this.on = false;
    this.mode = 'distance'; this.axis = 'z';      // the direction the cuts are square to
    this.list = [];            // finished ones, newest last: {type, a, b?, res, ...}
    this.past = [];            // what undo goes back to
    this.sel = this.target = null; this.picking = false;      // the one whose number was tapped; the object tapped last; choosing an exact point
    this.first = null;         // the first of two taps
    this.layer = h('div', { id: 'measure', hidden: true });
    this.lines = svg('svg', { 'aria-hidden': 'true' });
    this.layer.append(this.lines);
    this.panel = h('div', { id: 'mpanel', role: 'region', 'aria-label': 'Measure', hidden: true });
    $('#stageWrap').append(this.layer, this.panel);
  }

  toggle(on = !this.on) {
    if (on === this.on) return;
    this.on = on;
    if (on) this.ctx.before(); else this.reset();
    document.body.classList.toggle('measuring', on);
    this.layer.hidden = this.panel.hidden = !on;
    this.show();
    if (on) { const v = this.ctx.view(), all = v.solids(); if (all.length) { if ('autoCam' in v) v.autoCam = false; this.ctx.stage.makeRoom(this.panel, all.reduce((b, s) => b.union(s.box), all[0].box.clone())); } }
    this.ctx.changed();
  }
  reset() { this.list = []; this.past = []; this.first = this.sel = this.target = null; this.picking = false; this.ctx.stage.lens = null; this.lensEl?.remove(); this.lensEl = null; this.rebuild(); }
  clear() { this.reset(); this.show(); }
  /** Escape: forget the first tap, then the measurements, then leave the tool */
  back() { if (this.picking) { this.picking = false; this.show(); } else if (this.first) this.undo(); else if (this.list.length) this.wipe(); else this.toggle(false); }

  /** what is at a place on the screen (client pixels) -> a snap result with its plate, or null */
  at(x, y, seek = true) {
    const st = this.ctx.stage, r = st.host.getBoundingClientRect(), view = this.ctx.view();
    const look = (px, py) => {
      const hit = view?.pickPoint({ x: (px / r.width) * 2 - 1, y: 1 - (py / r.height) * 2 });
      return hit && { hit, s: snap(hit, { project: (p) => st.project(p), tap: [x - r.left, y - r.top], ray: st.ray(x - r.left, y - r.top) }) };
    };
    const t0 = performance.now();
    let f = look(x - r.left, y - r.top);
    const rays = Math.min(8, Math.floor(150 / (performance.now() - t0 + 0.1)));      // on a huge model one look is slow: fewer of them, so a tap still answers at once
    // a finger aimed at a through-hole meets nothing, or something far behind: look for the rim around it
    if (seek && (!f || f.s.kind === 'point' || f.s.kind === 'face')) for (let i = 0; i < rays; i++) {
      const a = ([0, 4, 2, 6, 1, 5, 3, 7][i] * Math.PI) / 4, g = look(x - r.left + 16 * Math.cos(a), y - r.top + 16 * Math.sin(a));
      if (g && (!f || g.hit.distance < f.hit.distance - 0.5) && g.s.kind === 'circle') { f = g; break; }
    }
    return f && { ...f.s, plate: f.hit.plate };
  }

  /** the bare place under a finger, for a cut or an area */
  raw(x, y) {
    const st = this.ctx.stage, r = st.host.getBoundingClientRect();
    return this.ctx.view()?.pickPoint({ x: ((x - r.left) / r.width) * 2 - 1, y: 1 - ((y - r.top) / r.height) * 2 });
  }

  tap(x, y) {
    this.tapped = performance.now();
    const hit = this.raw(x, y), p = this.mode === 'distance' ? this.at(x, y) : hit;
    if (!p) { this.show(`Nothing there: ${TAP.toLowerCase()} on the model.`); return; }
    if (hit) this.target = hit.object;
    if (this.mode === 'distance') { this.add(p); return; }
    const m = this.mode === 'across' ? this.cut(hit) : this.area(hit);
    if (!m) { this.show('The surface is not closed there, so there is no outline to size.'); return; }
    const old = this.mode === 'area' && this.list.find((q) => q.type === 'area' && q.hit.object === hit.object && q.tris.includes(hit.triangle));
    this.save();
    this.list = old ? this.list.filter((q) => q !== old) : [...this.list, m].slice(-KEEP);      // a second tap on a face takes it out of the sum
    this.sel = null; this.rebuild(); this.show();
  }
  /** one end of a distance, tapped or picked by name */
  add(p) {
    if (this.first && Math.hypot(...p.point.map((v, k) => v - this.first.point[k])) < 1e-6) { this.show('That is the same place: pick another one.'); return; }
    this.save(); this.sel = null;
    if (!this.first) this.first = p;
    else if (p.plate !== this.first.plate) { this.first = p; this.rebuild(); this.show('Those are on two plates: measure on one plate.'); return; }
    else { this.list = [...this.list, { type: 'distance', a: this.first, b: p, res: between(this.first, p) }].slice(-KEEP); this.first = null; this.picking = false; }
    this.rebuild(); this.show();
  }
  cut(hit, axis = this.axis) {
    const c = across(hit, axis);
    if (!c) return null;
    const from = { x: 'from the left', y: 'from the front', z: 'up' }[axis], size = mm(c.main);
    return { type: 'across', axis, hit, a: { kind: 'point', point: hit.point, plate: hit.plate }, cut: c, res: {
      text: c.round ? `${c.hole ? 'Round opening' : 'Circle'}, ${size} across` : `${size} ${c.hole ? 'opening' : 'across'}`, short: size,
      note: `${c.round ? 'Cut' : c.hole ? 'The largest circle that fits inside, cut' : 'The smallest circle around it, cut'} ${mm(c.above)} ${from}.`,
      axes: [...(c.round ? [] : [c.hole ? `Circle around ${(2 * c.out.r).toFixed(2)}` : `Circle inside ${(2 * c.in.r).toFixed(2)}`, `Widest ${c.widest.toFixed(2)}`, `Narrowest ${c.narrowest.toFixed(2)}`]), `All round ${c.length.toFixed(1)}`, `Area ${mm2(c.area)}`] } };
  }
  area(hit) {
    const f = surface(hit, isFlat(hit));
    return { type: 'area', hit, a: { kind: 'point', point: hit.point, plate: hit.plate }, tris: f.tris, value: f.area, res: { text: `${f.flat ? 'Flat face' : 'Curved surface'}, ${mm2(f.area)}`, short: mm2(f.area), note: `Whole surface of this object: ${mm2(whole(hit))}.` } };
  }
  /** a mouse over the model: the words for what a click would take */
  hover(x, y) { const p = this.mode === 'distance' && this.at(x, y, false); return p && p.kind !== 'point' ? single(p).text : null; }

  // ---- taking back ------------------------------------------------------------------------------------------------------------------
  save() { this.key = this.ctx.view().poseKey; this.past.push({ first: this.first, list: this.list.map(({ type, a, b, res, axis, hit, cut, tris, value }) => ({ type, a, b, res, axis, hit, cut, tris, value })) }); this.past = this.past.slice(-50); }
  undo() {
    const p = this.past.pop();
    if (!p) return;
    this.first = p.first; this.list = p.list; this.sel = null;
    if (this.first && this.mode !== 'distance') this.mode = 'distance';
    this.rebuild(); this.show();
  }
  remove(m) { this.save(); this.list = this.list.filter((q) => q !== m); this.sel = null; this.rebuild(); this.show(); }
  wipe() { this.save(); this.list = []; this.first = this.sel = null; this.rebuild(); this.show(); }
  setMode(m) { this.mode = m; this.first = this.sel = null; this.picking = false; this.rebuild(); this.show(); }
  /** another direction for the cuts: the one shown is cut again at the same place */
  setAxis(x) {
    this.axis = x;
    const m = this.shown();
    if (m) { const c = this.cut(m.hit, x); if (!c) { this.show('No closed outline that way.'); return; } this.save(); this.list = this.list.map((q) => (q === m ? c : q)); this.sel = null; this.rebuild(); }
    this.show();
  }

  // ---- points nobody has to aim at ----------------------------------------------------------------------------------------------------
  /** the object they belong to: the one tapped last, else everything on the one plate */
  scope() {
    const all = this.ctx.view().solids(), one = all.filter((s) => s.mesh === this.target);
    return one.length ? one : new Set(all.map((s) => s.plate)).size === 1 ? all : null;
  }
  exact(where) {
    const s = this.scope();
    if (!s) { this.show(`${TAP} the object first: there are several plates.`); return; }
    const p = exact(s, where);
    if (!p) return;
    this.add({ ...p, plate: this.target ? s[0].mesh.userData.plate : this.first?.plate ?? s[0].mesh.userData.plate });
  }

  // ---- the panel -------------------------------------------------------------------------------------------------------------------
  shown() { const l = this.list.filter((m) => m.type === this.mode); return this.sel && this.list.includes(this.sel) ? this.sel : l[l.length - 1]; }
  show(warn = '') {
    if (!this.on) { this.panel.replaceChildren(); return; }
    const m = this.shown(), one = this.first && single(this.first), many = this.mode === 'area' && !this.sel ? this.list.filter((q) => q.type === 'area') : [];
    const start = { distance: [`${TAP} two points`, 'Corners, edges and round holes are found for you.'], across: [`${TAP} where to measure across`, 'Cuts the model there and sizes its outline, round or not.'], area: [`${TAP} a face`, `${TAP} more faces to add them up.`] }[this.mode];
    const main = one ? one.text : many.length > 1 ? `${many.length} faces, ${mm2(many.reduce((s, q) => s + q.value, 0))} together` : m ? m.res.text : start[0];
    const note = warn || (one ? [one.note, `${TAP} a second point.`].filter(Boolean).join(' ') : many.length > 1 ? `Last one: ${m.res.short}. ${TAP} a face again to leave it out.` : m ? m.res.note : start[1]);
    const say = h('div', { class: 'msay', role: 'status' }, h('b', {}, main), h('span', { class: warn ? 'warnc' : 'muted' }, note));
    const more = !one && !warn && many.length < 2 && m?.res.axes ? h('div', { class: 'maxes' }, m.res.axes.map((t) => h('span', {}, t))) : null;
    const btn = (text, onclick, more = {}) => h('button', { class: 'btn small', type: 'button', onclick, ...more }, text);
    const seg = (label, list, now, go) => h('div', { class: 'seg', role: 'group', 'aria-label': label }, list.map(([id, text, name]) => h('button', { type: 'button', 'aria-pressed': String(now === id), 'data-m': id, ...(name ? tip(name) : {}), onclick: () => go(id) }, text)));
    const undo = btn('Undo', () => this.undo(), { disabled: !this.past.length, 'data-m': 'undo' });
    this.panel.replaceChildren(h('div', { class: 'mtop' }, say, h('button', { class: 'icon-b', type: 'button', ...tip('Stop measuring', 'Esc'), onclick: () => this.toggle(false) }, icon('close'))), ...(more ? [more] : []),
      ...(this.picking ? [this.picker(btn, undo)] : [
        seg('What to measure', [['distance', 'Distance'], ['across', 'Across'], ['area', 'Area']], this.mode, (id) => this.setMode(id)),
        h('div', { class: 'mbtns' },
          this.mode === 'distance' ? btn('Exact point', () => { this.picking = true; this.show(); }, { 'data-m': 'exact' }) : null,
          this.mode === 'across' ? seg('Cut across', [['x', 'X', 'Cut across the width'], ['y', 'Y', 'Cut across the depth'], ['z', 'Z', 'Cut level, as printed']], m?.axis || this.axis, (x) => this.setAxis(x)) : null,
          undo, this.sel ? btn('Remove', () => this.remove(this.sel)) : this.first || this.list.length ? btn('Clear', () => this.wipe()) : null)]));
  }
  picker(btn, undo) {
    const row = (axis, name, low, high) => [h('span', { class: 'muted' }, axis), ...[[low, SIDES[low][2]], [`mid-${axis.toLowerCase()}`, 'Middle', name], [high, SIDES[high][2]]].map(([id, text, more]) => btn(text, () => this.exact(id), { 'data-m': id, ...(more ? tip(more) : {}) }))];
    return h('div', { class: 'mpick' }, ...row('X', 'Middle, left to right', 'left', 'right'), ...row('Y', 'Middle, front to back', 'front', 'back'), ...row('Z', 'Middle of the height', 'bottom', 'top'),
      h('div', { class: 'mbtns' }, btn('Centre', () => this.exact('centre'), { 'data-m': 'centre' }), undo, btn('Done', () => { this.picking = false; this.show(); })));
  }

  // ---- over the model ----------------------------------------------------------------------------------------------------------------
  rebuild() {
    for (const e of [...this.layer.children]) if (e !== this.lines && e !== this.lensEl) e.remove();
    this.lines.replaceChildren();
    this.marks = [];
    for (const o of this.fills || []) dropOverlay(o);
    this.fills = this.list.filter((m) => m.type === 'area').map((m) => this.fill(m));
    const ends = [...this.list.flatMap((m) => (m.b ? [[m, 'a'], [m, 'b']] : [[m, 'a']])), ...(this.first ? [[this, 'first']] : [])];
    for (const [m, k] of ends) {
      const e = h('div', { class: 'mpoint', 'data-kind': m[k].kind });
      this.layer.append(e);
      this.bindDrag(e, m, k);
      const ring = m[k].ring ? svg('path', { class: 'mring' }) : m[k].kind === 'edge' ? svg('path', { class: 'mring' }) : null;
      if (ring) this.lines.append(ring);
      this.marks.push({ e, m, k, ring });
    }
    for (const m of this.list) {
      m.line = svg('path', { class: 'mline' }); this.lines.append(m.line);
      if (m.cut) { m.loop = svg('path', { class: 'mring' }); this.lines.append(m.loop); m.line.setAttribute('class', 'mtail'); }
      m.label = h('button', { class: 'mlabel', type: 'button', 'aria-pressed': String(m === this.sel), onclick: () => { if (performance.now() - (this.tapped || 0) < 400) return;      /* a phone sends its click to whatever appeared under the finger */ this.sel = this.sel === m ? null : m; if (this.sel) this.mode = m.type; this.first = null; this.picking = false; this.rebuild(); this.show(); } }, m.res.short || m.res.text); this.layer.append(m.label);
    }
    this.ctx.stage.request();
  }

  fill(m) {
    const X = m.hit.index, out = new Uint32Array(m.tris.length * 3);
    m.tris.forEach((t, i) => { for (let k = 0; k < 3; k++) out[i * 3 + k] = X[t * 3 + k]; });
    return overlay(m.hit.object, out, FILL(col('measured', 0xf0c04a)));
  }

  /** after each picture: everything follows the camera */
  draw() {
    if (!this.on) return;
    if ((this.first || this.list.length || this.past.length) && this.key !== this.ctx.view()?.poseKey) { this.clear(); return; }      // the parts moved: the numbers no longer hold
    const st = this.ctx.stage, P = (p) => st.project(p), put = (e, q) => { e.style.visibility = q ? '' : 'hidden'; if (q) e.style.transform = `translate(${q[0].toFixed(1)}px, ${q[1].toFixed(1)}px)`; };
    const path = (ps, shut) => { const q = ps.map(P); return q.every(Boolean) ? 'M' + q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + (shut ? 'Z' : '') : ''; };
    for (const { e, m, k, ring } of this.marks || []) {
      put(e, P(m[k].point));
      if (ring) ring.setAttribute('d', m[k].ring ? path(m[k].ring, true) : path([m[k].a, m[k].b]));
    }
    const w = st.host.clientWidth, hh = st.host.clientHeight;
    for (const m of this.list) {
      if (m.type !== 'distance') {      // a cut: its outline, the circle it is sized by, and the number above it; an area: the number at its point
        if (m.cut) { m.loop.setAttribute('d', path(m.cut.loop, true)); m.line.setAttribute('d', m.cut.round ? '' : path(m.cut.ring, true)); }
        const q = P(m.cut ? m.cut.centre : m.a.point);
        put(m.label, q && [Math.max(48, Math.min(w - 48, q[0])), Math.max(16, Math.min(hh - 16, q[1] - (m.cut ? 0 : 42)))]);
        continue;
      }
      const a = P(m.res.from), b = P(m.res.to), pa = P(m.a.point), pb = P(m.b.point);
      // the measured line, and thin ones from it to a point that lies off it
      const off = (p, q) => (p && q && Math.hypot(p[0] - q[0], p[1] - q[1]) > 2 ? `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}` : '');
      m.line.setAttribute('d', a && b ? `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}` : '');
      if (!m.tail) { m.tail = svg('path', { class: 'mtail' }); }
      if (!m.tail.isConnected) this.lines.append(m.tail);
      const ends = [pa, pb].filter(Boolean), loose = ends.filter((p) => a && b && Math.min(Math.hypot(p[0] - a[0], p[1] - a[1]), Math.hypot(p[0] - b[0], p[1] - b[1])) > 2);
      m.tail.setAttribute('d', loose.map((p) => off(p, b)).join(''));
      put(m.label, a && b ? [Math.max(40, Math.min(w - 40, (a[0] + b[0]) / 2)), Math.max(16, Math.min(hh - 16, (a[1] + b[1]) / 2))] : null);
    }
  }

  bindDrag(e, m, k) {
    let id = null, want = null, raf = 0, moved = false, x0 = 0, y0 = 0;
    const step = () => {
      raf = 0;
      if (!want) return;
      const hit = m.type && m.type !== 'distance' && this.raw(...want);
      if (hit && hit.plate === m.a.plate) {
        const q = m.type === 'across' ? this.cut(hit, m.axis) : this.area(hit);
        if (q) { Object.assign(m, q); m.label.textContent = m.res.short; if (m.type === 'area') { const i = this.list.filter((o) => o.type === 'area').indexOf(m); dropOverlay(this.fills[i]); this.fills[i] = this.fill(m); } this.show(); }
      }
      const p = !m.type || m.type === 'distance' ? this.at(...want) : null;
      if (p && p.plate === m[k].plate) {
        m[k] = p;
        if (m !== this) { m.res = between(m.a, m.b); m.label.textContent = m.res.text; }
        const mark = this.marks.find((q) => q.e === e), ring = p.ring || p.kind === 'edge';
        if (ring && !mark.ring) { mark.ring = svg('path', { class: 'mring' }); this.lines.append(mark.ring); } else if (!ring && mark.ring) { mark.ring.remove(); mark.ring = null; }
        this.show();
      }
      this.ctx.stage.request();
    };
    e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); ev.stopPropagation(); id = ev.pointerId; e.setPointerCapture(id); moved = false; x0 = ev.clientX; y0 = ev.clientY; });
    e.addEventListener('pointermove', (ev) => {
      if (ev.pointerId !== id || (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5)) return;
      if (!moved) this.save();
      moved = true; want = [ev.clientX, ev.clientY];
      if (ev.pointerType !== 'mouse') this.lens(ev.clientX, ev.clientY);
      raf ||= requestAnimationFrame(step);
    });
    const end = (ev) => { if (ev.pointerId !== id) return; id = null; this.lens(null); if (!moved && ev.type === 'pointerup') this.tap(ev.clientX, ev.clientY); };
    e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
  }

  /** the enlarged view while a finger covers the point: in the top corner away from the finger */
  lens(x, y) {
    const st = this.ctx.stage;
    if (x == null) { st.lens = null; this.lensEl?.remove(); this.lensEl = null; st.request(); return; }
    const r = st.host.getBoundingClientRect(), left = x - r.left > r.width / 2 ? 8 : r.width - LENS - 8;
    if (!this.lensEl) { this.lensEl = h('div', { class: 'mlens', 'aria-hidden': 'true' }); this.layer.append(this.lensEl); }
    this.lensEl.style.transform = `translate(${left}px, 8px)`;
    st.lens = { x: x - r.left, y: y - r.top, left, top: 8, size: LENS, zoom: 3 };
  }

  /** the lines and numbers drawn into a saved picture */
  paint(g, k) {
    if (!this.on) return;
    const css = getComputedStyle(this.panel), ink = css.color, paper = css.backgroundColor, P = (p) => this.ctx.stage.project(p)?.map((v) => v * k);
    g.strokeStyle = ink; g.lineWidth = 2 * k; g.font = `500 ${13 * k}px ${css.fontFamily}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const m of this.list) {
      const far = m.type === 'distance', ps = (far ? [m.res.from, m.res.to] : m.cut ? m.cut.loop : [m.a.point]).map(P);
      if (!ps.every(Boolean)) continue;
      g.beginPath(); ps.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); if (m.cut) g.closePath(); g.stroke();
      const mid = far ? ps[0].map((v, i) => (v + ps[1][i]) / 2) : P(m.cut ? m.cut.centre : m.a.point), text = m.res.short || m.res.text;
      if (!mid) continue;
      const [x, y] = mid, w = g.measureText(text).width + 12 * k;
      g.fillStyle = paper; g.fillRect(x - w / 2, y - 11 * k, w, 22 * k); g.fillStyle = ink; g.fillText(text, x, y);
    }
  }
}
