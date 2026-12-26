# One-shot: a prompt in words → a checked 3MF for the A2L

How an agent turns a single request into printable files without a second round, and what the user can put in the prompt to
make that possible. The pipeline it drives is in `docs/PIPELINE.md`, and the numbers it designs to are in `docs/DESIGN_RULES_A2L.md`.

## What a good prompt contains (user checklist)
Copy this, fill what you know, and leave the rest; the agent records a default for each gap and lists it in `spec.md`.
```
Make: <what it is and what it does>
Size / fit: <measured dimensions of what it mates with, in mm, and how you measured them>
Hardware: <none | e.g. 4x M3x12 + nuts, 2x 608 bearings>
Loads: <what it holds, how heavy, any motion>
Where: <indoor / outdoor / near heat>
Material: PETG (default) | PLA | TPU
Print budget: <total hours you accept> (default objective: least total hours; plates ~7 h soft), supports: none (default)
Look: <any shape or style constraints>
Variants: <e.g. screw version and tool-less version>
Interactive demo: <none | e.g. launch strength & angle simulation for the web viewer>
```
Measured dimensions matter most. A guessed mating size is the most common reason a first print doesn't fit.

## Agent procedure
1. `tools/new_project.sh <name> "<prompt>" bambu_a2l`. Fill `spec.md`: every requirement checkable, every unknown either an
   open question (if it changes the design) or a recorded default (if it doesn't). Don't stop for questions a default can
   cover; do stop for user-supplied dimensions that are missing and would change the fit.
2. Write `src/<name>.scad` from the template:
   - `include <../../../lib/printlib.scad>`
   - parameters at the top, with units
   - `assert()` for every hard requirement
   - `echo()` a summary of the key numbers
   - one `render_part` branch per printable part, each in print orientation, flat on z = 0
   Use the printlib helpers instead of hand-rolled holes and pockets.
3. Build `PARTS` in `build.conf`. Set `AUTOPACK` with groups in print order (`@A >> @B`) so the user can stop after the most
   important part.
4. `tools/pipeline.sh projects/<name>` runs these gates:
   - **spec**: scadlint (selector ↔ build.conf, no absolute paths, asserts present)
   - **build**: every STL watertight, inside the bed, and passing the support scan
   - **verify**: project checks (template starts with a `tools/verify_lib.py` manifold3d suite + positive controls; `verify/studio_warnings.txt` is gated automatically)
   - **package**: fewest plates (least total hours), hours evened out, parts square and centred, margins ≥ 3.5 mm; plates over `PLATE_SOFT_H` reported; 3MF mesh gate + Bambu Studio CLI slice gate
5. Fix every FAIL in the SCAD, not in the gate. The support scan gives x/y/z for each problem; `tools/thin_wall_scan.py` catches thin jaws/webs (< 2–3 lines) and `tools/bisect_warning.py` isolates unclear Bambu Studio warnings automatically. A `SUPPORT_EXCEPTIONS` entry needs a reason in `docs/`.
   Reusable workspace skills under `.agents/skills/` (`cad-oneshot-design`, `cad-verify-mechanism`, `cad-debug-slicer`, `cad-pack-and-time`, `vywr-viewer-web`) bundle the full checklists.
6. Report to the user:
   - total hours and grams (calibrated model, ±15 %), plate list, smallest margin
   - what was **verified** (compiled, watertight, bed fit, support scan, interference with a positive control) and what was
     **not verified** (physical fit, strength unless hand-calculated, real slicer time)
   - every default taken
7. Before building the web viewer (`viewer/viewer.json`) or packaging a release `.buildpack.zip`, **always ask the user whether they want an interactive Demo tab** (how the printed device is used — e.g. `spin_launcher` or `mechanism`, and which parameters/controls to expose) or Assembly + Plates only, unless they already answered it in the prompt. Static parts (brackets, covers, spacers) usually need no demo.
8. Commit and push to `main` (AGENTS.md).

## When the one shot should not be one shot
Ask first, before designing, when:
- a mating dimension or hardware spec is missing and no standard part implies it;
- the part cannot fit the bed in one piece (it then needs a split and a joint design);
- the user's total-hours budget cannot be met at the requested size; say what would have to change.

## Self-check of the toolchain
`tools/selftest.sh` builds the template project end to end in a temp copy. It also checks that scadlint and the support-scan gate
fire on deliberately broken input. Run it after changing `tools/`, `lib/`, `printers/` or `templates/`.
