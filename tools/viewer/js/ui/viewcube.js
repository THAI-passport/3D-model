// ui/viewcube.js - the small cube in the corner of the 3D view: it turns with the camera, and a tap on a face looks at the model from
// that side. Plain elements and CSS, so it costs the graphics chip nothing. The same views are in the Views tool, which is the keyboard
// and screen-reader way in; the cube is a pointer shortcut.
import { $, h } from '../core/dom.js';

/** id, name, icon, azimuth, elevation (degrees): the one list of standard views */
export const VIEWS = [['iso', 'Angled', 'iso', 38, 34], ['front', 'Front', 'front', 0, 0], ['back', 'Back', 'front', 180, 0], ['left', 'Left', 'side', -90, 0],
  ['right', 'Right', 'side', 90, 0], ['top', 'Top', 'top', 0, 89.9], ['bottom', 'Bottom', 'top', 0, -89.9]];

/** the cube as a CSS transform: the camera going right (az) turns the right face in, going up (el) tips the top face in */
export const cubeTransform = (az, el) => `rotateX(${(-el).toFixed(1)}deg) rotateY(${(-az).toFixed(1)}deg)`;

let inner = null, last = '';
/** build the cube once; go(az, el) turns the camera */
export function mountCube(go) {
  if (inner) return;
  inner = h('div', { class: 'cube-in' }, VIEWS.slice(1).map(([id, name, , az, el]) => h('button', { type: 'button', tabindex: '-1', class: 'cf cf-' + id, onclick: () => go(az, el) }, name)));
  $('#stageWrap').append(h('div', { id: 'cube', 'aria-hidden': 'true' }, inner));
}
export function turnCube(view) {
  const t = cubeTransform(view.az, view.el);
  if (inner && t !== last) { inner.style.transform = t; last = t; }
}

/** the Views tool's panel: one button per standard view */
export function viewsPanel(go) {
  return h('div', {}, h('h3', {}, 'Look from'), h('div', { class: 'tgrid' }, VIEWS.map(([, name, , az, el]) => h('button', { type: 'button', class: 'btn', onclick: () => go(az, el) }, name))));
}
