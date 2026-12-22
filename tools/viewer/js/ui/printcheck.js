// ui/printcheck.js - the Print check tool on screen: colours over the model, one panel with what was found, a tap on a line shows the next
// place, and "Turn the model" puts the tapped side on the bed. What counts as a problem is core/printcheck.js.
import * as THREE from '../three.js';
import { $, h, icon, fmt } from '../core/dom.js';
import { isTouch } from '../core/device.js';
import { col } from '../core/theme.js';
import { tip } from './tooltip.js';
import { slider } from './shell.js';
import { check, forget, ANGLE, THIN } from '../core/printcheck.js';

const SLICE = 12, TAP = isTouch() ? 'Tap' : 'Click';
const n = (k, one, many = one + 's') => `${k.toLocaleString('en')} ${k === 1 ? one : many}`;
const mm2 = (a) => `${Math.round(a).toLocaleString('en')}\u00a0mm²`;

export class PrintCheck {
  /** ctx: {stage, view() -> the view on show ({solids(), poseKey, ready?}), before(), changed(), turn: {can(), on(), by(normal), undo()}} */
  constructor(ctx) {
    this.ctx = ctx;
    this.on = this.turning = false;
    this.angle = ANGLE;
    this.marks = []; this.run = 0; this.at = {};
    this.label = h('div', { class: 'mlabel', id: 'clabel', hidden: true });
    this.rows = h('div', { class: 'crows' });
    this.panel = h('div', { id: 'cpanel', role: 'region', 'aria-label': 'Print check', hidden: true });
    $('#stageWrap').append(this.label, this.panel);
  }

  toggle(on = !this.on) {
    if (on === this.on) return;
    this.on = on; this.turning = false;
    document.body.classList.toggle('checking', on);
    this.panel.hidden = !on;
    if (on) { this.ctx.before(); this.build(); this.start(true); } else { this.run++; this.res = null; this.clear(); forget(); this.panel.replaceChildren(); }
    this.ctx.changed();
  }
  back() { if (this.turning) this.setTurning(false); else this.toggle(false); }

  build() {
    let wait = 0;
    this.panel.replaceChildren(
      h('div', { class: 'chead' }, h('b', {}, 'Print check'), h('button', { class: 'icon-b', type: 'button', ...tip('Close Print check', 'Esc'), onclick: () => this.toggle(false) }, icon('close'))),
      this.rows,
      this.foot = h('div', { class: 'cfoot' }),
      h('details', {}, h('summary', {}, 'Angle, and what is not checked'),
        slider({ label: 'Mark undersides leaning over', min: 30, max: 70, step: 5, value: this.angle, unit: '°', oninput: (v) => { this.angle = v; clearTimeout(wait); wait = setTimeout(() => this.on && this.start(), 150); } }),
        h('p', { class: 'muted small' }, `0° is upright, 90° is a flat ceiling. Most printers manage 45°. Bridges up to 10 mm held on both sides, and tops of small holes, are not marked. Not checked: strength, warping, supports already in the file, very small details. Your slicer has the last word.`)));
    this.setTurning(false);
  }

  /** look again. The work is cut in slices of a few milliseconds, so turning the model stays smooth meanwhile */
  async start(first = false) {
    const run = ++this.run, view = this.ctx.view();
    this.key = view.poseKey; this.at = {}; this.label.hidden = true; this.area = null;
    if (first || !this.res) this.rows.replaceChildren(h('p', { role: 'status' }, 'Looking at the model…'));
    await view.ready;
    if (run !== this.run) return;
    const items = view.solids(), job = check(items, { angle: this.angle });
    for (;;) {
      const t = performance.now();
      let r; do r = job.next(); while (!r.done && performance.now() - t < SLICE);
      if (r.done) { this.res = r.value; break; }
      await new Promise((ok) => setTimeout(ok));
      if (run !== this.run) return;
    }
    this.items = new Map(items.map((i) => [i.id, i]));
    this.box = items.reduce((b, i) => b.union(i.box), new THREE.Box3());
    this.paint(); this.show();
    if (first) this.makeRoom();
  }

  // ---- colours over the model -------------------------------------------------------------------------------------------------------
  clear() {
    for (const m of this.marks) { m.removeFromParent(); m.geometry.deleteAttribute('position'); m.geometry.dispose(); m.material.dispose(); }      // the points belong to the model
    this.marks = []; this.label.hidden = true; this.area = null;
    this.ctx.stage.request();
  }
  paint() {
    this.clear();
    const put = (i, Kind, index, mat) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', i.mesh.geometry.attributes.position); g.setIndex(new THREE.BufferAttribute(index, 1));
      g.boundingSphere = i.mesh.geometry.boundingSphere;
      const m = new Kind(g, mat);
      m.matrixAutoUpdate = false; m.matrix.copy(i.mesh.matrix); m.matrixWorldNeedsUpdate = true;
      mat.clippingPlanes = i.mesh.material.clippingPlanes;
      i.mesh.parent.add(m); this.marks.push(m);
    };
    for (const [list, color] of [[this.res.overhangs, col('overhang', 0xff8a1f)], [this.res.thin, col('thin', 0xd957d9)]]) {
      const by = new Map();
      for (const a of list) by.set(a.item, [...(by.get(a.item) || []), a.tris]);
      for (const [id, sets] of by) {
        const i = this.items.get(id), src = i.index, out = new Uint32Array(sets.reduce((s, t) => s + t.length, 0) * 3);
        let k = 0; for (const s of sets) for (const t of s) { out[k++] = src[t * 3]; out[k++] = src[t * 3 + 1]; out[k++] = src[t * 3 + 2]; }
        const c = new THREE.Color(color);
        put(i, THREE.Mesh, out, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, roughness: 0.8, flatShading: true, side: THREE.DoubleSide }));
      }
    }
    for (const o of this.res.open) {
      const i = this.items.get(o.item), color = col('open', 0xff4d4d);
      put(i, THREE.LineSegments, o.edges, new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true }));
      put(i, THREE.Points, o.edges, new THREE.PointsMaterial({ color, size: 6, sizeAttenuation: false, depthTest: false, transparent: true }));      // one pixel wide lines are easy to miss on a phone
    }
    this.ctx.stage.request();
  }

  // ---- the panel -------------------------------------------------------------------------------------------------------------------
  show() {
    const r = this.res, bad = [], good = [];
    const row = (kind, text, more, list) => bad.push(h('button', { class: 'crow', type: 'button', 'data-kind': kind, onclick: () => this.next(kind, list) },
      h('span', { class: 'sw k-' + kind }), h('span', { class: 'ct' }, h('b', {}, text), h('span', { class: 'muted small' }, more)), h('span', { class: 'cn' }, list.length > 1 && kind in this.at ? `${this.at[kind] + 1} / ${list.length}` : ''), icon('next')));
    const sum = (l) => mm2(l.reduce((s, a) => s + a.area, 0));
    if (r.overhangs.length) row('overhang', n(r.overhangs.length, 'steep overhang'), `May need support: ${sum(r.overhangs)}`, r.overhangs); else good.push(`no overhangs over ${this.angle}°`);
    if (r.thin.length) row('thin', n(r.thin.length, 'thin wall'), `Under ${THIN} mm: may not print`, r.thin); else good.push('no thin walls');
    if (r.openCount) row('open', n(r.openCount, 'open edge'), 'The surface is not closed', r.open); else good.push('the surface is closed');
    if (r.shared) bad.push(h('p', {}, `${n(r.shared, 'edge')} shared by more than two faces: shapes touch or overlap there.`));
    if (r.low.length) bad.push(h('p', { class: 'warnc' }, this.items.size > 1 ? `${n(r.low.length, 'object')} barely touch${r.low.length === 1 ? 'es' : ''} the bed.` : 'It barely touches the bed.'));
    else if (r.contact) good.push(`${mm2(r.contact)} on the bed`);
    if (r.bridges) good.push(`${n(r.bridges, 'short bridge')} left unmarked`);
    if (r.unchecked) bad.push(h('p', { class: 'warnc' }, `${this.items.size > 1 ? n(r.unchecked, 'object') + ' with' : 'This model has'} over 1 million triangles: too large to check here.`));
    const all = r.unchecked < this.items.size, line = good.join(', ');
    this.rows.replaceChildren(...bad, all ? h('p', { class: 'cgood', role: 'status' }, icon('check'), h('span', {}, line[0].toUpperCase() + line.slice(1) + '.')) : h('span'));
  }

  setTurning(on) {
    this.turning = on;
    document.body.classList.toggle('turning', on);
    const t = this.ctx.turn;
    this.rows.hidden = on;
    this.foot.replaceChildren(...(on
      ? [h('p', { role: 'status' }, `${TAP} the side that should lie on the bed.`), h('button', { class: 'btn small', type: 'button', onclick: () => this.setTurning(false) }, 'Cancel')]
      : t.can() ? [h('button', { class: 'btn small', type: 'button', onclick: () => this.setTurning(true) }, icon('refresh'), 'Turn the model'), t.on() ? h('button', { class: 'btn small', type: 'button', onclick: () => t.undo() }, 'As in the file') : null].filter(Boolean) : []));
  }

  /** a tap on the model: the side for the bed, or which marked place this is */
  tap(ndc) {
    const q = this.ctx.view().pickPoint(ndc);
    if (!q) return;
    if (this.turning) {
      const p = q.positions, m = q.matrix, v = [0, 1, 2].map((k) => { const i = q.index[q.triangle * 3 + k] * 3; return new THREE.Vector3(p[i], p[i + 1], p[i + 2]).applyMatrix4(this.m4 ||= new THREE.Matrix4().fromArray(m)); });
      this.m4 = null;
      const nn = v[1].sub(v[0]).cross(v[2].sub(v[0]));
      if (nn.lengthSq() === 0) return;
      if (nn.dot(new THREE.Vector3(...this.ctx.stage.ray(...this.px(ndc)).dir)) > 0) nn.negate();      // the side the person sees, whichever way the file winds it
      this.ctx.turn.by(nn.normalize().toArray());
      return;
    }
    if (!this.res) return;
    for (const [kind, list] of [['overhang', this.res.overhangs], ['thin', this.res.thin]]) {
      const i = list.findIndex((a) => this.items.get(a.item)?.index === q.index && this.sameSpot(a, q) && a.tris.includes(q.triangle));
      if (i >= 0) { this.at[kind] = i; this.name(kind, list[i], i, list.length); this.show(); return; }
    }
    this.area = null; this.label.hidden = true;
  }
  px(ndc) { const e = this.ctx.stage.host; return [((ndc.x + 1) / 2) * e.clientWidth, ((1 - ndc.y) / 2) * e.clientHeight]; }
  sameSpot(a, q) { const m = this.items.get(a.item).matrix; return [12, 13, 14].every((k) => Math.abs(m[k] - q.matrix[k]) < 1e-3); }

  // ---- the next place ----------------------------------------------------------------------------------------------------------------
  name(kind, a, i, of) {
    this.area = a;
    this.label.textContent = kind === 'open' ? n(a.edges.length / 2, 'open edge') : `${of > 1 ? `${i + 1} of ${of}: ` : ''}${mm2(a.area)}`;
    this.label.hidden = false;
    this.ctx.stage.request();
  }
  next(kind, list) {
    const i = this.at[kind] = ((this.at[kind] ?? -1) + 1) % list.length, a = list[i];
    this.show(); this.name(kind, a, i, list.length);
    this.panel.querySelector(`[data-kind=${kind}]`)?.focus({ preventScroll: true });
    // look at it from the side it is on; at an underside from below
    const st = this.ctx.stage, v = st.view(), c = this.box.getCenter(new THREE.Vector3()), size = this.box.getSize(new THREE.Vector3()).length(), nn = a.normal || [0, 0, 0];
    const own = this.items.get(a.item).box.getCenter(new THREE.Vector3());
    let d = Math.hypot(nn[0], nn[1]) > 0.3 ? nn : [a.at[0] - own.x, a.at[1] - own.y];
    const az = Math.hypot(d[0], d[1]) > 0.02 * size ? (Math.atan2(d[0], -d[1]) * 180) / Math.PI : v.az;
    const el = kind === 'overhang' || (kind === 'open' && a.at[2] < c.z) ? -28 : 25;
    this.lookAt({ target: a.at, az, el }, Math.max((a.r || 0) * 1.4, Math.min(size * 0.25, this.items.get(a.item).box.getSize(new THREE.Vector3()).length() * 0.45)));
  }
  /** centre `target` in the part of the stage the panel leaves free, with `half` millimetres around it */
  lookAt(v, half, glide = 0.45) {
    const st = this.ctx.stage, H = st.host.clientHeight, W = st.host.clientWidth, top = this.panel.getBoundingClientRect().top - st.host.getBoundingClientRect().top, wide = W > 700;
    const free = wide ? H : Math.max(120, top), th = Math.tan((st.camera.fov * Math.PI) / 360), dist = (half / th) * Math.max(H / free, H / W);
    const az = (v.az * Math.PI) / 180, el = (v.el * Math.PI) / 180, up = [-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), Math.cos(el)], s = (1 - free / H) * dist * th;
    const a = this.ctx.view(); if ('autoCam' in a) a.autoCam = false;
    st.setView({ az: v.az, el: v.el, dist, target: v.target.map((x, k) => x - up[k] * s) }, glide);
  }
  /** on a phone the panel would lie over the model: move the model up once */
  makeRoom() {
    if (this.ctx.stage.host.clientWidth > 700) return;
    this.lookAt({ ...this.ctx.stage.view(), target: this.box.getCenter(new THREE.Vector3()).toArray() }, this.box.getSize(new THREE.Vector3()).length() * 0.5);
  }

  /** after each picture */
  draw() {
    if (!this.on) return;
    if (this.key !== this.ctx.view()?.poseKey) { this.res = null; this.clear(); this.start(); return; }      // another plate, or parts pulled apart
    if (!this.area) return;
    const q = this.ctx.stage.project(this.area.at), e = this.ctx.stage.host;
    this.label.style.visibility = q ? '' : 'hidden';
    if (q) this.label.style.transform = `translate(${Math.max(50, Math.min(e.clientWidth - 50, q[0])).toFixed(1)}px, ${Math.max(16, q[1] - 26).toFixed(1)}px)`;
  }
}
