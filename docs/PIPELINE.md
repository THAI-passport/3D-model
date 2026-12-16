# Prompt → printable file pipeline

| # | Stage | Input → output | Tool | Gate (must pass to go on) |
|---|---|---|---|---|
| 1 | Spec | prompt → `spec.md` | `tools/new_project.sh <name> "<prompt>" <printer>` | every requirement checkable; unknowns listed as open questions or recorded defaults |
| 2 | Design | spec → `src/<name>.scad` | OpenSCAD, rules in `AGENTS.md` | all dimensions are parameters; `assert()`s for hard requirements; every part in print orientation, no supports |
| 3 | Mesh | SCAD → `exports/<mode>/*.stl` | `tools/pipeline.sh <p> build` (`build.sh` + `scad.sh`) | compiles in every mode |
| 4 | Validate | STL → report | `stlcheck.py` (in build) + `verify/run_all.sh` (`pipeline.sh <p> verify`) | watertight, fits bed and height of `printers/<id>.conf`; interference = 0 with a positive control; project checks (motion sweeps, stability, strength hand-calcs) PASS |
| 5 | Package | STL → `exports/<mode>/*.3mf` | `pipeline.sh <p> package` (`make3mf.py`, `make_bambu_project.py`) | `AUTOPACK` entries = many parts nested per plate (`pack_parts.py`) into one multi-plate Bambu Studio project; `PACKAGES` entries = single/hand-listed parts |

Then slice (Bambu Studio), print, and write what was and wasn't verified in the project's `docs/`.

## Files that drive it
- `printers/<id>.conf` — `BED=WxH`, `MAX_Z`, `NOZZLE`, `MAX_BED_C`, `ENCLOSED`, `MATERIALS`, `MIN_MARGIN`. Add a file to support another printer.
- `projects/<p>/build.conf` — `SCAD`, `MODE_VAR`, `MODES`, `PARTS` (render_part values), `PRINTER`,
  `AUTOPACK` (one line per 3MF: `name|margin_mm|gap_mm|step_deg|items`, items = `@GROUP`, `part[:count]` or `--opt=value`) -> parts are nested onto as few plates
  as possible, see `docs/PLATE_PACKING.md`; `PACK_OPTS` / `PACK_GROUPS` apply to every AUTOPACK line (restarts, parts kept together); `PACKAGES="name=part,part ..."` = hand-listed, one part (or STL) per plate.
- `projects/<p>/verify/run_all.sh` — project checks; exit non-zero on failure.

## Importing a mesh instead of designing one
Put the STL in `exports/<mode>/`, list it in `PACKAGES` or an `AUTOPACK` group (not `PARTS`, which build.sh would try to render), check it with
`python3 tools/stlcheck.py --bed WxH --max-z Z file.stl`, then run `pipeline.sh <p> package`. Meshes that are not watertight must be repaired first.

## Toolchain
OpenSCAD snapshot with Manifold is fastest (`brew install --cask openscad@snapshot`); `scad.sh` adds `--backend=manifold`
only when the binary supports it, so plain OpenSCAD 2021 (CGAL) also works, just slower. Python 3 with numpy;
`trimesh` + `manifold3d` for mesh boolean checks (`verify/stand_check.py`); opencv + matplotlib for the plate packer.
