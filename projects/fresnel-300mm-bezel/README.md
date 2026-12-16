# Fresnel 300 mm bezel + focal rail + tilt stand (Bambu Lab A2L)

300 mm / 360 mm-FL circular Fresnel lens bezel, split into 180° halves, with a floating non-pinching lens pocket, a 2020
focal rail, and a tabletop stand that tilts -30..+60° and locks with two knobs. The lens itself is bought, not printed.
`fastener_mode` in `src/fresnel_300mm_mount_v2.scad`: `"toolless_twist_lock"` (0 screws) or `"minimal_screw_hybrid"` (4 x M3).
Prompt and requirements: `spec.md`.

## Print on the A2L
- **`exports/<mode>/print_a2l.3mf`** — recommended: one Bambu Studio project with 6 plates: front half, front half,
  rear halves + brackets + small parts, upright, upright, stand ties/keys/knobs. Every plate keeps >= 3.8 mm to the bed edge.
- Also: `bezel_only.3mf`, `stand.3mf`, `all_plates.3mf` (old 2-plate layout; plate 1 has only 1.3 mm margin), and
  single parts.
- Slicer (PETG): 0.4 mm nozzle, 0.2 mm layers, 4 walls, 5 top/bottom, 25 % gyroid, **supports off**, nozzle 250 °C,
  bed 70 °C (A2L max 80), textured PEI (or glue stick on smooth PEI), skirt 0, brim off on the bezel plates
  (5 mm brim is fine on the uprights and plate 3), elephant-foot compensation 0.15 mm, part fan 30–50 %.
  The A2L is open-frame: keep it out of drafts for the 300 mm parts.

## Hardware and assembly
Bezel: `docs/AUDIT_AND_BOM.md`. Stand (2 x M8x45 bolt, 2 x M8 nut, washers optional): `docs/STAND.md`.
Rail: 2020 extrusion, 400–410 mm (longer hits the table at +60° tilt).

## Rebuild and check
```bash
../../tools/pipeline.sh .                 # spec -> build -> verify -> package
../../tools/pipeline.sh . verify          # only the checks (interference, positive controls, stand sweep)
```
Status: **CAD-verified, not yet sliced or printed.**
