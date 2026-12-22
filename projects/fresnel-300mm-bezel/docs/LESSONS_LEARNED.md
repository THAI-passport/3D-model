# Fresnel bezel: lessons learned and what not to do (Dec 16 to 20, 2026)

What went wrong or cost a reprint on this project, written so the next design (or the next person) does not repeat it. Each line is a
mistake, what it cost, and the rule that replaced it. Repo-wide rules are in `AGENTS.md`; the short versions are in `LEARNED.md`.

## Sizing and plates
- **Do not size a part to fill the bed.** The v2 half rings were made as big as the A2L allows (282 mm square, 75 % of the bed). Each took
  a plate of its own with the middle empty, the owner printed two half-ring plates, and then the bezel was redone anyway. The v3 quarters
  (233 x 62 mm, 14 % of the bed) put all 8 ring pieces on ONE plate with springs and keys around them. Rule: AGENTS.md design rule 9;
  `stlcheck --big` now flags any part over 40 % of the bed.
- **Do not chase plate count, and do not hard-cap plate hours.** A 6 h cap (Dec 16) added plates and total hours ("you made it more costly");
  the owner's metric is TOTAL hours, with 7 h per plate as a soft limit (Dec 20). Fewest plates, hours evened out; cut hours by cutting plastic.
- **Do not trust the time model at a new flow.** At 12 mm3/s the volumetric model read ~30 % low until it was fitted to a real Studio slice
  (`verify/studio_slices.txt`, Studio h = 1.418 x model + 0.18 h per plate). Re-fit after any change of flow, profile or printer.
- **Do not repack a plate the owner has printed or saved.** Freeze it and pack only what is left (`docs/PRINT_PRIORITY.md`).
- **Fill the lens cover's corners when the order allows.** Small parts that fit there ride along (v3_kit, Dec 19). In the complete
  edition the covers print last, so the small parts the bezel and stand need earlier stay on their own plates.

- **Do not put the longest plate first.** `a2l_kit_first` plate 1 ran 11.4 h (4 long ties, trunnions, pucks, washers, knobs and the rail kit) and failed on the bed (Dec 21); only the washers and tie wedges survived. Rule: plate 1 is the SHORT one with what makes the printed parts usable (`a2l_redo`: 3.9 h), long strips go later, and nothing on a first plate runs over about 7 h.

## Fit and joints
- **Do not trust the nominal size of a bought part.** The lens was sold as 300 mm; the pocket fitted that, and the real lens (~296 mm,
  inferred from the owner's 2 mm / 4 mm gaps) rattled. Measure the real part, or design a take-up (the v3 printed lens springs, with a soft
  and a firm test spring to try first).
- **Do not lock a ring at one point.** The v2 twist lock held where its one screw was and wobbled and pulled apart on the other half. Every
  half (now every quarter) needs the same fastening: 4 ring screws at 31 / 121 / 211 / 301 deg, seam keys at every seam.
- **Do not call a design tool-less if it needs the screw to stay shut.** In v3 there are no detent arms; the ring screws are what stop the
  twist undoing, so "Ring screws" defaults to on.
- **Do not assume the builder has hardware.** The owner had no M8 bolt and no screw for the stand knob. Ask what is on hand; prefer printed
  fasteners (the v3 pivot puck with its printed thread, tie wedges).
- **Do not print screw holes as teardrops.** A teardrop is right for a bore that only needs to print; a hole a screw passes through must be
  round (owner, Dec 19). Stand it vertical in print, or bridge it.
- **Do not leave square lips on an outside skin.** A 0.9 mm square end on the bracket snap bump was a "floating cantilever" in Studio that our
  2 mm gate passed. The strict lip tier (0.6 mm) now fails it; give every step a 45 deg underside. One such warning on `a2l_kit_first` is
  still open in `verify/studio_warnings.txt`.

## Versions and data
- **Do not keep two versions for a small difference.** The "4-screw hybrid" (snap clips and a bolt per bracket) was maintained beside the
  twist lock for days; once both had the ring screws it added nothing. One part set with options (screws, safety pins, focal rail); a
  separate version only when printed parts must differ (AGENTS.md design rule 7).
- **Do not commit viewer data built with `--no-checks`.** The tests need the checks in the manifests and two of them failed.
- **Do not overwrite the owner's own files.** His saved Studio projects and his own schemes (`a2l_kit_first`, made on his Mac) stay as they
  are; new layouts are new packages.

## What to do first on the next design
1. Ask what is already printed, what hardware is on hand, and measure the bought parts.
2. Sketch the plates before fixing part sizes: modular pieces that nest, every plate under 7 h, total hours as the goal.
3. One part set; list the small differences as options.
4. Print the riskiest fit first (here: the lens in its pocket), before the parts that only matter once it works.

## The trunnion dovetail jaw (owner, Dec 21)
The inner jaw of the bracket dovetail (between the slot and the bore) was 0.3 mm at its root. It printed badly from the very first print;
the owner welded the printed trunnions with an ultrasonic knife, and they have held since. Studio's "floating cantilever" warning pointed at
it on Dec 20, the fix on Dec 21 made the root 0.9 mm, but by then plate 1 of `a2l_redo2` was already printed with the old jaw.
Cost: every printed trunnion needs the weld, and a reprint. Rule (owner): **never a thin dovetail jaw again, or give it good support**;
>= 3 lines (1.3 mm) by design (`docs/DESIGN_RULES_A2L.md`). Dec 21 the fixed jaw was still 0.9 mm (2 lines): the bore (R 151.05) kept
the rear lens cover disc (R 150.5) 0.55 mm clear and the dovetail rails start at R 152.35. **Closed Dec 22:** the new covers were not printed
yet, so the cover disc's overlap on the bezel face went 5.0 -> 4.5 mm (disc D 300), the bracket bore moved 0.45 mm in (R 150.6, 0.6 mm
clear of the rear cover) and the jaw root is **1.35 mm** (asserted >= 1.3, `bracket_jaw_min`). Lesson: a dimension that blocks a rule is
cheapest to move while the part on the other side is still unprinted; look for that before calling it the owner's call.
Trunnions printed before Dec 22 keep the weld; the new ones are on the ring plate (`a2l_ring_plate.3mf`).
2 fixed trunnions do not fit beside a lens cover (packer: 3 plates even at 2 mm margin); they fit plate 2 of `a2l_redo2`:
`a2l_plate2_trunnions.3mf`, 1 plate, ~8.8 h.

## The stand ties (owner, Dec 21)
The v3 tie (Dec 19) fixed a tongue that was too big for the printed skid by making it 0.7 mm smaller all round and adding a thin wedge
behind each end. The owner printed it: the joint wobbles, the bowtie key in the middle is loose, and the wedges come out when the stand
is pulled the wrong way. Cost: a plate of ties that does not do its job, and a fix plate.
- **Do not hold a joint with a loose part that only friction keeps in.** A wedge pushed in by hand comes out the same way. Make the part
  that takes up the slack also the part that is held: v4 uses one tapered draw key per tie, pushed down and kept down by its own taper
  (8 deg, under PETG's ~17 deg friction angle) and by gravity.
- **Clearance added to make a part fit must be taken up by design, in every direction.** The v3 wedge only pushed the tongue one way; the
  0.2 mm play of the bowtie key stayed. v4 pulls the halves together, which seats both dovetail flanks at both ends at once.
- **A part that slides in vertically needs a stop in both directions.** The v3 tie could drop out of its through channel when the stand was
  lifted. v4 has a plate that rests on the skid top.
- **Before a fit fix, ask what the part is for and what will pull on it.** "It must go in" was solved; "it must not move" was not asked.
- **A failed render must not leave an old file that passes.** While adding the key's pull hole an assert failed; `tools/build.sh` kept the
  previous STL, and the checks said "ok" on it. The build now deletes each STL before rendering it and stops when any part fails.

## The bezel fit (owner, Dec 21)
The owner printed the v3 quarters, seam keys and springs and put them together. Three things failed and one part was disliked:
the joined quarters wobble because the bowtie seam keys are loose; a lens spring lifts out of its slot when the lens does not go in
square (it rarely does); the twisted rear ring slides back because the 4 M3 screws it relies on were never bought, and the fourth rear
quarter is very hard to fit once three are twisted in; and the round knob has no grip. Fix: `a2l_bezel_fix.3mf`, one plate, no
reprint of the quarters.
- **"Clearance so it goes in" is not a fit.** The key had 0.2 mm per side in a pocket that also prints a little oversized, so nothing
  held the seam. A joint that must not move needs a designed press: crush ribs (small bumps that squeeze into the wall) on a body that
  stays clear, so the fit does not depend on the whole outline printing exactly.
- **A part that only drops into place will come out the same way.** The springs' tabs were "locked" in their slots against sideways
  movement, but nothing held them down, and a lens edge landing on a spring lifts it. Hold a part in the direction it gets pushed out
  (press-fit tabs), and make the thing that pushes it (the lens edge) slide past instead of landing on it (bigger lead-ins, top and bottom).
- **Assume the user tries the hard way round and design for it.** "Insert the lens straight" is not a step anyone can do by hand on a
  300 mm sheet. The springs must survive a tilted lens.
- **If a lock needs bought hardware, it is not tool-less, and it will be skipped.** The twist lock had no detents in v3; the 4 screws were
  the only thing holding it, and the owner had none. Print what locks it (the hex ring pins in the same holes); keep screws as an upgrade.
- **Pieces that lock together one by one need room for the last one.** Twisting each rear quarter on its own leaves the fourth quarter
  overlapping its neighbours by the full twist angle. The quarters must be joined into one ring first and twisted together. Write the
  order where it is done (the viewer steps now say "do not twist any quarter yet") and make the keys tight enough that the ring really
  moves as one piece.
- **A knob is a grip, not a nut.** The v3 knob was a hull of six circles with 3.5 mm scallops: nearly round, so fingers slip. The flower
  knob has 5 petals with 14.5 mm deep valleys and is 19 mm tall.
- **Checks only prove what they test.** Every v3 check passed (0 mm3 overlaps, controls caught), because they tested clearance, not
  grip. Each new joint now has a test that the body clears AND that only the intended ribs overlap, by a known amount.
- **Many loose copies of a small part are many chances to fail.** The owner's idea: print the 8 springs as one ring. 16 tabs go in at
  once, nothing can lift out alone, and the ring is thin enough that the small parts print inside it. Before splitting a part into
  copies "so it fits the plate", check whether one thin part around the others fits better.
- **A packer that sorts by printed area puts a thin ring last.** It then cannot go round the parts already placed and takes a plate of
  its own. Sort by the outline with its holes filled.


## The lens cover lock (owner, Dec 22)
The Dec 17 cover "would just fall off". Every check had passed: it cleared the lens and brackets, the nose sat on the face, the hand
calc gave 3.3x margin in wind. None of them asked how the cover comes off.
- **Two snaps opposite each other make a hinge.** Whatever lifts the disc off that line peels it away. A lid needs a latch at least
  every 90 deg (four on a disc), or a continuous rim.
- **Check the release, not only the hold.** The wind calc tested the pad under a straight pull. The cover came off by twisting a soft
  40 x 2.5 mm arm until a 1.0 mm catch slid off. Size a snap arm for torsion too (keep L/t at or under about 12) and use the full face
  it hooks over (1.6 of the 1.8 mm flat). An opening force of about 4 N is a dust cap; 15-20 N per arm is a lock.
- **Moving a feature to a new angle meets parts the old angle never saw.** The second latch pair moved 9 deg and its rear pad ran into
  the bracket's back flange (66 mm3). The test set caught it because it covers every cover against every bracket; keep tests that cover
  "everything vs everything", not only the pairs that touched before.
- **Gates that fail for a known reason still fail everyone after.** The v4 press-fit overlaps (keys, pins, spring ribs: intended)
  had no allowlist, so `verify/run_all.sh` failed for every change after Dec 21. Intended overlaps are now tagged `_PRESS` and must lie in
  1-25 mm3, with a "body alone EMPTY" twin. And `ring_pin` passed when committed but rendered with doubled float32 edges the next time:
  it had 0.01 mm same-radius overlaps (the AGENTS.md gotcha); now each solid starts inside the wider one below it.
