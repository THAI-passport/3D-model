# Fresnel 300 mm bezel — audit, v2 design, BOM

Lens: 300 mm dia, 360 mm FL (f/1.2), 2.8 mm rim. Printer: Bambu Lab A2L (330 x 320 x 325 mm, dimensions as supplied by the user).
Design file: `../src/fresnel_300mm_mount_v2.scad` (`fastener_mode` = `toolless_twist_lock` | `minimal_screw_hybrid`).
Superseded v1 package: `../legacy/v1_package/`.

> **Status: verified in CAD only. Nothing has been printed.** See "Not verified" at the end.

## 1. Audit of v1 (`fresnel_300mm_mount.scad`)

| Topic | Finding | v2 action |
|---|---|---|
| Floating pocket | Sound. `R_pocket` 150.9 (+0.9/side), depth 3.15 (+0.35 over 2.8 rim). Rear mating face lands on front mating face at z = 10.15; lens top is at 9.8–9.975, so the faces stop before the lens is touched. Relief lip contacts only the outer rim (R 147–150). | Kept. Boolean lens ∩ (front, rear ring) = 0 in both modes. Added `assert(pocket_depth > lens_edge_thick)`. |
| Axial margin | Only 0.35 mm total; a 330 mm PETG part can warp 0.3–0.5 mm. | **Recommend `axial_clearance` = 0.5** after measuring the real lens thickness (left at 0.35 as supplied). |
| Radial margin | 0.9/side mostly absorbs lens OD tolerance and print error; PETG and PMMA expand similarly (~70e-6/K). `$fn=180` polygon is inscribed (0.023 mm). | Kept. |
| Clear aperture | `R_clear` 145.5 → 291 mm, i.e. **5.9 % of lens area is covered** by the retaining ring by design. | Kept; documented. Cone (clear-aperture) ∩ rings = 0. |
| Focus z | Cone apex (lens top + 360) and collar position disagreed by ~2.8 mm; lens z differed from cone start by 0.175 mm. | Unified `z_lens_bot`, `z_lens_top`, `z_focus`. |
| Bed fit | Unrotated half-ring is 330.8 mm wide (> 330). | Halves rotated 45° (282 x 282 mm); nested pairs fit 327.4 x 316.2. |
| Rail shadow | Rail face is ≥ 20.4 mm outside the 22.6° cone edge at the lens plane (grows with z). v1 flange edge margin was only 4.3 mm. | Flange inner edge R 151.3; brackets ∩ lens cone (R 150) = 0, all 4 brackets. |
| Seams | v1 seams were only bridged by the 16 bolts. | Front/rear seams staggered 90°; each seam is bridged by the other ring (twist-lock) or by bowtie keys (hybrid). |

## 2. v2 design in one page
- **Front ring** (sun side): lens land + pocket + 2.8 mm skirt wrapping the rear ring. **Rear ring**: retains the lens, carries four tapered dovetail rails on its back.
  Front halves seam at 0°/180°, rear halves at 90°/270°.
- **Mode A — tool-less**: 8 T-head lugs on the front ring, 8 T-slot tunnels in the rear ring, twist **12°** to lock. 4 in-plane flexure arms click bumps into front-skirt notches.
  The tunnel end and the entry-window end are hard rotational stops. Lug head has ≥ 1.0 mm to the tunnel ceiling and 0.2 mm axial play (no preload).
- **Mode B — hybrid**: continuous groove in the skirt + 8 in-plane snap arms with hooks on the rear ring; bowtie keys at each seam; **4 × M3** (one per bracket).
- **Brackets** (both modes): slide on tangentially (rotate +angle about the lens axis) over a tapered self-wedging dovetail rail, hard stop at the blind end of the slot, leg hugs the front OD.
  Mode A: in-plane flexure arm on the leg clicks into a notch in the front OD; optional printed T-safety-pin. Mode B: M3 bolt into a nut captive in the rear ring.
- **Rail**: 2020 socket tower beside the bezel, standing from the flange down past the front face (prints as a plain vertical prism). Printed wedge clamp by default (`rail_clamp_mode`), M5 inserts optional.
- **Plates**: **2** plates. Plate 1 = 2 front half-rings nested. Plate 2 = 2 rear half-rings nested + 3 brackets (tripod, 2 trunnions) + rail bracket + collar + 2 wedges + 4 safety pins (A) or 4 keys (B).
  Plate bounding boxes 327.4 x 316.2 (front) and 321.3 x 312.4 (rear) in a 330 x 320 bed; the tight axis has ~2.6 mm total margin.

## 3. Bill of materials

| Item | Mode A (twist-lock) | Mode B (hybrid) | Note |
|---|---|---|---|
| M3 x 12 bolt | **0** | **4** | one per bracket, enters from the top |
| M3 hex nut | **0** | **4** | pressed into the rear ring before joining |
| 1/4"-20 heat-set insert (8.3 mm hole) | 1 | 1 | tripod boss |
| M5 heat-set insert (6.6 mm hole) | 2 (tripod anti-rotation, optional) + 1 (collar) | same | + 2 more only if `rail_clamp_mode="m5_insert"` |
| Trunnion pivot hardware | 2 x M8x45 bolt + 2 x M8 nut | same | nut is captive in a slot in each trunnion; see `STAND.md` |
| 2020 aluminium extrusion | 1, **400–410 mm** | same | starts ~9 mm ahead of the lens plane; longer hits the table at +60° on the stand |
| Printed T-safety-pin | 4 (optional) | 0 | `safety_pin.stl` |
| Printed bowtie key | 0 | 4 | `bowtie_key.stl` |
| Printed rail wedge | 2 | 2 | bracket + collar |
| Metal fasteners total (bezel + brackets) | **0** | **4 M3 + 4 nuts** | v1 used 16 M3 bolts |
| M3 x 12 socket-head screw, ring lock (Dec 19) | 4 (optional) | 4 (optional) | 31 / 121 / 211 / 301°, back face → rear ring (3.4 hole) → front ring (2.5 pilot, self-tapping); printed rings: drill with `ring_drill_jig.stl`; reprint: `ring_screws = true` |
| Printed ring drill jig | 1 | 1 | `ring_drill_jig.stl`, only to drill the already printed rings |
| Printed lens spring | 6 of one set | same | `lens_spring_s.stl` (lens OD 294.9–297.5) or `lens_spring_l.stl` (297.4–299.0); none for 299–301.4 |
| Printed stand lock pin | 2 | 2 | `stand_pin.stl`, 7 mm square, pushed in turned 45° |
| Printed lens cover | **2** (Dec 18) | 2 | `lens_cover.stl` printed twice: one on the front, one turned over on the back (latches at 135° / 315°, hooking the front face), so both lens faces are covered; D301 x 1.2 mm solid disc + 4 mm plug ring that presses into the front ring's lens window (6 ribs, 0.10 mm interference) + **two snap latches** that hook over the front ring's back face at 45° / 225° (between the brackets). It is the sun block that stops the lens burning when not in use: **opaque** light PETG (white/cream/light grey, not natural or clear), fitted from the sun side. Hold calculated, not tested (section 7) |
| Printed plates | 6: bezel 2 + stand 2 + lens covers 2 with the fit kit (~34.1 h; fit kit alone `fit_kit.3mf` 0.8 h) | same | PETG at 12 mm³/s (untested), lean profile; `bezel_only` → `stand_only` → `cover_only` (or `print_a2l.3mf`, the same 5 in one project), packed for the least total time (owner, Dec 17; 6 h per plate is soft), about 29.1 h total in Mode A (calibrated on a 12 mm³/s Studio slice, ±10 %), stand plates 6.8 / 6.5 h; supports off except the Mode B groove lip (section 7) |

## 4. Assembly
**Mode A**: press nothing in. Fit front halves (they need no fasteners: the rear halves and bracket legs bridge the seams). Lay the rear halves on, lug windows aligned (twist position "open"),
lower them straight down, then rotate **both rear halves together as one rigid pair** (two-handed grips at the seams) 12° until the detents click. Slide each bracket on from the −angle side until its arm clicks. Optional pins.
**Mode B**: insert bowtie keys at the seams; press an M3 nut into each rear-ring nut pocket (mating face); push the rear ring down until the 8 hooks click; slide brackets on; drop an M3 x 12 through each bracket ear into its nut.

## 5. Verification performed (OpenSCAD 2026.12.14, Manifold)
- All parts and plates, both modes: watertight (`open_edges=0`), inside 330 x 320 (`tools/build.sh`).
- Plate 2 volume equals the sum of its parts (no overlaps); a positive control (negative fit clearance) correctly produced non-empty overlaps.
- Locked state, both modes: front ∩ rear = 0, lens ∩ rings = 0, brackets ∩ front/rear/each other = 0, lens-edge cone ∩ brackets = 0, clear-aperture cone ∩ rings = 0.
- Mode A twist sweep 0→1 (0, .1, .25, .5, .75, 1): 0 interference inside R_rear_out−0.6; axial insertion at the open position (z offsets 0–12): 0; over-twist (> open) and under-twist (< 0) collide, i.e. both stops work.
  Lifting the locked rear ring 0.3 mm: free; 1.0 mm: lugs catch (real axial rattle is ~0.5 mm).
- Mode B axial push-on: hooks overlap the skirt only while riding in (intended flex); 0 when seated; catch within 0.5 mm of lift.
- Bracket slide-on, 25°→1°: rear ring 0 overlap in both modes; Mode A leg bump overlaps the front OD by ≤ 0.6 mm (≈21 mm3, designed flex) and 0 when seated.
- Hand-calc flexure strain: detent/hook arms 0.33 %, bracket leg arm ≈ 0.5 % (PETG yield ≈ 4 %).

## 5b. Changes for the A2L and the stand (Dec 2026)
- Printer profile `printers/bambu_a2l.conf` (330 x 320 x 325, open frame, max bed 80 °C, from Bambu's A2L page). 0.4 mm nozzle assumed.
- `tilt_trunnion`: captive M8 nut slot added, pivot hole deepened 18 → 20 mm. Stand added (`STAND.md`).
- Re-verified with `verify/run_all.sh` on OpenSCAD 2021.01 (CGAL, no Manifold available in that environment): every locked-state
  test in both modes EMPTY or a coplanar contact (|vol| < 1), bracket slide at 25/16/8/1 clear, positive control non-empty,
  stand sweep PASS. Unchanged parts export the same volumes as the Manifold build (e.g. front_segment 100346.2 vs 100346.0).
- New default package `print_a2l.3mf` is auto-nested (`tools/pack_parts.py`): 4 plates, every plate >= 4.9 mm from the bed edge, instead of the old plate 1 with 1.3 mm.
- Dec 16: stand uprights split into post + skid + lock pin (`STAND.md`), so both posts and both skids share plate 1 with the small parts.
  `print_a2l.3mf` is now **3 plates** in both modes (bed margins from the 3MF: 5.4 / 5.7 / 5.7 mm Mode A, 5.3 / 5.6 / 5.6 mm Mode B).

## 5c. First print findings (Dec 19, owner's hand test)
Owner: the halves wobble and pull apart a little, held only at the screw side; the lens is loose (gaps ~2 and ~4 mm). Fixed without reprinting
the rings: 4 M3 ring screws (2 per half-ring, drilled with a printed jig) and 6 printed wave springs that centre a lens of 294.9–299.0 mm in
the unchanged pocket (two sets). The 2 + 4 mm reading as radial gaps of a ~296 mm lens is an inference. Interference clean in both modes with
positive controls; spring and screw figures are hand calcs. Details: `TODO_RING_LOCK_AND_LENS_FIT.md`.

## 6. Not verified / caveats
- **Not printed since the first print.** Ring screws (hold in PETG, hand drilling), lens springs (force, creep in the sun) are CAD and hand calc only.
- **No physical print.** Snap forces, detent feel, press-fit of nuts and the wedge clamp are untested. Tune `snap_clearance`, `dovetail_clearance` (0.20 total), `bump_h`, `hook_retain_slope` with a test coupon first.
- No FEA; strain figures are beam hand-calcs. PETG/annealed HT-PLA creep under sustained snap load was not assessed.
- Mode A rear halves **cannot twist independently** (they collide at the seam); twist them together.
- **Plate margins:** the old hand layouts `plate_1` / `plate_2` (1.3 mm and 3.8 mm from the bed edge) are kept only for reference;
  use the auto-nested `print_a2l.3mf` (>= 5.3 mm) or the single-part 3MFs. Not verified: an actual slice and an actual print.
- Plate placements are tuned for the default dimensions; changing lens/ring size requires re-running `verify/pack_plates.py`.
- Rear-ring / dovetail geometry assumes A2L bed dimensions and lens specs as given; measure the real lens rim before printing.
- `fresnel_300mm_viewer.html` (v1) was **not** updated.
- The rail-clamp wedge and collar geometry were only checked for manifoldness and clearance, not for clamping force.

## 7. Print orientation and warping review (Dec 16, CAD reasoning only, nothing printed)
Every part is emitted flat on z=0. Every build runs `tools/overhang_scan.py` on every STL (no island, no cantilever over 2 mm): all Mode A parts pass.
**Exception, Mode B only (Dec 17 finding, not changed):** `minimal_screw_hybrid` `front_segment` (and the old hand layout `plate_1`) start about 30 small
islands (0.5-1.4 mm² each) at z = 15.7 mm around r ≈ 163 mm. The skirt-groove ceiling in `skirt_groove()` slopes at `hook_retain_slope` = 30° from
horizontal (a 60° overhang), so its outer lip starts about 1 mm out in mid-air. It is the snap retention face, so it was not changed without the owner.
Options:
- enable supports on that one object in Studio (support blocker everywhere else); or
- approve `hook_retain_slope` = 45°, which removes the lip but gives less hook retention (not calculated).
Listed in `SUPPORT_EXCEPTIONS` in `build.conf`. Layer lines are the weak direction (PETG across layers is roughly half its in-plane strength).
| Part | How it prints | Main load | Load vs layers |
|---|---|---|---|
| Front / rear half rings | flat, mating face down | lens weight, twist lugs, detents | in plane: lugs and detents are XY profiles, they flex along the layers (rule 4) |
| Tripod boss, trunnion, rail bracket | flipped, flange on the bed | clamp / pivot bolt along the bore, bracket arm snap | bores are horizontal teardrops; bolt clamp acts along the layers. The bracket arm snap flexes in XY |
| Rail bracket socket tower (36 mm tall) | vertical prism | rail weight as a side load on the tower | **across layers** at the tower base: the one bezel part loaded this way. 3 walls in the 3MF since the Dec 16 time cut (stress 0.13-0.5 MPa); set 4 walls on this one object if you want the extra margin (about +0.1 h); check for cracks at the base after the first print |
| Focal target collar | socket axis vertical | wedge clamp pushes the wall outwards | across layers, small load (hand-pushed wedge) |
| Rail wedges, bowtie keys, tie keys, safety pins, lens cover | flat extrusions | shear / slide in their own plane | in plane |
| Stand post | flat on its outer face | side push and fore-aft push at the pivot | in plane (bending tension runs along the layers) |
| Stand skid | upright, slot open on top | post rocks sideways in the slot | **across layers** in the 10.8 mm slot walls: 4.8 MPa at a 20 N side push counting only the 3 perimeters the 3MF prints (infill ignored), **4.2x** below about 20 MPa PETG across layers (`verify/layer_strength.py`, gate 2.0x, in every verify). Hand calc, not tested |
| Stand lock pin, half ties, knobs | flat | shear / tension / torque in plane | in plane |

**Warping.** The half rings are 282 x 282 mm (front) and 277 x 277 mm (rear) on the bed and thin, so their arc ends can lift on the open-frame A2L.
Recommended: a brim of at most 5 mm on the half rings only (per object in Studio), or brim ears at the arc ends if your Studio version offers them
(not checked here); no brim on the rest.
`print_a2l.3mf` keeps >= 5.0 mm between every bezel part and the bed edge (4.7 mm on the small-parts stand plate), so a 5 mm brim on the rings stays on the bed (where a ring brim meets a neighbour's edge, Studio merges them; they snap apart). A full 5 mm brim on every part needs
8 mm from the edge and 6 mm between parts: that is `print_a2l_brim.3mf`, 8 plates (min margin 8.7 mm from the 3MF). No mouse ears were added to the SCAD.
**Lens cover = sun block (owner, Dec 17: it stops the lens burning things when not in use).** Not a dust cap, so:
- it must be opaque: light PETG at 1.2 mm solid, pigmented (white/cream/light grey), never natural or clear;
- it must not be thinned: section 3's "thinner cover" lever is dropped, and the SCAD asserts `cover_t >= 1.2`;
- it fits from the sun side, so the user never reaches into the focus;
- it is **latched** (Dec 17): two snap arms outside the bezel OD (2.5 x 20.65 mm, 40 mm free length, in-plane flex) hook 1.0 mm over the
  front ring skirt's back face with 0.30 mm axial play. No hole in the disc (a slit would let a focused beam through).
  Checked in CAD, both modes: seated cover vs lens, rear ring and brackets EMPTY; vs bezel OD only the intentional rib interference (EMPTY
  with ribs off); nose path sweep: the noses ride over the OD from 0.3 to 19 mm out (intentional snap interference, 25.7 mm³ for both);
  positive control `-D cover_latch_play=-0.5` non-empty. Latches 11.8° clear of the bracket legs/ears and >= 51 mm inside the stand uprights.
  Hand calc (`verify/cover_latch_check.py`, Cp 1 wind lift shared by 2 latches, ribs ignored, generic PETG 45 MPa XY / 20 MPa Z):
  disc edge under the latch 13.5 MPa = 3.3x at 15 m/s (1.9x at 20 m/s), arm across layers 20x, snap strain 0.32 %, ~4 N to open.
  **Not verified:** a print, real click force, real wind, long-term creep of PETG in the sun (the arms carry no load when nothing pulls).

**Rear cover (Dec 18, owner: both faces covered against finger oil, fit the rings as already printed, carry as one unit).** A second
`lens_cover`, turned over. No ring geometry changed. Why it fits: the rear bore is R_clear (145.5) and base_thick (6 mm) deep like the front
window, so the 4 mm plug and its 0.10 mm ribs work the same; cover_t + asm_total_thick is the same distance from either outer face to the
opposite face, so the noses hook the front face's outer band (R 164.4-165.4, flat) with the same 0.30 mm play. Turning it over about the
0-180 axis puts its latches at 315 / 135°, the gaps the front cover leaves free. Disc R 150.5 vs bracket flanges R 151.3 (0.8 mm) and rails
R 152.35 (asserted). Its pads sit on the back face at 126-147° / 306-327°, clear of the rails, brackets and safety-pin/M3 seats.
Checked in CAD, both modes: vs front ring, lens, brackets, front cover, 2020 rail + collar EMPTY; vs rear ring EMPTY with ribs off.
Positive controls: `-D cover_latch_play=-0.5` and `-D rr=45` (latches onto the brackets, 7452 mm³) non-empty. Hold: same latch, same
numbers as above. With both covers on, each cover's latch tips stand 1.1 mm past the other cover's outer face (rests tilted on them).
Not checked: the printed rings, the stand, a print.

Radiance argument (not measured): light that a white disc scatters cannot be focused brighter than about π·sin²θ = 0.15 of the disc's
own brightness. Here sin θ = 150/390 for this 300 mm / 360 mm FL lens, so the focus gets ≤ 0.15 x (transmission) x sun: no hot spot.
Light that passes straight through clear plastic is focused normally.
The posts and skids are 30 mm or less tall, so they warp less; a 3 mm brim on the stand plates is optional (stand plates margin >= 4.7 mm in `print_a2l.3mf`).

## 8. v3 (Dec 19): new bezel in quarters, printed fasteners, two plates (`bezel_gen_default = 3`)
Brief: `TODO_ONE_PLATE_BEZEL_V3.md` (owner: whole new bezel if it is one plate, no M8/M3 for the stand, springs too stiff and falling out,
"the fix all in one printable plate or at most 2" with spares in the free room). **CAD and hand calc only. Nothing printed.**

**Design.**
- **Quarters:** 4 front + 4 rear 90° pieces (`front_quarter`, `rear_quarter`: one STL each, printed 4x). Front seams at 0/90/180/270°, rear seams
  45° from them, so no seam sits on a seam. Same twist lock (Mode A) or snap groove (Mode B) as v2; the 4 v2 detents are dropped (the ring screws
  hold the twist instead).
- **Seam keys** (`seam_key`, 26 x 9 x 4.6 mm bowtie, 8x): one in a pocket across every seam, front seams from the mating face, rear seams from the back
  face, so every quarter is tied to its neighbours as well as to the other ring (finding A: the v2 bezel locked on one side only).
- **Ring screws:** the 4 M3 x 12 holes are printed in the rings (vertical, round), not drilled; the drill jig is not needed for v3.
- **Lens springs v3** (`lens_spring_v3`, 8x): 102 mm wave strips, 0.9 x 2.8 mm, 3 waves, k 0.42 N/mm (v2 1.05) for the "too stiff" finding; end tabs
  drop into slots in the front ring wall so they cannot fall out; 0.7 mm 45° lead-in. Fits lens OD 295.0–298.4 at 0.29–1.00 N per contact
  (24 contacts). Land 0.4 mm wider (finding B). A soft (0.8 mm, k 0.29) and a firm (1.1 mm, k 0.76) test spring are in the kit.
- **Stand:** printed pivot (puck + 8 x 2 stud, keyed washer, knob) in a new trunnion with a diamond socket, v3 ties that fit the printed skid,
  tie wedges. Details and numbers: `STAND.md` "v3".
- Unchanged and reused: tripod boss, rail bracket, collar, rail wedges, safety pins, lens covers, posts, the printed skid, lock pins.
  The v2 part names (`front_segment`, `rear_segment`, `tilt_trunnion`, `stand_knob`, ...) still build the v2 geometry.

**Print:** `exports/<mode>/v3_kit.3mf` (new file; `print_a2l.3mf` untouched), Mode A, lean profile, calibrated model, margins from the 3MF:
plate 1 = 4 front + 3 rear quarters, the second stand skid, 9 springs (~7.7 h, margin 9.8 mm); plate 2 = 1 rear quarter, 2 trunnions v3,
4 half ties v3, 3 knobs, 3 springs (~7.4 h, margin 14.7 mm); plate 3 = the owner's **second lens cover** with the small parts in its corners
(3 pucks, 3 washers, 10 seam keys, 6 tie wedges, 2 lock pins, tie key; ~7.1 h, margin 5.0 mm). ~22.2 h, ~580 g (Mode B 7.6 + 7.4 + 7.1 = 22.1 h).
Owner, Dec 19: couple the kit with the lens cover still to print. That moves ~2.7 h of small parts onto the cover plate; the total is the same
as the 2-plate kit plus a bare cover (17.9 + 4.4 h), but both kit plates get shorter. Knobs and springs do not fit the cover's corners.
All plates are over the 6 h soft limit. The spares (1 puck, 1 washer, 1 knob, 2 seam keys, 2 lens springs, 2 tie wedges) add about 1.4 h.

**BOM, v3.**
| Item | Mode A | Mode B | Note |
|---|---|---|---|
| M3 x 12 socket-head screw, ring lock | 4 | 4 | holes printed; self-tapping into the 2.5 mm front pilot |
| M3 x 12 bolt + M3 nut, brackets | 0 | 4 + 4 | as v2 |
| M8 bolt / nut for the stand | **0** | **0** | replaced by the printed pivot |
| Inserts, 2020 rail | as v2 | as v2 | section 3 |
| Printed v3 parts | 4 front quarter, 4 rear quarter, 8 seam key, 8 lens spring v3 (+1 soft, +1 firm), 2 trunnion v3, 2 puck, 2 washer, 2 knob, 4 half tie v3, 4 tie wedge, 1 tie key, 2 lock pins, 1 skid | same | + spares listed above |

**Assembly, bezel (v3).** Front quarters face down; a seam key into each front seam. Clip the 8 springs into their slots (tabs down into the slots),
lay the lens on them. Rear quarters on, keys into the rear seams from the back. Mode A: lower the rear ring with the lugs in their windows and twist
it 12° as one piece; Mode B: press it down until the hooks click. Fit the 4 ring screws from the back. Brackets and stand as before / `STAND.md`.

**Verified (CAD, both modes):** every v3 STL compiles, is watertight and fits the bed; support scan clean (Mode B front quarter needs support under
the skirt-groove lip, the same as the v2 front half). Interference EMPTY (or 0.0 contact): quarter symmetry, seam keys vs rings and each other,
springs vs rings, covers and the lens at OD 295 and 298.4, pivot vs trunnion, thread, washer key, rings, brackets and covers, v3 tie vs the printed
skid, wedges home, twist sweep 0.25–1.0, bracket slide 1–25 mm, covers, ring screws. Positive controls (Mode A): seam keys 355 mm³, springs 62 / 67,
thread 39, washer key 3.2, puck 213, tie 126, wedge 20, ring fit 3197, lug count 1059 mm³: every check can fail. Stand: `stand_check.py --control` PASS;
springs: `lens_spring_check.py --control` PASS.
Fixed on the way: the `_noribs` cover checks had been aborting on an assert since Dec 18 and reading as EMPTY; the assert allows ribs off now
and `run_interference.sh` reports an aborted render as RENDER FAILED.

**Not verified:** nothing is printed. Quarter seams' real stiffness, the seam key fit, the printed thread fit (0.3 mm clearance) and strength across
layers, the spring force on the real lens, how far the wedges go in, warping of the 234 mm quarters. Slicing in Studio not done here (the times are
the calibrated model, ±10 %).

## 9. Overhang lips (Dec 20, `../../../docs/TODO_STRICT_OVERHANG_GATE.md`)
Studio flagged `tilt_trunnion_v3` ("floating cantilever") in the owner's P2S slice. Cause: the bracket retention bump's square end, 0.9 mm, on the
underside because brackets print upside down. Fixed in the SCAD for every bracket (45 deg ramp at both bump ends), plus the bracket teardrops
(tip now points up in the print) and the v3 front quarter's notch roof (45 deg ramp). Bump and notch still meet: bracket vs ring and the slide
path 1/8/16/25 mm are EMPTY in v2 and v3. Kept on purpose and listed in `LIP_EXCEPTIONS`: the v2 rings (frozen as printed) and the lens cover's
hook (its flat underside is the catch). The brackets the owner already printed are unchanged in the plastic: the fix matters for a reprint and
for `tilt_trunnion_v3` / `front_quarter` in `v3_kit.3mf` and `p2s/p2s_bezel.3mf`, which were repacked. Not verified: a Studio re-slice.

## 10. Focal rail off by default (Dec 21, owner: "focus rail and part associate with it can just be off")
- Default build: no 90° rail bracket, no target collar, no rail wedges, no 2020 rail to buy. The SCAD's `show_focal_rail` is false.
  Later on Dec 21 the rail and the safety pins were taken out of the viewer altogether (`viewer.json` keeps only the ring-screw option);
  the rail parts stay printable as `rail_addon.3mf`, with no viewer instructions.
- Material: PETG (the printer file's filament, `Generic PETG @BBL A2L`). Times are for PETG.
- `complete.3mf`: 7 plates, ~35.2 h (was ~37.2 h), every plate under 7 h. The 4 rail parts are `rail_addon.3mf` (1 plate, ~2.2 h).
- Not changed: the owner's own Studio files (`a2l_kit_first`, `a2l_bezel`, `print_a2l*`). `a2l_kit_first` plate 1 still carries the rail
  bracket, collar and 2 wedges; delete them in Bambu Studio to leave them out.
- With the rail bracket off, the 90° front seam has no bracket over it. It is still bridged by its seam key and by the rear ring, as the
  rear ring's own seams are. Not verified: ring stiffness at that seam (no FEA, nothing printed).

## 11. Tie v4 (Dec 21, owner's print of plate 1 of `a2l_redo2`)
- Finding (owner): the tie between the skids wobbles, the middle key is loose, the wedges come out when the stand is pulled.
- Change: `stand_half_tie_v4` (top plate over the skid, leaning key shoulder) + `tie_key_v4` (8 deg tapered draw key). No wedges.
  Details and checks: `docs/STAND.md` "v4 ties".
- Prints: `a2l_tie_fix.3mf` (4 halves + 3 keys, 1 plate, ~6.2 h, PETG); `a2l_next.3mf` (the owner's kit from plate 2 on: tie fix, then
  8 quarters, springs, seam keys and 2 fixed trunnions; 3 plates, ~15.3 h, longest 6.2 h). `complete.3mf` uses v4 ties: 7 plates, ~37.5 h, longest 6.2 h.
- Not verified: pull force, key depth on the real skid, creep; nothing printed.

## 12. Bezel fix v4 (Dec 21, owner's print of the v3 quarters)
Owner's findings: loose seam keys (the ring wobbles), springs lift out when the lens goes in at an angle, the twist slides back without
the M3 screws and the fourth rear quarter is hard to fit, and the round knob has no grip. The printed quarters are kept; `bezel_fix_gen = 4`.

| Part | Change | Print | CAD check (`verify/interference.scad`) |
|---|---|---|---|
| `seam_key_v4` | same bowtie, 0.10 mm under the pocket (v3: 0.20); 6 crush ribs r 0.6, 0.25 mm into the walls (2 ends + the 4 slanted faces that take the pull-apart load); 0.8 mm lead-in at both faces | 8 + 2 spare, flat, 100 % | `keys4_front` / `keys4_rear` 15.6 mm3 each = the ribs only (~3.9 per key, as computed); with `-D seam4_ribs=false` EMPTY; `keys4_other` EMPTY |
| `lens_spring_v4` | same wave strip; a crush rib on both sides of both end tabs, 0.2 mm into the slot walls; lead-in 1.2 mm top (v3: 0.7) and 0.6 mm bottom, so a spring can also be pushed down beside a lens already in | 8 + 2 spare, 100 % | `spr4_front` 6.7 mm3 = the tab ribs; without them 0.0 (contact); `spr4_rear`, `spr4_covers`, `spr4_lens` EMPTY; control `lens_r_add=0.3` -> 43.2 |
| `ring_pin` | hex pin in the printed ring-screw holes: 3.6 mm across corners in the rear 3.4 hole, 2.7 in the front 2.5 pilot (0.10 mm bite), 7 mm into the front ring, 5.5 x 1.6 head; replaces the 4 M3 x 12 screws | 4 + 2 spare, standing on the head | `pin_rings` 6.7 mm3 = the hex corners; at 0.001 bite 0.0; `pin_other` EMPTY; `pin_block`: turning the rear ring back 0.6 deg -> 138.8 mm3, 2.4 deg -> 235.7 (the pins stop it) |
| `flower_knob` | 5 petals r 8.5 at 18 round a 12 mm hub, valleys filleted r 3, 53 x 19 mm; blind 8 x 2 thread 12.5 mm deep with a 45 deg cone roof (no bridge), soft top edge | 2 + 1 spare, bearing face down, 4 walls 40 % | `pivot_thread` EMPTY (control `pivot_thread_clear=-0.2` -> 39.0); `pivot_bezel` EMPTY; `verify/stand_check.py --control` PASS: tilt -30..60 deg 0.0 mm3 against the stand and table, controls caught |

Assembly order change (no geometry): set all 4 rear quarters on loose at the open angle, press the 4 rear keys in, then twist the whole ring.
Fix plate: `a2l_bezel_fix.3mf`, 1 plate, 29 parts, ~3.7 h (calibrated model), 99.7 cm3. The complete edition and `a2l_next` use the same parts.
**Not verified:** press force and grip of the ribs and pins on a real print (sized for PETG on a 0.4 mm nozzle: rib bite 0.20-0.25 mm,
hex bite 0.10 mm); pin shear (printed standing, so the twist load crosses layer lines: 4 pins of 2.3 mm across flats, about 4 mm2 each);
how the flower knob feels. The bigger knob makes it easy to tighten past 1 N·m, where the printed stud's margin is only 1.4x
(`verify/stand_check.py`): firm hand tight is enough (2.6x friction at 0.7 N·m). If a key or pin is too tight to press in by thumb, sand the ribs or corners; if too loose, print the
key with `seam4_rib_int` 0.35.

**Spring ring (owner's idea, Dec 21, later):** the 8 v4 wave sections printed as one part, `lens_spring_ring`, joined by 0.9 mm bands
along the pocket wall between each pair of tabs (bands 0.7 mm clear of a 298.4 mm lens, the largest the springs take; ~1.9 mm from the
owner's ~296 mm lens). 304.6 mm across, fits the A2L bed (margin 4.2 mm on the fix plate). 16 tabs with lighter ribs (0.15 mm per side)
near the tab ends, so they still bite if the ring prints up to ~0.4 % small (PETG shrink). No section can lift out alone: it would have to
bend the 2.8 mm tall ring upward between two held tabs. Checks: `ring_front` 4.3 mm3 = the tab ribs; without ribs 0.0 (contact);
`ring_lens` EMPTY (control `lens_r_add=0.3` -> 43.1); `ring_other` (rear ring, covers, keys) EMPTY. Fix plate with the ring: 1 plate, 22
parts, ~3.7 h; complete edition 7 plates ~38.6 h (bezel = 8 quarters ~5.8 h, then the ring with brackets and small parts inside ~4.8 h);
`a2l_next` 3 plates ~15.5 h. `tools/pack_parts.py` now orders parts by envelope (holes filled), so a ring is placed before the parts
that nest in it. **Not verified:** how a 304 mm, 0.9 mm wide ring sticks to the bed and shrinks on a real print.


## 14. Trunnion jaw 1.35 mm, cover disc D 300 (Dec 22)
`cover_overlap` 5.0 -> 4.5 mm (disc D 301 -> D 300, still 4.5 mm onto the bezel face past the R 145.5 opening), `bracket_bore_in`
0.25 -> 0.70 (every bracket's bore R 151.05 -> 150.6, rear cover 0.6 mm clear), `bracket_jaw_min` 0.8 -> 1.3: trunnion / bracket inner jaw
root 0.9 -> **1.35 mm** (3 lines, owner's rule). Verified: all project checks (rear cover vs brackets EMPTY, its controls non-empty), Studio
slice of every rebuilt 3MF. The pivot puck and the diamond socket are unchanged. Not printed.

## 13. Lens cover lock v2 (Dec 22, owner: "the cover would just fall off, I want a more secured lock")
Only the cover changes; the bezel, brackets and every printed ring take it as they are (v3 quarters and v2 rings, both checked).

| | Dec 17 cover (printed) | Lock v2 |
|---|---|---|
| latches per cover | 2, at 45 / 225 deg | **4**, one per bracket gap, 36 / 126 / 216 / 306 deg (`cover_latch_n`, `cover_latch_shift` 9 deg) |
| arm (L x t x H) | 40 x 2.5 x 21.15 mm | 34 x 3.0 x 21.15 mm |
| root | 10 mm long, 5 mm thick | 8 mm long, 6 mm thick |
| catch over the face | 1.0 mm | **1.6 mm** (the face flat is 1.8 mm: `skirt_wall - skirt_lead`) |
| play nose to face | 0.40 mm | 0.30 mm |
| force to open one arm | ~4.1 N (0.32 % strain) | **~18.7 N** (0.86 %, limit 2.5 %) |
| disc edge under each latch at 15 m/s | 3.3x | 6.2x (4 latches share the lift); 2.2x at 25 m/s |
| part | 100 503 mm3, ~4.4 h | 109 026 mm3, ~4.6 h (calibrated model, +-10 %) |

Why the old one fell off (reasoned from the geometry; the owner reported the result, not the way it failed):
1. **Two latches 180 deg apart are a hinge line, not a lock.** Lift on the disc anywhere off that line peels it off the face; the plug
   ring's friction ribs are all that hold the other 90 deg on each side. Four latches leave no free edge longer than a quarter.
2. **A long, thin arm twists before it bends.** 40 x 2.5 mm with a 21 mm tall nose sitting at the top: a sideways pull rolls the arm about
   its length and the 1.0 mm catch slides off its corner. 34 x 3.0 mm is 1.6x stiffer in bending and about 2x in torsion.
3. **A 1.0 mm catch on a 1.8 mm flat leaves 0.8 mm of face unused.** The catch now uses 1.6 of the 1.8 mm, still square (no ramp on the
   holding side), so it can only come off by pulling the ear outward.

Layout: the rear cover is the same part turned over, so its latches land at 324 / 234 / 144 / 54 deg, in the same four gaps, tips facing
the front cover's 10.1 mm apart; roots stay 4.2 deg clear of the bracket ears; the rear pads stop 1 mm past the arm root because the
back-face bracket flange starts about 1 mm beyond (asserted in the SCAD).
Checks (`verify/run_all.sh`, both modes, v2 and v3 rings): cover vs lens / rear / brackets EMPTY, nose on the face 0.0 (contact); rear
cover vs lens / front / brackets / front cover / rail / nose EMPTY; `cover_latch_check.py --control` PASS; support scan clean (the catch
faces are the listed `LIP_EXCEPTIONS`). Positive controls: nose 0.5 mm low -> 31.5 mm3; rear cover turned 18 deg onto the front cover's
latches -> 11 539 mm3; turned 45 deg onto the brackets -> 10 372 mm3.
Old cover: `-D cover_latch_n=2 -D cover_latch_shift=0 -D cover_latch_t=2.5 -D cover_latch_len=40 -D cover_latch_root=10
-D cover_latch_root_t=5 -D cover_latch_hook=1.0 -D cover_latch_gap=0.4 -D cover_latch_nose_w=12 -D cover_pad_len=60`.
**Not verified:** any print of lock v2; the real force to snap it on (expect a firm press, one side then the other); whether the 1.6 mm
flat catch prints clean at the 2 mm cantilever limit; how it holds in real wind.
