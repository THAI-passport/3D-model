# TODO (Opus): an open build package (parts, plates AND assembly instructions) and an installable viewer that opens it anywhere

Owner, Dec 21. Asked whether the viewer could become an installable app (PWA) that opens files you bring, then, after the first brief:
the viewer must not need an HTML page per model; not every file will have assembly or plates, and a bare `.3mf` / `.stl` / zip should
still open on the user's own device; the user may have to pick their own printer; **anything this repo generates must come out as the
printable files plus the viewer spec and everything else needed, in one zip that opens anywhere**; the package must **include assembly
instructions** and must be **modular, standalone and non-proprietary from day one ("perfect right out of the gate")** while working
very well with the data this repo produces. The owner invited push-back; the decisions below already include mine.

Read first: `docs/VIEWER.md` (architecture, `VPK1`, coordinates, `viewer.json` reference), `tools/viewer/schema/viewer.schema.json`,
`tools/viewer/AGENTS.md` (section 7 front-end rules), `tools/viewer/DESIGN.md`, `docs/BAMBU_3MF.md`, `docs/TODO_VIEWER_HIDE_PARTS.md`
(hide / fade / parts list: imported and packaged models get all of it), `docs/TODO_VIEWER_PERF_UI.md` (budgets). **Nothing in
`tools/viewer/` or in the format spec may name this project, a part or a dimension.** Any change under `js/` needs
`tools/viewer/bundle.sh` and `dist/` committed. CAD only: no package or import is ever "print-tested".

## 0. Decisions (read before the details)
1. **The format comes first, the app second.** Define an open, versioned **build package** (working name; Opus may rename), with a
   written spec, JSON Schemas, a validator, tiny example packages and conformance tests, *before* the PWA work. The viewer is then
   just one reader of it; anyone (a person, a script, another LLM) can write or read one without this repo.
2. **Data, never per-model HTML.** The viewer stays one generic engine. An LLM (or a person) writes the **spec** (JSON); schema and
   cross-reference checks catch mistakes at build time. Do not generate a bespoke HTML page per project.
3. **Open standards for everything canonical.** Container = ZIP. Text = UTF-8 JSON (RFC 8259) validated by JSON Schema 2020-12.
   Printable geometry = 3MF (the 3MF Consortium's open specification; Bambu Studio and every slicer read it). Part meshes = 3MF or
   binary STL (readers must support both; writers prefer 3MF: units and colours are explicit); glTF 2.0 (Khronos, ISO/IEC 12113)
   may be accepted as input. Our own `VPK1` mesh pack is **not canonical**: it stays an optional derived accelerator, declared in the
   package and ignorable. A reader that knows only the standards must be able to show everything.
4. **Layers (profiles), each useful alone.** A package declares which it has; the viewer shows a view only when its data exists.
   `model` (named meshes) < `print` (+ 3MF plates, printer, bed) < `assembly` (+ instances, poses, steps) < `evidence` (+ checks,
   provenance, what is and is not verified). A bare 3MF is `print`; a bare STL is `model`.
5. **Assembly instructions are in the package** (section 2.3), not an add-on, and the engine's current `viewer.json` is the starting
   point of that part of the format, generalised and cleaned of repo specifics.
6. **No print hours or grams for foreign files.** Our time model is calibrated per printer and flow. Packages made by this repo carry
   their numbers, flagged `calibrated: true` with the model and `+-10 %`; imports show only volume, size and plate fit.
7. **Licence is the owner's call.** The repo has no LICENSE file today (three.js is MIT, the fonts are OFL). Propose (spec text
   CC0 or CC-BY-4.0, code MIT or Apache-2.0), put the proposal in your first report, and **do not add a LICENSE without the
   owner's yes**. Until then write "licence: to be decided" in the spec header and keep every dependency permissive.

## 1. Where things live (modular, standalone)
```
docs/BUILDPACK_SPEC.md             the format, human-readable, versioned (spec 1.0), no repo names; normative words MUST / SHOULD
tools/buildpack/                   STANDALONE: imports nothing from tools/viewer or the repo's projects
  schema/*.schema.json             buildpack, parts, instances, steps, printer, evidence (one $id each, semver in the path)
  examples/                        3 tiny packages: a model-only STL; a print-only 3MF; a full toy assembly (3 parts, a screw, a drill op, an option, a disassembly)
  validate.py / validate.mjs       the same checks twice (schema + cross references + safe-expression parse), CLI: buildpack validate x.zip
  conformance/                     good and bad fixtures with the expected error codes; both validators must agree on all of them
  write.py                         tiny writer used by the repo exporter and by the examples
tools/viewer/js/core/buildpack.js  the browser READER (pure, node-testable), uses the schema, lazy-loaded
tools/build_viewer.py              the REPO exporter: turns viewer.json + the project's 3MFs + gates into a package (the only repo-specific code)
```
Rules: `tools/buildpack/` and the spec never mention a project; the viewer depends on the reader, never the other way; the exporter is
the only place that knows `viewer.json`, `export_parts.scad`, `build.conf`, `printers/*.conf`.

## 2. The format
### 2.1 Container and index
A `.zip` (stored or deflated), extension `.buildpack.zip` (and `.zip`). Root file `buildpack.json`:
`format` + `version` (semver; readers MUST ignore unknown fields, MAY warn; a major bump is a break), `title`, `generator`
(name, version, source commit if any), `created`, `layers` (`["model","print","assembly","evidence"]`), `licence` per file group,
`files` (path, media type, sha-256), `claims` (section 2.5), `printer` (2.4), `notes`. Paths relative, `/` separated, no `..`, no
absolute paths, no personal names. Extension keys start `x-`. Unzipping into any folder must give a usable tree.

### 2.2 Geometry
`parts/` holds one mesh per **part** (many instances reuse it): `parts.3mf` (one object per part, name = part id) or one STL per part.
`plates/` holds the print 3MFs exactly as the slicer should open them (a Bambu multi-plate 3MF stays byte-identical to what the repo
packaged; see `docs/BAMBU_3MF.md`). **Plate meshes are read from the plate 3MF, not stored again** (no duplicate of the 14 MB of plate
packs); the repo's round-trip gate proves the viewer's reading of the 3MF equals what `build_viewer.py` computes today.
Optional `accel/` (`VPK1` packs, crease edges) for fast first paint; a reader MAY ignore it.

### 2.3 Assembly instructions: what a build needs beyond final positions
Final poses alone answer "where does each part end up". A build also needs the following. Each row says what the engine's
`viewer.json` schema 2 already has, so the repo loses nothing; the spec generalises the names and drops repo coupling.

| Need | Why final positions are not enough | Today in `viewer.json` | In the package |
|---|---|---|---|
| Parts vs instances, quantities | one mesh, many placements; a bill of materials | `parts`, `instances` | `parts[]` (id, title, `kind: printed / hardware`, colour, quantity derived) and `instances[]` |
| Bought parts | no print file; the spec of what to buy | `kind: hardware`, `hardware` text on options | `hardware: { spec: "M3 x 12 socket head", standard?, qty }`; drawn translucent, tagged "not printed" |
| Final pose | where it ends up | `instances[].pose` + chains | pose as position (mm) + quaternion `[x,y,z,w]` or a chain of transforms |
| Pose provenance | how far to trust a position | `CAD / DERIVED / HARDWARE` | `provenance: designed / measured / derived / illustrative / hardware` and who derived it |
| Order and grouping | the sequence is design knowledge | `steps`, `stages`, `groups` | same: `stages[]`, `steps[]`, `groups` (sub-assemblies that move as one) |
| The motion, not the end | where a part comes from, which way it turns (a twist lock, a hinge) | `moves[].from`, `to`, `stagger`, `t`, `hideAfter` | same, plus an optional easing name |
| Parametric state | a tilt, a clearance, an angle that steps read | `controls`, `poses` with `vars`, expressions (`expr.js`) | `parameters[]` and a documented **safe expression grammar** (formal grammar, no calls but a fixed list, test vectors) |
| Work that is not a rigid move | drilling, trimming, inserting, a callout | `ops` (`drill`, `callout`, ...) | `operations[]` with a registry of types; unknown types are shown as text, never executed |
| After-print work | stand apart from assembly | `stages.kind: post_print`, `optional` | `phase: assembly / post_print` |
| Variants and options | one design, a screw or no screw | `options`, step `option`, `modes` | `options[]` (id, label, default, hardware) and `when` on steps/instances |
| Reversal | taking it apart | `disassembly`, step `undo` | `disassembly[]` with `undo: <step id>` reversed automatically |
| Words for a person | the instruction itself | `title`, `text`, `warn`, `src` | `title`, `text`, `warning`, `source`, optional `lang` (room for translations) |
| What is needed per step | tools, hardware, time | not present | **new, optional:** `needs: { tools[], hardware[], minutes? }` |
| Where to look | each step frames its parts | `camera.focus/az/el/zoom` | `camera` as a hint, not a requirement |
| Honesty per step | what was checked | `verified`, `notVerified`, `derived` | `evidence` per step: `verified[]`, `not_verified[]` |

Not carried over, because they are repo-specific: `vp` / `vk` (indices into one SCAD file), `export_scad`, `export_defs`. The package refers to
a mesh by `mesh: "<part id>"`; the exporter does the mapping. The repo's `viewer.json` stays the authoring source for this project and
**is also copied into the package** under `source/` for anyone who wants to regenerate it.

### 2.4 Printer and bed
`printer: { id?, name, bed: [w, d, h] mm, origin: "corner" | "centre", nozzle?, source: "slicer-file" | "chosen" | "unknown" }`.
Repo packages fill it from `printers/<id>.conf`. A Bambu 3MF names its printer and `printable_area`, so it is detected
(`source: slicer-file`). Everything else is **asked**: a printer picker with a short list (generated from data, not hard-coded in JS)
plus width / depth / height and origin; the choice is remembered, shown in the header, and changeable. Never assume a bed
silently; without one, show "bed unknown" and no margin warnings.

### 2.5 Evidence and claims
`claims.verified[]` and `claims.not_verified[]` are **required strings** (an empty list is allowed, a missing key is a validation
error), so a package cannot imply a fit or print test by silence. `claims.printed_and_tested` is `false` unless a named person set it.
`checks[]` carries the gates' results (`pass / known / fail`, numbers with units, the reason for a `known`). The viewer shows
**unchecked** whenever a package has no evidence layer, and **never** PASS for checks it did not run.

## 3. Producers
- **This repo (mandatory, owner's rule):** `tools/pipeline.sh projects/<p> package` writes, for every package in `AUTOPACK` and
  `PACKAGES`, `<name>.buildpack.zip` beside the 3MF: the plate 3MF(s), `parts`, the compiled assembly (from the current viewer data),
  `source/viewer.json`, `ASSEMBLY.md`, the printer block, claims and checks. Because the viewer build takes ~17 min with its gates, the
  package stage **reuses the current viewer data and records its build id and the design hash**; if they do not match the design it
  still writes the package but marks it `stale: true` and the pipeline prints a loud warning (a release needs the `viewer` stage).
- A project with no `viewer.json` still gets a `print` + `model` package from its 3MF and part list (the one-shot flow scaffolds a starter
  spec with `build_viewer.py --init` so assembly can be added later). Capabilities, not all-or-nothing.
- **Repo policy:** `exports/` are committed forever; do not commit a zip per package by reflex. Commit the zip for packages the owner
  releases (a flag or a list in `build.conf`), generate the rest on demand, and say the size cost in the commit message.
- **Third parties and LLMs:** `docs/BUILDPACK_SPEC.md` plus `examples/` plus `validate` are enough to author one. Add a one-page recipe
  to `tools/viewer/AGENTS.md`: "from a 3MF and a sentence, write the spec" (this replaces the earlier idea of an auto-generated
  assembly). **Fallback for a bare file:** an auto "illustrative" assembly (parts fly in from outside, ordered by a stated rule)
  is allowed only if every instance and step is tagged `illustrative` and the page says the order is not design knowledge.

## 4. Consumers: the viewer as an installable app (phases; each ships and is committed alone)
### P0. The format
Spec, schemas, examples, validators (Python and JS agree on every conformance fixture, positive and negative), the repo exporter,
the `package` stage change, `docs/VIEWER.md` and `AGENTS.md` updates. Positive controls: a package with a dangling reference, a bad
hash, a path with `..`, a missing `claims.not_verified`, an unknown major version, an expression with a call outside the list must each
fail with its own error code. Round trip: package -> reader -> the same plates, parts and steps the viewer shows today from the data folder.
### P1. Installable and offline
`manifest.webmanifest` (relative `start_url` and `scope`; colours equal to the sheet tokens, kept in step by a test; icons 192 / 512 /
maskable drawn in the Blueprint style, SVG source in `tools/viewer/icons/`), `apple-touch-icon`; hand-written `sw.js` (no Workbox, no
npm): precache the app shell under a name from `dist/BUILD.json`, cache data cache-first keyed by data build id (share the existing
`viewer-<id>` cache), network-first for `index.json`, works with renamed `.pack.txt` packs and hosts that serve no `.gz`. Updates
without a browser pop-up: a toast or `<dialog>` "A new version is ready. Reload"; `skipWaiting` only after the tap. Offline chip in the
header, "Keep for offline" with a progress line, an Install entry (Chromium `beforeinstallprompt`; on iPhone the help dialog says
"Share, Add to Home Screen"). Tests: precache list equals the files, URLs relative, manifest parses, cache name changes with the bundle.
### P2. Open a package you bring
**Open file** button and drag and drop (`.zip`); a small zip reader in the browser (central directory + `DecompressionStream
('deflate-raw')`, no library); a data root `idb://<id>` next to the existing `?data=` / `./data` / `../../projects` candidates, so
`data.js` needs a seam, not a fork. **My files** (IndexedDB): name, date, size, layers, Open / Rename / Remove, storage used, persistent
storage request, quota errors that say what to remove. PWA: `file_handlers` + `launch_handler` (Chromium desktop, Android) and
`share_target` (Android); iPhone has neither and uses the picker; say so plainly in the help. Verify `sha-256` of every file read;
show `stale` and `licence` in the package card.
### P3. Open a bare `.3mf`, `.stl` or `.zip` of them
A 3MF reader (pure module, node-testable, own lazy chunk): zip -> `3D/3dmodel.model` -> objects, build items, `components` with
`p:path`, per-item transform (`v' = v·M + t`), `Metadata/model_settings.config` (names, plates), `project_settings.config`
(`printable_area`, printer), plate grid from `docs/BAMBU_3MF.md`; non-Bambu 3MFs and STLs become one plate and ask for the printer
(2.4). Binary and ASCII STL, mm. Crease edges and hashing in a **Web Worker**; keep a phone responsive on the owner's 3.5 MB, 60-object
`a2l_kit_first.3mf` (the acceptance file; the importer must flag its stray `Text` object). Views: Plates (with the layer simulation) and
a Model view (parts list, hide / fade / isolate / section / explode by object centre). No Assembly tab: say "No assembly steps in this
file" and link to how to add them (section 3). An **Imported file** card replaces Checks: what was read, what was assumed, warnings
(object outside the bed, empty or non-manifold mesh, an object that is not a part, overlaps on a plate), and "Not checked by this viewer:
fit, strength, printability. CAD only."
**Gate with a positive control:** importing the repo's own packaged 3MF reproduces what the exporter stored for it (same objects per
plate, same plate-local positions within 0.01 mm); break one transform and see it fail. Synthetic tests: truncated zip, zip bomb,
`components` cycle, STL with NaN, 3MF with no plates, wrong extension. Each must give a message, never a hang or a blank page.
### P4. Assembly for files that have none
Open a bare 3MF **and** a spec file together (`spec.json` per section 2.3, mesh by object name; the validator and the viewer's structural
check must agree). Everything built this way is tagged **unchecked in the browser**: overlap, containment and derived-pose gates need
OpenSCAD and Python and are never shown as PASS here. The illustrative fallback in section 3 lives here.
### P5. Polish
Open-with from the OS, remember the last file, "Save as package" for an imported model (adds the layers it has), an optional
single-file `viewer.html` export with a package inlined (**not verified**: a double-clicked local page cannot `fetch`; this works only if
data is inlined, and how phones open a local HTML file is untested), share link caveat (a link cannot carry a local file).

## 5. Constraints on everything
- **Local only.** A file the user opens never leaves the device: no upload, no analytics, no third-party host. Say it in the open dialog.
- **Untrusted input:** cap entry count, per-entry and total uncompressed size, refuse `..` and absolute paths, check hashes, never
  `innerHTML` a name from a file (the `h()` helper uses text nodes), evaluate nothing but the safe expression grammar, show unknown
  operation types as text.
- **Front-end rules** (AGENTS.md section 7): no emoji, no `alert / confirm / prompt`, tokens only, keyboard first, 44 px targets,
  loading / empty / error / full states for every new region. Errors say what broke and what to do, next to where it happened.
- **Budgets:** first-load size and time in `docs/TODO_VIEWER_PERF_UI.md` must not regress; the reader and importers are lazy chunks.
- **Hosting:** a manifest and service worker need HTTPS or `localhost` and a covering scope; `tools/viewer.sh` is enough to develop.
  **Find out** whether the private claude.ai artifact page allows them and report; do not assume. A public host (for example GitHub
  Pages) is the owner's decision: write the steps in `docs/VIEWER.md`, do not turn it on.
- The built-in projects behave exactly as today; the 37 viewer tests stay green.

## 6. Done means
- P0 first, then P1 and P2 at least; P3 if you can. Each phase is its own commit pushed to `main` (no PR), with tests,
  `tools/viewer/bundle.sh` and `dist/` committed, `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` green, `tools/selftest.sh`
  when anything under `tools/` changed (add a package gate to it: a template project must produce a package that validates).
- `docs/BUILDPACK_SPEC.md` is complete enough that someone with no knowledge of this repo can write a valid package from it and the
  examples alone; say in the report that you tested that claim (for example with a fresh subagent that only sees the spec).
- Report **verified** (validators agree on all fixtures, the round trip, DevTools offline run at 390 / 820 / 1440 px) and **not
  verified** (no real iPhone or Android share, no hosted-origin test if you had none, no print test of anything).
