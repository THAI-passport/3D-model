// core/visibility.js - PURE (node-tested, no three.js, no DOM): which instances the user has hidden or faded, with undo.
// The state is presentation only. The timeline, poses, checks and data never see it (docs/TODO_VIEWER_HIDE_PARTS.md A.1 req. 3).

export const STATES = ['show', 'fade', 'hide'];
const CAP = 50;

/** instance ids that share a part with `id` (the "all copies" scope); `insts` is manifest.instances */
export function copiesOf(insts, id) {
  const me = insts.find((i) => i.id === id);
  return me ? insts.filter((i) => i.part === me.part).map((i) => i.id) : [];
}

export class Visibility {
  constructor(cap = CAP) {
    this.cap = cap;
    this.map = new Map();           // instance id -> 'fade' | 'hide' (absent = show)
    this.past = [];                 // earlier maps (as arrays), oldest first
    this.future = [];
    this.rev = 0;                   // bumps on every change of the map (cache key for anything derived from it)
    this.scopeAll = false;          // false = this piece only, true = all copies of the selected part
    this.scopePart = null;          // part id for which scopeAll applies; resets to false when the selected part changes
  }

  /** track which part is selected: changing to a different part resets scope to "this piece" (never sticks across parts) */
  selectPart(partId) {
    const next = partId || null;
    if (next !== this.scopePart) { this.scopePart = next; this.scopeAll = false; }
    return this.scopeAll;
  }

  /** explicitly choose "this piece" (false) or "all copies" (true) for the currently selected part */
  setScope(all) { this.scopeAll = !!all; return this.scopeAll; }

  /** instance ids that Fade / Hide / Isolate act on under the current scope */
  targetIds(insts, id) {
    if (!id) return [];
    const copies = copiesOf(insts, id);
    return this.scopeAll && copies.length > 1 ? copies : [id];
  }

  get(id) { return this.map.get(id) || 'show'; }
  get size() { return this.map.size; }
  /** {hidden, faded} counts */
  counts() {
    let hidden = 0, faded = 0;
    for (const v of this.map.values()) if (v === 'hide') hidden++; else faded++;
    return { hidden, faded };
  }
  get any() { return this.map.size > 0; }

  snap() { return [...this.map]; }
  load(arr) { this.map = new Map(arr); this.rev++; }

  /** set one state on a list of ids as ONE undo step; returns true when something changed */
  set(ids, state) {
    if (!STATES.includes(state)) return false;
    const next = new Map(this.map);
    for (const id of ids) { if (state === 'show') next.delete(id); else next.set(id, state); }
    return this.commit(next);
  }

  /** hide everything except `keep` (isolate); calling it again with the same keep restores what was there before */
  isolate(allIds, keep) {
    const keepSet = new Set(keep);
    const isolated = allIds.every((id) => (keepSet.has(id) ? this.get(id) === 'show' : this.get(id) === 'hide'));
    if (isolated && this.isoBefore) { const before = this.isoBefore; this.isoBefore = null; return this.commit(new Map(before)); }
    const before = this.snap();
    const next = new Map();
    for (const id of allIds) if (!keepSet.has(id)) next.set(id, 'hide');
    const changed = this.commit(next);
    if (changed) this.isoBefore = before;
    return changed;
  }

  reset() { return this.commit(new Map()); }

  commit(next) {
    if (sameMap(next, this.map)) return false;
    this.past.push(this.snap());
    if (this.past.length > this.cap) this.past.shift();
    this.future = [];
    this.map = next;
    this.rev++;
    this.isoBefore = null;
    return true;
  }

  get canUndo() { return this.past.length > 0; }
  get canRedo() { return this.future.length > 0; }
  undo() { if (!this.past.length) return false; this.future.push(this.snap()); this.load(this.past.pop()); return true; }
  redo() { if (!this.future.length) return false; this.past.push(this.snap()); this.load(this.future.pop()); return true; }

  /** a short, stable string: "hide=a,b&fade=c" (instance ids, sorted). Empty when nothing is hidden. */
  serialize() {
    const by = { hide: [], fade: [] };
    for (const [id, v] of this.map) by[v].push(id);
    const out = [];
    for (const k of ['hide', 'fade']) if (by[k].length) out.push(`${k}=${by[k].sort().join(',')}`);
    return out.join('&');
  }

  /** restore from serialize() output or URLSearchParams; ids that do not exist are ignored, never thrown on. Not a history step. */
  restore(src, validIds) {
    const p = typeof src === 'string' ? new URLSearchParams(src) : src;
    const ok = validIds ? new Set(validIds) : null;
    const m = new Map();
    for (const k of ['fade', 'hide']) {
      for (const id of (p.get(k) || '').split(',')) if (id && /^[\w.-]{1,64}$/.test(id) && (!ok || ok.has(id))) m.set(id, k);
    }
    this.map = m;
    this.rev++;
    this.past = []; this.future = []; this.isoBefore = null;
  }
}

function sameMap(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) if (b.get(k) !== v) return false;
  return true;
}

/**
 * What one instance looks like, from every thing that wants to change it (A.4). Highest first:
 * not yet added by the timeline (not drawn) > user hide > user fade > x-ray of others > part ghost / hardware translucency >
 * next-step preview > normal. Returns {draw, opacity, pickable, outline} with outline = 0..1 strength of the crease lines.
 * Section-cut clipping is NOT here: it is spatial and clips every visible state equally.
 */
export function look({ added, user = 'show', xray = false, focus = false, partGhost = false, nextPreview = false }) {
  if (!added && !nextPreview) return { draw: false, opacity: 0, pickable: false, outline: 0, tier: 'absent' };
  if (user === 'hide') return { draw: false, opacity: 0, pickable: false, outline: 0, tier: 'hide' };
  if (user === 'fade') return { draw: true, opacity: 0.16, pickable: false, outline: 0.35, tier: 'fade' };
  if (!added && nextPreview) return { draw: true, opacity: 0.14, pickable: false, outline: 0, tier: 'preview' };
  if (xray && !focus) return { draw: true, opacity: 0.18, pickable: true, outline: 0.5, tier: 'xray' };
  if (partGhost) return { draw: true, opacity: 0.42, pickable: true, outline: 1, tier: 'ghost' };
  return { draw: true, opacity: 1, pickable: true, outline: 1, tier: 'normal' };
}

/**
 * Drill / callout operations name a GROUP. Rule (A.4): no group -> always shown; otherwise hidden when every instance of the group
 * is hidden, faded when every non-hidden instance is faded, else shown. `get(id)` returns 'show' | 'fade' | 'hide'.
 */
export function groupOpState(groupId, insts, get) {
  if (!groupId) return 'show';
  const ids = insts.filter((i) => i.group === groupId).map((i) => i.id);
  if (!ids.length) return 'show';
  const states = ids.map(get);
  if (states.every((s) => s === 'hide')) return 'hide';
  const live = states.filter((s) => s !== 'hide');
  if (live.length && live.every((s) => s === 'fade')) return 'fade';
  return 'show';
}

/** instances of the current step's targets that are hidden: for the "N active parts are hidden" notice */
export function hiddenActive(targets, get) {
  return [...targets].filter((id) => get(id) === 'hide');
}

/** the per-instance wording used in toasts and the live region */
export function describe(state, name) {
  return state === 'hide' ? `${name} hidden` : state === 'fade' ? `${name} faded` : `${name} shown`;
}
