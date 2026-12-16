# Fresnel 300 mm bezel + focal rail + tilt stand (Bambu Lab A2L)

300 mm / 360 mm-FL circular Fresnel lens bezel, split into 180° halves, with a floating non-pinching lens pocket, a 2020
focal rail, and a tabletop stand that tilts -30..+60° and locks with two knobs. The lens itself is bought, not printed.
`fastener_mode` in `src/fresnel_300mm_mount_v2.scad`: `"toolless_twist_lock"` (0 screws) or `"minimal_screw_hybrid"` (4 x M3).
Prompt and requirements: `spec.md`.

## Print on the A2L
- **`exports/<mode>/print_a2l.3mf`** — recommended: ONE Bambu Studio project, **5 plates, 30 parts, auto-nested** by `tools/pack_parts.py`,
  **each plate 5.5 h or less** (estimate at 0.24 mm layers, PETG; plate 2 is the longest at 5.3 h): 1 = lens cover + small parts,
  2 = both stand posts + tripod boss + a half tie, 3 = both skids + a rear half ring, 4 = a front half ring, trunnions, 3 half ties and pins,
  5 = a front and a rear half ring + the rail bracket. About **23.6 h and 0.93 kg** in total (lens cover 2.7 h / 117 g of that).
  Each part is its own named object with its own walls/infill in the 3MF. Bed margin >= 5.0 mm on every plate, measured from the 3MF;
  `<mode>/print_a2l.layout.png` shows the layout. Settings per part, what the lighter settings cost, and how the time is estimated:
  `docs/PRINT_SETTINGS_AND_LIMITS.md`. Slice plate 2 first and check it stays under 6 h.
- `print_a2l_brim.3mf` — 5 plates with room for a 5 mm brim round every part. `print_a2l_roomy.3mf` — 6 plates, >= 8 mm margin.
- `bezel_only.3mf` (3 plates) / `stand_only.3mf` (3 plates) — print the bezel first, the stand later; plus single-part 3MFs. `plate_1-3.3mf` are the old hand layouts, kept for reference only: they were not split by print time, so do not use them for the 6 h limit.
- Layouts come from `AUTOPACK` in `build.conf`; method and limits: `../../docs/PLATE_PACKING.md`; what is done and open:
  `docs/TODO_OPUS_PLATES.md`. **Not verified:** opening in the Bambu Studio GUI, slicing, printing.
- The 3MFs carry Bambu's PLA preset; pick your PETG filament preset in Studio before slicing.
- Slicer (PETG): 0.4 mm nozzle, 0.24 mm layers, walls/infill per part as set in the 3MF (2-3 walls, 10-20 % gyroid on the big parts), **supports off**, nozzle 250 °C,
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
