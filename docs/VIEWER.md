# Web viewer: parts on plates and parts being assembled

A static, dependency-free web app (three.js vendored, no npm, no build step) that shows a project in three views:

| View | Key | What it shows |
|---|---|---|
| **Assembly** | `1` | An animated, step-by-step build: every printed part and every bought part flies in and seats, with a camera that follows the action. |
| **Print plates** | `2` | Every package's plates exactly as packed in the 3MF (same coordinates, same bed), with a layer-by-layer print simulation. |
| **Checks** | `3` | What the build proved, what it only assumed, and the open design findings. |

It is **generic**: the engine in `tools/viewer/` knows nothing about the Fresnel project. A project supplies a small spec
(`projects/<p>/viewer/viewer.json` + `export_parts.scad`) and `tools/build_viewer.py` turns the spec, the project's own 3MFs and
the design's SCAD into data under `projects/<p>/exports/viewer/`.

Everything shown is **CAD only**. Nothing in the viewer has been printed, fit-tested or force-tested, and the UI says so.

```
tools/viewer.sh <project>  ->  http://127.0.0.1:8765/tools/viewer/index.html?project=<project>
```

---

## 1. Quick start

```bash
python3 tools/build_viewer.py projects/fresnel-300mm-bezel     # ~35 s: exports every part, runs the gates, writes exports/viewer/
tools/viewer.sh fresnel-300mm-bezel                              # serves the repo root on 127.0.0.1:8765 and prints the URL
```

Why a server: the app uses ES modules and `fetch`, which browsers refuse on `file://`. `tools/viewer.sh` is `python3 -m http.server`
bound to `127.0.0.1`.

Rebuild the data whenever the design, the plates or `viewer.json` change. The data is generated, committed under `exports/`
like the STLs, and never hand-edited. `tools/pipeline.sh projects/<p> viewer` rebuilds it and runs the node tests (opt-in stage,
not part of the default four because it needs a second pass through OpenSCAD).

Share one file: `python3 tools/build_viewer.py projects/<p> --bundle out/` copies the data next to a copy of the app so the folder
can be hosted anywhere static (`index.html` finds `./data` by itself; `?data=<url>` overrides). The target folder must be new or an earlier bundle: the tool refuses to replace any other directory.

### Keyboard and mouse

| Input | Effect |
|---|---|
| `Space` | play / pause (assembly) or run the layer simulation (plates) |
| `←` / `→` | previous / next step (the first `←` replays the current step) |
| `1` `2` `3` | Assembly / Plates / Checks |
| `A` `B` | switch fastener mode (`modes` in `viewer.json`) |
| `X` `G` `E` | x-ray, ghosts of future parts, explode |
| `S` | save the current frame as a PNG |
| `?` | help |
| drag / wheel / right-drag | orbit / zoom / pan (turns **Auto camera** off; press it again to resume following) |
| hover / click a part | name tooltip / select it (properties, "where does it go", "show on plates") |

The URL hash stores the state (`#v=assembly&m=B&s=rear_snap`, `#v=plates&m=A&pk=print_a2l&pl=2`) so a link reopens the same view.

---

## 2. Architecture

```
tools/build_viewer.py            data builder + gates (python, numpy)         -> projects/<p>/exports/viewer/
tools/viewer.sh                  static server launcher
tools/viewer/
  index.html  css/viewer.css     shell, dark theme, responsive (<= 880 px hides the right panel)
  js/main.js                     boot, data loading, the three views, panels, playback, keyboard, URL state
  js/anim.js                     PURE motion model: poses, keyframes, timeline compiler, state at time T, camera path (no three.js)
  js/meshio.js                   PURE .vmesh reader + volume (no three.js)
  js/stage.js                    renderer, camera, orbit controls, lights, geometry cache + edge lines
  js/assembly.js                 AssemblyView: one object per instance, applies anim.js state, ghosts/x-ray/explode/section, picking
  js/plates.js                   PlatesView: plates from plates.json, 3MF transforms, layer clipping, picking
  vendor/three/                  three.js r0.187 (MIT) + OrbitControls; importmap in index.html
  test/viewer.test.mjs           node tests (see section 7)
projects/<p>/viewer/
  viewer.json                    the project's spec: parts, instances, steps, cameras, checks   (hand-written)
  export_parts.scad              includes the design, exposes every instance by (vp, vk)         (hand-written)
projects/<p>/exports/viewer/
  index.json                     modes, printer, bed, margin
  <fastener_mode>/manifest.json  parts, instances (mesh, volume, bbox), steps for this mode, checks, notes
  <fastener_mode>/plates.json    packages -> plates -> items (mesh, 3MF transform, bbox, volume, walls/infill)
  <fastener_mode>/meshes/        i_<instance>.vmesh (assembly) and p_<hash>.vmesh (plates; identical shapes shared)
```

Data flow: `build.conf` + the printer profile + the packaged 3MFs (`exports/<mode>/*.3mf`) give the **plates**; `export_parts.scad` run
through `tools/scad.sh` (OpenSCAD + Manifold, in parallel) gives one welded mesh per **instance**; `viewer.json` says how the
instances move. The browser does no CSG: it loads meshes and applies rigid-body poses.

### 2.1 `.vmesh` format ("VMS1")

Little-endian binary, welded vertices (the STL soup is merged on a 1e-4 mm grid), a few hundred KB per part at most.

| Offset | Type | Meaning |
|---|---|---|
| 0 | char[4] | `VMS1` |
| 4 | u32 | vertex count `nv` |
| 8 | u32 | face count `nf` |
| 12 | u32 | flags; bit 0 = indices are `uint16` (else `uint32`) |
| 16 | f32[6] | bounding box min xyz, max xyz |
| 40 | f32[nv*3] | positions |
| 40 + 12·nv | u16/u32[nf*3] | triangle indices |

`meshio.js` reads it; the tests prove each mesh's signed volume equals the manifest volume (< 0.5 %) and its bounding box matches.

### 2.2 Coordinates

* **Assembly:** the SCAD's own world. For the Fresnel design z is the optical axis, the front ring's sun face is z = 0, the table is
  z = 0 in the stand's frame. Camera: z up, azimuth 0 = camera on the −y side.
* **Plates:** plate-local, origin at the bed corner, mm. The 3MF stores each object with a row-vector transform `v' = v·M + t`
  with `M_ij = m[3i+j]` and plates on a grid (columns = ceil(√N), pitch 1.2 × bed, y negative per row). The builder keeps the raw `m`
  and an `at` offset that removes the plate's grid origin; the viewer places a mesh with `m + at`, so plates are shown at the same
  coordinates Bambu Studio uses. The test proves `m + at` applied to the real vertices reproduces the stored plate-local bbox.

---

## 3. `viewer.json` reference

All keys; every cross-reference is validated by the builder (unknown instance, part, stage, camera focus, mode, group => build error).

```jsonc
{
  "schema": 1,
  "title": "…", "project": "<dir name>", "printer": "a2l",
  "export_scad": "viewer/export_parts.scad",
  "export_defs": { "ring_screws": "true" },        // -D defines for every instance export (e.g. show the drilled state)
  "notes": ["…"],                                   // shown on the Checks page
  "modes": { "A": { "fastener_mode": "toolless_twist_lock", "label": "Mode A · …", "short": "…" }, "B": { … } },
  "groups": { "bezel": {…}, "stand": {…} },         // sub-assemblies that move as one piece (see 3.3)
  "stages": { "bezel": "Bezel", "stand": "Tilt stand", … },   // order = order of the step list
  "parts":  { "<part id>": { "title", "kind": "printed|hardware", "color", "stage", "role", "ghost"? } },
  "instances": [ { "id", "part", "vp", "vk", "group", "pose": "CAD|DERIVED|HARDWARE", "modes"?, "label"? } ],
  "cameras": { "iso": { "az", "el" }, … },
  "steps":  [ … ],                                   // 3.2
  "derived_checks":    [ … ],                        // 3.4
  "containment_checks": { … }                        // 3.4
}
```

### 3.1 Instances and the three pose provenances

Every instance is one rigid mesh exported by `export_parts.scad` as `inst(vp, vk)` (`vp` = which part builder, `vk` = index).
`pose` says **how trustworthy its assembled position is**, and the UI tags it:

| `pose` | Meaning | UI | Gate |
|---|---|---|---|
| `CAD` | position taken verbatim from the design's own assembly module | none | contained in the design's `assembly_group` / `stand_all` (worst deviation 0.013 %) and the volumes of all instances sum to the union volume |
| `DERIVED` | the design never places this part (a wedge, a pin, a bowtie key, a nut); the pose is computed from the pocket it goes into | purple "derived pose" tag + card | overlap with the neighbouring parts ≤ `max` mm³, **with a positive control** (nudged 2–3 mm must give a non-empty result) |
| `HARDWARE` | a bought part modelled for illustration (M3 nut, bolt, M8 nut…) | "not printed" tag, translucent | derived-pose overlaps as above |

A `DERIVED` overlap above its limit fails the build. A *known* overlap (a press fit by design, a finding) is recorded with a `known`
text on the check and shown as **KNOWN** (amber), never as PASS.

### 3.2 Steps and moves

```jsonc
{ "id": "rear_lock", "stage": "bezel", "modes": ["A"], "optional": false,
  "title": "Lower the rear halves open, then twist to lock", "dur": 5,          // seconds at 1x
  "text": "…", "src": "docs/AUDIT_AND_BOM.md §4",
  "camera": { "focus": ["front_0","rear_0"], "az": 38, "el": 40, "zoom": 1 },   // framed automatically, see 4.3
  "moves": [ { "to": ["rear_0","rear_1"], "from": { "dp": [0,0,60], "rot": {…} }, "t": [0,1], "stagger": 0.2, "hideAfter": false } ],
  "derived": ["…"], "verified": "…", "notVerified": "…", "warn": "…" }
```

* `to` lists instance ids (or `@group` for a whole sub-assembly). An instance appears at the start of the first step that moves it and
  stays visible; `hideAfter` removes it when its move ends (tools, the rail after unmounting).
* **Move form 1, `from`** – the part travels from an offset pose to its CAD pose. `dp` is `[x,y,z]`, or `{ "outx": r, "dz": z }`
  (r mm outward along x, away from the axis, on the side the part sits on), or `{ "radial": r, "dz": z }` (r mm radially outward in the
  XY plane; `dx`, `dy` also work). `rot` is `{ "deg", "axis": [x,y,z], "pivot": [x,y,z] }`: the offset pose is that rotation about the pivot
  (default the origin), and it is **interpolated as an angle**, so the part swings on a circle instead of cutting a chord.
* **Move form 2, `keys`** – a list of `{ "t", "dp", "rot" }` keyframes for multi-segment paths (twist-lock: lower, then turn).
* `t: [a, b]` is the slice of the step used by the move, `stagger` offsets successive targets so a ring of parts arrives one after the
  other. Each segment is eased with smoothstep.
* `modes` restricts a step (or an instance) to a mode; `optional` steps get a checkbox in the step list and drop out of the timeline
  when unticked (the timeline is recompiled, the camera path with it).
* `verified` / `notVerified` / `warn` become the green / amber / amber cards. **Always fill `notVerified` for anything a print or a
  force test would settle.** The viewer must not imply more than the CAD proved.
* `src` points to the document the step is taken from, shown on the card.

### 3.3 Group moves (carrying, flipping, mounting)

Sub-assemblies move as a whole with named group poses, so the bezel can be turned over, carried and lowered into the stand without
every part needing its own keys:

```jsonc
{ "to": ["@bezel"], "keys": [
   { "t": 0, "pose": "bench" },                       // lying flat, as built
   { "t": 0.5, "pose": "stand", "tilt": 30, "dp": [0,0,350] },   // in the stand's frame, tilted
   { "t": 1, "pose": "stand", "tilt": 30 } ] }
```

Poses: `bench`, `flipped` (rotated 180° about the x axis, used to fit the second lens cover) and `stand` (the design's
`tilt_frame(e)` = translate to the pivot height, rotate `90 + e` about x, translate back). Same-name keys interpolate `tilt` and `dp`
(so the tilt slider sweeps smoothly); different names interpolate as quaternions. Group moves are paths in the air: `flip` lifts the
part clear of the bench first so it never passes through the table plane.

### 3.4 Checks declared in the spec

```jsonc
"derived_checks": [ { "id", "desc", "modes", "a": "wedge_bracket:0", "b": "nbr_rail_bkt:0", "max": 1.0, "known"?: "…" } ]
"containment_checks": { "bezel": { "b": "assembly_group", "defs": {…}, "instances": [ids…] } }
```

`a` / `b` are `kind:index` references the SCAD resolves; `a ∩ b` is computed with OpenSCAD's `intersection()`, volume read back, and
compared with `max`. `known` downgrades a deliberate overlap from FAIL to KNOWN and carries the explanation to the UI.

---

## 4. Motion model (`anim.js`)

Pure functions, no three.js, so they run in node and in the tests.

1. **Poses** are `{p: [x,y,z], q: [x,y,z,w]}`; `poseMul`, `poseApply`, `poseLerp` (lerp + slerp).
2. **`compile(manifest, {optional})`** walks the steps, assigns `t0/t1`, and builds a motion track per instance and per group. Rotation about a
   pivot is evaluated **on the parameters** (angle, offset), not by interpolating matrices, so a rotation stays a circle.
3. **`evalState(tl, T)`** returns for every instance `{visible, phase: future|placed|gone|absent, pose, active}` and the pose of every
   group. A part is `future` before its first move (the UI draws a faint ghost at its CAD position), `placed` afterwards.
4. **Camera:** each step has `focus` instances; `AssemblyView.stepCamera` frames the end-of-step *and* start-of-step bounding boxes
   (the whole path stays in view) with a distance computed from the narrower of the horizontal and vertical field of view, recomputed
   on resize. Between steps the camera interpolates azimuth along the short way round. Orbiting by hand turns Auto camera off.
5. **Explode** adds a per-instance offset (the first move's `dp`, else radial 60 mm / +z 60) scaled by the slider; **section** adds a
   clip plane on x / y / z.

---

## 5. The builder and its gates

`tools/build_viewer.py projects/<p> [--modes A,B] [--jobs N] [--plates-only] [--no-checks] [--bundle OUT]`

| Gate | Fails when |
|---|---|
| spec | unknown part, group, instance, camera focus, or a duplicate step id; an instance that no step in the mode ever places |
| export | OpenSCAD fails or produces no file (empty result is also an error), or a mesh is not watertight |
| containment | a `CAD`-pose instance leaves the design's own assembly module (> 0.05 %) |
| sum vs union | the instance volumes do not add up to the union volume of the module (a part overlaps another or is missing) |
| derived overlaps | a `DERIVED` part overlaps a neighbour by more than `max`, or its positive control is empty |
| plates | an object leaves the bed (`BED` from the printer profile) or goes below it; the smallest edge margin per plate is reported and drawn amber below the printer's `MIN_MARGIN` |

`--no-checks` skips the (slow) OpenSCAD intersection gates when you only edit step text.

---

## 6. Adding a project

1. Have a working project (`build.conf`, SCAD with an `assembly_group`-style module, packaged 3MFs from `tools/pipeline.sh`).
2. Copy `projects/fresnel-300mm-bezel/viewer/` as a template. In `export_parts.scad` `include` your SCAD and add one `inst(vp, vk)`
   branch per kind of part (print-orientation parts are **not** what you want here: export the part **in its assembled pose**).
3. List every part (title, kind, colour, role), every instance, the groups, the steps, and the checks in `viewer.json`. Start with
   only the CAD-pose instances and one step each; add derived parts and finer steps afterwards.
4. `python3 tools/build_viewer.py projects/<p>` until every gate is green; `tools/viewer.sh <p>`; step through both views.
5. Add a short `projects/<p>/docs/VIEWER_ASSEMBLY.md`: the step list, which poses are derived and why, and the findings the viewer surfaced.

Write steps like an assembly manual: one action per step, imperative title, **where it was verified and what was not**.

---

## 7. Tests

```bash
export PATH=...:$PATH      # any node >= 20
node --test tools/viewer/test/viewer.test.mjs          # VIEWER_DATA=projects/<p>/exports/viewer to pick a project
```

20 tests (maths + both modes of the Fresnel project): quaternion/pose algebra, easing monotone, every step target and part reference
exists, all build gates pass, **every mesh parses and its volume/bbox match the manifest**, timeline contiguity and finite poses at
600 sample times, optional steps droppable, CAD-pose parts finish exactly at their CAD position (parts that leave the scene excepted),
every camera focus exists, **every plate object transformed from its real vertices lies inside the bed and matches its stored bbox**,
and the plate hours (parsed from the 3MF plate names, `(~x.x h)`) add up to the package hours. They read real exported data; there are no mocks.

Browser check (manual, done for the Fresnel project): step through every step in both modes, play, scrub, toggle x-ray / ghosts /
explode / section, open each plate, run the layer simulation, open Checks. The embedded preview browser throttles animation frames to
about 2 fps, which is an environment limit, not the app's speed (render ≈ 2 ms per frame on the test machine).

## 8. Known limits

* Rigid bodies only: no snap flex, no screw threads, no wire. Hardware is shown as simple solids.
* Derived poses are derived from pockets; where the CAD never places a part, the pose is an illustration, flagged as such.
* Print simulation is a clip plane at the layer height, not a slicer toolpath; hours come from the project's calibrated time model.
* Everything is CAD-verified, nothing is print-tested.
* Needs WebGL 2 and ES modules (any current browser). ~3.7 MB of mesh data for the Fresnel project.
