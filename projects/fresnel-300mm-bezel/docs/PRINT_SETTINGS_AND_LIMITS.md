# Print settings and real-world limits (Dec 16; hand calcs from the CAD, nothing printed or tested)

## Slicer settings (Bambu Studio, A2L, 0.4 mm nozzle, 0.2 mm layers)
Material: **PETG in a light colour** (white / natural / grey). Not PLA: dark PLA in tropical sun reaches its ~60 °C softening point
and the snaps and twist lock creep. The 3MFs carry Bambu's PLA preset: pick your PETG preset before slicing.
Supports: **off for every part.** Checked on the STLs: the only downward faces are 45° chamfers, teardrop bores, short flat
teardrop tips and the collar's 6.6 mm round insert hole (it bridges). Set the per-part values below with per-object settings.

| Part | Walls | Top / bottom | Infill | Why |
|---|---|---|---|---|
| Front / rear half rings | 4 | 5 / 5 | 25 % gyroid | thin flanges; snaps and lugs end up solid from the walls |
| Tripod boss, tilt trunnion, rail bracket | 6 | 6 / 6 | 40 % gyroid | heat-set inserts, captive M8 nut, bolt clamp, rail socket |
| Focal target collar | 6 | 6 / 6 | 50 % gyroid | M5 insert, wedge clamp |
| Stand posts | 4 | 5 / 5 | 25 % gyroid | pivot boss clamped by the knob |
| Stand skids | 5 | 5 / 5 | 30 % gyroid | 7.8 mm slot walls end up nearly solid |
| Half ties | 4 | 5 / 5 | 25 % gyroid | tension only |
| Knobs | 5 | 5 / 5 | 40 % gyroid | M8 head pocket, hand torque |
| Wedges, keys, safety pins, lock pins | - | - | 100 % | small, all wall |
Rough filament: 1.6-1.8 kg for everything (packer estimate, not a slice).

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
2-3 kg on the skids (sand bags or bricks) or screw the skids to a board: with 3 kg it holds to about 16 m/s (sliding) / 20 m/s (tipping).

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
