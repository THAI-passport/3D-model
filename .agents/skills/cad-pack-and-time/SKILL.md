---
name: cad-pack-and-time
description: >-
  Pack multi-plate 3MF print files, minimize total print hours, measure accurate Bambu Studio
  times in parallel, calibrate time models per printer, swap printers/filaments, and diff 3MFs
  safely before commit. Use for AUTOPACK tuning, print-time reduction, reprints, or printer swaps.
---

# Plate Packing, Print Time, Calibration & Safe 3MF Commits

## 1. Optimization Priorities (Owner Rules)
1. **Minimize TOTAL print hours across all plates** — never hard-cap plate hours (`PLATE_TARGET_H` empty). Every extra plate adds `PLATE_SETUP_H` (~0.47 h calibrated Dec 22) for heat-up, levelling, and purge.
2. **7 h per plate is a soft limit (`PLATE_SOFT_H=7`)**: plates are balanced evenly (`--balance`) so nothing prints after 20:00, and overshoots are reported rather than forcing an extra plate.
3. **Shrink plastic before tweaking slicer settings** (Dec 26 `spin-battle` lesson):
   - Geometry/volume reduction saves the most time (flow-limited at 8 mm³/s PETG).
   - Process tweaks (`0.28 mm` layers, fewer bottom layers, no brim) save only minutes on small plates.
4. **Print priority order (`>>` sections in `AUTOPACK`)**:
   - Plate 1 is the **short unblock plate** (fix kit, test fits, springs — <=7 h, NEVER the longest plate first!).
   - Freeze and never repack plates the owner already printed or saved.
   - Ask what survived a failed plate before packing a reprint.
5. **Nesting tricks**:
   - Set `rot=90` inside sections of square/rectangular parts (`1` deg only helps nested curved arcs).
   - Big rings let other big parts nest *inside* their middle (the packer sorts by filled-outline area so rings go first).
   - **Combine plates via `AUTOPACK` + `>>`**, never by copying plates by hand in Studio: unchanged sections hit `~/.cache/3dmodel-pack/sections` (~23 s total).

## 2. Measure Real Studio Times in Parallel (`tools/studio_time.py`)
Never quote print hours from a bare CLI slice of a repo template 3MF (it lacks full Studio presets and runs ~1.9× slow!). Always inject an owner-saved `Metadata/project_settings.config` via `--ref`:
```bash
# Exact GUI-matching time + compare process tweaks in parallel:
tools/python.sh tools/studio_time.py projects/<p>/exports/default/plate.3mf \
  --ref <owner_saved.3mf> \
  --try "0.28mm:layer_height=0.28" \
  --try "3_bot:bottom_shell_layers=3" \
  --try "no_brim:brim_type=no_brim" \
  --slices
```
To recalibrate `TIME_CALIB` and `PLATE_SETUP_H` for a printer/flow/filament:
1. Append a new `settings: printer=<id> layer=... flow=...` block + `--slices` lines to `projects/<p>/verify/studio_slices.txt` (keep a plate with 1 small part in the dataset — it pins `PLATE_SETUP_H`!).
2. Run `tools/python.sh tools/time_calib.py projects/<p>/verify/studio_slices.txt`.
3. Update `printers/<id>.conf` (`TIME_CALIB` and `PLATE_SETUP_H`). Note: the owner's A2L default is PETG (`bambu_a2l`, 8 mm³/s); never switch it to `bambu_a2l_pla` unasked.

## 3. Swapping Printers or Filaments Without Editing the Project
1. Check bed/height fit across all configured printers first:
   ```bash
   tools/python.sh tools/fit_report.py projects/<p>
   ```
2. Pack for another printer/filament:
   ```bash
   USE_PRINTER=bambu_p2s tools/pipeline.sh projects/<p> package
   # Limit to one package/mode:
   PACK_ONLY=<name> PACK_MODES=<mode> tools/pipeline.sh projects/<p> package
   ```
   Optional `AUTOPACK_<printer>` and `PRINT_PROFILE_<printer>` in `build.conf` override the part list/profile for that printer.

## 4. Protecting Owner-Saved 3MFs & Pre-Commit Diff (`tools/diff3mf.py`)
- **Close the 3MF in Bambu Studio before rebuilding it** — if open, Studio can overwrite the rebuilt file when closed/saved!
- `pipeline.sh package` automatically protects any 3MF containing `Metadata/plate_1.png` (`OWNER-SAVED`). Use `OVERWRITE_SAVED=1` only when explicitly asked.
- **Before committing any `.3mf` change**, inspect part counts, plate names, volume, and Studio save marks against `HEAD`:
  ```bash
  tools/python.sh tools/diff3mf.py --git
  ```
- Stage files **explicitly by name** (`git add <file>`); never use `git add -A` or `git commit -a` in a shared checkout.
