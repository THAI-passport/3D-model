# tools/buildpack: the open build package format (spec 0.1.0)

Standalone: nothing here imports from `tools/viewer/` or from any project. The format is described in `docs/BUILDPACK_SPEC.md`.

| File | What |
|---|---|
| `schema/0.1.0/*.schema.json` | JSON Schema 2020-12 for `buildpack.json`, `model.json`, `plates.json`, `assembly.json` |
| `validate.mjs` | THE reference validator. `node tools/buildpack/validate.mjs x.buildpack.zip [--json]`: exit 0 valid, 1 invalid |
| `limits.mjs` | every numeric cap in one place (shared with the browser reader, ticket B) |
| `zip.mjs`, `xml.mjs`, `threemf.mjs`, `json.mjs`, `names.mjs`, `crc32.mjs` | strict readers for hostile input (pure ES modules) |
| `schema.mjs` | the JSON Schema subset the validator needs (refuses any keyword it does not implement) |
| `importer.mjs` | `importBytes(bytes, name, {inflateRaw})`: what the viewer's import worker runs (package, bare 3MF, STL, plain zip). A bare file may use ZIP64, any 3MF unit and stray bytes after a binary STL; a package may not use ZIP64 |
| `formats.mjs` | every file type that opens, how its bytes are recognised, and what to tell someone with a type that does not |
| `meshfiles.mjs`, `scan.mjs` | OBJ, PLY, OFF, AMF and glTF readers; numbers read straight from bytes |
| `cad.mjs` | STEP, IGES, BREP and FreeCAD through the Open CASCADE engine that the caller hands in (`cad()`; `tools/viewer/vendor/occt-*`) |
| `stl.mjs`, `mesh.mjs`, `bambu.mjs` | STL reader (byte-streamed ASCII), weld + crease edges with numeric keys, best-effort Bambu plate / printer adapter |
| `cli.mjs` | the command line behind `node validate.mjs x.zip` (node only, never bundled) |
| `player.mjs` | the reference evaluation of `assembly.json`: which steps play and where everything is at time T |
| `inflate-node.mjs` | node's inflate for `readEntry`; a browser worker passes its own |
| `write.py` | a small writer (Python standard library only): zip, core 3MF, manifest with hashes |
| `examples/` | `model_only`, `print_only`, `toy_assembly` packages + `make_examples.py` |
| `conformance/` | `good/` and `bad/` packages, `expected.json` (the error code each bad one must give), `make_fixtures.py` |
| `test/buildpack.test.mjs`, `test/import.test.mjs`, `test/models.test.mjs`, `test/mesh.test.mjs` | `node --test tools/buildpack/test/*.test.mjs` (also run by `tools/selftest.sh`) |
| `conformance/import/`, `expected_import.json` | bare 3MF / STL / zip files a person might open, with the result the importer must give |
| `conformance/models/`, `expected_models.json` | every other file type, with the size, volume, parts and names it must give; `make_models.py` (its CAD files need `cadquery-ocp`) |

In the browser the same importer runs inside `tools/viewer/js/workers/import.worker.js` (bundled to `tools/viewer/dist/import.worker.js`);
`tools/viewer/test/browser_import.mjs` runs every fixture there (`CHROME_PATH=... PUPPETEER=.../puppeteer-core`).

The repo's own exporter is outside this folder: `tools/export_buildpack.py` (+ `tools/buildpack_assembly.mjs`, which reuses the viewer's
motion maths) and its round-trip test `tools/test_buildpack_roundtrip.mjs`.

## From a 3MF and a sentence to a package (recipe for a person or an LLM)

1. Put the meshes in `parts/parts.3mf` (core 3MF, one named object per part) and list them in `model.json`.
2. A slicer project goes under `plates/` unchanged; describe its plates in `plates.json` (plate-local transforms).
3. Turn the sentence ("lay the base, stand the post, screw it down, swing the lid on") into `assembly.json`: one instance per placed
   copy, one step per sentence, each motion bringing its instance from an `offset` to the zero key; a turn uses `axis` + `pivot` +
   `degrees`; anything the person tilts is a group with a controlled pose (samples) and a control.
4. Fill `claims` honestly (`not_verified` may not be missing), then `python3 -c "from write import Package ..."` or zip it yourself.
5. Run the validator until it says VALID. `examples/make_examples.py` does all of this for a toy.

Regenerate the examples and fixtures after a format change: `python3 examples/make_examples.py && python3 conformance/make_fixtures.py`.
