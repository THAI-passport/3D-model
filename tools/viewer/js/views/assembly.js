// views/assembly.js - the assembly view: one three.js object per instance, driven by anim.js; meshes stream in from the mode's pack
// in the order the steps need them. Also draws post-print operations (drill bit, drilled holes, callout labels).
import * as THREE from '../three.js';
import { geometryOf, solidOf, LINES } from '../stage.js';
import { loadPack, meshById, hasMesh } from '../core/data.js';
import { col, css } from '../core/theme.js';
import { compile, endState, evalState, planStepCamera, cameraAt, poseId, V, Q, poseApply, poseMul, stepAt, opsAt } from '../anim.js';
import { Visibility, look, groupOpState } from '../core/visibility.js';

const HIGHLIGHT = new THREE.Color(col('highlight', 0x3b82f6));
const HOLE = new THREE.MeshBasicMaterial({ color: col('hole', 0x07090c), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const STEEL = new THREE.MeshStandardMaterial({ color: col('steel', 0xb9c2cc), metalness: 0.85, roughness: 0.28 });
const CHUCK = new THREE.MeshStandardMaterial({ color: col('chuck', 0x2d333b), metalness: 0.5, roughness: 0.5 });
const UP = new THREE.Vector3(0, 1, 0);
const EDGE = new THREE.Color(col('edge', 0x0a0c0e));
const EDGE_FADED = new THREE.Color(col('edge-faded', 0x5f7fb0));
const RAMP_S = 0.12;                 // seconds for a hide / fade to ease in or out

export class AssemblyView {
  /** @param stage Stage  @param manifest parsed manifest.json  @param base url of the mode folder */
  constructor(stage, manifest, base) {
    this.stage = stage;
    this.m = manifest;
    this.base = base;
    this.root = new THREE.Group();
    this.root.visible = false;
    stage.scene.add(this.root);
    this.seq = 'assembly';            // 'assembly' | 'disassembly' (manifest.disassembly, when the spec has one)
    this.opts = { xray: false, ghost: false, explode: 0, edges: true, section: { on: false, axis: 'x', pos: 0, flip: false }, optional: {}, options: {}, vars: {} };
    this.objs = new Map();
    this.groups = new Map();
    this.T = 0;
    this.autoCam = true;
    this.clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    this.instById = new Map(manifest.instances.map((i) => [i.id, i]));
    this.labels = [];
    this.opObjs = new Map();
    this.loaded = 0;
    this.vis = new Visibility();      // what the USER hid or faded: presentation only, the timeline never sees it
    this.hover = null;
    this.opState = new Map();         // op index -> 'show' | 'fade' | 'hide', cached per vis.rev
    this.opRev = -1;
    this.onVis = null;                // set by the UI: called after any visibility change
    this.groupInsts = new Map();
    for (const i of manifest.instances) { if (!this.groupInsts.has(i.group)) this.groupInsts.set(i.group, []); this.groupInsts.get(i.group).push({ id: i.id, group: i.group }); }
  }

  /** build the scene; meshes arrive later. onProgress(n, total). Resolves {first, all}: promises for step 1's meshes and every mesh. */
  load(onProgress) {
    const grid = new THREE.GridHelper(1600, 32, col('grid-major', 0x4b535d), col('grid', 0x30363d));
    grid.rotation.x = Math.PI / 2;
    grid.position.set(0, 300, -0.2);
    grid.material.transparent = true;
    grid.material.opacity = 0.5;
    this.root.add(grid);
    for (const g of Object.keys(this.m.groups)) {
      const o = new THREE.Group();
      this.groups.set(g, o);
      this.root.add(o);
    }
    for (const inst of this.m.instances) {
      const part = this.m.parts[inst.part] || { color: css('part', 0xcccccc), kind: 'printed' };
      const mat = new THREE.MeshStandardMaterial({ color: part.color, roughness: part.kind === 'hardware' ? 0.35 : 0.62, metalness: part.kind === 'hardware' ? 0.6 : 0.03,
        flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
      mat.emissive = HIGHLIGHT.clone();
      mat.emissiveIntensity = 0;
      const lmat = new THREE.LineBasicMaterial({ color: col('edge', 0x0a0c0e), transparent: true, opacity: 0.45 });
      const holder = new THREE.Group();
      holder.name = inst.id;
      holder.visible = false;
      (this.groups.get(inst.group) || this.root).add(holder);
      this.objs.set(inst.id, { inst, holder, mesh: null, lines: null, mat, lmat, part });
    }
    this.recompile();
    const total = this.m.instances.length;
    const attach = (inst) => meshById(inst.mesh).then((m) => {
      const o = this.objs.get(inst.id);
      const { geo, edges } = geometryOf(m);
      o.mesh = new THREE.Mesh(geo, o.mat);
      o.mesh.userData.instance = inst.id;
      o.lines = new THREE.LineSegments(edges, o.lmat);
      o.lines.layers.set(LINES);
      if (inst.m) for (const x of [o.mesh, o.lines]) {      // an opened file: this copy's own place (3MF row matrix), on a shared mesh
        const q = inst.m;
        x.matrixAutoUpdate = false;
        x.matrix.set(q[0], q[3], q[6], q[9], q[1], q[4], q[7], q[10], q[2], q[5], q[8], q[11], 0, 0, 0, 1);
      }
      o.holder.add(o.mesh, o.lines);
      this.loaded++;
      if (onProgress) onProgress(this.loaded, total);
      this.applyObj(inst.id);
      this.stage.request();
    });
    const all = Promise.all(this.m.instances.map(attach));
    const firstIds = this.tl.steps[0] ? [...this.tl.steps[0].targets] : [];
    const first = Promise.all(firstIds.map((id) => meshById(this.instById.get(id).mesh)));
    const pack = this.m.instances.every((i) => hasMesh(i.mesh)) ? Promise.resolve() : loadPack(this.base + '/' + (this.m.pack || 'assembly.vpk.gz'));
    return { first: Promise.race([first, pack.then(() => first)]), all: Promise.all([all, pack]) };
  }

  dispose() {
    for (const o of this.objs.values()) { o.mat.dispose(); o.lmat.dispose(); }
    this.root.children.find((c) => c.type === 'GridHelper')?.dispose();
    this.clearOps();
    this.stage.scene.remove(this.root);
  }

  setActive(on) {
    this.root.visible = on;
    if (on) { this.applyClip(); this.stage.request(); } else { this.stage.setClip([]); this.labels = []; }
  }

  // ---- timeline ----------------------------------------------------------------------------------------------------------------
  recompile() {
    const keepId = this.tl && this.tl.steps[stepAt(this.tl, this.T)]?.id;
    const asm = compile(this.m, { optional: this.opts.optional, options: this.opts.options });
    this.asmTl = asm;
    // explode offsets always come from the assembly: a part's "from" offset is where it sits when pulled apart
    this.explodeOff = new Map();
    for (const [id, motions] of asm.tracks) {
      const k0 = motions[0].keys[0];
      let d = k0.dp.slice();
      if (V.len(d) < 1) {
        const c = this.instById.get(id).center;
        const l = Math.hypot(c[0], c[1]);
        d = l > 30 ? [(c[0] / l) * 60, (c[1] / l) * 60, 0] : [0, 0, 60];
      }
      this.explodeOff.set(id, d);
    }
    // the disassembly starts from the state the assembly ends in (parts visible, groups posed), then plays its own steps
    this.tl = this.seq === 'disassembly' && this.m.disassembly
      ? compile(this.m, { optional: this.opts.optional, options: this.opts.options, steps: this.m.disassembly.steps, initial: endState(asm) })
      : asm;
    if (this.tl !== asm) {
      // holes drilled during the assembly are still in the parts when it is taken apart: replay them as finished
      const ghostStep = { t0: -2, t1: -1, id: '' };
      const done = asm.ops.filter((o) => o.type === 'drill').map((o) => ({ ...o, step: ghostStep, t0: -2, t1: -1 }));
      this.tl.ops = [...done, ...this.tl.ops];
    }
    this.cams = this.tl.steps.map((s) => this.stepCamera(s));
    this.buildOps();
    const i = keepId ? this.tl.steps.findIndex((s) => s.id === keepId) : -1;
    this.T = Math.min(this.T, this.tl.total);
    if (i >= 0) this.T = Math.min(Math.max(this.T, this.tl.steps[i].t0), this.tl.steps[i].t1 - 1e-6);
    this.apply();
  }

  /** switch between the assembly and the disassembly sequence (the timeline is rebuilt; playback starts at step 1) */
  setSequence(seq) {
    if (seq === 'disassembly' && !this.m.disassembly) seq = 'assembly';
    if (seq === this.seq && this.tl) return;
    this.seq = seq;
    this.tl = null;
    this.T = 0;
    this.selected = null;
    this.recompile();
  }

  refreshCams() { this.cams = this.tl.steps.map((s) => this.stepCamera(s)); }

  get total() { return this.tl.total; }

  stepCamera(step) {
    const cam = this.stage.camera;
    return planStepCamera(this.tl, step, this.instById, { fov: cam.fov, aspect: cam.aspect || 1, opts: this.opts });
  }

  get stepIndex() { return stepAt(this.tl, this.T); }
  get step() { return this.tl.steps[this.stepIndex]; }

  setT(T, { camera = true } = {}) {
    this.T = Math.min(this.tl.total, Math.max(0, T));
    this.apply();
    if (camera && this.autoCam) this.applyCamera();
  }

  applyCamera(glide = 0) {
    if (this.m.model) { this.frame(this.shownIds(), 1.18, { az: 38, el: 34 }, glide); return; }      // an opened file: everything on screen, whatever its size
    const c = cameraAt(this.tl, this.cams, this.T, this.instById, {
      state: this.state, opts: this.opts, explodeOff: this.explodeOff, explode: this.opts.explode,
    });
    if (!c) return;
    this.stage.setView(c, glide);
  }

  /** jump to a step (T at its start, or its end); the camera glides there */
  seekStep(i, where = 'start') {
    const s = this.tl.steps[Math.max(0, Math.min(this.tl.steps.length - 1, i))];
    this.autoCam = true;
    this.setT(where === 'end' ? s.t1 - 1e-6 : s.t0 + 1e-6, { camera: false });
    this.applyCamera(0.45);
  }

  // ---- options -----------------------------------------------------------------------------------------------------------------
  setOption(k, v) {
    this.opts[k] = v;
    if (k === 'optional' || k === 'options') this.recompile();
    else { this.apply(); this.applyClip(); }
  }

  setVar(name, value) {
    this.opts.vars = { ...this.opts.vars, [name]: value };
    this.apply();
  }

  applyClip() {
    const sc = this.opts.section;
    if (this.root.visible && sc.on) {
      const s = sc.flip ? 1 : -1;      // which half stays
      this.clipPlane.normal.set(sc.axis === 'x' ? s : 0, sc.axis === 'y' ? s : 0, sc.axis === 'z' ? s : 0);
      this.clipPlane.constant = -s * sc.pos;
      this.stage.setClip([this.clipPlane]);
    } else this.stage.setClip([]);
  }

  /** apply the state at this.T to every object */
  apply() {
    this.state = evalState(this.tl, this.T, this.opts);
    const st = this.state;
    for (const [g, o] of this.groups) {
      const p = st.group[g] || poseId();
      o.position.set(...p.p);
      o.quaternion.set(...p.q);
    }
    const next = this.tl.steps[st.stepIndex + 1];
    this.nextTargets = next ? next.targets : new Set();
    for (const id of this.objs.keys()) this.applyObj(id);
    this.applyOps();
    this.stage.request();
  }

  applyObj(id) {
    const st = this.state, o = this.objs.get(id);
    if (!st || !o) return;
    const s = st.inst[id], cur = st.step;
    // preview only what the NEXT step adds: where it goes, not a cloud of every future part
    const preview = !s.visible && s.phase === 'future' && this.opts.ghost && !s.absent && this.nextTargets.has(id);
    const user = this.vis.get(id);
    const focus = !!(cur && cur.targets.has(id));
    const lk = look({ added: s.visible, user, xray: this.opts.xray, focus, partGhost: !!o.part.ghost, nextPreview: preview });
    o.lk = lk;
    o.pickable = lk.pickable;
    const want = lk.draw ? lk.opacity : 0;
    o.opT = want;
    if (o.op === undefined || o.user === undefined) { o.op = want; o.ramp = false; }
    else if (o.user !== user && !matchMedia('(prefers-reduced-motion: reduce)').matches) o.ramp = true;     // only a user change eases
    o.user = user;
    if (!o.ramp) o.op = want;
    this.paint(o, id, s, preview ? poseId() : s.pose);
  }

  /** put the object's current look on screen (called from applyObj and, while a hide or fade eases, from tick) */
  paint(o, id, s, pose) {
    const lk = o.lk;
    o.holder.visible = !!o.mesh && (lk.draw || o.op > 0.004);
    if (!o.holder.visible) return;
    if (pose) {
      const e = this.opts.explode ? this.explodeOff.get(id) : null;
      const pp = e ? V.add(pose.p, V.scale(e, this.opts.explode)) : pose.p;
      o.holder.position.set(...pp);
      o.holder.quaternion.set(...pose.q);
    }
    const op = o.op;
    o.mat.transparent = op < 1;
    o.mat.opacity = op;
    o.mat.depthWrite = op >= 0.5;
    const hot = id === this.selected || id === this.hover;
    o.mat.emissiveIntensity = lk.tier === 'preview' ? 0.55 : hot ? 0.35 : lk.tier === 'fade' ? 0 : this.m.model ? 0.14 : this.state.step?.targets.has(id) ? 0.35 : 0;      // a model has no current step to light up: an even lift instead
    const showLines = this.opts.edges && lk.outline > 0 && op > 0.004;
    o.lines.visible = showLines;
    if (showLines) {
      o.lmat.color.copy(lk.tier === 'fade' ? EDGE_FADED : EDGE);
      o.lmat.opacity = lk.tier === 'fade' ? 0.5 * Math.min(1, op / 0.16) : 0.18 + 0.3 * op;
    }
  }

  /** advance the 120 ms ease of any part whose hide or fade just changed; true while something is still easing */
  tick(dt) {
    let more = false;
    const k = dt / RAMP_S;
    for (const [id, o] of this.objs) {
      if (!o.ramp) continue;
      const d = o.opT - o.op;
      if (Math.abs(d) <= k) { o.op = o.opT; o.ramp = false; } else { o.op += Math.sign(d) * k; more = true; }
      this.paint(o, id, null, null);
    }
    return more;
  }

  // ---- what the user hid or faded ------------------------------------------------------------------------------------------------
  /** state of one instance: 'show' | 'fade' | 'hide' */
  userState(id) { return this.vis.get(id); }

  setVis(ids, state) { const ok = this.vis.set(ids, state); if (ok) this.visChanged(); return ok; }
  isolate(ids) { const keep = Array.isArray(ids) ? ids : [ids]; const ok = this.vis.isolate(this.m.instances.map((i) => i.id), keep); if (ok) this.visChanged(); return ok; }
  resetVis() { const ok = this.vis.reset(); if (ok) this.visChanged(); return ok; }
  undoVis() { const ok = this.vis.undo(); if (ok) this.visChanged(); return ok; }
  redoVis() { const ok = this.vis.redo(); if (ok) this.visChanged(); return ok; }
  restoreVis(src) { this.vis.restore(src, this.m.instances.map((i) => i.id)); this.visChanged(); }
  visChanged() { this.apply(); if (this.onVis) this.onVis(); }
  copies(id) { const me = this.instById.get(id); return me ? this.m.instances.filter((i) => i.part === me.part).map((i) => i.id) : []; }

  /** highlight an instance (or null) from a list row; no history, no timeline change */
  setHover(id) {
    if (id === this.hover) return;
    const prev = this.hover;
    this.hover = id;
    if (this.state) { if (prev) this.applyObj(prev); if (id) this.applyObj(id); this.stage.request(); }
  }

  /** world box {lo, hi} of these instances where they are now, or null */
  boundsOf(ids) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const id of ids) {
      const inst = this.instById.get(id), s = this.state?.inst[id];
      if (!inst || !s) continue;
      const g = this.state.group[inst.group] || poseId();
      const pose = poseMul(g, s.visible ? s.pose : poseId()), b = inst.bbox;
      for (let k = 0; k < 8; k++) {
        const w = poseApply(pose, [k & 1 ? b[3] : b[0], k & 2 ? b[4] : b[1], k & 4 ? b[5] : b[2]]);
        for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], w[a]); hi[a] = Math.max(hi[a], w[a]); }
      }
    }
    return lo[0] > hi[0] ? null : { lo, hi };
  }

  /** the parts on screen now (placed, and not hidden by the person) */
  shownIds() { return [...this.objs].filter(([, o]) => o.lk?.draw && o.pickable).map(([id]) => id); }

  /** frame everything on screen, from the current angle or from az / el */
  fit(angle = {}, glide = 0.45) { this.autoCam = false; return this.frame(this.shownIds(), 1.18, angle, glide); }

  /** frame one instance's own bounds (the camera never looks at what is hidden by accident: only this part) */
  focus(id) { this.autoCam = false; return this.frame([id], 1.5); }

  frame(ids, margin, angle = {}, glide = 0.45) {
    const box = this.boundsOf(ids);
    if (!box) return false;
    // the nearest distance at which all eight corners are inside the view from this angle: fills a tall phone screen as well as a wide one
    const { lo, hi } = box, cam = this.stage.camera, v = { ...this.stage.view(), ...angle }, az = (v.az * Math.PI) / 180, el = (v.el * Math.PI) / 180;
    const th = Math.tan((cam.fov * Math.PI) / 360), tw = th * (cam.aspect || 1), h = V.scale(V.sub(hi, lo), 0.5);
    const right = [Math.cos(az), Math.sin(az), 0], out = [Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)], up = [-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), Math.cos(el)];
    let dist = this.m.model ? 1 : 60;
    for (let k = 0; k < 8; k++) {
      const c = [k & 1 ? h[0] : -h[0], k & 2 ? h[1] : -h[1], k & 4 ? h[2] : -h[2]], on = (a) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2];
      dist = Math.max(dist, on(out) + margin * Math.max(Math.abs(on(right)) / tw, Math.abs(on(up)) / th));
    }
    this.stage.setView({ ...v, target: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], dist }, glide);
    return true;
  }

  select(id) { this.selected = id; this.apply(); }

  // ---- post-print operations -----------------------------------------------------------------------------------------------------
  clearOps() {
    for (const o of this.opObjs.values()) { o.bit?.removeFromParent(); o.hole?.removeFromParent(); o.hole?.geometry.dispose(); o.bit?.traverse((c) => c.geometry?.dispose()); o.mats?.forEach((m) => m.dispose()); }
    this.opObjs.clear();
  }

  buildOps() {
    this.clearOps();
    this.tl.ops.forEach((op, i) => {
      if (op.type !== 'drill') return;
      const parent = (op.group && this.groups.get(op.group)) || this.root;
      const r = op.dia / 2, L = op.depth + op.approach + 25;
      const bit = new THREE.Group();
      const steel = STEEL.clone(), chuckM = CHUCK.clone(), holeM = HOLE.clone();     // own materials: one op can fade without the others
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, L, 18).translate(0, L / 2, 0), steel);
      const flute = new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.2, 18).rotateX(Math.PI).translate(0, r * 0.6, 0), steel);
      shaft.position.y = r * 1.2;
      const cr = Math.max(7, r * 3), chuck = new THREE.Mesh(new THREE.CylinderGeometry(cr, cr * 0.8, 34, 24).translate(0, 17 + L + r * 1.2, 0), chuckM);
      bit.add(shaft, flute, chuck);
      bit.quaternion.setFromUnitVectors(UP, new THREE.Vector3(-op.axis[0], -op.axis[1], -op.axis[2]));
      bit.visible = false;
      parent.add(bit);
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, 1, 20).translate(0, -0.5, 0), holeM);
      hole.quaternion.copy(bit.quaternion);
      hole.visible = false;
      parent.add(hole);
      this.opObjs.set(i, { bit, hole, op, mats: [steel, chuckM, holeM] });
    });
  }

  applyOps() {
    const list = opsAt(this.tl, this.T), cur = this.state.step;
    const labels = [];
    const byOp = new Map(list.map((x) => [x.op, x]));
    if (this.opRev !== this.vis.rev) {       // the group rule (docs/TODO_VIEWER_HIDE_PARTS.md A.4), recomputed only when the user changed something
      this.opRev = this.vis.rev;
      this.opState.clear();
    }
    this.tl.ops.forEach((op, i) => {
      const x = byOp.get(op);
      const o = this.opObjs.get(i);
      const inStep = cur && op.step === cur;
      let gs = this.opState.get(i);
      if (gs === undefined) { gs = groupOpState(op.group, this.groupInsts.get(op.group) || [], (id) => this.vis.get(id)); this.opState.set(i, gs); }
      if (gs === 'hide') { if (o) { o.bit.visible = false; o.hole.visible = false; } return; }     // nothing of this op is drawn or labelled
      const fade = gs === 'fade';
      if (o) for (const m of o.mats) { m.transparent = fade; m.opacity = fade ? 0.16 : 1; m.depthWrite = !fade; }
      if (op.type === 'drill' && o) {
        o.bit.visible = !!x && x.phase === 'active';
        if (o.bit.visible) {
          const tip = V.add(op.at, V.scale(op.axis, x.tip));
          o.bit.position.set(...tip);
          o.bit.rotateOnAxis(UP, 0.9);    // spin while drilling
        }
        const hole = x ? x.hole : 0;
        o.hole.visible = hole > 0.05;
        if (o.hole.visible) {
          const top = V.add(op.at, V.scale(op.axis, op.surface - 0.3));
          o.hole.position.set(...top);
          o.hole.scale.set(1, hole + 0.3, 1);
        }
        if (inStep && x && op.label && (x.phase === 'active' || (x.phase === 'done' && op.index === 0))) {
          labels.push({ group: op.group, at: V.add(op.at, V.scale(op.axis, op.surface)), text: op.label, kind: 'drill', active: x.phase === 'active', faded: fade });
        }
      } else if (op.type === 'callout' && inStep && x && x.phase !== 'pending') {
        labels.push({ group: op.group, at: op.at, text: op.text, kind: 'callout', active: true, faded: fade });
      }
    });
    this.labels = labels;
  }

  /** labels in screen space for the HTML overlay */
  screenLabels() {
    if (!this.root.visible) return [];
    return this.labels.map((l) => {
      const g = l.group && this.state.group[l.group];
      const w = g ? poseApply(g, l.at) : l.at;
      const p = this.stage.project(w);
      return p ? { ...l, x: p[0], y: p[1] } : null;
    }).filter(Boolean);
  }

  /** instance under a pointer (ndc) or null */
  pick(ndc, opts) { return this.hit(ndc, opts)?.object.userData.instance ?? null; }
  hit(ndc, { through = false } = {}) {
    const meshes = [];
    // hidden parts are never hit; faded ones are click-through unless `through` (Alt-click); the next-step preview never is
    for (const o of this.objs.values()) if (o.holder.visible && o.mesh && (o.pickable || (through && o.lk?.tier === 'fade'))) meshes.push(o.mesh);
    this.root.updateMatrixWorld(true);
    return this.stage.hit(meshes, ndc);
  }
  /** the place under a pointer, for Measure (core/measure.js) */
  pickPoint(ndc) {
    const q = this.hit(ndc);
    return q && { object: q.object, positions: q.object.geometry.attributes.position.array, index: q.object.geometry.index.array, matrix: q.object.matrixWorld.elements.slice(), triangle: q.faceIndex, point: q.point.toArray(), distance: q.distance };
  }
  /** every part of an opened model, for Print check (core/printcheck.js) */
  solids() { this.root.updateMatrixWorld(true); return this.m.instances.map((i) => [i, this.objs.get(i.id)?.mesh]).filter(([, m]) => m).map(([i, m]) => solidOf(m, i.id, i.plate || 1)); }
  /** changes whenever a part may have moved */
  get poseKey() { return `${this.T.toFixed(4)}|${this.opts.explode}|${JSON.stringify(this.opts.vars)}|${this.seq}`; }

  /** first step index in which any instance of a part moves; -1 if none */
  stepOfPart(partId) {
    for (const s of this.tl.steps) for (const t of s.targets) if (this.instById.get(t)?.part === partId) return s.index;
    return -1;
  }
}
