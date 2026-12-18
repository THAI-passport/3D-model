# Fresnel bezel: what the web viewer shows, and how far to trust it

Generic engine, data format and how to add a project: `docs/VIEWER.md` (repo root). This file is only about this project's spec,
`viewer/viewer.json`, and what building it found.

```bash
python3 tools/build_viewer.py projects/fresnel-300mm-bezel     # data -> exports/viewer/ (about 35 s, runs every gate)
tools/viewer.sh fresnel-300mm-bezel                              # http://127.0.0.1:8765/tools/viewer/index.html?project=fresnel-300mm-bezel
```

**Everything is CAD only. Nothing has been printed or test-fitted.** Mode A = `toolless_twist_lock`, Mode B = `minimal_screw_hybrid`.

## 1. Data in the viewer

| Item | Mode A | Mode B |
|---|---|---|
| Instances (rigid meshes) | 46 | 54 |
| Triangles | 44,696 | 46,522 |
| Assembly steps | 24 | 26 |
| Print package `print_a2l` | 6 plates, 34.1 h (calibrated model), 38 objects | same plates view, mode's own 3MF |

The rings are drawn **with the four ring-screw holes** (`export_defs: ring_screws = true`) so the optional screw step has holes to
go into. The printed plates are the default rings **without** holes (the jig drills them), and the Plates view shows what the 3MF
holds. This difference is stated in the viewer's notes.

## 2. Steps (28 in the spec: 24 in Mode A, 26 in Mode B)

| # | id | Modes | Optional | What happens |
|---|---|---|---|---|
| 1 | `front` | A B | | Lay the front ring halves |
| 2 | `keys_front` | B | | Drop the bowtie keys into the front seams (derived pose) |
| 3 | `lens` | A B | | Lay the lens in the pocket |
| 4 | `springs` | A B | yes | Push in the six lens springs |
| 5 | `nuts` | B | | Press the M3 nuts and rear keys into the rear halves (derived pose) |
| 6 | `rear_lock` | A | | Lower the rear halves open, then twist 12° to lock |
| 7 | `rear_snap` | B | | Push the rear ring down until the 8 hooks click |
| 8 | `jig` | A B | yes | Drill the four ring-screw pilots with the jig (the jig leaves afterwards) |
| 9 | `screws` | A B | yes | Drive the four M3 × 12 ring screws |
| 10 | `brackets` | A B | | Slide the four brackets onto the dovetails |
| 11 | `pins` | A | yes | Optional safety pins through the bracket ears (derived pose) |
| 12 | `bolts` | B | | Drop an M3 × 12 through each bracket ear into its nut (derived pose) |
| 13 | `rail` | A B | | Insert the 2020 rail into the rail bracket |
| 14 | `wedge_a` | A B | | Drive the first wedge, tip down, into the bracket clamp (derived pose) |
| 15 | `collar` | A B | | Slide the target collar onto the rail |
| 16 | `wedge_b` | A B | | Drive the second wedge into the collar (derived pose) |
| 17 | `set_aside` | A B | | Set the finished bezel aside |
| 18 | `skids` | A B | | Set the two skids on the table |
| 19 | `ties` | A B | | Join the tie halves with a key and drop them into the skids |
| 20 | `posts` | A B | | Drop a post into each skid and push in its lock pin |
| 21 | `mount` | A B | | Lift the bezel upright and lower it between the posts |
| 22 | `pivot` | A B | | Push the M8 bolts through and fit the knobs |
| 23 | `tilt` | A B | | Set the angle, −30° to +60° (slider; 30° default) |
| 24 | `unmount` | A B | | Carry mode: take the bezel and the rail kit out |
| 25 | `flip` | A B | | Turn the bezel over, sun side up |
| 26 | `cover_f` | A B | | Press the lens cover on until both latches click |
| 27 | `flip_back` | A B | | Turn it back over |
| 28 | `cover_r` | A B | | Press the same cover on the back, turned over |

The "2020 rail" is what the CAD draws. **Open question to the owner (still unanswered): is the owner's rail a 2020 profile or a
16 mm rod?** If it is a rod, step 13 and the rail instance change.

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

`viewer.json` has a `disassembly` block, shown under the **Disassembly** tab: 15 steps in Mode A, 15 in Mode B (the steps that exist only in
one mode are skipped in the other). It starts from the end of the assembly (bezel on the bench with both covers on) and runs: back cover
off, turn over, front cover off, turn back, stand knobs and M8 bolts, posts and lock pins, ties, skids, bracket pins (A) or bolts (B),
brackets, ring screws, rear ring (A: twist and lift; B: unhook, nuts and keys), lens springs, lens, front ring halves (+ keys in B).
Everything is `undo` of the assembly step except the two flips, which are authored.

* Not verified: the order is a sensible one drawn from the assembly, not a tested procedure. Each reversal is the assembly path backwards, so
  it is only as clear of collisions as the assembly (checked in CAD for the assembly poses, not for every frame of the motion).
* The rail kit is already hidden at the end of the assembly (it is taken off in "Unmount"), so it has no disassembly step; the stand's
  tilt is not unwound, because nothing in the assembly puts the bezel back on the stand at the end.
* Steps that need the optional fit kit (`screws`, `springs`) are dropped by the viewer's optional switch like their assembly twins.
