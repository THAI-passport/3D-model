// views/demo.js - generic 3D view for declarative interactive demos ("demo" in viewer.json / manifest.json / x-demo in buildpack).
// Supports kind: "spin_launcher" (rigid-body top physics + geared launcher) and kind: "mechanism" (live controls + sweep).
// Reuses the already-streamed assembly meshes (zero extra downloads) and reads all scene colours from --3d-* CSS tokens.
import * as THREE from '../three.js';
import { geometryOf, LINES } from '../stage.js';
import { meshById } from '../core/data.js';
import { col, css } from '../core/theme.js';
import { compile, endState, evalState, groupPose, poseId, poseMul, V } from '../anim.js';
import { num } from '../core/expr.js';
import { SpinLauncherSim, topWorldPose } from '../core/demo_spin.js';

const EDGE = new THREE.Color(col('edge', 0x0a0c0e));
const TRAIL_MAX = 500;
const DEG = Math.PI / 180;

export class DemoView {
  constructor(stage, manifest) {
    this.stage = stage;
    this.m = manifest;
    this.demo = manifest.demo;
    this.root = new THREE.Group();
    this.root.visible = false;
    stage.scene.add(this.root);
    this.objs = new Map();
    this.groups = new Map();
    this.instById = new Map(manifest.instances.map((i) => [i.id, i]));
    this.speed = 1;
    this.ready = false;
    this.sim = null;
    this.trails = new Map();
    this.guides = null;
    this.mech = null;
    this.onTick = null;
  }

  /** build meshes from the already-loaded mesh cache; safe to call once */
  async ensureBuilt() {
    if (this.ready) return;
    this.ready = true;
    const demo = this.demo;
    if (demo.kind === 'spin_launcher') this.buildSpinScene();
    else this.buildMechanismScene();

    for (const g of Object.keys(this.m.groups)) {
      const o = new THREE.Group();
      this.groups.set(g, o);
      this.root.add(o);
    }
    for (const inst of this.m.instances) {
      const part = this.m.parts[inst.part] || { color: css('part', 0xcccccc), kind: 'printed' };
      const mat = new THREE.MeshStandardMaterial({
        color: part.color, roughness: part.kind === 'hardware' ? 0.35 : 0.62, metalness: part.kind === 'hardware' ? 0.6 : 0.03,
        flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
      });
      const lmat = new THREE.LineBasicMaterial({ color: EDGE, transparent: true, opacity: 0.45 });
      const holder = new THREE.Group();
      holder.name = inst.id;
      holder.visible = false;
      (this.groups.get(inst.group) || this.root).add(holder);
      this.objs.set(inst.id, { inst, holder, mesh: null, lines: null, mat, lmat, part });
    }
    await Promise.all(this.m.instances.map((inst) => meshById(inst.mesh).then((m) => {
      const o = this.objs.get(inst.id);
      if (!o) return;
      const { geo, edges } = geometryOf(m);
      o.mesh = new THREE.Mesh(geo, o.mat);
      o.lines = new THREE.LineSegments(edges, o.lmat);
      o.lines.layers.set(LINES);
      if (inst.m) for (const x of [o.mesh, o.lines]) {
        const q = inst.m;
        x.matrixAutoUpdate = false;
        x.matrix.set(q[0], q[3], q[6], q[9], q[1], q[4], q[7], q[10], q[2], q[5], q[8], q[11], 0, 0, 0, 1);
      }
      o.holder.add(o.mesh, o.lines);
    })));
    this.sync();
  }

  buildSpinScene() {
    const demo = this.demo;
    const R = demo.surface.radius, z = demo.surface.z;
    this.sim = new SpinLauncherSim(demo);
    // Blueprint arena floor disc + perimeter ring + crosshairs
    const floorMat = new THREE.MeshBasicMaterial({ color: col('bed', 0x062f61), transparent: true, opacity: 0.35, depthWrite: false });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 96), floorMat);
    floor.position.set(0, 0, z - 0.3);
    this.root.add(floor);
    const ringPts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, z + 0.1));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
    const ringLine = new THREE.Line(ringGeo, new THREE.LineBasicMaterial({ color: col('bed-edge', 0xd0e1ee), transparent: true, opacity: 0.85 }));
    this.root.add(ringLine);
    // inner reference circle (half radius) + cardinal crosshairs
    const gridPts = [];
    for (let i = 0; i < 64; i++) {
      const a0 = (i / 64) * Math.PI * 2, a1 = ((i + 1) / 64) * Math.PI * 2;
      gridPts.push(new THREE.Vector3(Math.cos(a0) * R * 0.5, Math.sin(a0) * R * 0.5, z + 0.05),
                   new THREE.Vector3(Math.cos(a1) * R * 0.5, Math.sin(a1) * R * 0.5, z + 0.05));
    }
    gridPts.push(new THREE.Vector3(-R, 0, z + 0.05), new THREE.Vector3(R, 0, z + 0.05),
                 new THREE.Vector3(0, -R, z + 0.05), new THREE.Vector3(0, R, z + 0.05));
    const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPts);
    this.root.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: col('bed-grid', 0x4d73a6), transparent: true, opacity: 0.6 })));

    // aim vector arrow + vertical plumb reference line (shown while ready so angle & pull sliders give immediate visual feedback)
    const guides = new THREE.Group();
    const aimBuf = new Float32Array(18);
    const aimGeo = new THREE.BufferGeometry();
    aimGeo.setAttribute('position', new THREE.BufferAttribute(aimBuf, 3));
    const aimLine = new THREE.LineSegments(aimGeo, new THREE.LineBasicMaterial({ color: col('measured', 0xf0c04a) }));
    const plumbBuf = new Float32Array(12);
    const plumbGeo = new THREE.BufferGeometry();
    plumbGeo.setAttribute('position', new THREE.BufferAttribute(plumbBuf, 3));
    const plumbLine = new THREE.LineSegments(plumbGeo, new THREE.LineBasicMaterial({ color: col('highlight', 0xd6e6ff), transparent: true, opacity: 0.75 }));
    guides.add(aimLine, plumbLine);
    this.root.add(guides);
    this.guides = { group: guides, aimBuf, aimGeo, plumbBuf, plumbGeo };

    // pre-allocate one surface trail buffer per payload (zero per-frame allocations)
    for (const pl of demo.payloads) {
      const buf = new Float32Array(TRAIL_MAX * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(buf, 3));
      geo.setDrawRange(0, 0);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col('measured', 0xf0c04a), transparent: true, opacity: 0.85 }));
      line.frustumCulled = false;
      this.root.add(line);
      this.trails.set(pl.id, { buf, geo, line });
    }
    this.usePose = groupPose(demo.launcher.pose, null, null, this.m.params || {}, this.m.poses || {});
  }

  buildMechanismScene() {
    const grid = new THREE.GridHelper(1600, 32, col('grid-major', 0x4b535d), col('grid', 0x30363d));
    grid.rotation.x = Math.PI / 2;
    grid.position.set(0, 300, -0.2);
    grid.material.transparent = true;
    grid.material.opacity = 0.45;
    this.root.add(grid);
    const tl = compile(this.m);
    const step = this.demo.step ? tl.steps.find((s) => s.id === this.demo.step) : tl.steps[tl.steps.length - 1];
    const T = step ? step.t1 - 1e-6 : tl.total;
    const vars = {};
    for (const cid of this.demo.controls || []) {
      const c = (this.m.controls || []).find((x) => x.id === cid);
      if (c) vars[c.var] = num(c.default ?? c.min ?? 0, this.m.params || {});
    }
    this.mech = { tl, T, vars, sweeping: false, sweepT: 0 };
  }

  setActive(on) {
    this.root.visible = on;
    if (on) {
      this.stage.setClip([]);
      this.sync();
      this.stage.request();
    }
  }

  setEdges(on) {
    for (const o of this.objs.values()) if (o.lines) o.lines.visible = on;
    this.stage.request();
  }

  /** frame the demo arena or mechanism cleanly */
  fit(glide = 0.45) {
    const cam = this.demo.camera;
    if (cam) {
      const aspect = this.stage.camera.aspect || 1;
      const zoomOut = aspect < 0.8 ? 1 / Math.max(0.5, aspect) : 1;
      this.stage.setView({
        az: cam.az ?? 26, el: cam.el ?? 34,
        dist: (cam.dist ?? 280) * zoomOut,
        target: cam.target ? cam.target.slice() : [0, 0, 15],
      }, glide);
      return;
    }
    const R = this.demo.surface?.radius || 180;
    this.stage.setView({ az: 26, el: 34, dist: R * 2.1, target: [0, 0, 15] }, glide);
  }

  tick(dt) {
    if (!this.root.visible || !this.ready) return false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.demo.kind === 'spin_launcher') {
      if (!this.sim.running) return false;
      this.sim.step(dt * this.speed * (reduced ? 0.35 : 1));
      this.sync();
      if (this.onTick) this.onTick();
      return this.sim.running;
    }
    if (this.mech?.sweeping && this.demo.sweep) {
      const c = (this.m.controls || []).find((x) => x.var === this.demo.sweep.var);
      if (!c) { this.mech.sweeping = false; return false; }
      const lo = num(c.min, this.m.params || {}), hi = num(c.max, this.m.params || {});
      this.mech.sweepT += dt * (reduced ? 0.25 : 1);
      const u = 0.5 - 0.5 * Math.cos((this.mech.sweepT / (this.demo.sweep.period || 6)) * Math.PI * 2);
      this.mech.vars[c.var] = lo + (hi - lo) * u;
      this.sync();
      if (this.onTick) this.onTick();
      return true;
    }
    return false;
  }

  sync() {
    if (!this.ready) return;
    if (this.demo.kind === 'spin_launcher') this.syncSpin();
    else this.syncMechanism();
    this.stage.request();
  }

  syncSpin() {
    const sim = this.sim, demo = this.demo, ln = demo.launcher;
    const surfZ = demo.surface.z;
    const ls = sim.launcherState(this.usePose);
    // hide every instance first, then enable launcher + poised payload + active bodies
    for (const o of this.objs.values()) o.holder.visible = false;
    // launcher group & its members
    const lGroup = this.groups.get(ln.group);
    if (lGroup) {
      lGroup.visible = ls.visible;
      lGroup.position.set(...ls.groupPose.p);
      lGroup.quaternion.set(...ls.groupPose.q);
    }
    for (const o of this.objs.values()) {
      if (o.inst.group !== ln.group) continue;
      o.holder.visible = ls.visible && !!o.mesh;
      o.mat.transparent = ls.opacity < 0.99;
      o.mat.opacity = ls.opacity;
      o.mat.depthWrite = ls.opacity >= 0.5;
      if (o.inst.id === ln.rack.instance) {
        o.holder.position.set(...ls.rackPose.p); o.holder.quaternion.set(...ls.rackPose.q);
      } else if (o.inst.id === ln.spindle.instance) {
        o.holder.position.set(...ls.spindlePose.p); o.holder.quaternion.set(...ls.spindlePose.q);
      } else {
        o.holder.position.set(0, 0, 0); o.holder.quaternion.set(0, 0, 0, 1);
      }
    }
    // every non-launcher group sits at identity so payload world poses map straight to world space
    for (const [g, obj] of this.groups) if (g !== ln.group) { obj.position.set(0, 0, 0); obj.quaternion.set(0, 0, 0, 1); }

    // poised payload (while ready or pulling)
    if (ls.poisedPose) {
      const pl = sim.payload();
      for (const iid of pl.instances) {
        const o = this.objs.get(iid);
        if (!o || !o.mesh) continue;
        o.holder.visible = true;
        o.mat.transparent = false; o.mat.opacity = 1; o.mat.depthWrite = true;
        o.holder.position.set(...ls.poisedPose.p);
        o.holder.quaternion.set(...ls.poisedPose.q);
      }
    }

    // active free-spinning / settled tops + floor trails
    const activeIds = new Set();
    for (const body of sim.active) {
      activeIds.add(body.id);
      const pose = topWorldPose(body, surfZ);
      for (const iid of body.instances) {
        const o = this.objs.get(iid);
        if (!o || !o.mesh) continue;
        o.holder.visible = true;
        o.mat.transparent = false; o.mat.opacity = 1; o.mat.depthWrite = true;
        o.holder.position.set(...pose.p);
        o.holder.quaternion.set(...pose.q);
      }
      const tr = this.trails.get(body.id);
      if (tr) {
        const n = Math.min(body.trail.length, TRAIL_MAX);
        for (let i = 0; i < n; i++) {
          tr.buf[3 * i] = body.trail[i][0];
          tr.buf[3 * i + 1] = body.trail[i][1];
          tr.buf[3 * i + 2] = surfZ + 0.35;
        }
        tr.geo.attributes.position.needsUpdate = true;
        tr.geo.setDrawRange(0, n);
        tr.line.visible = n > 1;
      }
    }
    for (const [id, tr] of this.trails) if (!activeIds.has(id)) { tr.geo.setDrawRange(0, 0); tr.line.visible = false; }

    // update aim arrow & tilt reference guides when ready
    if (this.guides) {
      const show = sim.phase === 'ready';
      this.guides.group.visible = show;
      if (show) {
        const [sx, sy] = sim.spawnMm;
        const dr = sim.launchDir * DEG, th = sim.launchAngle * DEG;
        const speedCtrl = demo.controls.find((c) => c.id === 'pull_speed');
        const sNorm = speedCtrl ? (sim.pullSpeed - speedCtrl.min) / Math.max(1e-6, speedCtrl.max - speedCtrl.min) : 0.5;
        const len = 34 + 62 * Math.max(0, Math.min(1, sNorm));
        const dx = Math.cos(dr), dy = Math.sin(dr);
        const ex = sx + dx * len, ey = sy + dy * len, z0 = surfZ + 0.6;
        const hLen = 11, px = -dy, py = dx;
        const b = this.guides.aimBuf;
        // shaft + two arrowhead barbs
        b[0] = sx; b[1] = sy; b[2] = z0; b[3] = ex; b[4] = ey; b[5] = z0;
        b[6] = ex; b[7] = ey; b[8] = z0; b[9] = ex - dx * hLen + px * hLen * 0.55; b[10] = ey - dy * hLen + py * hLen * 0.55; b[11] = z0;
        b[12] = ex; b[13] = ey; b[14] = z0; b[15] = ex - dx * hLen - px * hLen * 0.55; b[16] = ey - dy * hLen - py * hLen * 0.55; b[17] = z0;
        this.guides.aimGeo.attributes.position.needsUpdate = true;
        // vertical reference line + tilted axis ray from tip
        const pb = this.guides.plumbBuf, hTop = 44;
        pb[0] = sx; pb[1] = sy; pb[2] = surfZ; pb[3] = sx; pb[4] = sy; pb[5] = surfZ + hTop;
        pb[6] = sx; pb[7] = sy; pb[8] = surfZ;
        pb[9] = sx + Math.sin(th) * dx * hTop; pb[10] = sy + Math.sin(th) * dy * hTop; pb[11] = surfZ + Math.cos(th) * hTop;
        this.guides.plumbGeo.attributes.position.needsUpdate = true;
      }
    }
  }

  syncMechanism() {
    const st = evalState(this.mech.tl, this.mech.T, { vars: this.mech.vars });
    for (const [g, o] of this.groups) {
      const p = st.group[g] || poseId();
      o.position.set(...p.p);
      o.quaternion.set(...p.q);
    }
    for (const [id, o] of this.objs) {
      const s = st.inst[id];
      o.holder.visible = !!o.mesh && !!s?.visible;
      if (!o.holder.visible) continue;
      o.holder.position.set(...s.pose.p);
      o.holder.quaternion.set(...s.pose.q);
    }
  }

  dispose() {
    for (const o of this.objs.values()) { o.mat.dispose(); o.lmat.dispose(); }
    for (const tr of this.trails.values()) { tr.geo.dispose(); tr.line.material.dispose(); }
    if (this.guides) { this.guides.aimGeo.dispose(); this.guides.plumbGeo.dispose(); }
    this.stage.scene.remove(this.root);
  }
}
