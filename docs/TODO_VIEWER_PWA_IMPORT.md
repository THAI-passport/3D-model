# TODO (Opus): make the viewer an installable app (PWA) that opens your own files

Owner, Dec 21: "if I create a PWA and bring my own file, would it be possible?" Answer given: yes, in levels. The viewer is already a
static page (ES modules, `fetch`, Cache API, no server code), but today it has **no web manifest, no service worker and no file
import**: it only loads the data folder that `tools/build_viewer.py` wrote. This brief makes it (1) an installable, offline app and
(2) able to open a file the owner brings: a Studio-saved `.3mf`, an `.stl`, or a viewer data bundle.

Read first: `docs/VIEWER.md` (architecture, `VPK1` mesh packs, coordinates, `viewer.json`), `tools/viewer/AGENTS.md` (plugging a model
in; section 7 front-end rules), `tools/viewer/DESIGN.md`, `docs/BAMBU_3MF.md` (what a Studio 3MF contains and the plate grid),
`docs/TODO_VIEWER_HIDE_PARTS.md` (hide / fade / parts list / selection card: imported models must get all of it, so build on the same
visibility module). **Nothing in `tools/viewer/` may name a project, a part or a dimension.** Any change under `js/` needs
`tools/viewer/bundle.sh` and the new `dist/` committed. CAD only: an imported file is never "verified" by the viewer.

## 0. What is there today (checked Dec 21)
- Data lookup order in `js/core/data.js`: `?data=<url>`, then `./data` next to the page, then `../../projects/<p>/exports/viewer`.
  `getJson` tries `.gz` then plain; `readPackStream` sniffs gzip by magic bytes, so a pack can be renamed (the hosted demo uses
  `assembly.pack.txt` because the artifact host serves no `.gz`; the `pack` key in `manifest.json` / `plates.json` names the file).
- Finished downloads go into the Cache API under `viewer-<build id>` (`cachedFetch`), pruned on a new build.
- `python3 tools/build_viewer.py projects/<p> --bundle out/` already makes a folder that any static host can serve.
- Nothing reads a user's file: no `<input type=file>`, no drop target, no `serviceWorker`, no `manifest.webmanifest`, no icons.

## 1. Levels (each one ships and is committed on its own; do them in this order)

### P1. Installable and offline (small)
1. `manifest.webmanifest`: `name`, `short_name`, `display: standalone`, `theme_color` / `background_color` from the sheet token (read
   from `viewer.css`; a manifest cannot use CSS variables, so a test keeps them equal), `start_url` and `scope` **relative** so it works
   under a sub-path (`/3D-model/tools/viewer/`, an artifact URL), icons 192 / 512 / maskable (draw them in the Blueprint style, SVG
   source kept in `tools/viewer/icons/`), `<link rel=manifest>`, `apple-touch-icon`, `apple-mobile-web-app-capable`, `theme-color`.
2. `sw.js` (hand-written, no Workbox, no npm): precache the app shell (index, `dist/app.js` + `.gz`, css, fonts, vendor, icons) under a
   versioned cache name taken from `dist/BUILD.json`; runtime-cache the data folder cache-first, keyed by the data build id (reuse the
   existing `viewer-<id>` cache name so the page and the worker share one cache, do not store everything twice); network-first for
   `index.json`. It must also work when the data uses the renamed `.pack.txt` files and when the host serves no `.gz`.
3. **Updates without a browser pop-up**: when a new worker is waiting, show a toast or a `<dialog>` "A new version is ready. Reload"
   (never `confirm`); `skipWaiting` only after the owner taps it. Show the build id in the help dialog.
4. **Offline states**: an `offline` indicator in the header (a keyline chip, not colour alone); opening a view whose data is not
   cached says what is missing and how to fix it (go online once, or "Keep for offline" on the project). A "Keep for offline" action
   that fetches every pack of the current project with a progress line.
5. **Install button**: Chromium `beforeinstallprompt` becomes a quiet "Install app" entry in the menu; on iPhone, where there is no
   prompt, the help dialog shows the two-step "Share, Add to Home Screen" text. Hide both once installed (`display-mode: standalone`).
6. Gate: tests that the precache list equals the files on disk, the manifest parses and its icons exist, URLs are relative, the cache
   name changes when the bundle changes. Manual: DevTools Application panel, offline reload works, update flow works (report what you
   saw; no real iPhone is probably available, say so).

### P2. Open a viewer data bundle you bring (small to medium)
The cheapest "bring your own file", and the phone workflow: build on the Mac, send one file, open it offline.
1. `tools/build_viewer.py ... --bundle out/ --zip` (new flag) writes `out.viewer.zip` (stored, not deflated: the packs are already
   gzip; a tiny hand-written zip writer in Python is fine). Document it in `docs/VIEWER.md`.
2. In the app: an **Open file** button (and drag and drop on desktop) accepting `.zip`; read the zip in the browser (central
   directory parser plus `DecompressionStream('deflate-raw')` for deflated entries; no library), then serve the entries to `data.js`
   through an in-memory or IndexedDB-backed `base` so the rest of the app runs unchanged. Add an `idb://<id>` data root next to the
   existing candidates, so `getJson` and the pack loader need only a small seam, not a fork.
3. A **My files** list (IndexedDB): name, date, size, project title from `index.json`, Open / Rename / Remove, "Storage used",
   and a request for persistent storage. Handle quota errors with a message that says what to remove. Survives reload and works offline.
4. PWA integration: `file_handlers` for `.zip` is too broad; use a dedicated extension (`.viewer.zip` is still `.zip`, so add `.vzip`
   as an alias the builder can also write) with `file_handlers` + `launch_handler` (Chromium desktop and Android), and `share_target`
   (Android: POST multipart, the worker stores the file and redirects to the open dialog). iPhone has neither: it uses the picker.
   Say this in the help dialog, plainly.
5. Safety (all imports, later too): cap the entry count, the uncompressed size per entry and in total, refuse path traversal in names,
   never `innerHTML` a name from a file (the `h()` helper uses text nodes), never evaluate anything but the existing safe `expr.js`.

### P3. Open a `.3mf` or `.stl` you saved yourself (medium): a generic model inspector
No Python, no OpenSCAD, no `viewer.json`: whatever the owner saved in Bambu Studio shows up as plates and parts.
1. **3MF reader** (pure module, no DOM, node-testable, lazy-loaded as its own chunk so the main bundle budget in
   `docs/TODO_VIEWER_PERF_UI.md` does not grow): zip -> `3D/3dmodel.model` XML (`DOMParser` in the browser; a tiny XML reader in node
   for tests) -> objects, build items, `components` with `p:path` to `3D/Objects/object-N.model` (the Bambu production layout), per-item
   `transform` (12 numbers, row-vector convention `v' = v·M + t`, as in `docs/VIEWER.md` 2.2) -> `Metadata/model_settings.config` for
   object names, plate membership and extruder -> `Metadata/project_settings.config` for `printable_area` (the bed) -> plate grid from
   `docs/BAMBU_3MF.md` (`cols = ceil(sqrt(N))`, pitch 1.2 x bed, y negative per row) to get plate-local coordinates. A 3MF without plate
   metadata (PrusaSlicer, Cura, a plain export) becomes one plate with the bed from the model's bounding box, and says so.
2. **STL reader**: binary and ASCII, units assumed mm, one object per file (or per connected body, optional), flat normals.
3. **Mesh path**: build the same in-memory mesh the `VPK1` reader produces (positions, indices, crease edges) so `stage.js` is
   unchanged; compute crease edges in a **Web Worker**, dedupe identical meshes by hash, show progress, keep the page responsive on a
   phone for a 4 MB 3MF (the owner's `a2l_kit_first.3mf` is 3.5 MB, 60 objects; use it as the acceptance file).
4. **View**: reuse `PlatesView` for plates (layer-by-layer simulation needs no extra data), plus a **parts list** and the hide / fade /
   isolate / section / explode (by object centre) tools from the hide-parts brief. No Assembly tab and no step list for an import: say
   "No assembly steps in this file" with a link to P4, never an empty animation.
5. An **Imported file** card replaces the Checks page: what was read (objects, triangles, plates, bed, bytes), what was assumed
   (units, one plate, bed from bbox), warnings (object outside the bed, non-manifold or empty mesh, an object named `Text` or other
   non-part, objects overlapping on a plate, a part over the bed) and the line "Not checked by this viewer: fit, strength,
   printability. CAD only." Do not run support or overhang gates in the browser in this phase.
6. **Gate, with a positive control:** importing the repo's own packaged 3MF must reproduce what `build_viewer.py` stored in
   `plates.json` for the same file (same objects per plate, same plate-local positions within 0.01 mm). Break one transform on purpose
   and see the comparison fail. Add synthetic-file tests (a 2-object 3MF built in the test, a truncated zip, a zip bomb, a 3MF with a
   `components` cycle, an STL with NaN) that must produce an error message, never a hang or a blank screen.

### P4. Assembly from your own file, with a spec (large, optional)
A bare 3MF has no build order, so an assembly animation needs a `viewer.json`. Two routes; do the first, describe the second:
1. **Spec next to the file:** open a 3MF (or STL set) **and** a `viewer.json` together. Map instances to meshes by object name
   (convention: `instances[].id` or `vp` equals the object's name; document it). Validate structurally in the browser (every cross
   reference exists; reuse the builder's rules ported to a small JS checker with a test that both agree on good and bad specs).
   Everything imported this way is tagged **"unchecked in the browser"**: the overlap, containment and derived-pose gates run in
   Python and OpenSCAD at build time and cannot run here, so never show PASS for them.
2. **Generate the spec** with Claude from a file and a sentence ("the screw goes through the ring, then the knob"): out of scope for the
   page, but write the one-page recipe in `tools/viewer/AGENTS.md` (`--init` already scaffolds a starter spec).

### P5. Polish
Open-with from the OS, drag from Files on phone, remembering the last opened file, a "Save as viewer bundle" export of an imported
model, share link caveat (a link cannot carry a local file; say so).

## 2. Constraints that apply to everything
- **Local only.** An opened file never leaves the device: no upload, no analytics, no third-party host. Say so in the open dialog.
- **Front-end rules** (`AGENTS.md` section 7): no emoji, no `alert/confirm/prompt`, tokens only, keyboard first, 44 px touch targets,
  loading / empty / error / full states for every new region (open dialog, My files, import card). Errors say what broke and what to
  do next to where it happened ("This file is not a 3MF. Export the project from Bambu Studio with File, Export, 3MF").
- **Budgets:** the first-load size and time targets in `docs/TODO_VIEWER_PERF_UI.md` must not regress; importer code is lazy-loaded.
- **Hosting:** a service worker and a manifest need HTTPS or `localhost`, and a scope that covers the app. `tools/viewer.sh` (localhost)
  is enough for development. **Find out** whether the private claude.ai artifact page (the hosted demo) allows a manifest and a service
  worker, and report the answer; do not assume. Publishing the viewer on a public host (for example GitHub Pages) is the owner's
  decision: write the steps in `docs/VIEWER.md`, do not turn it on.
- **Privacy:** no project-specific names, paths or emails in the app, the manifest, the worker or the icons.
- Plates and Assembly of the built-in projects must behave exactly as today (the 37 viewer tests stay green).

## 3. Done means
- P1 and P2 at least, P3 if you can, each in its own commit pushed to `main` (no PR), each with tests, `tools/viewer/bundle.sh` run
  and `dist/` committed, `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` green, `tools/selftest.sh` if `tools/build_viewer.py`
  changed.
- `docs/VIEWER.md` gets a "Install and open your own files" section; `tools/viewer/DESIGN.md` gets the new components (open dialog,
  My files list, offline chip, update toast); `AGENTS.md` open-brief line updated with what is done.
- The report says what was **verified** (tests, the round-trip gate, the DevTools offline run at 390 / 820 / 1440 px) and what was
  **not** (no real iPhone, no real Android share, no hosted-origin test if you had none).
