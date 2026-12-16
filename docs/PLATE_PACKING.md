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
```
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
3. Among collision-free positions the "snug" one wins: highest overlap with the occupancy map dilated by 12 px (= touching walls / neighbours), so
   small parts crawl into concavities instead of the plate centre. If nothing fits, the next plate is tried, then a new plate is opened.
4. Final exact check (`verify_and_export`): re-rasterise the placed meshes at 0.5 mm, **fail on any overlap**, report real min gap and margin,
   and require margin >= requested - 0.25 mm. Write `plate_NN.stl` (parts keep relative positions, centred on the origin) + `layout.png`.
5. `make_bambu_project.py` turns each plate STL into one Studio plate (one object per connected body, so parts stay individually movable).

Only Z-rotation, parts stay flat in their print orientation (the SCAD already emits every part flat on z=0, no supports).

## Result for the Fresnel bezel (Mode A, 25 parts incl. 4 safety pins)
| package | plates | plate 1 | min margin |
|---|---|---|---|
| `print_a2l` (margin 3.5) | 4 | 20 parts nested in/around one stand upright | 4.9 mm (plate 1), 5.7, 10, 10 |
| `print_a2l_roomy` (margin 7) | 6 | 19 parts | 9.1 mm |
| `bezel_only` | 2 | 13 parts (front + rear half with the small parts nested inside) | 4.7 mm (flagged TIGHT < 5) |
| `stand_only` | 2 | 8 parts | 7.3 mm |
Mode B (bowtie keys) gives the same plate counts. Compare earlier hand layouts: 2 plates with 1.3 mm margin (unsafe) / 6 plates one half-ring each.

## Verified / not verified
Verified: no overlaps at 0.5 mm raster, min gap >= 3.2 mm, margins above, heights <= 36 mm, Bambu Studio CLI parses every 3MF (config loaded,
plate count and objects-per-plate match). **Not verified:** opening in the Studio GUI, slicing (the CLI crashes headless), print time,
bed adhesion / warping of the 300 mm rings and the 302 x 300 uprights, any physical print. The margin is a raster estimate (+-0.25 mm).

## Known limits
- Z-rotation only (no flip / tilt to another face), so a part with a bad first-layer face is never re-oriented.
- Raster search at 1 mm: ~1 % of boundary pixels can be missed; covered by `gap/2` inflation and caught by the 0.5 mm re-check, not by theory.
- Greedy first-fit: not optimal; no part-to-part grouping (e.g. keep both knobs together), no print-time balancing between plates.
- Ignores brim / skirt (A2L profile: skirt 0, no default brim; a brim eats margin) and by-object vs by-layer sequencing.
- Slow (~3 min for all packages at step 1); nothing is cached between runs.
- Plate 2 of `print_a2l` holds a single upright: two uprights do not nest on one 330 x 320 plate.
