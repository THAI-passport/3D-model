# Spin Battle
A ripcord launcher and four battle tops for the family. Last top spinning wins. Print in one go, press together by hand: no screws, glue or tools.

**Status: checked in CAD and sliced; never test-printed.** Small parts: not for children under 3.

| Print file | What | Studio time (PETG, 0.20 mm, 8 mm3/s) | Plastic |
|---|---|---|---|
| `exports/default/spin_battle.3mf` | launcher + 4 tops, one plate | 1 h 41 min | 25 g |
| `exports/default/launcher.3mf` | a second launcher, so two people can launch at once | 1 h 02 min | 14 g |

## Print
Bambu Lab A2L, 0.4 mm nozzle, PETG, 0.20 mm layers, supports off. Open the 3MF: walls and infill are set per part.
For a different colour per player, set the filament per ring in Studio (needs an AMS), or print rings again in another colour.

## Put together (about 2 minutes)
1. Body legs up. Drop the spindle on the pin, gear down, cross up.
2. Press the lid on until it is flat.
3. Push the ripcord in, plain end first, teeth facing the spindle, up to the shoulder.
4. Press a ring onto each core, sloped side of the hole down.

Animated version: `tools/viewer.sh spin-battle`. As text: `exports/viewer/ASSEMBLY.md`.

## Play
Hold a top upright by its ring on a tray or table. Lower the launcher until the cross drops into the socket and all three legs stand on the
table. Press the launcher down with one hand, pull the ripcord fast and straight with the other, and lift off straight away. Pass it on.
The legs matter: a launcher that rests on the top stops it. Simulated spin time after a gentle pull: 21 to 36 s (not measured).

## Open it in vywr
`exports/default/spin_battle.buildpack.zip` (made by `tools/pipeline.sh projects/spin-battle package`): drop it on https://vywr.app/viewer/.

## If a fit is off on the first print
| Problem | Change in `src/spin-battle.scad` |
|---|---|
| Lid or ring falls off / will not go on | `rib_press` up / down by 0.05 |
| Top stops when the launcher is lifted, or the legs rock | `leg_gap` 0.8 -> 1.0 |
| Top sticks to the launcher | `drive_clear` 0.35 -> 0.45 |
| Ripcord drags | `rack_clear` 0.30 -> 0.40, `gear_back` 0.15 -> 0.20 |
| Spindle is stiff | `journal_clear`, `pivot_clear` 0.30 -> 0.40 |
