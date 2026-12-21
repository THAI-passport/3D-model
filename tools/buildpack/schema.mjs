// schema.mjs - a JSON Schema 2020-12 SUBSET validator for this package's own schemas (never a schema from a file, never a remote $ref).
// Supported: $ref to #/$defs, type, const, enum, properties, required, additionalProperties, propertyNames, items, prefixItems,
// minItems, maxItems, uniqueItems, minimum, maximum, exclusiveMinimum, minLength, maxLength, pattern, oneOf, anyOf, allOf,
// if / then / else, not. Annotation keywords are ignored. Any other keyword makes compile() throw, so a schema can never rely on
// something this validator silently skips.
const SUPPORTED = new Set(['$ref', 'type', 'const', 'enum', 'properties', 'required', 'additionalProperties', 'propertyNames', 'items',
  'prefixItems', 'minItems', 'maxItems', 'uniqueItems', 'minimum', 'maximum', 'exclusiveMinimum', 'minLength', 'maxLength', 'pattern',
  'oneOf', 'anyOf', 'allOf', 'if', 'then', 'else', 'not',
  '$schema', '$id', '$defs', '$comment', 'title', 'description', 'default', 'examples', 'format', 'deprecated']);

const typeOf = (v) => v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v;
const isType = (v, t) => t === 'number' ? typeof v === 'number' : t === 'object' ? v !== null && typeof v === 'object' && !Array.isArray(v) : typeOf(v) === t;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const LOOKS_EXPR = /[A-Za-z_+*/()-]/;

export function compile(schema) {
  const check = (s, at) => {
    if (typeof s === 'boolean') return;
    for (const k of Object.keys(s)) if (!SUPPORTED.has(k)) throw new Error(`schema keyword ${k} at ${at} is not supported by schema.mjs`);
    for (const k of ['properties', '$defs']) if (s[k]) for (const [n, v] of Object.entries(s[k])) check(v, `${at}/${k}/${n}`);
    for (const k of ['items', 'additionalProperties', 'propertyNames', 'if', 'then', 'else', 'not']) if (s[k] && typeof s[k] === 'object') check(s[k], `${at}/${k}`);
    for (const k of ['prefixItems', 'oneOf', 'anyOf', 'allOf']) if (s[k]) s[k].forEach((v, i) => check(v, `${at}/${k}/${i}`));
    if (s.pattern) new RegExp(s.pattern, 'u');
  };
  check(schema, '#');
  const rx = new Map();
  return (value) => {
    const errors = [];
    const err = (code, path, message) => { if (errors.length < 50) errors.push({ code, where: path || '/', message }); };
    const resolve = (ref) => {
      if (!ref.startsWith('#/$defs/')) throw new Error(`only local $defs refs are supported: ${ref}`);
      const d = schema.$defs?.[ref.slice(8)];
      if (!d) throw new Error(`missing $def ${ref}`);
      return d;
    };
    const ok = (s, v) => { const n = errors.length; run(s, v, ''); const good = errors.length === n; errors.length = n; return good; };
    function run(s, v, path) {
      if (s === true) return;
      if (s === false) return err('SCHEMA', path, 'not allowed here');
      if (s.$ref) run(resolve(s.$ref), v, path);
      if (s.type) {
        const ts = Array.isArray(s.type) ? s.type : [s.type];
        if (!ts.some((t) => isType(v, t))) {
          const wantsNum = ts.includes('number') || ts.includes('integer');
          if (wantsNum && typeof v === 'string' && LOOKS_EXPR.test(v)) return err('EXPR_STRING', path, `an expression string ("${v.slice(0, 40)}") where a number is required; resolve it to a number`);
          return err('SCHEMA', path, `expected ${ts.join(' or ')}, got ${typeOf(v)}`);
        }
      }
      if (has(s, 'const') && v !== s.const) err('SCHEMA', path, `must be ${JSON.stringify(s.const)}`);
      if (s.enum && !s.enum.includes(v)) err('SCHEMA', path, `must be one of ${s.enum.map((x) => JSON.stringify(x)).join(', ')}`);
      if (typeof v === 'number') {
        if (!Number.isFinite(v)) err('NUM_NONFINITE', path, 'not a finite number');
        if (has(s, 'minimum') && v < s.minimum) err('SCHEMA', path, `must be >= ${s.minimum}`);
        if (has(s, 'maximum') && v > s.maximum) err('SCHEMA', path, `must be <= ${s.maximum}`);
        if (has(s, 'exclusiveMinimum') && v <= s.exclusiveMinimum) err('SCHEMA', path, `must be > ${s.exclusiveMinimum}`);
      }
      if (typeof v === 'string') {
        if (has(s, 'minLength') && v.length < s.minLength) err('SCHEMA', path, `shorter than ${s.minLength}`);
        if (has(s, 'maxLength') && v.length > s.maxLength) err('SCHEMA', path, `longer than ${s.maxLength}`);
        if (s.pattern) {
          if (!rx.has(s.pattern)) rx.set(s.pattern, new RegExp(s.pattern, 'u'));
          if (!rx.get(s.pattern).test(v)) err('SCHEMA', path, `does not match ${s.pattern}`);
        }
      }
      if (Array.isArray(v)) {
        if (has(s, 'minItems') && v.length < s.minItems) err('SCHEMA', path, `needs at least ${s.minItems} items`);
        if (has(s, 'maxItems') && v.length > s.maxItems) err('SCHEMA', path, `at most ${s.maxItems} items`);
        const pre = s.prefixItems || [];
        pre.forEach((ps, i) => { if (i < v.length) run(ps, v[i], `${path}/${i}`); });
        if (s.items !== undefined) for (let i = pre.length; i < v.length; i++) run(s.items, v[i], `${path}/${i}`);
        if (s.uniqueItems) { const seen = new Set(v.map((x) => JSON.stringify(x))); if (seen.size !== v.length) err('SCHEMA', path, 'items must be unique'); }
      }
      if (isType(v, 'object')) {
        for (const r of s.required || []) if (!has(v, r)) err('SCHEMA', `${path}/${r}`, 'required');
        for (const k of Object.keys(v)) {
          if (s.propertyNames) run(s.propertyNames, k, `${path}/${k}`);
          if (s.properties && has(s.properties, k)) run(s.properties[k], v[k], `${path}/${k}`);
          else if (s.additionalProperties !== undefined && !k.startsWith('x-')) run(s.additionalProperties, v[k], `${path}/${k}`);
        }
      }
      if (s.allOf) for (const x of s.allOf) run(x, v, path);
      if (s.anyOf && !s.anyOf.some((x) => ok(x, v))) err('SCHEMA', path, 'matches none of the allowed forms');
      if (s.oneOf) { const n = s.oneOf.filter((x) => ok(x, v)).length; if (n !== 1) err('SCHEMA', path, n ? 'matches more than one form' : 'matches none of the allowed forms'); }
      if (s.not && ok(s.not, v)) err('SCHEMA', path, 'not allowed');
      if (s.if) { if (ok(s.if, v)) { if (s.then) run(s.then, v, path); } else if (s.else) run(s.else, v, path); }
    }
    run(schema, value, '');
    return errors;
  };
}
