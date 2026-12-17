# TODO for Opus - cut the total print time (REVIEW FIRST, nothing here is applied yet)

Written Dec 17 by Sonnet 5.5 at the owner's request. **Opus: review this brief before anything is implemented.** Challenge the numbers, the
ranking and the constraints; say what you would change. The owner will not start any of it until you have reviewed it. Push straight to
`main`, run `tools/pipeline.sh projects/fresnel-300mm-bezel` before each commit, and report verified vs not verified (AGENTS.md).

## 0. Constraints (owner, Dec 17) - these are requirements, not preferences
1. **The metric is total print hours** to get a working lens bezel and stand as soon as possible. **Plate count is not a metric**; a layout with more
   plates but fewer total hours wins. (Earlier work optimised plate count and a 5.5 h cap; that was the wrong target.)
2. **No plate longer than 6 h.** The owner can only print while at home and **no print may run after 20:00**, so one plate = one session of at most 6 h
   (measured by Bambu Studio's estimate, not by our model; leave margin).
3. **Mostly 3D-printed parts.** Do not replace a printed part with bought or cut material (corrugated plastic, foam board, fabric) unless the owner asks.
   A cheaper printed variant is fine.
4. **Supports are set per object by the owner in Studio, never globally.** The design should still need none: any part that Studio flags with a
   floating cantilever or needs supports is a design bug to fix in the SCAD.
5. **Do not change** lens or pocket geometry, hardware specs, or printer/bed assumptions without asking the owner (AGENTS.md). Material is PETG (light
   colour) for sun and heat near the focus; no PLA.
6. Nothing here has been printed. Do not claim a lean profile is strong enough without a calculation or a print; say so.
7. Priority order to propose (not yet approved by the owner): **bezel first** (it holds the lens), **stand second**, **lens cover last** (it does not hold
   anything).

## 1. Measured, not modelled: the first real Bambu Studio slice (Dec 17)
Generic PETG @BBL A2L (**max volumetric speed 8 mm3/s**), 0.20mm Standard @BBL A2L (**0.20 mm layers**), **supports on globally** (the owner enabled
them because of the warning in section 2), global sparse infill 20 % gyroid, `print_a2l.3mf` Mode A as packed, 30 objects:

| Plate | Studio | `pack_parts.py` model at 0.20 mm / 8 mm3/s | what the repo said (0.24 mm / 12 mm3/s) |
|---|---|---|---|
| 1 | 6h00 | 6.5 h | 4.6 h |
| 2 | **7h39** | 7.2 h | 5.3 h |
| 3 | **7h07** | 6.8 h | 5.1 h |
| 4 | **7h55** | 7.1 h | 5.2 h |
| 5 | 5h13 | 4.6 h | 3.4 h |
| total | **33.9 h**, 858 g | 32.3 h | 23.6 h |

- The time model is fine (within -12 % / +8 % per plate, 5 % total) once it gets the right inputs. The repo's inputs were wrong: it assumed 12 mm3/s and
  0.24 mm, and a PLA template in `project_settings_a2l.json` (PLA, 220 C, 23 mm3/s, supports off, infill 10 %).
- Plates 2, 3, 4 break the 6 h limit; plate 1 is exactly at it. Docs that say "each under 5.5 h so none should pass 6 h" (`spec.md`,
  `PRINT_SETTINGS_AND_LIMITS.md`, `build.conf`) are wrong for the filament the owner uses.
- 858 g measured vs about 930 g modelled suggests the per-object infill/wall overrides in the 3MF are honoured, but this is not proven. Check one
  stand skid in Studio. Studio re-saved the project with its own presets (see 5.3).
- Where the hours are (model, 8 mm3/s): stand skids 5.4 h, stand uprights 4.7 h, **lens cover 4.0 h**, front rings 3.4 h, half ties 3.1 h, trunnions
  2.8 h, rear rings 2.3 h, rail bracket 1.5 h, tripod boss 1.4 h. The stand is 46 % of the time, the cover 12 %.
- At a flow cap, **layer height does nothing** (time = deposited volume / flow); the volumetric speed and the plastic volume are the levers. The 0.28 mm
  layer advice some people give does not help while the preset is capped at 8 mm3/s (model: 35.0 h at 0.28 mm vs 32.3 h at 0.20 mm).

## 2. What was already fixed (de63458)
Studio warned "focal_rail_bracket 3 has floating cantilever". Cause: the wedge pocket in the rail tower ended in a flat 5.2 x 14.4 mm roof (about 65 mm2,
5 mm span, z = 34 mm). It is now a one-sided ramp (`ramp_slope` 1.06, about 43 deg from vertical); a 0.5 mm voxel overhang scan went from 1 unsupported
region to 0. Not re-sliced. **Still flat, not flagged by Studio**: 3.2 mm teardrop tips on the trunnions and the tripod boss. Re-slice with supports off
to confirm. The "zero supports" claim in the docs was wrong for the bracket and is corrected there.

## 3. Levers, with model numbers (hours, 8 mm3/s | 12 mm3/s; excludes about 0.25 h setup per plate)
| Lever | saves at 8 | saves at 12 | risk |
|---|---|---|---|
| Baseline (everything, as shipped) | 31.0 h | 21.7 h | |
| **Filament speed 8 -> 12 mm3/s** | -9.3 h | | under-extrusion, weak layers; **owner must test** on a small part first; depends on the actual spool |
| **Print the cover last / separately** | -4.0 h | -2.7 h | none for the lens; the cover just arrives later |
| **Thinner cover (1.2 -> 0.8 mm)** | -1.3 h | -0.9 h | sag, translucency; light PETG at 0.8 mm passes light; ask what the cover is for |
| **Leaner per-part settings** (2 walls, 3 top/bottom, 6 % gyroid on the 10-30 % parts) | -7.2 h | -4.8 h | stiffness and strength not calculated; keep the **stand skids at 3 walls** (most loaded part) |
| Lean + thin cover + cover last | **19.8 h** | **14.1 h** | all of the above |
| Supports off everywhere | unknown | unknown | needs a re-slice; the bracket fix removes the reason |
Plate count follows from the total, about 4 plates at 19.8 h and 3 at 14.1 h under 6 h each.

## 4. Tasks for Opus (in this order; stop after the review and wait for the owner)
**T0 Review.** Check sections 0-3: are the constraints stated right, is the ranking right, is anything unsafe (structural, thermal, fit)? Reply in this file
under "Opus review".
**T1 Make the packer and docs tell the truth.** Calibrate `pack_parts.py` to the measured slice: line width 0.42, layer 0.20, flow 8 (or the owner's
tested value) in `build.conf` `PACK_OPTS`; add the supports-on cost if the owner measures it; fix the 5.5 h claims everywhere. Acceptance: re-run on the
current plates reproduces the table in section 1 within 10 % per plate.
**T2 Order and group by priority.** `bezel_only` (without the cover) first, `stand_only` second, `lens_cover` as its own last plate, then fill plates up to
a margin under 6 h (Studio-calibrated). Packages: keep `print_a2l` (everything), `bezel_only`, `stand_only` and add `cover_only`. Acceptance: bezel-first
total hours reported per package; min margin from the 3MF.
**T3 Leaner profile, behind a switch.** `PRINT_PROFILE` variants (as-is / lean), default as-is until the owner chooses. Write what each change costs
(AGENTS.md: numbers, not adjectives): walls, top/bottom, infill per part; recompute the skid-slot and tie stresses in `verify/stand_check.py` or a new
check before any skid goes below 3 walls.
**T4 Plastic volume by design** (the real fix beyond settings), ranked by hours: stand skids and uprights (5.4 h + 4.7 h), the cover (4.0 h: 0.8 mm disc or
a ribbed thin disc), half ties, front rings. Each proposal needs: grams and hours saved, what it costs (tipping margin >= 2.0, knob lock >= 2.0x at 1 N.m,
`stand_check.py` with a positive control), and interference tests in both modes.
**T5 Studio project settings.** Find out why Studio replaced the 3MF's project settings (PLA template -> the owner's PETG presets, supports on,
0.20 mm). If possible, write a PETG profile with the owner's chosen flow into `project_settings_a2l.json` so a first open shows the right numbers; set
supports to off and say so in the README. Do not make supports global.
**T6 Headless slice** (open item C.3 of `TODO_OPUS_PLATES.md`): real per-plate time as a pipeline gate would have caught this.
**T7 Re-run** `tools/pipeline.sh`, `verify/run_all.sh`, and update README / PRINT_SETTINGS_AND_LIMITS.md / spec.md with real, labelled numbers.

## 5. Open questions for the owner (do not guess)
1. Which PETG exactly, and will it run 12 mm3/s? (A 10-minute test print decides section 3's biggest lever.)
2. Is the lean profile acceptable? (it trades strength for 5-7 h)
3. Should the 3MF keep writing per-object infill/walls (the model and plate times depend on them) or only global settings with the owner customising in
   Studio? The owner said they would add supports per object and customise per-object settings themselves; this is ambiguous, ask.
4. What is the cover for (dust, rain, sun)? A light-coloured 0.8-1.2 mm PETG disc is translucent.
5. Hours available per day (home, before 20:00) so the plate sizes match the real sessions.

## Opus review
(empty - Opus, write here)
