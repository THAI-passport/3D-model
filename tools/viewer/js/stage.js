// stage.js - one WebGL renderer, camera, orbit controls and lights shared by every view. Renders ON DEMAND: nothing is drawn while
// nothing changes (no idle GPU or battery use). Call request() after any change; a view that animates returns true from onFrame.
import * as THREE from './three.js';
import { camPos, lerpCam } from './anim.js';
import { col } from './core/theme.js';

/** three.js geometry for a parsed pack mesh, shared by every object that uses the same mesh id */
const geoCache = new Map();
export function geometryOf(m) {
  let g = geoCache.get(m.id);
  if (!g) {
    const geo = new THREE.BufferGeometry();
    const pos = new THREE.BufferAttribute(m.positions, 3);
    geo.setAttribute('position', pos);
    geo.setIndex(new THREE.BufferAttribute(m.indices, 1));
    geo.computeBoundingSphere();
    // no normals: materials use flatShading (face normals from screen-space derivatives), which is what a CAD part should look like
    const edges = new THREE.BufferGeometry();
    edges.setAttribute('position', pos);
    edges.setIndex(new THREE.BufferAttribute(m.edges, 1));
    g = { geo, edges, bbox: m.bbox, nf: m.nf };
    geoCache.set(m.id, g);
  }
  return g;
}

export class Stage {
  constructor(host) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.localClippingEnabled = true;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 5, 12000);
    this.camera.up.set(0, 0, 1);
    this.camera.position.set(600, -900, 700);
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.14;
    this.controls.maxDistance = 6000;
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
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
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
    this.renderer.render(this.scene, this.camera);
    this.frames++;
    if (this.onRender) this.onRender();
    if (more) this.request(); else this.last = 0;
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

  setClip(planes) { this.renderer.clippingPlanes = planes || []; this.request(); }

  /** world point -> CSS pixel position in the host (null when behind the camera) */
  project(v) {
    const p = new THREE.Vector3(v[0], v[1], v[2]).project(this.camera);
    if (p.z > 1) return null;
    return [(p.x * 0.5 + 0.5) * this.host.clientWidth, (-p.y * 0.5 + 0.5) * this.host.clientHeight];
  }

  /** PNG data URL of the current frame */
  snapshot() {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }
}
