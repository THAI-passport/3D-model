# TODO (Opus): an open build package (parts, plates AND assembly instructions) and an installable viewer that opens it anywhere, safely

Owner, Dec 21. Asked whether the viewer could become an installable app (PWA) that opens files you bring. Then: no HTML page per model;
not every file will have assembly or plates, and a bare `.3mf` / `.stl` / zip should still open on the user's own device; the user may
have to pick their own printer; **anything this repo generates must come out as the printable files plus the viewer spec and everything
else needed, in one zip that opens anywhere**; the package must **include assembly instructions** and be **modular, standalone and
non-proprietary from day one** while working very well with this repo's data. Then (security): **a zip or file the user brings may be
hostile; design the defences in from the first commit, not later.**

Revision 3 (Dec 21) folds in two rounds of outside review (Gemini). Section 0.2 lists what was accepted, changed or declined and why, per round.
**You may push back on anything in this brief, including the owner's wishes and my corrections to the review.** If you disagree, say so in
your first report with a reason and a smaller alternative; do not silently build something different, and do not silently skip a
requirement. Where this brief says "default", you may change the value if you justify it.

Read first: `docs/VIEWER.md` (architecture, `VPK1`, coordinates, `viewer.json` reference), `tools/viewer/schema/viewer.schema.json`,
`tools/viewer/AGENTS.md` (section 7 front-end rules), `tools/viewer/DESIGN.md`, `docs/BAMBU_3MF.md`, `docs/TODO_VIEWER_HIDE_PARTS.md`
(hide / fade / parts list: imported and packaged models get all of it), `docs/TODO_VIEWER_PERF_UI.md` (budgets). **Nothing in
`tools/viewer/` or in the format spec may name this project, a part or a dimension.** Any change under `js/` needs `tools/viewer/bundle.sh`
and `dist/` committed. CAD only: no package or import is ever "print-tested".

## 0. Decisions

### 0.1 Decided (the owner can still overrule; you can argue)
1. **The format comes first, the app second.** An open, versioned **build package** (working name; rename if you have a better one) with a
   written spec, JSON Schemas, one reference validator, tiny example packages and conformance fixtures, *before* the PWA work. The viewer
   is one reader of it; anyone (a person, a script, another LLM) can write or read a package without this repo.
2. **Data, never per-model HTML.** The viewer stays one generic engine. An LLM or a person writes the **spec** (JSON); the schema and the
   cross-reference checks catch mistakes at build time.
3. **Open standards for everything canonical.** Container = ZIP. Text = UTF-8 JSON validated by JSON Schema 2020-12. Printable geometry
   and part meshes = **3MF** (core spec; see 2.2). Our `VPK1` mesh pack is **not canonical**: an optional derived accelerator, declared in
   the package, ignorable. **Do not cite a standard's number or year in the spec until you have checked it** (an unverified "ISO/IEC ..."
   claim in the review is not relied on here). **No `.vpk` and no `.png` inside a 0.1.0 package** (round 2: each is another untrusted decoder; thumbnails and the accelerator can return later with their own caps).
4. **Capabilities, not a ladder.** A package declares `capabilities`; each of `print`, `assembly` and `evidence` requires only `model`.
   The viewer shows a view only when its data exists. A bare 3MF is `model` + `print`; a bare STL is `model`.
5. **Assembly instructions are part of the package** (2.3).
6. **No print hours or grams for foreign files.** Packages made by this repo carry their numbers, flagged `calibrated: true` with the
   model and `+-10 %`; imports show only volume, size and plate fit.
7. **Licence is undecided and stays undecided.** Do not propose, choose or add one. The `licence` field is optional and may be
   `"UNDECIDED"`; the repo's own packages must validate with it. Keep every dependency permissive (zero is the target).
8. **Host: Cloudflare, static only, no backend.** The owner's target is a PWA hosted on Cloudflare (Pages or Workers static assets).
   Build for that: static files plus a `_headers` file (CSP and friends; **verify** the exact mechanism in Cloudflare's current docs,
   do not trust memory). **No server code, no database (D1, KV, R2), no analytics, no upload endpoint**: the "a file you open never leaves
   your device" promise is simplest to keep, and to prove, if no server can receive anything. **Deploying is the owner's call**: prepare
   the headers file, a `docs/VIEWER.md` hosting section and a deploy checklist; do not create a Cloudflare project or publish.
9. **Repo policy:** `exports/` are committed forever; commit a package zip only for packages the owner releases (a list in `build.conf`),
   generate the rest on demand, and state the size in the commit message.

### 0.2 The review round: accepted, changed, declined
| Review point | Verdict | Why |
|---|---|---|
| Harden untrusted input: streaming byte caps, CRC, nested depth, CSP, Worker isolation | **Accepted**, expanded in section S | The first draft capped header-declared sizes, which an attacker controls. |
| Cut the expression grammar from the package | **Accepted for the package**; kept in the authoring spec | The main project's spec has 67 arithmetic strings and **none call a function**; the package resolves constants and binds controls with `{var, scale, offset}`. The authoring `viewer.json` keeps `expr.js` (other designs may use trig). A non-affine control becomes sampled keys. |
| Cut `viewer.html` single-file export | **Accepted (deferred)** | Inline data needs inline script, which fights the CSP, and it trains people to open `.html` files from others. Revisit only with a design that keeps `script-src 'self'`. |
| One validator, not two | **Changed** | One **normative** reference validator in JS (it is the code the viewer runs). Python gets a schema-only check (`jsonschema`) and shells out to node for the full check when node exists. See 0.3 for node. |
| Cut glTF; parts are 3MF only inside a package; STL only as a bare-file import | **Accepted** | Fewer parsers on the attack surface and fewer things to keep in step. |
| "Not stored twice" was wrong | **Accepted, reworded** | What is not duplicated is the 14 MB of **plate mesh packs**. `parts.3mf` holds one mesh per part (small); plates hold N copies. The package carries a normalised `plates.json` so a reader does not need Bambu's private XML; the slicer 3MFs stay byte-identical. |
| Orthogonal capabilities, right-handed Z-up mm, one canonical resting pose, spec `0.1.0` | **Accepted** | One project is not enough to call a format 1.0. |
| Structured evidence; hashes are integrity not authenticity; licence optional | **Accepted** | See 2.5. |
| Gate the PWA on a real host; separate caches; iOS storage guidance; defer `file_handlers` / `share_target` | **Accepted** | Host is now Cloudflare (0.1.8); the rest is in ticket C. |
| Boot-loop sentinel for "remember the last file" | **Changed: cut the feature instead** | A recent-files list that the user clicks has no boot loop. Never auto-open an imported file at launch. |
| Web Worker for all untrusted parsing; no `DOMParser` | **Accepted** | `DOMParser` does not exist in workers or node. Section S.4. |
| Split the brief into tickets; defer P4 and most of P5 | **Accepted** | Section 1. |
| Add printer fields (shape, margin, keepouts) | **Accepted, optional fields** | Fill only what is known; never invent a keepout. |
| "Sandboxed artifact iframes block service workers" | **Not relied on** | Unverified, and moot: the host is Cloudflare. |
| Gemini did not see `?data=<url>` | **My addition** | Today the viewer loads data from any URL in the query string: a shared link could make it fetch from, and leak the user's IP to, an attacker's host. Section S.2. |

#### Round 2 (Dec 21): checked against the repo before acting
| Review point | Verdict | Evidence / reason |
|---|---|---|
| `script-src 'self'` breaks the loader: `index.html` unpacks `dist/app.js.gz` into a `Blob` and `import()`s a `blob:` URL | **Accepted, confirmed** | Read in `tools/viewer/index.html` lines 81-103. Production loads `./dist/app.js` as an external `<script type="module" src>`; no inline script, no `blob:`, no CSP hashes. The data `.gz` packs are fetched and unpacked as bytes, which a CSP does not touch. Cloudflare compresses on the wire, so the `.gz` bundle is not needed there. |
| `require-trusted-types-for` would break `icon()` and workers | **Accepted** | Drop it from the baseline; build `icon()` with `createElementNS`. Revisit Trusted Types later with a tested policy. |
| `?data=` gated by `?dev` is bypassable | **Accepted** (my S.2 wording was wrong) | Gate on `location.hostname` only, never on a query flag. |
| ZIP reader would reject real 3MFs (bit-3 data descriptors, directory entries) | **Accepted, confirmed on the owner's files** | Studio-saved `a2l_kit_first.3mf`, `a2l_bezel.3mf`, `print_a2l.3mf`, `print_a2l_next.3mf`: bit 3 set on **every** entry (81 of 81 in the first); no directory entries, no ZIP64 extra fields. The repo's own Python-written 3MFs have no bit 3 and mode `0x180`. A literal "no unaccounted gaps" would reject the owner's own files. |
| Cross-file `p:path` cycles and traversal | **Accepted, confirmed real** | `a2l_kit_first.3mf` has 60 `p:path` references. |
| `.vpk` and `.png` bypass the byte counter | **Accepted: cut both from 0.1.0 packages** | `pack.js` and `data.js` use `DecompressionStream('gzip')` on the main thread; that path stays for same-origin built-in data only. |
| Instanced-triangle GPU bomb, JSON heap amplification, progress flood | **Accepted** | New caps in S.3. One change: after `JSON.parse` (in the worker, size-capped) walk the result with depth and key-count caps, instead of a hand-written pre-parse scanner (a scanner is more code to get wrong). |
| Absolute keyframes in the parent group frame | **Accepted with a correction** | The repo's moves are offsets and `rot` is **interpolated as an angle about a pivot** (`docs/VIEWER.md` 3.2: a part swings on a circle). Position lerp + quaternion slerp gives a straight chord, not an arc. So a move needs an `arc` form (axis, pivot, degrees) or exporter-sampled keys; see 2.3. |
| One package = one resolved mode; hard-fail a release without node | **Accepted** | Section 3. |
| Split ticket B into B1 (worker and parsers, no UI) and B2 (UI) | **Accepted** | Section 1. |
| Fingerprint length and round-trip parity assertions | **Accepted** | 2.5 and section 6. |

### 0.3 Open questions (answer in your first report or mark "not decided")
- **Node in the pipeline.** `tools/pipeline.sh` already runs node only if found (`command -v node`, else "viewer tests skipped"), and on the
  owner's Mac node is not on the default PATH (`~/tools/node/bin`). Preliminary: add a tiny `tools/node.sh` finder like `tools/scad.sh`; the
  `package` stage runs the validator through it; **if node is missing a development run still writes the package but marks it UNVALIDATED, loudly; `tools/selftest.sh` and any package flagged for release in `build.conf` fail (exit 1) instead, so an unvalidated zip never reaches git.** Not decided by the owner; this is the recommendation.
- **Who authors packages.** Preliminary: this repo's agents write SCAD + `viewer.json` and the exporter compiles the package; outsiders
  (people or LLMs) may write a package directly from the spec and examples and use the validator as the gate. Whether we ship a
  small authoring CLI beyond `write.*` is not decided.
- **Device testing.** The owner uses a phone for demos; the OS and whether an iPhone and an Android phone are both available is not
  recorded. Anything touch- or install-related is reported as not verified on a real device unless you can test on one.
- **Cloudflare product (Pages or Workers static assets), production domain, account**: not decided; owner action. Ticket C must verify `_headers` behaviour for the one product chosen, so name it before ticket C starts.
- **Licence**: not decided on purpose.

## 1. Tickets (each is its own agent pass and its own commits; A and the hide/fade brief can run in parallel)
| Ticket | Scope | Depends on | Status |
|---|---|---|---|
| **A** | Format 0.1.0: spec, schemas, one JS validator, conformance fixtures, examples, the repo exporter, the `package` stage emitting a zip | nothing | **done Dec 21** (report at the end) |
| **B1** | Worker + zip/3MF/STL parsers + `limits.mjs` + the S.7 adversarial harness in node and in a browser worker; **no UI** | A | **done Dec 21**: `buildpack/importer.mjs`, `js/workers/import.worker.js`, `js/core/importer.js`, `test/browser_import.mjs` (94 checks green in headless Chromium) |
| **B2** | UI: Open / drag and drop, `idb://` data root, My files, printer picker, Model view, Imported-file card, the production `index.html` (no inline script, no `blob:`), CSP header test | B1 | **done Dec 21**: `js/core/imported.js`, `js/core/files.js`, `js/ui/import.js`, strict `index.html` (+ `dev.html`), `test/browser_csp.mjs` (report at the end) |
| **C** | Installable and offline: manifest, service worker, update toast, Cloudflare `_headers`, iOS guidance | host product named (0.3), B2 optional | after B2, or alongside it. Host decided Dec 21: Cloudflare Workers Static Assets at **vywr.app** (`site/`, `docs/ASTRO_SITE.md`); `_headers` exists; manifest and service worker still to do (phase P3 of `docs/VYWR_SITE_DESIGN_PLAN.md`) |
| deferred | assembly for files that have none (bare 3MF + `spec.json`, illustrative fallback), `file_handlers`, `launch_handler`, `share_target`, "Save as package", single-file `viewer.html` | A, B | later milestone |

`docs/TODO_VIEWER_HIDE_PARTS.md` touches `tools/viewer/js/` and `dist/`; ticket A touches `tools/buildpack/`, `tools/build_viewer.py`,
`tools/pipeline.sh`, `docs/`. They do not overlap. **Ticket A and the hide/fade brief can start now, in parallel.** B1, B2 and C touch `js/` and `dist/`: never run them at the same time as the hide/fade work or as each other.

## 2. The format (ticket A)
### 2.1 Layout of the code (modular, standalone)
```
docs/BUILDPACK_SPEC.md             the format, human-readable, versioned (spec 0.1.0), no repo names; MUST / SHOULD; includes "Security considerations"
tools/buildpack/                   STANDALONE: imports nothing from tools/viewer or from any project
  schema/*.schema.json             one $id each, semver in the path
  examples/                        3 tiny packages: a model-only; a print-only 3MF; a full toy assembly (3 parts, a screw, a drill op, an option, a disassembly)
  validate.mjs                     THE reference validator (schema + cross references + path rules + limits); CLI: node validate.mjs x.zip ; pure, no DOM
  limits.mjs                       the numeric caps (section S.3) in one file, shared by the validator, the worker and the tests
  conformance/                     good and bad fixtures with the expected error codes (including the adversarial ones in S.7)
  write.py                         tiny writer used by the repo exporter and the examples (never uses extractall; safe names only)
tools/viewer/js/core/buildpack.js  the browser READER (pure, node-testable), lazy-loaded; imports validate.mjs and limits.mjs
tools/build_viewer.py              the REPO exporter: viewer.json + the project's 3MFs + gates -> package (the only repo-specific code)
```
Python: a schema-only check through `jsonschema` (already optional in `build_viewer.py`), and it calls `validate.mjs` through node when
available. No second implementation of the cross-reference rules.

### 2.2 Container and geometry
Extension `.buildpack.zip` (also plain `.zip`). Root file `buildpack.json`: `format`, `version` (`0.1.0`; readers MUST ignore unknown
fields but never copy them into behaviour; a major bump is a break), `title`, `generator` (name, version, source commit if any),
`created`, `capabilities` (array: `model`, `print`, `assembly`, `evidence`), `licence` (optional; `"UNDECIDED"` allowed), `files` (path,
media type, sha-256, size), `claims` (2.5), `printer` (2.4), `notes`. Extension keys start `x-` and never change behaviour.
**Allowed entries only**: `buildpack.json`, `*.json`, `*.3mf`, `*.md`, `*.txt`. Anything else (`.html`, `.js`, `.mjs`,
`.svg`, `.wasm`, `.scad`, executables, scripts) is an error in the validator and is never read by the viewer.
**Coordinates: right-handed, Z up, millimetres, everywhere in the format.** A viewer that wants Y-up converts internally.
- `parts/parts.3mf`: one object per **part** (object name = part id); many instances reuse it. **3MF is the only part format in a package**
  (a bare STL is accepted only as a foreign import by the viewer, ticket B).
- `plates/*.3mf`: the print 3MFs exactly as the slicer should open them (a Bambu multi-plate 3MF stays byte-identical to what the repo
  packages; `docs/BAMBU_3MF.md`).
- `plates.json`: a **normalised** table: plate index, bed, and per item the 3MF object id, part id, plate-local transform, bbox, volume. A reader
  of a package uses this and does **not** need Bambu's `Metadata/*.config`. Reading Bambu's private metadata is a **best-effort foreign-import
  adapter** (ticket B) that degrades to the 3MF core `<build><item>` placements (one plate and a warning) whenever the file is not Bambu's
  or Bambu changes its layout.
- Size honesty: `parts.3mf` (one mesh per part) and the plate 3MFs (N copies) overlap in content. What the package avoids is the extra plate
  mesh packs. Say it that way in the spec.

### 2.3 Assembly instructions: what a build needs beyond final positions
Final poses answer "where does each part end up". A build also needs the following. Each row says what the authoring `viewer.json`
(schema 2) already has, so the repo loses nothing; the package generalises the names and drops repo coupling.

| Need | Why final positions are not enough | Today in `viewer.json` | In the package |
|---|---|---|---|
| Parts vs instances, quantities | one mesh, many placements; a bill of materials | `parts`, `instances` | `parts[]` (id, title, `kind: printed / hardware`, colour) and `instances[]` |
| Bought parts | no print file; what to buy | `kind: hardware`, `hardware` text on options | `hardware: { spec: "M3 x 12 socket head", standard?, qty }`; drawn translucent, tagged "not printed" |
| Final (resting) pose | where it ends up | `instances[].pose` + chains | **one form only**: `position: [x,y,z]` mm + `quaternion: [x,y,z,w]` unit, right-handed. All static constants are resolved to finite numbers at export time |
| Pose provenance | how far to trust a position | `CAD / DERIVED / HARDWARE` | `provenance: designed / measured / derived / illustrative / hardware` |
| Order and grouping | the sequence is design knowledge | `steps`, `stages`, `groups` | `stages[]`, `steps[]`, `groups` (sub-assemblies that move as one) |
| The motion, not the end | where a part comes from, which way it turns | `moves[].from`, `to`, `stagger`, `t`, `hideAfter` | **Frame:** part meshes in `parts.3mf` are in local part coordinates; a resting pose places an instance in its parent `group` frame (world frame if ungrouped); every keyframe stores an **absolute** position + quaternion in that same frame, never an implicit delta, and the last one is the resting pose (the exporter converts `viewer.json`'s `dp` / `rot` deltas). **Arcs:** the repo interpolates `rot` as an angle about a pivot, which lerp + slerp cannot reproduce (a chord, not a swing). A move is therefore either `linear` (lerp + slerp) or `arc: { axis, pivot, degrees }` (with an optional linear offset), or exporter-sampled keys at most 5 degrees apart. Push back if you find a smaller way. Optional easing name |
| Controlled state | a tilt or angle the user drags and steps read | `controls`, `poses` with `vars`, expressions | `controls[]` with `bindings`: a transform channel plus `{ "var": "tilt", "scale": 1, "offset": 90 }` (affine). A non-affine dependence is stored as **sampled keys** `[[value, position, quaternion], ...]` bound to one control variable, with strictly increasing finite `value`s, clamped outside the control's `[min, max]`, linear / slerp between samples. **No expression strings, no function calls in the package.** Ordered transform arrays exist only for controlled joints, with the composition order written out (index 0 applies first) |
| Work that is not a rigid move | drilling, trimming, inserting, a callout | `ops` (`drill`, `callout`) | `operations[]` with a registry of types; **unknown types are shown as text and never executed**. An op names the **group** it belongs to (optional, as today; an op with no group is always shown) |
| After-print work | stands apart from assembly | `stages.kind: post_print`, `optional` | `phase: assembly / post_print` |
| Variants and options | one design, a screw or no screw | `options`, step `option`, `modes` | `options[]` (id, label, default, hardware) and `when` on steps / instances |
| Reversal | taking it apart | `disassembly`, step `undo` | `disassembly[]` with `undo: <step id>` reversed automatically |
| Words for a person | the instruction itself | `title`, `text`, `warn`, `src` | `title`, `text`, `warning`, `source`, optional `lang` |
| What is needed per step | tools, hardware, time | not present | **new, optional:** `needs: { tools[], hardware[], minutes? }` |
| Where to look | each step frames its parts | `camera` | `camera` as a hint, not a requirement |
| Honesty per step | what was checked | `verified`, `notVerified`, `derived` | `evidence` per step: structured, see 2.5 |

Not carried over, because they are repo-specific: `vp` / `vk` (indices into one SCAD file), `export_scad`, `export_defs`, mode letters and
`live_in` / `seek` plumbing. The package refers to a mesh by `mesh: "<part id>"`; the exporter does the mapping. The repo's `viewer.json`
stays the authoring source and is copied into the package under `source/` **as inert data**: nothing in this repo may run, include or
import anything from a package (see S.9). **Do not bend the format to fit one viewer's internals**; if a field exists only because the
current engine needs it, keep it in `x-` or leave it out, and say so.

### 2.4 Printer and bed
`printer: { id?, name, bed: [w, d, h] mm, bed_shape: "rectangular" | "circular", origin: "corner" | "centre", margin_mm?, keepout_rects?:
[[x, y, w, d], ...], nozzle_mm?, source: "slicer-file" | "chosen" | "unknown" }`. Repo packages fill it from `printers/<id>.conf`. A Bambu 3MF
names its printer and `printable_area`, so it is detected (`slicer-file`). Everything else is **asked**: a picker with a short list
(generated from data, never hard-coded in JS) plus width / depth / height and origin; remembered, shown in the header, changeable. Fill
optional fields only when known. Without a bed: "bed unknown", no margin warnings.

### 2.5 Evidence and claims (honesty by structure)
`claims` is **required** and structured: a list of `{ id, scope, method: "automated_gate" | "manual_review" | "physical_print_test", tool?,
status: "pass" | "known" | "fail" | "not_run", summary }` plus `not_verified: [string]` (may be empty, may not be missing). A
`physical_print_test` record is valid only with `tester`, `date`, `printer` and `material`. Default display: **"CAD only: no physical print
test recorded."** Evidence from a package is shown under **"Self-reported by the package author. Not checked by this viewer."** The viewer
shows **unchecked** when the evidence layer is absent and **never PASS** for a check it did not run.
Hashes: per-file `sha-256` protects against **accidental corruption, not tampering** (whoever edits a file can recompute the hash in the
same package); say so in the spec. Show the first 16 hex characters of `SHA-256(buildpack.json)` in four-character groups (for example `a1b2-c3d4-e5f6-0718`) in the package card, labelled **"Integrity fingerprint (not a signature)"**, with a "Copy full SHA-256" button, so an author can publish it beside a
download link; no signing, no keys, in 0.1.

## S. Security baseline (binding for ticket A's reader and all of ticket B; tickets C and later inherit it)
**Threat model.** Anything the user opens (a `.zip`, `.buildpack.zip`, `.3mf`, `.stl`, `.json`, a `?data=` link) may be written by an
attacker. Nothing in it can run natively: the browser sandbox does not execute binaries from an archive. The real risks are (1) our own
parsers and renderer being tricked into running attacker content in the app's origin (XSS), which reaches IndexedDB and the cache and, once
installed, persists; (2) denial of service by memory, CPU or an endless loop; (3) the app fetching from an attacker's host or leaking data;
(4) prototype pollution through JSON; (5) a repo tool unpacking or running package content. **The design invariant: a package is data. No reader executes, evaluates, includes, imports or navigates to
anything from it.** The spec says so normatively. The viewer is **not a malware scanner**: do not claim a package is safe to open in a slicer.

### S.1 Content-Security-Policy (from the first commit of ticket B)
Ship a policy as a response header in the Cloudflare `_headers` file and as a `<meta>` fallback for local serving (a `<meta>` CSP cannot
carry `frame-ancestors`; the header must). Start from:
`default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`.
**Do not** set `require-trusted-types-for` in 0.1: it breaks `icon()`, `new Worker()` and `serviceWorker.register()` unless a named policy is declared and tested in all three engines; revisit later. Add `X-Content-Type-Options: nosniff`,
`Referrer-Policy: no-referrer`, a restrictive `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin`.
`tools/viewer/index.html` has **two inline scripts** (an import map and the 20-line loader), and the loader unpacks `dist/app.js.gz` into a
`Blob` and `import()`s a `blob:` URL, which `script-src 'self'` blocks (and adding `blob:` would turn any future Blob bug into origin XSS).
**Production page:** one external `<script type="module" src="./dist/app.js">` and nothing inline; Cloudflare compresses on the wire, so the
`.gz` bundle and the loader are not needed there. Move `?dev` (source modules, import map) to a separate `dev.html` that is **not
deployed**. Data packs stay `.gz` bytes unpacked by `data.js` (a fetch, not a script, so the CSP does not touch it). No hashes, no `'unsafe-inline'`,
no `'unsafe-eval'`, no `blob:` in `script-src`. Leave the existing static-server fallbacks working in `dev.html`. Add a test that loads the built page under the policy
in a real browser and fails on any CSP violation or any cross-origin request.

### S.2 Remove or lock the `?data=<url>` loader
`data.js` accepts `?data=<url>` today. Resolve it with `new URL(raw, location.href)` and accept it only if `url.origin === location.origin`
(this also blocks `//host`, `javascript:`, `data:` and `blob:`). Allow another origin **only** when `location.hostname` is `localhost`,
`127.0.0.1` or `[::1]`, **never because of a query flag** such as `?dev` (an attacker can append one). `connect-src 'self'` is the second
lock, not the first. A link must never be able to make the viewer fetch from another host. Never fetch a remote
`$schema` or any URL found inside a file.

### S.3 Streaming limits, measured on actual bytes (all in `limits.mjs`; defaults, change with a reason)
- Never trust a size field. Wrap decompression (`DecompressionStream('deflate-raw')`) in a **counting `TransformStream`** that aborts the
  moment real output passes the limits.
- Entries <= 500; per entry <= 50 MB; **cumulative across the whole session including nested archives** <= 150 MB; compressed input <= 100 MB;
  JSON file <= 5 MB (the repo's own `viewer.json` is 53 KB), then after `JSON.parse` in the worker walk the result: depth <= 64 and total keys <= 250,000 (a `RangeError` from a deep file is caught and reported); expansion ratio <= 100:1 enforced only on entries that expand past 1 MB (small XML compresses extremely well);
  archive comment <= 64 KB; path length <= 255.
- **Nesting depth 2** (`.buildpack.zip` -> `.3mf`). A third level is refused.
- Triangles <= 2,000,000 and vertices <= 3,000,000 in total, **and rendered triangles (unique triangles x expanded instances, summed) <= 5,000,000**: one 100,000-triangle mesh referenced 2,000 times is 200 M and would hang the GPU; **expanded component instances <= 2,000, component depth <= 16** (a DAG with
  no cycle can still fan out to 2^20 copies; the cycle test alone is not enough); XML element depth <= 64; attributes per element <= 64; text node <= 1 MB.
- Reject any non-finite number (`NaN`, `Infinity`) in vertices, transforms or poses **before** a buffer is built; reject any coordinate or matrix element with `abs > 1e6` (mm; tunable) and check that vertices are still finite **after** the transform (`1e308` passes `isFinite` and overflows in the multiply).
- **Memory shape, not only counts:** parse ASCII STL as a stream of bytes (never decode the whole file to one string or `split('\n')`); build crease edges with packed numeric keys, not strings; skip crease-edge extraction with a notice above 300,000 triangles (outlines degrade, nothing else does). Post worker messages as **Transferable** `ArrayBuffer`s and progress at most every 100 ms.
- **Worker deadline:** terminate the worker when it sends no progress message for 10 s, and at a hard ceiling (default 45 s); a **Cancel** button calls `worker.terminate()` at any time; show "This file
  took too long and was stopped" with what to try. The 3.5 MB acceptance file must finish far inside both on a mid-range phone.

### S.4 Where parsing runs, and what it is written in
**All** untrusted-byte work (zip, XML, STL, JSON validation, crease edges, hashing) runs in **one lazily loaded Web Worker**
(`js/workers/import.worker.js`) with no DOM, built from pure modules that the node tests also import. The main thread receives only
already-validated, size-bounded typed arrays and plain data.
`DOMParser` does not exist in workers or node, and a regex "parser" is a ReDoS and mis-parse risk. Write a **small state-machine XML tokenizer**
(pure ES module, no dependency, no regex backtracking): elements, attributes, text, the five predefined entities and numeric character references,
the XML declaration. **Accept comments** (`<!-- -->`, at most 64 KB, an unclosed comment is an error). **Reject `<!DOCTYPE`, `<!ENTITY`, `<![CDATA[` and processing instructions other than the declaration**; reject duplicate attribute names on one element; numeric character references accept only valid XML 1.0 scalar values (not 0, not surrogates, not above 0x10FFFF; never throw from `String.fromCodePoint`); no external references of any kind; the caps
in S.3. Fuzz it (S.7). **3MF cross-file references:** `p:path` (Production extension; the owner's own `a2l_kit_first.3mf` has 60 of them) must stay inside the archive: apply the S.5 path rules, reject percent-encoded `.`, `/` and `\`, and detect component cycles globally by `(normalised model path, object id)`, not per file.
**`.vpk` and `.png` in a package** are not allowed (2.2) and never decoded; the `VPK1` and gzip path in `pack.js` / `data.js` is for same-origin built-in data only.

### S.5 The zip reader
Hand-written, pure, strict, and the **central directory is the only source of truth**:
- Find the end-of-central-directory record from the end; refuse an ambiguous one (a second signature inside the comment, comment length that
  does not reach the end of file). Refuse ZIP64 (checked: none of the repo's or the owner's Studio-saved 3MFs use it; report a clear message), multi-disk, encryption, and any method other than Store (0) or Deflate (8). **Entry types:** allow regular files (an external-attribute word of 0 means a DOS-style writer, not "unknown": the owner's Studio 3MFs have 0) and zero-byte directory entries (trailing `/`, ignored); refuse symlinks, FIFOs, sockets, devices and non-empty directory entries.
- Every local header must agree with the central directory (name, method, sizes unless a data descriptor is declared). **Real files use
  data descriptors: bit 3 is set on every entry of the owner's Studio-saved 3MFs (81 of 81 in `a2l_kit_first.3mf`).** Account for the optional 12- or
  16-byte descriptor (with or without the `0x08074b50` signature) after such an entry. **Refuse overlapping entry data ranges and
  unaccounted gaps beyond those descriptors** (the "overlap" zip bomb stores one compressed blob under many names). The deflate stream must reach a
  clean end, and its length must match the central directory: bytes left over inside the declared compressed size are an error (hidden payload).
  **Positive control: the four Studio-saved 3MFs must open.**
- Check **CRC-32** on every entry as it streams (raw deflate does not carry one); the SHA-256 from `buildpack.json` is checked in addition
  and proves only integrity.
- Names: reject duplicates **after Unicode NFC normalisation and case folding** (`buildpack.json` and `BUILDPACK.JSON` are the same file to macOS and Windows), a leading `/`, a drive letter, backslashes, `..` segments, NUL and other control or
  bidirectional-override characters, absolute or empty names, names over the length limit; normalise nothing silently. Only the allowed
  extensions of 2.2 are read; others are listed in the Imported-file card as "ignored" and never opened.

### S.6 Strings, objects and the DOM
- Every string from a file is displayed through `textContent` / text nodes only, length-capped (default 2,000 characters), with control and
  bidirectional characters stripped or shown escaped. **No link from a file is clickable** in 0.1 (render the URL as text; the viewer's own
  fixed help links are separate).
- `core/dom.js` `h()` has an `html` escape hatch that sets `innerHTML`, and `icon()` assigns `innerHTML` from a static table. Remove the
  `html` option; rebuild `icon()` with `document.createElementNS` (no `innerHTML` anywhere in `js/`); extend `frontend.test.mjs` so **any other `innerHTML` / `outerHTML` /
  `insertAdjacentHTML` / `document.write` / `new Function` / `eval` fails the build**. Never create a `Blob` or object URL with an active type
  (`text/html`, `image/svg+xml`, `application/javascript`) from file content.
- JSON from a file: reject the keys `__proto__`, `constructor`, `prototype` anywhere; build dictionaries as `Map` (or `Object.create(null)`); never
  merge or `Object.assign` an untrusted object into a plain one; copy only known fields into the model (unknown fields are dropped, not passed on).
- Imported data takes the **same** validation as the repo's own data before any UI sees it (one code path, no trusted shortcut).

### S.7 Tests that must exist (an adversarial harness, run in node and in the browser worker)
Each must end with a plain message, zero uncaught errors, **zero network requests** (stub `fetch` to throw in node; read the network log in the
browser), a responsive page, and no leftover state:
1. lying-header zip bomb (1 KB declared, 1 GB real); nested `.3mf` bomb inside a `.zip`; **overlapping-entries** zip; third nesting level;
2. 20-level `<components>` DAG with no cycle; a real cycle; triangle and vertex caps; a 50 M-triangle STL header; `NaN` / `Infinity` coordinates;
3. `<!DOCTYPE` with entity expansion; 100-deep nested elements; a 10 MB attribute; malformed XML at every byte offset of a small file (seeded fuzz);
4. duplicate names, `..`, backslash, drive letter, leading `/`, NUL, bidi override, ZIP64, encrypted entry, symlink, unsupported method, bad CRC, bad SHA-256, local/central mismatch, truncated archive, two end records;
5. `<img src=x onerror=...>` and `javascript:` and `</script>` in **every** string field of a package (the page must render the text, run nothing: assert via a CSP report or a global flag that never flips);
6. `__proto__` / `constructor` / `prototype` keys in `parts`, `poses`, `vars`, `options`;
7. a package containing `.html`, `.js`, `.svg`, `.wasm` and `.scad` entries: all listed as ignored, none read; a `?data=https://other.example` link under the production policy: refused;
8. a worker that never answers (deadline test) and one that is killed mid-parse;
9. **round 2 additions:** a stored (method 0) `.vpk` containing a gzip bomb and a 65535 x 65535 `.png` (both must be listed as ignored and never decoded); one 100,000-triangle mesh referenced 2,000 times; a cross-file `p:path` cycle and `%2e%2e` traversal; `buildpack.json` plus `BUILDPACK.JSON`; `&#0;`, `&#999999999;`, an unclosed `<!--`, a duplicate attribute, a `1e308` transform; a 5 MB JSON file with 250,000+ tiny keys; `?dev&data=https://other.example` in production (refused); a valid zip with bit-3 data descriptors and with zero-byte directory entries (must pass);
10. the acceptance file `a2l_kit_first.3mf` (3.5 MB, 60 objects, a stray `Text` object that must be flagged) opens fast and clean.

### S.8 Storage, service worker and the user's files (ticket B and C)
- IndexedDB holds **the user's own bytes** and a small index only. Quota errors say what to remove. Ask for persistent storage; say plainly that
  the browser may still evict it (iOS Safari in particular).
- The **service worker never stores bytes that came from a user file**, never intercepts `idb://`, and has its own cache name
  (`app-shell-<bundle hash>`); `data.js` owns `viewer-data-<build id>`. A hostile package therefore cannot poison the offline shell.
- **Do not auto-open** an imported file at launch. A "Recent files" list the user clicks is enough, and there is nothing to loop on.
- `skipWaiting` only after the user taps "Reload" on the update toast.
- **Security fixes must be able to reach installed copies:** serve `/index.html`, `/sw.js`, `/manifest.webmanifest` (and `/dist/app.js` unless the bundle name carries its content hash) with `Cache-Control: no-cache`, and have `sw.js` precache with `{ cache: 'reload' }`.

### S.9 The repo side
Python and shell in this repo never `extractall`, never run, `include` or `import()` anything from a package (SCAD can read local files), and
read entries by validated name only. Packages made by the exporter contain no `.scad`. Opening a package in the viewer must never
call back into `tools/`.

## 3. Producers
- **This repo (the owner's rule):** `tools/pipeline.sh projects/<p> package` writes, for every package in `AUTOPACK` / `PACKAGES`,
  `<name>.buildpack.zip` beside the 3MF: the plate 3MF(s), `plates.json`, `parts/parts.3mf`, the compiled assembly (current viewer data),
  `source/viewer.json`, `ASSEMBLY.md`, the printer block, claims and checks, then **validates it** (0.3: through node; UNVALIDATED if node
  is missing). The viewer build takes about 17 minutes with its gates, so the package stage **reuses the current viewer data and records
  its build id and the design hash**; when they do not match the design it still writes the package, marks it `stale: true` and prints a loud
  warning (a release needs the `viewer` stage).
- **One `.buildpack.zip` is one resolved build variant** (one mode, one package entry). A project with several modes or `PACKAGES` entries emits one zip each. (`MODES` in the main project is `toolless_twist_lock` today; confirm how `AUTOPACK` / `PACKAGES` map to modes and say so in the spec.)
- A project with no `viewer.json` still gets `model` + `print` from its 3MF and part list (the one-shot flow scaffolds a starter spec with
  `build_viewer.py --init`).
- **Third parties and LLMs:** `docs/BUILDPACK_SPEC.md`, `examples/` and the validator are enough to author one. Add a one-page recipe to
  `tools/viewer/AGENTS.md`: "from a 3MF and a sentence, write the spec".

## 4. Viewer tickets
### B1 and B2. Hardened local import (B1 = parsers, worker and tests with no UI; B2 = the rest)
**Open file** and drag and drop (`.zip`, `.buildpack.zip`, `.3mf`, `.stl`); the worker of S.4; a data root `idb://<id>` next to the
existing candidates (`data.js` needs a seam, not a fork). **My files** (name, date, size, capabilities, Open / Rename / Remove, storage used).
A bare `.3mf` or `.stl` opens the **Plates** view and a **Model** view (parts list, hide / fade / isolate / section / explode by object centre);
**Assembly** shows "No assembly steps in this file". The **printer picker** (2.4). An **Imported file** card replaces Checks: what was read,
what was assumed, what was ignored, warnings (outside the bed, empty or non-manifold mesh, overlaps on a plate) and "Not checked by this
viewer: fit, strength, printability. CAD only." Evidence from packages is labelled self-reported (2.5).
**Gate with a positive control:** importing the repo's own packaged 3MF reproduces what the exporter stored for it (same objects per plate,
plate-local positions within 0.01 mm); break one transform and see it fail. Every failure is a message that says what broke and what to
try, never a hang or a blank page.
### C. Installable and offline (Cloudflare)
`manifest.webmanifest` (relative `start_url` and `scope`; colours equal to the sheet tokens, kept in step by a test; icons 192 / 512 /
maskable drawn in the Blueprint style, SVG source in `tools/viewer/icons/`), `apple-touch-icon`, `viewport-fit=cover` and safe-area
insets; hand-written `sw.js` (no Workbox, no npm) with the cache split of S.8: precache the shell under the bundle hash, data cache-first
by build id, network-first for `index.json`, works with renamed `.pack.txt` packs and hosts that serve no `.gz` (Cloudflare does not
serve a `.gz` file as `Content-Encoding`; the loader already sniffs magic bytes). Update toast or `<dialog>`, offline chip, "Keep for
offline" with progress, an Install entry (Chromium `beforeinstallprompt`). **iPhone:** Home Screen web apps keep storage **separate from Safari**,
and Safari tabs may evict site data after about a week unused, so the help dialog and the empty My-files state say: "On iPhone, add this
page to the Home Screen first (Share, Add to Home Screen), then open your files from there." Verify these platform facts against current
documentation before you write them into the UI. **Cloudflare:** the `_headers` file (S.1), cache headers per file class (S.8), a deploy
checklist in `docs/VIEWER.md` that includes **checking that Rocket Loader, Email Address Obfuscation and automatic Web Analytics injection are off for the zone** (they can add scripts the CSP will block; confirm the current names and defaults in Cloudflare's docs); confirm in current Cloudflare docs that a static `_headers` file is honoured by the product the owner
picks; test the policy with a local server that sends the same headers. Tests: precache list equals the files, URLs relative, manifest
parses, cache name changes with the bundle, the worker never caches a user file.
### Deferred (write down, do not build)
Assembly for files that have none (a bare 3MF plus a separate `spec.json`; illustrative fallback only if every instance and step is tagged
`illustrative`); `file_handlers`, `launch_handler`, `share_target` (Chromium and Android only; iPhone has none; `share_target` needs a strict
POST handler); "Save as package" for an imported model; the single-file `viewer.html`.

## 5. Constraints on everything
- **Local only.** A file the user opens never leaves the device: no upload, no analytics, no third-party host; the CSP makes it checkable.
  Say it in the open dialog.
- **Front-end rules** (AGENTS.md section 7): no emoji, no `alert / confirm / prompt`, tokens only, keyboard first, 44 px targets, loading /
  empty / error / full states for every new region. Errors say what broke and what to do, next to where it happened.
- **Budgets:** first-load size and time in `docs/TODO_VIEWER_PERF_UI.md` must not regress; the reader and importers are lazy chunks.
- The built-in projects behave exactly as today; the 37 viewer tests stay green.

## 6. Done means
- Ticket A first. Each ticket is its own set of commits pushed to `main` (no PR), with tests, `tools/viewer/bundle.sh` and `dist/` committed when
  `js/` changed, `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` green, and `tools/selftest.sh` when anything under `tools/` changed (add a
  package gate: a template project must produce a package that validates, and a corrupted one must fail).
- **Ticket A acceptance:** the validator rejects every negative fixture with its **own error code** (path traversal, duplicate entry, bad hash,
  `__proto__` key, unknown major version, missing structured claims, a disallowed entry type, an expression string in a package); a round trip
  package -> reader -> the same plates, parts and steps the viewer shows today from the data folder; plates within 0.01 mm of the exporter's.
- **Ticket A acceptance (additions):** the round-trip also asserts the same disassembly step count and reversed poses, and the same tilted pose at `min`, default and `max` of every control; a corrupted or `UNVALIDATED` package fails a release.
- **Ticket B1 acceptance:** all of S.7 green in node and in the browser worker and the four Studio-saved 3MFs open. **B2:** the CSP test green with the production page (no inline script, no `blob:`), the round-trip positive control, and the
  acceptance file opening at 390 / 820 / 1440 px.
- `docs/BUILDPACK_SPEC.md` is complete enough that someone with no knowledge of this repo can write a valid package from it and the examples
  alone, and its "Security considerations" section matches S. Say whether you tested that claim (for example with a fresh subagent that only
  sees the spec).
- Report **verified** (what the tests proved) and **not verified**: no real iPhone or Android, no deployed Cloudflare origin unless the owner
  deployed one, no print test of anything, and a clear statement that this is a reduction of risk, not a proof of safety.

## Ticket A report (Dec 21)
Built: `docs/BUILDPACK_SPEC.md` (spec 0.1.0, error-code table, security considerations), `tools/buildpack/` (schemas, `validate.mjs`,
`limits.mjs`, strict `zip.mjs` / `xml.mjs` / `threemf.mjs` / `json.mjs`, a JSON Schema subset, the reference `player.mjs`, `write.py`,
3 examples, 73 conformance fixtures), `tools/node.sh`, `tools/export_buildpack.py` + `tools/buildpack_assembly.mjs` (the repo exporter),
`tools/test_buildpack_roundtrip.mjs`, the `package` stage writing `<name>.buildpack.zip` + `.buildpack.status` beside every print file,
`BUILDPACK_RELEASE` in `build.conf`, selftest 8 / 8b. `js/` and `dist/` untouched (the hide/fade work runs in parallel).

Verified (tests): every bad fixture fails with its own code (the acceptance list: traversal, duplicate, bad hash, `__proto__`, unknown major,
missing claims, disallowed entry, expression string, plus the container / XML / 3MF / JSON cases of S.7 that a validator can meet); the
three examples validate; the four Studio-saved 3MFs open in the strict zip and 3MF readers; a 64 MB lying-header bomb stops at the byte
budget; seeded XML fuzz never throws anything but a coded error; the Fresnel `complete` package (4.6 MB) round-trips: plates within
0.01 mm, both sequences step for step at 7 times per step for 10 option / skip / control combinations (control at min, default, max),
same disassembly step count; a positive control (0.05 mm shifts) is caught. Selftest: valid template package, a flipped byte fails,
no node gives UNVALIDATED and a release is refused.

Not verified: no browser worker yet (B1), so S.7 is proven in node only; no fresh agent has written a package from the spec alone;
`a2l_kit_first` and the other Studio-saved files round-trip only against freshly parsed plate data, because the committed viewer
plate data predates the owner's Dec 21 Studio re-save (`tools/build_viewer.py <p> --plates-only` refreshes it); nothing printed.

Decisions and push-back (also in the spec, section 12): instance keys are `offset` + `degrees` about a motion-level `axis` / `pivot` from
a declared rest pose, not absolute poses (exact arcs, fewer numbers); controlled poses are sampled only (no affine bindings in 0.1);
`parts.3mf` may hold one mesh per instance (the repo exports meshes already placed); the validator rejects unknown non-`x-` fields
(readers ignore them). Open questions (0.3): node is found by `tools/node.sh`, a package without node is written UNVALIDATED and a release
or selftest fails (as recommended); authoring CLI beyond `write.py`: not decided; device testing, Cloudflare product, licence: not decided.

## Ticket B2 report (Dec 21)
Built: Open (button, Ctrl/Cmd+O, drag and drop anywhere) runs the B1 worker and plays the result through the same views as a built-in
project (`js/core/imported.js` turns an import result into a manifest + plates; a file without steps becomes a Model view, one step per
plate); My files (`js/core/files.js`, IndexedDB on this device only: open, rename, remove with an in-page confirm, storage use, "keep
files when space is low"); a printer picker (`printers.json`, generated from `printers/*.conf`, plus a custom size and "I do not know");
the File card (what was read, assumed, warned and ignored; claims marked self-reported; fingerprint with the full SHA-256 to copy;
"Not checked by this viewer"). `index.html` is now the strict page: a CSP meta (`default-src 'none'; script-src 'self'` ...), one
module script from `dist/`, no import map, no inline script or style; `dev.html` keeps the import map for working on `js/`. `?data=`
takes only this site's own data (any origin only when the page runs on localhost; `connect-src 'self'` is the second lock).
`h()` lost its `html` option; icons are built as SVG nodes from the static strings in `core/dom.js`.

Verified: node tests 62 pass (new: no innerHTML / outerHTML / insertAdjacentHTML / document.write / eval / new Function / string
setTimeout in `js/` or `tools/buildpack/`, with a positive control; `index.html` CSP and no inline script; `?data=` rules; an opened
package plays within 0.01 mm of the viewer's own data); `test/browser_csp.mjs` in headless Chromium with the CSP also sent as a header:
the built-in project and `a2l_kit_first.3mf` open at 390, 820 and 1440 px with zero policy violations, no request off the origin and no
script errors; the toy package opens with its steps; My files lists both; the printer picker lists A2L, P2S and Another size; the
package whose strings are all markup shows them as text (no element, no script, no dialog); `bad_crc.zip` is refused with ZIP_CRC and
the next file still opens; `?data=https://other.example` is stopped by connect-src. Hallmark sloplint 0 FAIL, 0 WARN.

Found and fixed on the way: `File.bytes` is a method in current Chrome, so a picked file was taken for a My files record (every open
failed with "a.slice is not a function"); `<body data-view>` matched the tab selectors, so relabelling the tabs wrote "Model" over the
page title (and could hide the body); Studio plate names that start with their own number read "Plate 1: 1 ...".

Not verified: Safari / Firefox, a real phone, files larger than the fixtures, storage eviction; nothing printed.
