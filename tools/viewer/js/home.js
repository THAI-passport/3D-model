// home.js - controller for the landing page (tools/viewer/home.html).
// Generic: reads projects from ./projects.json, saved files from IndexedDB (core/files.js), and validates opened files in the
// import Web Worker (core/importer.js) before opening index.html?file=<id>. Zero project names hardcoded.
import { $, h, icon, fmt } from './core/dom.js';
import { fileFilter } from './core/device.js';
import { createImporter } from './core/importer.js';
import { addFile, listFiles, renameFile, removeFile, usage, askToKeep } from './core/files.js';
import { toast } from './ui/shell.js';

const KB = (n) => (n >= 1048576 ? fmt(n / 1048576, 1) + ' MB' : fmt(n / 1024, 0) + ' KB');

const importer = createImporter();

async function boot() {
  bindUpload();
  $('#btnHomeHelp')?.addEventListener('click', () => $('#homeHelp')?.showModal());
  $('#btnCloseHomeHelp')?.addEventListener('click', () => $('#homeHelp')?.close());
  $('#btnPersist')?.addEventListener('click', async () => {
    const ok = await askToKeep();
    toast(ok ? 'The browser will try to keep your saved files when space runs low.' : 'The browser did not promise persistent storage: keep your originals.');
  });
  await Promise.all([loadProjects(), renderFiles()]);
}

// ---- projects in this repo (from ./projects.json) ------------------------------------------------------------------------------
async function loadProjects() {
  const host = $('#projectsList');
  const cnt = $('#projectsCount');
  let list = [];
  try {
    const r = await fetch('./projects.json', { cache: 'no-cache' });
    if (r.ok) { const j = await r.json(); list = j.projects || []; }
  } catch { /* offline or not built yet */ }
  cnt.textContent = list.length === 1 ? '1 project' : `${list.length} projects`;
  if (!list.length) {
    host.replaceChildren(h('div', { class: 'h-empty' },
      h('p', {}, 'No built projects found in projects.json.'),
      h('p', { class: 'muted small' }, 'Build a project with ', h('code', {}, 'python3 tools/build_viewer.py projects/<name>'), ' and run ', h('code', {}, 'tools/viewer/bundle.sh'), ', or open a local file above.')));
    return;
  }
  host.replaceChildren(...list.map(projectCard));
}

function projectCard(p) {
  const q = `?project=${encodeURIComponent(p.id)}`;
  const printer = p.printer ? p.printer.replace(/_/g, ' ').toUpperCase() : 'Printer not set';
  const hasAsm = p.assembly_steps > 0;
  const hasPlates = p.packages > 0;
  const stats = [
    [String(p.assembly_steps || 0), 'assembly steps'],
    [String(p.disassembly_steps || 0), 'disassembly steps'],
    p.print_hours != null ? [`~${fmt(p.print_hours, 1)} h`, p.plate_count === 1 ? '1 plate' : `${p.plate_count || p.packages} plates`]
      : [String(p.packages || 0), p.packages === 1 ? 'plate set' : 'plate sets'],
  ];
  return h('article', { class: 'h-proj' },
    h('div', { class: 'h-proj-top' },
      h('div', {},
        h('h3', {}, p.title || p.id),
        h('div', { class: 'muted small' }, `${printer}, ${p.modes_label || '1 version'}${p.part_count ? `, ${p.part_count} parts` : ''}`)),
      h('span', { class: 'chip warn' }, 'CAD only')),
    (p.default_package || p.has_demo || p.buildpack) ? h('div', { class: 'h-proj-meta' },
      p.has_demo ? h('span', { class: 'chip' }, `Interactive demo: ${p.demo_title || 'Demo'}`) : null,
      p.default_package ? h('span', { class: 'chip' }, `Default plates: ${p.default_package}`) : null,
      p.buildpack ? h('span', { class: 'chip' }, 'Build package ready') : null) : null,
    h('div', { class: 'h-proj-stats' }, ...stats.map(([val, lbl]) => h('div', {}, h('b', {}, val), h('span', {}, lbl)))),
    h('div', { class: 'h-proj-actions' },
      hasAsm ? h('a', { class: 'btn primary small', href: `index.html${q}#v=assembly` }, 'Whole device + instructions') : null,
      p.has_demo ? h('a', { class: 'btn small', href: `index.html${q}#v=demo` }, 'Try interactive demo') : null,
      hasPlates ? h('a', { class: hasAsm ? 'btn small' : 'btn primary small', href: `index.html${q}#v=plates` }, 'Print plates only') : null,
      h('a', { class: 'btn small', href: `index.html${q}#v=checks` }, 'Checks'),
      p.buildpack ? h('a', { class: 'btn small', href: p.buildpack, download: '' }, 'Download .zip') : null));
}

// ---- My files (IndexedDB) ------------------------------------------------------------------------------------------------------
async function renderFiles() {
  const host = $('#myFilesList');
  const useEl = $('#filesUsage');
  let files = [];
  try { files = await listFiles(); } catch (e) { host.replaceChildren(h('p', { class: 'warnc' }, e.message)); return; }
  const use = await usage();
  if (useEl) useEl.textContent = use ? `${KB(use.used)} used of ${KB(use.quota)}` : '';
  if (!files.length) {
    host.replaceChildren(h('div', { class: 'h-empty' },
      h('p', {}, 'No files saved in this browser yet.'),
      h('p', { class: 'muted small' }, 'Open a file above and it will appear here for offline access next time.')));
    return;
  }
  const rows = files.map((f) => {
    const row = h('li', { class: 'frow' });
    const fill = () => row.replaceChildren(
      h('div', { class: 'fmeta' },
        h('b', {}, f.name),
        h('span', { class: 'muted small' }, `${KB(f.size)}, ${new Date(f.added).toLocaleString()}, ${f.kind === 'package' ? 'build package' : f.kind}${f.capabilities?.length ? ' (' + f.capabilities.join(', ') + ')' : ''}`)),
      h('div', { class: 'facts' },
        h('a', { class: 'btn small primary', href: `index.html?file=${encodeURIComponent(f.id)}` }, 'Open'),
        h('button', { class: 'btn small', type: 'button', onclick: rename }, 'Rename'),
        h('button', { class: 'btn small', type: 'button', onclick: askRemove }, 'Remove')));
    const rename = () => {
      const inp = h('input', { type: 'text', value: f.name, maxlength: '200', 'aria-label': 'New file name' });
      row.replaceChildren(h('form', { class: 'frename', onsubmit: async (e) => {
        e.preventDefault();
        const v = inp.value.trim();
        if (v) { await renameFile(f.id, v); f.name = v; }
        fill();
      } }, inp, h('button', { class: 'btn small primary', type: 'submit' }, 'Save'), h('button', { class: 'btn small', type: 'button', onclick: fill }, 'Keep the name')));
      inp.focus(); inp.select();
    };
    const askRemove = () => row.replaceChildren(
      h('span', {}, `Remove ${f.name} from this browser?`),
      h('div', { class: 'facts' },
        h('button', { class: 'btn small primary', type: 'button', onclick: async () => { await removeFile(f.id); renderFiles(); } }, 'Remove'),
        h('button', { class: 'btn small', type: 'button', onclick: fill }, 'Keep it')));
    fill();
    return row;
  });
  host.replaceChildren(h('ul', { class: 'flist' }, rows));
}

// ---- open / drop a file -> validate in worker -> store in IndexedDB -> navigate to viewer --------------------------------------
function bindUpload() {
  const input = h('input', { type: 'file', accept: fileFilter(), hidden: true, 'aria-hidden': 'true', tabindex: '-1', onchange: () => {
    const f = input.files[0]; input.value = '';
    if (f) handleFile(f);
  } });
  document.body.append(input);
  $('#btnPickFile')?.addEventListener('click', () => input.click());
  $('#btnOpenHome')?.addEventListener('click', () => input.click());

  const drop = $('#homeDrop');
  const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
  let depth = 0;
  window.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; depth++; drop?.classList.add('drag'); e.preventDefault(); });
  window.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  window.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) drop?.classList.remove('drag'); });
  window.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault(); depth = 0; drop?.classList.remove('drag');
    const f = e.dataTransfer.files[0];
    if (e.dataTransfer.files.length > 1) toast('One file at a time: opening the first one.');
    if (f) handleFile(f);
  });
}

async function handleFile(file) {
  if (importer.busy) { toast('Another file is still opening.'); return; }
  const status = $('#homeImportStatus');
  const name = String(file.name || 'file');
  const stage = { start: 'Starting', reading: 'Reading', meshes: 'Building meshes' };
  const showBusy = (msg) => {
    status.hidden = false; status.classList.remove('error');
    status.replaceChildren(h('div', { class: 'small' }, msg),
      h('button', { class: 'btn small', type: 'button', onclick: () => importer.cancel() }, icon('close'), 'Cancel'));
  };
  const showErr = (errors) => {
    status.hidden = false; status.classList.add('error');
    const cancelled = errors[0]?.code === 'CANCELLED';
    status.replaceChildren(
      h('div', { class: 'small' }, cancelled ? 'Stopped. Nothing was opened.' : `${name} was not opened:`),
      cancelled ? null : h('ul', { class: 'h-errs' }, errors.slice(0, 5).map((e) => h('li', {}, h('code', {}, e.code), ' ', e.message))),
      h('button', { class: 'btn small', type: 'button', onclick: () => { status.hidden = true; } }, 'Dismiss'));
  };
  showBusy(`Validating ${name}…`);
  try {
    const res = await importer.open(file, (p) => showBusy(`${stage[p.stage] || 'Reading'} ${name}${p.total > 1 ? `: ${Math.round((100 * p.done) / p.total)}%` : '…'}`));
    if (!res.ok) { showErr(res.errors); return; }
    const fileId = await addFile({ name, size: file.size, kind: res.kind, title: res.package?.manifest.title || '', capabilities: res.package?.manifest.capabilities || [] }, file);
    location.href = `index.html?file=${encodeURIComponent(fileId)}`;
  } catch (e) {
    showErr([{ code: e.code || 'READ', message: e.message || String(e) }]);
  }
}

boot().catch((e) => { console.error(e); toast('Could not initialise page: ' + e.message, { kind: 'error' }); });
