# Prompt → printable file pipeline

| # | Stage | Input → output | Tool | Gate (must pass to go on) |
|---|---|---|---|---|
| 1 | Spec | prompt → `spec.md` | `tools/new_project.sh <name> "<prompt>" <printer>`; `pipeline.sh <p> spec` runs `scadlint.py` | every requirement checkable; unknowns listed as open questions or recorded defaults; scadlint ok (every `PARTS` name has a `render_part` branch, mode variable exists, no absolute paths, includes resolve, `LIP_EXCEPTIONS`/`BIG_PARTS_OK`/`AUTOPACK` groups valid) |
| 2 | Design | spec → `src/<name>.scad` | OpenSCAD + `lib/printlib.scad`, rules in `AGENTS.md` and `docs/DESIGN_RULES_A2L.md` | all dimensions are parameters; `assert()`s for hard requirements; every part in print orientation, no supports |
| 3 | Mesh | SCAD → `exports/<mode>/*.stl` | `tools/pipeline.sh <p> build` (`build.sh` + `scad.sh` + `python.sh`) | compiles in every mode |
| 4 | Validate | STL → report | `stlcheck.py` + `overhang_scan.py` (in build) + `thin_wall_scan.py` (optional/diagnostic) + `verify/run_all.sh` (`tools/verify_lib.py`) + `studio_warnings.py` (`pipeline.sh <p> verify`) | watertight and a closed 2-manifold at float32 (`stlcheck.py`), fits bed and height of `printers/<id>.conf`; **support scan: no island, no cantilever > 2 mm, no outside lip > 0.6 mm** (else listed in `SUPPORT_EXCEPTIONS`/`LIP_EXCEPTIONS`); interference = 0 with positive controls (`verify_lib.py`); no open Studio warnings; project checks (motion sweeps, stability, strength hand-calcs, functional physics simulation) PASS |
| 5 | Package | STL → `exports/<mode>/*.3mf` | `pipeline.sh <p> package` (`make3mf.py`, `make_bambu_project.py`) | `AUTOPACK` entries = many parts nested per plate (`pack_parts.py`) into one multi-plate Bambu Studio project, every plate ≤ `PLATE_TARGET_H` (calibrated model hours); `PACKAGES` entries = single/hand-listed parts. Every written 3MF passes `tools/check3mf.py` (each mesh a closed oriented 2-manifold, also after a float32 position weld as Studio stores it; part count and volume = the STLs). Then Bambu Studio's own CLI slices it (`tools/studio_slice.py`, cached by file hash; SKIP when Studio is missing, `STUDIO_SLICE=0` off): it must slice, put every object where the item transform says (0.1 mm), and give no warning unless `verify/studio_warnings.txt` accepts that object. Single parts are written as Studio projects too (a plain 3MF has no printer, and Studio refused the 301 mm lens cover). Packed parts are written from their own STL, placed by the 3MF transform from `plate_NN.place.json`; packed sections are cached in `~/.cache/3dmodel-pack/sections` (`PACK_FRESH=1` repacks). A 3MF saved from Bambu Studio (it has `Metadata/plate_1.png`) is the owner's project and is kept, not rewritten (`OVERWRITE_SAVED=1` to replace it). Beside every print file: `<name>.buildpack.zip`, an open build package (plates + parts + assembly + claims, `docs/BUILDPACK_SPEC.md`), validated, git-ignored unless listed in `BUILDPACK_RELEASE` |

Then slice (Bambu Studio), print, and write what was and wasn't verified in the project's `docs/`. After slicing, add the Studio times
to `verify/studio_slices.txt` (one `settings:` line per slice, with `printer=<id>`) and run `tools/time_calib.py` on it: it fits each printer's
newest slice on its own and flags a printer conf whose `TIME_CALIB` is off by more than 0.05. Studio's warnings go in `verify/studio_warnings.txt`
(`tools/studio_warnings.py`: an `open` line fails the project checks). Before packing for another printer, `tools/fit_report.py projects/<p> [printer]`
lists the parts that do not fit its bed or height.
How to write the prompt and the agent's one-shot procedure: `docs/ONESHOT.md`. Toolchain self-test: `tools/selftest.sh`.

## Files that drive it
- `printers/<id>.conf` — `BED=WxH`, `MAX_Z`, `NOZZLE`, `MAX_BED_C`, `ENCLOSED`, `MATERIALS`, `MIN_MARGIN`, and the print setup the time model uses:
  `PRINT_LAYER`, `PRINT_LINE`, `PRINT_FLOW` (filament max volumetric speed, mm³/s), `TIME_CALIB` and `PLATE_SETUP_H` (fitted by `time_calib.py`:
  Studio h = calib x model + setup per plate), `PLATE_SOFT_H` (owner's soft per-plate limit: reported, not enforced), `PLATE_TARGET_H` (hard cap
  for the packer; empty = none, the default: fewest plates = least total time, hours evened out), `FILAMENT` (preset in the 3MF template).
  Add a file to support another printer.
- `projects/<p>/build.conf` — `SCAD`, `MODE_VAR`, `MODES`, `PARTS` (render_part values), `PRINTER`,
  `AUTOPACK` (one line per 3MF: `name|margin_mm|gap_mm|step_deg|items`) -> parts are nested onto as few plates as possible, see `docs/PLATE_PACKING.md`.
  Items: `part[:count]`, `@NAME` (expands `NAME_ITEMS="..."` defined in build.conf), `@EXTRA` (expands `EXTRA_<mode>`, per-mode parts),
  `--opt=value` (passed to `pack_parts.py` for the whole line, e.g. `--brim=5`), and `>>`, which starts a new section: sections are packed
  separately and their plates follow each other, so `@BEZEL >> @STAND >> @COVER` prints in that priority order and you can stop after any section.
  `PACK_OPTS` / `PACK_GROUPS` apply to every AUTOPACK line (restarts, parts kept together); `PRINT_PROFILE` = per-part walls/top-bottom/infill, used by
  the time estimate and written per object into the 3MF; `PACKAGES="name=part,part ..."` = hand-listed, one part (or STL) per plate.
  `SUPPORT_EXCEPTIONS="mode/part ..."` = parts allowed through the support scan; each needs its reason in the project's `docs/`.
  `LIP_EXCEPTIONS` = one line per outside lip over `LIP_STRICT` (default 0.6 mm) that stays: `mode/part@z reason` (mode may be `*`, z may be
  `z0-z1`); the build fails on any other lip and on an entry without a reason (`docs/DESIGN_RULES_A2L.md` "Overhang lips").
  `SPARE_<part>=N` = N of that part's copies are spares: the package report prints "spares included: N of M <part>".
- `projects/<p>/verify/run_all.sh` — project checks; exit non-zero on failure.

## Swapping the printer (plate size) for one run

`USE_PRINTER=<id> tools/pipeline.sh projects/<p> package` repacks for another printer without editing the project: the bed, height, print-time
model and the 3MF project template come from `printers/<id>.conf`, and the plates go to `exports/<mode>/<suffix>/` (suffix = id without `bambu_`; the
viewer data keeps using the project's own printer). In `build.conf`, `AUTOPACK_<id>="name|margin|gap|step|items"` replaces `AUTOPACK` for that
printer, so a smaller bed can carry a different part set (leave out what cannot fit, e.g. a 301 mm cover); with none defined the normal AUTOPACK
lines run and the packer errors on any part that does not fit (run `tools/fit_report.py projects/<p> <id>` first to see which). Add `PACK_ONLY=<name>` / `PACK_MODES=<mode>` to pack just one line.
**Combining plates from several print files (Dec 22):** never merge 3MFs by hand. Add an AUTOPACK line that chains their groups with
`>>` (e.g. `a2l_fix_then_covers|3.5|3|1|@BEZEL_FIX --max-hours=7 >> @COVER`) and run `PACK_ONLY=<name> tools/pipeline.sh projects/<p> package`.
With the same margin/gap/step/options each section hits the pack cache, so the combined 3MF (3 plates, Studio-sliced, checked) takes ~23 s.
`PRINT_PROFILE_<id>="part:walls:top/bottom:infill% ..."` likewise replaces `PRINT_PROFILE` for that printer. A "printer" id may also stand for a filament on the same machine: `printers/bambu_a2l_pla.conf` is the A2L loaded with PLA (template `project_settings_a2l_pla.json`: Generic PLA @BBL A2L, gyroid 25 % infill), so `USE_PRINTER=bambu_a2l_pla tools/pipeline.sh projects/<p> package` writes `exports/<mode>/a2l_pla/`. Its TIME_CALIB is the PETG one (not calibrated for PLA).
To add a printer: copy `printers/bambu_p2s.conf`, set BED/MAX_Z, and make its template with
`tools/bambu_templates/set_printer.py "<machine preset>" "<process preset>" "<filament preset>" --template project_settings_a2l.json --out project_settings_<id>.json`
(presets resolved from Bambu Studio's own profiles); name it in `BAMBU_SETTINGS`. Time hours are the A2L calibration until a slice of the new printer
is added to `verify/studio_slices.txt`. Open the first 3MF in Studio and check printer name, bed outline and the plate list.

## Importing a mesh instead of designing one
Put the STL in `exports/<mode>/`, list it in `PACKAGES` or an `AUTOPACK` group (not `PARTS`, which build.sh would try to render), check it with
`python3 tools/stlcheck.py --bed WxH --max-z Z file.stl`, then run `pipeline.sh <p> package`. Meshes that are not watertight must be repaired first.

## Toolchain
OpenSCAD snapshot with Manifold is fastest (`brew install --cask openscad@snapshot`); `scad.sh` adds `--backend=manifold`
only when the binary supports it, so plain OpenSCAD 2021 (CGAL) also works, just slower. `tools/python.sh` locates the
repo venv (`~/.venvs/3dmodel/bin/python3`) automatically (numpy, opencv-python-headless, matplotlib, scipy, trimesh, manifold3d).
Diagnostic & pre-commit tools: `tools/thin_wall_scan.py` (thin jaws/webs & slicer-dropped layers), `tools/bisect_warning.py`
(binary-searches Bambu Studio warnings to x/y/z), `tools/studio_time.py` (parallel what-if slicing with an owner-saved
`--ref` settings 3MF), `tools/diff3mf.py` (diffs modified 3MFs against HEAD and flags Studio's `Metadata/plate_1.png` mark).

## Stage times (Dec 21, MacBook, Fresnel project, every mode and package; last rows measured after the Dec 21 speed-ups)
| stage | time | note |
|---|---|---|
| spec | 0.1 s | `scadlint.py` |
| build | 42 s | every part x every mode, then `stlcheck.py` and the support scan |
| verify | 120 s | interference renders; most of it OpenSCAD |
| package, cold | 116 s | 25 3MFs (4 owner-saved ones kept); each packed section is cached afterwards |
| package, `a2l_redo2` alone | 24 s cold, 7.5 s cached | was 107 s before the lower-bound early stop, about 7 min before the threaded packer |
| viewer | 65 s | `build_viewer.py` + node tests |
| viewer checks, `build_viewer.py --recheck` | 24 s (was 55 s) | booleans in-process with Manifold (Dec 21 later); plates read 6 s (was 18 s) |
| package + viewer, every 3MF changed | 9 min 57 s | 44 Studio slices, 12 to 26 s each; this is the cost of any change that touches every file |
| package + viewer, nothing changed | 2 min 52 s | every Studio slice `[cached]`: the 3MFs are now byte-identical run to run (uuid5, fixed zip dates) |
| package, nothing changed (Dec 22) | **22 s** (was 226 s) | unchanged print files and build packages are skipped (below) |
| package + viewer, brackets and covers changed (Dec 22) | 13 min 43 s | ~29 sections repacked, 15 fresh Studio slices; slices run side by side gain little (3 files: 74 s serial, 63 s parallel: Studio already uses the cores) |
`PACK_FRESH=1` ignores the section cache; the cache key includes the packer's own source, so a packer change repacks everything once.
**Unchanged files are skipped (Dec 22).** Each print file has a key: its packed section keys (or part STL hashes), plate names, bed,
profile, and the writer and gate tools (`make_bambu_project.py`, `check3mf.py`, `studio_slice.py`, `verify/studio_warnings.txt`, the
settings template). After a file passes `check3mf` and the Studio slice, the SHA-256 of its bytes is stored under that key in
`~/.cache/3dmodel-pack/files`; a later run with the same key and the same bytes on disk prints `unchanged` and does nothing. A build
package is skipped the same way (key: its 3MF bytes plus the viewer data, viewer spec, design, build.conf and the buildpack tools; stored
only when VALID). `PACK_FRESH=1` or `STUDIO_SLICE=0` turns skipping off; selftest 4g checks both outcomes (an edited 3MF is rewritten).
