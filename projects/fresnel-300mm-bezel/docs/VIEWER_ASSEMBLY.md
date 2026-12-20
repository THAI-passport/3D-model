# Fresnel bezel: what the web viewer shows, and how far to trust it

Generic engine, data format and how to add a project: `docs/VIEWER.md` (repo root). This file is only about this project's spec,
`viewer/viewer.json`, and what building it found.

```bash
python3 tools/build_viewer.py projects/fresnel-300mm-bezel     # data -> exports/viewer/ (about 35 s, runs every gate)
tools/viewer.sh fresnel-300mm-bezel                              # http://127.0.0.1:8765/tools/viewer/index.html?project=fresnel-300mm-bezel
```

**Everything is CAD only. Nothing has been printed or test-fitted.** Mode A = `toolless_twist_lock`, Mode B = `minimal_screw_hybrid`.

**Dec 20: one version.** The viewer now shows only the twist lock (Mode A). Ring screws (on), bracket safety pins (off) and the focal rail
(on) are build options of its one part set: switches above the step list, kept in the URL (`o=ring_screws.0,...`), and each step that
belongs to an option is tagged with it. Mode B is retired (README). The Mode B rows and findings below are kept as history.

## 1. Data in the viewer

| Item | Mode A | Mode B |
|---|---|---|
| Instances (rigid meshes) | 65 | 69 |
| Triangles | 233,528 | 235,992 |
| Assembly steps | 29 | 29 |
| Disassembly steps | 15 | 15 |
| Print package `v3_kit` (Dec 19) | 3 plates incl. the second lens cover, 22.2 h (calibrated model), 56 objects | 3 plates, 22.1 h |

v3 rings have their four ring-screw holes printed, so the viewer and the plates now show the same rings. The Plates view still lists
the older v2 packages; their v2 part names (`front_segment`, `stand_knob`, ...) and the two test springs (`lens_spring_v3_soft` / `_firm`)
have no `parts` entry and show with their raw names (a build warning, cosmetic).
Build, Dec 19: every gate passes in both modes (bezel 33, stand 16 and pivot 6 instances inside the design's own assembly; no overlaps;
rail wedges 0 mm³ with controls 728 mm³), node tests 41/41. With the threaded pivot the build takes about 85 min on 4 cores with
OpenSCAD 2021 (CGAL); the pivot containment checks are most of it.

## 2. Steps (v3, Dec 19: 33 in the spec, 29 in Mode A, 29 in Mode B)

The viewer shows the **v3** bezel (`bezel_gen_default = 3`): quarters, seam keys, retained lens springs, printed ring screw holes, the printed
stand pivot (puck, keyed washer, knob) and tie wedges. The v2 halves the owner printed are no longer drawn; the v2 step list is in git history.

| # | id | Modes | Optional | What happens |
|---|---|---|---|---|
| 1 | `front` | A B |  | Lay the four front quarters |
| 2 | `keys_front` | A B |  | Drop a seam key into each front seam |
| 3 | `springs` | A B | yes | Stand the eight lens springs in their slots |
| 4 | `lens` | A B |  | Press the lens down between the springs |
| 5 | `nuts` | B |  | Press the M3 nuts into the rear quarters |
| 6 | `rear_lower` | A |  | Lower the four rear quarters, open |
| 7 | `keys_rear_a` | A |  | Drop a seam key into each rear seam |
| 8 | `rear_lock` | A |  | Twist the rear ring 12° to lock |
| 9 | `rear_snap` | B |  | Push the four rear quarters down until the hooks click |
| 10 | `keys_rear_b` | B |  | Drop a seam key into each rear seam |
| 11 | `screws` | A B |  | Drive the four M3 × 12 ring screws |
| 12 | `brackets` | A B |  | Slide the four brackets onto the dovetails |
| 13 | `pins` | A | yes | Optional: safety pins through the bracket ears |
| 14 | `bolts` | B |  | Drop an M3 × 12 through each bracket ear into its nut |
| 15 | `rail` | A B |  | Insert the 2020 rail into the rail bracket |
| 16 | `wedge_a` | A B |  | Drive the first wedge, tip down, into the bracket clamp |
| 17 | `collar` | A B |  | Slide the target collar onto the rail |
| 18 | `wedge_b` | A B |  | Drive the second wedge into the collar |
| 19 | `set_aside` | A B |  | Set the finished bezel aside |
| 20 | `pucks` | A B |  | Plug a pivot puck into each trunnion |
| 21 | `skids` | A B |  | Set the two skids on the table |
| 22 | `mount` | A B |  | Lift the bezel upright above the skids |
| 23 | `hang` | A B |  | Hang a post on each stud, then washer and knob |
| 24 | `lower` | A B |  | Lower the bezel and posts into the skids |
| 25 | `lockpins` | A B |  | Push in the two lock pins |
| 26 | `ties` | A B |  | Join the tie halves with a key and drop them into the skids |
| 27 | `wedges` | A B |  | Push a wedge down behind each tie end |
| 28 | `tilt` | A B |  | Set the angle, then tighten both knobs |
| 29 | `unmount` | A B |  | Carry mode: take the bezel and rail kit out |
| 30 | `flip` | A B |  | Turn the bezel over, sun side up |
| 31 | `cover_f` | A B |  | Press the front cover on until both latches click |
| 32 | `flip_back` | A B |  | Turn it back over |
| 33 | `cover_r` | A B |  | Press the same cover on the back, turned over |

The "2020 rail" is what the CAD draws. **Open question to the owner (still unanswered): is the owner's rail a 2020 profile or a
16 mm rod?** If it is a rod, the `rail` step and the rail instance change.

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
