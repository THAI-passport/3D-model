// stage.js - one WebGL renderer, camera, orbit controls and lights shared by every view. Renders ON DEMAND: nothing is drawn while
// nothing changes (no idle GPU or battery use). Call request() after any change; a view that animates returns true from onFrame.
import * as THREE from './three.js';
import { camPos, lerpCam } from './anim.js';
import { col } from './core/theme.js';

/** outlines are drawn on their own layer, so a slow device can skip them while the view moves */
export const LINES = 1;

/** three.js geometry for a parsed pack mesh, shared by every object that uses the same mesh id */
const geoCache = new Map();
export function geometryOf(m) {
  let g = geoCache.get(m.id);
  if (!g) {
    const geo = new THREE.BufferGeometry();
    geo.userData = { open: m.open, over: m.over };         // what the file reader counted, for Print check
    const pos = new THREE.BufferAttribute(m.positions, 3);
    geo.setAttribute('position', pos);
    geo.setIndex(new THREE.BufferAttribute(m.indices, 1));
    const b = new THREE.Box3(new THREE.Vector3(...m.bbox.slice(0, 3)), new THREE.Vector3(...m.bbox.slice(3)));
    geo.boundingBox = b;                                    // known already: no pass over a million points here
    geo.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
    // no normals: materials use flatShading (face normals from screen-space derivatives), which is what a CAD part should look like
    const edges = new THREE.BufferGeometry();
    edges.setAttribute('position', pos);
    edges.setIndex(new THREE.BufferAttribute(m.edges, 1));
    edges.boundingSphere = geo.boundingSphere;
    g = { geo, edges, bbox: m.bbox, nf: m.nf };
    geoCache.set(m.id, g);
  }
  return g;
}

/** a mesh as Print check wants it */
export function solidOf(mesh, id, plate) {
  const g = mesh.geometry;
  return { id, plate, mesh, positions: g.attributes.position.array, index: g.index.array, matrix: mesh.matrixWorld.elements.slice(), open: g.userData.open, over: g.userData.over, box: g.boundingBox.clone().applyMatrix4(mesh.matrixWorld) };
}

/** colour laid over part of a mesh: an own list of triangles (or lines) that shares the model's points */
export function overlay(mesh, index, mat, Kind = THREE.Mesh) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', mesh.geometry.attributes.position); g.setIndex(new THREE.BufferAttribute(index, 1));
  g.boundingSphere = mesh.geometry.boundingSphere;
  const m = new Kind(g, mat);
  m.matrixAutoUpdate = false; m.matrix.copy(mesh.matrix); m.matrixWorldNeedsUpdate = true;
  mat.clippingPlanes = mesh.material.clippingPlanes;
  mesh.parent.add(m);
  return m;
}
/** the points belong to the model: let go of them before freeing the rest */
export function dropOverlay(m) { m.removeFromParent(); m.geometry.deleteAttribute('position'); m.geometry.dispose(); m.material.dispose(); }
export const FILL = (c) => { const color = new THREE.Color(c); return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55, roughness: 0.8, flatShading: true, side: THREE.DoubleSide }); };

/** free every geometry (a new file replaces what was open): the graphics memory is given back, and a repeated mesh id cannot find an old shape */
export function disposeGeometry() {
  for (const g of geoCache.values()) { g.geo.dispose(); g.edges.dispose(); }
  geoCache.clear();
}

const SLOW_S = 0.034, SLOW_FRAMES = 5;      // this many frames in a row under about 30 a second = a slow device for this model

export class Stage {
  constructor(host) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.sharp = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.sharp);
    this.slow = 0; this.heavy = false; this.draft = false;      // see draftMode()
    this.renderer.localClippingEnabled = true;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 5, 12000);
    this.camera.up.set(0, 0, 1);
    this.camera.layers.enable(LINES);
    this.camera.position.set(600, -900, 700);
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.14;
    this.controls.maxDistance = 60000;
    this.controls.zoomToCursor = true;          // a pinch or the wheel zooms to what is under it
    this.controls.screenSpacePanning = true;
    this.scene.add(new THREE.HemisphereLight(col('sky', 0xe8eef6), col('ground', 0x30353c), 1.1));
    const sun = new THREE.DirectionalLight(col('sun', 0xffffff), 1.6);
    sun.position.set(400, -600, 900);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(col('fill', 0xb4cbec), 0.6);
    fill.position.set(-700, 500, 300);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(col('rim', 0xffe2c0), 0.35);
    rim.position.set(0, 900, -300);
    this.scene.add(rim);
    this.onFrame = null;        // (dt seconds) -> true while it wants more frames (playback)
    this.onRender = null;       // after each draw: HTML overlays (labels) follow the camera
    this.onUserCamera = null;
    this.glide = null;
    this.frames = 0;
    this.raf = 0;
    this.last = 0;
    this.controls.addEventListener('start', () => { this.glide = null; if (this.onUserCamera) this.onUserCamera(); this.request(); });
    this.controls.addEventListener('change', () => this.request());
    // a phone drops the graphics context of a page in the background; three.js restores the data, this draws it again
    this.renderer.domElement.addEventListener('webglcontextrestored', () => this.request());
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
  }

  /** for a shape shown inside another page: the page keeps its scroll and its zoom, and the shape makes one slow turn to show it is solid */
  showcase() {
    const c = this.controls, stop = () => { c.autoRotate = false; };
    c.enableZoom = false; c.enablePan = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.autoRotate = true; c.autoRotateSpeed = 4;
    c.addEventListener('start', stop);
    setTimeout(stop, 15000);
    this.request();
  }

  /** showcase(): turn by a drag seen outside this page, in degrees */
  turn(az, el) {
    this.controls.autoRotate = false;
    const v = this.view();
    this.setView({ ...v, az: v.az + az, el: Math.max(-85, Math.min(85, v.el + el)) });
  }

  /** draw again on the next animation frame (cheap to call many times) */
  request() {
    if (this.raf) return;
    this.raf = requestAnimationFrame((ms) => this.tick(ms));
  }

  tick(ms) {
    this.raf = 0;
    const dt = this.last ? Math.min(0.25, (ms - this.last) / 1000) : 0;
    this.last = ms;
    let more = false;
    if (this.onFrame && this.onFrame(dt)) more = true;
    if (this.glide) {
      const g = this.glide;
      g.t = Math.min(1, g.t + dt / g.dur);
      const s = g.t * g.t * (3 - 2 * g.t);
      this.place(lerpCam(g.from, g.to, s));
      if (g.t >= 1) this.glide = null; else more = true;
    }
    if (this.controls.update()) more = true;     // damping still settling
    if (dt > 0) { this.slow = dt > SLOW_S ? this.slow + 1 : 0; if (this.slow >= SLOW_FRAMES) this.heavy = true; }
    this.draftMode(more && this.heavy);
    this.fitDepth();
    this.renderer.render(this.scene, this.camera);
    if (this.lens) this.drawLens();
    this.frames++;
    if (this.onRender) this.onRender();
    if (more) this.request(); else this.last = 0;
  }

  /** while a model this device cannot turn smoothly is moving: fewer pixels and no outlines. The full picture returns 120 ms after it stops */
  draftMode(on) {
    clearTimeout(this.settle);
    if (on === this.draft) return;
    if (!on) { this.settle = setTimeout(() => { this.applyDraft(false); this.request(); }, 120); return; }
    this.applyDraft(true);
  }
  applyDraft(on) {
    this.draft = on;
    this.renderer.setPixelRatio(on ? Math.max(1, this.sharp / 2) : this.sharp);
    if (on) this.camera.layers.disable(LINES); else this.camera.layers.enable(LINES);
  }
  /** a new model is open: judge the device's speed again */
  resetSpeed() { this.slow = 0; this.heavy = false; }

  /** clip planes that follow the distance, so a 5 mm part can be looked at from 10 mm away and a 3 m one from far off */
  fitDepth() {
    const c = this.camera, d = c.position.distanceTo(this.controls.target);
    const near = Math.min(5, Math.max(0.01, d / 200)), far = Math.max(12000, d * 6);
    if (Math.abs(near - c.near) > near * 0.1 || far !== c.far) { c.near = near; c.far = far; c.updateProjectionMatrix(); }
  }

  resize() {
    const w = Math.max(1, this.host.clientWidth), h = Math.max(1, this.host.clientHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.request();
  }

  /** current camera as {target, az, el, dist} */
  view() {
    const c = this.camera.position, t = this.controls.target;
    const d = Math.hypot(c.x - t.x, c.y - t.y, c.z - t.z) || 1;
    const el = (Math.asin((c.z - t.z) / d) * 180) / Math.PI;
    const az = (Math.atan2(c.x - t.x, -(c.y - t.y)) * 180) / Math.PI;
    return { target: [t.x, t.y, t.z], az, el, dist: d };
  }

  place(c) {
    const p = camPos(c);
    this.camera.position.set(p[0], p[1], p[2]);
    this.controls.target.set(c.target[0], c.target[1], c.target[2]);
    this.camera.lookAt(this.controls.target);
  }

  /** place the camera from {target, az, el, dist}; glide = seconds of smooth travel (0 = jump) */
  setView(c, glide = 0) {
    if (glide > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.glide = { from: this.view(), to: c, t: 0, dur: glide };
    else { this.glide = null; this.place(c); }
    this.request();
  }

/** centre v.target in the part of the stage that `panel` leaves free, with `half` millimetres around it */
  lookBeside(panel, v, half, glide = 0.45) {
    const H = this.host.clientHeight, W = this.host.clientWidth, top = panel.getBoundingClientRect().top - this.host.getBoundingClientRect().top;
    const free = W > 700 ? H : Math.max(120, top), th = Math.tan((this.camera.fov * Math.PI) / 360), dist = (half / th) * Math.max(H / free, H / W);
    const az = (v.az * Math.PI) / 180, el = (v.el * Math.PI) / 180, up = [-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), Math.cos(el)], s = (1 - free / H) * dist * th;
    this.setView({ az: v.az, el: v.el, dist, target: v.target.map((x, k) => x - up[k] * s) }, glide);
  }
  /** on a phone a panel would lie over the model: move the model (its box) up once. A close look the person chose stays */
  makeRoom(panel, box) {
    const v = this.view(), half = box.getSize(new THREE.Vector3()).length() / 2;
    if (this.host.clientWidth > 700 || v.dist < (half / Math.tan((this.camera.fov * Math.PI) / 360)) * 0.7) return;
    this.lookBeside(panel, { ...v, target: box.getCenter(new THREE.Vector3()).toArray() }, half);
  }
  setClip(planes) { this.renderer.clippingPlanes = planes || []; this.request(); }

  /** the first surface a ray meets that is not cut away. ndc = {x, y}; three.js itself also reports what a section has removed */
  hit(meshes, ndc) {
    const rc = (this.rc ||= new THREE.Raycaster());
    rc.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), this.camera);
    return rc.intersectObjects(meshes, false).find((q) => [...this.renderer.clippingPlanes, ...(q.object.material.clippingPlanes || [])].every((pl) => pl.distanceToPoint(q.point) >= -1e-6)) || null;
  }
  /** the ray through a pixel of the host */
  ray(x, y) {
    const v = new THREE.Vector3((x / this.host.clientWidth) * 2 - 1, 1 - (y / this.host.clientHeight) * 2, 0.5).unproject(this.camera), o = this.camera.position;
    return { origin: o.toArray(), dir: v.sub(o).normalize().toArray() };
  }
  /** a second, enlarged picture of the place at lens.x, lens.y in a corner of the canvas */
  drawLens() {
    const { x, y, left, top, size, zoom } = this.lens, r = this.renderer, c = this.camera, w = this.host.clientWidth, hh = this.host.clientHeight, s = size / zoom;
    c.setViewOffset(w, hh, x - s / 2, y - s / 2, s, s);
    r.setViewport(left, hh - top - size, size, size); r.setScissor(left, hh - top - size, size, size); r.setScissorTest(true);
    r.render(this.scene, c);
    r.setScissorTest(false); r.setViewport(0, 0, w, hh);
    c.clearViewOffset();
  }

  /** world point -> CSS pixel position in the host (null when behind the camera) */
  project(v) {
    const p = new THREE.Vector3(v[0], v[1], v[2]).project(this.camera);
    if (p.z > 1) return null;
    return [(p.x * 0.5 + 0.5) * this.host.clientWidth, (-p.y * 0.5 + 0.5) * this.host.clientHeight];
  }

  /** PNG data URL of the current frame; over(context, pixels per CSS pixel) may draw on top of it */
  snapshot(over = null) {
    this.applyDraft(false);
    this.renderer.render(this.scene, this.camera);
    const cv = this.renderer.domElement;
    if (!over) return cv.toDataURL('image/png');
    const out = document.createElement('canvas'), g = out.getContext('2d');
    out.width = cv.width; out.height = cv.height;
    g.drawImage(cv, 0, 0); over(g, cv.width / this.host.clientWidth);
    return out.toDataURL('image/png');
  }
}
