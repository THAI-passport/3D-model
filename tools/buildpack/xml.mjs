// xml.mjs - a small, strict, state-machine XML tokenizer for 3MF (brief S.4). Pure; no regex backtracking, no DOM, no network.
// Accepts: one root element, attributes, text, comments (capped), the XML declaration, the five predefined entities and numeric
// character references to valid XML 1.0 characters. Refuses: DOCTYPE / ENTITY, CDATA, processing instructions other than the
// declaration, duplicate attributes, unclosed or mismatched tags. Calls onOpen(name, attrs: Map) / onClose(name) / onText(text).
import { LIMITS } from './limits.mjs';
import { fail } from './errors.mjs';

const isWs = (c) => c === 0x20 || c === 0x09 || c === 0x0a || c === 0x0d;
const isNameChar = (c) => (c >= 0x61 && c <= 0x7a) || (c >= 0x41 && c <= 0x5a) || (c >= 0x30 && c <= 0x39) || c === 0x5f || c === 0x3a || c === 0x2d || c === 0x2e || c > 0x7f;
const isNameStart = (c) => (c >= 0x61 && c <= 0x7a) || (c >= 0x41 && c <= 0x5a) || c === 0x5f || c === 0x3a || c > 0x7f;
const validChar = (cp) => cp === 0x9 || cp === 0xa || cp === 0xd || (cp >= 0x20 && cp <= 0xd7ff) || (cp >= 0xe000 && cp <= 0xfffd) || (cp >= 0x10000 && cp <= 0x10ffff);
const PREDEF = new Map([['lt', '<'], ['gt', '>'], ['amp', '&'], ['quot', '"'], ['apos', "'"]]);

function decodeEntities(s, where) {
  if (s.indexOf('&') < 0) return s;
  let out = '', i = 0;
  for (;;) {
    const a = s.indexOf('&', i);
    if (a < 0) { out += s.slice(i); return out; }
    out += s.slice(i, a);
    const b = s.indexOf(';', a + 1);
    if (b < 0 || b - a > 12) fail('XML_MALFORMED', 'bare "&" (unterminated entity)', where);
    const ent = s.slice(a + 1, b);
    if (ent[0] === '#') {
      const hex = ent[1] === 'x';
      const digits = ent.slice(hex ? 2 : 1);
      if (!digits.length || !(hex ? /^[0-9A-Fa-f]+$/ : /^[0-9]+$/).test(digits)) fail('XML_CHARREF', `bad character reference &${ent};`, where);
      const cp = parseInt(digits, hex ? 16 : 10);
      if (!Number.isSafeInteger(cp) || !validChar(cp)) fail('XML_CHARREF', `character reference &${ent}; is not a valid XML character`, where);
      out += String.fromCodePoint(cp);
    } else {
      const v = PREDEF.get(ent);
      if (v === undefined) fail('XML_ENTITY', `unknown entity &${ent};`, where);
      out += v;
    }
    i = b + 1;
  }
}

export function parseXml(text, handlers = {}, limits = LIMITS, where = '') {
  const { onOpen = () => {}, onClose = () => {}, onText = null, onFast = null } = handlers;
  const n = text.length;
  let i = text.charCodeAt(0) === 0xfeff ? 1 : 0;
  if (text.startsWith('<?xml', i) && (isWs(text.charCodeAt(i + 5)) || text[i + 5] === '?')) {
    const e = text.indexOf('?>', i);
    if (e < 0) fail('XML_MALFORMED', 'unterminated XML declaration', where);
    i = e + 2;
  }
  const stack = [];
  let sawRoot = false;
  while (i < n) {
    const lt = text.indexOf('<', i);
    const textEnd = lt < 0 ? n : lt;
    if (textEnd > i) {
      const raw = text.slice(i, textEnd);
      if (raw.length > limits.xmlText) fail('XML_TEXT', 'text node over the limit', where);
      if (raw.indexOf('\u0000') >= 0) fail('XML_MALFORMED', 'NUL character', where);
      if (!stack.length) { for (let k = 0; k < raw.length; k++) if (!isWs(raw.charCodeAt(k))) fail('XML_MALFORMED', 'text outside the root element', where); }
      else { const t = decodeEntities(raw, where); if (onText) onText(t); }
    }
    if (lt < 0) break;
    i = lt;
    const c1 = text.charCodeAt(i + 1);
    if (c1 === 0x21) { // <!
      if (text.startsWith('<!--', i)) {
        const e = text.indexOf('-->', i + 4);
        if (e < 0) fail('XML_COMMENT', 'unclosed comment', where);
        if (e - i > limits.xmlComment) fail('XML_COMMENT', 'comment over the limit', where);
        i = e + 3; continue;
      }
      if (text.startsWith('<![CDATA[', i)) fail('XML_CDATA', 'CDATA sections are not allowed', where);
      fail('XML_DOCTYPE', 'DOCTYPE / ENTITY declarations are not allowed', where);
    }
    if (c1 === 0x3f) fail('XML_PI', 'processing instructions are not allowed', where);
    if (c1 === 0x2f) { // </name>
      let j = i + 2;
      while (j < n && isNameChar(text.charCodeAt(j))) j++;
      const name = text.slice(i + 2, j);
      while (j < n && isWs(text.charCodeAt(j))) j++;
      if (text.charCodeAt(j) !== 0x3e) fail('XML_MALFORMED', 'bad end tag', where);
      if (!stack.length || stack[stack.length - 1] !== name) fail('XML_MALFORMED', `end tag </${name}> does not match`, where);
      stack.pop(); onClose(name);
      i = j + 1; continue;
    }
    // a reader may take a run of simple elements itself (threemf.mjs: vertices and triangles); 0 = not that simple, parse it here
    if (onFast && stack.length) { const to = onFast(text, i); if (to > i) { i = to; continue; } }
    // start tag
    if (!isNameStart(c1)) fail('XML_MALFORMED', 'bad "<"', where);
    if (!stack.length && sawRoot) fail('XML_MALFORMED', 'more than one root element', where);
    let j = i + 1;
    while (j < n && isNameChar(text.charCodeAt(j))) j++;
    const name = text.slice(i + 1, j);
    const attrs = new Map();
    let selfClose = false;
    for (;;) {
      const ws0 = j;
      while (j < n && isWs(text.charCodeAt(j))) j++;
      const c = text.charCodeAt(j);
      if (j >= n) fail('XML_MALFORMED', 'unterminated start tag', where);
      if (c === 0x3e) { j++; break; }
      if (c === 0x2f) { if (text.charCodeAt(j + 1) !== 0x3e) fail('XML_MALFORMED', 'bad "/" in tag', where); selfClose = true; j += 2; break; }
      if (j === ws0 || !isNameStart(c)) fail('XML_MALFORMED', 'bad attribute', where);
      const a0 = j;
      while (j < n && isNameChar(text.charCodeAt(j))) j++;
      const an = text.slice(a0, j);
      while (j < n && isWs(text.charCodeAt(j))) j++;
      if (text.charCodeAt(j) !== 0x3d) fail('XML_MALFORMED', 'attribute without "="', where);
      j++;
      while (j < n && isWs(text.charCodeAt(j))) j++;
      const q = text.charCodeAt(j);
      if (q !== 0x22 && q !== 0x27) fail('XML_MALFORMED', 'unquoted attribute value', where);
      const e = text.indexOf(q === 0x22 ? '"' : "'", j + 1);
      if (e < 0) fail('XML_MALFORMED', 'unterminated attribute value', where);
      const raw = text.slice(j + 1, e);
      if (raw.length > limits.xmlText) fail('XML_TEXT', 'attribute value over the limit', where);
      if (raw.indexOf('<') >= 0) fail('XML_MALFORMED', '"<" in an attribute value', where);
      if (attrs.has(an)) fail('XML_DUP_ATTR', `duplicate attribute ${an}`, where);
      if (attrs.size >= limits.xmlAttributes) fail('XML_ATTRS', 'too many attributes on one element', where);
      attrs.set(an, decodeEntities(raw, where));
      j = e + 1;
    }
    if (stack.length >= limits.xmlDepth) fail('XML_DEPTH', 'elements nested too deep', where);
    sawRoot = true;
    onOpen(name, attrs);
    if (selfClose) onClose(name); else stack.push(name);
    i = j;
  }
  if (stack.length) fail('XML_MALFORMED', `unclosed element <${stack[stack.length - 1]}>`, where);
  if (!sawRoot) fail('XML_MALFORMED', 'no root element', where);
}
