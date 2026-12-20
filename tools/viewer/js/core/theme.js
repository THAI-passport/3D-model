// core/theme.js - colours for the 3D scene, read from the --3d-* custom properties in css/viewer.css (DESIGN.md section 2), so the
// stylesheet is the one place a colour lives. three.js cannot parse oklch(), so those tokens are hex. Outside a browser (node tests)
// or when a token is missing, the fallback is used.
const cache = new Map();

/** a --3d-<name> token as a 0xRRGGBB number */
export function col(name, fallback) {
  if (cache.has(name)) return cache.get(name);
  let v = fallback;
  try {
    const s = getComputedStyle(document.documentElement).getPropertyValue('--3d-' + name).trim();
    const m = /^#([0-9a-f]{6})$/i.exec(s);
    if (m) v = parseInt(m[1], 16);
  } catch { /* no DOM */ }
  cache.set(name, v);
  return v;
}

/** the same token as a '#rrggbb' string (canvas 2D, CSS backgrounds) */
export const css = (name, fallback) => '#' + col(name, fallback).toString(16).padStart(6, '0');

/** a CSS custom property as text (fonts for canvas labels) */
export function prop(name, fallback = '') {
  try { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback; } catch { return fallback; }
}
