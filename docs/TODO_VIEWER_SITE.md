# TODO (owner, Dec 21): a real site around the viewer: landing page, library, framework choice (Opus decides)

Written by Claude (Sonnet) for Opus after the owner dropped `a2l_redo2.buildpack.zip` into the viewer. Opus may push back on any point.

## What the owner asked for
1. `http://localhost:8765/tools/viewer/index.html` opens straight into the Fresnel project. The owner also wants a **main page**
   (a landing page) that is not tied to one project: what this is, "open a file", "my files", the projects in this repo, how a
   build package is made, and the honest "CAD only, never printed" line.
2. "Built better, not just an html file": pick a framework (React, Astro, Svelte, or none if you can justify it) and **you choose**.
   Judge it against the constraints already written down: Cloudflare static hosting with no backend, the CSP baseline from
   `docs/TODO_VIEWER_PWA_IMPORT.md` (no inline script, no blob), offline PWA, the three.js engine and its node tests staying valid,
   and `tools/viewer/DESIGN.md` plus `tools/viewer/AGENTS.md` section 7 (no emoji, no pop-ups, tokens only).
   Astro with the existing engine as an island is the obvious candidate; say why or why not. Do not rewrite the engine for taste.
3. Keep the viewer data generic: a page must work for ANY build package, not only this repo's.

## What the package holds (answer to the owner's question, so the design can use it)
One package already carries both views. `a2l_redo2.buildpack.zip` = `parts/parts.3mf` (every part of the whole device, one object per
part), `assembly.json` (all 24 steps, poses, disassembly), `model.json` (meshes), `plates/a2l_redo2.3mf` + `plates.json` (the 2 print
plates only), `ASSEMBLY.md`, `source/viewer.json`, claims/evidence in `buildpack.json`. So "show the whole device and its instructions
start to finish" (Assembly / Disassembly tabs) and "show only the plates I print" (Print plates tab) are two views of one file, not two
packages. Decide whether the landing page should let a person choose **what to show** per package (Whole device + instructions /
Print plates only / both), and whether a plates-only package (no assembly) should be a first-class case in the format. Open question
for the spec, not decided: should one package hold SEVERAL plate sets (kit_first, redo, redo2) or one set each?

## Fixed since the first version of this brief (Claude, Dec 21; do not redo)
- Fade / hide scope is an explicit "This piece | All N" switch that resets when the selected part changes; Redo sits next to Undo; the
  faint next-step parts have a caption.
- A part's card has a "Used in step" row and the parts list has "also in step" buttons that jump to the steps that use it.
- Steps whose focus parts travel far make the camera follow them (`camera.follow`, docs/VIEWER.md section 4): the bezel carry and flips.
- The focal rail and bracket safety pins are gone from this device's viewer spec, steps and checks (the SCAD options and the `rail_addon`
  print file remain). The full build passes every check with no warning, and `a2l_redo2.buildpack.zip` is VALID and no longer STALE.
- Plate objects of old or optional parts (v2 springs, halves, rail kit, test springs, Studio "Text") have titles in `viewer.json` parts.
- What the person hid or faded is no longer written into the address bar; it lives in session storage (survives a reload) and goes into a
  link only through Copy link.

## Yours: review and improve what Claude built Dec 21
Claude built these quickly and tested them only by clicking through the Fresnel model in the browser. Read the code, find what is weak,
fix it, and add the tests. Specific doubts:
1. **Following camera** (`js/views/assembly.js`: `focusBounds`, `stepCamera`, `endTarget`, `applyCamera`). The trigger is a guess
   (focus centre moves more than max(120 mm, 0.6 x radius)). It has no node test because `stepCamera` reads `stage.camera`: make the
   framing a pure function in `anim.js` and test it (a long move follows; a short one does not; no jump at step boundaries; reverse play;
   the disassembly timeline; a step whose focus is hidden). Check the follow view on a phone aspect ratio and with Explode on. Per-frame cost
   (it re-measures the focus bounds every frame while following) is probably fine; measure.
2. **Jump links** (`js/ui/assembly.js`: `usedIn`, `stepJumps`). A part moved only through `@group` gets no link. Decide whether the
   link list should come from `targets` or from the part's visible lifetime. In the Disassembly tab the numbers are the disassembly's own
   step numbers; check that reads clearly. Touch size is 44 px on touch devices but the right-panel row may now wrap badly: look at 360 px.
3. **Scope switch** (`js/ui/visibility.js`: `scopeSeg`, `setScope`, `scopePart`). The reset-on-select rule is UI-only logic: move it into
   `core/visibility.js` so it can be tested. Check keyboard use (H, F, Shift+H) follows the same scope, that the context menu and the bar
   agree, and that a screen reader hears which scope is active.
4. **Focal rail removal.** The viewer spec no longer mentions the rail, but `rail_addon` is still a print package and is listed in
   AUTOPACK, the project README and `docs/VIEWER_ASSEMBLY.md`. Decide what the docs say now (an optional kit, no instructions) and make
   them agree. Also decide whether `viewer.json` needs a first-class "plate-only part" flag: the parts for the old v2 and rail-kit
   objects I added only exist so plate objects have titles, and the schema offers no way to say so.
5. **Address bar policy.** Hidden / faded parts left the hash (Copy link still adds them). Confirm that is what you want, or change it;
   state the rule in docs/VIEWER.md section 3.8.
6. **Next-step preview** (`opts.ghost`, default on): should the faint "next step" parts be on by default for a first-time visitor? Claude
   only added a caption. Decide, and say why.
7. **Dev-server 404s.** With a plain `/tools/viewer/index.html` the page probes `./data/index.json(.gz)` first (two 404s in the console)
   and then falls back to listing `projects/`. Fix this when the landing page takes over routing (a project list file would do).
8. **Cache busting.** A rebuilt `dist/app.js` is cached by the browser; the page should load it with the build hash in the URL.
9. Anything else you find when you play all 24 assembly and 16 disassembly steps on a phone-sized window.

## Done when
A landing page exists and the Fresnel viewer is one project page of it; the framework choice and why is in `docs/`; the engine tests and
`tools/pipeline.sh projects/fresnel-300mm-bezel viewer` stay green; `tools/viewer/AGENTS.md` says how to add a project; nothing deployed
and no licence chosen (still open).

## Status (Dec 21, completed)
- **Framework choice & architecture:** recorded in `docs/VIEWER_SITE.md` (no framework: static HTML + Blueprint CSS tokens + esbuild ES modules; zero `npm install`, strict `script-src 'self'` CSP, ~15 KB `dist/home.js`).
- **Landing page:** `tools/viewer/home.html` + `css/home.css` + `js/home.js` (`dist/home.js`), backed by generated `tools/viewer/projects.json` (zero hardcoded project names, explicit Whole device / Print plates / Checks / Download `.zip` actions, Open a file dropzone + Worker validation, IndexedDB My files, honest CAD-only notice).
- **Review items 1–8:** follow camera extracted to pure `planStepCamera`/`cameraAt` in `js/anim.js` with node tests; jump links extracted to `partSteps` with `@group` support and disassembly labels; scope switch moved into `core/visibility.js` with unit tests and screen-reader announcements; `plate_only` added to `viewer.schema.json` and focal-rail docs aligned; address bar policy confirmed in `docs/VIEWER.md` 3.8; `opts.ghost` defaulted to `false`; zero 404s via `projects.json`; `?v=<sha>` cache busting stamped by `bundle.sh`.
- Nothing deployed and no licence chosen.
