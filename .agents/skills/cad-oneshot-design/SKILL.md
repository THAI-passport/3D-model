---
name: cad-oneshot-design
description: >-
  Design a new FDM-printable parametric OpenSCAD mechanical model in this repo from prompt to
  verified multi-plate 3MF. Use whenever starting a new 3D-printed project, adding a new part,
  or redesigning mechanical geometry for the Bambu Lab A2L / P2S.
---

# One-Shot Parametric FDM Design (`projects/<name>`)

Follow this procedure whenever designing a new part or project in this repository. All rules below come from real print and slicer failures recorded in `LEARNED.md` and `docs/DESIGN_RULES_A2L.md`.

## 1. Before Writing OpenSCAD
1. **Ask first only when blocked**:
   - A mating dimension or bought-part measurement is missing and no standard hardware implies it (never trust nominal advertised sizes: a "300 mm" lens was 296 mm — design a take-up spring or ask for caliper measurements).
   - Hardware assumptions: ask what fasteners are on hand; default to **all-printed fasteners** if none are confirmed.
   - Ambiguous size words ("very long", "large"): clarify with a number before sizing to the full printer height.
   - The part cannot fit the printer bed in one piece and requires a split + joint.
2. **Check reuse first**: before designing a second part, check whether an existing part flipped over or mirrored solves the job (one STL printed twice beats two unique STLs).
3. **Sketch the plates before fixing dimensions** (`AGENTS.md` rule 9):
   - The bed is a limit, never a target. Do not size a part to fill the bed (`stlcheck --big 0.40` flags >40% footprints).
   - Split large rings/frames into identical nesting modules (`sector_mask_2d` in `lib/printlib.scad`) joined by crush-ribbed keys or screws so several share one plate under `PLATE_SOFT_H` (7 h).
   - Exception: check whether one thin continuous ring lets big parts nest *inside* it better than 8 loose pieces.
4. **One design, options for small differences** (`AGENTS.md` rule 7):
   - Screws vs printed pins, optional add-ons, or post-print steps are viewer `"options"`, not a second `MODES` variant. Only add a mode when printed parts must genuinely differ.

## 2. Scaffold and Write `src/<name>.scad`
1. Run `tools/new_project.sh <name> "<prompt>" bambu_a2l`.
2. Fill `projects/<name>/spec.md` with checkable requirements, open questions, and explicit defaults.
3. Build on `include <../../../lib/printlib.scad>` — **prefer library helpers over hand-rolled geometry**:
   - **Holes & pockets**: `teardrop_hole_x/_y` (horizontal non-screw bores only — **screw holes must be round**, stand vertical or bridge), `bridged_counterbore` (bed-side pockets), `cone_roof_hole` (blind vertical holes & closed tubes at <=42°), `nut_trap_top`, `insert_hole_top`.
   - **Bed & overhangs**: `foot_chamfer_extrude` (kills elephant's foot), `overhang_step` / `support_chamfer` (required for any outside-skin step >0.6 mm!).
   - **Fasteners & joints**:
     - Press fits: `crush_peg` / `crush_ribs_2d` on a clear body with an `enabled` switch (never rely on uniform clearance alone, which wobbles).
     - Loose rotational drives (>=0.3 mm/side): `cross_drive_2d` + assert `cross_drive_play_deg(...) < 10` (never a small hex).
     - Printed threads: `printed_thread_rod` + `printed_thread_tip_cut`; join plain shafts **only inside `printed_thread_minor_r()`** (never overlap 0.01 mm at the same radius: float32 slivers!).
     - Knobs: `flower_knob` (deep filleted valleys, h >= 16 mm — shallow-scallop knobs slip).
     - Gears: `pinion_cut_2d` + `rack_bar_2d` (conjugate by construction).
     - Modular rings: `sector_mask_2d` (always includes `[0, 0]`, never a chord).
     - Snap lids/covers: >=4 latches around a disc (2 opposite snaps act as a hinge and peel off), `snap_ok()`, `snap_torsion_ok()` (`L/t <= 12`), and `snap_force()` aiming for 15–20 N per lock arm; no through-slits in a light/sun block.
4. **Hard assertions at the top of the SCAD**:
   - Every dovetail jaw or wall next to a bore/slot: `assert(jaw_root >= jaw_min, ...)` (`>= 1.3 mm`, 3 lines — owner Dec 21 rule).
   - Structural walls `>= wall_min(4)` (~1.7 mm); non-structural `>= wall_min(2)` (0.84 mm).
   - Guard zero-count ranges (`n > 0` before `[0 : n - 1]`).
   - Emit `echo(str("KV name=", val));` for every dimension `verify/check.py` needs.
   - Check every feature in its **print orientation** (upside-down parts invert teardrops and ramps!).

## 3. Build, Scan, Verify, Package
Run the full pipeline (uses `tools/python.sh` automatically):
```bash
tools/pipeline.sh projects/<name>
```
Then run the thin-wall / jaw check on exported STLs:
```bash
tools/python.sh tools/thin_wall_scan.py --warn-wall 1.26 projects/<name>/exports/<mode>/*.stl
```
Fix every failure in the SCAD, not by loosening a gate. Report exact verified vs not-verified facts, clearances, margins, hours, and grams.

## 4. Packaging the Web Viewer & Build Package
- Before writing `viewer/viewer.json` or releasing a `.buildpack.zip`, **always ask the user whether to add an interactive Demo tab** (how the printed device is used — e.g. `spin_launcher` or `mechanism`) or keep Assembly + Plates only, unless their prompt already answered it. Static items rarely need a demo; moving mechanisms and toys often benefit from one. See `.agents/skills/vywr-viewer-web/SKILL.md`.
