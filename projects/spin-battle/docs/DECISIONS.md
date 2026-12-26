# Decisions, findings, BOM, caveats (Dec 26)

## BOM (all printed, no hardware)
body 1, lid 1, spindle 1, ripcord 1, core 4, ring_shield / ring_star / ring_flower / ring_saw 1 each: 12 parts.

## Decisions
- **Tops launch from the table.** Nothing has to hold the top in the launcher, so the drive can be loose and no catch is needed.
- **The launcher stands on three legs and never touches the top (added the same day).** The first version rested on it. The gear face rubs
  at 6 mm radius, a top's inertia is only about 6e-7 kg m2, and so 1 N on the launcher stops the top in under 0.1 s, before anyone can lift it.
  With legs only the hanging spindle rubs (about 200 rpm lost in 0.5 s). Cost: 10 min and 1 g.
- **The pinion is cut by its own rack rolling round it** in the SCAD, so the pair cannot interfere by construction. Module 1.5, 10 teeth, 25 deg.
- **Core and tip are one part, printed tip up.** A separate axle would stand 20 mm tall on a 7 mm foot: slower and easy to knock over.
- **Cross drive, not hex.** With 0.35 mm of clearance a 5.8 mm hex had 19 deg of play and carried on 0.1 mm of each corner; it would round off.
  The cross takes up after 6 deg on full faces.
- **Rings are solid outlines without windows**: at 10 % infill the walls round a window cost about what the window saves.

## Where the time went (Bambu Studio CLI with the owner's saved PETG settings)
| Change | Whole set |
|---|---|
| first version (46 mm rings, 5 mm gears) | 2 h 03 |
| 40 mm rings, 4 mm gears, shorter grip and head | 1 h 35 |
| 3 bottom layers instead of 4 | 1 h 33 |
| 38 mm rings | 1 h 31 |
| legs on the launcher | 1 h 41 |
| tested and not used: no brim | 0 min saved |
| tested and not used: 0.28 mm layers | 7 to 10 min saved |

## Verified (verify/check.py, on the exported STLs, each with a positive control)
Gear mesh over the whole stroke at both ends of the side play, no skipping; spindle free at every angle; press fits touch only at the crush
ribs; top seats, drives and lifts off; tops balanced; drive shear 6.2 MPa (limit 12) and tooth bending 22 MPa (limit 30) at a 40 N pull.
A 1 m/s pull gives 1273 rpm; the tops stand above 355 to 379 rpm (calculated for solid, uniform parts).

## Does it spin? (verify/spin.py: rigid top, ball tip, friction 0.3, laminar air drag x2, launcher lifted after 0.5 s, 5 deg lean)
| Pull | Speed after release | Shield | Flower | Star | Saw |
|---|---|---|---|---|---|
| 0.7 m/s | 650 to 690 rpm | 24 s | 17 s | 13 s | 13 s |
| 1.0 m/s | 1030 to 1080 rpm | 36 s | 27 s | 21 s | 21 s |
| 1.5 m/s | 1660 to 1710 rpm | 47 s | 36 s | 27 s | 28 s |

Friction 0.15 to 0.45 moves the star from 22 to 19 s. Controls: 190 rpm falls in 0.1 s; without friction and air the energy stays constant; half
the time step gives the same time. Drag uses each ring's widest radius, so star and saw read low.

## Not verified
Nothing is printed. Unknown: the real press-fit force (lid, rings), friction in the launcher, spin time, wear of the tip and drive, how rings
hold in a hard hit, and safety for any age beyond the small-parts warning.
