# tools/viewer/AGENTS.md: working on the web viewer, and making a model show up in it

Read this before you touch `tools/viewer/`, `tools/build_viewer.py` or any `projects/<p>/viewer/`. The user-facing reference is
`docs/VIEWER.md`; the viewer's public home is vywr.app (served at `/viewer/` by `site/`, design plan `docs/VYWR_SITE_DESIGN_PLAN.md`); the shape of a spec is `tools/viewer/schema/viewer.schema.json` (editors complete it from the `$schema` line).

## 1. The contract in one paragraph

A project describes its assembly **once**, in `projects/<p>/viewer/viewer.json` (parts, instances, groups, poses, steps, post-print
operations, sliders, checks) plus `viewer/export_parts.scad` (exports any instance in its assembled position). `tools/build_viewer.py`
turns that, the design's SCAD and the packaged 3MFs into `projects/<p>/exports/viewer/`: mesh packs, manifests, plates, gates, and an
`ASSEMBLY.md` with the same steps as text. The engine in `tools/viewer/` is generic: **no project name, part name or dimension may
appear in `tools/viewer/`**. If the engine needs to know something about a project, add a spec key, document it in the schema and in
docs/VIEWER.md section 3, and validate it in `validate_spec`.

## 2. Make a new model show up (checklist)

1. The project builds: `tools/pipeline.sh projects/<p>` is green and `exports/<mode>/*.3mf` exist.
2. Plates only, zero effort: `python3 tools/build_viewer.py projects/<p> --plates-only`. Without a `viewer.json` the builder writes a
   plates-only spec (`"auto": true`) and the viewer opens on the Print plates view.
3. Assembly (and optional interactive demo):
   - **Always ask the user first** whether this design should include an interactive **Demo** tab (`"demo"` in `viewer.json`, e.g. `spin_launcher` or `mechanism`) or Assembly + Disassembly + Plates only — unless their prompt already answered it. Static parts (brackets, covers, adapters) usually need no demo; moving devices and toys often benefit from one.
   - `python3 tools/build_viewer.py projects/<p> --init` writes starter `viewer/viewer.json` and `viewer/export_parts.scad`
     (never overwrites). Then:
     - In `export_parts.scad`, one `if (p == "<vp>")` branch per kind of part, placed **as assembled** (not in print orientation).
       Echo every number the spec uses: `echo(str("VIEWERPARAM ", "name", "=", value));`. The builder fails on an unknown name.
     - In `viewer.json`: every part (title, `printed|hardware`, colour, one-line role), every instance, groups, one step per action, disassembly, and (only if requested/confirmed) `"demo"`.
     - Start with CAD-pose instances and one step each. Add derived parts (pins, keys, nuts the design never places) later, each with a
       `derived_checks` entry **and** a positive control.
4. `python3 tools/build_viewer.py projects/<p>` until every gate says PASS (or KNOWN with a written reason). `--no-checks` while you
   only edit text; never commit without the checks.
5. `tools/viewer/bundle.sh` refreshes `tools/viewer/projects.json` so the new project shows up automatically on the landing page (`home.html`) with zero hardcoded project names.
6. `tools/pipeline.sh projects/<p> viewer` (build + node tests), then `tools/viewer.sh` (or `tools/viewer.sh <p>`) and click through `home.html` and both viewer views.
7. Commit `viewer/`, `exports/viewer/`, and the updated `tools/viewer/projects.json` together with the design change that caused them.

## 3. Writing steps people can follow

* One action per step. Imperative title ("Press the four keys into the rear ring"), one or two plain sentences of text.
* Every step that a print or a force test would settle gets `notVerified`. `verified` only for what a CAD check actually proved,
  naming the check. `warn` for a design finding. The viewer must never imply a print or fit test.
* `src` points at the doc the step comes from.
* **Work on printed parts** (drilling, tapping, gluing, adding a bought part afterwards) goes in a stage with `"kind": "post_print"`
  (shown amber, "after printing"). Drilling is an op, so the drill animates and the card lists bit, depth and count:
  ```jsonc
  "ops": [{ "type": "drill", "group": "bezel", "repeat": { "k": [0, 1, 2, 3] },
            "at": ["r * cos(90 * k)", "r * sin(90 * k)", "top_z"], "axis": [0, 0, -1],
            "dia": "pilot_d", "depth": "drill_depth", "surface": "jig_h",
            "t": ["0.05 + 0.24 * k", "0.25 + 0.24 * k"], "label": "Ø{pilot_d} mm, {drill_depth} mm deep" }]
  ```
  `at` is where the bit starts cutting measured back along `axis`; `surface` is how far along the axis the part's face is (the hole
  is drawn from there); `depth` is how far the tip goes. Labels take `{expr}`. A part added after printing is an ordinary instance
  moved in a `post_print` step; a note pinned to the model is `{ "type": "callout", "at": [...], "text": "..." }`.
* **Disassembly** (`"disassembly": { "steps": [...] }`, docs/VIEWER.md 3.5). Write it after the assembly is right. Reversible steps are one
  line each: `{ "id": "d_x", "stage": "...", "undo": "<assembly step id>", "title": "Take X out", "text": "..." }`; the builder reverses the
  moves, so the part leaves along the path it came in on. List the steps in the order a person would really take it apart (usually the
  assembly order backwards, but a part that is in the way may force another order: check the clearance). Things that were never a move
  (turning the model over, setting a sub-assembly aside) are authored steps with `moves` and their own `camera`. Steps you cannot undo
  (tools and jigs that were hidden afterwards, drilling) simply have no disassembly step. Use `modes` only on authored steps; `undo` refs
  that do not exist in a mode, or whose parts are not on the model at the end (optional steps off), are skipped. Use `undo: [a, b]` to
  take two assembly steps out in one step.
* **One design, options for small differences.** Screws or no screws, an optional printed part, a bolt-on kit, optional work after
  printing: a build `option` (spec `"options"`, step `"option": "id"` or `"!id"`), never a second mode. A mode (variant) only when the
  printed parts differ, and say why an option cannot do it (docs/VIEWER.md 3.7).
* **Lessons from the Fresnel viewer (Dec 21), so the next model starts better:**
  * *The spec must describe the same device the CAD assembly builds.* `containment_checks` and `derived_checks` rebuild the assembly with
    its default flags. When a default flips (the focal rail went off), the instances, steps and checks that name the dropped parts must
    change in the SAME commit, or the full build fails containment and overlap. Never "fix" it with `--plates-only` or `--no-checks` and
    commit the result.
  * *A feature the owner does not want is removed from the instructions, not left as an option that is off.* A struck-through
    "Slide the rail bracket on" in the step list is noise. Keep an `option` only when the viewer really offers a switch people will use
    (ring screws); otherwise delete its steps, instances, parts, checks and the text that mentions it. The CAD option may stay.
  * *Name the moving parts in `camera.focus`, and keep big moves in view.* A step that lifts the whole bezel out of the stand needs the
    camera to follow it (docs/VIEWER.md section 4, `camera.follow`). Check every step that uses `@group` or a long `dp` by playing it.
  * *A part used in several steps gets jump links by itself* (the step card's "also in step" chips and the selected part's "Used in step"
    row). The jump list comes from the steps' `targets`, so move a part in EVERY step that really uses it, or it will not be linked.
  * *Whole device and print plates are two views of one package.* Do not ship one file per view; `plates` and `assembly` live in the same
    build package and each tab reads its own part of it.
  * *Interface state must be visible and must not stick.* Fade and hide act on "This piece" or "All N"; that is a two-way switch that
    resets when you select another part. A hidden toggle that stays on made every ring quarter vanish together. Every Undo has a Redo.
    Anything drawn faintly that is not part of the current step (the next-step preview) is captioned as such.
  * *Test with a clean URL and a fresh bundle.* `bundle.sh` stamps `?v=<source_sha1>` onto `dist/app.js` and `dist/home.js` in `index.html` and `home.html` for cache busting; hidden parts live in `sessionStorage` and only enter the hash via Copy link.
  * *Mark plate-only parts explicitly.* Parts added to `viewer.json` solely to title legacy/test/optional plate objects can set `"plate_only": true`.
* Sliders: a `controls` entry drives one pose variable (e.g. a tilt angle). `live_in` = steps where it acts in place; elsewhere it
  first jumps to the end of `seek`.
* **Interactive demo (`demo`, optional, ask the user first):** pure declarative JSON in `viewer.json` (`docs/VIEWER.md` 3.12).
  `kind: "spin_launcher"` simulates a gear/rack-launched rigid top on a tabletop using exact mass, CoM and inertia tensors that
  `tools/build_viewer.py` computes straight from the exported watertight CAD meshes (zero copied physics numbers). `kind: "mechanism"`
  exposes live `controls`, named `presets` and a smooth `sweep` over the finished assembly. Every `demo` requires an honest `caveat`
  stating what is assumed and that nothing has been physically tested, and exports cleanly into `.buildpack.zip` as `assembly.json["x-demo"]`.

## 4. Code map

```
index.html                 with no ?project= / ?data= / ?file= it starts EMPTY (a drop area), never on a repo project; projects open by link
home.html                  landing page (no framework, strict CSP): open a file, My files, repo projects (projects.json), buildpack overview
index.html                 viewer page shell (strict CSP, loads dist/app.js?v=<sha>; open dev.html while editing js/)
projects.json              GENERATED by bundle.sh from projects/*/exports/viewer/index.json (drives home.html and avoids 404 probing)
css/viewer.css             all styles; every token at the top (DESIGN.md); 3 layouts: >1100 px, 700-1100 px (drawer), <700 px (phone)
css/home.css               landing page layout styles (uses tokens from viewer.css only)
js/home.js                 landing page controller (projects.json, IndexedDB My files, Web Worker upload -> index.html?file=<id>)
js/main.js                 controller: state S, boot (?project, ?data, ?file), modes, views, playback, keyboard, URL hash
js/stage.js                renderer + camera + controls; renders ON DEMAND (request()), glides the camera
js/anim.js                 PURE (node-tested): poses, timeline compile/evalState, group poses, ops, planStepCamera/cameraAt, partSteps
js/core/expr.js            PURE: the safe expression language (mirror: expr_eval in tools/build_viewer.py)
js/core/pack.js            PURE: VPK1 mesh pack reader (whole or streamed)
js/core/data.js            fetch + Cache API (keyed by the data build id) + gunzip + mesh registry
js/core/dom.js             h() element builder, fmt(), inline SVG icons
js/core/theme.js           3D colours from the --3d-* CSS tokens
js/core/visibility.js      PURE (node-tested): hide / fade state, undo / redo, hash serialisation, look() = how one instance is drawn (docs/VIEWER.md 3.8)
js/core/demo_spin.js       PURE (node-tested): rigid-body top physics (RK4, Coulomb/Hertz friction, air drag, collisions) & spin_launcher state machine
js/views/assembly.js       3D for the assembly: instances, groups, ghosts/x-ray/explode/section, drill animation, picking
js/views/demo.js           3D for declarative interactive demos (spin_launcher & mechanism): reuses assembly pack meshes, arena, aim guides, trails
js/views/plates.js         3D for plates: 3MF transforms, layer clip, picking
js/core/device.js          isPhone / isTouch and the file picker's filter (none on touch: phone pickers grey out .3mf)
js/ui/viewcube.js          the cube in the corner and the Views panel; VIEWS is the one list of standard angles
js/core/fit.js             PURE: does an object fit a printer (as placed, turned, on its side, by how much not)
printers_known.json        printers from slicer profiles; bundle.sh merges printers/*.conf over it into printers.json
js/site.js                 script of the site's own pages; js/workers/sw.js the service worker (docs/VIEWER.md 8.4)
samples/                   the three sample shapes and the scripts that make them (docs/VIEWER.md 8.2)
js/ui/tooltip.js           one tooltip for every icon button: tip(name, key) gives aria-label + data-tip; hover, focus, long-press
js/ui/visibility.js        selection bar, hidden chip, parts list with eye toggles, context menu, More sheet (VisUI)
js/ui/shell.js             loading overlay, progress line, toasts, toolbar + popovers, drawer, dock
js/ui/assembly.js          step list, timeline dock, step card (controls, drilling, parts, notes)
js/ui/demo.js              interactive demo panel, payload picker, exact sliders, live telemetry, Launch / Reset dock
js/ui/plates.js            package list, plate chips, layer dock, plate stats
js/ui/checks.js            Checks page
dist/                      GENERATED bundle: run tools/viewer/bundle.sh after any change in js/ (a test fails if it is stale)
schema/viewer.schema.json  the spec's shape
test/viewer.test.mjs       node tests: pure modules + the real exported data + bundle freshness
test/demo.test.mjs         node tests: pure rigid-top physics, launch sequence, collisions, buildpack x-demo round-trip
test/frontend.test.mjs     node tests: the front-end rules of section 7
test/browser_demo.mjs      real headless Chrome checks (1440/820/390/288 px) for Demo tab & home.html
DESIGN.md                  the visual system (tokens, surfaces, controls, motion, copy)
fonts/                     self-hosted Latin subsets (Chakra Petch, IBM Plex Sans and Mono; SIL OFL, LICENSE.txt)
vendor/three/              three.js r0.187 (MIT), unmodified
```

Views draw, `ui/` builds DOM, `core/` fetches and parses; only `main.js` knows all three. Pure modules must stay free of three.js and
the DOM so node can test them.

## 5. Extending the engine

* **New op type** (e.g. `tap`, `glue`): `expandOps` + `opsAt` in `anim.js`, drawing in `views/assembly.js` (`buildOps`/`applyOps`),
  the card in `ui/assembly.js`, the schema (`$defs/op`), the op-type check in `validate_spec`, a node test. Keep it generic.
* **New pose chain entry:** `groupPose` in `anim.js` and the schema `$defs/chainOp`; prove it with a test against the design's own
  transform (see the `poses:` test).
* **A new timeline** (another sequence like the disassembly): `compile(man, { steps, initial })` already takes any step list and a start
  state; add the list to the spec, the schema and `validate_spec`, the manifest, a tab in `index.html`, and `setSequence` in `views/assembly.js`.
* **New spec key:** schema + `validate_spec` + docs/VIEWER.md section 3 + manifest (written by `main()` in build_viewer.py).
* **New demo kind:** add the pure physics/state module under `js/core/` (node-tested with positive controls), wire it into
  `views/demo.js` + `ui/demo.js`, add its schema variant in `schema/viewer.schema.json`, validate & resolve expressions in
  `build_viewer.py` (`validate_spec`, `spec_expressions`, `resolve_demo`), sanitize in `core/imported.js` (`sanitizeDemo`), and test
  both a project WITH the demo and one WITHOUT it.

## 6. Rules that keep it fast (docs/VIEWER.md "Performance" has the numbers)

* Render on demand: call `stage.request()` after a change; `onFrame` returns true only while something moves. Nothing renders idle.
* No allocation per frame in `applyObj`/`frame`; no `computeVertexNormals` (flat shading) and no `EdgesGeometry` at runtime (the
  builder writes crease edges into the pack).
* Data goes in the packs: one gzip stream per mode for the assembly (in first-use order, so step 1 shows early) and one lazy one for
  the plates. Do not add per-part files or per-part requests.
* Keep the JSON small: the builder writes `.json` + `.json.gz`; the page reads the `.gz`.
* After editing js/: `tools/viewer/bundle.sh` (ESBUILD=/path/to/esbuild, or it uses `npx esbuild@0.25.12`), then the node tests.

## 7. Front-end rules (look and feel)

The design system is `DESIGN.md` beside this file (Hallmark's Blueprint sheet, app-screen scope). Read it before any change to
`css/`, `index.html` or anything in `js/ui/` that builds DOM. `test/frontend.test.mjs` enforces the rules marked (t).

* **No emoji**, anywhere: copy, buttons, toasts, comments. Icons are the inline SVG set in `core/dom.js` (`icon()`). (t)
* **No browser pop-ups**: never `alert`, `confirm` or `prompt`. Messages are toasts (`shell.js toast()`), questions and help are an
  in-page `<dialog>` opened with `showModal()` (focus stays inside, Esc closes, focus returns to the opener). (t)
* **Every colour is a token** in `:root` of `css/viewer.css`; nowhere else, not in JS, not inline. The 3D scene's colours are the
  `--3d-*` hex tokens read by `core/theme.js` (`col('name', 0xfallback)`). Part colours come from the project data, as before. (t)
* **One accent per view, used only for state**: the primary action, the current step, the selection, the focus ring. The amber
  `--color-note` marks post-print work, design findings and tight margins, nothing else. No gradients, glow, blur or shadows. (t)
* **Keyboard first**: every control is a real `<button>`, `<input>` or `<select>` (or has a role, `tabindex` and Enter/Space), and shows
  the 2px `:focus-visible` ring instantly. Never remove an outline. (t)
* **Touch**: controls 32 to 40px, hit targets 44px (`--hit`; `@media (hover: none)` enlarges them). (t)
* **Motion shows state only**: transition `transform`, `opacity` and colours; never `transition: all`, never width, height, top or
  left (set progress widths from JS per frame instead). Everything stops under `prefers-reduced-motion`. (t)
* **Copy**: sentence case (no uppercase or tracked labels), a unit on every figure, figures in tabular numerals, no middle-dot meta
  strings. An error says what broke and what to do, next to where it happened (the loading overlay, the toast, the card). (t, partly)
* **States**: every region that loads data has loading, empty, error and full (see `shell.js overlay()` and `main.js` boot).
* **Check every screen at phone (390 px), tablet (820 px) and desktop (1440 px)** before saying done, with no console errors.
* **Run Hallmark's linter** on the stylesheet and the running page; it must report `0 FAIL` and no open REFLEX (a waiver needs a
  page-specific reason in the stamp block at the top of `viewer.css`):
  ```bash
  git clone https://github.com/nutlope/hallmark /tmp/hallmark          # once
  python3 -m http.server 8765 --bind 127.0.0.1 &                       # from the repo root
  node /tmp/hallmark/skills/hallmark/scripts/sloplint.mjs tools/viewer/css/viewer.css --genre modern-minimal --scope app \
    --render --url "http://127.0.0.1:8765/tools/viewer/index.html?project=<p>"
  ```
  The render tier needs Chrome (`CHROME_PATH`) and puppeteer-core (`HALLMARK_PUPPETEER` points at the package when it is not global).
  It writes screenshots under `.hallmark/`; delete that folder, never commit it.

## 8. Verify before you say done

```bash
python3 tools/build_viewer.py projects/<p>                        # all gates PASS (KNOWN needs a reason)
tools/viewer/bundle.sh                                             # only if js/ changed
VIEWER_DATA=projects/<p>/exports/viewer node --test tools/viewer/test/   # data, bundle and front-end rules
tools/selftest.sh                                                  # if anything under tools/ changed
```

Report what was verified (gates, tests, byte counts) and what was not (no browser run, no throttled timing, nothing printed).

## Open build packages
The viewer's data can also leave the repo as one open, validated ZIP: `docs/BUILDPACK_SPEC.md` (format), `tools/buildpack/README.md`
(including the recipe "from a 3MF and a sentence, write the spec"). Nothing in `tools/buildpack/` imports from here. The viewer opens
packages, 3MF and STL files through the import worker (B1) and `js/ui/import.js` (B2): keep `index.html` strict (CSP meta, one script
from `dist/`, no inline script or style; use `dev.html` while editing `js/`), never build DOM from strings (the front-end test bans
innerHTML and friends), and run `test/browser_csp.mjs` after touching the import path.
