# mr-condom
A gag print: a very long, hollow, already unrolled condom in TPU, rolled rim at the bottom and nub at the top. **A joke prop, never for use.**

![whole, cut in half, and the nub cut in half](docs/mr-condom.png)

| File (`exports/default/`) | What | Size | Slicer estimate* |
|---|---|---|---|
| `mr_condom.3mf` (default) | one piece | 56 mm across, 62.4 mm at the rim, 310 mm tall, 1.26 mm wall | 6 h 35 min, 77 g |
| `mr_condom_long.3mf` (optional) | base + tip, one per plate, glued | 480 mm long, each piece 252.5 mm tall | 5 h 41 min + 4 h 57 min, 127 g |

\* PrusaSlicer at 3.2 mm3/s with `print/prusaslicer_check.ini`, not Bambu Studio on an A2L profile. The repo's own time model is PETG: ignore its hours here.

## The 56 mm
Default: 56 mm is the outside diameter. Condoms are sold by their width lying flat; set `flat_width = 1` in the SCAD for that reading (35.7 mm
across when round). `length` goes up to 320.

## Supports: none
Print it standing on the open end, nub up, as the 3MF has it. Every inside surface closes at 42 deg or steeper and the only flat ceiling is a 3 mm
bridge at the top of the nub, so nothing is ever stuck inside the tube. Leave supports **off**.
If you turn it another way and do need support: use **PLA**, not PETG. User reports (Prusa and Bambu forums) say TPU bonds to PETG and mostly peels
off PLA; one report has 95A TPU fused to PLA, so test a small piece. No filament maker's own guidance on this was found. Ordinary 95A TPU can't run
through the AMS lite, so an automatic TPU + PLA job needs the stiffer "TPU for AMS".

## Settings that matter (in the 3MF; check them after Studio syncs the filament)
- TPU 95A from the **external spool**, dried (Bambu: 65-75 C for 8 h)
- Max volumetric speed **3.2 mm3/s** (about 38 mm/s). This is what keeps a tall soft tube from wobbling. TPU 95A HF can go faster; slow is safer here
- 0.2 mm layers, **3 walls**, brim **8 mm outside**, nozzle 230 C, textured PEI 35 C with a thin coat of glue stick so TPU lets go of the plate
- One part per plate. Trim the brim with scissors

## Long version
Push the base's plug (25 mm, 0.2 mm gap per side) into the tip and glue it with flexible glue.

## Verified / not verified
Verified on the meshes: closed, fits the bed and height, walls 1.26 mm, hollow from the bed into the nub, no overhang over 45 deg, joint gap
(`verify/check_shape.py`, with two controls that must fail); written 3MFs (`tools/check3mf.py`); PrusaSlicer sliced all three with no stability warning (it
did warn on the same part laid on its side).
**Not verified:** never printed; not opened in Bambu Studio; TPU preset values were typed in from Bambu's filament table, not taken from Studio's
A2L profile. **OpenSCAD was not run**: it wasn't installed where this was made. The STLs came from a small evaluator of this .scad's outline, so run
`tools/pipeline.sh projects/mr-condom` once on a machine with OpenSCAD.
