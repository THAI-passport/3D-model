# Design rules for the Bambu Lab A2L (0.4 mm nozzle, PETG)

The numbers an agent designs to. Each says where it comes from and how the pipeline checks it. Helpers that implement them live in
`lib/printlib.scad`. **None of the fit values has been test-printed on the owner's A2L yet.** They are common 0.4 mm-nozzle starting
values. Replace them with measured ones after the first test print (see *Calibrating the fits* below).

## Printer and process (`printers/bambu_a2l.conf`)
| Item | Value | Source |
|---|---|---|
| Bed | 330 × 320 mm, no excluded zones | Bambu Lab A2L page + Studio machine profile |
| Max height | 325 mm | same |
| Plate margin | ≥ 3 mm to any bed edge (packer default 3.5 mm) | `MIN_MARGIN`; brim needs more (5 mm brim → margin ≥ 5 + 3) |
| Material | PETG, light colour ("Generic PETG @BBL A2L": 255 °C nozzle, 70 °C bed; preset 8 mm³/s, **raised to 12 mm³/s** in the 3MF, untested) | owner's Studio setup and answer, Dec 17 |
| Process | "0.20mm Standard @BBL A2L": 0.20 mm layers, 0.42 mm lines, 2 walls, 15 % grid, 5 top / 3 bottom, **top skin ≥ 1.0 mm** (so asking for fewer than 5 top layers does nothing) | Studio process profile |
| Enclosure | none, so ABS/ASA/PC are out; PETG parts ≥ 250 mm in both axes need a ≥ 5 mm brim or mouse ears | open frame |

## Print time (`tools/pack_parts.py estimate`, `tools/time_calib.py`)
- At 8-12 mm³/s the printer is **flow-limited**, so time ≈ extruded volume ÷ flow. Layer height hardly changes the hours. Less plastic
  does: thinner walls, fewer top layers, less infill, smaller parts. A faster filament (higher max volumetric speed) helps too.
- The model is calibrated against the owner's Studio at 8 mm³/s (`projects/fresnel-300mm-bezel/verify/studio_slices.txt`, Dec 22: the
  owner's Studio syncs Generic PETG at 8 over the 12 the 3MF asks for): Studio hours = **0.935 x model (at 8 mm³/s) + 0.47 h per plate**,
  7 distinct plates within 13 %. Treat a plate estimate as ±13 %. (Dec 17: 1.418 x model at 12 + 0.18 h, which read 7.9 h for an 8.1 h
  plate.) The Studio CLI with the owner's saved `project_settings.config` gives the GUI's time to the minute: use it for more data points. Add each new Studio slice as a new block; the last block is the calibration.
- **Objective (owner, Dec 17): least TOTAL print time for all parts.** 7 h per plate is a soft limit (owner, Dec 20; was 6): a plate may
  run a bit over (it is reported, not split).
- **Modular parts beat bed-sized parts (owner, Dec 20).** A part sized to fill the 330 x 320 bed takes a plate by itself and wastes the
  rest. Split it into identical modules that nest several to a plate (the Fresnel v2 half rings, 282 x 282 mm, 75 % of the bed, one
  plate each; the v3 quarters, 233 x 62 mm, 14 % each, all 8 on one plate, 6.2 h). `stlcheck --big 0.40` warns on any part over
  40 % of the bed (`BIG_PART_SHARE`, `BIG_PARTS_OK`); AGENTS.md design rule 9. No printing after 20:00 still holds, so long plates start in the morning.
- Packing therefore = **fewest plates** (each one costs ~0.18 h of heat-up, levelling and purge) with the hours **evened out** between
  them (same total), and each plate **laid out square and centred** (`tools/pack_parts.py`, no `PLATE_TARGET_H`).
- After plate count, hours are plastic: at the flow cap time ≈ volume / flow, so less volume is the only other lever.
- `stlcheck.py` prints `~h ~g` per part. Use it while designing to see what a change costs.

## Geometry that prints without supports (checked by `tools/overhang_scan.py` in every build)
| Feature | Rule | Helper / check |
|---|---|---|
| Overhang | ≤ 45° from vertical. Each 0.2 mm layer may grow ≤ 0.2 mm past the one below | scan: grow = layer·tan 45° |
| Cantilever (an edge hanging off one side) | ≤ 2 mm reach; more is a design bug, as in the "floating cantilever" Studio reported in `de63458` | scan FAIL |
| Lip on the outside skin (a square step, bump end, notch roof, hook) | ≤ 0.6 mm; bigger gets a 45° underside, or a line in `LIP_EXCEPTIONS` saying why it stays (see "Overhang lips" below) | `overhang_step`, `support_chamfer`; scan strict tier |
| Island (starts in mid-air) | never | scan FAIL |
| Bridge (anchored on both ends, straight across over material) | ≤ 10 mm span is clean; larger spans get a WARN and should be ≤ ~20 mm with a 45° alternative considered | scan WARN |
| Horizontal hole | teardrop (45° roof), optionally truncated | `teardrop_hole_x/_y` |
| Counterbore or nut pocket opening on the bed side | two sacrificial bridge layers (slot, then square), never a plain flat roof with a hole in it | `bridged_counterbore(..., pocket="round"\|"hex")` |
| Nut from above | hex pocket + clearance hole | `nut_trap_top` |
| Heat-set insert | hole = insert d, depth = insert length + 0.5 mm, 0.4 mm lead-in | `insert_hole_top` |
| First layer | 0.4 mm × 45° foot chamfer on bed-side edges (stops elephant's foot ruining fits) | `foot_chamfer_extrude` |
| Downward-facing ledge | 45° support chamfer underneath | `support_chamfer` |
| Blind vertical hole / closed hollow tube | 45° conical roof (42° for hollow tubes, never a round dome) | `cone_roof_hole` |
| Thin wall / dovetail jaw | ≥ 3 lines (1.3 mm) next to any bore or slot; sub-line regions are dropped by Studio | `wall_min`, `jaw_min`; `tools/thin_wall_scan.py` |

### Overhang lips (strict tier, Dec 20)
Bambu Studio flagged `tilt_trunnion_v3` as a "floating cantilever" for a **0.9 mm** square step (the end of the bracket's snap bump, printed
upside down). The 2 mm cantilever gate let it through. The build now has a second tier (`tools/overhang_scan.py --strict`, run by
`tools/build.sh` with `LIP_STRICT`, default 0.6 mm): a lip on the part's **outside skin** bigger than 0.6 mm FAILs unless `LIP_EXCEPTIONS`
in `build.conf` lists it (`mode/part@z reason`). The lip size is the scan's reach plus one layer's 45° growth, which is about the real step:
| real step | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1.0 | 1.2 mm |
|---|---|---|---|---|---|---|---|---|
| reported lip (res 0.25 mm) | 0.4 | 0.4 | 0.4 | 0.7 | 0.7 | 1.0 | 1.0 | 1.2 mm |
So 0.7 mm steps and up fail, 0.6 and below pass. Studio's own rule is not known: in the same file it did **not** flag the front quarter's
1.05 mm notch roof (a long, thin lip along an outer wall), so it is not a size threshold alone; 0.6 mm keeps us on the safe side of the
one case we have. Lips that face an **enclosed** hole (crowns of round holes, `bridged_counterbore` pockets) are not in this tier: they
are the bridging conventions above, still held to the 2 mm hard gate. A round horizontal hole that runs out of the part **is** on the
outside skin: use a teardrop (rule above). An exception never hides a cantilever over 2 mm or an island.

A part that truly cannot avoid support goes in `SUPPORT_EXCEPTIONS` in `build.conf` (`mode/part`), with the reason written in the
project's `docs/`. Supports are then enabled **per object** in Studio, never globally (owner rule).

## Fits (clearance per side between two printed parts; diameter = 2×)
| Name | mm/side | Use |
|---|---|---|
| `fit_press` | 0.10 | pins pressed into printed holes, stays put |
| `fit_snug` | 0.20 | lids, keys: by hand, no play |
| `fit_slide` | 0.30 | dovetails, hinges, sliding/rotating joints |
| `fit_loose` | 0.50 | drops in, visible play |
| `hole_d(d)` | +0.20 on diameter | printed round holes come out small |

A **loose** drive (>= 0.3 mm/side, must fall out by itself) is a cross or a square, never a small hex: a 5.8 mm hex with 0.35 mm/side turns 19 deg
before it bites, on 0.1 mm of each corner (spin-battle, Dec 26). Check the play angle and the overlap past it, not only that it fits (`cross_drive_2d`, `cross_drive_play_deg` in `lib/printlib.scad`; `Suite.check_drive` in `tools/verify_lib.py`).
A **press fit** that must not wobble uses a clear body with narrow crush ribs (`crush_ribs_2d`, `crush_peg`) tested with a ribs-on / ribs-off twin (`Suite.check_press_fit`). Printed threads use 45° trapezoid flanks (`printed_thread_rod`), joining plain shafts only inside `printed_thread_minor_r()`. Knobs use deep filleted petals (`flower_knob`), modular rings split via true sectors (`sector_mask_2d`), and rack-and-pinion pairs generate conjugate teeth (`pinion_cut_2d`, `rack_bar_2d`).

Name every clearance as a parameter (`snap_clearance`, `dovetail_clearance`, ...). Verify assemblies with a boolean interference check
**and a positive control** (shrink the clearance below zero; the check must turn non-empty).

## Walls and strength (rules of thumb, not calculations)
- **Never design a thin dovetail jaw (owner, Dec 21).** The wall between a dovetail slot and a bore, edge or another slot is >= 3 lines
  (1.3 mm) at its thinnest root, by design and asserted in the SCAD; if the geometry cannot give that, move the slot or the bore, or plan
  real support for the jaw. Never ship a jaw at the 2-line minimum and trust the slicer: the Fresnel trunnion jaw (0.3 mm, then 0.9 mm)
  printed badly from the first print and the owner had to weld it with an ultrasonic knife (1.35 mm since Dec 22).
- Minimum wall = 2 lines (0.84 mm) for walls that carry nothing (never a joint). Structural walls ≥ 4 lines (≈ 1.7 mm). Screw bosses ≥ 2× the screw diameter outside.
- Layer lines are the weak direction (about 50 % of in-plane strength). Orient parts so the main load runs along the layers.
- Snap/flexure arms are 2D XY profiles extruded along Z, so they flex in the print plane. Check strain with
  `snap_strain(t, L, y) = 1.5·t·y / L²`, opening force with `snap_force(b, t, L, y)` (aim 15–20 N for a lock), and torsion stiffness with `snap_torsion_ok(t, L)` (`L/t <= 12`). Limits: PETG 2.5 % repeated / 4 % one-off; PLA 1.5 % / 2.5 % (`snap_ok()`).
- Never claim a part is strong enough without a hand calc (show it) or a print test.
- A snap-on lid or cover needs a latch at least every 90 deg (4 on a disc): two opposite snaps are a hinge and it peels off (Fresnel
  lens cover, Dec 22). Size the arm for twisting too (L/t <= ~12), hook the full face it grips, and aim for 15-20 N to open one arm.

## Hardware (`hw(m)` in printlib: ISO metric M2–M8)
Clearance hole, socket-head diameter and height, nut across-flats and height, heat-set insert hole and length. Insert sizes vary by
brand; check the datasheet. Anything screwed or pinned through a part must be reachable **after** the step that joins the parts.

## Calibrating the fits (first print on a new printer/filament)
Print `fit_coupon("both")` from `lib/printlib.scad` (10 mm test pin + pockets at 0.1 / 0.2 / 0.3 / 0.5 mm per side + 3 mm and 6 mm holes, ~15 min print).
Then write the results into `lib/printlib.scad` (`fit_*`, `hole_comp`) and note the date and filament here.
