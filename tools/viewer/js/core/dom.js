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
    else if (k === 'html') e.innerHTML = v;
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
  s.innerHTML = d;
  return s;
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
  refresh: P('M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6'),
};
