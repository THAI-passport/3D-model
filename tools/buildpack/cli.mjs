// cli.mjs - the command line of validate.mjs (node only).   node tools/buildpack/validate.mjs <package.zip> [--json]
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { inflateRaw } from './inflate-node.mjs';
import { newBudget } from './limits.mjs';
import { openZip, readEntry } from './zip.mjs';
import { validatePackage, fingerprint } from './validate.mjs';

/** true when moduleUrl is the script node was started with; real paths, so a symlinked directory (macOS /var -> /private/var) matches */
export function isMain(moduleUrl, argv1) {
  const real = (p) => { try { return realpathSync(p); } catch { return p; } };
  return real(fileURLToPath(moduleUrl)) === real(argv1);
}

export async function main([file, flag]) {
  if (!file) { console.error('usage: node validate.mjs <package.zip> [--json]'); process.exit(2); }
  const bytes = readFileSync(file);
  const r = await validatePackage(bytes, { inflateRaw });
  if (flag === '--json') console.log(JSON.stringify({ ok: r.ok, errors: r.errors, warnings: r.warnings, ignored: r.ignored }, null, 1));
  else {
    for (const e of r.errors) console.log(`ERROR ${e.code} ${e.where}: ${e.message}`);
    for (const w of r.warnings) console.log(`warn  ${w.code} ${w.where}: ${w.message}`);
    if (r.ok) {
      const z = openZip(bytes);
      const fp = await fingerprint(await readEntry(z, z.get('buildpack.json'), { budget: newBudget(), inflateRaw }));
      console.log(`VALID ${file}: capabilities ${r.manifest.capabilities.join(', ')}; integrity fingerprint ${fp.short} (not a signature)`);
    } else console.log(`INVALID ${file}: ${r.errors.length} error(s)`);
  }
  process.exit(r.ok ? 0 : 1);
}
