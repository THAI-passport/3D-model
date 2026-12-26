# LEARNED.md — skills and tricks that worked in this repo

Short, reusable lessons from real work here (OpenSCAD parts for a Bambu Lab A2L, PETG). Each one cost time once.
Read this with `AGENTS.md` before a new part. Add to it when something non-obvious works or fails, with the date.

## What not to do (Dec 20)
The Fresnel project's mistakes, each with what it cost and the rule that replaced it: `projects/fresnel-300mm-bezel/docs/LESSONS_LEARNED.md`.
In short: do not size parts to fill the bed; do not hard-cap plate hours (total hours is the goal, 7 h per plate is soft); do not trust a
bought part's nominal size or an uncalibrated time model; fasten every ring piece the same way; no teardrop holes for screws; no square lips;
one part set with options, not two versions; never repack or overwrite what the owner printed or saved.

## Print time (Dec 17)
- **Calibrate against a real Studio slice; never trust the volumetric model alone.** At 8 mm³/s the model was within 15 % (factor 1.05);
  at 12 mm³/s it read ~30 % low. A faster flow cap makes the fixed costs (acceleration, outer-wall speed, travel) weigh more, so a
  factor fitted at one flow does not carry to another. Re-fit after any change in flow, profile or printer.
- **Fit two numbers, not one:** `Studio h = k x model + setup x plates` (`tools/time_calib.py`). With one factor, a 24-minute plate
  holding one small part was 37 % off; with the setup term (0.18 h per plate) every plate fell within 8 %. A plate with a single tiny
  part is the best measurement of per-plate overhead you will ever get: keep it in the data.
- **Keep every slice as a block in `verify/studio_slices.txt`** (settings line + `h:mm  part:count ...` per plate). When a part changed
  after a slice, add `rebuild=part defines=x=old` so the old geometry is rebuilt as sliced. A parameter switch that rebuilds the old
  version (`cover_latch_n=0`) keeps old calibration data valid.
- **Read plate contents from the 3MF, not memory:** `Metadata/model_settings.config` lists each plate's objects in order.
- **Total hours is the objective, and packing barely moves it.** Hours ≈ plastic volume / flow + 0.18 h per plate. Repacking 6 plates
  into 5 saves one setup (~11 min), nothing more. A per-plate cap only adds plates. Real savings come from volume
  (infill, walls, solid parts, geometry), or from flow if the filament can take it.
- **Same plate count → even out the hours** (lower a cap until the count would rise). Total unchanged, but no 11 h + 2 h pairs, which
  matters when nothing may print after 20:00.

## Plate packing
- **Design modular, then pack (owner, Dec 20).** Making a part as big as the bed allows looks efficient and is not: the Fresnel v2 half
  rings (282 mm square footprint, 75 % of the A2L bed) each took a plate of their own, the gaps inside the ring could hold only small
  parts, and the owner had to print two half-ring plates. Cut into quarters (233 x 62 mm, identical, keyed at the seams) all 8 ring pieces
  fit ONE plate with springs and keys around them (`a2l_bezel.3mf`: 6.2 h + 5.8 h). Arcs and bars stack; a bed-sized disc or ring cannot
  share. Ask "how many of these fit one plate?" before fixing a part's size. `stlcheck --big` now flags parts over 40 % of the bed.
- First-fit + "hug the walls" scoring packs tightly but looks messy (parts in corners, odd angles, empty middle). Do a **tidy pass**
  per plate after the plate contents are fixed: largest part first in a corner, every next part where the group's bounding box grows
  least, square angles (0/90) first, then 45, then 15 deg, else keep the packed layout. Then **centre the group** on the bed. The first
  version placed the first part in the bed centre, which left no room for the second big part: start from a corner, centre at the end.
- Ring halves need free-angle nesting (two half-rings share a plate only nested); the tidy pass falls back to the packed layout there.
- Packing is slow (~6 min per section at 1 deg steps with 6 orderings and the balance search). Pack a section once per run and reuse it
  for packages that repeat it (`bezel_only` = first section of `print_a2l`): give them the same margin/gap/step.
- A layout preview must show the same positions as the 3MF. If the 3MF centres the group, centre it before drawing.

## Gates and checks
- **OpenSCAD writes no file for an empty result.** A check that reads the output must `rm -f` it first, or it reports the previous
  run's volume (run_interference.sh did, until Dec 17).
- **Every gate gets a positive control** that must fail: an overlap the interference check must see, a thin pad the strength check
  must reject, a corner-hugging layout the centring test must flag. An empty / passing result means nothing without one.
- Coplanar contact gives ~0 mm³ intersections: treat |vol| < 1 mm³ as contact.
- Sweep any sliding or snapping motion in steps (`zz`, `tw`) and look at the volume at each step: it shows where a snap nose rides
  over a rim (intentional) and where it is home with play (must be empty).

## Design
- **A sun block / light cover must have no through-slit.** Light through a slit is still focused by the lens; ~0.1 W in a 1 mm spot
  burns. Put flexures and snap arms outside the disc.
- Snap arms: in-plane (XY) arcs extruded along Z, so they flex along the layers. Strain ≈ 1.5·t·y/L²; keep under 2.5 % for PETG.
  Two diametric latches hold a disc that sits flat on a face (it cannot rock about the latch axis).
- Check strength across layers separately (~20 MPa PETG in Z vs ~45 MPa in XY, assumed) and count only the perimeters the 3MF prints.
- Hand calcs go in `verify/*.py` with a gate and a positive control, run by `verify/run_all.sh`, so a later edit cannot silently break them.

- **Before designing a new part, check whether an existing one turned over does the job** (Dec 18): the rear lens cover is the front
  cover printed twice, because the rear bore matches the front window and cover + bezel is the same thickness from either side.
  One STL, the same verified latch, and no change to rings that were already printed. Test it with its own interference set.
- Re-exporting unchanged parts on another OpenSCAD build changes the STL bytes (tessellation, ±0.2 mm³). Do not commit that churn
  for parts the owner already printed; compare volume and bbox, then restore them.

## Shell / tooling
- zsh does not word-split `$var`: a loop over a space-separated part list must run under `bash -c` (or use arrays).
- When editing a file with string splices in Python, compute indexes **after** earlier replacements; an index taken before a doc edit
  cut a function in half (time_calib.py, Dec 17). Prefer exact `replace` with a `count == 1` assert.
- A long pipeline (`tools/pipeline.sh`, ~1 h for 2 modes x 6 packages) runs in the background; write its log to the scratchpad and
  end with `echo "exit $?"` so the result is unambiguous.

## Web viewer (three.js, Dec 19)
- **Disassembly is the assembly played backwards, so derive it, do not retype it.** Reverse each move (`from` -> keys, `t` -> `1 - t`, window
  `[a, b]` -> `[1 - b, 1 - a]`, targets reversed, hide when done); with a symmetric easing the poses match exactly, and one node test proves it
  (plus a positive control: damage an assembly key and the test must fail). Start the second timeline from `endState` of the first so optional
  steps that were off and parts that were hidden afterwards need no special cases.
- When a timeline starts from a given state, **a group's pose before its first motion is the state's pose, not the group's rest pose**; and a
  part with no motion in the timeline is still on the model (idle), not absent.
- `THREE.Matrix4.set` takes **16** arguments; passing 12 gives NaN matrices and an empty scene with no error. Test for non-finite poses.
- Vendored three.js has `OrbitControls` at `three/addons/OrbitControls.js` (flat folder), not `controls/`.
- `el.replaceChildren(a, null)` inserts the text "null": `.filter(Boolean)` the list first.
- ES modules and `fetch` need HTTP; `file://` fails. `tools/viewer.sh` serves the repo root. Edited modules stay cached in the in-app
  browser until `fetch(url, {cache: 'reload'})` and a reload.
- The in-app browser pane throttles `requestAnimationFrame` to ~2 fps; that is not the app's speed (render ~2 ms). Check frame cost with
  `performance.now()` around `render()`, not by watching the animation there.
- 3MF object transform is the row-vector form `v' = v·M + t` (`m[0..8]` = M, `m[9..11]` = t); Bambu plates sit on a grid, so a plate-local
  position needs the grid origin removed. Verify with real vertices against the plate bbox, never with the bbox alone.
- `node --test <directory>` fails on node 24; pass the test **file** path.
- Fit a camera to a bounding sphere with the narrower of the vertical and horizontal FOV, or the part clips in a narrow pane.
- A destructive option (`--bundle`) must refuse any directory that does not carry the tool's own marker file.

## Web viewer (Dec 18)
- **OpenSCAD ranges with `a > b` count backwards.** `[a : a-1]` is not empty, it is `[a, a-1]`; a recursive `substr` built on it never
  ended. Guard it (`b <= a ? "" : ...`) wherever a count can be zero.
- **An expression evaluator must not look names up with `name in obj` or `obj[name]`.** `constructor`, `toString` and `__proto__` come
  from the prototype and resolve to functions. Use `Object.hasOwn` (JS) for functions, constants and variables, and test the attack
  strings (`constructor(1)`, `__proto__`, `a.b`) alongside the good ones.
- **Bundle before you trust a change.** esbuild caught a duplicate `const` in a nested scope that would have been a SyntaxError on the
  page. A test compares `dist/BUILD.json` with a hash of `js/`, so a commit with a stale bundle fails; re-run `tools/viewer/bundle.sh`.
- **On a slow link, round trips beat bytes.** Chrome's Slow 4G costs 562.5 ms per round trip; html -> app -> index -> manifest -> first mesh is
  five sequential trips (2.8 s) before size matters. Count the chain before shrinking files, and start independent fetches early.
- **Order a mesh pack by first use** and parse records as they stream in: step 1 needed 2 of 46 meshes, so it can draw after ~33 KB.
- **Content-hash mesh ids** (`sha12`) make identical shapes in plates, modes and the assembly share one record and one GPU buffer.

## Fresnel v3: quarters and printed fasteners (Dec 19)
- **A segment mask must be a sector, not a chord.** `seg_mask` drew the arc's points only; for 180 deg halves the chord runs through the
  centre, so it worked by luck. For quarters the mask was only the circular segment outside the chord, which cut away both ends of the
  quarter (about 4 deg each). Add the centre point.
- **A render that stops on an assert writes no file, and "no file" read as EMPTY.** Two checks had been passing that way: `cover_front` /
  `rcover_rear` with the ribs off (`cover_bump_h = 0` broke the rib assert, so the render aborted since Dec 18), and a tie control whose
  numbers tripped the wedge assert. `run_interference.sh` now greps the log and prints RENDER FAILED, and `run_all.sh` fails on it. A
  positive control is what catches this: a control that comes out EMPTY means the check is broken, not the design.
- **OpenSCAD + Manifold output is not byte-stable** (three runs of the same file gave three different STL files, same volume). Compare
  geometry by volume / bbox / boolean, never by checksum, and restore untouched exports from git instead of re-exporting them.
- **Keep the old generation buildable by part name** when the owner has printed it: `bezel_gen` follows the part name (v2 names build v2),
  so the v2 STLs and 3MFs did not move while the default became v3.
- **A friction joint clamped by a thread loosens itself when the clamped part turns** unless the nut is keyed to the part that turns.
  The v3 pivot puts a flat on the printed stud and a D-hole washer under the knob, so the rubbing faces are washer/post and puck/boss and the
  thread never turns.
- **Printed thread: twist a polar profile.** `linear_extrude(twist = -360 L / p)` of the cross-section r(theta) = profile(-p theta / 360) is an exact
  right-hand helix; cut the nut with the same rod grown by the clearance, placed in the same frame, so the two helices line up in the checks.
- **A horizontal bolt hole in a bracket can be avoided** by a socket the bolt's anchor plugs into: the diamond socket prints in the bracket
  (45 deg roof), the round thread prints standing in its own small part.
- **Swapping plate size = swapping the printer conf, not the project.** `USE_PRINTER=bambu_p2s tools/pipeline.sh projects/<p> package` (plus an optional
  `AUTOPACK_bambu_p2s` part set in build.conf) writes to `exports/<mode>/p2s/`. Packing the same bezel set: A2L 330x320 = 1 plate (8.6 h, core only), P2S
  256x256 = 2 plates (8.9 h); with the pivot kit and spares both are 2 plates, 12.0 h. Plate count is what changes between beds, hours barely do.
  zsh does not word-split unquoted variables: build argument lists as arrays (`ARGS+=(...)`, `"${ARGS[@]}"`) in shell snippets.

## Overhang lips and slicer feedback (Dec 20)
- A 2 mm cantilever gate is not what Studio checks: it called a **0.9 mm** square step a "floating cantilever". The scan's "reach" is about the
  step minus one layer's 45 deg growth (0.8 mm step -> 0.5 reported at 0.25 mm resolution), so a threshold on reach alone hides the size that matters;
  the strict tier reports reach + growth. Studio did not flag a 1.05 mm notch roof in the same file, so its rule is not size alone.
- Parts that print **upside down** (the brackets) turn every "good" detail over: a teardrop's tip pointed at the bed and a bump's square top end
  became the underside. Check details in the print frame, not the assembly frame.
- Lips that face an enclosed hole (round-hole crowns, bridged counterbores, nut pockets) are the bridging conventions; separating "outside skin"
  (empty pixels connected to the border) from enclosed holes keeps the strict tier from flagging every bridged pocket.
- A `cube([300, 20, 5])` fits a 256 mm bed at 45 deg: a positive control for "does not fit" must not fit at any rotation.
- One calibration per printer: a single "last block wins" calibration file let a P2S slice overwrite the A2L factor.
- Comparing re-exported STLs by volume + bbox misses a mirrored hole (same volume, same bbox): list the parts a change touches instead.
- `build_viewer.py --no-checks` writes manifests without `checks`, and the viewer tests then fail: rebuild the meshes with the gates, or only the plates (`--plates-only`).
- Headless slicing works with plain `BambuStudio --slice 0 --outputdir d x.3mf` (the segfault is `--load-settings`); grams and the gcode header settings are trustworthy, its hours ran ~1.9x the calibrated model on a PETG plate: ask for a Studio slice before quoting hours.
- `declare -A` does not exist in macOS bash 3.2: it made `pipeline.sh package` exit non-zero (selftest 5a/5b failed on the Mac); count with awk instead.
- A printer id can stand for a filament as well as a machine: `printers/bambu_a2l_pla.conf` (same bed, PLA template with gyroid 25 %) + `AUTOPACK_<id>` + `PRINT_PROFILE_<id>` in build.conf; the printer confs must stay full copies, tools read them without `source`.

## Interactive instructions and what to decide earlier (Dec 21)
Viewer-specific rules are in `tools/viewer/AGENTS.md` section 3 ("Lessons from the Fresnel viewer"). The design-level ones:
- **Drop a dead feature everywhere at once.** The focal rail was an option that was off by default, yet it stayed in the instructions
  (struck-through steps), the checks and the viewer spec, and the full checks failed when the default flipped. When the owner says a
  feature is not wanted: delete it from the viewer spec, steps, checks and text in one change; keep CAD options only if they cost nothing.
- **Decide what is carried or moved and let the instructions show it.** Taking the finished bezel out of the stand to fit the covers
  shows that the bezel and cover come apart and can be carried, but it moves the biggest object in the model. Either keep it and make
  the camera follow it, or fit the cover in place and show carrying as its own step. Choose on purpose, before writing the steps.
- **One package, two views.** A build package holds the whole device with its instructions AND the plates to print; the viewer's tabs
  choose what to show. Do not make a separate file per view.
- **Reprints: the quick fix plate goes first, and what the owner already holds is not reprinted.** Ask what survived a failed plate
  before packing (the washers and tie wedges did); never put the longest plate first (see the project's LESSONS_LEARNED.md).
- **A viewer is a tool, so test it as one.** Select one part and hide it; undo and redo; jump from a part to its other steps; play the
  step that moves the biggest object. Each of those found a bug in the first version.

## 3MF writer and packer (Dec 21)
- **Studio's "1 non-manifold edge, reversed faces" came from our own 3MF writer.** `tools/make3mf.py` welds vertices to 1e-4 mm; a sliver
  triangle then names one vertex twice. Our watertight gate (`open_edges = 0` on the STL) passed because the STL was fine. `load_objs` now
  drops those triangles, and the check that would have caught it is: every object in the finished 3MF has each directed edge exactly once
  (15 of 41 objects failed before, 0 after). Check the 3MF, not only the STL.
- **Packing took about 7 minutes because the nesting ran on one thread.** 1 degree rotation steps x 6 orderings x 66 placements = 140 000
  full-plate `matchTemplate` calls, 90 % of the run. The angles of one placement now run on a thread pool (OpenCV releases the GIL) and the
  plate image is converted once per placement: 137 s -> 25 s on plate 1, identical layout. For a plate of parts that sit square to the bed
  use `rot_step` 90 in AUTOPACK (a 1 degree step only helps nested arcs).
- **Gate the written file (Dec 21).** `tools/check3mf.py` reads every mesh object of a finished 3MF (both writers' layouts) and fails on a
  triangle that names a vertex twice, a directed edge used twice or with no opposite, negative signed volume, and (`--stl`) a part count or
  total volume that differs from the STLs. The package stage runs it on every 3MF; `tools/test_check3mf.py` (selftest 4c) proves it fails on
  a doubled triangle, a collapsed sliver, a flipped face, a missing face, all faces reversed and a dropped part. On the existing files it
  fails 19 of the Fresnel 3MFs written before commit 66e4d14 and passes `a2l_redo2.3mf`: the same split Studio showed. A flipped whole mesh
  keeps every edge paired, so only the volume sign catches it. The writers log how many triangles the weld dropped instead of refusing.
- **Measure what the packer is for before making it faster.** The 6 orderings x 360 angles decide only which parts share a plate: the tidy
  pass re-lays out every plate from scratch. Both a2l_redo2 sections fit one plate with ordering #1, so the other 5 orderings (50 s of 60 s
  per section) bought nothing. Stopping at the plate-count lower bound took the package from 107 s to 24 s with a byte-identical 3MF
  (UUIDs aside). Running the two sections in parallel processes gained almost nothing (each already fills the cores with its thread pool);
  the persistent section cache makes an unchanged rerun 7.5 s. Compare layouts by hashing the 3MF parts with `p:uuid` stripped.
- **A validator that exits 0 without printing is not a pass.** `tools/buildpack/validate.mjs` decided "am I the main script" by comparing
  `import.meta.url` with `argv[1]`; on macOS `$TMPDIR` is `/var/...`, a symlink to `/private/var/...`, and node reports the real path, so the
  CLI never ran and every package "validated", corrupted or not (selftest check 8). It now compares real paths (`cli.mjs isMain`), and
  `export_buildpack.py` and the selftest also require the validator's own `VALID <file>` line.
- **The first fix for the non-manifold edge was luck, not a fix (Dec 21, same day).** Dropping collapsed triangles after the 1e-4 mm weld
  made `a2l_redo2.3mf` pass, but `complete.3mf`, packed from the same `pivot_puck.stl`, still had 16-20 doubled edges per puck. Two causes:
  (1) welding to a tolerance joins distinct vertices of slivers finer than it and can leave doubled edges, not just collapsed triangles;
  (2) the packer wrote each plate as a float32 STL at plate coordinates (up to ~165 mm from the centre) and the 3MF was rebuilt from that
  file, so whether a sliver survived depended on where the packer happened to put the part. Fixes: `pack_parts.py` writes
  `plate_NN.place.json` (part, rotation, offset) and a copy of each part's STL; `make_bambu_project.py` writes every part from its own STL
  and puts the placement in the 3MF item transform, the way Studio stores a rotated part; vertices are welded at float32 in the part's
  own coordinates (what Studio stores) and only triangles that collapse there are dropped (lens_cover: 40, from OpenSCAD's double-precision
  ASCII STL). Checks added so it cannot slip by again: `check3mf.py` re-runs every test after welding by float32 position (as Studio's
  repair matches edges), `stlcheck.py` fails an STL that is not a 2-manifold at float32 (the old watertight test only compared edge counts
  and passed two cubes sharing an edge), and `test_check3mf.py` packs a bar with a 2e-6 mm sliver and must keep it. Lesson: when a fix
  makes one file pass, run the new gate on **every** file the pipeline writes before calling it fixed, and never rebuild topology from
  coordinates that were rounded on the way.
- **A full package run overwrote the owner's four Studio-saved projects** (`a2l_bezel`, `a2l_kit_first`, `print_a2l`, `print_a2l_next`,
  commit 9686562) with fresh packs; caught by comparing part counts against HEAD before committing, and restored. The package stage now
  keeps any 3MF that carries Studio's plate thumbnails (`Metadata/plate_1.png`, which our writers never write) and says so;
  `OVERWRITE_SAVED=1` replaces it. Before committing regenerated exports, diff part counts and placements against HEAD.

## The real slicer as a gate, and tool drift (Dec 21, later)
- **A stale line in the top document beat a correct line in a lower one.** `docs/BAMBU_3MF.md` found on Dec 20 that plain `--slice 0`
  works headless, but AGENTS.md still said "the Bambu CLI segfaults headless here, so slicing is unverified", and that is what agents read
  and repeated, so Studio's own checks never ran as a gate. When you learn something that contradicts a higher-priority document, fix that
  document in the same commit. Only `--load-settings` crashes;
  `BambuStudio --slice 0 --outputdir <dir> file.3mf` slices a project 3MF in ~12 s and writes `result.json`: per plate the objects with
  their world bounding boxes, `warning_message` (the "floating cantilever" text the owner saw), grams. Re-test a "tool X is broken" note
  with the smallest call before working around it, and write down exactly which flag fails. `tools/studio_slice.py` now runs it on every
  3MF the package stage writes (cached by file hash): it fails on a slice error, a plate or object count that differs, an object Studio
  puts more than 0.1 mm from where the 3MF's item transform puts it, or any warning not `accepted` in `verify/studio_warnings.txt`.
  `tools/test_studio_slice.py` proves it fails on a cantilever and on a transform read transposed (selftest 4e).
- **Studio's bounding box of a turned part is loose.** It turns the object's own axis-aligned box and boxes the 8 corners again; the tight
  box of the turned vertices is up to 16 mm smaller for a 30 deg L-plate. Match tools to the slicer's definition, and keep a control (the
  transposed transform) so a match means the rotation was read.
- **A wall thinner than one extrusion line is a "floating cantilever" to Studio, and no geometric scan sees it.** The focal-rail bracket's
  inner dovetail jaw (between the bore and the slot) had a 0.3 mm root, 0.13 mm at the run-in flare. `overhang_scan.py` passed: nothing
  overhangs. Studio drops regions narrower than a line, so the layers above had nothing under them. Found by slicing clipped copies of the
  part (bisect z, then x/y) and reading the warning each time, about 20 slices. Rule: any wall or jaw >= 2 lines (0.8 mm) at its thinnest,
  asserted in the SCAD (`bracket_jaw_min`). Remember it wherever a slot or pocket runs next to a bore.
- **A tool upgrade turned every passing interference test into a failure.** OpenSCAD snapshot 2026.12.14 prints
  `ERROR: Current top level object is empty.` for an empty result, the result the interference tests want. `run_interference.sh`
  grepped `ERROR:` and reported all 348 EMPTY cases as RENDER FAILED. The design was fine. Match the specific message, and keep controls
  for both outcomes: an overlap that must read non-empty AND a forced assert that must still read RENDER FAILED.
- **One-part 3MFs had no printer in them.** `make3mf.py` writes a plain core 3MF with no `project_settings.config`; Studio then uses its
  default printer and refused the 301 mm lens cover as "no object fully inside the plate". The package stage writes single parts with
  `make_bambu_project.py` too. Found only because the real slicer now runs on every file.
- **Coarse-to-fine angles (packer default since Dec 21):** every 5 deg first, then 1 deg within 5 deg of the 3 best, and the full 1 deg sweep
  when nothing fits on the 5 deg grid (a part that fits only near 32 deg; `test_pack_parts.py` 7 has it, and the first version forgot
  that fallback: the control caught it). Same layouts as the full sweep on every Fresnel section (hash of the placements), 33 s -> 11 s on
  the 7-plate bezel section. `rot=N` in an AUTOPACK section sets that section's step.
- **A 0.01 mm "safety overlap" at the same radius is a mesh defect waiting for a new exporter.** The pivot puck's plain root cylinder ran
  0.01 mm into the thread rod at the thread's major radius with another `$fn`. With the Dec 19 export it passed; OpenSCAD 2026.12's
  double-precision export turned that ring into 8 doubled edges at float32, and the build gate (`stlcheck` NOT MANIFOLD) stopped the run.
  Fix: end the root flush and overlap only inside the smaller solid (a core cylinder under the thread's minor radius). Overlap where one
  solid is clearly inside the other, never along a shared surface.
- **A positive control must undo itself (Dec 21).** Selftest check 3 adds a slab floating 20 mm up to `part_a` to prove the support gate
  fails it, and never took it out. Every later check packaged that broken part for months; they tested only bed size and folder names,
  so none noticed. The new Studio slice gate failed check 5 with "G-code conflicts detected", which looked like a wipe-tower problem
  and was really the floating slab. Rule: a control that breaks a shared fixture restores it (and rebuilds) right after; a new, stricter
  gate that fails an old test is a finding about the test before it is a bug in the gate.

## Viewer and site (Dec 21)
- **`File` has its own `bytes()` method in current Chrome.** A test like `file.bytes ? file.bytes : ...` took every picked file for a
  stored record and every open failed. Test the type (`instanceof Uint8Array`), never a property's presence, on browser objects.
- **`[data-x]` selectors match `<body data-x>` too.** Relabelling tabs with `$$('[data-view=assembly]')` wrote "Model" over the page
  title because `body` carries `data-view`. Scope DOM queries to the element type (`button[data-view]`).
- **JSON inside a `<script type="application/ld+json">` must escape `<`** (replace it with the JSON escape for U+003C), or a title
  holding `</script>` ends the block. Same for any JSON written into HTML.
- **The owner prints PETG** (`printers/bambu_a2l.conf`, `Generic PETG @BBL A2L`). The `a2l_pla` set exists only because PLA was on the
  printer once (Dec 20); never treat it as the default or change it without being asked.
- **"The checks take 30 minutes" was never measured.** It was written as the reason to cache the viewer checks; timed on Dec 21 the
  whole `build_viewer.py --recheck` took 55 s (18 s reading plates, 37 s of OpenSCAD intersections). Time a step before writing down how
  long it takes, and before building machinery around that number. The cache stays, but its key had gaps: it skipped `lib/printlib.scad`
  and other included files, the check code itself and the OpenSCAD version, and keyed parts on volume rounded to 0.1 mm3 (a change that
  keeps the volume kept stale results). The key now covers the include/use/import closure of every design file, the source of the
  check functions, a `CHECKS_VERSION`, the OpenSCAD and Manifold versions, and each part's mesh id. A cache key lists everything the result
  depends on, code included; when unsure, key on the bytes, not on a summary of them.
- **Booleans in-process instead of one OpenSCAD call each (Dec 21).** The containment and overlap checks now intersect the meshes with
  the `manifold3d` Python package (the library OpenSCAD's `--backend=manifold` uses): 15 ms instead of 1.3 s a pair, same volume to 0.1 mm3
  (49265.86 vs 49265.9). Each check moves its biggest part 5 mm as a positive control that must fail, and falls back to OpenSCAD with a
  warning if Manifold is missing or refuses a mesh. `--recheck` 55 s -> 24 s; plates 18 s -> 6 s (parallel 3MF reads, one weld per mesh).
- **Python dict loops over every edge were the slow part of `stlcheck`.** `open_edges` counted half-edges in a dict, about 1 s for a large
  plate; `np.unique` on packed edge keys gives the same count (checked equal on 160 meshes, with doubled, dropped and flipped controls).
- **A content-hash cache needs deterministic files (Dec 21).** The Studio slice gate caches on the 3MF's SHA-256, but
  `make_bambu_project.py` wrote random UUIDs (`uuid4`) and zip entries stamped with the current time, so every package run made new bytes,
  every slice ran again (12 to 26 s per file, ~10 min for the Fresnel set) and the cache never hit. UUIDs are now `uuid5` of the content and
  zip entries carry a fixed 1980 date: two runs give identical bytes and the second slice is "[cached]". When something is cached on a hash,
  check that two runs of the producer give the same hash.

## Cloudflare injects a script the CSP then blocks (Dec 21)
Deploying `site/` to vywr.app: the live viewer logged a CSP violation for `static.cloudflareinsights.com/beacon.min.js`. Nothing in the
build loads it; Cloudflare injects it at the edge when Web Analytics is on for the zone. The strict `script-src 'self'` is doing its job:
check the console on the live site after every deploy, and turn the injected feature off rather than widening the CSP. Also: put the custom
domain in `wrangler.jsonc` (`routes` with `custom_domain: true`) so the deploy is one command with no dashboard step.

## A snap cover held by two latches peels off (Dec 22)
The Fresnel lens cover passed every check (clearance, nose on the face, 3.3x wind margin) and the owner still found it "would just fall
off": two latches 180 deg apart act as a hinge, and a 40 x 2.5 mm arm twists until its 1.0 mm catch slides off. Lock v2: 4 latches, 34 x 3
mm arms, 1.6 mm catch, ~19 N to open each (was 4 N). Rule in `docs/DESIGN_RULES_A2L.md` (Strength). Check how a part comes off, not only
that it fits. Same day: an always-failing gate (intended press-fit overlaps with no allowlist) hid real failures; intended overlaps are
now tagged and range-checked.


**Combine print files through the pack cache, not by hand (Dec 22).** The owner wanted the bezel-fix plate and the two cover plates in
one file. An AUTOPACK line chaining the existing groups with `>>` reuses both cached sections: 23 s for a checked, Studio-sliced 3-plate
3MF, against minutes of copying plates between projects in Studio. Recipe in `docs/PIPELINE.md`.

**The Python packages can vanish between runs; keep a venv (Dec 22).** numpy, OpenCV, trimesh and manifold3d were gone from every
Homebrew Python on the owner's Mac between two runs on the same day (the build stage died in stlcheck.py). Fix: a venv at `~/.venvs/3dmodel`
(`python3.12 -m venv ~/.venvs/3dmodel && ~/.venvs/3dmodel/bin/pip install numpy opencv-python-headless matplotlib scipy trimesh manifold3d`)
and `PATH=~/.venvs/3dmodel/bin:$PATH` before `tools/pipeline.sh`. A `ModuleNotFoundError` in the log is an environment fault, not a
design fault: read the traceback before re-reading the design.

**A big ring part leaves its inside to the packer (Dec 22).** On the one-piece spring ring plate the packer put the small parts in the
corners, which looks like a waste of the ring's middle; it is not (the corners are free space too). The middle pays when there are big
parts to go there: 4 bezel quarters and 2 trunnions fit inside the 304 mm ring on the same plate. Before splitting a plate with a ring, try
the big parts in its middle.

**Close a print file in Bambu Studio before rebuilding it (Dec 22).** `a2l_fix_then_covers.3mf` was open in Studio while the pipeline
rewrote it; Studio then saved its old copy over the new file before the commit, so the commit and the owner's next `open` both showed the
old plate. Check: before committing a rebuilt 3MF, read its plate names (`unzip -p f.3mf Metadata/model_settings.config | grep plater_name`)
and look for `Metadata/plate_1.png` (Studio's save mark). `open -a BambuStudio` on a file Studio already has open only brings that window forward.

**Measure the no-change run before tuning the slow one (Dec 22).** The owner asked for faster builds after a 14 min package run. That run
was mostly real work (repacking and slicing files whose parts changed), and running Bambu Studio slices side by side gained only 15 %
(Studio already uses the cores). The waste was elsewhere: with nothing changed the stage still took 226 s, rewriting and re-checking
every identical 3MF and rebuilding every build package. A per-file key (inputs + tools) and the hash of the bytes that passed the gates
now skip those: 22 s. Also: under `set -o pipefail`, `x="$(cat maybe-missing | shasum)"` ends the script when the file is missing
(the template project has no studio_warnings.txt; the selftest caught it): write `{ cat ... || true; } | shasum`.

**The owner's Studio decides the flow, not our 3MF (Dec 22).** Our template writes 12 mm3/s for Generic PETG; the owner's Studio synced
the filament on open and sliced at the preset's 8. The time model (12 mm3/s, x1.418) said 7.9 h for a plate Studio put at 8.1 h. How to
recalibrate quickly: the Studio CLI slicing a 3MF with the owner's saved `Metadata/project_settings.config` put in gives the GUI's time to
the minute (8:58:43 vs 8:59), so one owner slice plus CLI slices of our other plates gives a real fit (7 distinct plates; two identical
plates add nothing). Our own 3MFs carry only a short settings list, so a CLI slice of them as written runs at slow defaults (14 h for the
same plate): never read hours from that. Also: a small part costs far less than the model says in a crowded plate (42 ring pins: +51 min in Studio, model +1.9 h).

**Test a file reader with other programs' files, not only hostile ones (Dec 22).** The viewer's import passed 73 hostile fixtures and still
got ordinary files wrong: it ignored the 3MF `unit` (a 10 inch part shown as 10 mm, silently), put every copy of an object on the last
Bambu plate (plates were looked up by object id, without `instance_id`), and refused ZIP64 3MFs, STLs with 2 stray bytes and a part named
"vertex guard". All our own files were in mm, one copy per object and written by our tools. Rule: every reader rule gets a "real exporter
quirk" fixture beside the hostile one (`make_fixtures.py`, `imports()`), and the test checks the size and plate, not only that it opened.

**A file cached "immutable" needs a hash in every URL that asks for it (Dec 22).** `app.js?v=<hash>` was versioned but it started
`import.worker.js` by a plain URL under the same one-year cache rule, so a returning visitor could keep an old file reader after a security
fix. The worker URL now takes the page script's own `?v=`. When adding a script, worker or data file under `dist/`, look for who requests it.

**Open two files in a row in every file-opening test (Dec 22).** The viewer drew the first STL's shape for the second one: meshes were cached
by an id ("stl@0") that repeats from file to file, and nothing was ever freed. It was live on vywr.app and an audit of the viewer missed it,
because every test opened one file on a fresh page. A benchmark that happened to open several found it. Rule: a cache that outlives a file
is cleared when the next one opens, and the browser test opens two files with the same ids and measures the second.

**Wait for the end of a movement, not for a time (Dec 22).** A camera check that slept 900 ms failed only when four suites ran beside it: the
glide had not finished. Wait on the state (`!stage.glide`). The same run showed a real leak next to the false alarm, so look at each failure
on its own before calling it load.

**Two sessions in one checkout: stage files by name (Dec 22).** A print-time commit (bb7331d) also took half of a viewer change that was still
being written, without its new files, so `main` held a viewer source that could not be bundled until the next commit. Never `git add -A` or
`git commit -a` here; look at `git status` for files you did not touch and leave them out.

**Moving a control to the bottom of a phone screen is not decluttering (Dec 22).** The first phone layout gave the model 70 % of the height and
passed its checks, and the owner still called it cluttered: a floating tool box, a details bar, tabs, five header icons and two grids on one
screen. Count the separate boxes on the screenshot, not only the model's share: for one opened model the answer was one bar and one cube. The home page
had the sample shapes too, below the first screen, so for the owner they were not there: what must be seen goes on the first screen, and the test measures that.

**Printer sizes: read slicer machine profiles, do not type them from memory (Dec 22).** Bambu Studio's app folder and OrcaSlicer's repo hold
`printable_area` and `printable_height` for hundreds of machines (follow `inherits`; skip variants such as HF, MMU, copy mode). The two disagree by a few
mm on some machines (Neptune 4: 225 and 230) because they subtract clips differently.

**The site could not be scrolled by a swipe, and the check said it could (Dec 22).** `site.css` gave `body` its own `overflow-y: auto` on top of
`overscroll-behavior: none` from the viewer's stylesheet: body became a scroll box with nothing to scroll that kept every swipe from the window. The
test only read `touch-action` from the CSS, and full-page screenshots do not scroll. Rule: test a gesture by sending the gesture (CDP
`Input.dispatchTouchEvent`) and measuring `scrollY`; `test/browser_site.mjs` does so for drags on and beside the shape.

**Work out the real screen width from the owner's screenshot (Dec 22).** Known heights in it (the 50 px header) gave a scale of 2, so the phone is 288 CSS px
wide, not 390. Cropped rows, a cut-off size and a one-column tool list all came from that. Every phone check now also runs at 288.

**DOM `replaceChildren(null)` writes the word "null" (Dec 22).** Our `h()` skips null children, the browser's own methods do not. Filter first.

**"No eval in it" was read from the text and was wrong (Dec 22).** occt-import-js (Open CASCADE for the browser) has no `new Function` in its script,
but Emscripten's embind calls `newFunc(Function, ...)`. Node and the test page without headers were fine; the built site with its real CSP refused
the engine. `vendor/occt-0.0.23/make_module.py` writes the two functions out, so the worker needs only `'wasm-unsafe-eval'`. Rule: first run a new
library under the real headers (`test/browser_site.mjs`).

**CAD files in the browser (Dec 22).** Finer curves cost more than they show: a deflection of 0.0005 took 4.9 s and 100,000 triangles on one engine-block part,
0.001 took 1.4 s and 45,000. Keep the angle step under the viewer's 30 degree outline threshold, or every cylinder gets lines. A FreeCAD file is a zip of
BREP shapes; its assemblies are `App::Link` objects that point at hidden originals, its buildings have 1,700 entries, and a stored shape already
stands at its object's own place. Make test files with `cadquery-ocp`: it gives the exact volume to compare with.

**Picking through a cut (Dec 22).** three.js `Raycaster` ignores clipping planes: it hits the half a section removed. Filter hits by every plane (`Stage.hit()`).

**A hole seen from above shows its far rim too (Dec 22).** The first Measure took whichever rim was nearest the tap, so a tap into a hole often gave the bottom one: right diameter, wrong
centre, and a slanted distance between two holes. The unit test tapped rims only and passed; the browser test tapped into the opening and checked the centre's height.
Now the wall is followed to the rim that faces the person, and two parallel holes are measured along their direction. Fit circles through mesh corners: they lie on
the true circle, side midpoints read small.

**Try a checker on real files before believing its unit tests (Dec 22).** Print check passed 8 tests on made-up shapes, then found "4 overhangs" of 23 mm² on the ring quarters: a
lip 0.1 to 0.2 mm wide and 200 mm long. An area limit alone lets long thin strips through, so there is a width limit too (0.5 mm). The same trial showed that bodies which only
touch inside one mesh must count as held. False alarms are what makes people switch a checker off: run it on known good parts and read every mark.
**A setting made for one file must not follow to the next (Dec 22).** The overhang angle set to 70 on one file stayed for the next one, which then looked clean. A test that opened
two files in a row caught it. Decide for each control whether it belongs to the file or to the person.
**Timing tests fail next to browser suites (Dec 22).** Two speed tests failed only while three Chromes ran. Run browser suites together, then the timing tests alone; do not loosen the limit.
Better, since later that day: the speed tests count processor time (`process.cpuUsage()`), so what runs beside them hardly matters and the limits stay.
**Chrome refuses an upload path containing `..` (Dec 22)** with "file could not be read ... permission problems". Resolve the path first; the file was there all along.
**A rule written for one thing was reused for another (Dec 22).** "Turn the model" borrowed the test for files without a unit (`isLoose`), which leaves out every 3MF, so a plain 3MF
from a CAD program could not be turned. The first turn test compared text that differed for other reasons and hid it; comparing the real sizes before and after showed it at once.

**A page can look right and still read as an error to a search engine (Dec 22).** With WebGL off, `/viewer/` showed only "Something went wrong", because the 3D stage was made before anything else. Every
browser test had WebGL. `browser_site.mjs` now opens the site without WebGL and without script. Site dates (sitemap, articles) come from git, so commit first, then build and deploy.
**An odd HTTP answer may come from the network you are on (Dec 22).** `http://vywr.app` gave 503 with a "Web Page Blocked" body: the local web filter, not the site. Read the body before blaming the host.

**Every tool that collects taps needs Undo from its first version (Dec 22).** Measure had only Clear, so one wrong tap cost the owner all points. Checklist for any tool now: undo one step, an
exact value to type or a named place to pick, a way to remove one item, and a phone layout that does not cover the thing being worked on. Save the state before a change and even Clear can be undone.
**A rewrite dropped one line that nothing read at once (Dec 22).** `this.key` (the model's pose) was set in `tap()`; without it the next redraw wiped the measurement, while the text right after the tap was
correct. Two suites failed the same way in every run: a failure that repeats is a fault, not timing. Trace the one action before blaming a busy machine.
**A phone clicks whatever appears under the finger (Dec 22).** After a tap the browser sends a click to the element there now, which may be the label the tap just made. Ignore clicks for 400 ms after the tap.
**"Diameter" of a shape that is not round has several right answers (Dec 22).** Give the smallest circle around it as the headline, and name the others (circle inside, widest, narrowest) instead of choosing silently.
**Browser tests must not wait on redraws (Dec 22).** Puppeteer's `waitForFunction` polls on animation frames, which Chrome pauses in a tab behind another one, so a suite with three pages timed out now and
then. Pass `polling: 100`.
**A wait loop that greps for a command finds itself (Dec 22).** `while pgrep -f "tools/pipeline.sh ... package viewer"; do sleep 10; done` never ends:
the loop's own shell command line contains that text, so `pgrep -f` always matches it. The package run finished in 9.5 min; three such waiters
sat idle for 5 h until the owner asked why a command was still running. Rule: wait on a background job through the harness's completion
notice, or by its PID (`wait $pid`, `kill -0 $pid`), never by searching for its command text. If you must match text, make the pattern
not match itself (`pgrep -f "[t]ools/pipeline.sh"`) and give the loop a timeout.

## Small fast prints (spin-battle, Dec 26)
- **For a plate of small parts, shrink the parts first; process tweaks save little.** Studio, same plate: smaller geometry 2 h 01 -> 1 h 36; 0.28 mm
  layers 7 to 10 min; no brim 0 min; one bottom layer less 2.5 min. Slicing 6 variants in parallel through the CLI took 43 s: measure, do not guess.
- **A pass limit set by feel hid a bad drive.** The check allowed 20 deg of play and the hex had 19, on 0.1 mm of corner. It read "ok". Read the number a
  check prints, and derive the limit from what the part must do (rule in `docs/DESIGN_RULES_A2L.md`).
- **`echo "$(basename $t) exit $?"` always prints 0**: the command substitution resets `$?`. A failing viewer test looked green until the log was read. Save
  `rc=$?` on the line right after the command.
- **The generic viewer tests assumed the Fresnel project** (that an optional step is undone in the disassembly). Run them on a second project after
  changing them: `VIEWER_DATA=projects/<p>/exports/viewer`.
- **Simulate the function, not only the fit.** Every fit and gear check passed on a launcher that rested on its own top and would have braked it to a
  stop. The owner's "make sure it actually spins" found it. For a moving toy or mechanism write one check that runs the whole action (load, move,
  release) with friction, and list every surface that still touches after release. Light parts stop fast: compare friction torque x time with I x speed.

## Realizing lessons into tools, library primitives, and skills (Dec 26)
- **A lesson kept only in prose repeats until it becomes a primitive, gate, template, or skill.** Dozens of hard-won rules (crush ribs, cross drives,
  printed threads, flower knobs, true sector masks, cone-roof holes, positive-controlled manifold3d checks, owner-settings CLI timing, pre-commit 3MF
  diffs) lived only in markdown while `templates/new-project/verify/run_all.sh` still echoed `"no project checks yet"` and every new project re-wrote
  the same helpers from scratch. They now live as tested code in `lib/printlib.scad`, `tools/{python.sh,verify_lib.py,thin_wall_scan.py,bisect_warning.py,studio_time.py,diff3mf.py,test_printlib.py}`, the upgraded template, and five workspace skills under `.agents/skills/`.
- **Slicer-drop thin-wall checks must intersect `kept` (what Studio prints on layer z), not `cur` (the raw CAD slice).** The first version of
  `tools/thin_wall_scan.py` computed `cur & geo_sup & (1 - drop_sup)` and false-alarmed for 24 layers on `rear_quarter.stl`'s vertical sharp seam
  corner even though nothing widened above it (Studio drops the razor tip on every layer, so nothing floats). Changing `cur` to `kept` dropped false
  alarms on all 9 `spin-battle` parts, `rear_quarter`, and `tilt_trunnion_v3` to zero while still catching real `0.67 mm` thin webs on `front_quarter`
  and synthetic `0.35 mm` jaws / slicer drops. Always run a new geometric checker across real repo STLs before shipping it.
- **Bambu Studio's `result.json` spells the time field `total_predication` (and `main_predication`), not `prediction`.** Inspect a real output file
  before writing a parser. Injecting an owner-saved `project_settings.config` (`tools/studio_time.py --ref`) reproduced `spin_battle.3mf`'s `1:41`
  GUI slice to the exact minute and timed a `0.28 mm` variant (`1:29`, `-11m`) in parallel in ~10 s.
- **When a capability or rule changes, grep the whole repo for the old claim.** Five days after `studio_slice.py` proved headless slicing works,
  `tools/studio_warnings.py` and `docs/PLATE_PACKING.md` still said "the CLI cannot slice headless", and `docs/ONESHOT.md` + `templates/new-project/spec.md`
  still quoted `~6 h soft` after the owner changed `PLATE_SOFT_H` to `7 h`. Fix every stale copy in the same commit.
- **Auto-discover the Python venv the same way `scad.sh` and `node.sh` discover their binaries.** Bare `python3` in pipeline scripts broke whenever
  Homebrew dropped packages; `tools/python.sh` now finds `~/.venvs/3dmodel/bin/python3` automatically across `pipeline.sh`, `build.sh`, `selftest.sh`,
  and the new-project template.

## Viewer data structure, visual packaging & interactive demos (Dec 26)
- **Always ask whether to add an interactive demo before authoring `viewer.json` or packaging a buildpack (owner, Dec 26).** Static items (brackets,
  covers, spacers) need no Demo tab; moving toys, launchers, hinges and optical mounts benefit enormously from one. Never silently add a demo the user
  didn't ask for, and never skip asking when packaging a new design (unless their prompt already specified it). Recorded in `AGENTS.md`,
  `docs/ONESHOT.md`, `tools/viewer/AGENTS.md`, and `.agents/skills/{vywr-viewer-web,cad-oneshot-design}/SKILL.md`.
- **Keep interactive demos pure declarative data + exact CAD mesh mass properties — never hardcoded project JS or fake canned loops.** `tools/build_viewer.py`
  now computes exact closed-mesh volume, centre of mass, axial/transverse inertia tensors ($I_a, I_t$), outer rim radius and rim-touchdown angle via
  signed tetrahedral integration straight from the exported watertight STLs (matching `trimesh` in `projects/spin-battle/verify/spin.py` to 5 significant
  figures with zero extra dependencies). Updating a part in OpenSCAD updates its simulated physics automatically, and `tools/buildpack_assembly.mjs`
  exports resolved finite numbers under `assembly.json["x-demo"]` so offline `.buildpack.zip` files pass 0.1.0 validation and play the same live Demo tab.
- **Check `git ls-files` before writing generated download links into committed manifests.** `tools/viewer/bundle.sh` wrote
  `"buildpack": "../../projects/spin-battle/exports/default/spin_battle.buildpack.zip"` into committed `projects.json` because the gitignored zip existed
  locally during the run, leaving a broken 404 link in every fresh checkout. `bundle.sh` now checks `git ls-files --error-unmatch` before advertising a zip.
- **Audit round-trip compilers for silently dropped fields.** `tools/buildpack_assembly.mjs` dropped `camera.follow`, `camera.atEnd`, and control
  `live_in`/`seek`/`short`/`digits` when compiling `manifest.json` -> `assembly.json`, and `viewer.schema.json` omitted `camera.follow`. Preserving them
  via `x-*` extension fields keeps buildpack 0.1.0 compatibility while making opened `.buildpack.zip` files match the repo viewer faithfully.
- **Keep `dev.html` and `home.html` in sync with `index.html`, and actually look at real 288 px + 1440 px screenshots.** Headless Chrome (`browser_demo.mjs`)
  immediately caught a real `/favicon.ico` 404 on `home.html` (missing `<link rel="icon" href="data:,">`), and looking at the screenshots caught an overly
  wide Demo `#dock` bar on desktop (`width: auto` fixed it) and `Disassemble` truncating to `Disasse...` on 5-tab 288 px phone screens (fixed with
  `Apart` + `aria-label="Disassembly"`). Also `dev.html` had drifted behind `index.html` (missing `#sheetBtn`, `#btnHome`, `#btnOpen`, `#btnFiles`).

