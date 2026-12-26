# AGENTS.md — 3D-printed mechanical parts (OpenSCAD) workspace

Instructions for AI coding agents (Claude Code, Codex, etc.) working in this repo.
**Read `LEARNED.md` too** (tricks and pitfalls from past work); add to it when you learn something non-obvious.
**Always record lessons learned (owner, Dec 21).** Every task that teaches something (a bug's real cause, a wrong assumption, a tool that
behaved differently, a check that would have caught it) ends with that lesson written down in the same commit: in `LEARNED.md`, or in the
project's `docs/` (e.g. `LESSONS_LEARNED.md`) when it is about that project only. Say what happened, what it cost, and the rule or check
that replaced it. A particularly good lesson, one that applies across projects or would have saved real time, also goes into a
higher-priority document: this file (a rule, a gotcha below, or the toolchain notes), `docs/DESIGN_RULES_A2L.md`, `docs/PIPELINE.md` or
`docs/ONESHOT.md`, whichever an agent reads before making the same mistake.
Humans: see `README.md`. `CLAUDE.md` just points here.

## What this repo is
Parametric, **FDM-printable** mechanical designs written in **OpenSCAD**, each with its own
verification scripts, exported STLs and documentation. Current projects:

| Project | What | Status |
|---|---|---|
| `projects/fresnel-300mm-bezel` | 300 mm / 360 mm-FL Fresnel bezel + focal rail + tilt stand for a Bambu Lab A2L; one version (twist lock; ring screws, safety pins and the focal rail are build options) | v3 (quarters, printed pivot, `v3_kit.3mf`: 2 kit plates + the second lens cover) verified in CAD only; **never test-printed** |
| `projects/spin-battle` | Family toy: rack-and-pinion ripcord launcher + 4 battle tops, all printed, one plate (1 h 41 min in Studio) | verified in CAD, spin simulated, sliced (Dec 26); **never test-printed** |

## One-shot prompt → 3MF (read `docs/ONESHOT.md` and `docs/DESIGN_RULES_A2L.md`)
A new request should come out as checked print files in one pass: spec with recorded defaults → SCAD built on `lib/printlib.scad` →
`tools/pipeline.sh` with every gate green → report verified / not verified, total hours and grams. Ask before designing only when a
mating dimension or hardware spec is missing, the part can't fit the bed in one piece, or the hour budget can't be met. When building
the viewer or build package afterwards, **always ask whether to add an interactive Demo tab** (some items need none).

## The pipeline (read `docs/PIPELINE.md`)
prompt → `spec.md` → `src/<name>.scad` → STL → validation → 3MF. Drive it with `tools/pipeline.sh projects/<p> [spec build verify package]`;
start a project with `tools/new_project.sh <name> "<prompt>" <printer>`. Write the spec (requirements, open questions,
defaults you chose) before the SCAD. A stage's gate must pass before the next stage.

## Repo layout (every project follows this)
```
AGENTS.md  CLAUDE.md  README.md  LEARNED.md (skills / tricks learned)
printers/<id>.conf          printer profile (swap per run: USE_PRINTER=<id> tools/pipeline.sh ..., docs/PIPELINE.md; bambu_a2l, bambu_p2s): BED, MAX_Z, NOZZLE, MAX_BED_C, ENCLOSED, MATERIALS, MIN_MARGIN,
                            PRINT_LAYER/LINE/FLOW, TIME_CALIB, PLATE_SETUP_H, PLATE_SOFT_H, PLATE_TARGET_H (empty = no cap), FILAMENT (time model + owner's plate rule)
lib/printlib.scad           shared helpers: fits, hw(m), wall_min/jaw_min, teardrops, bridged_counterbore, cone_roof_hole, nut/insert holes, foot chamfer, overhang_step, snap_strain/force/torsion, crush_ribs/peg, cross_drive, printed_thread_rod, flower_knob, sector_mask_2d, rack/pinion, fit_coupon
.agents/skills/             reusable workspace skills: cad-oneshot-design, cad-verify-mechanism, cad-debug-slicer, cad-pack-and-time, vywr-viewer-web
tools/                      generic helpers, project-independent
  pipeline.sh               stage driver (spec/build/verify/package; auto-gates verify/studio_warnings.txt)
  new_project.sh            copy the template, fill name/prompt/printer
  scad.sh                   finds OpenSCAD; adds --backend=manifold when supported
  python.sh                 finds Python 3 with numpy/venv (~/.venvs/3dmodel/bin/python3), like scad.sh and node.sh
  build.sh                  export all parts x all modes, then verify  (tools/build.sh projects/<p>)
  scadlint.py               static check of .scad + build.conf (branches, mode var, paths, includes, LIP_EXCEPTIONS, BIG_PARTS_OK, AUTOPACK groups); spec stage
  stlcheck.py               watertight, float32 manifold, volume, bbox, --bed/--max-z/--margin/--big, overhang and bridge counts, ~hours ~grams (--time)
  overhang_scan.py          layer-by-layer support scan: ISLAND / CANTILEVER > 2 mm FAIL, strict outside LIP > 0.6 mm FAIL, BRIDGE > 10 mm WARN; build gate
  thin_wall_scan.py         layer-by-layer thin-wall / thin-jaw (< 2 lines, optional 3-line jaw WARN) and slicer-drop cantilever detector
  verify_lib.py             reusable in-process manifold3d + trimesh verification harness (freshness, press-fit twins, all-pairs, sweeps, drive play, contacts, enforces positive controls)
  test_printlib.py          self-test of all lib/printlib.scad primitives + verify_lib + thin_wall_scan + diff3mf (with positive controls; selftest 4h)
  bisect_warning.py         binary-searches Bambu Studio slicer warnings on an STL to the exact (x, y, z) region using manifold3d + CLI
  studio_time.py            parallel Bambu Studio CLI what-if slicer injecting an owner-saved --ref 3MF's project_settings.config (matches GUI time to the minute)
  diff3mf.py                pre-commit diff of .3mf files against HEAD (plate names, object counts, volume, Metadata/plate_1.png Studio-saved detection)
  time_calib.py             model hours vs a real Studio slice (verify/studio_slices.txt) -> TIME_CALIB
  make3mf.py                one STL -> bed-centred 3MF (--center for single parts)
  make_bambu_project.py     several plate STLs -> ONE multi-plate 3MF (Bambu Studio plate list)
  check3mf.py               gate on a WRITTEN 3MF: closed, oriented meshes, no collapsed triangles, part count + volume = the STLs (package stage)
  studio_slice.py           Bambu Studio's own CLI slice of a written 3MF (package stage, cached; SKIP without Studio, STUDIO_SLICE=0 off):
                            slices, objects where the item transforms put them, no slicer warning unless verify/studio_warnings.txt accepts it
  test_studio_slice.py      Studio gate self-test: a cantilever warning and a transform read transposed must fail (selftest 4e)
  test_check3mf.py          3MF gate self-test with positive controls (doubled / collapsed / flipped / missing / reversed faces, dropped part)
  pack_parts.py             nest many parts (x counts) onto as few plates as possible -> plate_NN.stl + plates.txt + layout.png (docs/PLATE_PACKING.md)
  test_pack_parts.py        packer self-test with positive controls (overlap, margin); run by the fresnel project's verify/run_all.sh
  test_overhang_scan.py     support-scan self-test: known-good shapes and positive controls (cantilever, island, plain counterbore)
  build_viewer.py           data for the web viewer: 3MF plates + per-instance meshes + gates -> projects/<p>/exports/viewer/ (docs/VIEWER.md)
  viewer.sh                 serve the repo on 127.0.0.1 and print the viewer URL (tools/viewer.sh <project>)
  buildpack/                the open build package format (docs/BUILDPACK_SPEC.md): schemas, validate.mjs, examples, conformance; standalone
  export_buildpack.py       print file + viewer data -> <name>.buildpack.zip (run by the package stage; validated through tools/node.sh)
  viewer/                   the web viewer engine (three.js and the CAD engine for STEP/IGES/BREP/FreeCAD vendored; bundle.sh -> dist/app.js.gz, commit dist/): assembly, plates, checks,
                            post-print fix steps; schema/viewer.schema.json; AGENTS.md = how to plug a model in; test/ = node tests
  selftest.sh               whole-toolchain self-test in a temp copy (template project end to end + gate positive controls)
  bambu_templates/          project_settings_a2l.json (PETG, supports off) + set_filament.py
projects/<name>/
  README.md                 one-page summary + how to print/assemble + slicer settings
  spec.md                   prompt, checkable requirements, open questions, defaults taken
  build.conf                SCAD path, mode variable, modes, part list, PRINTER, AUTOPACK (@GROUP, >> sections), PACKAGES, SUPPORT_EXCEPTIONS, LIP_EXCEPTIONS, SPARE_<part>
  src/<name>.scad           THE design file (single source of truth)
  verify/                   project-specific checks; run_all.sh runs them all and exits non-zero on failure
  viewer/                   optional web-viewer spec: viewer.json (parts, instances, steps, checks) + export_parts.scad; docs/VIEWER.md
  exports/viewer/           generated viewer data (gzip mesh packs .vpk.gz + json/.json.gz + ASSEMBLY.md); regenerate with tools/build_viewer.py
  exports/<mode>/*.stl      generated; never hand-edit; regenerate with tools/build.sh
  docs/                     AUDIT_AND_BOM.md etc. (findings, BOM, assembly, caveats)
  legacy/                   superseded inputs, kept read-only for reference
templates/new-project/      copy to start a new project (a working printlib example that passes every gate)
```
Rules: one design file per project; no absolute paths in committed files (use `include <../src/..>`
relative paths); generated artefacts live only under `exports/`; scratch work goes in a temp dir, not the tree.

## Git: push straight to `main`
Owner's standing instruction (2026-12-17): commit and **push directly to `main` of https://github.com/THAI-passport/vywr.git**.
Do **not** open a pull request or a side branch for normal work. Pull first (`git pull origin main`), run `tools/build.sh`
for the project you touched, then commit and push. Never commit secrets or personal paths/emails; use the GitHub noreply identity.
Exports (STL/3MF) are meant to be committed and kept forever.

## Web viewer (read `docs/VIEWER.md`)
Interactive page for parts-on-plates (from the packaged 3MFs) and the animated assembly: `tools/build_viewer.py projects/<p>` then
`tools/viewer.sh <p>`; `tools/pipeline.sh projects/<p> viewer` builds the data and runs `tools/viewer/test/*.test.mjs`. Any look-and-feel change follows `tools/viewer/DESIGN.md` and the front-end rules in `tools/viewer/AGENTS.md` section 7 (no emoji, no browser pop-ups, tokens only). Anything that
changes parts, plates or the assembly needs the viewer data rebuilt and committed with it. Derived poses (parts the design never places) are
labelled illustrative and gated by an overlap check with a positive control; the viewer must never imply a print or fit test. Fresnel
project notes: `projects/fresnel-300mm-bezel/docs/VIEWER_ASSEMBLY.md`. To add a model or write assembly / post-print steps, read
`tools/viewer/AGENTS.md` first (`tools/build_viewer.py projects/<p> --init` scaffolds the spec; the schema validates it). Every project with an
assembly should also have a `disassembly` block (a step with `undo: "<assembly step>"` is reversed automatically; see docs/VIEWER.md 3.5): when
you add or change an assembly step, add or check its disassembly step in the same change.
**Interactive demo (`demo`, owner Dec 26):** before authoring `viewer/viewer.json` or packaging a project's buildpack, **always ask the user**
whether to add an interactive Demo tab (how the printed device is used) or keep Assembly + Plates only — unless their prompt already answered it.
Many items (brackets, covers, spacers) need no demo; moving toys, launchers, hinges and optical mounts often benefit from one. Demos are pure
declarative data (`"demo"` in `viewer.json`, carried into `.buildpack.zip` as `assembly.json["x-demo"]`, zero project code in `tools/viewer/`):
supported kinds are `spin_launcher` (rigid-body top physics whose mass/CoM/inertia `build_viewer.py` computes straight from the exported CAD meshes)
and `mechanism` (live control sliders + presets + sweep). Every demo must carry a plain `caveat` ("Simulated in CAD, not physically tested").
Any change under `tools/viewer/js/` needs `tools/viewer/bundle.sh` re-run and `dist/` committed (a test fails on a stale bundle); `bundle.sh` only links a `.buildpack.zip` in `projects.json` when it is tracked by git so committed cards never carry 404 download links.

**Any web page or site work: read `docs/WEB_PLAYBOOK.md` first** (owner, Dec 22): the order of work, the lessons (test at 288 px, send real swipes, look at the
screenshots) and which files to reuse. Add to it when a web task teaches something.

## Open TODO briefs
`docs/TODO_VYWR_NEXT.md` (owner, Dec 22: what vywr.app can add next, in order: fixes and licence, measure, print check, 3MF colours, weight, save as STL / 3MF, compare, then trials for G-code, AR and OpenSCAD files; **fixes, Measure and Print check done Dec 22, licence open (owner), next: 3MF colours**).
`docs/TODO_STRICT_OVERHANG_GATE.md` (owner, Dec 20: Studio flagged a 0.9 mm lip the 2 mm gate passed; **done Dec 20** except item E: strict 0.6 mm outside-lip tier with `LIP_EXCEPTIONS`, accidental lips fixed, slicer-warning log, per-printer time calibration, `tools/fit_report.py`, printer-swap selftest, spare counts, layout labels).
`docs/TODO_VIEWER_HIDE_PARTS.md` (owner, Dec 21: hide / fade the selected part in the assembly view, undoable, the part keeps its pose and steps; tool names on hover; a UX pass; **revision 3 Dec 21 after two outside reviews; A, B and the do-first part of C built Dec 21 (`js/core/visibility.js`, `ui/visibility.js`, `ui/tooltip.js`), see docs/VIEWER.md 3.8; C5, C9, C10 left; no real-device touch test**).
`docs/TODO_VIEWER_PWA_IMPORT.md` (owner, Dec 21: an open, versioned **build package** (zip: printable 3MF + parts + assembly instructions + evidence; written spec, schemas, validator, examples) that every `package` stage emits, plus the viewer as an installable offline app that opens it, a bare `.3mf` / `.stl`, or a zip; modular and standalone; **revision 3 Dec 21 after two outside reviews: security baseline (CSP with no inline script or blob, worker, streaming caps), static Cloudflare host, tickets A / B1 / B2 / C, spec 0.1.0, licence undecided; not started**; Opus may push back).
`docs/VYWR_SITE_DESIGN_PLAN.md` (owner, Dec 21: domain **vywr.app**, **bought and on the owner's Cloudflare account**; who the site is for, pages, Blueprint on pages, phases P0 to P5, open decisions; logo and tagline in `docs/BRAND.md`; **deployed Dec 21 (Worker `vywr-app`, custom domain in `site/wrangler.jsonc`)**; redeploy: `cd site && npm run build && npx wrangler deploy`; `www` redirects through `site/www/`).
`docs/TODO_VIEWER_SITE.md` (owner, Dec 21: landing page, Astro 5 static site in `site/` for `vywr.app`, review of Dec 21 viewer changes; **done Dec 21**, see `docs/VIEWER_SITE.md` and `docs/ASTRO_SITE.md`; deployed Dec 21, licence undecided).
`docs/TODO_BYOK_AGENT_PIPELINE.md` (owner, Dec 21: open-source packaging + Bring Your Own Key (BYOK) Prompt-to-3D agent runner supporting Anthropic, OpenAI, Gemini, OpenRouter, DeepSeek, Groq, Mistral, Azure, AWS Bedrock, Cloudflare AI, Ollama/local; **plan written for Opus review; no implementation yet**).
`docs/TODO_TOOLCHAIN_SPEED_AND_3MF_CHECKS.md` (owner, Dec 21: packaging took ~7 min; Claude threaded the packer (now ~88 s) and dropped the degenerate triangles that made Studio flag a non-manifold edge; Opus: a gate on the written 3MF with positive controls, the next 2x in packing time, per-section `rot_step`, a persistent pack cache, the failing selftest check 8; **done Dec 21 (Opus)**: `tools/check3mf.py` in the package stage with controls, a2l_redo2 package 107 s -> 24 s (7.5 s
cached) with an identical 3MF, persistent section cache, stage times in `docs/PIPELINE.md`, check 8 fixed (the validator skipped itself under a symlinked temp dir);
Dec 21 later: the Bambu CLI works headless and is a package-stage gate (`tools/studio_slice.py`); the verify stage's 348 false RENDER FAILED
(new OpenSCAD's empty-result ERROR line) fixed; the open "floating cantilever" on the bracket found (0.3 mm dovetail jaw) and fixed; per-section
`rot=N` and coarse-to-fine angles (default, same layouts, ~3x faster); every non-owner-saved 3MF rebuilt, so the old mesh defect is gone; **closed**).
`docs/TODO_VIEWER_PERF_UI.md` (owner, Dec 19: the web viewer loads slowly and the UI is poor; profile throttled, set budgets, shrink data/code, stage loading, render on demand, redesign for three screen sizes; gates and tests stay green; mostly done Dec 18, see the status block in that file).
`projects/fresnel-300mm-bezel/docs/TODO_ONE_PLATE_BEZEL_V3.md` (owner, Dec 19: bezel as 4 front + 4 rear quarters, printed pivot/knob/tie fasteners, tie tongue vs printed skid, lens springs; **done in CAD Dec 19**: `v3_kit.3mf`, 2 kit plates + the second lens cover with small parts, `bezel_gen_default = 3`; not printed) `projects/fresnel-300mm-bezel/docs/TODO_OPUS_PLATES.md` (plate/part/packer improvements) `docs/TODO_TABLETOP_STAND.md` (stand brief, done in CAD) `docs/TODO_LENS_COVERS_BOTH_SIDES.md` (owner, Dec 18: add a rear cover so both lens faces are covered and the bezel carries as one piece; fit the **already printed** rings, ring geometry frozen; open questions inside) `docs/TODO_RING_LOCK_AND_LENS_FIT.md` (owner's first-print findings, Dec 19: **done in CAD**: 4 M3 ring screws drilled with a printed jig, 6 printed lens springs in two sizes; no ring reprint; not printed) and `docs/TODO_OPUS_PRINT_TIME.md` (cut total print hours; constraints: **total hours is the metric**, 6 h per plate is soft (may run a bit over), no printing after 20:00, mostly printed, supports per object).
**Print-time status (2026-12-17):** T0-T5 and T7 done. The owner answered: flow 12 mm3/s ("probably", untested: calibrate first),
lean profile approved (`PRINT_PROFILE_LEAN`), per-object settings kept, the lens cover is a **sun block** (keep it opaque and >= 1.2 mm), 6-12 h of printing a day.
T6 (headless slice) is still open.
**Owner, Dec 17 (revised): minimise TOTAL print time for all parts; 6 h per plate is not a hard limit.** Packing = fewest plates (each costs
`PLATE_SETUP_H`), hours evened out between them, every plate laid out square and centred. Calibrated on the owner's Studio at 8 mm3/s (Dec 22; was 12 mm3/s, Dec 17).

## Toolchain
- OpenSCAD **snapshot with Manifold** (`brew install --cask openscad@snapshot`; the plain `openscad`
  cask is disabled). Always call it through `tools/scad.sh`, which finds the binary (`$OPENSCAD`, the macOS app,
  `openscad-nightly`, `openscad`) and adds `--backend=manifold` when supported. Plain OpenSCAD 2021 (CGAL) works, slower.
- Python 3 + numpy for `tools/stlcheck.py`; the plate packer and `overhang_scan.py` also need opencv-python (+ matplotlib for layout PNGs).
  The verification suites (`tools/verify_lib.py`, Fresnel, spin-battle) also need scipy, trimesh and manifold3d. Homebrew Python lost all of them on Dec 22:
  `tools/python.sh` automatically selects `~/.venvs/3dmodel/bin/python3` (`pipeline.sh`, `build.sh`, `selftest.sh` and the project template call it; how to rebuild the venv: `LEARNED.md`).
- After changing anything under `tools/`, `lib/`, `printers/` or `templates/`, run `tools/selftest.sh`.
- OpenSCAD PNG export needs a GL context and fails headless — verify numerically, not by screenshot.

## Bambu Studio multi-plate 3MF
`tools/make_bambu_project.py out.3mf --bed WxH plate_a.stl plate_b.stl ...` = one plate per STL, parts pre-arranged inside each STL.
Parts are arranged per plate (many parts on each plate, not one per plate) by `tools/pack_parts.py`, driven by `AUTOPACK` in `build.conf`
(see `docs/PLATE_PACKING.md`). `make_bambu_project.py` mirrors a Studio-saved project (needs `Metadata/project_settings.config` or Studio drops all plates; plate grid = ceil(sqrt N) columns,
pitch 1.2 x bed, y negative per row). Read `docs/BAMBU_3MF.md` before touching it and verify with the CLI log recipe there.
Never build a single-row plate layout; never hand-roll a 3MF without `project_settings.config`.

## Design conventions for `.scad` files
1. **All critical dimensions are parameters at the top**, with units and a comment. Derived values below, never inline magic numbers.
2. A `render_part` string selects `"assembly"`, every printable part, and every build plate. Each printable part is emitted
   **in print orientation, flat on z=0, zero supports**. Add parts to the selector AND to `build.conf` `PARTS`.
3. `assert()` every hard requirement (e.g. `pocket_depth > lens_edge_thick`) and `echo()` a summary of key derived numbers.
   Float equality in asserts must use a tolerance (`abs(a-b) < 1e-6`).
4. **Print rules**: overhangs <= 45 deg or bridges <= ~7 mm; use teardrop holes for horizontal bores; bridged-hole helper
   (`bridged_pocket_hole`) for counterbores that print as roofs; snap/flexure features are 2D XY profiles extruded along Z
   (flex in the print plane, never across layer lines); keep sliding clearances in named parameters (`snap_clearance`, `dovetail_clearance`).
5. **Hard stops for anything that could pinch or crush**: the stop must be a face-to-face contact, not a fastener preload.
6. Prefer **one STL printed N times** over N distinct STLs; check symmetry before claiming two halves are identical.
7. **One design, options for the small differences; a variant only for a real geometry change** (owner, Dec 20). Screws or no screws,
   an optional printed part, a bolt-on kit or optional work after printing is an *option* of one part set: print the holes and pilots
   either way and let the screw be optional. List options in `viewer/viewer.json` `"options"` (one switch each, a sensible default) and
   tag their steps with `"option"`. A `MODE_VAR` variant (`build.conf MODES`, viewer `"modes"`) is only for printed parts that must
   differ; every variant passes the same verification. Before adding a variant, say why an option cannot do it.
8. Design for the user's printer: bed and height come from `printers/<PRINTER>.conf` (A2L: 330 x 320 x 325). Whole-plate layouts are
   tuned for default dimensions — keep a warning/echo when a parameter change invalidates them.
9. **Modular parts that nest, not parts sized to fill the bed** (owner, Dec 20, from the Fresnel bezel). The v2 half rings were made as
   big as the A2L bed allows: each covered ~75 % of it, so the two halves took a plate each with the rest of the plate empty, and the
   owner printed two half-ring plates. The v3 quarters (233 x 62 mm, 14 % of the bed each) put all 8 ring pieces on ONE plate with small
   parts in the gaps (`a2l_bezel.3mf`: 2 plates, 6.2 h and 5.8 h). So: split a large part into identical modules (rule 6) joined by keys, dovetails
   or screws, sized so several share a plate and nest (arcs stack, bars lie side by side); aim for every plate under `PLATE_SOFT_H`
   (7 h on the A2L). The bed size is a limit, never a target. `stlcheck --big` (build.conf via `BIG_PART_SHARE`, 0.40) warns on any part
   whose footprint covers more than 40 % of the bed; a part that must stay one piece goes in `BIG_PARTS_OK` with its reason (a lens
   cover with no seam over the lens). Before you design a big part, sketch the plate: how many fit, what fills the gaps, hours per plate.

## Print rules the gates enforce (numbers in `docs/DESIGN_RULES_A2L.md`)
- Support scan in every build: no island, no cantilever > 2 mm; bridges > 10 mm are reported. A part that cannot comply goes in
  `SUPPORT_EXCEPTIONS` with its reason in the project's docs, and supports are then enabled for that object only.
- Strict lip tier (Dec 20): a step on a part's outside skin over `LIP_STRICT` (0.6 mm) fails too (Studio calls a 0.9 mm one a "floating
  cantilever"). Give it a 45 deg underside (`overhang_step`, `support_chamfer`), or list that one lip in `LIP_EXCEPTIONS` (`mode/part@z reason`).
- When the owner reports a Studio warning, log it in `verify/studio_warnings.txt` (`tools/studio_warnings.py` fails while one is `open`).
- **Total print hours for all parts is THE objective (owner, Dec 17).** Per plate, 7 h is a soft limit (`PLATE_SOFT_H`, owner Dec 20; was 6): plates may run a bit
  over and are reported, never split just to stay under it (each extra plate costs `PLATE_SETUP_H`, ~11 min, for nothing). The packer has no
  per-plate cap (`PLATE_TARGET_H` empty): fewest plates per section, then the hours evened out between those plates (`--balance`, same total;
  a plate must still end before 20:00, so avoid 10 h + 2 h pairs). Beyond plate count, hours come from plastic: at a flow cap (8-12 mm3/s)
  less volume = less time, so cut volume (profile, wall/infill, geometry) to cut hours.
- **Print priority (owner, Dec 19; `docs/PRINT_PRIORITY.md`):** rank parts before packing. Parts that unblock already-printed ones (fit kit, jig, springs, fixes) go on the first free plate, then the critical path, then spares and covers; printed plates are frozen (never repack them, never overwrite the owner's saved project). Section order (`>>`) in AUTOPACK is print order. Report the order and hours per plate.
- Plate layout: parts square to the bed (0/90 deg) where they fit, grouped compactly and centred on the bed (`pack_parts.py` tidy pass);
  nested free angles only where the parts cannot fit otherwise (ring halves). Never leave a plate with a part alone in a corner.
- Time model = `TIME_CALIB` x model + `PLATE_SETUP_H` per plate, fitted by `tools/time_calib.py` to the newest Studio slice in
  `verify/studio_slices.txt` (one block per slice; the last block counts). Report hours as "calibrated model, +-10 %" and add every new
  Studio slice the owner sends as a new block.
- Material PETG, light colour. PETG parts >= 250 mm in both axes: brim >= 5 mm (`print_a2l_brim`) or mouse ears.

## Workflow for any new or changed part
1. Read `projects/<p>/docs/` and the top of the `.scad` first — they record decisions and known limits. Use `lib/printlib.scad` helpers in new parts.
2. Edit `src/*.scad`. Compile the affected part: `OpenSCAD --backend=manifold -o /tmp/x.stl -D 'render_part="..."' file.scad`.
3. `tools/pipeline.sh projects/<p> build` — must finish with every STL **watertight (`open_edges=0`) and within the bed** in **every mode**.
4. Run `tools/pipeline.sh projects/<p> verify` (new projects use `tools/verify_lib.py` in-process with manifold3d; Fresnel uses `verify/run_interference.sh`). Expected result for a healthy design is `EMPTY`
   everywhere **except intentional press/snap interference** (document each exception and verify with `check_press_fit` / `TAG=_PRESS` + ribs-off EMPTY). A gate that always fails is
   ignored (Dec 22: `run_all.sh` failed on the v4 press fits for a day). Always run a **positive control** (`Suite.finish()` enforces at least one)
   so an empty result means something. Run `tools/python.sh tools/thin_wall_scan.py --warn-wall 1.26` on new/changed STLs to catch sub-3-line jaws before Studio sees them.
5. Kinematics & function: sweep any sliding/twisting/meshing motion in steps (`check_sweep`) at both ends of clearance play, check `check_all_pairs`, and for any moving mechanism simulate the real function with friction and list every surface touching after release (`check_contacts`).
6. If the part set or sizes changed, re-run `tools/pipeline.sh projects/<p> package`; before committing any regenerated `.3mf`, run `tools/python.sh tools/diff3mf.py --git` to check part counts, plate names, and owner-saved (`Metadata/plate_1.png`) marks.
7. Update `docs/` (BOM, findings, caveats) and `LEARNED.md` in the same change. Stage files by name (never `git add -A`).

## Definition of done / how to report
- Say exactly what was **verified** (compiled, manifold, boolean interference, bed fit) versus **not verified**
  (physical print fit, snap-fit strain by FEA, real lens tolerances). Never imply a part is print-tested when it is not.
- Report numbers (clearances, margins, volumes) rather than adjectives. Surface tight margins (e.g. 2.6 mm plate margin).
- Ask the user before changing printer/bed assumptions, lens or hardware specs they supplied, or deleting legacy files.

## Gotchas learned (OpenSCAD / this codebase)
- Modules cannot be passed as arguments; use `children()`.
- OpenSCAD writes **no file** for an empty result, so a check that reads its output must delete the old file first (run_interference.sh
  reported a previous run's volume until Dec 17).
- A sun block / light cover must have no through-slit (a flexure cut through it): light through a slit is still focused. Put snap arms outside it.
- `[0 : n-1]` with `n = 0` iterates backwards (0,-1) — guard zero counts.
- Coplanar mating faces give ~0 mm3 intersections (`-0.0`); treat |vol| < 1 as contact, not overlap.
- A 45 deg dovetail flank offset by dz must also be offset by dz horizontally (v2 had a 0.5 mm slip: clearance became 0.7/side).
- Tapered dovetail: slot taper must equal the rail taper; clearance then falls uniformly with insertion depth. A uniform slot on a tapered rail cannot wedge.
- Anything that screws or pins through a part must be accessible **after** the mating step (v2 Mode B: nut captive in the rear ring pressed in before joining; bolt enters from the top afterwards).
- Radial positions of holes at an arc offset need `asin(x/R)`, not `x/R` in degrees-per-mm (0.7 mm error otherwise).
- Print orientation can make a feature impossible (rail socket tower pointing below the bed) — design the tower so the part flips cleanly.
- A lone 330.8 mm half-ring does not fit a 330 mm bed unrotated; rotate 45 deg (`single_part_rot`) or use the nested plate layouts.
- Report plate margins from the 3MF, not from the STL; and read the printer's real printable area/skirt/brim from the slicer profile
  (`/Applications/BambuStudio.app/Contents/Resources/profiles/BBL/machine|process`) instead of assuming.
- **The Bambu Studio CLI slices headless** (`BambuStudio --slice 0 --outputdir d file.3mf`, ~12 s; only `--load-settings` segfaults). This file said
  it segfaults until Dec 21 although `docs/BAMBU_3MF.md` had found it working on Dec 20, so Studio's warnings reached us only through the
  owner. When a lesson contradicts a higher-priority document, correct that document in the same commit. `tools/studio_slice.py` runs it on
  every packaged 3MF. Before trusting a "tool X does not work here" note, re-test it with the smallest call and record the exact flag.
- A wall, jaw or rib thinner than ~2 extrusion lines (0.8 mm) next to a bore or slot passes the support scan and is still a "floating
  cantilever" to Studio (it drops sub-line regions). Bisect a slicer warning by slicing clipped copies.
- **NEVER design a thin dovetail jaw again (owner, Dec 21).** The Fresnel trunnion's inner jaw printed badly on every print (the owner
  welds it with an ultrasonic knife). A dovetail jaw is >= 3 lines (1.3 mm) at its root, asserted in the SCAD (`docs/DESIGN_RULES_A2L.md`
  "Walls"), or it gets real support; 2 lines that Studio happens to slice is not enough. Sketch the jaw in section before placing the slot.
- Tool upgrades change messages and output: OpenSCAD 2026.12 prints `ERROR: Current top level object is empty.` for an empty (passing)
  interference result, and writes double-precision ASCII STL, which exposed a 0.01 mm overlap in the pivot puck as doubled edges. Match a
  tool's specific message, never a bare `ERROR:`; keep positive controls for both outcomes; never overlap two solids by 0.01 mm at the
  same radius (overlap inside the smaller one instead).
- **A cache keyed on a file's hash needs a producer that writes the same bytes twice** (Dec 21). `make_bambu_project.py` used `uuid4` and
  zip timestamps, so the Studio slice cache never hit and every package run re-sliced ~10 min of files. Check two runs give one hash.
  And time a step before writing how long it takes: "the viewer checks take 30 minutes" was 55 s when measured.
- After changing parts or plates re-run: `tools/pipeline.sh projects/<p>` (build, verify, package every 3MF in `AUTOPACK` and `PACKAGES`).
