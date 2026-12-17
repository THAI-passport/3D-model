# Print settings and real-world limits (Dec 16-17; hand calcs from the CAD; one real Studio slice, nothing printed or tested)

## Slicer settings (Bambu Studio, A2L, 0.4 mm nozzle, Generic PETG @BBL A2L, 0.20mm Standard, every plate under 6 h)
John's limits (Dec 17): **total print hours is the metric** (not plate count), **no plate over 6 h by Studio's estimate**, nothing printing
after 20:00, bezel first, then stand, then lens cover. Measured Dec 17: Studio sliced the old 5-plate `print_a2l.3mf` at
**33.9 h, 858 g** with plates of 6:00 / 7:39 / 7:07 / 7:55 / 5:13 (three over the limit). The earlier "23.6 h, every plate under 5.5 h" assumed
0.24 mm layers and 12 mm³/s; the owner's PETG preset is capped at **8 mm³/s**, and at that cap time follows plastic volume, not layer height.
The packages are now cut to **≤ 5.3 h of calibrated model time per plate** (about 5.75 h in Studio at the model's worst error) and printed in priority
order (see *Time per plate*). The total stays about the same; only less plastic or a faster filament makes it shorter (`docs/TODO_OPUS_PRINT_TIME.md`).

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

| Part | Walls | Top / bottom | Infill | Per part (calibrated model, no setup) |
|---|---|---|---|---|
| Front / rear half rings | 2 | 4 / 4 | 10 % gyroid | 1.77 h / 1.23 h |
| Stand posts | 2 | 4 / 4 | 10 % gyroid | 2.48 h |
| Stand skids | 3 | 4 / 4 | 10 % gyroid | 2.85 h |
| Half ties | 2 | 4 / 4 | 10 % gyroid | 0.81 h |
| Tripod boss, tilt trunnion, rail bracket | 3 | 4 / 4 | 20 % gyroid | 1.49-1.55 h |
| Focal target collar | 4 | 4 / 4 | 25 % gyroid | 0.59 h |
| Knobs | 3 | 4 / 4 | 20 % gyroid | 0.45 h |
| Tie keys, bowtie keys | 3 | 4 / 4 | 30 % | small |
| Wedges, safety pins, lock pins | 6 | 6 / 6 | 100 % | small |
| **Lens cover** | 2 | 5 / 5 | 100 % (it is 1.2 mm thick: all solid) | 4.22 h, 117 g |
The same values are `PRINT_PROFILE` in `build.conf`. **They are now written into the 3MFs per part**: every part is its own named object
("stand_skid 3" etc.) carrying its own walls, top/bottom layers and infill, so there is nothing to set by hand. The project-wide default in
the 3MF is now "Generic PETG @BBL A2L", 0.20 mm, supports off. This per-object metadata follows Bambu Studio's 3MF format but has not been opened in Studio here:
on plate 1, click one object and check its settings show the values above before printing. The Dec 17 slice weighed 858 g against 869 g modelled
with these per-object values, so Studio most likely honours them. Hours per part: `tools/stlcheck.py --time` (the build prints them).

### Time per plate (calibrated model, Mode A; **not sliced yet**: read Studio's time before starting a plate)
Calibrated model = `pack_parts.py` at 0.20 mm, 0.42 mm line, 8 mm³/s, per-part profile above, × 1.051 (`TIME_CALIB`, from the Dec 17 slice;
worst plate after calibration +14.5 % / −7.9 %, so ±15 %). Includes 0.25 h per plate for heating, levelling and purging. Margins from the 3MF.
| Package (print in this order) | Plates | Hours | Plates (h) | Min margin |
|---|---|---|---|---|
| `bezel_only.3mf` (rings, brackets, trunnions, boss, collar, wedges, pins) | 3 | 13.7 h | 5.2 / 4.9 / 3.6 | 5.0 mm |
| `stand_only.3mf` | 4 | 16.5 h | 5.2 / 5.2 / 4.7 / 1.4 | 5.8 mm |
| `cover_only.3mf` | 1 | 4.5 h | 4.5 | 6.6 mm |
| `print_a2l.3mf` = the three above as one project, same order | 8 | 34.7 h | | 4.7 mm |
| `print_a2l_brim.3mf` (room for a 5 mm brim) | 9 | 35.0 h | all ≤ 5.2 | 8.8 mm |
| `print_a2l_roomy.3mf` (≥ 7 mm from the edge) | 9 | 35.0 h | all ≤ 5.2 | 7.8 mm |
Mode B (`minimal_screw_hybrid`): same plates and totals within 0.2 h (`print_a2l` 8 plates / 34.7 h, longest 5.3 h, min margin 4.7 mm; `bezel_only` 13.7 h).
The old 5-plate layout was 33.9 h in Studio; 8 plates add 3 × 0.25 h of setup, so the total did not drop: the plates just fit the 6 h rule now.
The bezel is complete after the first 3 plates (13.7 h). `plate_1-3.3mf` are the old hand layouts, kept for reference; do not use them (> 6 h).

**How the time is estimated.** No slicer runs headless here (Bambu Studio's CLI crashes), so `tools/pack_parts.py` estimates each part
from its mesh: wall volume = side area x walls x 0.42 mm line, top/bottom volume = flat area x layers x 0.20 mm, the rest x infill, each
at the slower of its speed and the **8 mm³/s** flow cap of Generic PETG, plus travel and layer change, then × `TIME_CALIB`. Almost everything
is flow-limited, so time follows the plastic used; thicker layers do not help (0.28 mm models slower). After you slice, add the Studio times to
`verify/studio_slices.txt` and run `tools/time_calib.py projects/fresnel-300mm-bezel/verify/studio_slices.txt`; put its factor in `TIME_CALIB`
(`printers/bambu_a2l.conf`) and re-run `tools/pipeline.sh projects/fresnel-300mm-bezel package`. If a plate still reads over 6 h, lower
`PLATE_TARGET_H`.

**What each cut costs.** All numbers are hand calcs from the CAD; nothing has been printed or load-tested.
- **2-3 walls, 10 % infill on the big parts** (was 3-4 walls, 15 %): the parts are lighter and less stiff and strong; the size of the
  drop was not computed. The loads stay small (rail tower 0.13-0.5 MPa vs tens of MPa for PETG). The most loaded printed part, the skid slot,
  goes from 4 to 3 perimeters per side of its 7.8 mm walls (1.35 mm solid each side, 10 % infill between); it had about 3x margin at
  4 walls and has less now (not re-calculated). Snaps, twist-lock lugs, pins and the cover are all wall or all solid at either setting,
  so they are unchanged.
- **Skid ends 15 mm tall** (was 30) outside the middle 144 mm round the post: the ends only carry the stand's own weight and a hand push.
  A 50 N push at the tip gives about 1.3 MPa there; PETG takes tens of MPa. The ends bend about 8x more easily, so a twisted table shows
  as a rocking foot sooner. Tipping margin goes from 4.2x to 3.5x (need 2; `stand_check.py`, the lighter stand moves the centre of mass 6.7 mm further off centre).
- **Ties 15 mm tall** (was 30): they only space the two stands apart. They are about 8x less stiff in the vertical direction, so the frame
  can rack a little more front to back if knocked. Wind load still goes into the ballast, not the ties.
- **Post wall 12 mm** (was 16): a bigger lightening window. The post carries the ring in compression and the knob clamp, both small
  loads; the thinner side legs are about 25 % less stiff sideways (not re-calculated for strength).
- **Thinner cover rim** (5 mm overlap past the lens window): enough to keep dust and sun off; it is not waterproof.

**To go faster** (your call): the time is flow-limited at 8 mm³/s, so a filament preset that really runs 12 mm³/s cuts about 9 h off the total
(model); a high-flow PETG (e.g. Bambu PETG HF, about 20 mm³/s) more. Test it on a small part first: under-extrusion weakens layers.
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
