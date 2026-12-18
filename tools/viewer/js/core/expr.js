// expr.js - a tiny, safe arithmetic language for viewer.json (no eval). Pure: runs under node (tools/viewer/test).
//
//   numbers, names (params from VIEWERPARAM lines, pose variables, repeat variables), + - * / % , unary -, parentheses,
//   functions with angles in DEGREES like OpenSCAD: sin cos tan asin acos atan atan2(y, x), and sqrt abs min max round floor ceil,
//   constant pi.        "90 + tilt"   "ring_screw_r * cos(ring_screw_phase + 90 * k)"   "-z_pivot_ring"
//
// A value in viewer.json that may be an expression is either a number or such a string. tools/build_viewer.py has the same
// grammar (expr_names / expr_eval) to check names and to print numbers into ASSEMBLY.md.

const D = Math.PI / 180;
const FN = {
  sin: (a) => Math.sin(a * D), cos: (a) => Math.cos(a * D), tan: (a) => Math.tan(a * D),
  asin: (x) => Math.asin(x) / D, acos: (x) => Math.acos(x) / D, atan: (x) => Math.atan(x) / D, atan2: (y, x) => Math.atan2(y, x) / D,
  sqrt: Math.sqrt, abs: Math.abs, min: Math.min, max: Math.max, round: Math.round, floor: Math.floor, ceil: Math.ceil,
};
const CONST = { pi: Math.PI };

function tokenize(src) {
  const out = [];
  const re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))/y;
  let m;
  re.lastIndex = 0;
  while (re.lastIndex < src.length && (m = re.exec(src))) {
    if (m[1] !== undefined) out.push({ k: 'num', v: parseFloat(m[1]) });
    else if (m[2] !== undefined) out.push({ k: 'name', v: m[2] });
    else if (m[3] !== undefined) {
      if (!'+-*/%(),'.includes(m[3])) throw new Error(`expression "${src}": unexpected "${m[3]}"`);
      out.push({ k: 'op', v: m[3] });
    }
  }
  return out;
}

/** parse once -> { names: Set of free names, fn(scope) -> number } */
export function compileExpr(src) {
  const toks = tokenize(String(src));
  let i = 0;
  const names = new Set();
  const peek = () => toks[i], next = () => toks[i++];
  const want = (v) => { const t = next(); if (!t || t.v !== v) throw new Error(`expression "${src}": expected "${v}"`); };
  function primary() {
    const t = next();
    if (!t) throw new Error(`expression "${src}": unexpected end`);
    if (t.k === 'num') return () => t.v;
    if (t.k === 'op' && t.v === '(') { const e = add(); want(')'); return e; }
    if (t.k === 'op' && t.v === '-') { const e = unary(); return (s) => -e(s); }
    if (t.k === 'op' && t.v === '+') return unary();
    if (t.k === 'name') {
      if (peek() && peek().v === '(') {
        const f = Object.hasOwn(FN, t.v) ? FN[t.v] : null;   // hasOwn: "constructor" must not reach Object.prototype
        if (!f) throw new Error(`expression "${src}": unknown function ${t.v}`);
        next();
        const args = [];
        if (peek() && peek().v !== ')') { args.push(add()); while (peek() && peek().v === ',') { next(); args.push(add()); } }
        want(')');
        return (s) => f(...args.map((a) => a(s)));
      }
      if (Object.hasOwn(CONST, t.v)) return () => CONST[t.v];
      names.add(t.v);
      return (s) => {
        const v = Object.hasOwn(s, t.v) ? s[t.v] : undefined;
        if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`expression "${src}": unknown name ${t.v}`);
        return v;
      };
    }
    throw new Error(`expression "${src}": unexpected "${t.v}"`);
  }
  function unary() { return primary(); }
  function mul() {
    let a = unary();
    while (peek() && '*/%'.includes(peek().v) && peek().k === 'op') {
      const op = next().v, b = unary(), l = a;
      a = op === '*' ? (s) => l(s) * b(s) : op === '/' ? (s) => l(s) / b(s) : (s) => l(s) % b(s);
    }
    return a;
  }
  function add() {
    let a = mul();
    while (peek() && (peek().v === '+' || peek().v === '-') && peek().k === 'op') {
      const op = next().v, b = mul(), l = a;
      a = op === '+' ? (s) => l(s) + b(s) : (s) => l(s) - b(s);
    }
    return a;
  }
  const fn = add();
  if (i < toks.length) throw new Error(`expression "${src}": unexpected "${toks[i].v}"`);
  return { names, fn };
}

const cache = new Map();
/** number | expression string -> number, in scope (an object of names -> numbers) */
export function num(v, scope = {}) {
  if (typeof v === 'number') return v;
  if (typeof v !== 'string') throw new Error(`expected a number or an expression, got ${JSON.stringify(v)}`);
  let c = cache.get(v);
  if (!c) { c = compileExpr(v); cache.set(v, c); }
  return c.fn(scope);
}
export const vec = (a, scope) => a.map((x) => num(x, scope));

/** "Ø{ring_screw_pilot_d} mm to {jig_drill_depth:0} mm" -> text with each {expr[:decimals]} filled in */
export function fillText(tpl, scope = {}) {
  return String(tpl).replace(/\{([^{}:]+)(?::(\d))?\}/g, (_, e, d) => {
    const v = num(e.trim(), scope);
    const dec = d !== undefined ? +d : Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 1;
    return v.toFixed(dec);
  });
}
