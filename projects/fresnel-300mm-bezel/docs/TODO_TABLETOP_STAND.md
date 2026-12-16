# TODO — printable tabletop stand with tilt

Status: **done in CAD (not printed)**, see `STAND.md`. Open questions answered with defaults recorded in `../spec.md`.
Original brief kept below. Written as a brief so another agent/session can design it
without re-deriving the interface. Read `AGENTS.md` and the top of `src/fresnel_300mm_mount_v2.scad` first.

## Goal
A tabletop stand that holds the 300 mm Fresnel bezel upright, lets it tilt about the two trunnions, and **locks at any angle**
(the 2020 focal rail + target stick out ~400 mm in front of the lens, so the load is strongly front-heavy). Printable on the
Bambu Lab A2L (330 x 320 x 325 mm), zero supports, ideally no screws (metal only where listed below).

## Interface facts taken from the v2 SCAD (re-check the numbers in the file; they may have changed)
| Item | Value |
|---|---|
| Trunnion bracket angles | 0 deg and 180 deg (opposite sides of the ring) |
| Pivot hole | blind, **8.3 mm dia, 18 mm deep**, drilled radially **inward** from the trunnion outer face (`trunnion_hole_d`, `trunnion_hole_depth`) |
| Trunnion outer face | at **R_outer + 25 = 190.4 mm** from the lens axis -> faces are 380.8 mm apart |
| Pivot axis height in the part | z = `asm_total_thick / 2` = 8.575 mm (ring mid-thickness, i.e. in the lens plane) |
| Ring OD | R_outer = 165.4 mm (OD 330.8) |
| Tripod boss | angle 270 (bottom), outer face at R_outer + 18 = 183.4 mm; 1/4"-20 insert + 2 x M5 |
| Focal-rail bracket | angle 90 (top); 2020 rail runs forward from it, >= 400 mm; wedge-clamped |

## Hard constraints / things that will bite
1. **Span > bed.** Uprights must straddle 380.8 mm + clearance, so the base is ~400+ mm wide. That exceeds the 330 x 320 bed:
   split the base (interlocking dovetail halves, or two feet joined by a 2020 cross-bar the user already owns), do not try to print it whole.
2. **Pivot height.** Lowest point swinging below the axis is the ring OD (165.4) or, if the tripod boss is fitted, 183.4 mm. Pivot height
   must exceed that by the clearance needed for the chosen tilt range (suggest +-30 deg minimum). Option: stand use = leave the boss off.
3. **Print orientation.** Uprights ~200+ mm tall: print on edge/flat with the load path along layers, not across them. Pivot bores and any
   snap/flexure features must be 2D XY profiles (see AGENTS.md rule 4).
4. **Locking.** Friction brake or detent on the pivot (e.g. printed knob with a tapered/wedge clamp, or a ratchet ring). Must hold a
   front-heavy load with no metal; metal allowed: 8 mm rod/bolt pivot pin, M8 nut, or 1/4"-20 only if justified.
5. **Pinch rule.** Nothing in the stand may load the lens pocket; all load goes bracket -> trunnion -> pin -> upright.
6. **Stability.** Compute centre of mass (ring + PMMA lens ~ mass supplied by user + rail + target) and show the tipping margin at maximum
   tilt; add counterweight pocket or wide feet if margin < 1.5x.
7. **Plate fit.** Every printed part flat on z=0, zero supports, and it must fit the bed with margin (>= 10 mm, see "Plate margins" in
   `AUDIT_AND_BOM.md`). Add new plates to the 3MF packer; do not squeeze into plate 1/2.

## Open questions to ask the user before designing
- Pivot pin: M8 bolt, 8 mm steel rod, or printed pin? (hole is 8.3 mm)
- Tilt range required, and which direction is "up" (lens facing the sun, so probably 0..60 deg elevation)?
- Is the tripod boss fitted while on the stand?
- Outdoor use (sun heat -> PETG/ASA not PLA)? Wind loads?

## Deliverables
- [ ] New `render_part` entries (`stand_upright`, `stand_base_*`, `stand_knob`, `stand_pin` ...) + `assembly` showing the stand with the ring tilted
- [ ] `build.conf` PARTS updated; `tools/build.sh` passes (watertight, within bed) in **both** fastener modes
- [ ] Interference checks (verify/): stand vs ring/brackets at 0, 30, 60 deg tilt, positive control included
- [ ] Plate layout(s) via `verify/pack_plates.py` and a combined 3MF via `tools/make_bambu_project.py`
- [ ] BOM + assembly + "not verified" section updated in `AUDIT_AND_BOM.md`
- [ ] Strength sanity check (beam hand-calc of upright and pin bore bearing stress); say plainly that nothing is FEA'd or print-tested
