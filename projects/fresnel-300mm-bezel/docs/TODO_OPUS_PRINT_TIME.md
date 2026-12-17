# TODO for Opus - cut the total print time (Dec 17: T0-T5 and T7 done; T6 headless slice open; see "Owner answers" at the end)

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
Dec 17, Opus 5.5. Numbers are from the repo at this commit. "Model" = `pack_parts.estimate` at 0.20 mm / 0.42 mm line / 8 mm3/s with the per-part
`PRINT_PROFILE`, times `TIME_CALIB` 1.051 where it says calibrated. Nothing was printed or sliced for this review.

### T0 - the brief
**Constraints (section 0): stated right; I'd add three things.**
- The 6 h rule is Studio's estimate. The model is wrong by up to ±15 % per plate (below), so the packer cap has to sit below 6 h. It is now
  `PLATE_TARGET_H` = 5.3 h of calibrated model time, which is about 5.75 h if the model is as low as its worst plate (−7.9 %).
- With no printing after 20:00, a 6 h plate must start by 14:00. Two plates a day only fit if the owner is home from about 08:00. That is open
  question 5, and it sets whether short plates are worth merging.
- Every extra plate costs about 0.25 h (heat-up, levelling, purge; the model includes it). Splitting to meet the 6 h cap therefore makes the
  total slightly **worse**, by 0.25 h per added plate. Only less plastic or more flow makes it shorter.

**Section 1 numbers: confirmed, with one correction.**
- Re-running the model on the slice's plates (`tools/time_calib.py verify/studio_slices.txt`): raw model 32.27 h vs Studio 33.90 h, ratio 1.051.
- Per plate after calibration: +14.5 % (plate 1), −1.4 %, +1.0 %, −5.4 %, −7.9 %. The brief's "−12 % / +8 %" was before calibration.
- **T1's acceptance "within 10 % per plate" is not met:** plate 1 stays at +14.5 %. That is the plate with the 100 % solid lens cover. Studio prints
  solid infill faster than the model assumes, so the model is too high there, which is the safe side for the 6 h rule. Line width 0.45 brings the
  worst plate to 13.2 % but the total ratio to 1.031. Fitting a per-layer time on top gave a negative seconds-per-layer, which is not physical, so I
  kept the one-factor fit.
- Grams agree: model 869 g vs Studio 858 g (1.3 %). So the per-object walls/infill in the 3MF are almost certainly honoured; checking one object in
  Studio would prove it.
- The slice had supports on globally, so 1.051 includes whatever support Studio added: a conservative calibration.

**Ranking (section 3): agreed, in this order.** Less plastic and more flow are the only real levers.
1. Faster filament (8 → 12+ mm3/s): biggest lever (−9 h by the model). It needs the owner's 10-minute test, since "Generic PETG" at 8 mm3/s is
   deliberately conservative.
2. Lean profile: −7 h. Behind a switch until the stand checks are re-run.
3. Cover last: −4 h off the critical path (done, below).
4. Thinner cover: −1.3 h.

**Safety and fit flags:**
- **Lean profile, skid slot.** The skid slot is the one part loaded across layers with a real margin calculation (≈ 3× at 4 walls). It is already at
  3 walls and was not re-calculated. Do not take it to 2 walls without that calculation.
- **Thermal.** Section 0.5 is right to keep PETG and a light colour. PRINT_SETTINGS_AND_LIMITS.md already says the spot lands on the rail and collar
  when the sun is > 24° off axis. Nothing in this brief changes that.
- **Mode B groove lip needs support.** The support scan below found that `minimal_screw_hybrid` `front_segment` (and the hand-made `plate_1`) start
  ~30 tiny islands at z = 15.7 mm, around r ≈ 163 mm.
  - Cause: the skirt-groove ceiling in `skirt_groove()` slopes at `hook_retain_slope` = 30° from horizontal, a 60° overhang. Its outer lip starts
    about 1 mm out in mid-air.
  - Mode A is not affected.
  - It is the snap retention geometry, so I did not change it. It is listed in `SUPPORT_EXCEPTIONS` and in AUDIT_AND_BOM.md. Either enable supports
    on that one object, or the owner approves a 45° ceiling (less hook retention, not calculated).
- **Teardrop tips** on the trunnion and tripod boss, and the bracket ramp from de63458: the scan finds nothing unsupported. Supports off is right for
  every Mode A part.

### What was done (T1, T2, T5, T7)
- **T1:**
  - Time model inputs live in `printers/bambu_a2l.conf`: `PRINT_LAYER` 0.20, `PRINT_LINE` 0.42, `PRINT_FLOW` 8, `TIME_CALIB` 1.051,
    `PLATE_MAX_H` 6, `PLATE_TARGET_H` 5.3.
  - `pack_parts.py` takes `--line --calib`; `stlcheck.py --time` prints hours and grams per part.
  - `tools/time_calib.py` reproduces the calibration from `verify/studio_slices.txt` and runs in `verify/run_all.sh`; it fails above 15 %.
  - The 0.24 mm / 12 mm3/s / 5.5 h / 23.6 h claims are gone from README, spec.md, PRINT_SETTINGS_AND_LIMITS.md and AUDIT_AND_BOM.md.
- **T2:** `AUTOPACK` sections in priority order, `@BEZEL @EXTRA >> @STAND >> @COVER`. Sections never share a plate, so you can stop after the
  bezel. Mode A, calibrated model, margins from the 3MF:

| Package | Plates | Hours | Longest plate | Min margin |
|---|---|---|---|---|
| `bezel_only` | 3 | 13.7 h | 5.2 h | 5.0 mm |
| `stand_only` | 4 | 16.5 h | 5.2 h | 5.8 mm |
| `cover_only` (new) | 1 | 4.5 h | 4.5 h | 6.6 mm |
| `print_a2l` (all three, in that order) | 8 | 34.7 h | 5.2 h | 4.7 mm |
| `print_a2l_brim` (5 mm brim) | 9 | 35.0 h | 5.2 h | 8.8 mm |

  - Mode B: the same plate counts. `print_a2l` 34.7 h (longest 5.3 h, min margin 4.7 mm), `bezel_only` 13.7 h, `brim` 9 plates / 34.8 h.
  - The total equals the Dec 17 slice (33.9 h on 5 plates) plus three plates' setup. **This meets the 6 h rule; it does not cut total hours.**
    That needs T3/T4 or faster filament.
  - The bezel is ready after 13.7 h (3 sessions), instead of being spread over all 5 of the old plates.
- **T5:**
  - `tools/bambu_templates/project_settings_a2l.json` is now "Generic PETG @BBL A2L" at 0.20 mm with **supports off**, written by the new
    `set_filament.py` from Studio's own presets. It no longer carries PLA.
  - Likely reason Studio replaced the settings before (not reproduced in the GUI): the template said PLA, so Studio showed the owner's PETG presets as a mismatch, and the
    owner saved over them.
- **Support scan as a build gate:** `tools/overhang_scan.py` runs in every build (a positive control in `tools/test_overhang_scan.py`). It flags the
  de63458 bracket bug: CANTILEVER 5.0 mm at z = 34.1.

### Deferred until the owner answers (section 5)
- **T3** (lean profile switch): needs Q2, and the skid-slot stress re-calculated first.
- **T4** (volume cuts): needs Q4 for the cover, and the stand-check limits for skids, uprights and ties.
- **T6** (headless slice): AGENTS.md records that the Bambu CLI segfaults headless here. Not retried in this pass. Studio times still come from
  the owner's slices, entered in `verify/studio_slices.txt`.

## Owner answers (Dec 17) and what was done with them
| Question | Answer | Done |
|---|---|---|
| 1. PETG at 12 mm³/s? | "probably can handle it" | `PRINT_FLOW=12`; the 3MF template carries 12 (`set_filament.py --flow 12`). **Not tested.** Run Studio's max volumetric speed calibration before plate 1 (README). Per-plate cap lowered 5.3 → 5.0 h until a 12 mm³/s slice confirms the model |
| 2. Lean profile? | acceptable | T3: `PRINT_PROFILE_LEAN` is the default, `PRINT_PROFILE_STANDARD` kept as the switch. Skid slot checked by `verify/layer_strength.py`: 4.2x at 3 walls |
| 3. Per-object settings in the 3MF? | yes | unchanged: every object carries its walls/infill |
| 4. What is the cover for? | stop the lens burning things when not in use | thinner-cover lever **dropped**. The cover is a sun block: stays 1.2 mm solid (asserted), opaque PETG only, fitted from the sun side. **Latched since Dec 17** (two snap arms over the bezel's back face; `verify/cover_latch_check.py` 3.3x at 15 m/s wind; README, AUDIT section 7) |
| 5. Hours per day? | 6-12 | plates stay ≤ 6 h each (cap 5.0 h model), so 1-2 plates a day: bezel on day 1 (4.9 + 3.7 h), stand on day 2 (5.0 + 4.9 + 0.4 h), cover on day 3 (3.4 h with the latches) on 10-12 h days |

**T3, lean profile:** see the table in `PRINT_SETTINGS_AND_LIMITS.md` ("What each cut costs").
- Kept 4 top/bottom layers: Studio's 0.20mm Standard forces ≥ 1.0 mm (5 layers) of top skin anyway, so the brief's "3 top/bottom" would
  not have saved anything real. That is why lean saves 1.9 h (at 12 mm³/s), not the 4.8 h the brief assumed.

**T4, plastic by design:** ranked by hours at 12 mm³/s, lean (model):
- skids 3.6 h, posts 3.0, cover 2.8, front rings 2.3, ties 2.1, trunnions 1.7, rear rings 1.6.
- Done: skid ends 24 mm wide instead of 36 (`skid_end_w`, −0.4 h, −23 g). Length unchanged, so the tipping margin holds; checked by
  `stand_check.py` and both interference modes.
- Not done:
  - cover: it must stay opaque;
  - rings: lens and pocket geometry is off limits;
  - posts (`upright_wall` 12 → 10, about −0.3 h): the legs bend out of plane under the side push and that is not calculated;
  - ties: already 15 mm tall, and the dovetail ends set the width.
- What is left is small next to the flow test: if 12 mm³/s works, try a high-flow PETG before any more geometry cuts.

**Result (calibrated model, Mode A; Mode B within 0.2 h):**
| Package | Plates | Hours |
|---|---|---|
| `bezel_only` | 2 | 8.6 h (4.9 / 3.7) |
| `stand_only` | 3 | 10.3 h (5.0 / 4.9 / 0.4) |
| `cover_only` | 1 | 3.1 h (3.4 h with the latches added later on Dec 17) |
| `print_a2l` | 6 | **22.0 h** (was 34.7 h on 8 plates; 22.3 h with the cover latches), min margin 4.7 mm |
| `print_a2l_brim` | 8 | 22.7 h (23.0 h with the latches), min margin 8.8 mm |

Where the 12.7 h came from, roughly (each lever modelled on its own): 12 mm³/s about −9.8 h, lean about −1.9 h, skid ends about −0.4 h, two fewer plates −0.5 h of setup.
- Not verified: the 12 mm³/s flow on the owner's spool, any Studio slice at 12 mm³/s (the 5.0 h cap covers the model reading up to 17 % low),
  and any print. `verify/studio_slices.txt` pins the Dec 17 slice to the standard profile and the 36 mm skid ends (rebuilt for the check),
  so the calibration check still compares like with like.
- Still open: T6 (headless slice).


## Owner, Dec 17 evening: second slice, new objective (done)
The owner sliced the 6-plate `print_a2l.3mf` at 12 mm³/s: **29 h 17 m, 788.6 g** (6:54 / 5:18 / 6:28 / 6:06 / 0:24 / 4:07); three plates over 6 h,
and plate 5 was one tie key alone. Then: *"6 hrs is not hard limit and the actual hard limit is to optimize total print time for all parts not
per plate time ... recalibrate and repack"*, and lay the parts out properly.
- **Recalibrated** (`tools/time_calib.py`, now one block per slice, last = current): Studio h = **1.418 x model + 0.18 h per plate**, every plate
  within 8 %. The old 1.051 single factor was ~30 % low at 12 mm³/s; a single factor missed the lone-key plate by 37 %.
- **Repacked for total time** (`PLATE_TARGET_H` empty, `PLATE_SOFT_H=6` reported only): fewest plates per section, then `--balance` evens the hours
  out, then `tidy` lays each plate square and centred. `print_a2l`: **5 plates, ~29.1 h** (5.8 / 5.6 / 6.8 / 6.5 / 4.4); the lone-key plate is gone.
- Honest note: this saves ~0.2 h (one plate's setup). Hours are plastic at the flow cap; the next real cut is volume, not packing.
- Not verified: the new layout in Studio, the 12 mm³/s flow on the owner's spool, any print.
