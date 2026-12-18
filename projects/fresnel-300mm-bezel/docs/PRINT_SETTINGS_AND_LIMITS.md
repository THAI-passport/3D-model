# Print settings and real-world limits (Dec 16-17; hand calcs from the CAD; one real Studio slice, nothing printed or tested)

## Slicer settings (Bambu Studio, A2L, 0.4 mm nozzle, Generic PETG @BBL A2L at 12 mm³/s, 0.20mm Standard, least total time)
John's limits (Dec 17): **total print hours is the metric** (not plate count), **no plate over 6 h by Studio's estimate**, nothing printing
after 20:00, bezel first, then stand, then lens cover. Measured Dec 17: Studio sliced the old 5-plate `print_a2l.3mf` at
**33.9 h, 858 g** with plates of 6:00 / 7:39 / 7:07 / 7:55 / 5:13 (three over the limit). The earlier "23.6 h, every plate under 5.5 h" assumed
0.24 mm layers and 12 mm³/s; the owner's PETG preset is capped at **8 mm³/s**, and at that cap time follows plastic volume, not layer height.
Owner's answers (Dec 17): flow 12 mm³/s (untested), lean profile approved, 6-12 h of printing a day. Second slice (Dec 17 evening, the 6-plate
file at 12 mm³/s): **29.3 h, 789 g**, plates 6:54 / 5:18 / 6:28 / 6:06 / 0:24 / 4:07. **Owner, Dec 17 (revised): minimise the TOTAL print time of all
parts; 6 h per plate is soft** (a plate may run a bit over). The packages are now the fewest plates per section with the hours evened out and the
parts square and centred: **5 plates, about 29.1 h** (see *Time per plate*; `docs/TODO_OPUS_PRINT_TIME.md`).
**Dec 18: a second lens cover for the back face** (owner: cover both lens faces) adds one 4.4 h plate: **6 plates, about 33.5 h**. The bezel and
stand plates are unchanged, so if they are printed already, only `lens_cover.3mf` (1 plate, ~4.4 h) is left to print.

Material: **PETG in a light colour** (white / natural / grey), the lens cover too: a dark cover sitting in the sun next to the lens
gets hot. Not PLA: dark PLA in tropical sun reaches its ~60 °C softening point and the snaps and twist lock creep.
Supports: **off for every Mode A part, after the Dec 17 bracket fix**, and set per object, never globally. Mode B (`minimal_screw_hybrid`) front half rings need
support under the skirt-groove lip (see `AUDIT_AND_BOM.md` section 7). Every build now runs `tools/overhang_scan.py` (no islands, no cantilever over 2 mm).
 Bambu Studio's first slice warned "focal_rail_bracket has floating cantilever": the
wedge pocket in the rail tower ended in a flat 5.2 x 14.4 mm roof (about 65 mm2, ~5 mm span, at z = 34 mm) hung off one wall beside the open
socket, so the earlier "zero supports" claim was wrong for that part. The pocket end is now a one-sided ramp (`ramp_slope` 1.06, about 43 deg
from vertical). The support scan finds 0 unsupported regions on it (was a 5.0 mm cantilever at z = 34.1) and on every other Mode A part, including the
3.2 mm teardrop tips on the trunnion and tripod boss and the collar's 6.6 mm insert hole. Re-slice with supports off and look at the preview before trusting
this: the scan is not the slicer.

Lean profile (default since Dec 17), 12 mm³/s; one of each part, calibrated model, no plate setup:
| Part | Walls | Top / bottom | Infill | Per part |
|---|---|---|---|---|
| Front / rear half rings | 2 | 4 / 4 | 6 % gyroid (standard 10 %) | 1.15 h / 0.81 h |
| Stand posts | 2 | 4 / 4 | 6 % (10 %) | 1.52 h |
| Stand skids (ends now 24 mm wide) | **3** (kept: `layer_strength.py`) | 4 / 4 | 6 % (10 %) | 1.66 h |
| Half ties | 2 | 4 / 4 | 6 % (10 %) | 0.52 h |
| Tripod boss | 3 | 4 / 4 | 15 % (20 %) | 0.97 h |
| Tilt trunnion, rail bracket | 2 (standard 3) | 4 / 4 | 15 % (20 %) | 0.85 h / 0.89 h |
| Focal target collar | 4 | 4 / 4 | 25 % | 0.43 h |
| Knobs | 3 | 4 / 4 | 20 % | 0.33 h |
| Tie keys, bowtie keys | 3 | 4 / 4 | 30 % | small |
| Wedges, safety pins, lock pins | 6 | 6 / 6 | 100 % | small |
| **Lens cover** (sun block: opaque, keep solid) | 2 | 5 / 5 | 100 % (it is 1.2 mm thick: all solid; the latch arms too) | 3.15 h, 128 g (2.84 h / 117 g before the latches) |
The same values are `PRINT_PROFILE` (= `PRINT_PROFILE_LEAN`) in `build.conf`. **They are now written into the 3MFs per part**: every part is its own named object
("stand_skid 3" etc.) carrying its own walls, top/bottom layers and infill, so there is nothing to set by hand. The project-wide default in
the 3MF is now "Generic PETG @BBL A2L", 0.20 mm, supports off. This per-object metadata follows Bambu Studio's 3MF format but has not been opened in Studio here:
on plate 1, click one object and check its settings show the values above before printing. The Dec 17 slice weighed 858 g against 869 g modelled
with these per-object values, so Studio most likely honours them. Hours per part: `tools/stlcheck.py --time` (the build prints them).

### Time per plate (calibrated model, Mode A, lean, 12 mm³/s; this layout **not sliced yet**: read Studio's time before starting a plate)
Calibrated model = `pack_parts.py` part hours at 0.20 mm, 0.42 mm line, **12 mm³/s**, lean per-part profile above, × **1.418** (`TIME_CALIB`)
\+ **0.18 h per plate** (`PLATE_SETUP_H`), both fitted by `tools/time_calib.py` to the owner's 12 mm³/s slice (6 plates, every one within 8 %:
−5.7 / −7.8 / +1.0 / +6.9 / +0.8 / +7.6 %). No per-plate cap: each section on the fewest plates, hours evened out. Margins from the 3MF.
| Package (print in this order) | Plates | Hours | Plates (h) | Min margin |
|---|---|---|---|---|
| `bezel_only.3mf` (rings, brackets, trunnions, boss, collar, wedges, pins) | 2 | 11.4 h | 5.8 / 5.6 | 5.5 mm |
| `stand_only.3mf` | 2 | 13.3 h | 6.8 / 6.5 | 10.0 mm |
| `cover_only.3mf` (the cover twice: front + back, Dec 18) | 2 | 8.8 h | 4.4 / 4.4 | 9.5 mm |
| `fit_kit.3mf` (Dec 19: ring drill jig + 6 lens springs, set s) | 1 | 0.8 h | 0.8 | 59.7 mm |
| `lens_spring_large.3mf` (6 lens springs, set l, only for a 297.4–299 mm lens) | 1 | 0.4 h | 0.4 | 94.6 mm |
| `print_a2l.3mf` = bezel + stand + covers with the fit kit on the cover plates | 6 | 34.1 h | 5.8 / 5.6 / 6.8 / 6.5 / 4.8 / 4.6 | 5.5 mm |
| `print_a2l_brim.3mf` (room for a 5 mm brim) | 9 | 34.7 h | 3.8 / 3.1 / 3.6 / 1.3 / 6.5 / 6.7 / 4.5 / 4.5 / 0.7 | 9.5 mm |
| `print_a2l_roomy.3mf` (≥ 7 mm from the edge) | 9 | 34.7 h | | 9.5 mm |
Mode B (`minimal_screw_hybrid`): same split (`print_a2l` 6 plates / 34.1 h; `bezel_only` 11.4 h; `stand_only` 13.3 h; `cover_only` 8.8 h; `fit_kit` 0.8 h; brim 9 plates / 34.6 h).
Already printed the bezel and covers: print only `fit_kit.3mf` (~0.8 h).
The next paragraph is the Dec 17 state, with one cover (5 plates, 29.1 h).
**Why the total barely moved (29.3 → 29.1 h).** At the 12 mm³/s flow cap the time is the plastic: ~0.79 kg is ~29 h whatever the layout.
Packing can only remove plates, each ~0.18 h of heat-up/levelling/purge: 6 → 5 plates saves one (the lone 24-minute tie-key plate is gone).
5 is the minimum here (the four ring halves need 2 plates, the cover 1, the stand 2 by area). Cutting hours further means less plastic
(profile, infill, geometry) or a faster flow. The two stand plates (6.8 / 6.5 h) run over the soft 6 h: start them in the morning.
History: 5 plates at 8 mm³/s was 33.9 h in Studio; 12 mm³/s + lean profile + narrower skids gave 6 plates / 29.3 h in Studio (the old model
said 22.3 h: it was ~30 % low at 12 mm³/s, now recalibrated); repacked for total time: 5 plates / ~29.1 h.
The bezel is complete after the first 2 plates (11.4 h). `plate_1-3.3mf` are the old hand layouts, kept for reference; do not use them.

**How the time is estimated.** No slicer runs headless here (Bambu Studio's CLI crashes), so `tools/pack_parts.py` estimates each part
from its mesh: wall volume = side area x walls x 0.42 mm line, top/bottom volume = flat area x layers x 0.20 mm, the rest x infill, each
at the slower of its speed and the filament's flow cap (**12 mm³/s** as set; Generic PETG's preset says 8), plus travel and layer change, then × `TIME_CALIB` + `PLATE_SETUP_H` per plate. Almost everything
is flow-limited, so time follows the plastic used; thicker layers do not help (0.28 mm models slower). After you slice, add the Studio times to
`verify/studio_slices.txt` and run `tools/time_calib.py projects/fresnel-300mm-bezel/verify/studio_slices.txt`; put its factor and setup in `TIME_CALIB` /
`PLATE_SETUP_H` (`printers/bambu_a2l.conf`) and re-run `tools/pipeline.sh projects/fresnel-300mm-bezel package`. Only if a plate must stay under a
hard limit, set `PLATE_TARGET_H` (it adds plates and total time).

**What each cut costs.** All numbers are hand calcs from the CAD; nothing has been printed or load-tested.
- **Lean profile (`PRINT_PROFILE_LEAN`, owner approved Dec 17; `PRINT_PROFILE_STANDARD` is one line away in `build.conf`):**
  - rings, posts, skids and ties: sparse infill 10 % → 6 % (walls and top/bottom unchanged);
  - tilt trunnions and rail bracket: 3 → 2 walls and 20 % → 15 %; tripod boss: 20 % → 15 %, keeps 3 walls.
  - Saves about 1.9 h and 79 g at 12 mm³/s (model). Top/bottom stays at 4 layers: Studio's 0.20mm Standard prints at least 1.0 mm of top
    skin (5 layers) whatever the 3MF says, so asking for 3 would only make the time model wrong.
  - What it costs, by calculation: the skid slot (the one part loaded across layers with a real number) keeps 3 walls. Its 10.8 mm walls
    carry a 20 N side push at the pivot at 4.8 MPa counting the perimeters only, against about 20 MPa PETG across layers: **4.2x**
    (`verify/layer_strength.py`, gate 2.0x, run in every verify; 2 walls would be 3.0x, 1 wall 1.6x = the positive control). The old text here
    said 7.8 mm walls and about 3x; the walls have been 10.8 mm since the skid was widened to 36 mm.
  - Not calculated: the stiffness lost with less infill (it mostly carries shear between the skins), and the trunnion's nut walls with 2
    perimeters (1.5 MPa at 600 N clamp, computed solid). Rail tower 0.13-0.5 MPa. Snaps, twist-lock lugs, pins, keys, knobs and the cover
    are unchanged.
- **Skid ends 24 mm wide** (was the full 36 mm; Dec 17): outside the 144 mm post band the skid keeps its inner face (the tie dovetail
  channels) and loses 12 mm on the outer side. Saves about 0.4 h and 23 g a skid pair. Length, and so the tipping margin, is unchanged; the
  stand is a little lighter (`stand_check.py`).
- **Skid ends 15 mm tall** (was 30) outside the middle 144 mm round the post: the ends only carry the stand's own weight and a hand push.
  A 50 N push at the tip gives about 1.3 MPa there; PETG takes tens of MPa. The ends bend about 8x more easily, so a twisted table shows
  as a rocking foot sooner. Tipping margin goes from 4.2x to 3.5x (need 2; `stand_check.py`, the lighter stand moves the centre of mass 6.7 mm further off centre).
- **Ties 15 mm tall** (was 30): they only space the two stands apart. They are about 8x less stiff in the vertical direction, so the frame
  can rack a little more front to back if knocked. Wind load still goes into the ballast, not the ties.
- **Post wall 12 mm** (was 16): a bigger lightening window. The post carries the ring in compression and the knob clamp, both small
  loads; the thinner side legs are about 25 % less stiff sideways (not re-calculated for strength).
- **Thinner cover rim** (5 mm overlap past the lens window): enough to keep dust and sun off; it is not waterproof.

**Filament flow 12 mm³/s** (owner, Dec 17: "probably can handle it"; Generic PETG's preset says 8). The 3MF template now carries 12, which
saves about 9.8 h (model). **Not tested.** Before plate 1, run Studio's *Calibration → Max volumetric speed* with your spool (about 10 min),
or watch the first layers of plate 1: thin, gappy or rough walls mean it cannot keep up. Under-extrusion also weakens layer bonding, which
is what the 2.0x gates assume. If it fails, set `PRINT_FLOW=8` and `FILAMENT_FLOW=8` in `printers/bambu_a2l.conf`, run
`tools/bambu_templates/set_filament.py "Generic PETG @BBL A2L" --layer 0.2 --flow 8`, then `tools/pipeline.sh projects/fresnel-300mm-bezel`.
A high-flow PETG (e.g. Bambu PETG HF, about 20 mm³/s) would go further.
A 0.6 mm nozzle with 0.3 mm layers would roughly halve the times, but it changes the printer setup this design assumes (0.4 mm), so it has
not been applied.

## Can it hold a real lens?
Assumed loads (`mass_*` in the SCAD): 300 mm PMMA Fresnel 2.8 mm thick = 235 g (π x 0.15² x 2.8 mm x 1.19 g/cm³), 2020 rail 410 mm
= 205 g, target 50 g. Measure your lens; if it is heavier, change `mass_lens_g` and rerun `verify/stand_check.py`.
- **Lens in the ring:** floats in a pocket with 0.9 mm radial play; 235 g on a 14.5 mm flange is a trivial load. Under 60 Pa of wind
  (10 m/s) the lens itself bends about 0.3 mm (simply supported PMMA disc).
- **Rail bracket tower:** worst rail + target bending at +60° is about 0.5 N·m → 0.13 MPa in the 5 mm socket walls; a 5 N knock at the rail
  tip → 0.5 MPa. PETG is good for tens of MPa. Not a concern.
- **Tilt lock:** 3.3x the gravity torque at 1 N·m knob torque (`stand_check.py`).
- **Indoors / still air: yes.** Tipping margin 3.5x.

## Wind (outdoors)
Recomputed Dec 17 for the lighter stand by `verify/stand_check.py` (it prints this table; the Dec 16 table used 2.2 kg and a 114 mm lever).
Whole assembly **1.82 kg** (tilting part 955 g + stand 869 g). Wind flat-on to the 330.8 mm ring (F = ½ x 1.2 kg/m³ x v² x Cd 1.17 x 0.0859 m²,
Cd from a flat disc), acting at the 280 mm pivot height. Tipping is about the downwind skid end: lever = skid half-length 150 mm minus the
worst combined centre-of-mass offset (42.5 mm at 35° tilt) = **107.5 mm**. Sliding: PETG on a table, μ ≈ 0.3. Hand calcs, not tested; no gusts,
no table vibration, no wind on the stand itself.
| Wind | Force | Tipping margin | Sliding margin |
|---|---|---|---|
| 5 m/s | 1.5 N | 4.6x | 3.6x |
| 8 m/s | 3.9 N | 1.8x | 1.4x |
| 10 m/s | 6.0 N | 1.1x | 0.9 (slides) |
| 12 m/s | 8.7 N | 0.8 (tips) | 0.6 (slides) |
Fine in a light breeze; it **starts sliding at about 9.4 m/s and tips at about 10.7 m/s** (was about 10 / 12 m/s before the weight cut: the stand
is 340 g lighter and its centre of mass sits further off centre), so a gust can knock it over. Outdoors, put 3 kg of ballast centred on the skids
(sand bags or bricks over the posts): it then holds to about **15 m/s** (sliding) / **19 m/s** (tipping). Without ballast, do not leave it
outside above a light breeze.

## Heat and sunlight
- The lens collects about **64 W** (1000 W/m², 90 % transmission) into a spot a few mm wide: hundreds of °C, enough to melt any plastic and set
  wood, paper or a tablecloth on fire.
- The collar sits beside the rail, about 157 mm from the lens axis at focus height, so the spot does not touch the printed parts while the lens
  points at the sun. **When the sun is more than about 24° off the lens axis the spot lands on the rail and collar** (atan(157/360)).
  The same happens to the table or the stand while you swing the lens round. Cover the lens (cardboard) while aiming and whenever not in use.
- **The arm from the collar to the target must not be aluminium or copper.** A 20 x 3 mm aluminium bar 157 mm long would carry tens of watts
  from a hot target into the PETG collar and loosen its insert. Use stainless steel (about 12x less heat) or put a ceramic / wood spacer
  between the arm and the collar. The target itself must be metal, stone or firebrick, never printed.
- In plain sun the printed parts stay below PETG's ~80 °C softening point if they are a light colour; black PETG in full tropical sun can get
  close to it.
- Eye safety: do not look at the focal spot without welding-grade eye protection.
