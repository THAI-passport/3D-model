// names.mjs - the rules for an entry name inside an archive (spec "Entry names"). Pure. Nothing is normalised silently:
// a name that breaks a rule is refused, and duplicates are found on the NFC + case-folded form only to refuse them.
import { LIMITS } from './limits.mjs';
import { fail } from './errors.mjs';

const BIDI = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/;
const CTRL = /[\u0000-\u001f\u007f-\u009f]/;

/** throws NAME_* for a bad name; returns {dir: bool} */
export function checkName(name, limits = LIMITS) {
  if (typeof name !== 'string' || name.length === 0) fail('NAME_INVALID', 'empty entry name');
  if (name.normalize('NFC').length > limits.pathLength) fail('NAME_INVALID', `entry name longer than ${limits.pathLength}`, name.slice(0, 64));
  if (CTRL.test(name)) fail('NAME_INVALID', 'control character in entry name', JSON.stringify(name.slice(0, 64)));
  if (BIDI.test(name)) fail('NAME_INVALID', 'bidirectional-override character in entry name', JSON.stringify(name.slice(0, 64)));
  if (name.includes('\\')) fail('NAME_INVALID', 'backslash in entry name', name);
  if (name.startsWith('/')) fail('NAME_INVALID', 'absolute entry name', name);
  if (/^[A-Za-z]:/.test(name)) fail('NAME_INVALID', 'drive letter in entry name', name);
  const dir = name.endsWith('/');
  const segs = (dir ? name.slice(0, -1) : name).split('/');
  for (const s of segs) {
    if (s === '..') fail('NAME_TRAVERSAL', '".." in entry name', name);
    if (s === '' || s === '.') fail('NAME_INVALID', 'empty or "." segment in entry name', name);
  }
  return { dir };
}

/** the key two names collide on (macOS and Windows treat these as the same file) */
export const foldName = (name) => name.normalize('NFC').toUpperCase().toLowerCase();

/** lower-case extension of a name, '' if none */
export function extOf(name) {
  const base = name.slice(name.lastIndexOf('/') + 1);
  const i = base.lastIndexOf('.');
  return i > 0 ? base.slice(i + 1).toLowerCase() : '';
}

/** a string from a file, made safe to show as text: control and bidirectional characters removed, length capped (brief S.6) */
export function cleanText(s, max = LIMITS.string) {
  if (typeof s !== 'string') return '';
  return s.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').slice(0, max);
}
