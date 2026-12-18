# TODO: lens covers for BOTH faces (front + rear) — carry the bezel as one sealed piece

Status: **DONE Dec 18** (CAD only, not printed). Owner's answers: (1) brackets on or off, whatever is best; (2) both lens faces, a clamshell
is fine if it works better and fits the A2L; (3) handle: whatever is best; (4) yes block sunlight, but above all keep hand oil off the lens.
Result: the rear cover is **a second `lens_cover` turned over** (no new part, no ring change): latches at 135 / 315° hook the front face;
brackets stay on; no handle; a full shell over the rim does not fit the bed in one piece. `COVER_ITEMS="lens_cover:2"`, tests `rcover_*` in
`verify/interference.scad` (run by `run_all.sh`), asserts and the "REAR COVER" echo in the SCAD. Details: `AUDIT_AND_BOM.md`, README.
The brief below is kept as written.

## What the owner asked for
> "there is a lens cover for the top but actually i want cover for top and bottom that will integrate with the
> already printed bezel plate 1 and 2 really well and cover the whole thing from human finger oil and i can carry
> it around with bezel and cover as one separate piece"

So:
1. Keep the existing front (sun-side) cover `lens_cover`, and add a **rear (focus-side) cover** for the back face.
2. **The bezel rings are already printed** (plates 1 and 2, Dec 2026). The new cover must fit the rings *as printed*:
   **do not change any ring geometry** (`front_profile`, `rear_profile`, rails, lugs, skirt). Change only cover parts.
3. Both faces of the lens are covered from fingers (oil, dust); the bezel plus both covers carries as one unit, separate from the stand.

## Existing geometry the rear cover has to fit (default parameters, Mode A; Mode B has the same faces)
All in ring coordinates: z = 0 front (sun) face, z up toward the focus. Values are derived from `src/fresnel_300mm_mount_v2.scad`.

| Feature | Value |
|---|---|
| Lens | D 300, edge 2.8 mm, sits z 7.175 .. 9.975 |
| Clear aperture (front opening and rear bore) | R_clear = **145.5** (D 291) |
| Rear bore | R 145.5 from z 11.15 to the back face at **z 17.15** (6.0 mm deep), then a 45 deg relief down to R 147 at z 10.15 (rear ring contact on the lens' land) |
| Rear back face (the rear ring) | flat annulus R 145.5 .. 162.3 at z 17.15 |
| Front ring skirt back face | annulus R 162.6 .. 165.4 at z 17.15 (lead-in chamfer 1 mm on the inside). **The front cover's latch noses hook here, at 45 / 225 deg.** |
| Bezel OD | R_outer = **165.4** (D 330.8) |
| Dovetail rails on the back face | at 0 / 90 / 180 / 270, 72 mm arcs centred on R 156.85, top 9 mm wide (inner edge ~R 152.35), 3 mm tall |
| Brackets (fitted on the rails) | flange from R 151.3 outward, underside at z 17.45 (**only 0.3 mm above the back face**), top at z 27.15; each bracket + ear spans about **±24.6 deg** of arc around 0 / 90 / 180 / 270 |
| Safety-pin seats / M3 bolts | at -17.4 / 72.6 / 162.6 / 252.6 deg on R 156.85 |
| Focal rail socket (bracket at 90 deg) | 2020 socket outside the OD (centre R 180.6), rail runs axially toward the focus |
| Existing front cover | disc R 150.5 x 1.2 mm on the front face, plug ring into the front opening, 2 snap latches at **45 / 225 deg** (arc ±8.6 deg, pads ±10.4 deg), arms outside the OD from z -1.2 to ~19.5 |
| Mode A detent arms (inside the skirt, not reachable from outside) | 42.4 / 132.4 / 222.4 / 312.4 deg |

## Where a rear cover can go (findings)
- **Disc:** R <= ~150.5 on the back face. That clears the rails (inner edge R 152.35) and slides under the bracket flanges
  only if it stays inside R 151.3: **0.8 mm radial margin**. The disc can't be thicker than 0.3 mm under a flange, so outside R 151.3 nothing may sit
  on the back face at the bracket angles. A disc of R 150.5 x 1.2 mm (same as the front) fits; check it with an interference run against `bracket_print`
  parts in the assembly, not by eye.
- **Plug ring:** the same plug as the front cover fits the rear bore (R 145.5, 6 mm deep before the relief). Keep the plug depth <= 4 mm so it
  never reaches the relief / lens (the lens back face is at z 9.975, the bore floor at 11.15).
- **Latches:** the free angles are **135 / 315 deg**. The brackets at 90 and 180 reach 114.6 and 155.4 deg, so a 50 mm latch (±8.6 deg) at 135 clears both by ~12 deg.
  45 / 225 deg is taken by the front cover's latches. A rear-cover latch is the front latch mirrored: arm outside the OD, nose hooking over the
  **front face** outer band (R 150.5 .. 165.4, z = 0), which is free at 135 / 315 (the front cover's pads only reach ±10.4 deg around 45 / 225).
  With both covers on, the four latches interleave at 45 / 135 / 225 / 315 deg.
- Each cover should still hold on its own (the front cover alone is the sun block when the stand is in use, the rear one alone keeps the back clean).
- The front-cover latch arms already reach z ~19.5, past the back face; the rear-cover arms mirror that. Check that neither arm hits the other
  cover's disc or pads at its angle.

## Open questions for the owner (ask before designing)
1. **Brackets on or off when carrying?** With all four brackets on, the rear cover has to be a disc under the flanges (above). With the brackets off,
   the rear cover can be a full disc out to the OD and use the rails as a twist-lock (a stronger hold, no 0.8 mm margin). The focal rail (2020) has to come off either way, or a cover can't close behind it.
2. **Does "cover the whole thing" mean the bezel's outer edge too** (a closed case / clamshell over the OD), or just both lens faces? A clamshell
   (two shells closing on each other around the OD) protects the rim too, but it can't be printed in one piece on the 330 x 320 bed: the bezel is D 330.8.
3. **Carry handle?** A strap slot or handle on one cover would make "carry it around" easier. It's easy to add to a latch pad.
4. Rear cover colour/opacity: the front is a sun block (>= 1.2 mm, opaque). The rear only needs to keep oil and dust out, but if the bezel can be set down
   rear-side-up in the sun, it focuses light just the same, so keep the same 1.2 mm opaque rule unless told otherwise.

## Print cost (estimate, not sliced)
- One more ~D 301 disc part: **~4.4 h, ~one plate** (same as `lens_cover` now: 1 plate / 4.4 h in the calibrated model). Two D 301 discs don't fit on one plate,
  so the cover section goes from 1 plate to 2. Total for all parts: ~29.1 h -> ~33.5 h.
- Flow-limited at 12 mm3/s, so time ≈ plastic volume. If the hours matter, the rear cover could be thinner (oil/dust only), but see question 4.

## Steps when this is picked up
1. Get the owner's answers to the open questions above.
2. Add `rear_cover` (or `lens_cover_rear`) parameters next to the `LENS COVER` block: reuse `cover_*` values, new `rear_cover_latch_angle = 135`.
   Asserts: disc R < R_f_in (151.3) - 0.5, plug depth < 6 - 1, latches clear of the brackets and of the front latches, snap strain <= 2.5 %.
3. Add it to the selector, `build.conf` `PARTS`, `COVER_ITEMS` (cover section of `print_a2l`, `cover_only`), `PRINT_PROFILE_*` (2:5:100, solid like `lens_cover`).
4. Interference: rear cover vs rear ring, vs brackets (all four), vs the front cover with both fitted. Expect EMPTY. Then a positive control: set the
   disc radius 1 mm too big and check that the result goes non-empty.
5. `tools/pipeline.sh projects/fresnel-300mm-bezel`, then update the README, AUDIT_AND_BOM and PRINT_SETTINGS_AND_LIMITS, and push to `main`.

Not verified: everything above is derived from CAD parameters. Nothing has been checked against the printed rings, and nothing is modelled.
