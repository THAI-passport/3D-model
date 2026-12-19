# TODO (Opus): stop sub-2 mm overhang lips reaching Bambu Studio (owner, Dec 20)

## What happened
The owner opened `p2s_bezel.3mf` in Bambu Studio: **"object tilt_trunnion_v3 9 has floating cantilever, re-orient or enable support"**.
Our gate (`tools/overhang_scan.py`, called by `tools/build.sh`) only FAILs a cantilever **> 2 mm** (`--cantilever 2`), so a 0.8 mm lip passed
every gate and the first warning came from the slicer. The owner printed anyway (Studio only adds supports if enabled); this must not
depend on the owner noticing a warning.

## Evidence (scan with `--cantilever 0.6`, Mode A STLs, Dec 20)
| part | where (STL frame) | size |
|---|---|---|
| `tilt_trunnion_v3`, `tilt_trunnion` (v2), `focal_rail_bracket` | about x 50, y 20, **z 18.3**; trunnion v2 also z 22.7 | 0.8 mm, one side |
| `front_quarter`, `front_segment` | z **9.3** (several places) | 0.9 mm |
| `lens_cover` | z 18.7, two places | 1.2 mm |
| `rear_quarter`, springs, pivot puck/knob/washer, bowtie key, rail wedge | none | ok |
Several are on parts that are **already printed** (v2 trunnion, bracket, front segment, cover) and printed fine, so these lips are probably
harmless layer-to-layer steps; the point is to know which ones are deliberate and to make the rule explicit instead of accidental.
Which feature each lip belongs to was **not identified** (do that first: section the SCAD at those z values).

## Do
1. **Identify each lip** above (z 18.3 on the trunnion/bracket, z 9.3 on the quarter/segment, z 18.7 on the cover). Classify: (a) accidental
   (a rounded or chamfered edge, a hull, a 0.1 mm step that can be removed by shifting a z value to a layer boundary), (b) deliberate and
   needed (document why).
2. **Fix the accidental ones in the SCAD** (lip removed, 45 deg chamfer or a layer-aligned step). Do not touch ring geometry that is already
   printed (`TODO_LENS_COVERS_BOTH_SIDES.md` freeze) or anything that changes a mating dimension without saying so.
3. **Tighten the gate: a rule, not a threshold hunt.** Make `--cantilever` default to **0.6 mm** in `tools/build.sh` (a lip of that size is what
   Studio flags; check what the real Studio threshold is by scanning at 0.4/0.6/0.8/1.0 and comparing with the one flagged part, and record the
   result in `docs/DESIGN_RULES_A2L.md`). Keep the 2 mm limit as the hard FAIL for real cantilevers; add the strict level as a second tier:
   - `> 2 mm` FAIL (unchanged), `0.6 to 2 mm` **FAIL unless listed in a new `LIP_EXCEPTIONS` in `build.conf`** (`<mode>/<part>@z` with the reason,
     like `SUPPORT_EXCEPTIONS`), so every kept lip is a recorded decision.
4. **Positive control** in `tools/test_overhang_scan.py`: a plate with a 0.8 mm step lip must FAIL at the strict tier and pass when listed
   (an exception must not hide a 3 mm cantilever). Run `tools/selftest.sh`.
5. **Design rule** in `docs/DESIGN_RULES_A2L.md` and `lib/printlib.scad`: steps taller than a layer that overhang by more than ~0.4 mm get a 45 deg
   chamfer; a helper (`overhang_step(...)` or similar) if one is natural.
6. Re-run the pipeline for the project: every STL watertight and inside the bed, packages rebuilt, viewer data rebuilt and committed. Report the
   old/new lip count per part, verified vs not verified. Nothing printed.
7. Update this file's status block and the pointer in `AGENTS.md`.

## Constraints
Total print hours stay the objective (no new supports; supports per object only via `SUPPORT_EXCEPTIONS`). Do not repack plates the owner printed or
overwrite `print_a2l.3mf` / `print_a2l_next.3mf` (the owner's local files). Never claim print-tested.
