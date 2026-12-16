# Print settings and real-world limits (Dec 16; hand calcs from the CAD, nothing printed, sliced or tested)

## Slicer settings (Bambu Studio, A2L, 0.4 mm nozzle, **0.24 mm layers**, every plate under 6 h)
John's limit (Dec 16): **no plate over 6 hours**. The first table (4-6 walls, 25-50 % infill, 0.2 mm) put about 17 h on the stand plate alone
(estimate), so the settings are now leaner and the whole set is split over **7 plates of at most ~4.6 h each**.

Material: **PETG in a light colour** (white / natural / grey). Not PLA: dark PLA in tropical sun reaches its ~60 °C softening point
and the snaps and twist lock creep. The 3MFs carry Bambu's PLA preset with 0.24 mm layers and 3 walls: pick your PETG preset before
slicing and keep the layer height at 0.24 mm.
Supports: **off for every part.** Checked on the STLs: the only downward faces are 45° chamfers, teardrop bores, short flat
teardrop tips and the collar's 6.6 mm round insert hole (it bridges).

| Part | Walls | Top / bottom | Infill | Est. per part |
|---|---|---|---|---|
| Front / rear half rings | 3 | 4 / 4 | 15 % gyroid | 1.15 h / 0.77 h |
| Stand posts | 3 | 4 / 4 | 15 % gyroid | 1.7 h |
| Stand skids | 4 | 4 / 4 | 15 % gyroid | 2.0 h |
| Half ties | 3 | 4 / 4 | 12 % gyroid | 0.9 h |
| Tripod boss, tilt trunnion, rail bracket | 4 | 4 / 4 | 25 % gyroid | 0.9-1.0 h |
| Focal target collar | 4 | 4 / 4 | 30 % gyroid | 0.35 h |
| Knobs | 4 | 4 / 4 | 25 % gyroid | 0.3 h |
| Tie keys, bowtie keys | 4 | 4 / 4 | 40 % | small |
| Wedges, safety pins, lock pins | - | - | 100 % | small |
The same values are `PRINT_PROFILE` in `build.conf`. Each plate in the 3MF is one merged object, so Studio applies one setting to the whole
plate: use **15 % infill, 3 walls** on plates 1-4 and 6, and **25 % infill, 4 walls** on plates 5 and 7 (tripod boss,
trunnions, rail bracket). For exact per-part values, right-click a plate's object in Studio, Split > To objects, and set each part (the knobs on
plate 6 were estimated at 25 %; the small parts are almost all wall at either setting).

### Time per plate (`print_a2l.3mf`, both modes; estimate, not sliced)
| Plate | What | Est. time | Est. PETG |
|---|---|---|---|
| 1 | stand post + front half ring + 2 small | 4.6 h | 182 g |
| 2 | stand post + front half ring + 2 small | 4.5 h | 178 g |
| 3 | stand skid + rear half ring (Mode B: + tie key) | 4.3-4.6 h | 173-183 g |
| 4 | stand skid + rear half ring | 4.3 h | 173 g |
| 5 | tripod boss + 2 trunnions + small parts | 3.9-4.2 h | 148-160 g |
| 6 | 3 half ties + small parts | 4.6 h | 176 g |
| 7 | last half tie + rail bracket | 2.6-2.7 h | 97-99 g |
Total about **29 h and 1.1-1.2 kg**. The estimates include about 15 min per plate for heating, levelling and purging.

**How the time is estimated.** No slicer runs headless here (Bambu Studio's CLI crashes), so `tools/pack_parts.py` estimates each part
from its mesh: wall volume = side area x walls x 0.45 mm line, top/bottom volume = flat area x layers x 0.24 mm, the rest x infill.
Each is printed at the slower of its speed (outer wall 120, inner wall 200, infill 250, solid 150 mm/s, 80 % average for acceleration) and
the PETG flow limit of **12 mm³/s** (Bambu generic PETG), plus 2 s per layer for travel and layer change. It is uncalibrated, so read it as
**±30 %**. That is why plates are capped at **4.6 h estimated**: 4.6 h x 1.3 = 6.0 h worst case. Slice plate 1 first and check Studio's time;
if it reads well under 4.6 h, the cap can go up (`--max-hours` in `build.conf` `PACK_OPTS`) and the set fits on fewer plates.

**What was given up.** Fewer walls and less infill make the parts lighter and less stiff, roughly half the strength of the first settings
in bending. The hand calcs below still leave large margins: the rail tower sees 0.13-0.5 MPa and PETG takes tens of MPa; the skid slot
(the most loaded printed part) went from 5 walls/30 % to 4 walls/15 %, but its 7.8 mm walls are still almost all solid perimeter (4 x 0.45 mm
from each side), about 3x margin. Thin features (snaps, twist-lock lugs, the pins) are all wall at either setting, so they are unchanged.
0.24 mm layers give slightly rougher sliding faces; clearances are side to side in the print plane, so the fits are unchanged. Heat limits
are unchanged.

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
- **Indoors / still air: yes.** Tipping margin 4.2x.

## Wind (outdoors)
Whole assembly about 2.2 kg. Wind on the 330 mm ring (Cd 1.17), acting at the 280 mm pivot height, against the skid half-length minus the
worst centre-of-mass offset (114 mm). The stand slides first (PETG on a table, μ ≈ 0.3).
| Wind | Force | Tipping margin | Sliding margin |
|---|---|---|---|
| 5 m/s | 1.5 N | 5.8x | 4.2x |
| 8 m/s | 3.8 N | 2.3x | 1.7x |
| 10 m/s | 6.0 N | 1.4x | 1.1x |
| 12 m/s | 8.6 N | 1.0 (tips) | 0.7 (slides) |
Fine in a light breeze; it **starts sliding around 10 m/s and tips around 12 m/s**, so a gust can knock it over. Outdoors, put
2-3 kg on the skids (sand bags or bricks): with 3 kg it holds to about 16 m/s (sliding) / 20 m/s (tipping).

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
