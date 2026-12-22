// ui/tooltip.js - ONE tooltip for every icon button: [data-tip] is the name, [data-key] the shortcut (a key cap). It opens after about
// 250 ms of hover (at once when the pointer moves on from another tool), at once on keyboard focus, and on a touch long-press (400 ms)
// without running the tool. Esc closes it. It is placed to the side of a vertical rail, above or below anything else, and kept on screen.
// Style: line-only, the same as the part-name label in the scene (DESIGN.md, tooltip).
import { h } from '../core/dom.js';

const HOVER_MS = 250, HOLD_MS = 400, MOVE_PX = 8, GRACE_MS = 400, TOUCH_SHOW_MS = 1800;
let el = null, owner = null, timer = 0, hold = 0, shownAt = 0, press = null, swallow = null, touchHide = 0;

/** attributes that give a button its name and its tooltip from one string (use instead of title=) */
export const tip = (name, key, what) => ({ 'aria-label': name, 'data-tip': name, 'data-key': key || null, 'data-what': what || null });

function ensure() {
  if (!el) { el = h('div', { id: 'tt', role: 'tooltip', hidden: true }); document.body.append(el); }
  return el;
}

export function hideTip() {
  clearTimeout(timer);
  clearTimeout(touchHide);
  if (!el || !owner) return;
  owner.removeAttribute('aria-describedby');
  owner = null;
  el.hidden = true;
  shownAt = performance.now();
}

export function showTip(b) {
  if (!b || !b.isConnected) return;
  const t = ensure();
  if (owner && owner !== b) owner.removeAttribute('aria-describedby');
  owner = b;
  t.replaceChildren(...[h('span', { class: 'tt-n' }, b.dataset.tip), b.dataset.key ? h('kbd', {}, b.dataset.key) : null,
    b.dataset.what && !b.closest('.labelled') ? h('span', { class: 'tt-w' }, b.dataset.what) : null].filter(Boolean));
  t.hidden = false;
  b.setAttribute('aria-describedby', 'tt');
  const r = b.getBoundingClientRect(), w = t.getBoundingClientRect();
  const rail = b.closest('#toolbar');
  const vertical = !!rail && getComputedStyle(rail).flexDirection === 'column';
  let x, y;
  if (vertical) {
    x = r.right + 8; y = r.top + (r.height - w.height) / 2;
    if (x + w.width > innerWidth - 8) x = r.left - 8 - w.width;
  } else {
    x = r.left + (r.width - w.width) / 2; y = r.top - w.height - 8;
    if (y < 8) y = r.bottom + 8;
  }
  t.style.left = Math.round(Math.min(Math.max(8, x), innerWidth - w.width - 8)) + 'px';
  t.style.top = Math.round(Math.min(Math.max(8, y), innerHeight - w.height - 8)) + 'px';
  shownAt = performance.now();
}

export function initTooltips() {
  if (initTooltips.done) return;
  initTooltips.done = true;
  const find = (t) => (t instanceof Element ? t.closest('[data-tip]') : null);
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = find(e.target);
    if (!b || b === owner) return;
    clearTimeout(timer);
    if (owner || performance.now() - shownAt < GRACE_MS) showTip(b);
    else timer = setTimeout(() => showTip(b), HOVER_MS);
  });
  document.addEventListener('pointerout', (e) => {
    const b = find(e.target);
    if (b && !b.contains(e.relatedTarget) && e.pointerType === 'mouse') hideTip();
  });
  document.addEventListener('focusin', (e) => { const b = find(e.target); if (b && b.matches(':focus-visible')) showTip(b); });
  document.addEventListener('focusout', () => hideTip());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && owner) hideTip(); }, true);
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') { hideTip(); return; }
    const b = find(e.target);
    clearTimeout(hold);
    press = b ? { b, x: e.clientX, y: e.clientY } : null;
    if (b) hold = setTimeout(() => { if (press) { showTip(b); swallow = b; touchHide = setTimeout(hideTip, TOUCH_SHOW_MS); } }, HOLD_MS);
  });
  document.addEventListener('pointermove', (e) => {
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > MOVE_PX) { clearTimeout(hold); press = null; }
  });
  const end = () => { clearTimeout(hold); press = null; setTimeout(() => { swallow = null; }, 350); };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', () => { clearTimeout(hold); press = null; swallow = null; });
  // a long-press only names the tool: swallow the click that follows it
  document.addEventListener('click', (e) => { if (swallow && swallow.contains(e.target)) { e.preventDefault(); e.stopPropagation(); swallow = null; } }, true);
  document.addEventListener('contextmenu', (e) => { if (press && find(e.target)) e.preventDefault(); });
}
