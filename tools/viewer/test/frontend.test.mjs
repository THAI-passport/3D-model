// Front-end rules for tools/viewer (AGENTS.md section 7, DESIGN.md). Static checks over the sources, no browser:
//   node --test tools/viewer/test/frontend.test.mjs
// The visual pass (contrast, control sizes, the rendered page) is Hallmark's sloplint, see AGENTS.md section 7.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const viewer = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(viewer, p), 'utf8');
const SKIP = new Set(['vendor', 'dist', 'fonts', 'test', 'node_modules', '.hallmark']);

/** our own sources: html, css and js outside vendor/ and dist/ (js/three.js is a re-export shim) */
function sources() {
  const out = [];
  (function walk(rel) {
    for (const e of fs.readdirSync(path.join(viewer, rel), { withFileTypes: true })) {
      const r = path.join(rel, e.name);
      if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(r); }
      else if (/\.(html|css|js|mjs)$/.test(e.name)) out.push(r);
    }
  })('');
  return out;
}
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

const css = read('css/viewer.css');
const cssCode = stripComments(css);
/** the :root token blocks, blanked out (newlines kept so line numbers still match) */
const cssOutsideRoot = cssCode.replace(/:root\s*\{[^}]*\}/g, (m) => m.replace(/[^\n]/g, ' '));

test('no emoji anywhere in the viewer sources (icons are the inline SVG set in core/dom.js)', () => {
  const bad = [];
  for (const f of sources()) {
    const t = read(f);
    for (const m of t.matchAll(/\p{Extended_Pictographic}/gu)) bad.push(`${f}:${lineOf(t, m.index)} U+${m[0].codePointAt(0).toString(16).toUpperCase()}`);
  }
  assert.deepEqual(bad, [], 'emoji found');
});

test('no browser pop-ups: alert(), confirm() and prompt() are banned (use an in-page dialog)', () => {
  const bad = [];
  for (const f of sources().filter((x) => /\.(m?js|html)$/.test(x))) {
    const t = read(f).replace(/\/\/.*$/gm, '');
    for (const m of t.matchAll(/(?<![\w.$])(?:window\.)?(alert|confirm|prompt)\s*\(/g)) bad.push(`${f}:${lineOf(t, m.index)} ${m[1]}()`);
  }
  assert.deepEqual(bad, []);
});

test('every colour in the stylesheet goes through a :root token', () => {
  const bad = [];
  for (const [name, code] of [['css/viewer.css', cssOutsideRoot], ['css/home.css', stripComments(read('css/home.css'))]]) {
    for (const m of code.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/g)) bad.push(`${name}:${lineOf(code, m.index)} ${m[0]}`);
    for (const m of code.matchAll(/:\s*(white|black|red|blue|green|gray|grey|orange|yellow|purple)\b/g)) bad.push(`${name}:${lineOf(code, m.index)} ${m[1]}`);
  }
  assert.deepEqual(bad, []);
});

test('no literal colours in the JS: the 3D scene reads --3d-* tokens through core/theme.js', () => {
  const bad = [];
  for (const f of sources().filter((x) => /\.m?js$/.test(x) && x !== path.join('js', 'core', 'theme.js'))) {
    const t = read(f).replace(/\/\/.*$/gm, '');
    for (const m of t.matchAll(/['"`]#[0-9a-fA-F]{3,8}['"`]|\brgba?\(/g)) bad.push(`${f}:${lineOf(t, m.index)} ${m[0]}`);
    // a 0xRRGGBB number is allowed only as the fallback of col('name', 0x...) or css('name', 0x...)
    for (const m of t.matchAll(/0x[0-9a-fA-F]{6}\b/g)) {
      const before = t.slice(Math.max(0, m.index - 40), m.index);
      if (!/\b(?:col|css)\(\s*'[a-z0-9-]+'\s*,\s*$/.test(before)) bad.push(`${f}:${lineOf(t, m.index)} ${m[0]}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('every --3d-* token the JS asks for exists in :root', () => {
  const root = (cssCode.match(/:root\s*\{[^}]*\}/) || [''])[0];
  const missing = [];
  for (const f of sources().filter((x) => /\.m?js$/.test(x))) {
    for (const m of read(f).matchAll(/\b(?:col|css)\(\s*'([a-z0-9-]+)'/g)) if (!root.includes(`--3d-${m[1]}:`)) missing.push(`${f}: --3d-${m[1]}`);
  }
  assert.deepEqual(missing, []);
});

test('motion: no transition: all, never animate width/height/top/left, and a reduced-motion fallback', () => {
  const bad = [];
  for (const m of cssCode.matchAll(/transition(?:-property)?\s*:\s*([^;}]+)/g)) {
    if (/\ball\b/.test(m[1])) bad.push(`line ${lineOf(cssCode, m.index)}: transition: all`);
    for (const prop of m[1].split(',').map((x) => x.trim().split(/\s+/)[0])) if (/^(width|height|top|left|right|bottom|margin|padding)$/.test(prop)) bad.push(`line ${lineOf(cssCode, m.index)}: transition on ${prop}`);
  }
  for (const k of cssCode.matchAll(/@keyframes\s+([\w-]+)\s*\{([\s\S]*?\})\s*\}/g)) if (/\b(width|height|top|left)\s*:/.test(k[2])) bad.push(`@keyframes ${k[1]} animates layout`);
  assert.deepEqual(bad, []);
  assert.match(cssCode, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'no prefers-reduced-motion block');
});

test('focus and touch: a visible :focus-visible ring and 44px touch targets', () => {
  assert.match(cssCode, /:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--color-focus\)/, 'the global :focus-visible ring is missing');
  // the 3D canvas takes keyboard focus for orbiting and draws its own state; nothing else may switch the ring off
  assert.doesNotMatch(cssCode.replace(/#stage canvas\s*\{[^}]*\}/, ''), /outline:\s*(none|0)\b/, 'an outline is switched off outside the canvas');
  assert.match(cssCode, /--hit:\s*44px/, 'the 44px hit-target token is missing');
  assert.match(cssCode, /@media\s*\(hover:\s*none\)[\s\S]*min-height:\s*var\(--hit\)/, 'touch screens do not get 44px targets');
});

test('copy: sentence case labels (no uppercase transforms), no gradients used as decoration on text or buttons', () => {
  assert.doesNotMatch(cssCode, /text-transform:\s*uppercase/, 'tracked or uppercase labels are banned (DESIGN.md section 6)');
  assert.doesNotMatch(cssOutsideRoot, /(conic|radial)-gradient\(/, 'decorative gradients are banned; the drafting grid is the only linear-gradient use');
  assert.doesNotMatch(cssOutsideRoot, /backdrop-filter|box-shadow:\s*0\s+\d/, 'blur panels and drop shadows are banned (lines, not layers)');
});

test('fonts: every @font-face file is in fonts/ with its licence', () => {
  const urls = [...css.matchAll(/url\("\.\.\/fonts\/([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(urls.length >= 1, 'no @font-face');
  for (const u of urls) assert.ok(fs.existsSync(path.join(viewer, 'fonts', u)), `fonts/${u} missing`);
  assert.match(read('fonts/LICENSE.txt'), /SIL Open Font License/);
});

test('the stylesheet carries the Hallmark stamp and DESIGN.md exists', () => {
  assert.match(css.split('\n')[0], /^\/\* Hallmark · shape: app screen/);
  assert.ok(fs.existsSync(path.join(viewer, 'DESIGN.md')));
});

test('index.html: one dialog element for pop-ups, a meta description, no inline colours', () => {
  const html = read('index.html');
  assert.match(html, /<meta name="description" content="[^"]{20,}">/);
  assert.match(html, /<dialog id="help"/);
  assert.doesNotMatch(html, /style="[^"]*(#[0-9a-f]{3,6}|rgb|color)/i);
});

// ---- tooltips and tool names (brief B) ---------------------------------------------------------------------------------------------
test('rail and dock buttons carry a name through tip(): no native title, and the tooltip is styled with tokens only', () => {
  const shell = read('js/ui/shell.js'), asm = read('js/ui/assembly.js');
  assert.match(shell, /\.\.\.tip\(/, 'shell.js builds tool buttons with tip()');
  assert.doesNotMatch(shell + asm, /h\('button',\s*\{[^}]*\btitle:/, 'a native title attribute would show a second, unstyled tooltip');
  const html = read('index.html');
  assert.doesNotMatch(html, /<button[^>]*\btitle=/, 'header buttons use data-tip, not title');
  const tt = cssCode.split('\n').filter((l) => /^#tt\b/.test(l)).join('\n');
  assert.ok(tt.length > 0, '#tt rule missing');
  assert.doesNotMatch(tt, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i, 'the tooltip colours must be tokens');
  assert.match(tt, /z-index:\s*var\(--z-tooltip\)/);
});

test('tip() gives a button one name for aria-label and the tooltip', async () => {
  const { tip } = await import('../js/ui/tooltip.js');
  const a = tip('Hide and fade', 'H');
  assert.equal(a['aria-label'], 'Hide and fade');
  assert.equal(a['data-tip'], 'Hide and fade');
  assert.equal(a['data-key'], 'H');
});

test('every rail item in ui/assembly.js has a label and the rail has named groups', () => {
  const src = read('js/ui/assembly.js');
  const items = [...src.matchAll(/\{\s*id:\s*'[^']+'[^\n]*?label:\s*([^,}]+)/g)].map((m) => m[1].trim());
  assert.ok(items.length >= 10, 'rail items not found');
  for (const l of items) assert.ok(/^'[^']{2,24}'$/.test(l) || /label \+/.test(l), `rail label too long or dynamic: ${l}`);
  assert.deepEqual([...src.matchAll(/\{\s*group:\s*'([^']+)'/g)].map((m) => m[1]), ['View', 'Show', 'Section', 'Capture']);
});

test('no HTML or code from strings: innerHTML, outerHTML, insertAdjacentHTML, document.write, eval and new Function are banned', () => {
  const bad = [];
  const bp = path.resolve(viewer, '..', 'buildpack');
  const files = sources().filter((x) => /\.m?js$/.test(x)).map((f) => [f, read(f)]);
  for (const e of fs.readdirSync(bp)) if (/\.mjs$/.test(e)) files.push([`buildpack/${e}`, fs.readFileSync(path.join(bp, e), 'utf8')]);
  for (const [f, raw] of files) {
    const t = raw.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/\/\/.*$/gm, '');
    for (const m of t.matchAll(/\.(innerHTML|outerHTML|insertAdjacentHTML)\b|\bdocument\.write(?:ln)?\s*\(|(?<![\w.$])eval\s*\(|\bnew\s+Function\s*\(|\bsetTimeout\s*\(\s*['"`]/g)) bad.push(`${f}:${lineOf(t, m.index)} ${m[0]}`);
  }
  assert.deepEqual(bad, []);
});

test('index.html and home.html are strict pages: CSP meta, no inline script, no unsafe-* or blob: for scripts, no import map', () => {
  for (const page of ['index.html', 'home.html']) {
    const html = read(page);
    const csp = (html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i) || [])[1];
    assert.ok(csp, `${page}: CSP meta missing`);
    const dir = Object.fromEntries(csp.split(';').map((s) => s.trim().split(/\s+/)).filter((a) => a[0]).map((a) => [a[0], a.slice(1)]));
    assert.deepEqual(dir['default-src'], ["'none'"], page);
    assert.deepEqual(dir['script-src'], ["'self'"], page);
    for (const k of ['object-src', 'base-uri', 'form-action']) assert.deepEqual(dir[k], ["'none'"], `${page} ${k}`);
    assert.ok(!/unsafe-|blob:|data:/.test((dir['script-src'] || []).join(' ') + (dir['worker-src'] || []).join(' ')), page);
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      assert.match(m[1], /\bsrc="\.\/dist\//, `${page}: every script is a file from dist/`);
      assert.equal(m[2].trim(), '', `${page}: no inline script`);
    }
    assert.ok(!/importmap/.test(html), `${page}: the import map lives in dev.html only`);
    assert.ok(!/\son[a-z]+\s*=/i.test(html), `${page}: no inline event handlers`);
    assert.ok(!/\sstyle\s*=/i.test(html), `${page}: no inline style attributes`);
  }
});

test('every tool says what it does (ui/toolhelp.js), in one short sentence', async () => {
  const { TOOL_HELP } = await import('../js/ui/toolhelp.js');
  const src = ['assembly', 'plates', 'shell'].map((f) => fs.readFileSync(new URL(`../js/ui/${f}.js`, import.meta.url), 'utf8')).join('\n');
  const ids = [...src.matchAll(/\{ id: '([a-z]+)', icon: '/g)].map((m) => m[1]);
  assert.ok(ids.length >= 15);
  for (const id of ids) assert.ok(TOOL_HELP[id]?.length > 15 && TOOL_HELP[id].length < 95 && TOOL_HELP[id].endsWith('.'), id);
});
