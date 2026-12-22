// occt-node.mjs - the CAD engine in node, for tests: the same files the browser worker loads.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../viewer/vendor/occt-0.0.23');
let engine = null;
export const cad = () => (engine ||= (async () => {
  globalThis.require ??= createRequire(import.meta.url); globalThis.__dirname ??= dir;      // the script asks for them when it sees node
  const { default: make } = await import(path.join(dir, 'occt-import-js.mjs'));
  return make({ wasmBinary: fs.readFileSync(path.join(dir, 'occt-import-js.wasm')), print() {}, printErr() {} });
})());
