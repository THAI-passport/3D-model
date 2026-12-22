// core/dom.js - tiny DOM helpers shared by the ui/ modules. No framework: h(tag, attrs, ...children) builds an element.
export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];

export function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return e;
}

export const fmt = (x, d = 1) => (x == null || Number.isNaN(+x) ? '–' : Number(x).toFixed(d));

/** inline SVG icon from a path list (24 x 24, stroke) */
export function icon(name) {
  const d = ICONS[name] || ICONS.dot;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('aria-hidden', 'true');
  s.classList.add('ic');
  for (const el of svgNodes(d)) s.append(el);
  return s;
}

/** build SVG nodes from this file's own static icon strings (never from data): <tag attr="v" .../> elements only, no innerHTML */
const SVG_NS = 'http://www.w3.org/2000/svg';
const ICON_CACHE = new Map();
function svgNodes(src) {
  if (!ICON_CACHE.has(src)) {
    const list = [];
    for (const m of src.matchAll(/<(path|circle|rect)\s([^>]*?)\/>/g)) list.push([m[1], [...m[2].matchAll(/([a-z-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]])]);
    ICON_CACHE.set(src, list);
  }
  return ICON_CACHE.get(src).map(([tag, attrs]) => { const e = document.createElementNS(SVG_NS, tag); for (const [k, v] of attrs) e.setAttribute(k, v); return e; });
}
const P = (d) => `<path d="${d}"/>`;
const ICONS = {
  play: '<path d="M7 5l12 7-12 7z" class="fill"/>',
  pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" class="fill"/>',
  prev: P('M18 6l-8 6 8 6M6 6v12'),
  next: P('M6 6l8 6-8 6M18 6v12'),
  camera: P('M4 8h3l2-2h6l2 2h3v11H4z') + '<circle cx="12" cy="13" r="3.5"/>',
  auto: P('M12 3v3M12 18v3M3 12h3M18 12h3') + '<circle cx="12" cy="12" r="5"/>',
  iso: P('M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'),
  top: '<rect x="5" y="5" width="14" height="14" rx="2"/>' + P('M5 12h14'),
  front: '<rect x="4" y="7" width="16" height="10" rx="2"/>',
  side: P('M8 4v16M8 4l8 4v8l-8 4'),
  xray: '<circle cx="12" cy="12" r="8"/>' + P('M12 4a8 8 0 0 1 0 16z') ,
  ghost: P('M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z') + '<circle cx="10" cy="11" r=".8" class="fill"/><circle cx="14" cy="11" r=".8" class="fill"/>',
  edges: P('M4 8l8-4 8 4v8l-8 4-8-4z'),
  explode: P('M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3'),
  section: P('M4 20L20 4') + '<rect x="4" y="4" width="16" height="16" rx="2"/>',
  measure: P('M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2'),
  overhang: P('M5 4h14v5h-5v11h-4V9H5zM2 20h20M7 12l-3 3M17 12l3 3'),
  shot: P('M4 8h3l2-2h6l2 2h3v11H4z') + '<circle cx="12" cy="13" r="3.5"/>',
  help: '<circle cx="12" cy="12" r="9"/>' + P('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01'),
  list: P('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'),
  info: '<circle cx="12" cy="12" r="9"/>' + P('M12 11v6M12 7.5h.01'),
  drill: P('M4 4h9v5H4zM13 6h3l4 1-4 1h-3M8.5 9v4M7 13h3l-1.5 7z'),
  check: P('M5 12.5l4.5 4.5L19 7'),
  warn: P('M12 4l9 16H3zM12 10v4M12 17h.01'),
  close: P('M6 6l12 12M18 6L6 18'),
  layers: P('M12 4l9 5-9 5-9-5zM3 14l9 5 9-5'),
  box: P('M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'),
  dot: '<circle cx="12" cy="12" r="3" class="fill"/>',
  plus: P('M12 5v14M5 12h14'),
  minus: P('M5 12h14'),
  refresh: P('M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6'),
  // hide / fade (the three-state eye): shown = solid eye, faded = dashed eye, hidden = eye with a stroke through it
  eye: P('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z') + '<circle cx="12" cy="12" r="3"/>',
  eyefade: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>',
  eyeoff: P('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z') + P('M4 4l16 16'),
  isolate: '<rect x="3.5" y="3.5" width="17" height="17" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6"/>',
  focus: P('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5') + '<circle cx="12" cy="12" r="2"/>',
  undo: P('M9 5L4 10l5 5M4 10h9a6 6 0 0 1 0 10h-2'),
  redo: P('M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 10h2'),
  nextstep: '<rect x="4.5" y="4.5" width="15" height="15" stroke-dasharray="3 3"/>' + P('M8.5 12h7M12.5 9l3 3-3 3'),
  link: P('M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'),
  down: P('M6 9l6 6 6-6'),
  labels: P('M4 6h4M4 12h4M4 18h4M11 6h9M11 12h9M11 18h9'),
  more: '<circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/>',
  open: P('M3 7h7l2 2h9v10H3zM12 17v-6M9 14l3-3 3 3'),
  files: P('M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6'),
  printer: P('M7 9V3h10v6M5 9h14v7H5zM8 14h8v7H8z'),
  copy: '<rect x="8" y="8" width="12" height="12"/>' + P('M4 16V4h12'),
};
