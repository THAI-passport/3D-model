# TODO (Opus): make the web viewer load fast and look good

> **Status Dec 18: mostly done** (see `docs/VIEWER.md` §8 for the numbers). Done: profiling (59 requests / 2.89 MB before), mesh packs
> in first-use order with streaming parse, one minified bundle (165 KB gzip), gzip JSON, Cache API by build id, render on demand,
> redesign for desktop / tablet / phone, schema 2 with poses, controls and post-print steps, `tools/viewer/AGENTS.md`, `--init`, 33 tests.
> **Not met:** header ≤ 1.0 s and step 1 ≤ 2.5 s on Slow 4G (modelled 2.8 s and 4.2 s): five sequential round trips at 562.5 ms each.
> Next idea: let `index.html` start the index and manifest fetches itself. **Not done:** real throttled browser timings and screenshots
> at the three widths (no browser in the build environment).

Owner, Dec 19: "the load time is very bad right now and the UI sucks". Use anything you have: the design skills, the browser tools,
subagents, a one-off bundler. Read `docs/VIEWER.md` first (architecture, `.vmesh` format, `viewer.json`, gates) and
`projects/fresnel-300mm-bezel/docs/VIEWER_ASSEMBLY.md`. The app lives in `tools/viewer/`, its data builder is `tools/build_viewer.py`.

Two goals, in this order: **(1) load time and runtime smoothness, (2) the UI**. Neither may weaken what the viewer says is verified
(derived-pose tags, "not verified" cards, KNOWN findings). CAD only, nothing printed: the viewer must keep saying so.

## 0. What I measured, and what I could not

Measured on the dev machine, plain `python3 -m http.server` on localhost, built-in browser pane, Fresnel project:

| Item | Number |
|---|---|
| Requests on first load (Mode A, Assembly) | **59** (46 are one `.vmesh` each, 6 are app modules, 2 three.js) |
| three.js shipped | `three.core.js` 1,474,799 B + `three.module.js` 658,900 B = **2.13 MB, unminified**, plus `OrbitControls.js` 40,918 B |
| App JS / CSS | 80 KB / 12 KB, 6 separate module requests (a waterfall: `main.js` finishes, then it requests the rest) |
| Assembly meshes per mode | 46 (A) / 54 (B) files, about 0.55 MB; the whole `meshes/` folder is 1.9-2.0 MB per mode because it also holds ~69 plate meshes |
| JSON per mode | `manifest.json` 48-54 KB, `plates.json` 45 KB, both fetched at every mode switch |
| Localhost timing | all requests finished by 460 ms; switching to Mode B until the overlay hides: 613 ms |

**I could not reproduce a "very slow" load on localhost.** Those numbers are the best case: no network, warm disk cache, a fast CPU.
The owner sees it slow, so it is either the transfer (2.13 MB unminified JS, no compression, 59 requests; python's server does not
gzip and HTTP/1.1 opens only ~6 connections) or the main thread (below), or both. **Profile first, on a throttled run** (Chrome
DevTools: CPU 4x slowdown plus "Fast 4G" / "Slow 4G", cache disabled, Performance panel), and put the before numbers in your
commit message. Do not trust localhost.

### Suspects, from reading the code (confirm each by profiling, do not assume)

1. **Main-thread geometry work at load.** `tools/viewer/js/stage.js:16-18`: for every mesh, `computeVertexNormals()` and
   `new THREE.EdgesGeometry(geo, 32)`. About 45k triangles per mode go through that on the main thread before the overlay hides.
2. **Everything is loaded before anything is shown.** `assembly.js:40` fetches and builds all 46-54 instances although step 1 needs two.
   The step list, header and cards could render at once with a skeleton.
3. **Unminified, uncompressed three.js** (2.13 MB) for a scene that uses a small part of it.
4. **Request count and waterfall:** 46+ tiny mesh files, module imports discovered one level at a time.
5. **Both JSONs at every mode switch**, and `plates.json` plus ~69 plate meshes are only needed in the Plates view.
6. **Continuous render loop.** `stage.js:55-60` runs `requestAnimationFrame` always, with `antialias: true` and device pixel ratio up
   to 2, even when nothing moves. That costs battery and makes the page feel heavy on a big screen.
7. `findData` (`main.js:31-50`) probes several URLs one after another when `?project=` is missing (including a directory listing).
8. Plates view builds a mesh per object for all plates of a package at once.

### Ideas, not orders (pick what the profile supports)

* **Smaller data (builder side, `tools/build_viewer.py`):** one packed binary per mode and view (assembly, plates) instead of ~115
  files; positions quantised to 16 bit within the bbox (error well under 0.01 mm: add a test); drop normals (flat shading is fine, or
  compute in a worker); **precompute crease edges in the builder** so the browser never runs `EdgesGeometry`; share identical plate
  shapes (already hashed). The `.vmesh` format is mine and may change: bump the magic, update `meshio.js`, the tests and `docs/VIEWER.md`.
* **Smaller code:** tree-shake and minify three.js into one vendored file with a one-off esbuild/rollup run, commit the output and say how it
  was made in `docs/VIEWER.md`. The viewer must still run from a plain static server with **no build step for the user** and no network
  (vendored, offline).
* **Staged loading:** paint the UI and step 1's meshes first, then stream the rest in step order while the user reads; load the Plates
  view only when it is opened; keep the other mode's data out until requested. `Promise.all` becomes a prioritised queue.
* **Off the main thread:** parse and build geometry in a Web Worker; transfer buffers.
* **Render on demand:** draw only while something animates, the camera moves, or a control changed; idle CPU should be about 0.
  Lower the pixel ratio while orbiting if needed. Keep a way to measure frame cost (the pane throttles rAF to ~2 fps: use
  `performance.now()` around `render()`, see `LEARNED.md`).
* Add `<link rel="modulepreload">` for the module graph, or bundle the app modules too.
* A service-worker cache is allowed only if it cannot serve stale data after the builder runs (key it on the manifest hash).

### Budgets (change them with a written reason, do not drop them)

Measured with CPU 4x throttle + Slow 4G, cache disabled, over a plain static server:

| What | Budget |
|---|---|
| Bytes before the first step is visible | <= 1.0 MB, <= 15 requests |
| Time to header + step list on screen | <= 1.0 s |
| Time to step 1 rendered | <= 2.5 s |
| All of the mode loaded | <= 6 s, the UI stays responsive while it streams |
| Idle (nothing moving) | no continuous rendering; CPU about 0 |
| Mode switch (already visited) | <= 300 ms |
| Warm repeat load of the page | <= 0.5 s |

If a budget is out of reach for a structural reason, say which and what you did instead.

## 1. UI: what is wrong (observed, then your own audit)

The owner gave no specifics, so treat this as a design job: audit it yourself at **1440x900, 1024x768 and 390x844** with screenshots
before and after. What I saw:

* **Narrow window (the in-app pane, tablets, phones) stacks everything:** the 3D view gets ~40 % of the height, the step list sits below,
  and the right-hand detail panel (steps' "Verified", "Not verified", "Design finding" cards) is **hidden below 880 px**, so the most
  important text is unreachable there. Needs a real small-screen layout (bottom sheet or drawer), not a hidden panel.
* **The HUD is nine pill buttons wrapping onto four rows on top of the model** (X-ray, Ghosts, Edges, Auto camera, Iso, Top, Front,
  Side, Explode / section). They hide the part being shown and have no grouping or icons.
* **Step 1 is visually noisy:** the faint ghosts of the whole stand and brackets surround the two ring halves, which makes the scene
  look muddy. Ghost opacity, colour and what counts as a ghost need design, probably only the next few steps' parts.
* **Header uses two rows** for a title, a mode toggle and a view toggle; mode and view switches look like the same kind of control.
* The timeline has tiny, unlabelled ticks; step boundaries are hard to hit; no step names on hover; playback speed is a bare select.
* Type hierarchy is flat (everything in the step list is the same weight), tags ("optional", "derived pose", "design finding")
  compete with titles, and the cards on the right are dense.
* No loading state beyond a spinner and "Loading meshes n/m"; no empty/error state when the data is missing (a failed fetch gives an
  unhandled rejection, see `plates.js:74`).
* **Hash changes are ignored:** editing the URL hash (`#v=plates&m=A`) on a loaded page does nothing, because there is no
  `hashchange` listener. Links shared inside the page work only on a fresh load.
* No touch gestures tested; no focus styles or contrast check; the Checks page is a long dense table.
* The plates view needs a clearer "this is what the slicer will get" feel: bed outline, plate labels, hours and margins as a legend.

Keep: the three views (Assembly / Print plates / Checks), the keyboard map (`docs/VIEWER.md`), the URL hash state, the step data model.
Everything visible must stay driven by `viewer.json` and the manifest: no project-specific code in `tools/viewer/`.

## 2. Rules (from `AGENTS.md`)

* Push to `main` after `git pull origin main`; no PR or side branch.
* Anything under `tools/` changed => `tools/selftest.sh` must pass.
* If the data format or the builder changes, rebuild with `python3 tools/build_viewer.py projects/fresnel-300mm-bezel` (all gates stay as
  they are: containment, volume sum, derived-pose overlap with positive controls, bed fit), commit `exports/viewer/`, and keep
  `node --test tools/viewer/test/viewer.test.mjs` green (20 tests today; add tests for new format code, quantisation error, the
  edge precompute, staged loading order). `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` runs both.
* Do not touch printed-part STLs/3MFs or `projects/*/src/`.
* No absolute paths or personal data in committed files. `.claude/` is local, never commit it.
* Say what was verified (numbers, screenshots at the three sizes, throttled timings before/after) and what was not. Update
  `docs/VIEWER.md`, add what you learned to `LEARNED.md`, and add a short "Performance" section to `docs/VIEWER.md` with the budgets and
  how to re-measure them.

## 3. Definition of done

1. Before/after table of the budgets above, measured throttled, in the commit message and in `docs/VIEWER.md`.
2. Screenshots (or a short list of what you checked) at 1440x900, 1024x768 and 390x844 for each of the three views, with the detail
   cards reachable at every size.
3. No continuous rendering when idle (show how you checked).
4. Tests and selftest green; gates unchanged; docs updated; pushed to `main`.
5. A line for the owner on what changed in feel, in plain words, and what you left for later.

## 4. Small things already found (fix on the way)

* `main.js:90` ResizeObserver could throw before the timeline existed (guarded on Dec 19; check nothing similar remains).
* The loading overlay used a CSS fade that can stall and leave the spinner on screen (now `display:none` when done).
* `plates.js:74` `loadGeometry` rejection is unhandled: show an error state instead.
