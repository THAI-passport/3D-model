# Plate packing (many parts per plate)

Goal: the 3MF a user opens in Bambu Studio has **several plates, each already holding as many parts as fit**, ready to slice —
not one component per plate. `tools/pack_parts.py` does the nesting, `tools/make_bambu_project.py` writes the project
(format: `docs/BAMBU_3MF.md`), `pipeline.sh <p> package` wires them together from `AUTOPACK` in `build.conf`.

## Use
```bash
# build.conf
BEZEL_ITEMS="front_segment:2 rear_segment:2 tripod_boss ..."          # part[:count], names = exports/<mode>/<name>.stl
AUTOPACK="print_a2l|3.5|3|1|@BEZEL @STAND @EXTRA
bezel_only|3.5|3|1|@BEZEL @EXTRA"                                     # name|margin_mm|gap_mm|rot_step_deg|items
EXTRA_<mode>="safety_pin:4"                                           # per-mode extras, referenced as @EXTRA
tools/pipeline.sh projects/<p> package                                # -> exports/<mode>/<name>.3mf + <name>.layout.png
python3 tools/pack_parts.py --out /tmp/x --margin 4 --gap 3 --step 2 a.stl:2 b.stl   # standalone
PACK_OPTS="--tries 4"                                                 # options for every AUTOPACK line
PACK_GROUPS="stand_knob,stand_pin;tilt_trunnion,safety_pin"           # parts (STL base names) kept together on one plate
AUTOPACK="print_a2l_brim|3|3|2|@BEZEL @STAND --brim=5"                # an item --opt=value is an option for this line only
python3 tools/test_pack_parts.py                                      # self-test with positive controls
```
Options: `--tries N` packs N orderings (largest first, then random perturbations, seed 1) and keeps the fewest plates, then the largest
minimum bed margin. `--groups` makes each group one unit: all of it lands on one plate or it goes to the next plate (a name that is not in
the item list is ignored). `--brim B` adds B to the margin (the brim must stay on the bed) and raises the gap to B + 1 (each part's brim
stays clear of its neighbours; two neighbouring brims may meet, Studio merges them). `--max-z` rejects parts taller than the printer.
Silhouettes and rotated masks are cached on disk by STL hash in `$PACK_CACHE` (default `~/.cache/3dmodel-pack/`), so a rerun skips the
rasterising. Each plate gets a name from its biggest parts ("2x stand upright, 2x stand skid +12 small"), written to `plates.txt` and
used by `make_bambu_project.py --names` as the plate name in Studio, and a filament estimate (volume x 1.27 g/cm3 x 0.6 for
walls + infill; not from a slicer).
`margin` = minimum part-to-bed-edge distance, `gap` = minimum part-to-part distance, `step` = rotation search step (1-2 deg is tight and slow;
10-15 deg is fast but costs a plate). Output per plate: part count, achieved margin, min gap, height. `*.layout.png` is a top view of every plate.

## Method (how the design works)
1. Every STL is loaded once (`Part`). Its XY silhouette is rasterised at 1 mm/px **one triangle at a time with OR** (an even-odd single
   `fillPoly` makes the top and bottom faces cancel and the part vanishes - this was a real bug) and its contours are kept with nesting depth
   (even = solid, odd = hole). Holes < 30 mm2 are dropped: raster cracks between triangles must not count as free space.
   Holes >= 30 mm2 are kept, which is what lets small parts nest inside a ring or a frame's open triangle.
2. Parts are sorted by footprint area, largest first (first-fit decreasing). For each part and each plate, for each rotation (0..360 by `step`)
   the silhouette is inflated by `gap/2` and an FFT cross-correlation (`cv2.matchTemplate`) against the plate's occupancy map yields **every
   collision-free position at once**. The bed is pre-shrunk by `margin` (a border band is marked occupied).
3. A unit is a part or a group. Among collision-free positions the "snug" one wins: highest overlap with the occupancy map dilated by 12 px (= touching walls / neighbours), so
   small parts crawl into concavities instead of the plate centre. If nothing fits, the next plate is tried, then a new plate is opened.
   The silhouette is inflated by gap/2 + 0.5 mm: a 1 mm raster edge can fall up to ~0.5 mm short (found when a 6 mm gap measured 4.5).
4. Final exact check (`verify_and_export`): re-rasterise the placed meshes at 0.5 mm, **fail on any overlap**, report real min gap and margin,
   and require margin >= requested - 0.25 mm and gap >= requested - 1 mm. Failures raise `PackError` (no bare asserts). Write `plate_NN.stl` (parts keep relative positions, centred on the origin) + `layout.png`.
5. `make_bambu_project.py` turns each plate STL into one Studio plate (one object per connected body, so parts stay individually movable).

Only Z-rotation, parts stay flat in their print orientation (the SCAD already emits every part flat on z=0, no supports).

## Result for the Fresnel bezel (Mode A, 29 parts incl. 4 safety pins; Dec 16, after the stand split into post + skid)
| package | plates | plate 1 | min margin (from the 3MF) |
|---|---|---|---|
| `print_a2l` (margin 3.5) | **3** (was 4) | 17 parts: both posts and skids + brackets, trunnions, knobs, pins, keys | 5.4, 5.7, 5.7 mm |
| `print_a2l_brim` (margin 3 + brim 5) | 5 | stand parts + small parts | >= 10 mm |
| `print_a2l_roomy` (margin 7) | 5 | 16 parts | >= 8.9 mm |
| `bezel_only` | 2 | 13 parts | 5.4 mm (Mode B 4.7, flagged TIGHT) |
| `stand_only` | 2 | 11 parts | 7.2 mm |
Mode B (bowtie keys) gives the same plate counts. Two plates are not reachable with this part set: the posts (296 mm) and skids
(300 mm) do not fit inside the half rings' opening, and the parts' footprints add up to ~127 000 mm², 63 % of two usable plates.

## Verified / not verified
Verified: no overlaps at 0.5 mm raster, min gap >= 3.2 mm, margins above, heights <= 36 mm, `test_pack_parts.py` (normal pack, group kept
together, forced overlap and forced margin violation both caught). Earlier (Dec 15) the Bambu Studio CLI parsed the 3MFs; it was not run on this machine. **Not verified:** opening in the Studio GUI, slicing (the CLI crashes headless), print time,
bed adhesion / warping of the half rings, any physical print. Grams are an estimate. The margin is a raster estimate (+-0.25 mm).

## Known limits
- Z-rotation only (no flip to another face): no part in this project has a second printable face declared, so no allow-list yet.
- Raster search at 1 mm: covered by the gap/2 + 0.5 mm inflation and caught by the 0.5 mm re-check, not by theory.
- Greedy first-fit with restarts: better than one ordering, still not optimal. No print-time balancing between plates.
- One brim width for every part. A brim only on the big parts (what you want for the half rings) is set in Studio.
- No headless slice: Bambu Studio's CLI crashed headless before, and downloading OrcaSlicer was not possible here, so no time/grams gate.
- Full package run: ~8-10 min for 10 packages x 4 tries on a cold cache.
