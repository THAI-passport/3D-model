// Node tests for core/visibility.js (hide / fade a part, undoable) and its invariants against the real exported data.
//   node --test tools/viewer/test/visibility.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Visibility, copiesOf, look, groupOpState, hiddenActive } from '../js/core/visibility.js';
import { compile, evalState, endState } from '../js/anim.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const viewerDir = path.resolve(here, '..');
const root = path.resolve(here, '../../..');
const dataDir = process.env.VIEWER_DATA ? path.resolve(process.env.VIEWER_DATA) : (() => {
  const pr = path.join(root, 'projects');
  for (const d of fs.readdirSync(pr).sort()) if (fs.existsSync(path.join(pr, d, 'exports/viewer/index.json'))) return path.join(pr, d, 'exports/viewer');
  return null;
})();
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

// ---- state and history -------------------------------------------------------------------------------------------------------------
test('visibility: hide, fade, show, counts', () => {
  const v = new Visibility();
  assert.equal(v.get('a'), 'show');
  assert.ok(v.set(['a'], 'hide'));
  assert.ok(v.set(['b', 'c'], 'fade'));
  assert.deepEqual(v.counts(), { hidden: 1, faded: 2 });
  assert.ok(v.set(['a'], 'show'));
  assert.deepEqual(v.counts(), { hidden: 0, faded: 2 });
  assert.equal(v.set(['a'], 'show'), false, 'setting the state it already has is not a history step');
  assert.equal(v.set(['a'], 'nonsense'), false);
});

test('visibility: all copies is one undo step', () => {
  const insts = [{ id: 'p0', part: 'puck' }, { id: 'p1', part: 'puck' }, { id: 'w0', part: 'wedge' }];
  assert.deepEqual(copiesOf(insts, 'p0'), ['p0', 'p1']);
  assert.deepEqual(copiesOf(insts, 'nope'), []);
  const v = new Visibility();
  v.set(copiesOf(insts, 'p0'), 'hide');
  assert.equal(v.counts().hidden, 2);
  assert.ok(v.undo());
  assert.equal(v.size, 0);
});

test('visibility: scope switch resets when selecting a different part, sticks on same part', () => {
  const insts = [{ id: 'p0', part: 'puck' }, { id: 'p1', part: 'puck' }, { id: 'w0', part: 'wedge' }];
  const v = new Visibility();
  assert.equal(v.scopeAll, false);
  v.selectPart('puck');
  v.setScope(true);
  assert.deepEqual(v.targetIds(insts, 'p0'), ['p0', 'p1']);
  // selecting another copy of the SAME part keeps scopeAll = true
  v.selectPart('puck');
  assert.equal(v.scopeAll, true);
  assert.deepEqual(v.targetIds(insts, 'p1'), ['p0', 'p1']);
  // selecting a DIFFERENT part resets scopeAll to false
  v.selectPart('wedge');
  assert.equal(v.scopeAll, false);
  assert.deepEqual(v.targetIds(insts, 'w0'), ['w0']);
  // clearing selection resets scopePart so coming back starts fresh
  v.selectPart(null);
  v.selectPart('puck');
  assert.equal(v.scopeAll, false);
  assert.deepEqual(v.targetIds(insts, 'p0'), ['p0']);
});

test('visibility: undo and redo order, a new action clears redo', () => {
  const v = new Visibility();
  v.set(['a'], 'hide'); v.set(['b'], 'fade'); v.set(['a'], 'fade');
  assert.ok(v.undo()); assert.equal(v.get('a'), 'hide');
  assert.ok(v.undo()); assert.equal(v.get('b'), 'show');
  assert.ok(v.redo()); assert.equal(v.get('b'), 'fade');
  v.set(['c'], 'hide');
  assert.equal(v.canRedo, false);
  assert.equal(v.redo(), false);
  while (v.undo());
  assert.equal(v.size, 0);
  assert.equal(v.undo(), false);
});

test('visibility: reset is undoable ("show all")', () => {
  const v = new Visibility();
  v.set(['a', 'b'], 'hide'); v.set(['c'], 'fade');
  assert.ok(v.reset());
  assert.equal(v.size, 0);
  assert.equal(v.reset(), false, 'nothing to reset');
  assert.ok(v.undo());
  assert.deepEqual(v.counts(), { hidden: 2, faded: 1 });
});

test('visibility: the history is capped', () => {
  const v = new Visibility(5);
  for (let i = 0; i < 20; i++) v.set(['a'], i % 2 ? 'hide' : 'fade');
  let n = 0; while (v.undo()) n++;
  assert.equal(n, 5);
});

test('visibility: isolate hides the rest, a second isolate gives back what was there', () => {
  const ids = ['a', 'b', 'c', 'd'];
  const v = new Visibility();
  v.set(['d'], 'fade');
  assert.ok(v.isolate(ids, ['b']));
  assert.deepEqual(ids.map((i) => v.get(i)), ['hide', 'show', 'hide', 'hide']);
  assert.ok(v.isolate(ids, ['b']));
  assert.deepEqual(ids.map((i) => v.get(i)), ['show', 'show', 'show', 'fade']);
});

test('visibility: serialise and restore; unknown ids and junk are ignored, nothing throws', () => {
  const v = new Visibility();
  v.set(['b', 'a'], 'hide'); v.set(['c'], 'fade');
  const s = v.serialize();
  assert.equal(s, 'hide=a,b&fade=c');
  const w = new Visibility();
  w.restore(s, ['a', 'b', 'c']);
  assert.equal(w.serialize(), s);
  assert.equal(w.canUndo, false, 'restoring is not a history step');
  w.restore('hide=a,ghost,%00,<script>&fade=zz', ['a']);
  assert.equal(w.serialize(), 'hide=a');
  w.restore('', ['a']);
  assert.equal(w.size, 0);
  assert.equal(new Visibility().serialize(), '');
});

// ---- precedence --------------------------------------------------------------------------------------------------------------------
const base = { added: true };
test('precedence: every pair, highest wins', () => {
  const order = [
    ['absent', { added: false }],
    ['hide', { ...base, user: 'hide', xray: true, partGhost: true }],
    ['fade', { ...base, user: 'fade', xray: true, partGhost: true }],
    ['xray', { ...base, xray: true, partGhost: true }],
    ['ghost', { ...base, partGhost: true }],
    ['normal', { ...base }],
  ];
  for (const [tier, args] of order) assert.equal(look(args).tier, tier);
  assert.equal(look({ added: false, nextPreview: true }).tier, 'preview');
  assert.equal(look({ added: false, nextPreview: true, user: 'hide' }).draw, false, 'a hidden part is not previewed either');
  assert.equal(look({ added: false, nextPreview: true, user: 'fade' }).tier, 'fade');
  assert.equal(look({ added: false }).draw, false);
});

test('precedence: a fade is never more opaque than the things below it, hide always wins, the focused part is not x-rayed', () => {
  const fade = look({ ...base, user: 'fade', partGhost: true, xray: true });
  assert.ok(fade.opacity <= look({ ...base, xray: true }).opacity && fade.opacity <= look({ ...base, partGhost: true }).opacity);
  for (const o of [{ xray: true }, { partGhost: true }, { nextPreview: true }]) assert.equal(look({ ...base, user: 'hide', ...o }).draw, false);
  assert.equal(look({ ...base, xray: true, focus: true }).tier, 'normal');
  assert.equal(look({ ...base, user: 'fade' }).pickable, false, 'faded parts are click-through');
  assert.equal(look({ ...base }).pickable, true);
  assert.equal(look({ ...base, user: 'hide' }).pickable, false);
});

test('precedence: section-cut is not a visibility tier (the module has no knowledge of it)', () => {
  assert.equal(look.length, 1);
  assert.doesNotMatch(fs.readFileSync(path.join(viewerDir, 'js/core/visibility.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''), /section|clip/i);
});

// ---- drill / callout follow the group ----------------------------------------------------------------------------------------------
test('ops: follow the group, with the half-hidden cases', () => {
  const insts = ['a', 'b', 'c', 'd'].map((id) => ({ id, group: 'g' })).concat([{ id: 'z', group: 'other' }]);
  const st = (m) => (id) => m[id] || 'show';
  assert.equal(groupOpState('g', insts, st({})), 'show');
  assert.equal(groupOpState('g', insts, st({ a: 'hide', b: 'hide', c: 'hide', d: 'hide' })), 'hide');
  assert.equal(groupOpState('g', insts, st({ a: 'hide', b: 'hide' })), 'show', 'half hidden stays shown');
  assert.equal(groupOpState('g', insts, st({ a: 'fade', b: 'fade', c: 'fade', d: 'fade' })), 'fade');
  assert.equal(groupOpState('g', insts, st({ a: 'hide', b: 'fade', c: 'fade', d: 'fade' })), 'fade', 'one hidden + three faded is faded, not opaque');
  assert.equal(groupOpState('g', insts, st({ a: 'fade', b: 'show', c: 'fade', d: 'fade' })), 'show');
  assert.equal(groupOpState(undefined, insts, st({ a: 'hide' })), 'show', 'an op with no group is always shown');
  assert.equal(groupOpState('', insts, st({})), 'show');
  assert.equal(groupOpState('missing', insts, st({})), 'show');
});

test('active-step notice lists the hidden targets of the step', () => {
  const v = new Visibility();
  v.set(['a'], 'hide'); v.set(['b'], 'fade');
  assert.deepEqual(hiddenActive(new Set(['a', 'b', 'c']), (i) => v.get(i)), ['a']);
});

// ---- Ctrl/Cmd+Z guard is wired in main.js (static check; the browser path is covered in the verification notes) ----------------------
test('main.js: undo and redo run before the modifier early-return and skip text fields', () => {
  const src = fs.readFileSync(path.join(viewerDir, 'js/main.js'), 'utf8');
  const fn = src.slice(src.indexOf('function onKey'));
  const undoAt = fn.search(/visUndo|vis\.undo|undoVis/);
  const earlyAt = fn.search(/\n\s*if \((?:e\.target\.matches\([^\n]*|isTyping\(e\.target\)[^\n]*)e\.metaKey/);
  assert.ok(undoAt > 0 && earlyAt > 0 && undoAt < earlyAt, 'the undo branch must come before the early return');
  assert.match(fn.slice(0, earlyAt), /!isTyping\(e\.target\)/, 'the undo branch must be guarded against text fields');
  assert.match(fn.slice(0, earlyAt), /\$\('#help'\)\.open/, 'and against the help dialog being open');
});

// ---- invariants against the real data: hide/fade never touch the timeline -------------------------------------------------------------
const have = dataDir && fs.existsSync(path.join(dataDir, 'index.json'));
if (have) {
  const idx = readJson(path.join(dataDir, 'index.json'));
  for (const [mk, mode] of Object.entries(idx.modes)) {
    if (!mode.manifest) continue;
    const man = readJson(path.join(dataDir, mode.manifest));
    const ids = man.instances.map((i) => i.id);
    const poses = (tl, T) => { const st = evalState(tl, T, { explode: 0, vars: {}, optional: {}, options: {} }); return JSON.stringify([ids.map((i) => st.inst[i]), st.group]); };

    test(`[${mk}] invariance: poses and the timeline are identical whatever the user hid or faded`, () => {
      const tl = compile(man);
      const v = new Visibility();
      const sample = [0, 0.3, 0.5, 0.97].map((f) => f * tl.total);
      const before = sample.map((T) => poses(tl, T));
      const stepsBefore = JSON.stringify(tl.steps.map((s) => [s.id, s.t0, s.t1, [...s.targets]]));
      v.set(ids.filter((_, i) => i % 3 === 0), 'hide');
      v.set(ids.filter((_, i) => i % 3 === 1), 'fade');
      assert.deepEqual(sample.map((T) => poses(tl, T)), before);
      assert.equal(JSON.stringify(tl.steps.map((s) => [s.id, s.t0, s.t1, [...s.targets]])), stepsBefore);
      v.undo(); v.undo();
      assert.deepEqual(sample.map((T) => poses(tl, T)), before);
    });

    test(`[${mk}] a part hidden before its step arrives stays hidden when the step runs, and the notice fires`, () => {
      const tl = compile(man);
      const k = Math.min(tl.steps.length - 1, 3);
      const step = tl.steps[k];
      const target = [...step.targets][0];
      assert.ok(target, 'the step adds an instance');
      const v = new Visibility();
      v.set([target], 'hide');
      for (const T of [0, step.t0 - 1e-3, step.t0 + 1e-3, step.t1 - 1e-3, tl.total]) {
        if (T < 0) continue;
        evalState(tl, T, { explode: 0, vars: {}, optional: {}, options: {} });
        assert.equal(v.get(target), 'hide');
      }
      assert.deepEqual(hiddenActive(step.targets, (i) => v.get(i)), [target]);
    });

    if (man.disassembly) {
      test(`[${mk}] assembly and disassembly end in the same visibility state (the undo reversal does not reset it)`, () => {
        const asm = compile(man);
        const dis = compile(man, { steps: man.disassembly.steps, initial: endState(asm) });
        const v = new Visibility();
        const id = ids[Math.floor(ids.length / 2)];
        v.set([id], 'hide');
        const s0 = v.serialize();
        evalState(asm, asm.total, { explode: 0, vars: {}, optional: {}, options: {} });
        evalState(dis, 0, { explode: 0, vars: {}, optional: {}, options: {} });
        assert.equal(v.serialize(), s0);
        assert.equal(v.get(id), 'hide');
      });
    }

    test(`[${mk}] the auto-camera and the explode centre read only the timeline, never the visibility state`, () => {
      for (const f of ['js/anim.js']) assert.doesNotMatch(fs.readFileSync(path.join(viewerDir, f), 'utf8'), /visibility/i);
      const view = fs.readFileSync(path.join(viewerDir, 'js/views/assembly.js'), 'utf8');
      const cam = view.slice(view.indexOf('stepCamera(step)'), view.indexOf('get stepIndex'));
      assert.doesNotMatch(cam, /\bvis\b|userVis|visibility/);
      const rc = view.slice(view.indexOf('recompile()'), view.indexOf('setSequence'));
      assert.doesNotMatch(rc, /\bvis\b|userVis|visibility/, 'explode offsets are computed from the assembly timeline');
    });
  }
}
