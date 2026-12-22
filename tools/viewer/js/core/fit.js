// core/fit.js - PURE (node-tested): does an object fit a printer? It uses the real outline, not only the box, so it can say when turning
// the part on the bed, or laying it on another side, makes it fit. It judges size alone: not supports, brims or strength.

/** outline (convex hull) of the points seen along one axis. pos: [x,y,z,...]; rows: the two plan axes as [a,b,c] each */
function outline(pos, r0, r1) {
  const n = pos.length / 3, u = new Float64Array(n), v = new Float64Array(n), D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const best = D.map(() => -Infinity), at = D.map(() => 0);
  for (let i = 0; i < n; i++) {
    const x = pos[3 * i], y = pos[3 * i + 1], z = pos[3 * i + 2];
    const a = u[i] = r0[0] * x + r0[1] * y + r0[2] * z, b = v[i] = r1[0] * x + r1[1] * y + r1[2] * z;
    for (let k = 0; k < 8; k++) { const s = D[k][0] * a + D[k][1] * b; if (s > best[k]) { best[k] = s; at[k] = i; } }
  }
  // points well inside the octagon of extremes cannot be on the outline: a million points become a few hundred
  const oct = at.map((i) => [u[i], v[i]]), keep = [];
  for (let i = 0; i < n; i++) {
    let inside = true;
    for (let k = 0; k < 8 && inside; k++) { const p = oct[k], q = oct[(k + 1) % 8]; if ((p[0] !== q[0] || p[1] !== q[1]) && (q[0] - p[0]) * (v[i] - p[1]) - (q[1] - p[1]) * (u[i] - p[0]) <= 1e-9) inside = false; }
    if (!inside) keep.push([u[i], v[i]]);
  }
  keep.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (pts) => { const h = []; for (const p of pts) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  const h = [...half(keep), ...half(keep.reverse())];
  return h.length ? h : [[u[0] || 0, v[0] || 0]];
}
const spans = (hull, deg) => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
  for (const [x, y] of hull) { const a = c * x - s * y, b = s * x + c * y; if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b; }
  return [a1 - a0, b1 - b0];
};
/** radius of the smallest circle around the outline (Welzl's idea, as three plain loops) */
function circle(p) {
  const two = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2];
  const three = (a, b, c) => {
    const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    if (Math.abs(d) < 1e-12) return [two(a, b), two(b, c), two(a, c)].sort((x, y) => y[2] - x[2])[0];
    const A = a[0] ** 2 + a[1] ** 2, B = b[0] ** 2 + b[1] ** 2, C = c[0] ** 2 + c[1] ** 2;
    const x = (A * (b[1] - c[1]) + B * (c[1] - a[1]) + C * (a[1] - b[1])) / d, y = (A * (c[0] - b[0]) + B * (a[0] - c[0]) + C * (b[0] - a[0])) / d;
    return [x, y, Math.hypot(a[0] - x, a[1] - y)];
  };
  const out = (c, q) => Math.hypot(q[0] - c[0], q[1] - c[1]) > c[2] + 1e-9;
  let c = [p[0][0], p[0][1], 0];
  for (let i = 1; i < p.length; i++) if (out(c, p[i])) {
    c = [p[i][0], p[i][1], 0];
    for (let j = 0; j < i; j++) if (out(c, p[j])) { c = two(p[i], p[j]); for (let k = 0; k < j; k++) if (out(c, p[k])) c = three(p[i], p[j], p[k]); }
  }
  return c[2];
}
const EPS = 1e-4, one = (x) => (Math.round(x * 10) / 10).toFixed(1);

/**
 * @param pos vertices  @param m 3MF row matrix (12 numbers) that places them, or null
 * @param bed [width, depth, height?]  @param round a round bed (width = its diameter)
 * @returns {how: 'placed' | 'turned' | 'side' | 'no', angle, spare (mm on the tightest side, when placed), over: [words], scale}
 */
export function fitObject(pos, m, bed, round = false) {
  const q = m || [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], row = (a) => [q[a], q[3 + a], q[6 + a]], ax = [row(0), row(1), row(2)];
  const [W, D] = bed, H = bed[2] || Infinity;
  const tall = (r) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i < pos.length; i += 3) { const s = r[0] * pos[i] + r[1] * pos[i + 1] + r[2] * pos[i + 2]; if (s < lo) lo = s; if (s > hi) hi = s; } return hi - lo; };
  const size = ax.map(tall), over = [];
  let hull = null;
  if (round) {
    hull = outline(pos, ax[0], ax[1]);
    const r = circle(hull);
    if (2 * r > W + EPS) over.push(`${one(2 * r - W)} mm too wide for the round bed`);
    if (size[2] > H + EPS) over.push(`${one(size[2] - H)} mm too tall`);
    if (!over.length) return { how: 'placed', angle: 0, over, scale: 1, spare: Math.min(W / 2 - r, H - size[2]) };
  } else {
    [[W, 'wide'], [D, 'deep'], [H, 'tall']].forEach(([lim, word], i) => { if (size[i] > lim + EPS) over.push(`${one(size[i] - lim)} mm too ${word}`); });
    if (!over.length) return { how: 'placed', angle: 0, over, scale: 1, spare: Math.min((W - size[0]) / 2, (D - size[1]) / 2, H - size[2]) };
  }
  let top = { scale: 0 };
  for (const [a, b, up] of [[0, 1, 2], [0, 2, 1], [1, 2, 0]]) {      // as it stands first, then on its two other sides
    const h = up === 2 && hull ? hull : outline(pos, ax[a], ax[b]), high = H / size[up];
    let plan = { s: 0, angle: 0 };
    if (round) plan.s = W / (2 * circle(h));
    else {
      const at = (deg) => { const [w, d] = spans(h, deg), s = Math.min(W / w, D / d); if (s > plan.s + 1e-9) plan = { s, angle: deg }; };
      for (let deg = 0; deg < 180; deg++) at(deg);
      const c = plan.angle;
      for (let k = -9; k < 10; k++) at(c + k / 10);
    }
    const scale = Math.min(plan.s, high);
    if (scale >= 1 - 1e-6) return { how: up === 2 ? 'turned' : 'side', angle: ((plan.angle % 180) + 180) % 180, over, scale: 1, spare: 0 };
    if (scale > top.scale) top = { scale };
  }
  return { how: 'no', angle: 0, over, scale: top.scale };
}

const and = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]);
const turn = (a) => { const t = Math.round(a > 90 ? 180 - a : a); return t < 1 ? 'a little' : `about ${t}°`; };
/** one object's answer in a sentence */
export function sentence(f, name) {
  if (f.how === 'placed') return `Fits the ${name}${Number.isFinite(f.spare) ? `, with ${one(f.spare)} mm to spare on the tightest side` : ''}.`;
  if (f.how === 'turned') return `Fits the ${name} if you turn it ${turn(f.angle)} on the bed. As placed it is ${and(f.over)}.`;
  if (f.how === 'side') return `Fits the ${name} only lying on another side, which may need supports. As placed it is ${and(f.over)}.`;
  return `Does not fit the ${name}: ${and(f.over)}. Turning it does not help. It would fit at ${Math.floor(f.scale * 100)}% of its size, or cut into parts.`;
}

/**
 * every object of an opened file against one printer
 * @param items [{mesh, matrix, name, plate, bbox}]  @param meshes Map id -> {positions}
 * @returns {ok, printer, text, lines} : ok is false when something has no way to fit; text is one short answer, lines name the parts
 */
export function fitFile(items, meshes, printer) {
  const seen = new Map(), bad = [], move = [], round = printer.bed_shape === 'round', name = printer.name;
  for (const it of items) {
    const key = it.mesh + '|' + it.matrix.slice(0, 9).map((x) => x.toFixed(5)).join();
    if (!seen.has(key)) seen.set(key, { f: fitObject(meshes.get(it.mesh).positions, it.matrix, printer.bed, round), name: it.name });
  }
  const all = [...seen.values()];
  if (all.length === 1) { const { f } = all[0]; if (items.length === 1) return { ok: f.how !== 'no', easy: f.how === 'placed', printer: name, text: sentence(f, name), lines: [] }; }
  for (const x of all) (x.f.how === 'no' ? bad : x.f.how === 'placed' ? [] : move).push(x);
  const lines = [...bad, ...move].slice(0, 6).map((x) => `${x.name}: ${sentence(x.f, name)}`);
  const parts = (n) => (n === 1 ? 'One part does' : `${n} parts do`);
  if (bad.length) return { ok: false, easy: false, printer: name, text: `${parts(bad.length)} not fit the ${name}.`, lines };
  if (move.length) return { ok: true, easy: false, printer: name, text: `Every part fits the ${name}, but ${move.length === 1 ? 'one has' : `${move.length} have`} to be turned.`, lines };
  // each part fits: does the arrangement in the file?
  const plates = new Map();
  for (const it of items) { const b = plates.get(it.plate) || [Infinity, Infinity, -Infinity, -Infinity]; plates.set(it.plate, [Math.min(b[0], it.bbox[0]), Math.min(b[1], it.bbox[1]), Math.max(b[2], it.bbox[3]), Math.max(b[3], it.bbox[4])]); }
  const wide = [...plates].filter(([, b]) => (round ? Math.hypot(b[2] - b[0], b[3] - b[1]) > printer.bed[0] + EPS : b[2] - b[0] > printer.bed[0] + EPS || b[3] - b[1] > printer.bed[1] + EPS));
  if (wide.length) return { ok: true, easy: false, printer: name, text: `Every part fits the ${name}, but not in this arrangement: ${plates.size > 1 ? `plate ${and(wide.map(([n]) => String(n)))} is` : 'together they are'} larger than the bed.`, lines: ['Arrange the parts again in your slicer, over more plates if needed.'] };
  return { ok: true, easy: true, printer: name, text: `Every part fits the ${name}.`, lines: [] };
}
