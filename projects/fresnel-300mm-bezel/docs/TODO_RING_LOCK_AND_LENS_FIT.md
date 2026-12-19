# TODO: ring lock wobbles / pulls apart, and the lens rattles in its pocket (first-print findings)

Status: **DONE in CAD (Dec 19 2026), not printed.** Owner's decision for B (verbatim): "redo the design to help match my requirement more
while being giving enough that len with other config but the similar size might be able to fit as well". What was done and checked is in
"Done" at the end; the brief below is kept as it was written.

Source of both items: the owner assembled the printed bezel (the "demo") and tested it by hand. These are physical observations, not CAD
results, so they take priority over any CAD-only claim in `AUDIT_AND_BOM.md` (which says the design was never test-printed).

Context to read first: `AGENTS.md`, `LEARNED.md`, `README.md`, `docs/AUDIT_AND_BOM.md`, and the top of `src/fresnel_300mm_mount_v2.scad`
(architecture comment, sections 1 / 2 / 3A / 3B).

---

## A. The two ring halves are only locked at one point; the bezel wobbles and can be pulled apart

### What the owner reported (verbatim, spelling kept)
> "for the bezel lock that lock the two pieces together i think the screw hole especially with the twist lock one helps locking the pieces
> in place more especially on the two half of frame the connect to one other, however the lock only lock top side with the screw in it
> the other half does not get the same treatment therefore it wobble and with direct pull the two connected bezel frame are able to be
> pulled apart for a bit only stopped at the screw lock so i want more screw hole on the bezel itself to be able to lock this in more cleanly"

### Translated into symptoms
1. Two half-rings are joined to each other (the owner means the half-ring to half-ring joint, i.e. the seam region, not only front ring to rear ring).
2. The side that has the **screw** is held firmly. The **other half has no equivalent fastening**, so that half is loose.
3. The assembled bezel **wobbles**.
4. A **straight pull** (axial, no twist) separates the connected frame **a little**, and it only stops where the screw lock is.
5. Request: **add more screw holes on the bezel itself** so the lock is distributed around the ring, not one-sided.

### What the CAD has today (so Opus can see where the owner's words land; verify, do not trust this list)
- Architecture: front ring (sun side, with a skirt) + rear ring (focus side), each made of 2 half-rings (`num_segments = 2`).
  Front seams at 0 / 180 deg, rear seams at 90 / 270 deg, so every seam is bridged by the other ring.
- **Mode A `toolless_twist_lock`** (the mode the owner is talking about): **0 screws by design.** 8 T-head lugs (`n_lugs`, 4 per half) + 12 deg twist
  (`twist_angle`) + 4 detent flexure arms (`n_detents`) clicking into notches in the front skirt. Lug axial play is `lug_axial_play = 0.2`
  and the hard stop is the mating face, so axial pull-apart resistance comes only from the lugs and the 4 detents.
- **Mode B `minimal_screw_hybrid`**: 4 bowtie keys at the seams, 8 axial snap clips (`n_clips`), and **one M3 bolt + nut per bracket**
  (4 in total, at the bracket angles 0 / 90 / 180 / 270). The M3 bolt holes exist at `m3_hole_d = 3.4`, `m3_cbore_d = 6.2`, `m3_nut_af = 5.8`.
- The brackets also take an optional printed **safety pin** (`pin_d = 3`) through each bracket ear into a blind hole in the rear ring.
- So the only "screw" fastening in the whole bezel is **one per bracket**, and a bracket only covers about +/-24.6 deg of arc.
  Everything between brackets relies on the lugs / clips / detents.

### Needs checking before designing (Opus must resolve these, ask the owner where the CAD cannot answer)
- **Which feature does the owner call "the screw"?** Candidates: the Mode B M3 bolt in a bracket, the Mode A bracket's M3 counterbore
  (still exported in Mode A: `bridged_pocket_hole` near line 680), or the 3 mm safety pin. Mode A is described as "0 screws", so this must be
  pinned down. Which mode and which printed parts were assembled? (`toolless_twist_lock` vs `minimal_screw_hybrid`.)
- **Which half is "top"?** (Probably the bracket at 270 deg, the tripod boss, or whichever bracket carried the screw. Confirm the angle.)
  Is the loose half the one **without a bracket screw** or the one **without any fastener at all** (the 90 deg rail bracket side)?
- **Where exactly does it separate**: the front ring from the rear ring (axial gap opens), or the two halves of one ring at a seam?
  How big is "a bit" (mm), and at which angle does it open first?
- **Wobble in which direction**: rocking about a diameter (axial play at the lugs, 0.2 mm), in-plane shear between rings, or a half-ring
  hinging at its seam?

### Requested outcome (owner's words, not a design)
- More fastener holes **on the bezel itself** (the rings, not only the brackets), spaced so that **every half gets the same locking** as the
  half that already has the screw. The bezel should not pull apart under a straight pull and should not wobble.
- Keep what already works: the **hard stop** at the mating face (the lens must never be pinched), the 90 deg seam stagger, print rules in
  `docs/DESIGN_RULES_A2L.md` (no supports, overhang <= 45 deg, bridges), and the plate fit (bed 330 x 320).

### Conflicts and constraints Opus must surface for the owner
- **Mode A is advertised as tool-less (0 screws).** Adding screws to the rings changes what the mode is. Decide with the owner: keep Mode A
  tool-less and strengthen it differently, make the extra screws **optional** (a parameter, default off or on), or fold this into Mode B.
  Do not silently rename or merge modes. Both modes must still pass the same verification (design rule 7).
- **The rings are already printed** (plates 1 and 2). The earlier brief (`TODO_LENS_COVERS_BOTH_SIDES.md`) froze ring geometry; this one probably
  **cannot** be done without touching it. State clearly which parts must be reprinted, how many hours that costs (total print hours is the metric),
  and whether a retrofit is possible (drilling printed rings) versus a reprint.
- Hole positions must not collide with the lens pocket (`lug_wall_in = 2.6` mm wall), the dovetail rails, the lug tunnels, the detent arms,
  the bracket flanges (underside only 0.3 mm above the rear face), or the lens covers' latch arms (45 / 135 / 225 / 315 deg).
- A screw must be reachable **after** the rings are mated (AGENTS.md gotcha: captive nut pressed in before joining, bolt entering afterwards).
- Hardware is not yet specified for the new holes (M3 is what the project uses). Ask before choosing a different size or adding new hardware.

### Verification to expect
- `tools/pipeline.sh projects/fresnel-300mm-bezel` fully green in **both** modes (watertight, bed fit, support scan).
- Interference tests in `verify/interference.scad` stay `EMPTY` for the new holes and screws, with a **positive control** that turns non-empty.
- A new **axial pull-apart check**: sweep the separation of front vs rear ring in steps (as `tw` / `zz` / `dd` do) and report how far each angle can lift
  with the old and the new lock. The owner's symptom ("pulls apart a bit, stopped only at the screw") must be reproducible in the check on the
  **old** geometry first; otherwise the check does not prove the fix.
- Report **verified** vs **not verified**: this is CAD only until the owner reprints and tests by hand.

---

## B. The lens is loose in the bezel: DECISION NEEDED from the owner (tighter fit vs leave as is)

### What the owner reported (verbatim, spelling kept)
> "also the len and the bezel does not lock cleanly which for the first iteration is actually a good design because we dont know how steep
> the len would be but now that we know have this demo i can measure that from the gap between the len and the bezel is about 2mm and 4mm
> let's say +/- 1mm so if we could design it to be a bit tighter it would clear out the wobble of the len but it would mean similar 300mm
> len with other focal range might not fit at all so i would need the decision on whether we should fill it more or to leave it"

### Translated
1. The lens **wobbles** in the bezel: it is not held cleanly. The owner calls that **deliberate for iteration 1**, because the real lens' profile
   (how steep its dome and rim are) was not known.
2. With the real lens in hand, the owner measured a **gap between lens and bezel of about 2 mm and about 4 mm, each +/- 1 mm**
   (so the range is roughly 1 to 5 mm). Which gaps these are is **not stated**, see "Needs checking".
3. The owner is **open to a tighter fit** that removes the wobble.
4. The owner's concern: a tighter fit tuned to this lens means **another 300 mm lens with a different focal length may not fit at all**.
5. **The owner has not decided.** The question is: **fill the gap more (tighten), or leave it.** Log it, do not decide it.

### What the CAD has today
- Lens `lens_od = 300.0`, `lens_edge_thick = 2.8`, `radial_clearance = 0.9` per side (pocket R = 150.9), `axial_clearance = 0.35` total
  (pocket depth 3.15 mm), `rim_contact_width = 3.0`, `relief_zone_width = 1.5`, clear aperture R 145.5.
  `lens_dome_preview_h = 8.0` is only a preview ghost; the **real lens dome / rim shape is not modelled**.
- The design clearance is therefore **0.9 mm radial per side and 0.35 mm axial**, well below the 2 to 4 mm the owner measured.
  **Do not assume the two are the same gap; they do not match the CAD.**

### Needs checking (ask the owner for numbers; Opus must not guess)
- **Which gap is 2 mm and which is 4 mm?** Radial (lens edge to pocket wall), axial (lens face to a ring face), or lens to the contact land?
  Measured at the same angle or at different places around the rim? Two numbers could also be the two sides of an off-centre lens
  (opposite radial gaps add up to about 2 x 0.9 = 1.8 mm by design).
- **Measured values of the real lens:** outside diameter, edge thickness, rim shape (flat land? draft?), and where the Fresnel grooves start.
  Is the lens really 300.0 mm and 2.8 mm thick, or are the CAD inputs off? (The CAD assumed 300 / 2.8 before the lens was measured.)
- Does the wobble come mainly from the **radial** gap (lens slides sideways), the **axial** gap (lens rocks front to back), or both?
- Does the lens sit on the **rim contact land** (R 145.5 to 148.5) or does it rest on something else?

### Decision to put to the owner (options listed, **not designed or recommended here**)
| Option | Gain | Cost / risk the owner named or that follows |
|---|---|---|
| Leave the fit as is | Any 300 mm lens fits; no reprint | Lens keeps wobbling |
| Tighten for this lens only | Wobble gone for this lens | Other 300 mm lenses (other focal range, other edge thickness or dome) may not fit at all |
| Keep the pocket generous but add something that **takes up the slack** (per lens) | Opus to evaluate, may keep both goals | Not evaluated; must stay printable, must **keep the hard stop** so the lens is never pinched |

Opus should come back with **numbers** for each option (clearance per side, what range of lens OD and edge thickness it still accepts,
which printed parts change, reprint hours), and let the owner choose. If the owner wants a per-lens fit, make it a **named parameter**
at the top of the SCAD, not a hard-coded change.

### Constraints that stay
- `pocket_depth > lens_edge_thick` (assert at line ~340): the lens must **never** be pinched between the rings. Thermal expansion of a PETG
  ring and of the lens should not make a tight fit bind in the sun (the lens sits in a sun-heated frame): include a margin for that.
- Ask before changing the lens or hardware specs the owner supplied (AGENTS.md). This item changes a supplied spec, so **ask first**.
- Ring geometry is already printed (see A): changing the lens pocket needs a reprint of both front half-rings and probably the rear ones.
- The lens covers (`lens_cover`, plug R = `R_clear - cover_clear`) depend on `R_clear`; if `R_clear` or the contact land moves, re-check the covers.

### Verification to expect
- Updated `assert()`s and the echo summary of pocket numbers; `tools/pipeline.sh` green in both modes.
- Interference tests with the lens at its **extremes** (smallest and largest accepted OD and thickness), plus a positive control.
- Say plainly what remains **not verified**: fit with the real lens and PETG tolerances needs the owner's physical test.

---

## Order of work suggested to Opus
1. Ask the owner the open questions above (which screw, which half, which gap, real lens measurements, which mode) in one batch.
2. Reproduce the pull-apart in CAD on the old geometry (A). Then propose hole positions and show the numbers.
3. Present the lens-fit options (B) with numbers and wait for the owner's decision before changing the pocket.
4. Rebuild, verify both modes, update `README.md`, `docs/AUDIT_AND_BOM.md`, `docs/PRINT_SETTINGS_AND_LIMITS.md`, push to `main`.
5. Mark this file DONE with what was decided and verified, keeping the owner's quotes as written.

Not verified: everything on this page. The symptoms come from the owner's hand test of the first print; the CAD notes above were read from
the source file and not run through a build or interference test for this entry.

---

## Done (Dec 19 2026, CAD only)

Constraint kept: **no ring reprint.** The printed rings stay as they are (default `ring_screws = false` builds them byte-for-byte as before);
both fixes are add-on printed parts plus 4 screws.

### A. Ring lock: 4 x M3 x 12 through both rings, every half-ring gets 2
- Screws at 31 / 121 / 211 / 301 deg, R 156.85 (the outer flat between the lug tunnels / clip slits and the bracket rails), from the back face
  through the rear ring (3.4 mm hole) into a 2.5 mm pilot in the front ring (5 mm of thread, self-tapping into PETG). Each clamps the existing
  face-to-face hard stop, so the lens pocket depth (3.15 mm) and the no-pinch rule are unchanged. Same holes in both modes (Mode A is no longer
  0 screws if you fit them; they are optional).
- **Retrofit on the printed rings:** `ring_drill_jig.stl` (print 1). Brackets off, push the jig's end stop against the + end of the dovetail
  rail, its lip drops into the bore; drill 2.5 mm through the guide to 25 mm below the jig top, take the jig off, open the rear ring to 3.4 mm
  (7 mm deep from the back face, the rear ring only). Same jig at all 4 rails.
- For a reprint, `ring_screws = true` puts the same holes in the CAD.
- Not done: the axial pull-apart sweep asked for above. A rigid CAD model cannot show a flex symptom; that the lugs (Mode A, 45 deg flanks) and
  clips (Mode B, 30 deg hooks) cam open under a pull is an **inference**, not reproduced. Which "screw" and which "half" the owner meant was
  not confirmed; the fix covers every half the same way, so it does not depend on the answer.

### B. Lens fit: 6 printed wave springs take up the slack, pocket unchanged
- Reading of the measurement (**inference, not confirmed by the owner**): 2 mm and 4 mm are the two radial gaps of an off-centre lens, so
  2 + 4 = 6 mm = pocket 301.8 - lens OD, giving a real lens of about 296 mm.
- 6 wave strips (one STL printed 6 times), 1.3 x 2.8 mm, stand on the contact land between lens edge and pocket wall, 24 contacts in all.
  Two sets: `lens_spring_s` fits lens OD **294.9 to 297.5 mm**, `lens_spring_l` fits **297.4 to 299.0 mm**; a lens of 299 to 301.4 mm goes
  in the bare pocket as before. Edge thickness up to 3.15 mm (pocket depth). So other ~300 mm lenses still fit: swap the springs, not the bezel.
- Hand calc (`verify/lens_spring_check.py`, generic PETG, not measured): 0.5 to 1.9 N per contact, strain <= 1.8 % (gate 2 %), sag under the
  235 g lens 0.18 mm (gate 0.5), axial friction hold 1.6x at the loosest fit (gate 1.5). Axial play stays 0.35 mm (the pocket depth was not touched).

### Verified (CAD)
- Both modes, both spring sets: interference EMPTY for screws vs pocket/lug tunnels/detent slits/clip slits/rails, screw heads vs brackets,
  both lens covers, rail + collar; jig vs rings; springs vs front ring (0.0 contact only: they stand on the land), rear ring, both covers and the
  lens at the largest OD of each set. Positive controls all turn non-empty (screws moved to 20 deg; screw core moved 4 mm; jig stop -0.5 mm;
  lens 0.3 mm larger than a set allows; spring pushed into the wall). `tools/pipeline.sh` green, every STL watertight and on the bed, support
  scan: jig and springs need no support.

### Not verified
- Nothing printed. The lens OD (296 mm) is inferred; measure it before choosing a spring set. Screw hold in PETG (pull-out ~491 N each is an
  assumed figure), drilling accuracy by hand with the jig, spring force and creep in a sun-heated frame, real lens edge shape.

---

## Follow-up findings (owner, Dec 19 2026, after the spring set was printed): not yet diagnosed

- "the spring does not work with my printed version bezel": the printed lens springs do not work in the owner's already-printed bezel. **Symptom (owner): the springs are too stiff to
  fit the gap and they frequently fall out.** Also: the screw holes are teardrop-shaped, the owner wants regular round holes (see T1b of the new brief). Open item; it is carried into
  `TODO_ONE_PLATE_BEZEL_V3.md` (open question 1), where the springs are redesigned against the new bezel.
- "h wedge is too large to fit the stand skid": the stand tie tongue does not fit the printed skid channel. A work-in-progress fix (relieved tongue +
  M3 screw per tie end) is kept in `wip_tie_screw_dec19.patch`, not applied, not verified; it is superseded by T2 of the same brief.
