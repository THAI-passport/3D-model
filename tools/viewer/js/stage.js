// stage.js - one WebGL renderer, camera, orbit controls and lights shared by the assembly and plates views.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { loadMesh } from './meshio.js';
import { camPos } from './anim.js';

const geoCache = new Map();

/** geometry (+ crisp edge lines) for a .vmesh url, shared by every instance that uses it */
export async function loadGeometry(url) {
  if (!geoCache.has(url)) {
    geoCache.set(url, loadMesh(url).then((m) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(m.positions, 3));
      geo.setIndex(new THREE.BufferAttribute(m.indices, 1));
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const edges = new THREE.EdgesGeometry(geo, 32);
      return { geo, edges, bbox: m.bbox, nf: m.nf };
    }));
  }
  return geoCache.get(url);
}

export class Stage {
  constructor(host) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.localClippingEnabled = true;
    host.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 5, 12000);
    this.camera.up.set(0, 0, 1);
    this.camera.position.set(600, -900, 700);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.maxDistance = 6000;
    this.scene.add(new THREE.HemisphereLight(0xdfe8f2, 0x3a3f46, 1.05));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(400, -600, 900);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0xaec6e8, 0.55);
    fill.position.set(-700, 500, 300);
    this.scene.add(fill);
    this.dirty = true;
    this.onUserCamera = null;
    this.onFrame = null;
    this.controls.addEventListener('start', () => { this.dirty = true; if (this.onUserCamera) this.onUserCamera(); });
    this.controls.addEventListener('change', () => { this.dirty = true; });
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    const loop = (ms) => {
      requestAnimationFrame(loop);
      if (this.onFrame) this.onFrame(ms);
      this.controls.update();
      if (this.dirty) { this.dirty = false; this.renderer.render(this.scene, this.camera); }
    };
    requestAnimationFrame(loop);
  }

  resize() {
    const w = Math.max(1, this.host.clientWidth), h = Math.max(1, this.host.clientHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  invalidate() { this.dirty = true; }

  /** place the camera from {target, az, el, dist} (az 0 = looking from -y, z up) */
  setView(c) {
    const p = camPos(c);
    this.camera.position.set(p[0], p[1], p[2]);
    this.controls.target.set(c.target[0], c.target[1], c.target[2]);
    this.camera.lookAt(this.controls.target);
    this.dirty = true;
  }

  setClip(planes) { this.renderer.clippingPlanes = planes || []; this.dirty = true; }

  /** PNG data URL of the current frame */
  snapshot() {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }
}
