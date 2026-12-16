# AGENTS.md — 3D-printed mechanical parts (OpenSCAD) workspace

Instructions for AI coding agents (Claude Code, Codex, etc.) working in this repo.
Humans: see `README.md`. `CLAUDE.md` just points here.

## What this repo is
Parametric, **FDM-printable** mechanical designs written in **OpenSCAD**, each with its own
verification scripts, exported STLs and documentation. Current projects:

| Project | What | Status |
|---|---|---|
| `projects/fresnel-300mm-bezel` | 300 mm / 360 mm-FL Fresnel bezel + focal rail for a Bambu Lab A2L; v2 has `fastener_mode` = tool-less twist-lock or 4-screw hybrid | v2 geometry verified in CAD only; **never test-printed**. Open: tabletop tilt stand (`docs/TODO_TABLETOP_STAND.md`) |

## Repo layout (every project follows this)
```
AGENTS.md  CLAUDE.md  README.md
tools/                      generic helpers, project-independent
  build.sh                  export all parts x all modes, then verify  (tools/build.sh projects/<p>)
  stlcheck.py               watertight check, volume, bbox, --bed WxH overflow check
  make3mf.py                one STL -> bed-centred 3MF (--center for single parts)
  make_bambu_project.py     several plate STLs -> ONE multi-plate 3MF (Bambu Studio plate list)
projects/<name>/
  README.md                 one-page summary + how to print/assemble
  build.conf                SCAD path, mode variable, modes, part list, bed size
  src/<name>.scad           THE design file (single source of truth)
  verify/                   project-specific checks (interference.scad, run_interference.sh, plate packer)
  exports/<mode>/*.stl      generated; never hand-edit; regenerate with tools/build.sh
  docs/                     AUDIT_AND_BOM.md etc. (findings, BOM, assembly, caveats)
  legacy/                   superseded inputs, kept read-only for reference
templates/new-project/      copy to start a new project
```
Rules: one design file per project; no absolute paths in committed files (use `include <../src/..>`
relative paths); generated artefacts live only under `exports/`; scratch work goes in a temp dir, not the tree.

## Toolchain
- OpenSCAD **snapshot with Manifold** (`brew install --cask openscad@snapshot`; the plain `openscad`
  cask is disabled). Binary: `/Applications/OpenSCAD.app/Contents/MacOS/OpenSCAD`; always pass `--backend=manifold`
  (full-ring CGAL renders take minutes; Manifold takes seconds). Override with `OPENSCAD=...`.
- Python 3 + numpy for `tools/stlcheck.py`; the plate packer also needs opencv-python + matplotlib.
- OpenSCAD PNG export needs a GL context and fails headless — verify numerically, not by screenshot.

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
7. Provide a `fastener_mode`-style switch when the user wants variants; both variants must pass the same verification.
8. Design for the user's printer: bed size comes from `build.conf` (`BED=330x320` for the A2L). Whole-plate layouts are
   tuned for default dimensions — keep a warning/echo when a parameter change invalidates them.

## Workflow for any new or changed part
1. Read `projects/<p>/docs/` and the top of the `.scad` first — they record decisions and known limits.
2. Edit `src/*.scad`. Compile the affected part: `OpenSCAD --backend=manifold -o /tmp/x.stl -D 'render_part="..."' file.scad`.
3. `tools/build.sh projects/<p>` — must finish with every STL **watertight (`open_edges=0`) and within the bed** in **every mode**.
4. Run `projects/<p>/verify/run_interference.sh` for the relevant tests. Expected result for a healthy design is `EMPTY`
   everywhere **except intentional snap interference** (document each exception). Always run a **positive control**
   (deliberately break a clearance with `EXTRA="-D x=-0.5"` and confirm the check turns non-empty) so an empty result means something.
5. Kinematics: if a part assembles by sliding/twisting, sweep the motion in steps and check the volume at each step
   (see the `tw`, `zz`, `dd` variables in `interference.scad`).
6. If the part set or sizes changed, re-run the plate packer (`verify/pack_plates.py`) and update the placement lists in the `.scad`;
   confirm plate volume == sum of part volumes (no overlaps).
7. Update `docs/` (BOM, findings, caveats) in the same change. Re-export STLs last.

## Definition of done / how to report
- Say exactly what was **verified** (compiled, manifold, boolean interference, bed fit) versus **not verified**
  (physical print fit, snap-fit strain by FEA, real lens tolerances). Never imply a part is print-tested when it is not.
- Report numbers (clearances, margins, volumes) rather than adjectives. Surface tight margins (e.g. 2.6 mm plate margin).
- Ask the user before changing printer/bed assumptions, lens or hardware specs they supplied, or deleting legacy files.

## Gotchas learned (OpenSCAD / this codebase)
- Modules cannot be passed as arguments; use `children()`.
- `[0 : n-1]` with `n = 0` iterates backwards (0,-1) — guard zero counts.
- Coplanar mating faces give ~0 mm3 intersections (`-0.0`); treat |vol| < 1 as contact, not overlap.
- A 45 deg dovetail flank offset by dz must also be offset by dz horizontally (v2 had a 0.5 mm slip: clearance became 0.7/side).
- Tapered dovetail: slot taper must equal the rail taper; clearance then falls uniformly with insertion depth. A uniform slot on a tapered rail cannot wedge.
- Anything that screws or pins through a part must be accessible **after** the mating step (v2 Mode B: nut captive in the rear ring pressed in before joining; bolt enters from the top afterwards).
- Radial positions of holes at an arc offset need `asin(x/R)`, not `x/R` in degrees-per-mm (0.7 mm error otherwise).
- Print orientation can make a feature impossible (rail socket tower pointing below the bed) — design the tower so the part flips cleanly.
- A lone 330.8 mm half-ring does not fit a 330 mm bed unrotated; rotate 45 deg (`single_part_rot`) or use the nested plate layouts.
- Report plate margins from the 3MF, not from the STL; and read the printer's real printable area/skirt/brim from the slicer profile
  (`/Applications/BambuStudio.app/Contents/Resources/profiles/BBL/machine|process`) instead of assuming. The Bambu CLI segfaults headless here, so slicing is unverified.
- After changing parts or plates re-run: `tools/build.sh`, then `tools/make_bambu_project.py exports/<mode>/all_plates.3mf --bed 330x320 exports/<mode>/plate_1.stl exports/<mode>/plate_2.stl` for each mode.
