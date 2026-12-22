// ui/measure.js - the Measure tool on screen: tap two points, or a round hole. One small panel, lines and numbers over the model, and
// points that can be dragged (a round enlarged view shows what is under the finger). What the taps mean is core/measure.js.
import { $, h, icon } from '../core/dom.js';
import { isTouch } from '../core/device.js';
import { tip } from './tooltip.js';
import { snap, between, single } from '../core/measure.js';

const KEEP = 5, LENS = 112, NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const TAP = isTouch() ? 'Tap' : 'Click';

export class Measure {
  /** ctx: {stage, view() -> the view on show ({pickPoint(ndc), poseKey}), before() = get ready (stop playing, no explode), changed() = the tool went on or off} */
  constructor(ctx) {
    this.ctx = ctx;
    this.on = false;
    this.list = [];            // {a, b, res}: finished ones, newest last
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
    this.ctx.changed();
  }
  reset() { this.list = []; this.first = null; this.ctx.stage.lens = null; this.lensEl?.remove(); this.lensEl = null; this.rebuild(); }
  clear() { this.reset(); this.show(); }
  /** Escape: forget the first tap, then the measurements, then leave the tool */
  back() { if (this.first) { this.first = null; this.rebuild(); this.show(); } else if (this.list.length) this.clear(); else this.toggle(false); }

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

  tap(x, y) {
    const p = this.at(x, y);
    if (!p) { this.show(`Nothing there: ${TAP.toLowerCase()} on the model.`); return; }
    this.key = this.ctx.view().poseKey;
    if (!this.first) this.first = p;
    else {
      if (Math.hypot(...p.point.map((v, k) => v - this.first.point[k])) < 1e-6) return;      // the same place twice
      if (p.plate !== this.first.plate) { this.first = p; this.rebuild(); this.show('Those are on two plates: measure on one plate.'); return; }
      this.list.push({ a: this.first, b: p, res: between(this.first, p) });
      this.list = this.list.slice(-KEEP);
      this.first = null;
    }
    this.rebuild(); this.show();
  }
  /** a mouse over the model: the words for what a click would take */
  hover(x, y) { const p = this.at(x, y, false); return p && p.kind !== 'point' ? single(p).text : null; }

  // ---- the panel -------------------------------------------------------------------------------------------------------------------
  show(warn = '') {
    if (!this.on) { this.panel.replaceChildren(); return; }
    const last = this.list[this.list.length - 1], one = this.first && single(this.first);
    const main = one ? one.text : last ? last.res.text : `${TAP} two points`;
    const note = warn || (one ? [one.note, `${TAP} a second point.`].filter(Boolean).join(' ') : last ? last.res.note : 'Corners, edges and round holes are found for you.');
    const say = h('div', { class: 'msay', role: 'status' }, h('b', {}, main), h('span', { class: warn ? 'warnc' : 'muted' }, note),
      !one && !warn && last?.res.axes ? h('span', { class: 'maxes' }, last.res.axes.map((t) => h('span', {}, t))) : null);
    this.panel.replaceChildren(say, h('div', { class: 'mbtns' },
      this.first || this.list.length ? h('button', { class: 'btn small', type: 'button', onclick: () => this.clear() }, 'Clear') : null,
      h('button', { class: 'icon-b', type: 'button', ...tip('Stop measuring', 'Esc'), onclick: () => this.toggle(false) }, icon('close'))));
  }

  // ---- over the model ----------------------------------------------------------------------------------------------------------------
  rebuild() {
    for (const e of [...this.layer.children]) if (e !== this.lines && e !== this.lensEl) e.remove();
    this.lines.replaceChildren();
    this.marks = [];
    const ends = [...this.list.flatMap((m) => [[m, 'a'], [m, 'b']]), ...(this.first ? [[this, 'first']] : [])];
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
      m.label = h('div', { class: 'mlabel' }, m.res.text); this.layer.append(m.label);
    }
    this.ctx.stage.request();
  }

  /** after each picture: everything follows the camera */
  draw() {
    if (!this.on) return;
    if ((this.first || this.list.length) && this.key !== this.ctx.view()?.poseKey) { this.clear(); return; }      // the parts moved: the numbers no longer hold
    const st = this.ctx.stage, P = (p) => st.project(p), put = (e, q) => { e.style.visibility = q ? '' : 'hidden'; if (q) e.style.transform = `translate(${q[0].toFixed(1)}px, ${q[1].toFixed(1)}px)`; };
    const path = (ps, shut) => { const q = ps.map(P); return q.every(Boolean) ? 'M' + q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + (shut ? 'Z' : '') : ''; };
    for (const { e, m, k, ring } of this.marks || []) {
      put(e, P(m[k].point));
      if (ring) ring.setAttribute('d', m[k].ring ? path(m[k].ring, true) : path([m[k].a, m[k].b]));
    }
    const w = st.host.clientWidth, hh = st.host.clientHeight;
    for (const m of this.list) {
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
      const p = this.at(...want);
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
      const a = P(m.res.from), b = P(m.res.to);
      if (!a || !b) continue;
      g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
      const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, w = g.measureText(m.res.text).width + 12 * k;
      g.fillStyle = paper; g.fillRect(x - w / 2, y - 11 * k, w, 22 * k); g.fillStyle = ink; g.fillText(m.res.text, x, y);
    }
  }
}
