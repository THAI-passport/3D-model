# fresnel-300mm-bezel — spec

## Prompt
Bezel and focal rail for a 300 mm / 360 mm focal-length circular Fresnel lens (PMMA, 2.8 mm rim), printable on a
Bambu Lab A2L, plus a tabletop stand that tilts the lens and locks at any angle (`docs/TODO_TABLETOP_STAND.md`).
The lens itself is bought, not printed.

## Requirements (each one is checked by `verify/run_all.sh` or `tools/build.sh`)
- Function: hold the lens without pinching it (floating pocket, hard face-to-face stops); carry a 2020 focal rail and a
  target collar at the focus; tilt about the two trunnions and hold any angle from -30 to +60 deg.
- Fit: lens 300 mm dia, 2.8 mm rim (measure the real lens before printing); 2020 extrusion; M8 pivot bolts.
- Printer: bambu_a2l (`../../printers/bambu_a2l.conf`, 330 x 320 x 325 mm, open frame). Every part fits; parts printed
  on their own keep >= 10 mm to the bed edge. Plate 1 (both front halves together) has only 1.3 mm, so the A2L package
  prints the front halves one at a time.
- Material: PETG (sun and heat near the focal spot; the A2L is open-frame, so no ABS/ASA).
- Hardware: bezel 0 screws (twist-lock) or 4 x M3 (hybrid); stand 2 x M8x45 bolts + 2 x M8 nuts; inserts as in the BOM.
- Acceptance checks: zero interference in the locked state in both modes, assembly sweeps clear, positive controls
  fire; stand tilt sweep clear of the stand and the table from -30 to +60 deg; tipping margin >= 2.0 and knob friction lock >= 2.0x at 1 N·m;
  friction lock holds the front-heavy load at hand torque.

## Print-schedule constraints (owner, Dec 17; full text in `docs/TODO_OPUS_PRINT_TIME.md` section 0)
- The metric is **total print hours** (working bezel and stand as soon as possible); plate count is not a metric.
- ~~No plate over 6 h~~ revised Dec 17: **6 h per plate is soft** (a plate may run a bit over); the goal is the **least total time for all parts**.
  The owner prints only when at home and **never after 20:00**.
- Mostly printed parts; do not replace printed parts with bought/cut material unless asked. Supports are set per object by the owner, never globally,
  so no part may need them: a Studio "floating cantilever" warning is a design bug.
- Proposed order (awaiting the owner): bezel, then stand, then lens cover.

## Open questions for the user
- Real lens rim thickness and OD (pocket clearances assume the supplied 2.8 mm / 300 mm).
- Rail length: at +60 deg tilt the rail tip must stay above the table; keep the 2020 rail <= about 410 mm.

## Decisions taken without the user (defaults)
- Pivot: M8x45 ISO 4017 bolt through the upright into a captive M8 nut in each trunnion; a printed 6-lobe knob is the
  friction lock (no metal tilt brake). Tilt range -30..+60 deg. Pivot height 280 mm.
- Stand = 2 posts that drop into 2 skids (locked by printed pins) + 2 ties (each tie is 2 printed halves joined by a bowtie key)
  that slide into dovetail channels in the skids. Every part fits a 330 x 320 plate together with others (5 plates for everything incl. the lens cover, in the order bezel >> stand >> cover, fewest plates for the least total time, ~29.1 h in all by the model calibrated on the owner's 12 mm³/s slice (6 plates, 29.3 h in Studio), Mode A, lean profile (owner, Dec 17; flow untested); the first real Studio slice of the old 5-plate layout, Generic PETG 0.20 mm, gave 6:00 / 7:39 / 7:07 / 7:55 / 5:13 = 33.9 h, which broke the 6 h rule; see `docs/TODO_OPUS_PRINT_TIME.md`).
- Tripod boss kept on the ring (it does not clash with the stand).
- PETG at 250 C nozzle / 70 C bed (A2L max bed 80 C).
