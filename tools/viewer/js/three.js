// three.js - the one place the viewer imports three.js from. Relative paths (no import map needed) so esbuild can bundle it; the
// OrbitControls addon imports the bare name 'three', which index.html's import map (dev) or esbuild's --alias (dist) points here too.
export * from '../vendor/three/three.module.js';
export { OrbitControls } from '../vendor/three/addons/OrbitControls.js';
