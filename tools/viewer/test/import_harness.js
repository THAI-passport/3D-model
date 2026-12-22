// import_harness.js - drives js/core/importer.js and the bundled worker (dist/import.worker.js) for test/browser_import.mjs.
// window.harness.open(url, {workerUrl, idleMs, ceilingMs, cancelAfterMs}) -> a plain summary. Tests only; not part of the app.
import { createImporter } from '../js/core/importer.js';

window.flag = false;   // a string from a file that ran as code would set this; the test asserts it never flips
const summary = (r, ms) => ({ ok: r.ok, kind: r.kind, codes: r.errors.map((e) => e.code), warnings: r.warnings.map((w) => w.code), ignored: r.ignored,
  meshes: r.meshes.length, items: r.items.length, plates: r.plates.length, ms, typed: r.meshes.every((m) => m.positions instanceof Float32Array && m.index instanceof Uint32Array),
  internal: r.internal || null });

window.harness = {
  async open(url, o = {}) {
    const imp = createImporter({ workerUrl: new URL(o.workerUrl || '../dist/import.worker.js', location.href).href, idleMs: o.idleMs, ceilingMs: o.ceilingMs, longCeilingMs: o.longCeilingMs });
    const bytes = await (await fetch(url)).arrayBuffer();
    const t0 = performance.now();
    let progress = 0;
    const p = imp.open({ name: url.split('/').pop(), bytes }, () => { progress++; });
    if (o.cancelAfterMs != null) setTimeout(() => imp.cancel(), o.cancelAfterMs);
    try {
      const r = await p;
      const s = summary(r, Math.round(performance.now() - t0));
      s.progress = progress;
      if (o.again) { const r2 = await imp.open({ name: 'again', bytes: await (await fetch(o.again)).arrayBuffer() }); s.again = r2.ok; }
      imp.dispose();
      return s;
    } catch (e) {
      const s = { thrown: e.code || String(e), message: e.message, ms: Math.round(performance.now() - t0) };
      if (o.again) { try { const r2 = await imp.open({ name: 'again', bytes: await (await fetch(o.again)).arrayBuffer() }); s.again = r2.ok; } catch (e2) { s.again = e2.code; } }
      imp.dispose();
      return s;
    }
  },
};
document.getElementById('out').textContent = 'ready';
