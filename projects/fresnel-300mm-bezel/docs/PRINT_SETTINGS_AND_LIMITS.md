# Print settings and real-world limits (Dec 16; hand calcs from the CAD, nothing printed, sliced or tested)

## Slicer settings (Bambu Studio, A2L, 0.4 mm nozzle, **0.24 mm layers**, every plate under 6 h)
John's limits (Dec 16): **no plate over 6 hours**, then **fewer plates and less total time**. The first lean pass gave 7 plates and about
29 h; this pass cuts it to **5 plates and about 23.6 h, about 0.93 kg** (both modes, lens cover included) by thinner settings, lighter
stand parts and packing each plate up to **5.5 h estimated** (was 4.6 h).

Material: **PETG in a light colour** (white / natural / grey), the lens cover too: a dark cover sitting in the sun next to the lens
gets hot. Not PLA: dark PLA in tropical sun reaches its ~60 °C softening point and the snaps and twist lock creep.
Supports: **off for every part, after the Dec 17 bracket fix.** Bambu Studio's first slice warned "focal_rail_bracket has floating cantilever": the
wedge pocket in the rail tower ended in a flat 5.2 x 14.4 mm roof (about 65 mm2, ~5 mm span, at z = 34 mm) hung off one wall beside the open
socket, so the earlier "zero supports" claim was wrong for that part. The pocket end is now a one-sided ramp (`ramp_slope` 1.06, about 43 deg
from vertical), checked with a 0.5 mm voxel layer-overhang scan of the STL: 0 unsupported regions (was 1). Still flat, not flagged by Studio:
3.2 mm teardrop tips on the trunnion (2) and tripod boss (3), and the collar's 6.6 mm round insert hole (it bridges). Re-slice with supports
off and look at the preview before trusting this: the scan is not the slicer.

| Part | Walls | Top / bottom | Infill | Est. per part |
|---|---|---|---|---|
| Front / rear half rings | 2 | 4 / 4 | 10 % gyroid | 1.24 h / 0.88 h |
| Stand posts | 2 | 4 / 4 | 10 % gyroid | 1.73 h |
| Stand skids | 3 | 4 / 4 | 10 % gyroid | 1.96 h |
| Half ties | 2 | 4 / 4 | 10 % gyroid | 0.56 h |
| Tripod boss, tilt trunnion, rail bracket | 3 | 4 / 4 | 20 % gyroid | 1.0-1.06 h |
| Focal target collar | 4 | 4 / 4 | 25 % gyroid | 0.41 h |
| Knobs | 3 | 4 / 4 | 20 % gyroid | 0.31 h |
| Tie keys, bowtie keys | 3 | 4 / 4 | 30 % | small |
| Wedges, safety pins, lock pins | 6 | 6 / 6 | 100 % | small |
| **Lens cover** (new) | 2 | 5 / 5 | 100 % (it is 1.2 mm thick: all solid) | 2.68 h, 117 g |
The same values are `PRINT_PROFILE` in `build.conf`. **They are now written into the 3MFs per part**: every part is its own named object
("stand_skid 3" etc.) carrying its own walls, top/bottom layers and infill, so there is nothing to set by hand. The project-wide default in
the 3MF is 0.24 mm, 2 walls, 10 %. This per-object metadata follows Bambu Studio's 3MF format but has not been opened in Studio here:
on plate 1, click one object and check its settings show the values above before printing. Pick your PETG filament preset first.

### Time per plate (`print_a2l.3mf`; estimate, not sliced)
| Plate | What | Est. time | Est. PETG |
|---|---|---|---|
| 1 | lens cover + knobs, lock pins, collar, tie keys, wedges | 4.6 h | 176 g |
| 2 | 2 stand posts + tripod boss + 1 half tie | 5.3 h | 212-214 g |
| 3 | 2 stand skids + rear half ring | 5.0-5.1 h | 203-204 g |
| 4 | front half ring + 2 trunnions + 3 half ties + 4 safety pins (Mode B: bowtie keys) | 5.2-5.3 h | 206-208 g |
| 5 | front half ring + rear half ring + rail bracket | 3.4 h | 131-133 g |
Total about **23.6 h and 0.93 kg** in both modes (was 29 h and 1.14 kg on 7 plates). The lens cover alone is 2.7 h and 117 g of that:
without it the rest is about 21 h. The estimates include about 15 min per plate for heating, levelling and purging.
Other layouts in `exports/<mode>/`: `print_a2l_brim.3mf` (5 mm brim, 5 plates, longest 5.5 h), `print_a2l_roomy.3mf` (6 plates),
`bezel_only.3mf` (3 plates), `stand_only.3mf` (3 plates).

**How the time is estimated.** No slicer runs headless here (Bambu Studio's CLI crashes), so `tools/pack_parts.py` estimates each part
from its mesh: wall volume = side area x walls x 0.45 mm line, top/bottom volume = flat area x layers x 0.24 mm, the rest x infill.
Each is printed at the slower of its speed (outer wall 120, inner wall 200, infill 250, solid 150 mm/s, 80 % average for acceleration) and
the PETG flow limit of **12 mm³/s** (Bambu generic PETG), plus 2 s per layer for travel and layer change. Almost everything is flow-limited,
so time follows the plastic used; thicker layers would not help. The model is uncalibrated: read it as about **±10-30 %**. Plates are capped
at **5.5 h estimated**, so a plate stays under 6 h only if the model is no more than about 9 % low. **Slice plate 2 (the longest) first** and
check Studio's time. If it reads over 6 h, lower `--max-hours` in `build.conf` `PACK_OPTS` (5.0 gives about 6 plates) and run
`tools/pipeline.sh projects/fresnel-300mm-bezel package`.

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

**To go faster** (your call): a high-flow PETG (e.g. Bambu PETG HF, about 20 mm³/s) cuts the infill and inner-wall time by roughly a third.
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
