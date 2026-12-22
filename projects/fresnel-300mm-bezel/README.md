# Fresnel 300 mm bezel + tilt stand, focal rail optional (Bambu Lab A2L)

300 mm / 360 mm-FL circular Fresnel lens bezel, split into 180° halves (v3: 90° quarters), with a floating non-pinching lens pocket, an optional
2020 focal rail, and a tabletop stand that tilts -30..+60° and locks with two knobs. The lens itself is bought, not printed.
**One version since Dec 20: the twist lock.** Build options:
- **Ring screws** (on by default; switchable in the viewer): 4 x M3 x 12 through both rings. In v3 they are what stops the twisted ring turning back, so leave them out
  only for a trial fit. The holes are printed either way.
- **Bracket safety pins** (SCAD option, off by default; not in the viewer instructions): printed T-pins through the bracket ears; the tapered dovetail holds the brackets without them.
- **Focal rail and target** (optional print-only kit, off by default since Dec 21, owner): the 90° rail bracket, a 2020 rail (400 to 410 mm, bought), a sliding
  target collar and 2 clamp wedges, to hold something at the focus, 370 mm behind the sun face, tilting with the lens. Without it the 90°
  dovetail stays empty. Its 4 printed parts are in `rail_addon.3mf` (one plate, optional, no assembly instructions in the viewer), not in the complete edition.

The old 4-screw hybrid (`fastener_mode = "minimal_screw_hybrid"`: snap clips instead of the twist, plus a bolt and nut per bracket) is
retired: once v3 put the 4 ring screws in both, it added nothing the twist lock lacks. The SCAD switch still builds it and its last files
stay in `exports/minimal_screw_hybrid/`, but nothing rebuilds them. Prompt and requirements: `spec.md`.

## Print on the A2L
### Bezel fix (Dec 21): `a2l_bezel_fix.3mf`, 1 plate, **~3.7 h**, PETG
For the quarters you already printed (they stay): the spring ring (your idea: the 8 lens springs as one 304.6 mm ring whose 16 tabs
press into the printed slots), 10 press-fit seam keys, 6 printed ring pins (in place of the 4 M3 screws), 3 flower knobs and 2 loose
springs as spares; the small parts print inside the ring. No supports. Throw away the old keys, springs and round knobs. Assembly, in this order:
1. Front quarters together, then press a key into each front seam with your thumb until it sits below the face.
2. Lay the spring ring in the lens pocket, tabs over the slots, and press it down all round; then lower the lens.
3. Set all 4 rear quarters on loose at the open angle and press the 4 rear keys in. **Do not twist any quarter on its own.**
4. Twist the whole rear ring 12 deg, then push a ring pin into each of the 4 small holes in the back face until the head sits flat.
5. Flower knobs: firm hand tight is enough. The big petals make it easy to overdo it, and the printed stud is the weak point.
CAD-checked only, not printed: if a key or pin will not go in by thumb, sand its ribs or corners a little. Details: `docs/AUDIT_AND_BOM.md` section 12.

### Print next (Dec 21): `a2l_next.3mf`, 3 plates, **~15.5 h**, PETG, every plate under 7 h
What is left of your kit after plate 1 of `a2l_redo2`, with the redesigned parts: plate 1 = the tie fix below (~6.2 h), plate 2 = the 8
quarters (~5.8 h), plate 3 = the spring ring with the 2 trunnions, keys, ring pins and 2 spare springs inside it (~3.5 h). Since you have printed the quarters, you only need plate 1 and the bezel fix above.
`complete.3mf` (7 plates, ~38.6 h) has the same v4 ties, keys, springs, pins and flower knobs for a new build.

### Tie fix (Dec 21): `a2l_tie_fix.3mf`, 1 plate, **~6.2 h**, PETG
For the stand you already printed (skids unchanged): 4 v4 tie halves (both ties) and 3 draw keys (one spare), 281 cm3, no supports.
The same plate is plate 1 of `a2l_next.3mf`; print one or the other.
Drop each half's tongue into its skid channel until its top plate rests on the skid, then push the key down between the two halves
as hard as your thumb goes: it pulls them together and locks both ends. To take it out, lever it up by the hole across its top. No wedges any more; the v3 halves, the old bowtie key and the
wedges go. If you only want one tie now, delete 2 halves and 2 keys in Bambu Studio (about 3.1 h). CAD only, not printed.

### Complete edition (Dec 20, parts updated Dec 21): start here if nothing is printed yet
**`exports/toolless_twist_lock/complete.3mf`**, 7 plates in print order, every plate under 7 h (calibrated model, not sliced here), ~38.6 h.
It leaves out the focal rail parts (owner, Dec 21: off by default); they are `rail_addon.3mf`, one plate, ~2.2 h, if you want them.
1. Bezel: the 8 quarters (**~5.8 h**).
2. Bezel: the spring ring with the tripod boss, 2 trunnions, the seam keys, 6 ring pins and 2 spare springs inside it (**~4.8 h**).
3. Stand: 2 posts, 1 tie half, 1 flower knob, 1 washer (**~6.5 h**).
4. Stand: 2 skids, 1 tie half, 2 washers, 2 lock pins (**~6.4 h**).
5. Stand: 2 tie halves, 2 flower knobs, 3 draw keys, 3 pucks (**~6.3 h**).
6-7. One lens cover each (**~4.4 h** each; a 5 mm brim helps the corners on a part this size).

Why this order: the lens goes into the bezel first and its fit is the biggest unknown, so you find out on day 1; the stand makes it usable;
the covers are only for storage. Buy: the lens only (4 x M3 x 12 screws are an optional upgrade in the ring-pin holes; a 400-410 mm 2020 rail
only with the focal rail add-on). Spares on board: 2 loose lens springs (each fits any slot if a ring section breaks), 2 seam keys, 2 ring pins, 1 puck / washer / flower knob, 1 draw key.
What went wrong before and must not be repeated: `docs/LESSONS_LEARNED.md`.

### Ring plate (Dec 22, owner): `a2l_ring_plate.3mf`, and with the covers `a2l_fix_then_covers.3mf`
The bezel fix plate rebuilt: the big parts print INSIDE the one-piece spring ring. 1 plate, **~7.9 h** (calibrated model, +-10 %; the
owner's ceiling is 8 h), Studio CLI slice clean: spring ring, 10 seam keys, 6 ring pins, 2 flower knobs, **2 front + 2 rear quarters**
(contingency, they fit the printed ones) and **2 trunnions with the 1.35 mm jaw**. Left off: loose springs (4 left from the v3 print), pivot
pucks (unchanged; the 3 printed ones fit the new trunnions' socket, which is unchanged too) and a 3rd knob. `a2l_fix_then_covers.3mf` = this
plate, then the 2 lens covers (2 plates, ~4.8 h each): 3 plates, one file. The 304 mm ring wants a 5 mm brim or mouse ears (PETG >= 250 mm).
Not printed.

### Plate 2 with 2 fixed trunnions (Dec 21): `a2l_plate2_trunnions.3mf`
Plate 2 of `a2l_redo2` (8 quarters, 10 seam keys, 12 springs) plus the 2 trunnions with the Dec 21 jaw fix, for when plate 1 was printed
with the old thin jaw: 1 plate, **~8.8 h** (calibrated model; start before ~11:00 to finish by 20:00), 216 g, 5 mm bed margin, Studio CLI slice clean.
The trunnions do not fit beside a lens cover. This file has the 0.9 mm jaw of Dec 21 only if it was printed before Dec 22; rebuilt files have the 1.35 mm jaw (`docs/LESSONS_LEARNED.md`).

### Reprint, 2 plates (Dec 21, owner's pick): `a2l_redo2.3mf`
Same reprint as below on **2 plates, ~13.3 h** (calibrated model, not sliced): plate 1 = 2 trunnions, 3 pucks, 2 tie keys, 4 half ties (~6.7 h); plate 2 = all 8 quarters, 10 seam keys, 10 springs + the soft and firm test springs (~6.6 h, 6.0 mm bed margin, no room for a brim).
It is the viewer's default package; `a2l_redo.3mf` below is the 3-plate version (short first plate). Not printed.
Which copy (checked Dec 21): plate 2 is the same layout and parts in every version; copies from before 15:28 carry 48 zero-area
triangles on the springs (Studio: "non-manifold edge"), harmless but re-download. Plate 1 changed at 18:00 (trunnion jaw fix, `verify/studio_warnings.txt`):
print plate 1 only from a copy made after that. Current file: Studio CLI slice clean, 2 plates, 151 g + 158 g.

### Reprint after the failed plate (Dec 21): `a2l_redo.3mf`
The first plate of `a2l_kit_first` (11.4 h) failed on the bed. Kept: 2 pivot washers, the 6 tie wedges, and 2 good pivot knobs. This set (3 plates, **~13.5 h**, calibrated model, not sliced) reprints only what is lost, focal rail off:
1. **Short plate (~3.9 h, 87 g):** 2 trunnions, 3 pucks (1 spare), 2 tie keys. This is all the printed bezel and stand need to be usable.
2. **~6.8 h:** 4 stand half ties, 4 front quarters, 9 seam keys.  3. **~2.8 h:** 4 rear quarters, 10 lens springs, the soft and firm test springs.
Plates 2-3 are only for the new quarter bezel; skip them if you keep the v2 rings. **Not printed, not sliced.**

### The owner's own set, for a builder whose stand is already printed
**`a2l_kit_first.3mf`** (made on the owner's Mac, Dec 20): 2 plates, the kit for the printed v2 bezel and stand first, then the new quarters.
Kept as it is, separate from the complete edition.

### v3 kit (Dec 19): new bezel in quarters + printed stand pivot, 2 plates + your second lens cover
- **`exports/toolless_twist_lock/v3_kit.3mf`** (the twist lock). Replaces the printed v2 bezel halves, the v2
  trunnions, the M8 bolts and the v2 ties. 4 plates since Dec 20 (owner: plates under 7 h, a soft rule), calibrated model, not sliced here:
  1-3. The 8 quarters, the second stand skid, 2 trunnions, 4 half ties, 3 knobs, 3 pucks and the springs, spread over 3 plates (**~5.6, 5.6, 5.1 h**).
  4. **The second lens cover**, with 3 washers, 10 seam keys, 6 tie wedges, 2 lock pins and the tie key in its corners (**~6.1 h**; the cover
     alone is 4.4 h). Print this one instead of the second cover from `cover_only` / `print_a2l`.
  About **22.4 h** (the 3-plate layout was 22.2 h with plates of 7.7, 7.4 and 7.1 h), ~580 g.
- Spares (Dec 19, owner: an extra spare is fine): 1 puck, 1 washer, 1 knob, 2 seam keys, 2 lens springs, 2 tie wedges, plus one soft and
  one firm test spring.
- Buy only 4 x M3 x 12 socket-head screws (ring lock; holes are printed), and the 2020 rail if you want the focal rail. No M8.
- Reused as printed: tripod boss, rail bracket, collar, rail wedges, lens covers, posts, the skid you printed, lock pins.
- Design, BOM, checks: `docs/AUDIT_AND_BOM.md` section 8, `docs/STAND.md` "v3". **Not print-tested.**

### v2 files (the bezel you printed)
- **First, check your PETG really runs 12 mm³/s** (Studio: *Calibration → Max volumetric speed*, about 10 min). The 3MFs are set to 12 (the
  preset says 8) and the times below assume it; if it fails, see "Filament flow" in `docs/PRINT_SETTINGS_AND_LIMITS.md`.
- Packed for the **least total print time** (owner, Dec 17): fewest plates, hours evened out, parts square and centred; 6 h per plate is soft.
  Print in this order: **`bezel_only.3mf`** (2 plates: 5.8 + 5.6 h), then **`stand_only.3mf`** (2 plates: 6.8 + 6.5 h), then **`cover_only.3mf`**
  (2 plates, 4.4 h each: the same lens cover twice, one for each face). `print_a2l.3mf` is the same **6 plates** in one Bambu Studio project,
  in that order, with the ring drill jig and 6 lens springs on the cover plates (**~34.1 h**). Already printed the bezel and covers? Print only
  **`fit_kit.3mf`** (1 plate, ~0.8 h: drill jig + 6 lens springs, set s; `lens_spring_large.3mf` ~0.4 h if your lens is 297.4–299 mm).
  The two stand plates run over 6 h: start them in the morning (nothing after 20:00). At one plate a day that is 5 days.
- Times are Mode A, lean profile, 8 mm³/s (what the owner's Studio prints at): calibrated model = 0.935 x model + 0.47 h per plate,
  fitted Dec 22 to 7 Studio plates (±13 %; Dec 17 it was 1.418 x model at 12 + 0.18 h). The new layout itself has **not been sliced yet**: read Studio's time per plate.
  Each part is its own named object with its own walls/infill in the 3MF. Bed margin >= 5.3 mm on every plate, measured from the 3MF;
  `<mode>/print_a2l.layout.png` shows the layout. Per-part settings, the time model and what would make it faster: `docs/PRINT_SETTINGS_AND_LIMITS.md`.
- `print_a2l_brim.3mf` — 9 plates (~34.7 h) with room for a 5 mm brim round every part (recommended for the PETG half rings). `print_a2l_roomy.3mf` — 9 plates (~34.7 h), >= 9.5 mm margin.
  Single-part 3MFs too. `plate_1-3.3mf` are the old hand layouts, kept for reference only: plate 2 is ~8.7 h, so do not use them.
- Layouts come from `AUTOPACK` in `build.conf`; method and limits: `../../docs/PLATE_PACKING.md`; open work: `docs/TODO_OPUS_PRINT_TIME.md`
  (your Dec 17 answers and what was done), `docs/TODO_OPUS_PLATES.md` and `docs/TODO_LENS_COVERS_BOTH_SIDES.md` (rear cover: done Dec 18, a second `lens_cover`). **Not verified:** opening these 3MFs in the Studio GUI, slicing them, printing.
- The 3MFs carry "Generic PETG @BBL A2L" and "0.20mm Standard @BBL A2L" with **supports off**. Turn supports on per object only, never globally:
  no Mode A part needs them (support scan in every build). Mode B front half rings need support under the skirt-groove lip (`docs/AUDIT_AND_BOM.md` section 7).
- Slicer (PETG): 0.4 mm nozzle, 0.20 mm layers, walls/infill per part as set in the 3MF (lean profile: 2-3 walls, 6 % gyroid on the big parts, 15 % on boss/trunnion/bracket), nozzle 255 °C (preset),
  bed 70 °C (A2L max 80), textured PEI (or glue stick on smooth PEI), skirt 0, a brim of at most 5 mm on the half rings only
  (their arc ends can lift; see `docs/AUDIT_AND_BOM.md` section 7), elephant-foot compensation 0.15 mm, part fan 30–50 %.
  The A2L is open-frame: keep it out of drafts for the 300 mm parts.

## Hardware and assembly
Bezel: `docs/AUDIT_AND_BOM.md`. Infill per part, wind, heat and lens-load limits: `docs/PRINT_SETTINGS_AND_LIMITS.md`. Stand (2 x M8x45 bolt, 2 x M8 nut, washers optional; posts drop into skids, printed lock pins): `docs/STAND.md`.
Rail: 2020 extrusion, 400–410 mm (longer hits the table at +60° tilt).
Lens cover (`lens_cover.stl`): its job is to stop the lens burning things when you stop using it.
- Print it in **opaque** light PETG (white, cream, light grey), not "natural", clear or translucent PETG. Light that goes straight through
  clear plastic is still focused. Light scattered by a white disc is not: the lens can only make it about 15 % of the disc's own
  brightness (f/1.2 lens; a calculation, not measured). Keep it 1.2 mm solid: the SCAD asserts it, so don't thin it to save time.
- **Lock v2 (Dec 22, your "it would just fall off"): four latches per cover, was two.** The Dec 17 cover you printed held with two long,
  soft arms (40 x 2.5 mm, about 4 N to open) and a 1.0 mm catch: between its two latches the 1.2 mm disc can peel off the face, and a soft
  arm twists off a shallow catch. Now each cover has **4 latches, one in each gap between the brackets**, arms 34 x 3.0 mm (about **19 N**
  to open each, 4.6x), and a **1.6 mm** square catch that rests on the whole flat of the bezel's back edge. Reprint the cover; the bezel
  is unchanged (it fits the v3 quarters you printed, and the v2 rings).
- Fit it **from the front (sun side)**: one latch goes in each bracket gap, on the side nearer the lower-angle bracket (36° past it).
  Hook the two latches on one side over the back edge first, then press the other side until they click. To take it off, pull each
  finger ear outward about 2 mm and lift that side, one latch after the other. Never reach behind the lens while it faces the sun.
- Calculated (`verify/cover_latch_check.py`, generic PETG, not measured): the weakest point, the 1.2 mm disc edge under each latch, holds
  wind lift with 6.2x margin at 15 m/s and 2.2x at 25 m/s; snap strain 0.86 % (limit 2.5 %). **Not tested on a print.** The catch is a
  1.9 mm flat overhang in print (at the 2 mm support-scan limit, kept on purpose: a 45 deg ramp would let it slide off); if it droops on
  your printer, a little sanding of the lead-in is fine, never of the flat underside.
  Above about 20 m/s or for long unattended outdoor use, also turn the lens away from the sun or bring it in.
- It sees ordinary sunlight, not the focus, so a light colour stays cool. It clears the lens (checked in CAD). It is not waterproof.

**Both faces (Dec 18): print the same cover twice.** The second one goes on the back, turned over. Nothing on the bezel changes, so the rings
you already printed take it as they are. The back bore has the same size and depth as the front window, so the plug fits the same way, and its
latches hook over the **front** face's outer edge. Lock v2: each bracket gap holds one front-cover latch and one back-cover latch, tips
facing, 10 mm apart. With both on, the lens is closed on both faces and eight latches hold the bezel and both covers together as one piece.
- **Brackets stay on.** The back disc passes inside the bracket flanges (0.8 mm to spare) and the dovetail rails. Take the 2020 rail off to carry
  (it is 410 mm long); the cover itself also clears the rail and the target collar if you leave them on (checked in CAD).
- **Fitting the back one:** put the front cover on first (or keep the lens out of the sun), then press the second cover into the back bore with its
  latches beside the front cover's (tips facing) until all four click over the front edge. Off: pull its ears outward one at a time and lift.
- Both covers stay 1.2 mm solid and opaque: they keep finger oil off both lens faces and block the sun either way up.
- Set down with both covers on, it rests on the latch noses that stand about 2.5 mm proud of the other face (4 of them, so it sits level).
- A full shell over the rim was not done: it would be at least 335 mm across and does not fit the 320 mm bed in one piece, and the lens faces
  are what fingers touch. No carry handle either (more print time for little gain); hold it by the rim.
- Checked in CAD, both modes: back cover vs lens, front ring, brackets, front cover, rail + collar EMPTY; vs rear ring only the rib press fit
  (EMPTY with the ribs off). Positive controls: nose 0.5 mm too low and the cover turned 45° onto the brackets both go non-empty.
  Lock v2 (Dec 22), v3 quarters and v2 rings: both covers vs lens, rings, brackets, each other, rail + collar, ring pins / screw heads,
  seam keys and the spring ring EMPTY; the catch rests on the face (0 mm³ contact). Extra control: back cover turned 18° onto the front
  cover's latches goes non-empty.
  **Not checked:** on the printed rings, on the stand, click force on a real print.

**Ring screws and lens springs (Dec 19): fixes from the first print, no ring reprint.**
- **Ring lock:** 4 x M3 x 12 socket-head screws at 31 / 121 / 211 / 301° (just past the + end of each dovetail rail), 2 per half-ring, from the
  back face through the rear ring into the front ring. They clamp the same face-to-face stop as before, so the lens is never pinched. Optional
  in both modes.
- **Drilling the printed rings:** print `ring_drill_jig.stl` once. Rings assembled, brackets off. Push the jig's end stop against the + end of a
  dovetail rail so its lip drops into the bore. Drill 2.5 mm through the guide until the drill is 25 mm below the jig top. Take the jig off and
  open the rear ring to 3.4 mm, 7 mm deep from the back face (through the rear ring only). Repeat at the other 3 rails, then drive the screws (snug, don't crank: they cut
  their own thread in the front ring). For a reprint, set `ring_screws = true` and the holes come in the CAD.
- **Lens springs:** 6 printed wave strips stand on the ledge between the lens edge and the pocket wall and centre the lens. **Measure the lens
  across (OD) first**: 294.9–297.5 mm → print `lens_spring_s.stl` 6 times; 297.4–299.0 mm → `lens_spring_l.stl` 6 times; 299–301.4 mm →
  no springs. Put the lens in, then push the 6 strips into the gap, evenly spaced, before closing the rings. A different lens of similar size
  only needs the other set, not a new bezel.
- Checked in CAD (both modes, both sets): screws, jig and springs clear the pocket, lugs, clips, rails, brackets, both covers and the lens;
  positive controls fail as they should. **Not checked:** on a print; spring force and creep in the sun; screw hold in PETG; hand drilling.
  Details: `docs/TODO_RING_LOCK_AND_LENS_FIT.md`.

## Rebuild and check
```bash
../../tools/pipeline.sh .                 # spec -> build -> verify -> package
../../tools/pipeline.sh . verify          # only the checks (interference, positive controls, stand sweep)
```
Status: **CAD-verified, not yet sliced or printed.**
