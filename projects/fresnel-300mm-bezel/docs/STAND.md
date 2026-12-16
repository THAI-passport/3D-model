# Tabletop tilt stand

Status: **designed and checked in CAD; not printed.** Brief: `TODO_TABLETOP_STAND.md`. Design: section 6 and the
TABLETOP TILT STAND section of `../src/fresnel_300mm_mount_v2.scad`.

## Design
- **Uprights (print 2):** 302 x 300 x 17 mm plates printed flat (outer face on the bed). Foot 300 mm long, pivot at
  280 mm, a lightening window, a 3 mm friction boss around the 8.5 mm pivot hole on the inner face, and two vertical
  45 deg dovetail channels open at the bottom.
- **Ties (print 4 halves + 2 bowtie keys):** each tie is two 198 mm halves joined in the middle by a printed bowtie key.
  The dovetail tenon at each end drops into an upright's channel from above, so the stand assembles without tools.
- **Knobs (print 2):** 46 mm 6-lobe knob with a hex pocket for the M8 bolt head.
- **Trunnion change:** each `tilt_trunnion` now has a captive M8 nut slot that opens on its front face (the nut drops in
  corner first and centres on the bore) and the blind pivot hole is 20 mm deep (was 18) for the bolt tip.
- Lock: tighten the knob; the bolt clamps the upright boss against the trunnion face. Hand-tight is enough.

## Hardware
| Item | Qty |
|---|---|
| M8 x 45 hex bolt (ISO 4017) | 2 |
| M8 hex nut | 2 (captive in the trunnions) |
| M8 washer (optional, between knob and upright) | 2 |

Stack per side: knob floor 10.4 + washer 1.6 + upright 14 + boss 3 → about 16 mm of thread inside the trunnion; the nut
sits 7–13.8 mm in, the hole is 20 mm deep.

## Assembly
1. Drop an M8 nut into each trunnion's slot. 2. Join each tie's halves with a bowtie key. 3. Slide the ties into one
upright's channels, then the other. 4. Lift the bezel between the uprights, push the bolts (head in the knob) through
the uprights into the nuts. 5. Set the angle, tighten the knobs by hand (about 1 N·m; no more than 1.5 N·m).

## Verification (`verify/stand_check.py --control`, OpenSCAD 2021.01 meshes + manifold3d)
| Check | Result |
|---|---|
| Moving parts (rings, brackets, collar, rail, lens) ∩ stand, tilt -30, 0, 15, 30, 45, 60 | 0 mm³ at every angle |
| Moving parts ∩ table | 0 mm³ at every angle; rail tip 26.2 mm above the table at +60 |
| Positive controls | tilt 75 → 37056 mm³ into the table; ring shifted 4 mm → 1446 mm³ into the stand (both caught) |
| Masses (PETG, infill factor 0.6) | tilting part 955 g (printed 465, lens 235, rail 205, target 50); stand 1100 g |
| Tipping | worst combined CoM 37.7 mm off centre at 35°, foot half-length 150 → **margin 4.0x** (need 1.5) |
| Friction lock (μ 0.3, K 0.2) vs 0.76 N·m gravity torque | 1.6x at 0.5 N·m, **3.3x at 1.0**, 4.9x at 1.5 N·m knob torque |
| Bed fit | upright 10.0 mm margin; plate_3 (ties, keys, knobs) 59 mm |
| Hand calcs | nut-wall shear ≈1.5 MPa at 600 N; upright bending ≈2.4 MPa under a 20 N side push |

## Not verified
- No slice and no print. Friction coefficient of PETG on PETG is an assumption (0.3); if the lock slips, add a washer
  or rubber pad between boss and trunnion.
- The bolt clamp pulls the rear halves apart at the 90°/270° seams; the twist lugs carry that. Don't over-tighten.
- Rail longer than about 410 mm will hit the table at +60°.
