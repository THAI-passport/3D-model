# Fresnel 300 mm bezel + focal rail (Bambu Lab A2L)

300 mm / 360 mm-FL circular Fresnel lens bezel, split into 180° halves, with a floating non-pinching lens pocket and a 2020 focal rail.
`fastener_mode` in `src/fresnel_300mm_mount_v2.scad`: `"toolless_twist_lock"` (0 screws) or `"minimal_screw_hybrid"` (4 x M3).

- Print: **`exports/<mode>/all_plates.3mf`** = one multi-plate Bambu Studio project (plate 1 = front pair, plate 2 = rear pair + brackets + small parts); also `plate_1/2.3mf` and `.stl` separately. PETG or annealed HT-PLA, no supports.
- Plate 1 is only 1.3 mm from the bed edge; if that worries you print `front_segment.3mf` / `rear_segment.3mf` twice each (19-27 mm margin). See `docs/AUDIT_AND_BOM.md` section 6.
- TODO: tabletop tilt stand brief: `docs/TODO_TABLETOP_STAND.md`.
- Rebuild/verify: `../../tools/build.sh .` ; interference tests: `verify/run_interference.sh`.
- Findings, BOM, assembly, caveats: `docs/AUDIT_AND_BOM.md`. Status: CAD-verified, not yet printed.
