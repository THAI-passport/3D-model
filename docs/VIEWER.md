# Web viewer: parts on plates and parts being assembled

Public home: **vywr.app** (owner, Dec 21; not deployed). The site around it is `site/` (`docs/ASTRO_SITE.md`), its design plan `docs/VYWR_SITE_DESIGN_PLAN.md`.

A static web app (three.js vendored, no npm install; one esbuild bundle committed under `tools/viewer/dist/`) that shows a project in three views:

| View | Key | What it shows |
|---|---|---|
| **Assembly** | `1` | An animated, step-by-step build: every printed part and every bought part flies in and seats, with a camera that follows the action. Steps can also be **fixes after printing** (drill a hole, add a part). |
| **Disassembly** | `2` | Optional reverse sequence starting from the finished assembly back to nothing (shown when `viewer.json` has `disassembly`). |
| **Demo** | `2`/`3` | Optional interactive "how to use it" simulation (e.g. adjust pull strength & launch angle, launch spinning tops onto the surface; shown only when `viewer.json` declares `demo`). |
| **Print plates** | `3`/`4` | Every package's plates exactly as packed in the 3MF (same coordinates, same bed), with a layer-by-layer print simulation. |
| **Checks** | `4`/`5` | What the build proved, what it only assumed, and the open design findings. |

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
python3 tools/build_viewer.py projects/fresnel-300mm-bezel     # exports every part, runs the gates, writes exports/viewer/ (~17 min with all gates)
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
| `X` `G` `E` | x-ray the parts the step is not about, ghosts of the next step, explode |
| `Esc` | close menus, then clear the selection, then close the drawer and the help |
| `H` / `T` | hide / fade the selected part (press again to show it) |
| `Shift` `H` | show every part again |
| `I` | isolate the selected part (press again to bring the rest back) |
| `Z`, or double-click / tap twice | focus the camera on the selected part |
| `Ctrl`/`Cmd` `Z`, `Shift` `Z` | undo / redo the last hide or fade (up to 50 steps) |
| `F`, or double-click / tap twice beside the model | fit everything on the screen, from the current angle |
| a side of the cube, or **Views** | look from the front, back, left, right, top, bottom or at an angle |
| `Alt` + click | click through a faded part to the one behind it |
| right-click a part | menu: show, fade, hide, isolate, focus (mouse only) |
| `S` | save the current frame as a PNG |
| `?` | help |
| drag / wheel / right-drag | orbit / zoom / pan (turns **Auto camera** off; press it again to resume following) |
| hover / click a part | name tooltip / select it (properties, "where does it go", "show on plates") |

The URL hash stores the state (`#v=assembly&m=B&s=rear_snap`, `#v=plates&m=A&pk=print_a2l&pl=2`) so a link reopens the same view.

---

## 2. Architecture

```
tools/build_viewer.py            data builder + gates (python, numpy; jsonschema if installed)   -> projects/<p>/exports/viewer/
tools/viewer.sh                  static server launcher
tools/viewer/
  AGENTS.md                      how to plug a new model in, write steps and extend the engine (read this before editing)
  index.html                     page shell + a 20-line loader: fetch dist/app.js.gz, unpack, import; ?dev loads js/ unbundled
  css/viewer.css                 the Blueprint theme (tools/viewer/DESIGN.md), layout for desktop / tablet / phone (section 9)
  bundle.sh                      esbuild -> dist/app.js, dist/app.js.gz, dist/BUILD.json (hash of the js sources)
  dist/                          the committed bundle (a test fails when it is older than js/)
  schema/viewer.schema.json      JSON Schema (2020-12) for viewer.json; editors pick it up through "$schema"
  js/main.js                     boot: index, mode, view, URL state, keyboard
  js/core/data.js                network: .json.gz, streamed mesh packs, Cache API keyed by build id
  js/core/pack.js                PURE VPK1 reader, streaming (no three.js, no DOM)
  js/core/expr.js                PURE safe expression evaluator for spec values ("90 + tilt", "rear_thick + 2")
  js/core/dom.js                 tiny DOM helpers
  js/anim.js                     PURE motion model: poses, chains, keyframes, timeline, state at time T, ops (drill, callout)
  js/three.js                    the three.js pieces the app uses (keeps the bundle small)
  js/stage.js                    renderer, camera, orbit, lights, render on demand, geometry cache, edge lines
  js/views/assembly.js           AssemblyView: instances, ghosts, x-ray, explode, section, drill bits and callouts, picking
  js/views/plates.js             PlatesView: plates from plates.json, 3MF transforms, layer clipping, picking
  js/ui/shell.js                 header, tabs, mode switch, drawer, bottom sheet, toasts, help
  js/ui/assembly.js              step list, dock (play, timeline), sliders from "controls", step cards
  js/ui/plates.js  js/ui/checks.js
  vendor/three/                  three.js r0.187 (MIT) + OrbitControls
  test/viewer.test.mjs           node tests (section 7)
  test/frontend.test.mjs         front-end rules: no emoji, no browser pop-ups, tokens only, motion, focus (tools/viewer/AGENTS.md section 7)
projects/<p>/viewer/
  viewer.json                    the project's spec (hand-written; scaffold with --init)
  export_parts.scad              includes the design, exposes every instance by (vp, vk), echoes VIEWERPARAM values
projects/<p>/exports/viewer/
  index.json(.gz)                format 2: modes, printer, bed, margin, build id
  ASSEMBLY.md                    the steps as a plain manual (generated from the same spec)
  <fastener_mode>/manifest.json(.gz)   parts, instances (mesh id, volume, bbox), steps, poses, controls, params, checks
  <fastener_mode>/assembly.vpk.gz      assembly meshes, in the order the steps first need them (streamed)
  <fastener_mode>/plates.json(.gz)     packages -> plates -> items (mesh id, 3MF transform, bbox, volume)
  <fastener_mode>/plates.vpk.gz        plate meshes (loaded when the Plates view opens)
```

Data flow: `build.conf` + the printer profile + the packaged 3MFs give the **plates**; `export_parts.scad` run through
`tools/scad.sh` (OpenSCAD + Manifold, in parallel) gives one mesh per **instance**; `viewer.json` says how they move. The browser does
no CSG: it loads meshes and applies rigid-body poses. Design values the spec needs (`rear_thick`, `stand_tilt`, …) come from
`echo("VIEWERPARAM", name, value)` lines in `export_parts.scad`, so steps never copy numbers out of the SCAD.

### 2.1 Mesh packs (`VPK1`)

One gzip file per mode and view holds every mesh. Records are parsed as their bytes arrive, so step 1 draws before the pack is done.

```
"VPK1" | u32 count | count x record
record: u32 len | u16 idLen | id (utf8) | u32 nv | u32 nf | u32 ne | u32 flags (bit0: u16 indices)
        | f32 bbox[6] | u16 xyz[nv*3] quantised over the bbox | indices[nf*3] | crease edges[ne*2]
```

* Ids are content hashes (`h_` assembly, `p_` plates + 12 hex), so identical shapes are stored and parsed once.
* Positions are quantised to 16 bits over the mesh's own bbox: error < 0.01 mm for the Fresnel parts (tested).
* No normals are stored (flat shading); crease edges are precomputed so the browser does no edge detection.
* `.json` files are written twice, plain and `.gz`; the app asks for `.gz` first and unpacks it with `DecompressionStream`
  (Chrome 80+, Firefox 113+, Safari 16.4+). A server that already sends gzip is detected by the magic bytes.
* Finished downloads go into the Cache API under the build id; a new build id drops the old cache.

### 2.2 Coordinates

* **Assembly:** the SCAD's own world. For the Fresnel design z is the optical axis, the front ring's sun face is z = 0, the table is
  z = 0 in the stand's frame. Camera: z up, azimuth 0 = camera on the −y side.
* **Plates:** plate-local, origin at the bed corner, mm, exactly as in the 3MF (`v' = v·M + t`, the builder removes the plate's grid
  origin). The test proves the transform applied to the real vertices reproduces the stored plate-local bbox.

---

## 3. `viewer.json` reference (schema 2)

The full grammar is `tools/viewer/schema/viewer.schema.json`; the builder validates against it (when `jsonschema` is installed) and then
checks every cross-reference (unknown instance, part, stage, pose, control, camera focus, mode, group => build error).
`python3 tools/build_viewer.py projects/<p> --init` writes a starter spec from the project's part list.

```jsonc
{
  "$schema": "../../../tools/viewer/schema/viewer.schema.json",
  "schema": 2,
  "title": "…", "project": "<dir name>", "printer": "a2l",
  "export_scad": "viewer/export_parts.scad",
  "export_defs": { "ring_screws": "true" },          // -D defines for every instance export
  "notes": ["…"],                                     // shown on the Checks page
  "modes":  { "A": { "fastener_mode": "…", "label": "…", "short": "…" } },   // variants: only when the printed parts differ (3.7)
  "options": [ { "id", "label", "default", "help"?, "hardware"? } ],            // build options of one part set (3.7)
  "groups": { "bezel": {…}, "stand": {…} },           // sub-assemblies that move as one piece
  "poses":  { "<name>": { "title", "vars"?: { "tilt": "stand_tilt" }, "chain": [ … ] } },   // 3.3
  "controls": [ { "id", "label", "var", "unit", "min", "max", "default", "step", "show_in", "live_in", "seek", "hint" } ],
  "stages": { "bezel": "Bezel", "fit": { "title": "Fixes after printing", "kind": "post_print" }, … },
  "parts":  { "<part id>": { "title", "kind": "printed|hardware", "color", "stage", "role", "ghost"? } },
  "instances": [ { "id", "part", "vp", "vk", "group", "pose": "CAD|DERIVED|HARDWARE", "modes"?, "label"? } ],
  "cameras": { "iso": { "az", "el" }, … },
  "steps":  [ … ],                                    // 3.2
  "disassembly": { "title", "stages"?, "steps": [ … ] },   // 3.5, optional: taking it apart
  "derived_checks": [ … ], "containment_checks": { … }   // 3.6
}
```

**Expressions.** Any number in `poses`, `controls`, step `ops` and labels may be a string expression over the VIEWERPARAM values and the
pose/control/`repeat` variables: numbers, names, `+ - * / %`, parentheses, unary minus, the constant `pi`, and `sin cos tan asin acos
atan atan2 sqrt abs min max round floor ceil` (angles in degrees, as in OpenSCAD). Nothing else parses: no member access, no other calls,
no strings, no assignment (tested with injection attempts). The builder evaluates the same grammar in Python, so a typo fails the build,
not the page. Labels embed expressions as `{name}` or `{expr}`.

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

### 3.2 Steps, moves and ops

```jsonc
{ "id": "rear_lock", "stage": "bezel", "modes": ["A"], "optional": false,
  "title": "Lower the rear halves open, then twist to lock", "dur": 5,
  "text": "…", "src": "docs/AUDIT_AND_BOM.md §4",
  "camera": { "focus": ["front_0","rear_0"], "az": 38, "el": 40, "zoom": 1 },
  "moves": [ { "to": ["rear_0","rear_1"], "from": { "dp": [0,0,60], "rot": {…} }, "t": [0,1], "stagger": 0.2, "hideAfter": false } ],
  "ops":   [ { "type": "drill", … } ],
  "verified": "…", "notVerified": "…", "warn": "…" }
```

* `to` lists instance ids (or `@group`). An instance appears at the start of the first step that moves it and stays; `hideAfter`
  removes it when its move ends (tools, jigs).
* **`from`**: travel from an offset pose to the CAD pose. `dp` is `[x,y,z]`, `{ "outx": r, "dz": z }` or `{ "radial": r, "dz": z }`.
  `rot` is `{ "deg", "axis", "pivot" }`, interpolated as an angle so the part swings on a circle.
* **`keys`**: `{ "t", "dp", "rot", "pose"? }` keyframes for multi-segment paths.
* `t: [a, b]` is the slice of the step, `stagger` offsets successive targets; each segment is smoothstep-eased.
* `optional` steps get a switch in the step list and drop out of the timeline when off.
* `verified` / `notVerified` / `warn` become green / amber cards. **Always fill `notVerified` for anything a print or a force test would
  settle.**

### 3.3 Poses and controls

A pose is a chain of rigid operations applied to a group, written with the design's own parameter names:

| Chain entry | Meaning |
|---|---|
| `{ "t": [x, y, z] }` | translate |
| `{ "rx": a }`, `{ "ry": a }`, `{ "rz": a }` | rotate a degrees about an axis through the origin |
| `{ "rot": { "deg", "axis", "pivot" } }` | rotate about any axis and pivot |

`vars` names the pose's free variables and their default (`"tilt": "stand_tilt"`). Fresnel's `stand` pose is the design's `tilt_frame(e)`
written as three entries; the test checks it against the hand-written maths. A **control** is a slider bound to one variable:
`show_in` = steps where it is shown, `live_in` = steps where dragging moves the model, `seek` = the step to jump to when the user touches it
elsewhere. Same-name group keys interpolate the variables (the tilt sweeps), different poses interpolate as quaternions.

### 3.4 Fixes after printing (`post_print` stages and ops)

A stage with `"kind": "post_print"` is drawn in its own colour in the step list and on the timeline, with a drill icon and an
"after printing" tag, and its step cards list "Parts and tools". Use it for anything done to finished prints: drilling, reaming, adding inserts, gluing, fitting bought parts.

* **Adding a part** is an ordinary move: list the added part (a heat-set insert, a spring, a bolt) as a `HARDWARE` or `DERIVED`
  instance and move it in the step.
* **`drill` op**: `at` (reference point, expressions allowed), `axis` (unit drilling direction), `dia`, `depth` (from `at`), `surface`
  (distance along the axis from `at` to the part's face, where the hole starts to show; default 0), `approach` (the bit starts this far
  before `at`; default 12), `t` (slice of the step), `label`, `group` (the frame it moves with) and `repeat: { "k": [0,1,2,3] }` to stamp
  the op once per value of `k`. The viewer feeds the bit in, drills to full depth, retracts, leaves a hole marker and shows the label ("Ø2.5 mm pilot, 25 mm below the jig top"). It is an illustration; the hole is
  not cut into the mesh. Put the real drilled geometry in the design (as the Fresnel `ring_screws` define does) when it matters.
* **`callout` op**: a pinned label at `at` for the slice `t` ("Deburr this edge", "Glue here").

The Fresnel project's `fit` stage has the ring-screw drilling with the jig (4 pilots, Ø `ring_screw_pilot_d`, depth `jig_drill_depth`) and an
optional "open the rear holes" step. Add a new op type in `anim.js` (`opState`) and `views/assembly.js`; see `tools/viewer/AGENTS.md` §5.

### 3.5 Disassembly (taking it apart)

An optional top-level `disassembly` block adds a second timeline, reached by the **Disassembly** tab (hash `#v=disassembly`), that
plays from the finished assembly's end state back to nothing. Any project can add one; a project without it shows no tab.

```jsonc
"disassembly": {
  "title": "Taking it apart",
  "stages": { "covers": "Covers off", … },            // own stages; the assembly's stages are usable too
  "steps": [
    { "id": "d_cover", "stage": "covers", "undo": "cover",                // reversed automatically from the assembly step
      "title": "Unclip the cover", "text": "…" },
    { "id": "d_flip", "stage": "covers", "dur": 3,                        // no undo: authored like an assembly step
      "title": "Turn it over", "camera": { "focus": ["…"], "az": 38, "el": 35, "zoom": 1 },
      "moves": [ { "to": ["@bezel"], "keys": [ … ] } ] },
    { "id": "d_rear", "undo": ["rear_lock", "rear_snap"], … }              // several steps in one: latest first, modes filtered
  ]
}
```

* A disassembly step has the same fields as an assembly step (`stage`, `modes`, `optional`, `dur`, `title`, `text`, `src`, `verified`,
  `notVerified`, `warn`, `moves`, `ops`), plus **`undo`**: an assembly step id, or a list of them. `camera` is optional when `undo` is given
  (the first, i.e. latest, undone step's camera is used) and required otherwise. Ids are unique across both lists.
* **How a reversal is built** (`reverse_move` in `build_viewer.py`, the same code for every project): `from` becomes the keys
  `[{t:0}, {t:1, …from}]`; `keys` run backwards (`t` becomes `1 - t`); the slice `[a, b]` becomes `[1 - b, 1 - a]`; the `to` list is
  reversed (so the part that went in last, or first of a stagger, comes out first); and the part is hidden when its move ends
  (`hideAfter`). Easing is symmetric, so a part passes through exactly the same poses as on the way in. Ops and callouts of an undone
  step are not replayed. A step that already has `hideAfter` (a tool or jig that never stays) cannot be undone: the builder says so.
  Several refs play latest-first, each in a share of the step proportional to its assembly `dur`; `dur` defaults to their sum.
* **What `undo` skips by itself.** The disassembly starts from `endState` of the assembly timeline, so a part that is not on the model at
  the end (an optional step left out, a mode-specific step of the other mode, a tool that was hidden) has no motion, and a step with
  nothing left to do is dropped. `modes` and `optional` therefore only matter for steps with no `undo`. A step with `undo` refs that do
  not exist in this mode is skipped.
* Anything the assembly never did in reverse (turning the bezel over, setting something down) is written as an ordinary step with
  `moves`; its `keys` may use the same `pose` names. Group moves start from the group's pose at the end of the assembly.
* Controls (`show_in`, `live_in`, `seek`) may name disassembly step ids. Drill holes made during the assembly stay drawn.
* The builder writes `disassembly` into each mode's manifest (steps already expanded) and a "Taking it apart" section into `ASSEMBLY.md`.
* Tests (`viewer.test.mjs`): contiguous and finite; starts where the assembly ends and finishes with everything removed; the
  **reversal invariant** (a part's pose at `d.t0 + (1 - u) * dur` equals its assembly pose at `a.t0 + u * dur`) with a positive control (a
  damaged assembly key makes it fail); optional steps left out are not taken apart.

### 3.6 Checks declared in the spec

```jsonc
"derived_checks": [ { "id", "desc", "modes", "a": "wedge_bracket:0", "b": "nbr_rail_bkt:0", "max": 1.0, "known"?: "…" } ]
"containment_checks": { "bezel": { "b": "assembly_group", "defs": {…}, "instances": [ids…] } }
```

`a` / `b` are `kind:index` references the SCAD resolves; `a ∩ b` is computed with OpenSCAD's `intersection()`, volume read back, and
compared with `max`. `known` downgrades a deliberate overlap from FAIL to KNOWN and carries the explanation to the UI.

---

### 3.7 One design, options for the small differences (Dec 20)

A design has **one variant** unless its printed parts must differ. Everything a person may add or leave out *without printing different
parts* is a build **option**: screws in holes that are printed anyway, an optional printed part, a bolt-on kit, optional work after
printing. Options are switches above the step list; the URL keeps the ones changed from their default (`#…&o=ring_screws.0,safety_pins.1`).

```jsonc
"options": [
  { "id": "ring_screws", "label": "Ring screws", "default": true,
    "help": "One sentence: what it adds and why someone would leave it out.", "hardware": "4 x M3 x 12 socket-head screws" }
],
"steps": [ { "id": "screws", "option": "ring_screws", … },        // plays only while the option is on
           { "id": "pins",   "option": "!ring_screws", … } ]      // "!id": only while it is off (an alternative to the option)
```

* A part whose first move is in a step that is left out never comes onto the model, so a later step that moves it (a "carry" step that
  takes the rail kit off) skips it, and a step left with nothing to move is skipped.
* A disassembly step that only undoes steps of one option inherits that option.
* `optional: true` stays for a single step with its own switch in the list; a step has `option` or `optional`, never both.
* Each option and its steps go into `ASSEMBLY.md` ("Build options" list, and an "option: …" tag on each step).
* A variant (`modes`, `build.conf MODES`) is for a different set of printed parts. Before adding one, say why an option cannot do it.

### 3.8 Hide and fade (Dec 21)

A viewer-only state: the owner can hide a part, or fade it to see what is behind, to look at how something works inside. It never
changes the model, the steps, the timeline or the camera.

* **State** lives in `js/core/visibility.js` (pure, node-tested): a map instance id to `show | fade | hide`, undo / redo capped at 50,
  scope "this piece" or "all copies" (`selectPart`, `setScope`, `targetIds`: resets to "this piece" whenever a different part is selected, sticks while on the same part). The assembly view applies it; `ui/visibility.js` draws the controls and announces scope changes via an `aria-live` region.
* **Precedence** for how an instance is drawn, strongest first: not yet added by the timeline, hidden, faded, x-ray, part ghost or
  hardware tint, next-step preview (off by default; toggle with `G`), normal. The section cut is orthogonal: it clips whatever is drawn.
* **Lasts**: through every step, play, scrub, explode, section and between assembly and disassembly; a part hidden before its step
  arrives stays hidden when the step runs, and the step card says so ("Hidden in this step", with a Show it button). It is kept per
  project and mode in `sessionStorage`, so a reload keeps it and closing the tab clears it; switching mode resets it with a toast.
* **Address bar & links**: hidden and faded parts are **not** written into the address bar while browsing, so copying the URL never shares a half-hidden model by accident. Clicking **Copy link** in the rail explicitly puts `hide=id,id`, `fade=id,id`, `xr`, `gh`, `ed` (x-ray, next-step preview, outlines) and `cam=az,el,dist,x,y,z` into the link. When opening a shared link, the hash wins over `sessionStorage`; unknown ids are ignored.
* **Picking**: a hidden part is not picked at all; a faded one is picked only with `Alt`-click or from the parts list, so it never gets
  in the way. The selection survives a hide ("Hidden" state on the bar).
* **Drilling and callouts** follow the group rule: when an op is about a group, hiding any member of that group hides the op's marker.
* **Tooltips and rail**: every tool has a name (`ui/tooltip.js`) and one sentence on what it does (`ui/toolhelp.js`, a test asks for one per tool): in the tooltip, in the rail after "Explain the tools", and on a phone in Tools after "What do these do?". See DESIGN.md 4.1.
* **Tests**: `test/visibility.test.mjs` (state, undo, serialisation, precedence, invariance of poses and timeline against the real
  exported data, key handling order in `main.js`), `test/frontend.test.mjs` (tooltip tokens, no native `title`, rail names).
* **Not verified**: a real touch device (long-press, the phone rail and sheet were checked in an emulated 390 px viewport only).

**Next (not built, from the brief):** a section-cut line in the 3D view that ignores hidden parts' caps (C5), looping or holding a step
(C9) and the step-card shortcuts header (C10). Opening user-brought files must never restore a previous file silently (C8).

### 3.9 Measure (Dec 22)
`js/core/measure.js` (pure geometry), `js/ui/measure.js` (panel, points, enlarged view). Works in the Model / Assembly view and on Print plates.
- A tap takes the nearest of: a round rim, a corner (24 px), a straight edge (12 px, so a face beside it can still be tapped), a flat face, the bare point. It walks the
  triangles joined to the tapped one that face the same way, so nothing hidden is picked, and it needs no outlines.
- A rim is round when at least 8 corners lie within 1 % of the radius on a circle through the corners. Below 24 sides the size between flats is given too. In a hole the
  rim facing the person is taken, whichever end was tapped.
- Two taps: square to a face or an edge when one is involved, along the holes for two holes, the angle for two faces that are not parallel, else straight.
- Everything is cleared when a part may have moved (`poseKey` of the view), on another file, view or unit. Explode is switched off. Two plates cannot be measured across.
- `Stage.hit()` skips what a section or the print height has cut away; ordinary selection uses it too.
- Numbers are measured on the mesh: exact for flat parts, for curved CAD faces as good as the triangles.
- **Three modes** (`js/core/shape.js`): *Distance*; *Across* cuts the tapped object square to X, Y or Z and sizes the outline nearest the tap: smallest circle around it, largest
  circle inside it, widest, narrowest, length all round, area. For an outside outline the headline is the circle around it, for an opening the circle that fits in. *Area* adds up
  tapped faces, flat or curved, each up to its sharp edges (30 degrees); a second tap leaves a face out. An outline that is not closed is refused, not guessed.
- **Exact point**: centre, the outermost point on each side (the middle of them when the side is flat), or a middle plane. They belong to the object tapped last, else to everything on
  the one plate. Two opposite sides give the full width, depth or height. "Centre" is the middle of the size box, not the centre of mass.
- **Undo** keeps 50 steps: taps, drags, Clear, Remove and a changed cut. Tap a number to select or remove one. Up to 20 measurements.

### 3.10 Print check (Dec 22)
`js/core/printcheck.js` (pure geometry), `js/ui/printcheck.js` (panel, colours, "Turn the model"). Works on an opened model and on Print plates; from an assembly it goes
to the plates, because parts are not in their printing position there.
- Marked: undersides leaning over the chosen angle (45 degrees from upright by default, orange), walls under 0.8 mm (magenta), open edges (red). Named only: edges shared by more
  than two faces, objects that barely touch the bed, millimetres squared on the bed.
- Not marked, on purpose: areas under 4 mm², lips under 0.5 mm (about one printed line), bridges up to 10 mm held on both sides (counted in the panel), tops of small holes,
  undersides resting on another object or body. These are choices of this viewer, not slicer results. **It is not `tools/overhang_scan.py`** and never says "printable".
- Not looked at: supports in the file, strength, warping, very small details, meshes over 1 million triangles. The panel says so.
- `check()` is a generator run in slices of about 12 ms; per shape results are cached until the tool closes. 498,002 triangles: about 2 s in node, longest slice about 0.2 s.
- The colours are extra meshes that share the model's points. Delete the `position` attribute before disposing one, or the model's buffer is freed.
- Turning is kept with the file on this device (`setTurn` in `core/files.js`) and applied in `core/imported.js`; a slicer project (a printer named, or several plates) is never turned; a plain 3MF is. The limits (angle, wall) go back to 45 and 0.8 for another file. Quarter turns and Undo per turn; the undo list lasts until the file is closed.
- Tests: `test/printcheck.test.mjs`, `test/browser_check.mjs` (real taps at 288, 390 and 1440 px), `test/imported.test.mjs`. `test/site_server.mjs` serves the built site for the browser suites.

### 3.11 Section, Explode, Hide and fade (Dec 22)
- `slider({exact: true})` in `js/ui/shell.js`: a range with its number to type and a button either side. Used by Section, Explode and the Print check limits; use it for any setting that is a size.
- Section counts from the model's own left, front or bottom, has Middle and Other half (`opts.section.flip`). Explode has Put back together and Full. Hide and fade shows Undo.
- `Stage.makeRoom(panel, box)` moves the model above a panel on a phone, unless the person has zoomed in. Tests: `test/shape.test.mjs`, `test/browser_tools.mjs`.

### 3.12 Interactive demo (`demo`, Dec 26)
An optional top-level `demo` block adds a **Demo** tab (hash `#v=demo`, hidden on projects without one) showing how the printed device operates interactively. Pure declarative data — zero project code in `tools/viewer/` and zero executed code in `.buildpack.zip`.

* **Two built-in kinds**:
  * `spin_launcher` (e.g. `projects/spin-battle`): declares a `surface` (height, arena radius, default friction), a `launcher` (group, poised pose, reference `origin`, rack stroke/exit/pitch radius, spindle axis/sign/rub radius), one or more selectable `payloads` (instance ids, tip pivot, `tip_r`, per-part fill fractions, drag factor), and exact-input `controls` (`pull_speed`, `launch_angle`, `launch_dir`, `surface_mu`). `tools/build_viewer.py` computes exact closed-mesh mass, centre of mass, axial/transverse moments of inertia ($I_a, I_t$), outer rim radius and rim-touchdown lean limit straight from the exported watertight CAD meshes (matching `trimesh` in `verify/spin.py` to 5 significant figures). `js/core/demo_spin.js` runs sub-stepped RK4 rigid-top physics (Coulomb sliding & Hertz pivot friction, aerodynamic disc drag, release spindle drag, arena wall bounce, rim touchdown/settle, and multi-top rim-to-rim battle collisions).
  * `mechanism`: opens the finished assembly (or a named `step`), exposes existing `controls` with exact sliders, optional one-click `presets`, and a smooth `sweep` toggle.
* **Honesty & packaging**: every `demo` MUST include a non-empty `caveat` shown as an amber `Simulated in CAD` card (and printed in `ASSEMBLY.md`). `tools/buildpack_assembly.mjs` resolves every expression into plain numbers under `assembly.json["x-demo"]` (100% valid under buildpack 0.1.0), and `js/core/imported.js` sanitizes and range-clamps it on open so offline `.buildpack.zip` files run the same Demo tab.
* **Tests**: `test/demo.test.mjs` (CAD mass properties, lossless energy conservation < 2%, step-size convergence, weak-pull/steep-angle positive controls, multi-top collision, buildpack `x-demo` round-trip + hostile input rejection) and `test/browser_demo.mjs` (1440, 820, 390, 288 px with real Launch + multi-top battle + hidden Demo tab check on non-demo projects).

## 4. Motion model (`anim.js`)

Pure functions, no three.js, so they run in node and in the tests.

1. **Poses** are `{p: [x,y,z], q: [x,y,z,w]}`; `poseMul`, `poseApply`, `poseLerp` (lerp + slerp). Named poses are built from their chain.
2. **`compile(manifest, {optional, vars, steps, initial})`** walks the steps (default: the assembly's; `steps` selects another list, such as
   the disassembly), assigns `t0/t1`, and builds a motion track per instance and per group. With `initial = endState(assemblyTimeline)` the
   timeline starts from that state: parts not on the model are never shown and their moves dropped, a step left with nothing to do is
   skipped, untouched parts are `idle` (shown at their initial pose), groups start from their initial pose.
3. **`evalState(tl, T)`** returns for every instance `{visible, phase: future|placed|gone|absent, pose, active}`, every group's pose and
   every op's state (bit tip position, depth reached, label).
4. **Camera:** pure functions `focusBounds`, `planStepCamera` and `cameraAt` in `anim.js` (node-tested). Each step frames its `focus` instances at start, mid and end of the step; between steps the azimuth takes the short way
   round. Orbiting by hand turns Auto camera off. **Following (Dec 21):** when the focus parts travel far inside one step (the bezel lifted
   out of the stand, carried off, turned over) one fixed view either leaves them behind or zooms out until they are tiny, so such a step
   follows them: the view is sized for ONE pose (using the narrower of horizontal and vertical FOV for phone aspect ratios) and its target tracks the parts, eased in from the previous step's `endTarget` over the opening glide so step boundaries never jump. It switches on by itself when the focus centre moves more than max(120 mm, 0.6 x the focus radius); a step can
   force it with `camera.follow: true` or switch it off with `false`. List the parts that MOVE in `focus`, not the ones left behind.
5. **Rendering is on demand**: a frame is drawn only while something moves (playback, orbit damping, a slider), so an idle page uses no GPU.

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

The intersections run in-process with the `manifold3d` Python package (the library behind OpenSCAD's `--backend=manifold`), about 15 ms
a pair; each containment check also moves its biggest part 5 mm and must then fail (positive control). Without `manifold3d`, or if it
refuses a mesh, that check falls back to an OpenSCAD intersection with a warning. Results are reused while nothing they depend on changed:
the include/use/import closure of every design file, the check code, `CHECKS_VERSION`, the OpenSCAD and Manifold versions, and each part's
mesh. `--recheck` forces a run (24 s for the Fresnel project); `--no-checks` skips them when you only edit step text.

---

Other flags: `--init` (write a starter `viewer.json` + `export_parts.scad`; never overwrites), `--plates-only` (plates view with no spec at
all), `--bundle OUT` (copy the app and the data into one static folder).

---

## 6. Adding a project

Read `tools/viewer/AGENTS.md`; it is the checklist. In short:

1. Have a working project (`build.conf`, SCAD with an assembly module, packaged 3MFs from `tools/pipeline.sh`).
2. `python3 tools/build_viewer.py projects/<p> --plates-only` gives the Plates and Checks views with no spec.
3. `python3 tools/build_viewer.py projects/<p> --init` writes `viewer/viewer.json` and `viewer/export_parts.scad` with one instance and
   one step per part. Fill in `inst(vp, vk)` branches (parts **in their assembled pose**, not print orientation) and `VIEWERPARAM` echoes.
4. Refine the steps (one action each, imperative title, `verified` / `notVerified`), add poses, controls and post-print steps.
5. Build until every gate is green, `tools/viewer.sh <p>`, step through both views, commit the spec and `exports/viewer/`.

The template (`templates/new-project/viewer/README.md`) repeats this.

---

## 7. Tests

```bash
VIEWER_DATA=projects/<p>/exports/viewer node --test tools/viewer/test/viewer.test.mjs tools/viewer/test/frontend.test.mjs   # node >= 20
```

40 tests, all on the real exported data (no mocks): pose/quaternion maths and easing; the expression grammar, including rejected
injections (`alert(1)`, `a.b`, `constructor`, `__proto__`, `process.exit()`); drill and callout ops (tip position at the start, at the
surface and at full depth, `repeat`, unknown op type); the bundle matches the sources (`dist/BUILD.json` hash) and `app.js.gz` unpacks to
`app.js`; `index.json` format 2 and every `.gz` twin equals its plain file; per mode: every plate object inside the bed, every pack record
parses with quantisation error < 0.01 mm and volume within 0.5 % of the manifest, the streaming reader gives the same meshes at any chunk
size and rejects a truncated pack, manifest references resolve, gates pass, packs are in first-use order, timeline contiguous, optional
steps droppable, CAD-pose parts end at their CAD position, cameras valid, the `stand` and `flipped` chains match the hand-written
`tilt_frame` maths, a control moves the pose, drill ops reach full depth; per mode with a disassembly: contiguous, starts at the assembly's end state and removes every part, the reversal invariant with a positive control, optional steps left out are not taken apart.

A positive control was run: editing a js source without re-bundling makes the bundle test fail.

The built site (live shape, open from home, offline, Share): `test/browser_site.mjs` after `npm run build` in `site/`.
Phone speed and memory: `test/phone_bench.mjs` (8.1).
Opening files (tickets B1 / B2): `tools/viewer/test/imported.test.mjs` (an opened package plays like the viewer data), and two browser
runs that need `CHROME_PATH` and `PUPPETEER`: `test/browser_import.mjs` (every import and conformance fixture through the worker,
deadline, cancel) and `test/browser_csp.mjs` (the strict page: open, My files, printer picker, markup strings stay text, refusals,
`?data=` at another site blocked; screenshots with a folder argument).

---

## 8. Performance

Measured on the Fresnel project, mode A. "Modelled" = bytes and round trips through Chrome's Slow 4G preset (≈ 180 KB/s, 562.5 ms
round trip); no browser was available in the build environment, so no real throttled timings or screenshots were taken.

| | Before (Dec 17) | After (Dec 18) | How |
|---|---|---|---|
| Requests before step 1 | 59 | 7 | measured (file list) |
| Bytes before step 1 | ≈ 2.89 MB | 247,001 B | measured |
| Bytes for the whole assembly of one mode | ≈ 2.89 MB | 508,849 B | measured |
| App code | three.js 2.13 MB + OrbitControls 41 KB + app 80 KB, unminified, 9 modules | one file, 165,542 B gzip (639,042 B unpacked) | measured |
| Header and step list visible | ≈ 16 s | ≈ 2.8 s | modelled |
| Step 1 drawn | ≈ 16 s | ≈ 4.2 s | modelled |
| Whole mode loaded (budget ≤ 6 s) | ≈ 16 s | ≈ 5.6 s | modelled, met |
| Parse of the mode's assembly pack | 113 ms | 3.9 ms (≈ 16 ms at 4× CPU slowdown) | measured in node |
| Idle GPU use | continuous redraw | none (render on demand) | by construction |

Two budgets from the TODO are **not** met in the model: header ≤ 1.0 s and step 1 ≤ 2.5 s. On Slow 4G every round trip costs 562.5 ms and
the chain html → app → index → manifest → pack is five sequential round trips (≥ 2.8 s) before any byte size matters. Getting closer
would need the HTML to start the index and manifest fetches itself, or inlining them; not done yet. Warm reloads read meshes from the
Cache API, but that and mode switching were not timed.

### 8.1 Opened files on a phone (Dec 22)

`test/phone_bench.mjs` (needs `CHROME_PATH`, `PUPPETEER`; run it with nothing else running) opens generated files on a 390 x 844 touch page
in desktop Chrome with the page thread slowed 4x. Chrome does not slow the reading worker, so a real phone is slower than these numbers.

| File | On screen, before | after | Peak extra memory, before | after |
|---|---|---|---|---|
| STL, 200 k triangles, 9.6 MB | 0.90 s | 0.66 s | 91 MB | 25 MB |
| STL, 1 M triangles, 47.7 MB | 2.19 s | 0.82 s | 304 MB | 108 MB |
| 3MF, 500 k triangles, 4 MB | 1.72 s | 1.10 s | 199 MB | 116 MB |
| 3MF, 60 copies of one part | 1.40 s | 0.58 s | 74 MB | 35 MB |

How: the picked File goes to the worker unread, so the page never holds its bytes; the reader uses typed hash tables and a quick path for
plain `<vertex>` / `<triangle>` runs (anything unusual falls back to the strict parser); the worker ends after each file; copies of a part share
one mesh and carry a matrix (`inst.m`); opening a file frees the last one (`clearMeshes`, `disposeGeometry`). While a model the device cannot
turn at about 30 frames a second is moving, the stage draws fewer pixels and no outlines (`draftMode`), and the full picture returns when it stops.
The address names what is open (`?file=` in this browser's My files, `?sample=`), so a page the phone dropped in the background comes back.

### 8.2 Sample shapes

`tools/viewer/samples/`: Dune Sphere, Helix Vase, Moon Garden. `?sample=<id>` opens one by an id in `samples.json`, never by a URL. They are made by
`make_samples.mjs` (`--pictures` also makes the site's pictures). Closed meshes from formulas; never printed, so do not say they were.

### 8.3 Does it fit the printer? (Dec 22)

`js/core/fit.js` (pure, node-tested) compares every object of an opened file with the printer the person picked, else the one the file names. Answers:
fits as placed (with the space left on the tightest side), fits when turned by N degrees, fits only on another side, or does not fit (which dimension,
by how much, and the largest scale that would). It uses the real outline, so a diagonal part counts; a round bed is judged by the circle around the part.
For several objects it also says when each fits but the arrangement does not. It judges size only: no brim, supports or strength.
The answer is in the details panel, the File page, the phone's bottom bar ("Does not fit") and one message on opening.
Plates stay laid out for the printer the file names; an STL is put in the middle of the picked bed.

The list: `printers_known.json` (236 machines, 26 makers, sizes from the machine profiles of Bambu Studio and OrcaSlicer, read Dec 22 2026) merged with
`printers/*.conf` by `bundle.sh` into `printers.json`; a `.conf` wins. The profile size is what the slicer lets you use, so it can be a few mm less
than the maker advertises (X1 Carbon: 250 mm high, not 256). Correct or add a machine in `printers_known.json`.

### 8.4 Inside another page, installed, offline (Dec 22)

`?sample=<id>&embed=1` shows the model alone, for the site's own home page only (`frame-ancestors 'self'`): it makes one slow turn (none with reduced
motion) and tells the parent where the shape is. The frame takes no touches: `js/site.js` lays an oval over the shape; a drag that starts on it turns the
shape every way (posted as `{turn: [az, el]}`), a drag anywhere else scrolls the page. `js/site.js` is the site pages' script (live shape, open a file
from the home page, install button). `js/workers/sw.js` is the service worker: network first, the kept copy only without a connection, and the target
of Android's Share (`POST /viewer/share/`): the file goes into My files and opens; `&new=1` marks a file nobody has read yet, removed again if it cannot be read.
`site/scripts/sync-viewer.mjs` writes `/sw.js` with the list of files to keep.

## 9. Layout

| Width | Layout |
|---|---|
| ≥ 1100 px (desktop) | three columns: steps (300 px) · model · details (340 px); tabs in the header |
| 700–1100 px (tablet) | the step list becomes a drawer opened from the Steps button (closes with Esc or a tap outside); details stay on the right |
| < 700 px wide or < 480 px high (phone, either way up) | the model gets the screen. One bar at the bottom: the size and number of objects on the left (tap or pull up for the details sheet, which lies over the model), Fit and Tools on the right. Tools is a labelled grid with everything else, My files and Help too. One opened model has no tabs, step list or timeline (`body.lone`), and one single object no Hide, X-ray or Explode |

With reduced motion turned on, animations, transitions and camera glides are switched off. The "CAD only" badge is in the header from 860 px up
and in the footer of every step card.

Look: a blueprint drafting sheet (Hallmark's Blueprint theme): prussian-blue ground, white line, square keylines instead of cards, Chakra
Petch heads over IBM Plex Sans, IBM Plex Mono only for measurements and step numbers. The timeline is drawn as a dimension string, one
tick per step. Amber marks work after printing, design findings and tight plate margins. The system and its rules are in
`tools/viewer/DESIGN.md`; the 3D colours are CSS tokens too (`--3d-*`).

## 10. Known limits

* Phones: checked in an emulated touch page in Chrome only. The owner opened the first phone version on an Android phone (fast, but too cluttered); not opened on an iPhone or in Safari. Install and Android's Share were tested against the service worker, not from a real share sheet.

* The disassembly of a step is its assembly played backwards; anything that cannot simply be reversed (a part that was hidden after use, a step with drilling) needs an authored step or is left out.
* Rigid bodies only: no snap flex, no screw threads, no wire. Hardware is shown as simple solids.
* Drilling is drawn, not cut: the bit and a hole marker, not a boolean on the mesh.
* Assembly poses cannot be inferred from a model: each new project still needs a spec (`--init` scaffolds it; Plates work with none).
* Derived poses are derived from pockets; where the CAD never places a part, the pose is an illustration, flagged as such.
* Print simulation is a clip plane at the layer height, not a slicer toolpath.
* Everything is CAD-verified, nothing is print-tested.
* Needs WebGL 2, ES modules and `DecompressionStream` (Safari 16.4+). ≈ 1.8 MB of mesh data in total for the Fresnel project's two modes.
