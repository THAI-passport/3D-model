# Tabletop tilt stand

Status: **designed and checked in CAD; not printed.** Brief: `TODO_TABLETOP_STAND.md`. Design: section 6 and the
TABLETOP TILT STAND section of `../src/fresnel_300mm_mount_v2.scad`.

## Design (Dec 16 rev: post + skid, was a one-piece 302 x 300 triangle; lightened later on Dec 16 to cut print time)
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
