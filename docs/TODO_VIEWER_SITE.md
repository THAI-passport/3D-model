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

## Known problems found Dec 21 (Claude fixed the viewer ones; the rest is yours)
- Fixed by Claude (viewer): fade/hide scope is now an explicit "This piece | All N" switch that resets when the selected part changes
  (before, a sticky "All 4 copies" toggle made every quarter go at once); Redo next to Undo in both bars; the faint "next step" parts
  (the lens at step 3) now have a caption in the step card saying they are the next step's parts.
- Yours: the package says "STALE viewer data" and the viewer **checks fail** (containment and overlap) since the focal rail went off by
  default (`show_focal_rail = false`): the check export's assembly no longer contains the rail parts the instance list names. Make the
  check build use `show_focal_rail=true` (e.g. through `export_defs`), rebuild with the full `tools/build_viewer.py` (about 17 min),
  re-export the package, and only then commit the viewer data.
- Yours: `lens_spring_v3_firm` / `lens_spring_v3_soft` have no `viewer.json` part entry (raw names in the plate list).
- Yours: the URL hash keeps `hide=` ids across reloads and shares them in links; decide if a shared link should carry hidden parts.
- Yours: the dev server caches `dist/app.js`; a changed bundle needs a cache-busting name or hash in the page.
- Yours: the page logs two 404s for a default `data/index.json` lookup when `?v=` is given.

## Done when
A landing page exists and the Fresnel viewer is one project page of it; the framework choice and why is in `docs/`; the engine tests and
`tools/pipeline.sh projects/fresnel-300mm-bezel viewer` stay green; `tools/viewer/AGENTS.md` says how to add a project; nothing deployed
and no licence chosen (still open).
