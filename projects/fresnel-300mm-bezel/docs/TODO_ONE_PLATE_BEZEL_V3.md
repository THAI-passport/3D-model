# TODO (for Opus): revamp the bezel so the WHOLE bezel is ONE plate, fix the stand joints, print the screws too

Status: **DONE in CAD (Dec 19, Opus): designed, checked, packed. Nothing is print-tested.** The result is `exports/<mode>/v3_kit.3mf`
(2 kit plates ~7.7 h + ~7.4 h, plus the second lens cover with the small parts in its corners ~7.1 h; Mode A, calibrated, spares included). Design summary, BOM and what is and is not verified: `AUDIT_AND_BOM.md` section 8
and `STAND.md` "v3". Owner's open questions were taken at their one-line defaults (below). Below is the original brief, unchanged.

How each task ended:
- **T1** 4 front + 4 rear quarters (`front_quarter` x4, `rear_quarter` x4, one STL each), seams staggered 45 deg, every seam bridged by a printed
  seam key (`seam_key` x8) and by the other ring, ring screws printed round at all 4 brackets. All 8 quarters fit one plate (first pack: with the second stand skid,
  margin 6.2 mm); the final pack splits 7 + 1 to even out the hours. `bezel_gen_default = 3`; v2 part names still build the old geometry.
- **T2** printed pivot: diamond socket in `tilt_trunnion_v3`, `pivot_puck` with a printed 8 x 2 thread stud, keyed `pivot_washer`, `pivot_knob`.
  Holds 2.6x gravity at 0.7 N·m (one knob), stud 2.0x. Ties: `stand_half_tie_v3` (tongue 0.7 mm smaller) + `tie_wedge` x4, no screws, no change to
  the printed skid. `docs/wip_tie_screw_dec19.patch` was not used.
- **T3** 2 kit plates (the 8 quarters alone fit one; everything with spares needs two), and the small parts ride in the corners of the second lens cover (owner, Dec 19). Springs: `lens_spring_v3` (k 0.42 N/mm, was 1.05) with end
  tabs that sit in slots, plus a soft and a firm test spring.
- **T1b** every hole a fastener passes through prints round: ring screw holes and the pivot thread stand vertical in print, the post bore was
  already vertical, the trunnion has no bolt bore any more. Teardrops are left only on the tripod boss insert bores (heat-set inserts, nothing
  passes through, part not reprinted).
- **T4** viewer data rebuilt for the v3 steps, docs updated.

Owner's words (verbatim, spelling kept): "revamp this thing and have opus print it and what if for bezel instead of 2 halves we print in 4
pieces 8 total top and bottom so it fit one plate i dont mind printing the whole new one if i only need to print only one plate and there is
no concrete way to connect the stand and the knob i dont ahve screw for that i would also need the screw printed on that plate too".

Read first: `AGENTS.md`, `LEARNED.md`, `docs/ONESHOT.md`, `docs/DESIGN_RULES_A2L.md`, `docs/PRINT_PRIORITY.md` (skill `print-priority`),
`projects/fresnel-300mm-bezel/docs/` (`STAND.md`, `AUDIT_AND_BOM.md`, `TODO_RING_LOCK_AND_LENS_FIT.md`, `TODO_LENS_COVERS_BOTH_SIDES.md`),
and the top of `src/fresnel_300mm_mount_v2.scad`.

## Why (the owner's situation)
- The printed v2 bezel is two 180 deg half rings (front) and two (rear). Each half is 282 mm across at 45 deg and takes most of a plate,
  so the bezel needs 2 plates before anything else. The owner is willing to **throw the printed bezel away and print a new one** if the new
  bezel plus its hardware is **one plate** (that is the metric: plates and total hours, not reuse).
- The first-print findings already logged still apply and must be designed in, not rediscovered: ring lock only on the screw side, the lens
  gap (`TODO_RING_LOCK_AND_LENS_FIT.md`, A and B), and **the lens springs do not work with the printed bezel (symptom not yet given: ask the owner
  what exactly fails before redesigning them)**. **Answered (owner, Dec 19): "the springs are too stiff to fit the gap and it frequently fall out"**: so soften
  them (lower force, more travel, lead-in so they seat into the gap without forcing) AND add retention so they cannot fall out (a detent/hook or a captured
  seat), tested against the 2 mm vs 4 mm +-1 gap finding; print a spring test strip with several stiffnesses.
- The owner has **no M8 screw/bolt and no M3 screws on hand that fit the stand/knob joint, and "no concrete way" to join the stand and the knob**.
  Everything that clamps must be printed, on the same plate.

## Tasks

### T1. Bezel in 8 pieces on ONE plate (4 front quarters + 4 rear quarters; "top and bottom")
- Replace 2 front halves + 2 rear halves with **4 front quarters + 4 rear quarters** (90 deg each; lens held between front and rear, as now).
- Feasibility already checked (Sonnet, Dec 19, synthetic quarter annuli R 165.4/150 x 17.1 mm and R 162.6/140 x 10 mm, no lugs, real packer
  `tools/pack_parts.py`, bed 330 x 320, margin 3.5, gap 3): **4 + 4 quarters fit on one plate, margin 4.9 mm, min gap 4.0 mm, ~6.2 h model**. The real
  parts have twist lugs, seam joints and rail sockets, so re-run the packer on the real STLs; if the margin goes under 3.5 mm, nest quarters
  (free angles are allowed only where the parts cannot fit otherwise) before giving up the one-plate goal. A plate is also bound by 330 x 320 and
  `MAX_Z`; the front quarter is 17.1 mm tall (taller than the rear): keep print orientation flat on z=0, zero supports.
- The seams: 4 joints per ring instead of 2, at 90 deg spacing. Decide and document: the front seams and the rear seams are **staggered** (the
  current design staggers by 90 deg for 2 pieces; for 4 pieces stagger by 45 deg), so no seam of the front ring sits over a seam of the rear ring.
  The ring lock must hold **every** seam (finding A: the owner's old bezel locked only on one side). Use the same joint on every seam so one STL
  prints 4 times (front quarter x4, rear quarter x4); check symmetry before claiming that. Prefer screw-free, printable joints
  (twist/dovetail/snap with a hard-stop contact, rule 5 in `AGENTS.md`) plus the M3 locks already designed in `TODO_RING_LOCK_AND_LENS_FIT.md`,
  with a printed alternative (T3) if the owner has no M3.
- Mode A (`toolless_twist_lock`) is what the owner prints. Keep Mode B only if it stays cheap; both modes must pass the same gates. `num_segments`
  is hard-asserted to 2 in the SCAD (line ~380): the lock geometry must be generalised, not just the assert removed.
- The rail sockets, tripod boss, trunnion, focal rail brackets, lens cover and lens springs stay compatible, or each change is listed in the docs.

### T2. The stand: a joint that works with what the owner has (nothing) and prints on the same plate
Owner: "there is no concrete way to connect the stand and the knob i dont have screw for that i would also need the screw printed on that plate too."
- Today: `stand_knob` carries a head for an M8 x 45 bolt that clamps the post boss against the trunnion face, M8 nut captive in the trunnion
  (`docs/STAND.md`). The owner has none. Design a **printed bolt + knob** (a coarse trapezoid/ACME or buttress thread, M12-ish or larger, printed
  with the thread axis in the print plane or standing up, whichever gives strength across layers; thread flanks <= 45 deg, no supports) with a
  matching **printed nut or printed internal thread in the trunnion**. The knob and the bolt may be one part. State the clamp torque the printed
  thread can take (the friction-lock check in `verify/stand_check.py` wants >= 2x gravity at ~1 N*m) and the shear/layer-line risk honestly.
- The stand ties: the **tie tongue does not fit the printed skid channel** (the owner printed it; the tongue is too large, "H wedge" in their words).
  Sonnet started a fix and **reverted it from the tree**; the work-in-progress diff is kept in `docs/wip_tie_screw_dec19.patch` (tongue relieved 0.8 mm per
  side, one M3 x 35 screw per tie end through an oversize skid hole into a nut slot in the tie, teardrop bores). It is **not verified** beyond a compile.
  The owner has M3 screws + nuts and wood/self-tapping screws, but in the new plan **prefer a printed fastener here too** (a printed pin, a printed
  M5-ish bolt, or a snap) so one plate carries all of it. Either way: ties must be loose enough to assemble, then locked. Remember the printed skid
  already exists: a fix that needs no change to it is better than one that needs hand drilling (the owner can still choose to reprint skids).
- Everything the stand needs that is not a printed body goes on the **hardware plate** (T3), counted and listed in the BOM.

### T3. One plate for the whole kit, plus a second only if physics demands it
Target: **the whole new bezel (8 quarters) on ONE plate**, and the stand fixings (printed bolts, nuts, tie pins/screws, knobs) on the *same* plate if they
fit, otherwise on one small plate printed first (they are quick). Apply `docs/PRINT_PRIORITY.md`: the owner has printed plates 1 to 3 of `print_a2l.3mf`
(do not repack them or overwrite `exports/toolless_twist_lock/print_a2l.3mf`, which the owner modified locally; write new 3MFs under new names).
Report: plates, parts per plate, hours per plate, total hours (calibrated model, +-10 %), grams, bed margins from the 3MF, and the print start/end
times against the owner's "no printing after 20:00" rule. Cut hours through volume (profile `PRINT_PROFILE_LEAN`), not by splitting plates.
- The lens cover (301 mm disc) cannot share a plate with a bezel ring; it already has `cover_spares` (commit 4175501: cover + collar, wedges, safety
  pins, tie keys, lock pins, knobs, ~6.9 h) for the first print the owner started on Dec 19. Do not move or break it.

### T4. Viewer and docs (as required by `AGENTS.md`)
- Regenerate and commit the viewer data (`tools/build_viewer.py projects/fresnel-300mm-bezel`), add assembly **and** disassembly steps for the quarters
  and the printed fasteners; the viewer tests must stay green. Keep derived poses labelled illustrative. No project names in `tools/viewer/`.
- Update `docs/AUDIT_AND_BOM.md` (hardware now: no bought bolts if T2 is done), `docs/STAND.md`, `README.md`, `VIEWER_ASSEMBLY.md`, `LEARNED.md`.
- Positive controls for every new interference check (shift a clearance by 0.5 mm and see the check go non-empty). Run `tools/selftest.sh` if anything
  under `tools/`, `lib/`, `printers/` or `templates/` changes.

### T1b. Screw holes must be round, not teardrop (owner, Dec 19)
Owner: "the hole for the screw is teardrop shape rather than a regular circular hole as well". The design uses teardrop holes for horizontal bores
(print rule: no supports). Wherever a **bought or printed screw/bolt passes through** (ring screws, stand/knob, tie fasteners, boss), make the hole
**circular**: orient the part so the bore axis is vertical where possible, or keep a teardrop only as a printed sacrificial bridge layer that is
round after the first layer (bridged counterbore, `lib/printlib.scad`), and say which holes could not be made round and why. Verify bore roundness
in the STL (section the bore and measure min/max diameter) and keep the support scan green. Ask the owner which screw holes they mean if it is not
the ring screw holes (drilled with the jig) or the stand bores.

## Open questions for the owner (ask before designing; a one-line default is given)
1. **Lens springs**: answered (too stiff for the gap, falls out); see T3 note above. Default: redesign soft and retained, test strip on the hardware plate.
2. **Printed thread size/strength**: a printed M12-class coarse thread for the stand bolt is a guess. Default: print 2 spare bolts and 2 spare nuts.
3. **Reuse**: is the printed v2 bezel to be scrapped? Default: yes (owner said they do not mind printing a whole new one), keep it for the lens
   cover test meanwhile.

## Constraints (do not change without asking)
Printer = Bambu A2L (330 x 320 x 325), PETG, light colour, 12 mm3/s flow. No hand-drilling of printed parts unless the owner chooses it. Sun block
cover stays opaque >= 1.2 mm. Never imply a part is print-tested. Never commit `.claude/`, root-level PNGs or the owner's local `print_a2l.3mf`.
Push straight to `main` (pull first).

## Definition of done
Every STL watertight and inside the bed in both modes (or Mode B dropped with a note); support scan green; stand and ring interference `EMPTY`
with positive controls; one 3MF with the bezel on one plate; viewer data rebuilt and tests passing; docs and BOM updated; a report that lists
verified vs not verified (physical fit, thread strength and spring behaviour are **not** verified until printed).
