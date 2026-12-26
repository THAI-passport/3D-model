---
name: cad-debug-slicer
description: >-
  Diagnose and fix FDM mesh errors, non-manifold edges, overhangs, strict outside lips,
  thin walls/jaws, Bambu Studio floating-cantilever warnings, and physical print fit failures.
  Use whenever build, check3mf, studio_slice, or a real test print fails.
---

# Debugging Mesh, Overhang, Slicer & Physical Fit Failures

Match the failure symptom below to the exact diagnostic tool and proven fix. Never silence a real gate failure — fix the SCAD geometry (or document a deliberate exception with its reason).

## 1. `stlcheck` / `check3mf`: `NOT WATERTIGHT` or `NOT MANIFOLD at float32`
- **Root cause (Dec 21–22)**: Two solids overlapped by `0.01 mm` at the **exact same outer radius** (e.g. a plain shaft entering a thread at major radius, or stacked hexes at the same diameter), creating sub-float32 sliver triangles that collapse into doubled edges when welded at float32.
- **Fix**:
  - Build stepped shafts/pins as one single `rotate_extrude()` polygon or `hull()`, OR
  - Overlap the join strictly **inside the smaller solid** (e.g. inside `printed_thread_minor_r() - 0.05`, or step the narrower solid 0.3 mm into the wider solid below it).
- **Verify**: `tools/python.sh tools/stlcheck.py part.stl` AND `tools/python.sh tools/check3mf.py out.3mf --stl part.stl`.

## 2. `overhang_scan`: `ISLAND`, `CANTILEVER (>2 mm)`, or strict `LIP (>0.6 mm)`
- **Remember print orientation**: upside-down parts invert ramps and teardrops! Inspect coordinates `(x, y, z)` in the **print frame**, not assembly frame.
- **Fixes**:
  - Outside step >0.6 mm (`LIP`): replace flat step with `overhang_step()` or add `support_chamfer()` (45° underside).
  - Bed-side counterbore or nut pocket: use `bridged_counterbore(...)` (2 sacrificial bridge layers).
  - Blind vertical bore or closed hollow tube: use `cone_roof_hole(d, h, angle=45)` (or `42` deg for hollow tubes; never a hemisphere dome).
  - Horizontal non-screw hole: `teardrop_hole_x/_y`. (Screw holes: keep round and print vertical or bridged.)
  - Deliberate rare lip that Studio accepts: add `mode/part@z reason` to `LIP_EXCEPTIONS` in `build.conf` (validated by `scadlint.py`).

## 3. Bambu Studio warns `"floating cantilever"` when `overhang_scan` PASSED
- **Root cause (Dec 21)**: A wall, dovetail jaw, or rib narrower than ~1–2 extrusion lines (<0.84 mm) passes geometric overhang checks, yet Studio drops sub-line regions so layers above float.
- **Step 1 — Run the thin-wall scan**:
  ```bash
  tools/python.sh tools/thin_wall_scan.py --warn-wall 1.26 part.stl
  ```
- **Step 2 — If Studio still warns on an unclear spot, bisect automatically**:
  ```bash
  tools/python.sh tools/bisect_warning.py part.stl --tol 3.0
  ```
  This binary-searches Z, then X, then Y with `manifold3d` + Bambu Studio CLI to print the exact `(x0..x1, y0..y1, z0..z1)` culprit box.
- **Fix**: Widen the jaw/wall to `>= jaw_min` (1.3 mm = 3 lines) and assert it in the SCAD. Check whether an unprinted mating part can yield 0.5 mm — moving an unprinted part is always cheapest.
- **Tracking**: Log Studio warnings in `projects/<p>/verify/studio_warnings.txt` (`date | 3MF: obj | msg | open/fixed/accepted | resolution`). `pipeline.sh verify` automatically fails while any line is `open`.

## 4. Physical Test-Print Failure Triage (Owner Feedback)
| Physical symptom | Real cause | Fix pattern |
|---|---|---|
| Key / peg wobbles in pocket | Uniform clearance alone is not a fit | Keep body clear + add `crush_ribs_2d` / `crush_peg` (0.10–0.20 mm press) |
| Loose wedge backs out | Friction-only loose shim slides back | Use one tapered draw key (angle ~8° < PETG ~17° friction angle) + gravity |
| Insertable part lifts out when mated tilted | Nothing holds it in push-out direction | Press-fit tabs + generous lead-ins top & bottom, or join N small parts into one ring |
| Snap cover peels off | 2 opposite snaps = a hinge; soft arm twists | >=4 latches (every 90°), `L/t <= 12`, hook full face, 15–20 N opening force |
| Friction clamp loosens on rotation | Clamped part drags the nut round | Flat on stud + D-hole keyed washer so rubbing faces bypass the thread |
| Loose hex drive slips / rounds off | High clearance on small hex = 19° play on corners | Replace with `cross_drive_2d` (bites on full faces after ~5–6°) |
| Long thin part wobbles while printing (TPU/tall) | Bed acceleration shakes tall thin wall | Cap max volumetric flow (e.g. 3.2 mm³/s) so head moves smoothly |

## 5. Close the Loop
After fixing a real bug, record what happened, what it cost, and the rule/check that replaced it in `LEARNED.md` (and the project's `docs/LESSONS_LEARNED.md` if project-specific) in the same commit.
