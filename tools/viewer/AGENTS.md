# tools/viewer/AGENTS.md: working on the web viewer, and making a model show up in it

Read this before you touch `tools/viewer/`, `tools/build_viewer.py` or any `projects/<p>/viewer/`. The user-facing reference is
`docs/VIEWER.md`; the shape of a spec is `tools/viewer/schema/viewer.schema.json` (editors complete it from the `$schema` line).

## 1. The contract in one paragraph

A project describes its assembly **once**, in `projects/<p>/viewer/viewer.json` (parts, instances, groups, poses, steps, post-print
operations, sliders, checks) plus `viewer/export_parts.scad` (exports any instance in its assembled position). `tools/build_viewer.py`
turns that, the design's SCAD and the packaged 3MFs into `projects/<p>/exports/viewer/`: mesh packs, manifests, plates, gates, and an
`ASSEMBLY.md` with the same steps as text. The engine in `tools/viewer/` is generic: **no project name, part name or dimension may
appear in `tools/viewer/`**. If the engine needs to know something about a project, add a spec key, document it in the schema and in
docs/VIEWER.md section 3, and validate it in `validate_spec`.

## 2. Make a new model show up (checklist)

1. The project builds: `tools/pipeline.sh projects/<p>` is green and `exports/<mode>/*.3mf` exist.
2. Plates only, zero effort: `python3 tools/build_viewer.py projects/<p> --plates-only`. Without a `viewer.json` the builder writes a
   plates-only spec (`"auto": true`) and the viewer opens on the Print plates view.
3. Assembly: `python3 tools/build_viewer.py projects/<p> --init` writes starter `viewer/viewer.json` and `viewer/export_parts.scad`
   (never overwrites). Then:
   - In `export_parts.scad`, one `if (p == "<vp>")` branch per kind of part, placed **as assembled** (not in print orientation).
     Echo every number the spec uses: `echo(str("VIEWERPARAM ", "name", "=", value));`. The builder fails on an unknown name.
   - In `viewer.json`: every part (title, `printed|hardware`, colour, one-line role), every instance, groups, one step per action.
   - Start with CAD-pose instances and one step each. Add derived parts (pins, keys, nuts the design never places) later, each with a
     `derived_checks` entry **and** a positive control.
4. `python3 tools/build_viewer.py projects/<p>` until every gate says PASS (or KNOWN with a written reason). `--no-checks` while you
   only edit text; never commit without the checks.
5. `tools/pipeline.sh projects/<p> viewer` (build + node tests), then `tools/viewer.sh <p>` and click through both views.
6. Commit `viewer/` and `exports/viewer/` together with the design change that caused them.

## 3. Writing steps people can follow

* One action per step. Imperative title ("Press the four keys into the rear ring"), one or two plain sentences of text.
* Every step that a print or a force test would settle gets `notVerified`. `verified` only for what a CAD check actually proved,
  naming the check. `warn` for a design finding. The viewer must never imply a print or fit test.
* `src` points at the doc the step comes from.
* **Work on printed parts** (drilling, tapping, gluing, adding a bought part afterwards) goes in a stage with `"kind": "post_print"`
  (shown amber, "after printing"). Drilling is an op, so the drill animates and the card lists bit, depth and count:
  ```jsonc
  "ops": [{ "type": "drill", "group": "bezel", "repeat": { "k": [0, 1, 2, 3] },
            "at": ["r * cos(90 * k)", "r * sin(90 * k)", "top_z"], "axis": [0, 0, -1],
            "dia": "pilot_d", "depth": "drill_depth", "surface": "jig_h",
            "t": ["0.05 + 0.24 * k", "0.25 + 0.24 * k"], "label": "Ø{pilot_d} mm, {drill_depth} mm deep" }]
  ```
  `at` is where the bit starts cutting measured back along `axis`; `surface` is how far along the axis the part's face is (the hole
  is drawn from there); `depth` is how far the tip goes. Labels take `{expr}`. A part added after printing is an ordinary instance
  moved in a `post_print` step; a note pinned to the model is `{ "type": "callout", "at": [...], "text": "..." }`.
* **Disassembly** (`"disassembly": { "steps": [...] }`, docs/VIEWER.md 3.5). Write it after the assembly is right. Reversible steps are one
  line each: `{ "id": "d_x", "stage": "...", "undo": "<assembly step id>", "title": "Take X out", "text": "..." }`; the builder reverses the
  moves, so the part leaves along the path it came in on. List the steps in the order a person would really take it apart (usually the
  assembly order backwards, but a part that is in the way may force another order: check the clearance). Things that were never a move
  (turning the model over, setting a sub-assembly aside) are authored steps with `moves` and their own `camera`. Steps you cannot undo
  (tools and jigs that were hidden afterwards, drilling) simply have no disassembly step. Use `modes` only on authored steps; `undo` refs
  that do not exist in a mode, or whose parts are not on the model at the end (optional steps off), are skipped. Use `undo: [a, b]` to
  take two assembly steps out in one step.
* Sliders: a `controls` entry drives one pose variable (e.g. a tilt angle). `live_in` = steps where it acts in place; elsewhere it
  first jumps to the end of `seek`.

## 4. Code map

```
index.html                 page shell + loader (dist/app.js.gz -> dist/app.js -> js/ with ?dev)
css/viewer.css             all styles; CSS variables at the top; 3 layouts: >1100 px, 700-1100 px (drawer), <700 px (phone)
js/main.js                 controller: state S, boot, modes, views, playback, keyboard, URL hash
js/stage.js                renderer + camera + controls; renders ON DEMAND (request()), glides the camera
js/anim.js                 PURE (node-tested): poses, timeline compile/evalState, group poses, ops (expandOps, drillTip, opsAt)
js/core/expr.js            PURE: the safe expression language (mirror: expr_eval in tools/build_viewer.py)
js/core/pack.js            PURE: VPK1 mesh pack reader (whole or streamed)
js/core/data.js            fetch + Cache API (keyed by the data build id) + gunzip + mesh registry
js/core/dom.js             h() element builder, fmt(), inline SVG icons
js/views/assembly.js       3D for the assembly: instances, groups, ghosts/x-ray/explode/section, drill animation, picking
js/views/plates.js         3D for plates: 3MF transforms, layer clip, picking
js/ui/shell.js             loading overlay, progress line, toasts, toolbar + popovers, drawer, dock
js/ui/assembly.js          step list, timeline dock, step card (controls, drilling, parts, notes)
js/ui/plates.js            package list, plate chips, layer dock, plate stats
js/ui/checks.js            Checks page
dist/                      GENERATED bundle: run tools/viewer/bundle.sh after any change in js/ (a test fails if it is stale)
schema/viewer.schema.json  the spec's shape
test/viewer.test.mjs       node tests: pure modules + the real exported data + bundle freshness
vendor/three/              three.js r0.187 (MIT), unmodified
```

Views draw, `ui/` builds DOM, `core/` fetches and parses; only `main.js` knows all three. Pure modules must stay free of three.js and
the DOM so node can test them.

## 5. Extending the engine

* **New op type** (e.g. `tap`, `glue`): `expandOps` + `opsAt` in `anim.js`, drawing in `views/assembly.js` (`buildOps`/`applyOps`),
  the card in `ui/assembly.js`, the schema (`$defs/op`), the op-type check in `validate_spec`, a node test. Keep it generic.
* **New pose chain entry:** `groupPose` in `anim.js` and the schema `$defs/chainOp`; prove it with a test against the design's own
  transform (see the `poses:` test).
* **A new timeline** (another sequence like the disassembly): `compile(man, { steps, initial })` already takes any step list and a start
  state; add the list to the spec, the schema and `validate_spec`, the manifest, a tab in `index.html`, and `setSequence` in `views/assembly.js`.
* **New spec key:** schema + `validate_spec` + docs/VIEWER.md section 3 + manifest (written by `main()` in build_viewer.py).

## 6. Rules that keep it fast (docs/VIEWER.md "Performance" has the numbers)

* Render on demand: call `stage.request()` after a change; `onFrame` returns true only while something moves. Nothing renders idle.
* No allocation per frame in `applyObj`/`frame`; no `computeVertexNormals` (flat shading) and no `EdgesGeometry` at runtime (the
  builder writes crease edges into the pack).
* Data goes in the packs: one gzip stream per mode for the assembly (in first-use order, so step 1 shows early) and one lazy one for
  the plates. Do not add per-part files or per-part requests.
* Keep the JSON small: the builder writes `.json` + `.json.gz`; the page reads the `.gz`.
* After editing js/: `tools/viewer/bundle.sh` (ESBUILD=/path/to/esbuild, or it uses `npx esbuild@0.25.12`), then the node tests.

## 7. Verify before you say done

```bash
python3 tools/build_viewer.py projects/<p>                        # all gates PASS (KNOWN needs a reason)
tools/viewer/bundle.sh                                             # only if js/ changed
VIEWER_DATA=projects/<p>/exports/viewer node --test tools/viewer/test/
tools/selftest.sh                                                  # if anything under tools/ changed
```

Report what was verified (gates, tests, byte counts) and what was not (no browser run, no throttled timing, nothing printed).
