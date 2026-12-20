// ui/checks.js - the Checks page: what was proved numerically in CAD, as summary cards, the gate table and the open findings.
import { $, h, fmt, icon } from '../core/dom.js';

export function renderChecks(man, plates, index) {
  const el = $('#checksView');
  if (!man) {
    el.replaceChildren(h('div', { class: 'wrap' }, h('h1', {}, 'Checks'), h('p', { class: 'muted' }, 'This project has no assembly spec yet, so only the plate checks below exist.'), plateChecks(plates, index)));
    return;
  }
  const pass = man.checks.filter((c) => c.pass && !c.known).length, known = man.checks.filter((c) => c.known).length, fail = man.checks.filter((c) => !c.pass).length;
  const findings = man.steps.filter((s) => s.warn || s.notVerified);
  const tri = man.instances.reduce((n, i) => n + i.tris, 0);
  const row = (c) => {
    const k = c.known && c.pass;
    return h('tr', {}, h('td', {}, h('span', { class: 'badge ' + (c.pass ? (k ? 'known' : 'pass') : 'fail') }, k ? 'Known' : c.pass ? 'Pass' : 'Fail')),
      h('td', {}, c.text, k ? h('div', { class: 'muted small' }, c.known) : null), h('td', { class: 'muted small mono' }, c.detail));
  };
  el.replaceChildren(h('div', { class: 'wrap' },
    h('h1', {}, 'What was checked'),
    h('p', { class: 'lead' }, `${man.label}. Every check is a number computed on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or load-tested.`),
    h('div', { class: 'sum' },
      h('div', { class: 'ok' }, icon('check'), h('b', {}, pass), h('span', {}, 'checks pass')),
      h('div', { class: known ? 'kn' : '' }, icon('warn'), h('b', {}, known), h('span', {}, 'known, accepted')),
      h('div', { class: fail ? 'bad' : '' }, icon('close'), h('b', {}, fail), h('span', {}, 'fail')),
      h('div', {}, icon('box'), h('b', {}, man.instances.length), h('span', {}, `parts, ${(tri / 1000).toFixed(0)}k triangles`))),
    h('h2', {}, 'Build gates'),
    h('div', { class: 'tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Result'), h('th', {}, 'Check'), h('th', {}, 'Numbers'))), h('tbody', {}, man.checks.map(row)))),
    h('p', { class: 'muted small' }, 'CAD poses are proved to sit inside the design’s own assembly module. Derived poses (parts the design never places, such as wedges, pins and keys) are checked against the pockets they go into, each with a positive control: the part nudged 2–3 mm must then collide, or the check proves nothing.'),
    plateChecks(plates, index),
    findings.length ? [h('h2', {}, 'Findings and open points'), h('ul', { class: 'findings' }, findings.map((s) => h('li', {}, h('b', {}, s.title),
      s.warn ? h('div', { class: 'warnc' }, s.warn) : null, s.notVerified ? h('div', { class: 'muted' }, 'Not verified: ' + s.notVerified) : null)))] : null,
    h('h2', {}, 'Notes'), h('ul', {}, (man.notes || []).map((n) => h('li', {}, n))),
    h('p', { class: 'muted small' }, `Mode ${man.fastener_mode}, design file ${man.sources?.scad_sha1 || 'unknown'}, data build ${index.build || 'unknown'}`)));
}

function plateChecks(plates, index) {
  if (!plates) return null;
  const minM = index.min_margin || 0;
  const rows = plates.packages.flatMap((pk) => pk.plates.map((pl) => ({ pk, pl })));
  const tight = rows.filter((r) => r.pl.margin != null && r.pl.margin < minM);
  return [h('h2', {}, 'Plates'), h('p', {}, `${rows.length} plates in ${plates.packages.length} print packages fit the ${plates.bed.join(' × ')} mm bed` +
    (tight.length ? `; ${tight.length} have less than the ${fmt(minM)} mm edge margin: ${tight.map((r) => `${r.pk.title} ${r.pl.n} (${fmt(r.pl.margin)} mm)`).join(', ')}.` : `, each with at least ${fmt(minM)} mm to the edge.`))];
}
