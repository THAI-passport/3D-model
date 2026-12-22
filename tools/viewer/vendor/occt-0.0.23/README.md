# CAD engine

`occt-import-js` 0.0.23 (npm, sha512 `RFfYQXYFX5C1mB1Aywm0ShcUKzXOr/VzTnlzhBSDJOR6YCAPt1HYCzeXWg1vwwjn/cUxwqRNhhtf1dlewoZYCQ==`), by Viktor
Kovacs: Open CASCADE Technology built to WebAssembly. Both are LGPL-2.1 (Open CASCADE with its exception): `license.*.txt`.
Source: https://github.com/kovacsv/occt-import-js and https://dev.opencascade.org.

- `occt-import-js.wasm` is the published file, unchanged. `occt-import-js.mjs` is the published script changed by `make_module.py` (an
  `export default`, and two glue functions written out instead of built with `new Function`). Both stay separate files, so anyone can put
  their own build in their place.
- Only `js/workers/import.worker.js` loads it, and only when a CAD file is opened. It needs `'wasm-unsafe-eval'` in the worker's own
  Content-Security-Policy (`site/public/_headers`); the pages do not have it.
- A new version gets a new folder name: these files are cached for a year. Change `ENGINE` in `import.worker.js`, and `site/` finds the rest.
