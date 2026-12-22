// ui/import.js - opening a file the person brings: Open and drag and drop, progress with Cancel, My files, the printer picker and
// the Imported file card (in place of Checks). Parsing happens in the import worker (core/importer.js); this file only shows things.
// Every string that came from a file is shown as a text node: never as markup, never as a link (brief S.6).
import { $, h, icon, fmt } from '../core/dom.js';
import { toast } from './shell.js';
import { tip } from './tooltip.js';
import { createImporter } from '../core/importer.js';
import { toViewerData, canTurn } from '../core/imported.js';
import { fileFilter } from '../core/device.js';
import { reportText } from '../core/report.js';
import { addFile, listFiles, getBlob, describeFile, setUnit, unitOf, setTurn, turnOf, renameFile, removeFile, usage, askToKeep } from '../core/files.js';

const LOCAL = 'Files you open stay on this device: nothing is uploaded, and this page sends them nowhere.';
const KB = (n) => (n >= 1048576 ? fmt(n / 1048576, 1) + ' MB' : fmt(n / 1024, 0) + ' KB');
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* not remembered */ } },
};

export class ImportUI {
  /** ctx: {install(viewerData, info), opened(query) = put what is open in the address, builtIn: {title} | null} */
  constructor(ctx) {
    this.ctx = ctx;
    this.importer = createImporter();
    this.current = null;        // {res, fileId, name}
    this.printers = null;
  }

  mount() {
    this.input = h('input', { type: 'file', accept: fileFilter(), hidden: true, 'aria-hidden': 'true', tabindex: '-1', onchange: () => { const f = this.input.files[0]; this.input.value = ''; if (f) this.open(f); } });
    document.body.append(this.input);
    $('#btnOpen')?.addEventListener('click', () => this.input.click());
    $('#btnFiles')?.addEventListener('click', () => this.showFiles());
    this.drop = h('div', { id: 'drop', hidden: true, 'aria-hidden': 'true' }, h('div', { class: 'dropin' }, icon('open'), h('b', {}, 'Drop the file to open it'),
      h('span', {}, '3MF, STL, STEP, OBJ, GLB and more, or a zip'), h('span', { class: 'muted small' }, LOCAL)));
    document.body.append(this.drop);
    let depth = 0;
    const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
    window.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; depth++; this.drop.hidden = false; e.preventDefault(); });
    window.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
    window.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) this.drop.hidden = true; });
    window.addEventListener('drop', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault(); depth = 0; this.drop.hidden = true;
      const f = e.dataTransfer.files[0];
      if (e.dataTransfer.files.length > 1) toast('One file at a time: the first one is opened.');
      if (f) this.open(f);
    });
  }

  /** open a File, or {name, bytes: Blob | ArrayBuffer} from My files (fileId) or the site's own samples (keep: false) */
  async open(file, { fileId = null, keep = true, link = '', fresh = false } = {}) {      // fresh: stored a moment ago, not read yet
    if (this.importer.busy) { toast('Another file is still opening.'); return; }
    const name = String(file.name || 'file');
    const stage = { start: 'Starting', reading: 'Reading', meshes: 'Building meshes', cad: 'Turning curves into a shape for' };
    const panel = (text) => {
      const el = $('#loading');
      el.hidden = false; el.classList.remove('error');
      el.replaceChildren(h('div', { class: 'spin' }), h('div', { class: 'msg' }, text), h('p', { class: 'muted small' }, LOCAL),
        h('button', { class: 'btn', type: 'button', onclick: () => this.importer.cancel() }, icon('close'), 'Cancel'));
    };
    panel(`Opening ${name}…`);
    const run = this.run = { name, size: file.size ?? file.bytes?.size ?? file.bytes?.byteLength ?? 0 }, t0 = performance.now();
    try {
      const res = await this.importer.open(file, (p) => panel(p.stage === 'engine' ? `Getting the CAD reader, once: ${p.done}%` : p.stage === 'cad' ? `${stage.cad} ${name}. A large one can take a minute or more.` : `${stage[p.stage] || 'Reading'} ${name}${p.total > 1 ? `: ${Math.round((100 * p.done) / p.total)}%` : '…'}`));
      run.res = res; run.readMs = performance.now() - t0;
      if (!res.ok) { if (fresh) await removeFile(fileId).catch(() => {}); this.failed(name, res.errors); return; }
      if (fresh) describeFile(fileId, { kind: res.kind, title: res.package?.manifest.title, capabilities: res.package?.manifest.capabilities }).catch(() => {});
      const mine = this.current = { res, fileId, name, unit: fileId ? await unitOf(fileId).catch(() => null) : null, turn: fileId ? await turnOf(fileId).catch(() => null) : null };
      await this.show();
      requestAnimationFrame(() => requestAnimationFrame(() => { run.showMs = performance.now() - t0 - run.readMs; }));
      this.sayFit(); this.sayUnit();
      this.ctx.opened(fileId ? 'file=' + encodeURIComponent(fileId) : link);
      if (!fileId && keep) {                  // after the model is on screen: storing a large file takes a while on a phone
        try {
          mine.fileId = await addFile({ name, size: res.size, kind: res.kind, title: res.package?.manifest.title || '', capabilities: res.package?.manifest.capabilities || [] }, file instanceof Blob ? file : file.bytes);
          if (this.current === mine) this.ctx.opened('file=' + encodeURIComponent(mine.fileId));      // unless another file was opened meanwhile
        }
        catch (e) { toast(`Opened, but not kept in My files: ${e.message}`, { kind: 'error' }); }
      }
    } catch (e) {
      if (e.code === 'CANCELLED' || e.code === 'TIMEOUT' || e.code === 'WORKER' || e.code === 'ZIP_TOO_BIG' || e.code === 'BUSY' || e.code === 'READ') this.failed(name, [{ code: e.code, message: e.message }]);
      else { console.error(e); this.failed(name, [{ code: 'READ', message: `The file could not be read (${String(e.message || e).slice(0, 120)}).` }]); }
    }
  }

  failed(name, errors) {
    const el = $('#loading');
    el.hidden = false; el.classList.add('error');
    const cancelled = errors[0]?.code === 'CANCELLED';
    if (this.run) this.run.errors = errors;
    el.replaceChildren(icon(cancelled ? 'info' : 'warn'), h('div', { class: 'msg' }, cancelled ? 'Stopped. Nothing was opened.' : `${name} was not opened`),
      cancelled ? null : h('ul', { class: 'errs' }, errors.slice(0, 6).map((e) => h('li', {}, /^FORMAT_/.test(e.code) ? null : h('code', {}, e.code), ' ', e.message, e.where ? h('span', { class: 'muted small' }, ` (${e.where})`) : null))),
      cancelled ? null : h('p', { class: 'muted small' }, errors.length > 6 ? `and ${errors.length - 6} more. ` : '', /^(FORMAT|CAD)_/.test(errors[0]?.code) ? 'Nothing from the file was shown or kept.' : 'Nothing from the file was shown or kept. If it is a build package, run its author\'s validator; a slicer file may open after you save it again from the slicer.'),
      h('button', { class: 'btn primary', type: 'button', onclick: () => { el.hidden = true; el.classList.remove('error'); if (!this.ctx.hasView()) this.ctx.showEmpty(); } }, 'Close'),
      cancelled || /^FORMAT_/.test(errors[0]?.code) ? null : this.reportButton());
  }

  /** for "it is slow" or "it does not open": the facts to send, shown before they are copied */
  reportButton() { return h('button', { class: 'btn small', type: 'button', onclick: () => this.showReport() }, icon('copy'), 'Copy details'); }
  showReport() {
    const gl = this.ctx.stage()?.renderer.getContext(), ext = gl?.getExtension('WEBGL_debug_renderer_info');
    const text = reportText(this.run || {}, { build: new URL(import.meta.url).searchParams.get('v'), agent: navigator.userAgent, screen: `${innerWidth} × ${innerHeight}, density ${+devicePixelRatio.toFixed(2)}`,
      memory: navigator.deviceMemory, cores: navigator.hardwareConcurrency, gpu: ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)).slice(0, 120) : '', slow: this.ctx.stage()?.heavy });
    const d = this.dialog('reportDlg', 'Details to copy');
    d.append(h('div', { class: 'dbody' }, h('p', {}, 'Send this when a file is slow or does not open. The name of the file and what is in it are left out. Nothing is sent from here: you paste it yourself.'),
      h('pre', { class: 'report', tabindex: '0' }, text),
      h('div', { class: 'dfoot' }, h('button', { class: 'btn primary', type: 'button', onclick: async () => {
        try { await navigator.clipboard.writeText(text); d.close(); toast('Details copied.'); }
        catch { const r = document.createRange(); r.selectNodeContents(d.querySelector('.report')); getSelection().removeAllRanges(); getSelection().addRange(r); toast('Copying was not allowed: the text is selected, copy it from there.'); }
      } }, icon('copy'), 'Copy'))));
    if (!d.open) d.showModal();
  }

  /** the printer the person picked, remembered in this browser */
  printer() {
    const chosen = store.get('viewer.printer');
    return chosen && chosen.bed ? { ...chosen, source: 'chosen' } : null;
  }
  /** a word when the open model does not simply fit; `always` also says so when it does (after picking a printer) */
  sayFit(always = false) {
    const f = this.card?.fit;
    if (f && (always || !f.easy)) toast(f.text, { ms: f.easy ? 4500 : 9000 });
  }

  /** a file without a unit whose size is hard to believe: say so once */
  sayUnit() {
    const u = this.card?.unit, big = u && Math.max(...u.size);
    if (!u || this.current.unit || (big >= 3 && big <= 3000)) return;
    toast(`This model is ${big < 3 ? 'only ' : ''}${fmt(big, big < 3 ? 2 : 0)} mm across. If that looks wrong, change its unit.`, { ms: 9000, action: { label: 'Change', run: () => this.ctx.about() } });
  }
  async useUnit(unit) {
    this.current.unit = unit;
    if (this.current.fileId) setUnit(this.current.fileId, unit).catch(() => {});
    await this.show(); this.ctx.about(); this.sayFit();
  }

  // ---- turning the model (Print check) ---------------------------------------------------------------------------------------------
  canTurn() { return !!this.current && canTurn(this.current.res); }
  /** m: one more turn (9 numbers) on top of what is there, 'back' = the one before, or null = as in the file */
  async turn(m) {
    const o = this.current.turn, past = (this.current.turns ||= []);
    if (m !== 'back') past.push(o);
    this.current.turn = m === 'back' ? past.pop() : m && (o ? [0, 3, 6].flatMap((r) => [0, 1, 2].map((c) => o[r] * m[c] + o[r + 1] * m[3 + c] + o[r + 2] * m[6 + c])) : m);
    if (this.current.fileId) setTurn(this.current.fileId, this.current.turn).catch(() => {});
    await this.show(); this.sayFit();
  }

  async show() {
    const data = toViewerData(this.current.res, { printer: this.printer(), unit: this.current.unit, turn: this.current.turn });
    this.card = data.card;
    await this.ctx.install(data, this.current);
  }

  // ---- My files ------------------------------------------------------------------------------------------------------------------
  dialog(id, title) {
    let d = document.getElementById(id);
    if (!d) { d = h('dialog', { id, class: 'panel', 'aria-labelledby': id + 'T' }); document.body.append(d); }
    d.replaceChildren(h('div', { class: 'dhead' }, h('h2', { id: id + 'T' }, title), h('button', { class: 'icon-b', type: 'button', ...tip('Close'), onclick: () => d.close() }, icon('close'))));
    return d;
  }

  async showFiles() {
    const d = this.dialog('filesDlg', 'My files');
    if (!d.open) d.showModal();
    const body = h('div', { class: 'dbody' }, h('p', { class: 'muted' }, 'Loading…'));
    d.append(body);
    let files = [];
    try { files = await listFiles(); } catch (e) { body.replaceChildren(h('p', { class: 'warnc' }, e.message)); return; }
    const use = await usage();
    const rows = files.map((f) => {
      const row = h('li', { class: 'frow' });
      const fill = () => row.replaceChildren(
        h('div', { class: 'fmeta' }, h('b', {}, f.name), h('span', { class: 'muted small' }, `${KB(f.size)} · ${new Date(f.added).toLocaleString()} · ${f.kind === 'package' ? 'build package' : f.kind}${f.capabilities.length ? ' (' + f.capabilities.join(', ') + ')' : ''}`)),
        h('div', { class: 'facts' },
          h('button', { class: 'btn small primary', type: 'button', onclick: async () => { d.close(); try { await this.open({ name: f.name, bytes: await getBlob(f.id) }, { fileId: f.id }); } catch (e) { toast(e.message, { kind: 'error' }); } } }, 'Open'),
          h('button', { class: 'btn small', type: 'button', onclick: () => rename() }, 'Rename'),
          h('button', { class: 'btn small', type: 'button', onclick: () => askRemove() }, 'Remove')));
      const rename = () => {
        const inp = h('input', { type: 'text', value: f.name, maxlength: '200', 'aria-label': 'New name' });
        row.replaceChildren(h('form', { class: 'frename', onsubmit: async (e) => { e.preventDefault(); const v = inp.value.trim(); if (v) { await renameFile(f.id, v); f.name = v; } fill(); } },
          inp, h('button', { class: 'btn small primary', type: 'submit' }, 'Save'), h('button', { class: 'btn small', type: 'button', onclick: fill }, 'Keep the name')));
        inp.focus(); inp.select();
      };
      const askRemove = () => row.replaceChildren(h('span', {}, `Remove ${f.name} from this browser?`),
        h('div', { class: 'facts' }, h('button', { class: 'btn small primary', type: 'button', onclick: async () => { await removeFile(f.id); this.showFiles(); } }, 'Remove'),
          h('button', { class: 'btn small', type: 'button', onclick: fill }, 'Keep it')));
      fill();
      return row;
    });
    body.replaceChildren(
      files.length ? h('ul', { class: 'flist' }, rows) : h('div', { class: 'empty' }, h('p', {}, 'No files yet.'), h('p', { class: 'muted' }, 'Open a 3D file and it is kept here for next time.')),
      h('div', { class: 'dfoot' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => { d.close(); this.input.click(); } }, icon('open'), 'Open a file'),
        this.ctx.builtIn ? h('button', { class: 'btn', type: 'button', onclick: () => location.reload() }, `Back to ${this.ctx.builtIn.title}`) : null,
        h('button', { class: 'btn', type: 'button', onclick: async () => toast((await askToKeep()) ? 'The browser will try to keep these files when space runs low.' : 'The browser did not promise to keep them: it may clear stored files when space runs low.') }, 'Keep files when space is low')),
      h('p', { class: 'muted small' }, LOCAL, use ? ` This site uses ${KB(use.used)} of the ${KB(use.quota)} the browser allows it.` : '', ' The browser may still clear stored files, so keep your originals.'));
  }

  // ---- printer picker ------------------------------------------------------------------------------------------------------------
  async pickPrinter() {
    if (!this.printers) { try { this.printers = (await (await fetch('printers.json', { cache: 'no-cache' })).json()).printers || []; } catch { this.printers = []; } }
    const d = this.dialog('printerDlg', 'Which printer?');
    const cur = this.printer();
    const res = this.current?.res;
    const choose = async (p) => { store.set('viewer.printer', p); d.close(); await this.show(); this.sayFit(true); };
    const w = h('input', { type: 'number', min: '10', max: '2000', step: '1', value: cur?.bed?.[0] || '', 'aria-label': 'Bed width in mm' });
    const dd = h('input', { type: 'number', min: '10', max: '2000', step: '1', value: cur?.bed?.[1] || '', 'aria-label': 'Bed depth in mm' });
    const hh = h('input', { type: 'number', min: '10', max: '2000', step: '1', value: cur?.bed?.[2] || '', 'aria-label': 'Build height in mm' });
    const origin = h('select', { 'aria-label': 'Where 0, 0 is' }, h('option', { value: 'corner' }, 'Front-left corner'), h('option', { value: 'centre' }, 'Centre of the bed'));
    // every word of the search must be in the name; without a search, one closed group per maker
    const list = h('div', { class: 'pgroups' });
    const rows = (ps, brand) => h('ul', { class: 'plist' }, ps.map((p) => h('li', {}, h('button', { class: 'btn' + (cur?.name === p.name ? ' primary' : ''), type: 'button', onclick: () => choose(p) },
      h('span', {}, brand && p.name.startsWith(brand + ' ') ? p.name.slice(brand.length + 1) : p.name), h('span', { class: 'muted small' }, (p.bed_shape === 'round' ? `${fmt(p.bed[0], 0)} round × ${fmt(p.bed[2], 0)}` : p.bed.map((x) => fmt(x, 0)).join(' × ')) + ' mm')))));
    const fill = (q) => {
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      if (words.length) {
        const hit = this.printers.filter((p) => words.every((w) => p.name.toLowerCase().includes(w)));
        list.replaceChildren(hit.length ? rows(hit.slice(0, 40)) : h('p', { class: 'muted' }, 'Not in the list. Give its size under Another size.'));
        return;
      }
      const by = new Map();
      for (const p of this.printers) by.set(p.brand, [...(by.get(p.brand) || []), p]);
      list.replaceChildren(...[...by].map(([b, ps]) => h('details', { open: cur && ps.some((p) => p.name === cur.name) ? '' : null }, h('summary', {}, h('span', {}, b), h('span', { class: 'muted small' }, String(ps.length))), rows(ps, b))));
    };
    fill('');
    d.append(h('div', { class: 'dbody' },
      res?.printer ? h('p', { class: 'note' }, `The file names its printer: ${res.printer.name}. The plates stay laid out for it; the size check uses the printer you pick.`) : null,
      h('input', { type: 'search', class: 'pfind', placeholder: 'Search printers', 'aria-label': 'Search printers', autocomplete: 'off', oninput: (e) => fill(e.target.value) }),
      h('form', { class: 'pcustom', onsubmit: (e) => {
        e.preventDefault();
        const bed = [+w.value, +dd.value].concat(hh.value ? [+hh.value] : []);
        if (!(bed[0] >= 10 && bed[1] >= 10)) { toast('Give the bed width and depth in millimetres.', { kind: 'error' }); return; }
        choose({ name: `Custom ${bed.map((x) => fmt(x, 0)).join(' × ')} mm`, bed, bed_shape: 'rectangular', origin: origin.value });
      } }, h('details', {}, h('summary', {}, 'Another size'), h('div', { class: 'prow' }, h('label', {}, 'Width', w), h('label', {}, 'Depth', dd), h('label', {}, 'Height', hh), h('label', {}, 'Origin', origin)),
        h('button', { class: 'btn', type: 'submit' }, 'Use this size'))),
      h('div', { class: 'dfoot' }, h('button', { class: 'btn', type: 'button', onclick: () => { store.set('viewer.printer', null); d.close(); this.show(); } }, 'No printer')),
      list));
    if (!d.open) d.showModal();
  }

  // ---- the Imported file card (the Checks tab for an opened file) -------------------------------------------------------------------
  renderCard() {
    const c = this.card, el = $('#checksView');
    if (!c) return;
    const sec = (title, list, cls = '') => (list && list.length ? [h('h2', {}, title), h('ul', { class: cls }, list.map((x) => h('li', {}, x)))] : null);
    const pk = c.package;
    const printed = pk?.claims.records.some((r) => r.method === 'physical_print_test' && r.status === 'pass');
    el.replaceChildren(h('div', { class: 'wrap' },
      h('h1', {}, 'Imported file'),
      h('p', { class: 'lead' }, `${c.name}, ${KB(c.size)}. ${LOCAL}`),
      h('div', { class: 'card ctl' }, h('h3', {}, 'Printer'), h('p', {}, c.printer ? `${c.printer.name}: ${c.printer.bed.map((x) => fmt(x, 0)).join(' × ')} mm (${c.printer.source === 'slicer-file' ? 'named in the file' : c.printer.source === 'chosen' ? 'chosen' : 'from the package'})` : 'Not known: pick one to see whether the model fits.'),
        c.fit ? h('p', { class: c.fit.easy ? 'okc' : 'warnc' }, c.fit.text) : null, c.fit?.lines.length ? h('ul', {}, c.fit.lines.map((l) => h('li', {}, l))) : null,
        h('button', { class: 'btn small', type: 'button', onclick: () => this.pickPrinter() }, icon('printer'), c.printer ? 'Change printer' : 'Pick a printer')),
      c.unit ? h('div', { class: 'card ctl', id: 'unitCard' }, h('h3', {}, 'Unit'), h('p', {}, `Now ${c.unit.size.map((x) => fmt(x, x < 10 ? 2 : 1)).join(' × ')} mm. This kind of file does not reliably say its unit, so pick another if the size is wrong.`),
        h('select', { 'aria-label': 'Unit of the file', onchange: (e) => this.useUnit(e.target.value) }, [['mm', 'Millimetres'], ['cm', 'Centimetres'], ['in', 'Inches'], ['m', 'Metres']].map(([v, t]) => h('option', { value: v, selected: v === c.unit.now ? '' : null }, t)))) : null,
      sec('What was read', c.read), sec('What was assumed', c.assumed), sec('Warnings', c.warnings, 'warnl'), sec('Notes', c.notes),
      c.ignored.length ? [h('h2', {}, 'Ignored (never opened)'), h('p', { class: 'muted small' }, c.ignored.slice(0, 40).join(', ') + (c.ignored.length > 40 ? ` and ${c.ignored.length - 40} more` : ''))] : null,
      pk ? [h('h2', {}, 'Package'),
        h('dl', { class: 'kv' }, h('dt', {}, 'Title'), h('dd', {}, pk.title), h('dt', {}, 'Format'), h('dd', {}, pk.version), h('dt', {}, 'Made by'), h('dd', {}, [pk.generator.name, pk.generator.version].filter(Boolean).join(' ')),
          h('dt', {}, 'Created'), h('dd', {}, pk.created), h('dt', {}, 'Licence'), h('dd', {}, pk.licence || 'not stated'), h('dt', {}, 'Contains'), h('dd', {}, pk.capabilities.join(', '))),
        h('div', { class: 'card' }, h('h3', {}, 'Integrity fingerprint (not a signature)'), h('p', { class: 'mono big' }, pk.fingerprint.short),
          h('p', { class: 'muted small' }, 'Compare it with the one the author published beside the download. It shows the file was not damaged; it does not prove who made it.'),
          h('button', { class: 'btn small', type: 'button', onclick: () => navigator.clipboard?.writeText(pk.fingerprint.full).then(() => toast('Full SHA-256 copied.'), () => toast('Copying was not allowed by the browser.', { kind: 'error' })) }, icon('copy'), 'Copy full SHA-256')),
        h('h2', {}, 'What the author says was checked'), h('p', { class: 'muted small' }, 'Self-reported by the package author. Not checked by this viewer.'),
        pk.claims.records.length ? h('div', { class: 'tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Status'), h('th', {}, 'Check'), h('th', {}, 'Summary'))),
          h('tbody', {}, pk.claims.records.slice(0, 200).map((r) => h('tr', {}, h('td', {}, h('span', { class: 'badge ' + (r.status === 'pass' ? 'pass' : r.status === 'fail' ? 'fail' : 'known') }, r.status === 'not_run' ? 'not run' : r.status)),
            h('td', {}, r.scope, h('div', { class: 'muted small' }, r.method.replace(/_/g, ' '))), h('td', { class: 'muted small' }, r.summary)))))) : h('p', {}, 'No checks recorded.'),
        sec('Not verified (says the author)', pk.claims.not_verified),
        printed ? null : h('p', { class: 'note' }, 'CAD only: no physical print test recorded.')] : null,
      h('h2', {}, 'Not checked by this viewer'), h('p', {}, 'Fit, strength, and whether parts overlap. Print check, under Tools, looks for steep overhangs, thin walls and gaps in the surface. CAD only: nothing here was printed.'),
      h('h2', {}, 'Slow, or something wrong?'), h('p', {}, this.reportButton())));
  }
}
