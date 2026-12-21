# Tabletop tilt stand

Status: **designed and checked in CAD; not printed.** Brief: `TODO_TABLETOP_STAND.md`. Design: section 6 and the
TABLETOP TILT STAND section of `../src/fresnel_300mm_mount_v2.scad`.


## v4 ties (Dec 21): a draw key, no wedges
Owner, after printing plate 1 of `a2l_redo2`: the tie joint is too loose and wobbles, the middle key is loose, and the wedges come out
when the stand is pulled the wrong way; he wants a lock that cannot move. Why v3 moved: the tongue is 0.7 mm smaller all round than the
channel (so it drops into the printed skid), the bowtie key has 0.2 mm play, and the wedges were held by friction alone.
- **`stand_half_tie_v4` (print 2 per tie):** the v3 tongue (fits the skid you printed), a 2 mm plate over the top that runs 10 mm onto the
  skid top past each channel (so a tie cannot slide down out of its channel when the stand is lifted), and a slot for the key whose
  bearing shoulder leans in 8 deg going up. Prints upside down, plate on the bed, no supports, ~1.3 h each.
- **`tie_key_v4` (1 per tie):** a dumbbell key, 24 mm tall, with a 1 mm lead-in at the bottom of each head and a 3.2 mm hole across its top to lever it out, whose heads lean the same 8 deg. Pushed down, it pulls the two halves toward
  each other, which draws both tongues into the narrow neck of their dovetail channels: both 45 deg flanks bear and the tie, the two
  skids and the key lock solid. 8 deg is under the friction angle of PETG on PETG (about 17 deg), so the load cannot push the key back
  up; gravity and further pushing only tighten it. It stands 7 mm (CAD channel) to 16 mm (a channel 0.9 mm undersize) proud of the tie, so the hole is always clear.
- Removed: `tie_wedge` and the bowtie `stand_tie_key` (still buildable for the parts already printed). `tie_gen = 3` in the SCAD rebuilds
  the v3 assembly.
- Checked in CAD: drawn-in tongues vs the skid channels touch with 0 mm3 overlap (drawn 0.05 mm further: 16.6 mm3; control 0.3 mm: 90 mm3);
  keys vs halves touch with 0 mm3 (0.1 mm deeper: 5.1 mm3; control 1 mm: 52.5 mm3). Stand check (tilt -30..60, stand parts vs each
  other, tipping 3.5x, controls): PASS with the v4 ties.
- A lead-in on the tongue was tried and dropped: the hulled flank was no longer the exact CAD flank and the contact check read 8 mm3 per end. Not verified: the pull force, how far the key goes
  in on the real skid, and creep of PETG under the preload; nothing printed.

## v3 (Dec 19): printed pivot and tie wedges, nothing bought
Owner, Dec 19: no M8 bolt, "no concrete way to connect the stand and the knob", and the tie tongue is too big for the printed skid.
The posts, the one skid already printed and the lock pins are **unchanged**; the new parts are printed (`tools/build.sh`, v3 kit 3MF).

- **Trunnion v3 (`tilt_trunnion_v3`, print 2):** the same bracket without the M8 bore and nut slot. Its outer face sits 0.5 mm further in and has a
  **diamond socket** (15.5 mm square turned 45°, 12 mm deep, 0.25 mm per side): the 45° roof prints without support, so the bracket has no
  horizontal hole at all. The pivot axis moves to the middle of the trunnion face (13.6 mm from the front face, was 8.6) so the socket has 2.3 mm
  walls; the posts, skids and the stand's world geometry do not change.
- **Puck + stud (`pivot_puck`, print 2):** a diamond block that plugs into the socket, with an 8 mm stud printed **standing** on it (round,
  90° trapezoid thread, pitch 2.0, 6.6 mm core, flat on one side). It goes out through the post's printed 8.5 mm bore.
- **Keyed washer (`pivot_washer`, print 2):** 34 x 3 mm, D-hole on the stud's flat, so it turns with the bezel and rubs on the post's outer face.
- **Knob (`flower_knob` since Dec 21, print 2):** five round petals, 53 x 19 mm, valleys 14.5 mm deep for a full-hand grip; the same 8 x 2 thread
  (0.3 mm radial clearance), blind with a 45 deg cone roof, lead-in at the bearing face, printed bearing face down. Owner, Dec 21: the v3 knob
  (`pivot_knob`, 46 mm six-lobe, nearly round) had no grip.
- Clamp: knob → washer → post → boss → puck → stud. The trunnion carries only the tilt torque through the diamond, no clamp force (v2 pulled the
  rear halves apart through the bolt). Because the washer is keyed, the knob never turns on its thread when you tilt: it cannot unscrew itself.
- **Ties v3 (`stand_half_tie_v3`, print 4):** tongue 0.7 mm smaller all round and 0.3 mm more at its back: drops into the skid you printed.
  **Tie wedge (`tie_wedge`, print 4):** a 0.6 → 2.0 mm taper pushed down the channel behind each tongue until tight (about 6–9 mm in); the two
  wedges of a tie hold it in compression between the skids. Pull it out by its head (pliers).

### Assembly (v3)
1. Plug a puck into each trunnion socket, stud out. 2. Set the skids on the table. 3. Hold the bezel upright above them (two people make it easy),
slide a post onto each stud (boss in), then the washer (flat to the flat) and the knob, 2–3 turns. 4. Lower bezel and posts until the posts sit
in their skid slots; push the lock pins in. 5. Join each tie's halves with a key, slide the ties down into the skid channels, push a wedge down
behind each tie end. 6. Set the angle and tighten both knobs **firm finger tight, about 0.7 N·m** (about 26 N at the petal tips).
Carrying: knobs and washers off, lock pins out, lift the bezel with the posts on its studs, slide the posts off.

### Checked (Dec 19, CAD + hand calc, `verify/stand_check.py --control`, `verify/run_interference.sh`)
| Check | Result |
|---|---|
| Moving parts (v3 rings, brackets, pucks, washers, knobs, collar, rail, lens) ∩ stand, tilt −30, 0, 15, 30, 45, 60 | 0 mm³ at every angle |
| Moving parts ∩ table | 0 mm³ at every angle |
| Stand parts vs each other (posts, skids, pins, v3 ties, wedges) | all empty |
| Puck vs socket / knob vs stud / washer vs stud flat / pivot vs rings, brackets, covers | all 0 mm³; controls (puck +0.3, thread −0.2, washer key −0.3) 213 / 39 / 3.2 mm³ |
| v3 tongue vs the printed skid channel / wedges home in the back gap | 0 mm³; controls (tongue +0.3: 126 mm³, wedge 3 mm too deep: 20 mm³) |
| Positive controls of the stand check | slot/pin clearances −0.3 → 3654 / 363 / 225 mm³; tilt 75 → 35056 mm³ into the table; ring +4 mm → 4961 mm³ |
| Masses (PETG, infill factor 0.6) | tilting part 947 g; stand 743 g |
| Tipping | worst combined CoM 43.6 mm off centre at 40°: **margin 3.4x** (gate 2.0) |
| Friction lock (μ 0.3, K 0.25 for a printed thread, ONE knob counted) | 1.5x at 0.4 N·m, **2.6x at 0.7 N·m** (gate 2.0), 3.8x at 1.0 N·m vs 0.72 N·m gravity |
| Stud, printed standing (20 MPa across layers assumed) | 5.8 MPa / **3.4x** at 0.4 N·m, 10.2 MPa / **2.0x** at 0.7 N·m, 14.6 MPa / 1.4x at 1.0 N·m: do not crank it |

**Not verified:** nothing printed. The printed thread's real fit (0.3 mm clearance is a guess for PETG at 0.2 mm layers), its strength across layers
and its friction coefficient are assumptions; that is why the kit has a spare puck, washer and knob. How far the wedges go in depends on the real
printed tongue. If the knob binds, run it on and off the stud once; if the thread strips, print the spare and tighten less.

## v2 design (Dec 16 rev: post + skid, was a one-piece 302 x 300 triangle; lightened later on Dec 16 to cut print time)
The one-piece triangular uprights took a whole plate each: two of them need at least 326 x 326 mm side by side (checked with a
polygon search), so the stand cost 2 plates. Each upright is now three parts that fit together without tools:
- **Post (`stand_upright.stl`, print 2):** 296 x 120 x 17 mm, printed flat on its outer face. Foot band 120 mm long, pivot at the top with the
  8.5 mm hole and the 3 mm friction boss, one 7 mm diamond hole for the lock pin.
- **Skid (`stand_skid.stl`, print 2):** 36 x 300 mm bar printed upright, 30 mm tall over the middle 144 mm (round the post) and
  15 mm tall and 24 mm wide at both ends (Dec 16/17 time cuts; `skid_end_h`, `skid_end_w`, `skid_band_half`). A slot (14.4 x 120.4 mm, 24 mm deep,
  10.8 mm walls, chamfered lead-in)
  takes the post; a 7.4 mm diamond hole runs across it for the lock pin; two vertical 45° dovetail channels on the inner
  face take the ties. The second skid is the same part turned 180°.
- **Lock pin (`stand_pin.stl`, print 2):** 36 x 7 x 7 mm square bar, printed flat, pushed in turned 45°: the holes are diamonds, so they print without a flat roof.
- **Ties (print 4 halves + 2 keys)** and **knobs (print 2)**: as before; the ties are 22 mm shorter because they end at the
  skid, and 15 mm tall (was 30; Dec 16) so they stand in the low end of the skid. Tie spacing ±100 mm (was ±122),
  upright wall 12 mm (was 16, then 18): a bigger lightening window in the post.
- Parameters: `post_half`, `skid_w`, `skid_h`, `skid_end_h`, `skid_end_w`, `skid_band_half`, `tie_h`, `upright_wall`, `skid_floor`, `post_slot_clear` (0.20), `lockpin_s`, `lockpin_clear` (0.20).
- **Trunnion:** captive M8 nut slot on the front face, 20 mm blind pivot hole (unchanged from the first stand version).
- Lock: tighten the knob; the bolt clamps the post boss against the trunnion face. Hand-tight is enough.

## Hardware
| Item | Qty |
|---|---|
| M8 x 45 hex bolt (ISO 4017) | 2 |
| M8 hex nut | 2 (captive in the trunnions) |
| M8 washer (optional, between knob and upright) | 2 |

Stack per side: knob floor 10.4 + washer 1.6 + upright 14 + boss 3 → about 16 mm of thread inside the trunnion; the nut
sits 7–13.8 mm in, the hole is 20 mm deep.

## Assembly
1. Drop an M8 nut into each trunnion's slot. 2. Join each tie's halves with a key. 3. Slide the tie ends down into the
skids' dovetail channels: this is the base. 4. Drop each post into its skid slot (boss facing in) and push a lock pin through
skid and post, turned 45°. 5. Lift the bezel between the posts and push the bolts (head in the knob) through the posts into the
nuts. 6. Set the angle, tighten the knobs by hand (about 1 N·m; no more than 1.5 N·m).

## Verification (`verify/stand_check.py --control`, OpenSCAD 2021.01 meshes + manifold3d, Dec 16)
| Check | Result |
|---|---|
| Moving parts (rings, brackets, collar, rail, lens) ∩ stand, tilt -30, 0, 15, 30, 45, 60 | 0 mm³ at every angle |
| Moving parts ∩ table | 0 mm³ at every angle; rail tip 26.2 mm above the table at +60 |
| Stand parts ∩ each other (posts, skids, pins, ties, knobs) | empty for every pair; stand volume = sum of its parts |
| Positive controls | slot/pin clearance -0.3 → post∩skid 3654, pin∩skid 363, pin∩post 225 mm³; tilt 75 → 37056 mm³ into the table; ring shifted 4 mm → 1446 mm³ into the stand (all caught) |
| Masses (PETG, infill factor 0.6) | tilting part 955 g; stand 869 g (after the Dec 16 weight cut) |
| Tipping | worst combined CoM 42.5 mm off centre at 35°, skid half-length 150 → **margin 3.5x** (gate 2.0; was 4.2x before the lighter stand) |
| Friction lock (μ 0.3, K 0.2) vs gravity torque | 1.6x at 0.5 N·m, **3.3x at 1.0** (gate 2.0), 4.9x at 1.5 N·m |
| Bed fit | post 17 mm margin, skid 10 mm (single parts); all stand parts pack with the bezel, see `docs/PLATE_PACKING.md` |
| Hand calcs | post in skid slot, 20 N side push at the pivot: 4.8 MPa in a 10.8 mm slot wall across layer lines, counting only the 3 printed perimeters (`verify/layer_strength.py`, Dec 17), vs about 20 MPa PETG across layers → **4.2x** (gate 2.0; 2 walls 3.0x, 1 wall 1.6x = positive control); nut-wall shear ≈1.5 MPa at 600 N (solid section; the lean profile prints the trunnion with 2 walls, not re-calculated) |
| Skid ends (Dec 17) | 24 mm wide outside the 144 mm post band (was 36), trimmed on the outer side; the tie channels and the inner face are unchanged |

## Not verified
- No slice and no print. The post-in-slot fit (0.20 mm per side) and the diamond lock pin (0.20 mm) are untested; if the
  post rocks, a strip of tape in the slot takes up the play.
- Friction coefficient of PETG on PETG is an assumption (0.3); if the lock slips, add a washer
  or rubber pad between boss and trunnion.
- The bolt clamp pulls the rear halves apart at the 90°/270° seams; the twist lugs carry that. Don't over-tighten.
- Rail longer than about 410 mm will hit the table at +60°.
