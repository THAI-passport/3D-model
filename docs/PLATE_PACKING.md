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
AUTOPACK="kit|3.5|3|1|@RINGS >> rot=90 @TIES"                         # rot=N in a section: that section's angle step (square parts: 90)
python3 tools/test_pack_parts.py                                      # self-test with positive controls
```
Options: `--tries N` packs N orderings (largest first, then random perturbations, seed 1) and keeps the fewest plates, then the largest
minimum bed margin. It stops as soon as an ordering reaches the lower bound (total footprint area / usable bed area, and with
`--max-hours` total hours / cap): no ordering can use fewer plates, and the tidy pass re-lays out each plate anyway (Dec 21: the
a2l_redo2 sections packed 6 orderings x 60 s each for the same one-plate result; now 7-11 s, identical 3MF). Angles: `--coarse C` (default 5, `0` = off) tries every C degrees, then every `--step` degrees within C of the 3 best, and falls back
to the full fine sweep when nothing fits on the coarse grid (a part that slips in only near 32 deg). Dec 21: identical placements to the
full 1 deg sweep on every Fresnel section, 33 s -> 11 s on the 7-plate bezel section; `test_pack_parts.py` 7 checks both. `rot=N` inside
an AUTOPACK section overrides the line's `rot_step` for that section only. `--groups` makes each group one unit: all of it lands on one plate or it goes to the next plate (a name that is not in
the item list is ignored). `--brim B` adds B to the margin (the brim must stay on the bed) and raises the gap to B + 1 (each part's brim
stays clear of its neighbours; two neighbouring brims may meet, Studio merges them). `--max-z` rejects parts taller than the printer.
Silhouettes and rotated masks are cached on disk by STL hash in `$PACK_CACHE` (default `~/.cache/3dmodel-pack/`), so a rerun skips the
rasterising. `pipeline.sh package` also keeps every packed section in `$PACK_CACHE/sections/<key>` (key: bed, margin, gap, step, options,
part counts, the content of each part STL and of `pack_parts.py` + `stlcheck.py`), so an unchanged section is never packed twice, and packs the
uncached sections of one AUTOPACK line in parallel processes (reports printed in section order). `PACK_FRESH=1` ignores the section cache. Each plate gets a name from its biggest parts ("2x stand upright, 2x stand skid +12 small"), written to `plates.txt` and
used by `make_bambu_project.py --names` as the plate name in Studio, and a print-time and filament estimate per part (below).
**Dec 17 (owner): least total time.** No `--max-hours`: each section goes on the fewest plates; then `--balance` lowers a cap step by
step while the plate count stays the same, so the hours are even (same total); then `tidy` re-places each plate's parts largest first as
one compact group, square to the bed (0/90, else 45, else 15 deg steps, else the packed layout), and centres the group on the bed.
`--setup` = hours per plate fitted by `time_calib.py` (0.18 h). The rest of this section is the older capped method, kept for reference.
**Print time** (Dec 16): `--profile "name:walls:top_bottom:infill% ..."` (default 3:4:15), `--layer` (0.24), `--flow` (max volumetric
flow, mm3/s; 12 = generic PETG) drive a volumetric model: wall volume = side area x walls x 0.45 mm, top/bottom = flat area x layers x
layer height, the rest x infill; each printed at min(speed x line area, flow) x 0.8, plus 2 s per layer and 15 min per plate. Uncalibrated
(no slicer here), so about +-30 %. `--max-hours H` closes a plate once adding the next unit would pass H; a unit alone over H is an error.
The Fresnel project uses H = 5.5 (was 4.6, raised on Dec 16 to cut the plate count from 7 to 5; a plate stays under 6 h only if the model
is no more than ~9 % low, so slice the longest plate to check) (`build.conf` `PACK_OPTS`, `PRINT_PROFILE`).
Each plate also gets `plate_NN.parts` (one line per part: name and bbox centre), which `make_bambu_project.py` uses to name every object
("stand_skid 3") and, with `--profile`, to write that part's walls, top/bottom layers and infill into the 3MF as per-object settings.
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

## Result for the Fresnel bezel (30 parts incl. the lens cover and 4 safety pins / bowtie keys; Dec 16, capped at 5.5 h estimated per plate)
**Superseded (Dec 17):** current packages are priority-ordered (bezel >> stand >> cover), 12 mm³/s, lean profile, ≤ 5.0 h each: `print_a2l` 6 plates,
~22.3 h. Current numbers: `projects/fresnel-300mm-bezel/docs/PRINT_SETTINGS_AND_LIMITS.md` (*Time per plate*). The table below is kept as the Dec 16 record.
| package | plates | longest plate (est.) | min margin per plate (from the 3MF, Mode A) |
|---|---|---|---|
| `print_a2l` (margin 3.5) | **5** | 5.3 h | 5.1, 5.3, 5.5, 5.0, 5.1 mm |
| `print_a2l_brim` (margin 3 + brim 5) | 5 | 5.5 h | >= 9.0 mm |
| `print_a2l_roomy` (margin 7) | 6 | 5.4 h | >= 8.2 mm |
| `bezel_only` (incl. lens cover) | 3 | 5.5 h | 5.2, 5.5, 5.7 mm |
| `stand_only` | 3 | 5.4 h | >= 5.8 mm |
Mode B gives the same plate counts. Total for everything: about 23.6 h and 0.93 kg PETG (estimate; was 29 h and 1.14 kg on 7 plates).

## Verified / not verified
Verified: no overlaps at 0.5 mm raster, min gap >= 3.8 mm, margins above, heights <= 36 mm, `test_pack_parts.py` (normal pack, group kept
together, forced overlap and forced margin violation both caught, time cap splits 4 boxes onto 2 plates each under the cap). Since Dec 21, `tools/studio_slice.py` runs Bambu Studio's headless CLI (`--slice 0`, without `--load-settings`) as a package-stage gate on every written 3MF, and `tools/studio_time.py --ref <owner_saved.3mf>` measures GUI-matching times in parallel. **Not verified:** real print adhesion / warping of the half rings, any physical print fit without test printing. The margin is a raster estimate (+-0.25 mm).

## Known limits
- Z-rotation only (no flip to another face): no part in this project has a second printable face declared, so no allow-list yet.
- Raster search at 1 mm: covered by the gap/2 + 0.5 mm inflation and caught by the 0.5 mm re-check, not by theory.
- Greedy first-fit with restarts: better than one ordering, still not optimal. The time cap fills plates in order, so the last plate is often short (2.7 h).
- One brim width for every part. A brim only on the big parts (what you want for the half rings) is set in Studio.
- Headless Studio CLI slicing works with plain `--slice 0` (`tools/studio_slice.py`, Dec 21; only `--load-settings` crashes); its bare template hours run ~1.9x slow, so use `tools/studio_time.py --ref <owner_saved.3mf>` or `tools/time_calib.py` for real print hours.
- Full package run: ~8-10 min for 10 packages x 4 tries on a cold cache (Dec 17, before the thread pool, the early stop and the section
  cache; current numbers in `docs/PIPELINE.md` "Stage times").
