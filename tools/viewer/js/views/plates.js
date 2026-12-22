// views/plates.js - the plates view: every object of a package's plate(s) at its exact 3MF position on the printer bed, with a layer
// simulation. Plate meshes come from <mode>/plates.vpk.gz, downloaded the first time this view opens (not at page load).
import * as THREE from '../three.js';
import { geometryOf, solidOf, LINES } from '../stage.js';
import { loadPack, meshById } from '../core/data.js';
import { col, css, prop } from '../core/theme.js';

const SEL = new THREE.Color(col('highlight', 0x3b82f6));

function labelSprite(text, size = 26) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.font = `500 ${size * 1.6}px ${prop('--font-outlier', 'ui-monospace, monospace')}`;
  g.fillStyle = css('label', 0xdbe2ea);
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(text, 6, 32);
  const t = new THREE.CanvasTexture(c);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  s.scale.set(70, 17.5, 1);
  s.center.set(0, 0.5);
  return s;
}

export class PlatesView {
  constructor(stage, platesDoc, manifest, base) {
    this.stage = stage;
    this.doc = platesDoc;
    this.m = manifest;
    this.base = base;
    this.bed = platesDoc.bed;
    this.root = new THREE.Group();
    this.root.visible = false;
    stage.scene.add(this.root);
    this.items = [];
    this.clip = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e6);
    this.layerMM = null;
    this.selected = null;
    this.hovered = null;
  }

  setActive(on) {
    this.root.visible = on;
    if (on) this.applyClip(); else this.stage.setClip([]);
    this.stage.request();
  }

  dispose() { this.clear(); this.stage.scene.remove(this.root); }

  clear() {
    while (this.root.children.length) {
      const c = this.root.children[0];
      this.root.remove(c);
      c.traverse((o) => { if (o.material && !o.userData.shared) { (o.material.map || null)?.dispose?.(); o.material.dispose?.(); } });
    }
    this.items = [];
  }

  /** start (once) the plate mesh download; onProgress(n, total) */
  loadMeshes(onProgress) { return loadPack(this.base + '/' + (this.doc.pack || 'plates.vpk.gz'), (m, i, n) => onProgress && onProgress(i + 1, n)); }

  /** @param plateSel 1-based plate number, or 'all' */
  async show(pkgId, plateSel) {
    const token = (this.token = (this.token || 0) + 1);
    const pkg = this.doc.packages.find((p) => p.id === pkgId);
    this.pkg = pkg;
    this.plateSel = plateSel;
    this.clear();
    const [bw, bh] = this.bed;
    const plates = plateSel === 'all' ? pkg.plates : [pkg.plates[plateSel - 1]];
    const cols = plateSel === 'all' ? Math.ceil(Math.sqrt(pkg.plates.length)) : 1;
    this.plateOrigins = [];
    this.maxZ = 0;
    const jobs = [];
    plates.forEach((pl, k) => {
      const ox = plateSel === 'all' ? (k % cols) * 1.2 * bw : 0;
      const oy = plateSel === 'all' ? -Math.floor(k / cols) * 1.2 * bh : 0;
      this.plateOrigins.push([ox, oy]);
      if (bw) this.root.add(this.bedObject(ox, oy, pl, plateSel === 'all'));
      pl.items.forEach((it, idx) => {
        jobs.push(meshById(it.mesh).then((md) => {
          if (token !== this.token) return;      // a newer show() replaced this one while meshes were arriving
          const { geo, edges } = geometryOf(md);
          const part = this.m.parts[it.part] || { title: it.part, color: css('part', 0xbbbbbb), kind: 'printed', role: '' };
          const mat = new THREE.MeshStandardMaterial({ color: part.color, roughness: 0.6, metalness: 0.04, flatShading: true, side: THREE.DoubleSide, clippingPlanes: [this.clip], emissive: SEL.clone(), emissiveIntensity: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
          const mesh = new THREE.Mesh(geo, mat);
          const m = it.m;
          // 3MF row-vector transform v' = v.M + t -> column matrix [m0 m3 m6 tx; m1 m4 m7 ty; m2 m5 m8 tz]
          mesh.matrixAutoUpdate = false;
          mesh.matrix.set(m[0], m[3], m[6], m[9] + it.at[0] + ox, m[1], m[4], m[7], m[10] + it.at[1] + oy, m[2], m[5], m[8], m[11], 0, 0, 0, 1);
          mesh.matrixWorldNeedsUpdate = true;
          const lines = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: col('edge', 0x0a0c0e), transparent: true, opacity: 0.4, clippingPlanes: [this.clip] }));
          lines.layers.set(LINES);
          lines.matrixAutoUpdate = false;
          lines.matrix.copy(mesh.matrix);
          mesh.userData = { plate: pl.n, idx, item: it, part: it.part };
          this.root.add(mesh, lines);
          this.items.push({ mesh, lines, mat, it, plate: pl.n, part });
          this.maxZ = Math.max(this.maxZ, it.bbox[5]);
          this.stage.request();
        }));
      });
    });
    for (const pl of plates) for (const it of pl.items) this.maxZ = Math.max(this.maxZ, it.bbox[5]);
    this.ready = Promise.all(jobs).then(() => { this.root.updateMatrixWorld(true); this.stage.request(); });
    this.root.updateMatrixWorld(true);
    this.applyClip();
    this.stage.request();
    return this.view();
  }

  bedObject(ox, oy, pl, withLabel) {
    const [bw, bh] = this.bed;
    const g = new THREE.Group();
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh), new THREE.MeshBasicMaterial({ color: col('bed', 0x24292f), transparent: true, opacity: 0.95, depthWrite: false }));
    plane.position.set(ox + bw / 2, oy + bh / 2, -0.3);
    plane.userData.shared = false;
    g.add(plane);
    const pts = [];
    for (let x = 0; x <= bw; x += 10) pts.push(ox + x, oy, -0.2, ox + x, oy + bh, -0.2);
    for (let y = 0; y <= bh; y += 10) pts.push(ox, oy + y, -0.2, ox + bw, oy + y, -0.2);
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    g.add(new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: col('bed-grid', 0x3d444c), transparent: true, opacity: 0.5 })));
    const tight = pl.margin != null && pl.margin < 3;
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.Float32BufferAttribute([ox, oy, 0, ox + bw, oy, 0, ox + bw, oy + bh, 0, ox, oy + bh, 0], 3));
    g.add(new THREE.LineLoop(b, new THREE.LineBasicMaterial({ color: tight ? col('tight', 0xf0b429) : col('bed-edge', 0x8d98a5) })));
    if (withLabel) {
      const s = labelSprite(`Plate ${pl.n}${pl.hours != null ? '  ' + pl.hours + ' h' : ''}`);
      s.position.set(ox + 2, oy + bh + 12, 0);
      g.add(s);
    }
    return g;
  }

  /** default camera: looking down at everything on show */
  view(tilt = 90) {
    const [bw, bh] = this.bed;
    if (!bw) {      // no printer named: frame the objects themselves
      const b = [Infinity, Infinity, -Infinity, -Infinity];
      for (const pl of this.pkg.plates) for (const it of pl.items) { b[0] = Math.min(b[0], it.bbox[0]); b[1] = Math.min(b[1], it.bbox[1]); b[2] = Math.max(b[2], it.bbox[3]); b[3] = Math.max(b[3], it.bbox[4]); }
      return { target: [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 0], az: 0, el: tilt, dist: (Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 / Math.sin((this.stage.camera.fov * Math.PI) / 360) / Math.min(1, this.stage.camera.aspect || 1)) * 1.1 + this.maxZ };
    }
    const xs = this.plateOrigins.map((o) => o[0]), ys = this.plateOrigins.map((o) => o[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs) + bw, y0 = Math.min(...ys), y1 = Math.max(...ys) + bh;
    const w = x1 - x0, h = y1 - y0;
    const aspect = this.stage.camera.aspect || 1.5;
    const fov = (this.stage.camera.fov * Math.PI) / 180;
    const dist = Math.max(h / 2 / Math.tan(fov / 2), w / 2 / Math.tan(fov / 2) / aspect) * 1.12;
    return { target: [(x0 + x1) / 2, (y0 + y1) / 2, 0], az: 0, el: tilt, dist };
  }

  // ---- layers ------------------------------------------------------------------------------------------------------------------
  setLayerMM(z) { this.layerMM = z; this.applyClip(); }
  applyClip() {
    if (this.layerMM == null) { this.clip.constant = 1e6; } else this.clip.constant = this.layerMM;
    if (this.root.visible) this.stage.setClip([]);
    this.stage.request();
  }

  // ---- picking -----------------------------------------------------------------------------------------------------------------
  pick(ndc) {
    const hit = this.stage.hit(this.items.map((i) => i.mesh), ndc);
    return hit ? this.items.find((i) => i.mesh === hit.object) : null;
  }

  /** the place under a pointer, for Measure (core/measure.js) */
  pickPoint(ndc) {
    const q = this.stage.hit(this.items.map((i) => i.mesh), ndc);
    return q && { object: q.object, positions: q.object.geometry.attributes.position.array, index: q.object.geometry.index.array, matrix: q.object.matrixWorld.elements.slice(), triangle: q.faceIndex, point: q.point.toArray(), distance: q.distance, plate: q.object.userData.plate };
  }
  get poseKey() { return `${this.pkg?.id}|${this.plateSel}`; }

  /** every object on show, for Print check (core/printcheck.js) */
  solids() { this.root.updateMatrixWorld(true); return this.items.map((i) => solidOf(i.mesh, `${i.plate}:${i.mesh.userData.idx}`, i.plate)); }

  highlight(obj, hover = false) {
    for (const i of this.items) i.mat.emissiveIntensity = i === this.selected ? 0.5 : i === obj ? 0.28 : 0;
    this.stage.request();
  }
  highlightMany(objs) {
    const set = new Set(objs);
    for (const i of this.items) i.mat.emissiveIntensity = i === this.selected ? 0.5 : set.has(i) ? 0.3 : 0;
    this.stage.request();
  }
  select(obj) { this.selected = obj; this.highlight(obj); }

  byKey(plate, idx) { return this.items.find((i) => i.plate === plate && i.mesh.userData.idx === idx); }
}
