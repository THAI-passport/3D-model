// bambu.mjs - BEST-EFFORT adapter for Bambu Studio project files (brief 2.2): plate assignment, object names, text objects and the
// printer from Metadata/*.config. This is a private, undocumented layout that may change: whenever anything here does not read
// cleanly, the caller falls back to the 3MF core build items (one plate) and says so. Never required to open a file.
import { readEntry } from './zip.mjs';
import { parseXml } from './xml.mjs';
import { parseJson } from './json.mjs';
import { cleanText } from './names.mjs';

const utf8 = new TextDecoder('utf-8', { fatal: true });

/** -> {names: Map(objectid -> name), text: Set(objectid), plates: [{index, title, instances: [{object, instance}]}], printer}
 *  instance = Bambu's instance_id: the n-th copy of that object (n-th build item with that objectid), so copies can sit on different plates or null */
export async function readBambu(t3, ctx) {
  const zip = t3.zip, ms = zip.get('Metadata/model_settings.config');
  if (!ms) return null;
  const names = new Map(), text = new Set(), plates = [];
  let obj = null, part = null, plate = null, inInst = false, instId = null, instNo = null;
  parseXml(utf8.decode(await readEntry(zip, ms, ctx)), {
    onOpen(n, a) {
      if (n === 'object' && !plate) { obj = a.get('id'); part = null; }
      else if (n === 'part' && obj) part = a.get('id');
      else if (n === 'text_info' && obj) text.add(obj);
      else if (n === 'plate') { plate = { index: plates.length + 1, title: '', instances: [] }; }
      else if (n === 'model_instance' && plate) { inInst = true; instId = null; instNo = null; }
      else if (n === 'metadata') {
        const k = a.get('key'), v = a.get('value');
        if (plate && inInst && k === 'object_id') instId = v;
        else if (plate && inInst && k === 'instance_id') instNo = /^\d{1,6}$/.test(v || '') ? +v : null;
        else if (plate && !inInst && k === 'plater_name') plate.title = cleanText(v || '', 200);
        else if (obj && !plate && !part && k === 'name') names.set(obj, cleanText(v || '', 200));
      }
    },
    onClose(n) {
      if (n === 'object') obj = null;
      else if (n === 'part') part = null;
      else if (n === 'model_instance') { if (instId) plate.instances.push({ object: instId, instance: instNo }); inInst = false; }
      else if (n === 'plate') { plates.push(plate); plate = null; }
    },
  }, ctx.budget.limits, 'Metadata/model_settings.config');
  let printer = null;
  const ps = zip.get('Metadata/project_settings.config');
  if (ps) {
    try {
      const j = parseJson(await readEntry(zip, ps, ctx), 'Metadata/project_settings.config', ctx.budget.limits);
      const area = Array.isArray(j.printable_area) ? j.printable_area.map((s) => String(s).split('x').map(Number)) : null;
      if (area && area.every((p) => p.length === 2 && p.every(Number.isFinite))) {
        const xs = area.map((p) => p[0]), ys = area.map((p) => p[1]);
        const w = Math.max(...xs) - Math.min(...xs), d = Math.max(...ys) - Math.min(...ys), h = Number(j.printable_height);
        if (w > 0 && d > 0 && w < 10000 && d < 10000) printer = {
          name: cleanText(String(j.printer_model || j.printer_settings_id || 'Printer named in the file'), 120),
          bed: Number.isFinite(h) && h > 0 && h < 10000 ? [w, d, h] : [w, d], bed_shape: 'rectangular', origin: 'corner', source: 'slicer-file' };
      }
    } catch { /* settings are optional: no printer then */ }
  }
  return { names, text, plates, printer };
}

/**
 * -> (objectid) => plate index of the next build item with that objectid (call it once per item, in file order), or -1 when it is on none.
 * A file that repeats or omits instance ids (hand-made ones do) is read in the order it lists the copies.
 */
export function plateAssigner(plates) {
  const by = new Map(), seen = new Map();
  plates.forEach((p, k) => p.instances.forEach(({ object, instance }) => { if (!by.has(object)) by.set(object, []); by.get(object).push({ instance, plate: k }); }));
  for (const [id, l] of by) {
    const sound = l.every((x) => x.instance !== null) && new Set(l.map((x) => x.instance)).size === l.length;
    by.set(id, new Map(l.map((x, i) => [sound ? x.instance : i, x.plate])));
  }
  return (id) => {
    const n = seen.get(id) || 0;
    seen.set(id, n + 1);
    return by.get(id)?.get(n) ?? -1;
  };
}

/** Bambu places plate k of n on a grid 1.2 beds apart; -> [dx, dy] to subtract from a world transform */
export function plateOffset(k, n, bed) {
  const cols = Math.ceil(Math.sqrt(n)) || 1;
  return [(k % cols) * 1.2 * bed[0], -Math.floor(k / cols) * 1.2 * bed[1]];
}
