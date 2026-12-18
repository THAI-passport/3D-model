// assembly.js - the assembly view: builds one three.js object per instance, drives them from anim.js, frames the camera per step.
import * as THREE from 'three';
import { loadGeometry } from './stage.js';
import { compile, evalState, camAt, poseId, resolveDp, V, Q, poseApply, poseMul, stepAt } from './anim.js';

const HIGHLIGHT = new THREE.Color(0x2a6fb8);

export class AssemblyView {
  /** @param stage Stage  @param manifest parsed manifest.json  @param base url of the mode folder */
  constructor(stage, manifest, base) {
    this.stage = stage;
    this.m = manifest;
    this.base = base;
    this.root = new THREE.Group();
    this.root.visible = false;
    stage.scene.add(this.root);
    this.opts = { xray: false, ghost: true, explode: 0, edges: true, section: { on: false, axis: 'x', pos: 0 }, optional: {}, tiltOverride: null };
    this.objs = new Map();
    this.groups = new Map();
    this.T = 0;
    this.clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    this.instById = new Map(manifest.instances.map((i) => [i.id, i]));
  }

  async load(onProgress) {
    const grid = new THREE.GridHelper(1600, 32, 0x59616b, 0x3a4048);
    grid.rotation.x = Math.PI / 2;
    grid.position.set(0, 300, -0.2);
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    this.root.add(grid);
    this.grid = grid;
    for (const g of Object.keys(this.m.groups)) {
      const o = new THREE.Group();
      o.matrixAutoUpdate = true;
      this.groups.set(g, o);
      this.root.add(o);
    }
    let done = 0;
    await Promise.all(this.m.instances.map(async (inst) => {
      const { geo, edges } = await loadGeometry(this.base + '/' + inst.mesh);
      const part = this.m.parts[inst.part] || { color: '#cccccc', kind: 'printed' };
      const mat = new THREE.MeshStandardMaterial({ color: part.color, roughness: 0.62, metalness: part.kind === 'hardware' ? 0.5 : 0.04, flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
      mat.emissive = HIGHLIGHT.clone();
      mat.emissiveIntensity = 0;
      const lmat = new THREE.LineBasicMaterial({ color: 0x0a0c0e, transparent: true, opacity: 0.45 });
      const holder = new THREE.Group();
      holder.name = inst.id;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.instance = inst.id;
      const lines = new THREE.LineSegments(edges, lmat);
      holder.add(mesh, lines);
      this.groups.get(inst.group).add(holder);
      this.objs.set(inst.id, { inst, holder, mesh, lines, mat, lmat, part });
      if (onProgress) onProgress(++done, this.m.instances.length);
    }));
    this.recompile();
  }

  dispose() {
    for (const o of this.objs.values()) { o.mat.dispose(); o.lmat.dispose(); }
    this.stage.scene.remove(this.root);
  }

  setActive(on) {
    this.root.visible = on;
    if (on) { this.applyClip(); this.stage.invalidate(); } else this.stage.setClip([]);
  }

  // ---- timeline ----------------------------------------------------------------------------------------------------------------
  recompile() {
    const keepId = this.tl && this.tl.steps[stepAt(this.tl, this.T)]?.id;
    this.tl = compile(this.m, { optional: this.opts.optional });
    this.explodeOff = new Map();
    for (const [id, motions] of this.tl.tracks) {
      const k0 = motions[0].keys[0];
      let d = k0.dp.slice();
      if (V.len(d) < 1) {
        const c = this.instById.get(id).center;
        const l = Math.hypot(c[0], c[1]);
        d = l > 30 ? [(c[0] / l) * 60, (c[1] / l) * 60, 0] : [0, 0, 60];
      }
      this.explodeOff.set(id, d);
    }
    this.cams = this.tl.steps.map((s) => this.stepCamera(s));
    const i = keepId ? this.tl.steps.findIndex((s) => s.id === keepId) : -1;
    this.T = Math.min(this.T, this.tl.total);
    if (i >= 0) this.T = Math.min(Math.max(this.T, this.tl.steps[i].t0), this.tl.steps[i].t1 - 1e-6);
    this.apply();
  }

  get total() { return this.tl.total; }

  /** camera that frames what the step is about, at the END of the step */
  stepCamera(step) {
    const spec = step.raw.camera || {};
    const states = [evalState(this.tl, step.t1 - 1e-6, this.opts), evalState(this.tl, step.t0 + 1e-6, this.opts)];
    const focus = spec.focus && spec.focus.length ? spec.focus : this.m.instances.map((i) => i.id);
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    let n = 0;
    for (const id of focus) {
      const inst = this.instById.get(id);
      let used = false;
      for (const st of states) {            // end pose and start pose: the part's whole path stays in frame
        const s = st.inst[id];
        if (!inst || !s || !s.visible) continue;
        const g = st.group[inst.group] || poseId();
        const pose = poseMul(g, s.pose), b = inst.bbox;
        for (let k = 0; k < 8; k++) {
          const w = poseApply(pose, [k & 1 ? b[3] : b[0], k & 2 ? b[4] : b[1], k & 4 ? b[5] : b[2]]);
          for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], w[a]); hi[a] = Math.max(hi[a], w[a]); }
        }
        used = true;
      }
      if (used) n++;
    }
    if (!n) return { target: [0, 0, 100], az: 38, el: 35, dist: 1200 };
    const target = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    const radius = Math.max(60, V.len(V.sub(hi, lo)) / 2);
    const cam = this.stage.camera;       // fit the sphere in the narrower of the vertical / horizontal fields of view
    const half = Math.min(Math.tan((cam.fov * Math.PI) / 360), Math.tan((cam.fov * Math.PI) / 360) * (cam.aspect || 1));
    const fov = 2 * Math.atan(half);
    return { target, az: spec.az ?? 38, el: spec.el ?? 35, dist: Math.max(220, (radius / Math.sin(fov / 2)) * 1.05 / (spec.zoom || 1)) };
  }

  /** the step at the current time */
  get stepIndex() { return stepAt(this.tl, this.T); }
  get step() { return this.tl.steps[this.stepIndex]; }

  setT(T, { camera = true } = {}) {
    this.T = Math.min(this.tl.total, Math.max(0, T));
    this.apply();
    if (camera && this.autoCam) this.applyCamera();
  }

  applyCamera() {
    const c = camAt(this.tl, this.cams, this.T);
    if (c) this.stage.setView(c);
  }

  /** jump to a step: the camera moves with the step, T at its start (or end) */
  seekStep(i, where = 'start') {
    const s = this.tl.steps[Math.max(0, Math.min(this.tl.steps.length - 1, i))];
    this.autoCam = true;
    this.setT(where === 'end' ? s.t1 - 1e-6 : s.t0 + 1e-6);
  }

  // ---- options -----------------------------------------------------------------------------------------------------------------
  setOption(k, v) {
    this.opts[k] = v;
    if (k === 'optional') this.recompile();
    else { this.apply(); this.applyClip(); }
  }

  applyClip() {
    const sc = this.opts.section;
    if (this.root.visible && sc.on) {
      const n = { x: [-1, 0, 0], y: [0, -1, 0], z: [0, 0, -1] }[sc.axis];
      this.clipPlane.normal.set(n[0], n[1], n[2]);
      this.clipPlane.constant = sc.pos;
      this.stage.setClip([this.clipPlane]);
    } else this.stage.setClip([]);
  }

  /** apply the state at this.T to every object */
  apply() {
    const st = (this.state = evalState(this.tl, this.T, this.opts));
    const cur = st.step;
    for (const [g, o] of this.groups) {
      const p = st.group[g] || poseId();
      o.position.set(...p.p);
      o.quaternion.set(...p.q);
    }
    const { xray, ghost, explode, edges } = this.opts;
    for (const [id, o] of this.objs) {
      const s = st.inst[id];
      let show = s.visible, ghosted = false;
      let pose = s.pose;
      if (!show && s.phase === 'future' && ghost && !s.absent) { show = true; ghosted = true; pose = poseId(); }
      o.holder.visible = show;
      if (!show) continue;
      const e = explode ? this.explodeOff.get(id) : null;
      const pp = e ? V.add(pose.p, V.scale(e, explode)) : pose.p;
      o.holder.position.set(...pp);
      o.holder.quaternion.set(...pose.q);
      const focus = cur && cur.targets.has(id);
      const hw = o.part.ghost || o.part.kind === 'hardware' && o.part.ghost;
      let opacity = 1;
      if (ghosted) opacity = 0.07;
      else if (hw) opacity = 0.42;
      else if (xray && !focus) opacity = 0.2;
      o.mat.transparent = opacity < 1;
      o.mat.opacity = opacity;
      o.mat.depthWrite = opacity >= 0.5;
      o.mat.emissiveIntensity = focus && !ghosted ? 0.42 : 0;
      o.lines.visible = edges && opacity > 0.15 && !ghosted;
      o.lmat.opacity = ghosted ? 0.12 : 0.18 + 0.3 * opacity;
      o.mesh.raycast = ghosted ? () => {} : THREE.Mesh.prototype.raycast;
    }
    this.stage.invalidate();
  }

  /** instance under a pointer (ndc) or null */
  pick(ndc) {
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), this.stage.camera);
    const meshes = [];
    for (const o of this.objs.values()) if (o.holder.visible) meshes.push(o.mesh);
    this.root.updateMatrixWorld(true);
    const hit = rc.intersectObjects(meshes, false)[0];
    return hit ? hit.object.userData.instance : null;
  }

  /** first step (index into this.tl.steps) in which any instance of a part moves; -1 if none */
  stepOfPart(partId) {
    for (const s of this.tl.steps) {
      for (const t of s.targets) if (this.instById.get(t)?.part === partId) return s.index;
    }
    return -1;
  }
}
