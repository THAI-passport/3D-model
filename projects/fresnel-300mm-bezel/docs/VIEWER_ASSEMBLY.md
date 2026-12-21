# Fresnel bezel: what the web viewer shows, and how far to trust it

Generic engine, data format and how to add a project: `docs/VIEWER.md` (repo root). This file is only about this project's spec,
`viewer/viewer.json`, and what building it found.

```bash
python3 tools/build_viewer.py projects/fresnel-300mm-bezel     # data -> exports/viewer/ (about 35 s, runs every gate)
tools/viewer.sh fresnel-300mm-bezel                              # http://127.0.0.1:8765/tools/viewer/index.html?project=fresnel-300mm-bezel
```

**Everything is CAD only. Nothing has been printed or test-fitted.** Mode A = `toolless_twist_lock`, Mode B = `minimal_screw_hybrid`.

**Dec 21: focal rail and safety pins removed from the viewer instructions.** The viewer shows only the twist lock (Mode A) with **one** build option: **Ring screws** (on by default; switchable above the step list, kept in the URL as `o=ring_screws.0`). The focal rail and bracket safety pins are no longer part of this device's instructions, instances or checks (`rail_addon.3mf` remains as an optional print-only plate set with no assembly instructions; the SCAD options remain). Mode B is retired (README).

## 1. Data in the viewer

| Item | Mode A (`toolless_twist_lock`) |
|---|---|
| Assembly steps | 24 |
| Disassembly steps | 14 |
| Build options | 1 (`ring_screws`, default on) |
| Default print package | `a2l_redo2` (2 plates, ~13.3 h calibrated model) |

v3 rings have their four ring-screw holes printed, so the viewer and the plates show the same rings. Older v2 parts, the two test springs (`lens_spring_v3_soft` / `_firm`), the optional `rail_addon` parts and the drill jig have titles in `viewer.json` (`plate_only` parts) so every plate list reads cleanly with zero build warnings.

## 2. Steps (v3, Dec 21: 24 assembly steps, 14 disassembly steps)

The viewer shows the **v3** bezel (`bezel_gen_default = 3`): quarters, seam keys, retained lens springs, printed ring screw holes, the printed
stand pivot (puck, keyed washer, knob) and tie wedges. The v2 halves the owner printed and the optional focal rail kit are not drawn in the assembly. The complete step-by-step text is generated into `exports/viewer/ASSEMBLY.md` on every build.

## 3. Where each position comes from

* **CAD** (most instances): the pose the design's own `assembly_group` / `stand_all` gives. Gate: every such instance lies inside the design's own
  assembly volume (worst deviation 0.013 % bezel, 0.010 % stand) and the instance volumes add up to the union (bezel +0.007 %, stand −0.000 %).
* **DERIVED** (18 instances): the design never places them. Their pose is computed from the pocket they go into and checked by
  intersection against the neighbours, with a positive control that proves the check can fail:

| Part | Neighbour | Overlap | Positive control (nudged) |
|---|---|---|---|
| Rail wedge | bracket + rail | 0 mm³ | 728 mm³ |
| Mode B nut | rings | 0 mm³ | 75.7 mm³ |
| Mode B bolt | bracket | 0 mm³ | 76.5 mm³ |
| Front key | rings | 0 mm³ | 487.2 mm³ |

* **HARDWARE** (8 instances: rail, lens, four ring screws, two M8 bolts): bought parts drawn as simple solids.

## 4. Design findings the build surfaced (not viewer bugs)

Shown on the Checks page as **KNOWN** (amber), because the geometry is deliberate or unresolved, not because a gate failed.

1. **Mode A safety pin overlaps the bracket by 7.7 mm³ per pin.** A 3 mm square stem sits in a 3.6 mm round hole, so its
   corners cut into the wall. As drawn it is a press fit; whether it prints and seats that way is unknown.
2. **Mode B rear bowtie key overlaps the rings by 365.3 mm³.** The key is 7.2 mm tall and the rear pocket is only 5.0 mm deep, so the
   key cannot sit fully down. Either shorten the key or deepen the pocket.
3. **Mode B M3 × 12 bolt engages only about 1.5 mm of the nut.** Observation from the geometry; thread engagement was not modelled.
   Check this before relying on the Mode B bracket screws.

These are findings for the next design pass; none changes a printed file. They are written here so they are not lost.

## 5. What is verified, what is not

Verified (numbers, no print): all meshes watertight and matching the manifest volumes; both modes' instances contained in the design's
assembly; derived-pose overlaps as in section 3; every plate object inside the 330 × 320 mm bed; plate hours add up; 20 node tests; a
browser walkthrough (Mode A steps 1, rear_lock and mount, Mode B rear_snap, all plates, layer clip, selection, Checks page; no console
errors after the fixes) plus a numeric scan of 400 time samples for non-finite poses. **Not every step was looked at by eye in both modes.**

Not verified: any physical fit, print or snap strain; thread engagement; the motion paths (they are illustrations, collision along the
path is not swept except where the design's own kinematic checks already do it); the derived poses beyond "no overlap in the final
position"; the hardware shapes against real purchased parts.

## 6. Maintenance

* Change the design or a plate => rebuild the data (`python3 tools/build_viewer.py projects/fresnel-300mm-bezel`) and commit
  `exports/viewer/` with it.
* New part => add it to `viewer/export_parts.scad`, then to `parts`, `instances` and a step in `viewer/viewer.json`. The builder fails if an
  instance is never placed by a step.
* Re-run `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` (rebuilds the data and runs the node tests).

## Disassembly (Dec 19)

`viewer.json` has a `disassembly` block, shown under the **Disassembly** tab: 16 steps, 15 in each mode (bracket pins are Mode A only,
bracket bolts Mode B only). v3 order (Dec 19): back cover off, turn over, front cover off, turn back, tie wedges, ties, skids (the bezel and
posts stay together; knobs, washers and lock pins already came off in "Unmount"), pivot pucks, bracket pins (A) or bolts (B), brackets,
ring screws, rear quarters with their seam keys (A: twist and lift; B: unhook, nuts), lens, lens springs, front quarters with their keys.
Everything is `undo` of the assembly step except the two flips, which are authored.

* Not verified: the order is a sensible one drawn from the assembly, not a tested procedure. Each reversal is the assembly path backwards, so
  it is only as clear of collisions as the assembly (checked in CAD for the assembly poses, not for every frame of the motion).
* The rail kit is already hidden at the end of the assembly (it is taken off in "Unmount"), so it has no disassembly step; the stand's
  tilt is not unwound, because nothing in the assembly puts the bezel back on the stand at the end.
* The optional `springs` step (and `d_springs`) is dropped by the viewer's optional switch; ring screws are part of v3, not optional.
