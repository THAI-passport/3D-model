// json.mjs - parse untrusted JSON: byte cap, strict UTF-8, then a walk that caps depth and key count, refuses the keys
// __proto__ / constructor / prototype anywhere, and rebuilds every object with a null prototype (brief S.3, S.6).
import { LIMITS } from './limits.mjs';
import { fail } from './errors.mjs';

const BAD = new Set(['__proto__', 'constructor', 'prototype']);
const utf8 = new TextDecoder('utf-8', { fatal: true });

export function parseJson(bytes, where = '', limits = LIMITS) {
  if (bytes.length > limits.jsonBytes) fail('JSON_TOO_BIG', `JSON file is ${bytes.length} bytes, over the ${limits.jsonBytes} limit`, where);
  let text;
  try { text = utf8.decode(bytes); } catch { fail('JSON_PARSE', 'not valid UTF-8', where); }
  let raw;
  try { raw = JSON.parse(text); } catch (e) {
    if (e instanceof RangeError) fail('JSON_DEPTH', 'JSON nested too deep', where);
    fail('JSON_PARSE', `not valid JSON (${String(e.message).slice(0, 80)})`, where);
  }
  let keys = 0;
  const walk = (v, depth, path) => {
    if (depth > limits.jsonDepth) fail('JSON_DEPTH', `JSON nested deeper than ${limits.jsonDepth}`, where);
    if (Array.isArray(v)) return v.map((x, i) => walk(x, depth + 1, path));
    if (v && typeof v === 'object') {
      const o = Object.create(null);
      for (const k of Object.keys(v)) {
        if (BAD.has(k)) fail('JSON_PROTO', `forbidden key "${k}"`, `${where}${path}/${k}`);
        if (++keys > limits.jsonKeys) fail('JSON_KEYS', `more than ${limits.jsonKeys} keys`, where);
        o[k] = walk(v[k], depth + 1, `${path}/${k}`);
      }
      return o;
    }
    return v;
  };
  return walk(raw, 0, '');
}
