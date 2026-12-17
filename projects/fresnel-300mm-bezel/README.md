# Fresnel 300 mm bezel + focal rail + tilt stand (Bambu Lab A2L)

300 mm / 360 mm-FL circular Fresnel lens bezel, split into 180° halves, with a floating non-pinching lens pocket, a 2020
focal rail, and a tabletop stand that tilts -30..+60° and locks with two knobs. The lens itself is bought, not printed.
`fastener_mode` in `src/fresnel_300mm_mount_v2.scad`: `"toolless_twist_lock"` (0 screws) or `"minimal_screw_hybrid"` (4 x M3).
Prompt and requirements: `spec.md`.

## Print on the A2L
- Print in this order, one plate per session (each **≤ 5.3 h calibrated model time**, about ≤ 5.75 h in Studio; owner rule: no plate over 6 h):
  **`bezel_only.3mf`** (3 plates, ~13.7 h), then **`stand_only.3mf`** (4 plates, ~16.5 h), then **`cover_only.3mf`** (1 plate, ~4.5 h).
  `print_a2l.3mf` is the same 8 plates in one Bambu Studio project, in that order (~34.7 h, ~0.87 kg). Times are Mode A,
  from `tools/pack_parts.py` calibrated to the owner's Dec 17 Studio slice (±15 % per plate): **read Studio's time before starting a plate.**
  Each part is its own named object with its own walls/infill in the 3MF. Bed margin >= 4.7 mm on every plate, measured from the 3MF;
  `<mode>/print_a2l.layout.png` shows the layout. Per-part settings, the time model and what would make it faster: `docs/PRINT_SETTINGS_AND_LIMITS.md`.
- `print_a2l_brim.3mf` — 9 plates with room for a 5 mm brim round every part (recommended for the PETG half rings). `print_a2l_roomy.3mf` — 9 plates, >= 7.8 mm margin.
  Single-part 3MFs too. `plate_1-3.3mf` are the old hand layouts, kept for reference only: plate 2 is ~8.7 h, so do not use them.
- Layouts come from `AUTOPACK` in `build.conf`; method and limits: `../../docs/PLATE_PACKING.md`; open work: `docs/TODO_OPUS_PRINT_TIME.md`
  (total-hour cuts waiting for your answers) and `docs/TODO_OPUS_PLATES.md`. **Not verified:** opening these 3MFs in the Studio GUI, slicing them, printing.
- The 3MFs carry "Generic PETG @BBL A2L" and "0.20mm Standard @BBL A2L" with **supports off**. Turn supports on per object only, never globally:
  no Mode A part needs them (support scan in every build). Mode B front half rings need support under the skirt-groove lip (`docs/AUDIT_AND_BOM.md` section 7).
- Slicer (PETG): 0.4 mm nozzle, 0.20 mm layers, walls/infill per part as set in the 3MF (2-3 walls, 10-20 % gyroid on the big parts), nozzle 255 °C (preset),
  bed 70 °C (A2L max 80), textured PEI (or glue stick on smooth PEI), skirt 0, a brim of at most 5 mm on the half rings only
  (their arc ends can lift; see `docs/AUDIT_AND_BOM.md` section 7), elephant-foot compensation 0.15 mm, part fan 30–50 %.
  The A2L is open-frame: keep it out of drafts for the 300 mm parts.

## Hardware and assembly
Bezel: `docs/AUDIT_AND_BOM.md`. Infill per part, wind, heat and lens-load limits: `docs/PRINT_SETTINGS_AND_LIMITS.md`. Stand (2 x M8x45 bolt, 2 x M8 nut, washers optional; posts drop into skids, printed lock pins): `docs/STAND.md`.
Rail: 2020 extrusion, 400–410 mm (longer hits the table at +60° tilt).
Lens cover (`lens_cover.stl`): press its plug ring into the front of the bezel over the lens; pull it off by the tab between two brackets.
It clears the lens (checked in CAD) and keeps dust and sun off; it is not waterproof.

## Rebuild and check
```bash
../../tools/pipeline.sh .                 # spec -> build -> verify -> package
../../tools/pipeline.sh . verify          # only the checks (interference, positive controls, stand sweep)
```
Status: **CAD-verified, not yet sliced or printed.**
