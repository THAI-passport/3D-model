#!/usr/bin/env node
// validate.mjs - THE reference validator for build packages, format 0.1.x (docs/BUILDPACK_SPEC.md).
// Container rules + JSON Schema + cross references + path rules + limits, with a stable error code per failure.
// Pure: no DOM, no network, no file system (the CLI at the bottom reads the one file you name). Decompression is injected.
//   node tools/buildpack/validate.mjs <package.zip> [--json]      exit 0 = valid, 1 = invalid, 2 = usage
import { LIMITS, newBudget } from './limits.mjs';
import { PackError } from './errors.mjs';
import { openZip, readEntry } from './zip.mjs';
import { extOf, foldName, checkName } from './names.mjs';
import { parseJson } from './json.mjs';
import { compile } from './schema.mjs';
import { read3mf } from './threemf.mjs';
import BUILDPACK from './schema/0.1.0/buildpack.schema.json' with { type: 'json' };
import MODEL from './schema/0.1.0/model.schema.json' with { type: 'json' };
import PLATES from './schema/0.1.0/plates.schema.json' with { type: 'json' };
import ASSEMBLY from './schema/0.1.0/assembly.schema.json' with { type: 'json' };

export const FORMAT = 'buildpack';
export const SPEC_VERSION = '0.1.0';
export const ALLOWED_EXT = new Set(['json', '3mf', 'md', 'txt']);
const MEDIA = { json: 'application/json', '3mf': 'model/3mf', md: 'text/markdown', txt: 'text/plain' };
const SCHEMAS = { buildpack: compile(BUILDPACK), model: compile(MODEL), plates: compile(PLATES), assembly: compile(ASSEMBLY) };

async function sha256hex(bytes) {
  const d = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/** the cross-reference rules of assembly.json against model.json and parts.3mf; pushes {code, where, message} */
export function checkAssembly(asm, model, meshNames, err, warn) {
  const ids = (list, kind, where) => {
    const m = new Map();
    (list || []).forEach((x, i) => { if (m.has(x.id)) err('DUP_ID', `${where}/${i}/id`, `duplicate ${kind} id ${x.id}`); m.set(x.id, x); });
    return m;
  };
  const parts = ids(model?.parts, 'part', 'model.json/parts');
  const groups = ids(asm.groups, 'group', 'assembly.json/groups');
  const poses = ids(asm.poses, 'pose', 'assembly.json/poses');
  const controls = ids(asm.controls, 'control', 'assembly.json/controls');
  const options = ids(asm.options, 'option', 'assembly.json/options');
  const inst = ids(asm.instances, 'instance', 'assembly.json/instances');
  const qnorm = (q, where) => { const l = Math.hypot(...q); if (Math.abs(l - 1) > 1e-3) err('QUAT_NORM', where, `quaternion length ${l.toFixed(4)}, must be 1`); };
  for (const [id, c] of controls) {
    if (!(c.min <= c.default && c.default <= c.max)) err('RANGE', `assembly.json/controls/${id}`, 'needs min <= default <= max');
  }
  for (const [id, p] of poses) {
    if (p.quaternion) qnorm(p.quaternion, `assembly.json/poses/${id}`);
    if (p.control) {
      if (!controls.has(p.control)) err('REF_CONTROL', `assembly.json/poses/${id}/control`, `no control ${p.control}`);
      p.samples.forEach((s, i) => {
        qnorm(s[2], `assembly.json/poses/${id}/samples/${i}`);
        if (i && !(s[0] > p.samples[i - 1][0])) err('SAMPLES_ORDER', `assembly.json/poses/${id}/samples/${i}`, 'sample values must increase strictly');
      });
    }
  }
  for (const [id, g] of groups) if (g.rest && !poses.has(g.rest)) err('REF_POSE', `assembly.json/groups/${id}/rest`, `no pose ${g.rest}`);
  for (const [id, i] of inst) {
    const w = `assembly.json/instances/${id}`;
    if (!parts.has(i.part)) err('REF_PART', `${w}/part`, `no part ${i.part} in model.json`);
    if (i.group && !groups.has(i.group)) err('REF_GROUP', `${w}/group`, `no group ${i.group}`);
    if (i.mesh && meshNames && !meshNames.has(i.mesh)) err('REF_MESH', `${w}/mesh`, `parts/parts.3mf has no object named ${i.mesh}`);
    if (!i.mesh && parts.get(i.part)?.kind !== 'hardware') warn('NO_MESH', w, 'a printed part instance with no mesh is not drawn');
    if (i.rest) qnorm(i.rest.quaternion, `${w}/rest`);
  }
  const stepSeq = (seq, where, stageList, allSteps) => {
    const stages = ids(stageList, 'stage', `${where}/stages`);
    const steps = ids(seq, 'step', `${where}/steps`);
    for (const st of seq) {
      const w = `${where}/steps/${st.id}`;
      if (!stages.has(st.stage)) err('REF_STAGE', `${w}/stage`, `no stage ${st.stage}`);
      if (st.when && !options.has(st.when.option)) err('REF_OPTION', `${w}/when`, `no option ${st.when.option}`);
      for (const f of st.camera?.focus || []) if (!inst.has(f)) err('REF_INSTANCE', `${w}/camera`, `no instance ${f}`);
      for (const f of st.evidence?.derived || []) if (!inst.has(f)) err('REF_INSTANCE', `${w}/evidence`, `no instance ${f}`);
      for (const u of st.undo || []) if (!allSteps.has(u)) err('REF_STEP', `${w}/undo`, `no assembly step ${u}`);
      for (const c of controls.values()) for (const s of c.steps || []) if (!allSteps.has(s) && !steps.has(s)) err('REF_STEP', `assembly.json/controls/${c.id}/steps`, `no step ${s}`);
      (st.motions || []).forEach((m, k) => {
        const mw = `${w}/motions/${k}`;
        if (m.window[0] > m.window[1]) err('RANGE', `${mw}/window`, 'window start after its end');
        m.keys.forEach((key, j) => { if (j && key.u < m.keys[j - 1].u) err('RANGE', `${mw}/keys/${j}`, 'keys must be in time order'); });
        if (m.target.startsWith('@')) {
          if (!groups.has(m.target.slice(1))) err('REF_GROUP', `${mw}/target`, `no group ${m.target.slice(1)}`);
          for (const key of m.keys) {
            const p = poses.get(key.pose);
            if (!p) err('REF_POSE', `${mw}/keys`, `no pose ${key.pose}`);
            else if (p.control && key.value === undefined) err('MISSING_VALUE', `${mw}/keys`, `pose ${key.pose} follows control ${p.control}: the key needs a value`);
          }
        } else {
          if (!inst.has(m.target)) err('REF_INSTANCE', `${mw}/target`, `no instance ${m.target}`);
          if (m.keys.some((key) => key.degrees) && !m.axis) err('MISSING_AXIS', mw, 'a turn (degrees) needs an axis');
        }
      });
      for (const op of st.operations || []) if (op.group && !groups.has(op.group)) err('REF_GROUP', `${w}/operations`, `no group ${op.group}`);
    }
    return steps;
  };
  const asmSteps = stepSeq(asm.steps, 'assembly.json', asm.stages, new Map());
  if (asm.disassembly) stepSeq(asm.disassembly.steps, 'assembly.json/disassembly', asm.disassembly.stages, asmSteps);
}

/**
 * @param bytes  the package
 * @param opts   {inflateRaw (required), limits}
 * @returns {ok, errors: [{code, where, message}], warnings, ignored: [names], manifest, model, plates, assembly, meshes: Map, plateFiles: Map}
 */
export async function validatePackage(bytes, opts) {
  const limits = opts.limits || LIMITS;
  const budget = newBudget(limits);
  const ctx = { budget, inflateRaw: opts.inflateRaw };
  const errors = [], warnings = [], ignored = [];
  const out = { ok: false, errors, warnings, ignored, manifest: null, model: null, plates: null, assembly: null, meshes: null, plateFiles: new Map() };
  const err = (code, where, message) => errors.push({ code, where, message });
  const warn = (code, where, message) => warnings.push({ code, where, message });
  const guard = async (fn) => { try { return await fn(); } catch (e) { if (e instanceof PackError) { err(e.code, e.where, e.message); return null; } throw e; } };
  const zip = await guard(() => openZip(bytes, { limits }));
  if (!zip) return out;
  for (const e of zip.entries) {
    if (e.dir) continue;
    if (e.name !== 'buildpack.json' && !ALLOWED_EXT.has(extOf(e.name))) { ignored.push(e.name); err('PKG_ENTRY_TYPE', e.name, `entries of type .${extOf(e.name) || '(none)'} are not allowed in a package`); }
  }
  const read = async (name) => { const ent = zip.get(name); return ent ? readEntry(zip, ent, ctx) : null; };
  const json = async (name, schema) => {
    const b = await guard(() => read(name));
    if (!b) return null;
    const v = await guard(() => parseJson(b, name, limits));
    if (!v) return null;
    const es = SCHEMAS[schema](v);
    for (const x of es) err(x.code, `${name}${x.where}`, x.message);
    return es.length ? null : v;
  };
  // buildpack.json
  const mb = zip.get('buildpack.json');
  if (!mb || mb.name !== 'buildpack.json') { err('PKG_NO_MANIFEST', '/', 'no buildpack.json at the root'); return out; }
  const raw = await guard(async () => parseJson(await read('buildpack.json'), 'buildpack.json', limits));
  if (!raw) return out;
  if (raw.format !== FORMAT) { err('PKG_FORMAT', 'buildpack.json/format', `format must be "${FORMAT}"`); return out; }
  const ver = typeof raw.version === 'string' ? raw.version.split('.').map(Number) : [];
  if (!(ver.length === 3 && ver[0] === 0 && ver[1] === 1)) { err('PKG_VERSION', 'buildpack.json/version', `version ${String(raw.version).slice(0, 20)} is not readable by a 0.1 reader`); return out; }
  if (!raw.claims || !Array.isArray(raw.claims.records) || !Array.isArray(raw.claims.not_verified)) err('CLAIMS_MISSING', 'buildpack.json/claims', 'claims must be {records: [...], not_verified: [...]}; write [] when there are none');
  for (const x of SCHEMAS.buildpack(raw)) if (!(x.where.startsWith('/claims') && errors.some((e) => e.code === 'CLAIMS_MISSING'))) err(x.code, `buildpack.json${x.where}`, x.message);
  if (errors.length) return out;
  out.manifest = raw;
  // files: listed == present, sizes and hashes
  const listed = new Map();
  for (const [i, f] of raw.files.entries()) {
    const w = `buildpack.json/files/${i}`;
    const nameOk = await guard(() => checkName(f.path, limits));
    if (!nameOk) continue;
    if (f.path === 'buildpack.json') { err('PKG_SELF', w, 'buildpack.json does not list itself'); continue; }
    if (listed.has(foldName(f.path))) { err('DUP_ID', w, `${f.path} listed twice`); continue; }
    listed.set(foldName(f.path), f);
    if (MEDIA[extOf(f.path)] !== f.media_type) err('PKG_MEDIA_TYPE', w, `${f.path} must be ${MEDIA[extOf(f.path)] || 'an allowed type'}`);
    const ent = zip.get(f.path);
    if (!ent) { err('PKG_MISSING_FILE', w, `${f.path} is listed but not in the archive`); continue; }
    if (ent.name !== f.path) { err('PKG_MISSING_FILE', w, `${f.path} differs from the entry name ${ent.name} in case or form`); continue; }
    if (ent.usize !== f.size) err('PKG_SIZE', w, `${f.path} is ${ent.usize} bytes, listed as ${f.size}`);
    const b = await guard(() => readEntry(zip, ent, ctx));
    if (b && (await sha256hex(b)) !== f.sha256) err('PKG_HASH', w, `${f.path}: SHA-256 does not match (corrupted or edited after packing)`);
  }
  for (const e of zip.entries) if (!e.dir && e.name !== 'buildpack.json' && !listed.has(foldName(e.name)) && ALLOWED_EXT.has(extOf(e.name))) err('PKG_UNLISTED', e.name, 'entry is not listed in buildpack.json files');
  // capabilities
  const caps = new Set(raw.capabilities);
  const need = (cap, file) => { if (caps.has(cap) && !listed.has(foldName(file))) err('PKG_CAPABILITY', 'buildpack.json/capabilities', `capability ${cap} needs ${file}`); };
  if (!caps.has('model')) err('PKG_CAPABILITY', 'buildpack.json/capabilities', 'every package has the model capability');
  need('model', 'model.json'); need('model', 'parts/parts.3mf'); need('print', 'plates.json'); need('assembly', 'assembly.json');
  if (caps.has('evidence') && !raw.claims.records.length) err('PKG_CAPABILITY', 'buildpack.json/capabilities', 'capability evidence needs at least one claims record');
  if (errors.length) return out;
  // model
  out.model = await json('model.json', 'model');
  const parts3 = await guard(async () => read3mf(await read('parts/parts.3mf'), { ...ctx, depth: 2, name: 'parts/parts.3mf' }));
  if (parts3) {
    const names = new Map();
    for (const o of parts3.objects.values()) if (o.name && o.verts) {
      if (names.has(o.name)) err('DUP_ID', 'parts/parts.3mf', `two mesh objects named ${o.name}`);
      names.set(o.name, o);
    }
    out.meshes = names;
    if (out.model) {
      const pids = new Set(out.model.parts.map((p) => p.id));
      for (const [k, o] of out.model.meshes.objects.entries()) {
        if (!names.has(o.object)) err('REF_MESH', `model.json/meshes/objects/${k}`, `parts/parts.3mf has no mesh object named ${o.object}`);
        if (!pids.has(o.part)) err('REF_PART', `model.json/meshes/objects/${k}`, `no part ${o.part}`);
      }
    }
  }
  // print
  if (caps.has('print')) {
    out.plates = await json('plates.json', 'plates');
    for (const [k, p] of (out.plates?.plates || []).entries()) {
      if (!listed.has(foldName(p.file))) { err('PKG_MISSING_FILE', `plates.json/plates/${k}/file`, `${p.file} is not in the package`); continue; }
      if (!out.plateFiles.has(p.file)) out.plateFiles.set(p.file, await guard(async () => read3mf(await read(p.file), { ...ctx, depth: 2, name: p.file })));
      const t3 = out.plateFiles.get(p.file);
      if (!t3) continue;
      const roots = new Set(t3.items.map((it) => it.objectid));
      const pids = new Set((out.model?.parts || []).map((x) => x.id));
      p.items.forEach((it, j) => {
        if (!roots.has(it.object)) err('REF_OBJECT', `plates.json/plates/${k}/items/${j}`, `${p.file} has no build item for object ${it.object}`);
        if (it.part && out.model && !pids.has(it.part)) err('REF_PART', `plates.json/plates/${k}/items/${j}`, `no part ${it.part}`);
      });
    }
  }
  // assembly
  if (caps.has('assembly')) {
    out.assembly = await json('assembly.json', 'assembly');
    if (out.assembly) checkAssembly(out.assembly, out.model, out.meshes, err, warn);
  }
  out.ok = errors.length === 0;
  return out;
}

/** the integrity fingerprint shown beside a package: first 16 hex of SHA-256(buildpack.json), in groups of four */
export async function fingerprint(manifestBytes) {
  const h = await sha256hex(manifestBytes);
  return { full: h, short: h.slice(0, 16).match(/.{4}/g).join('-') };
}

// ---------------------------------------------------------------------------------------------------------------------------------
// CLI (node only; a browser never reaches this branch)
const isMain = typeof process !== 'undefined' && Array.isArray(process.argv) && process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;
if (isMain) {
  const [file, flag] = process.argv.slice(2);
  if (!file) { console.error('usage: node validate.mjs <package.zip> [--json]'); process.exit(2); }
  const { readFileSync } = await import('node:fs');
  const { inflateRaw } = await import('./inflate-node.mjs');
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
