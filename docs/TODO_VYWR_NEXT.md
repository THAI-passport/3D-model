# TODO: what vywr.app can add next (Dec 22)

**Status (Dec 22):** batch 0 done except the licence (0.1, owner), 1.1 Measure done (`docs/VIEWER.md` 3.9), 1.2 Print check done (3.10; thin walls added to the plan). The owner tried both on a phone: good, and asked for more in every tool; done Dec 22 (`docs/VIEWER.md` 3.9 to 3.11). None was tried on a real phone by an agent. **Pick up:** 1.3 Colours from 3MF files.
**Read first:** `docs/WEB_PLAYBOOK.md`, `tools/viewer/AGENTS.md` section 7, `tools/viewer/DESIGN.md`. Older plans that still hold:
`docs/VYWR_SITE_DESIGN_PLAN.md` (pages), `docs/TODO_BYOK_AGENT_PIPELINE.md` (prompt to 3D; not repeated here).

## 1. The idea behind the order

Today vywr answers "what does this file look like?". A person about to print has four more questions, and nearly all the data to answer
them is already in memory after a file opens:

1. How big is this hole / wall / gap? **(measure)**
2. Will it print, and what is wrong with it? **(print check)**
3. What will it look like, and how much plastic is it? **(colours, weight)**
4. Now give it to me in the format my slicer wants. **(save as)**

Batch 1 answers 1 to 3, batch 2 answers 4 and compares versions, batch 3 holds larger bets that each start with a small trial.
Other free viewers already measure, cut and convert, some of them also without uploading. So these features catch up; what vywr can be better at is
doing them on a phone, together with plates, printer fit and assembly steps.

### Rules every item keeps
- Files stay on the device. No upload, no account, no third-party request; the CSP stays as it is.
- **No new clutter** (owner, Dec 22). The phone keeps one bar. New tools go in the Tools panel, and batch 1 adds two, not five:
  **Measure** and **Print check**. Facts go in "About this file".
- Every number says what it is: measured on the mesh, taken from the file, or estimated. Never "printable", only what was checked.
- Each item has a positive control (a file that must be flagged) and a clean file that must not be.
- Parsing and long loops stay in the worker, with limits in `tools/buildpack/limits.mjs`.

## 2. Overview

Size is relative: S = a few files, M = a new module with interface and tests, L = several modules or a new engine.

| # | What | For whom | Size | Main risk |
|---|---|---|---|---|
| **0** | **Fix first:** licence, `www`, unnoticed mesh faults, problem report | everyone | S | licence is the owner's choice |
| **1.1** | Measure: distance, hole diameter, angle | makers | M | precise tapping on a phone |
| **1.2** | Print check: overhangs, open edges, first-layer contact, turn the model | makers | M | false alarms |
| **1.3** | Colours from 3MF files | multi-colour printing | M | Bambu's private format |
| **1.4** | Weight, volume and surface, per part | makers | S | mistaken for the slicer's figure |
| **2.1** | Save as STL or 3MF (so STEP to STL) | CAD users, search visitors | M | memory on a phone |
| **2.2** | Open several files together | everyone | S | |
| **2.3** | Compare two versions | designers | M | files with different origins |
| **2.4** | Filled section cuts | everyone | S to M | open meshes |
| **2.5** | Double-click a file on a computer to open it in vywr | installed users | S | Chrome and Edge only |
| **3.1** | Look through a sliced file (G-code) layer by layer | makers | L | memory |
| **3.2** | See it at real size on your table (AR) | phone users | M | differs per phone |
| **3.3** | OpenSCAD files with sliders | makers, this repo | L | licence, engine size |
| **3.4** | More types: compressed GLB, Rhino, 3DS, DAE, VRML | some | S each | little demand known |
| **S** | Search pages, share pictures, tests in Safari and Firefox | growth | S to M | thin pages |

## 3. Batch 0: fix first

**0.1 Licence (owner decides).** The site says "open source" on several pages, but the repo has no `LICENSE`, so legally nobody may reuse it.
Recommendation: MIT for code, CC BY 4.0 for models. The CAD engine stays LGPL in its own folder with its own notice either way. The site now says
"source on GitHub" (Dec 22); put "open source" back once the licence is in.

**0.2 `www.vywr.app` does not open** (**done:** Worker `vywr-www`, `site/www/`; was checked Dec 22: the name does not exist in DNS). Add the hostname in Cloudflare with a permanent redirect to `https://vywr.app`.
*Done when* `curl -I https://www.vywr.app/guide/` gives 301 to the same path.

**0.3 Mesh faults that go unnoticed (done:** `edgeFaults()`, up to 1 million triangles, half a second each million on the Mac**).** `creaseEdges()` in `tools/buildpack/mesh.mjs` has two gaps:
- above 300,000 triangles it returns `open: null`, so a large broken model gets no open-edge warning;
- an edge shared by three or more faces is skipped, so that fault is never reported.

Split counting from outlines: `edgeFaults(index)` returns open and over-shared edges for every size. If it is too slow above 1 million triangles, say
"not checked". *Test:* a large sheet with one triangle removed; two cubes sharing one edge.

**0.4 "Copy details" for problems (done).** The owner tests on a real phone and we only see screenshots. Add a button on the error panel and in About this
file that copies: browser, screen size, file type, size and triangle count, time to read and to first picture, error code. Never the file name or
its contents; the person sees the text before pasting it. Every later item gets real phone numbers from this.

## 4. Batch 1: answer the maker's questions

### 1.1 Measure (done Dec 22)
Changed from the plan: works without outlines on any size, straight edges snap at 12 px and not 24, and the wording for angles is plain.

**What the person does:** Tools, Measure, tap two points. A line and "24.60 mm" appear, with the X, Y and Z parts below. Tap the rim of a hole:
"Hole, 5.02 mm across". Tap two flat faces: the angle, or the distance if they are parallel.

**How**
- New `js/core/measure.js` (pure geometry, node tests) and `js/ui/measure.js`. Both views' `pick()` return only the object today: add `pickPoint()` that also
  returns the point and the triangle. It must skip hidden parts **and hits on the cut-away side of a section**; three.js does not do that by itself.
- Snap within 24 px on screen, in this order: corner, sharp edge, face. Candidates come from the hit triangle and its neighbours, not the whole model.
- Hole diameter: follow connected sharp edges into a loop and fit a circle through its corner points. Accept only at 8 or more points, within 1 % of the
  radius. Fit through the corners, not the middles of the edges, which would read small.
- Flat face: grow from the hit triangle over neighbours within 0.5 degrees.
- Models over 300,000 triangles have no outlines: free points only, and say so.
- Phone: the finger hides the target. After the tap the point is a 44 px handle that drags with an offset and a small enlarged view.
- Labels are HTML over the canvas through `stage.project()`, as the assembly callouts already are. Keep up to 5 measurements; they show in Save image.

**Numbers:** one ray against 1 million triangles took 8 ms in a bare loop on the Mac. That is a lower bound, fine for a tap; do not measure on every mouse move without testing it.

**Tests:** `conformance/models/plate.step`: 40 x 30 x 10 mm within 0.01 and its 12 mm hole within 1 %; an oval must not be called a hole; a hidden
part and a cut-away wall cannot be measured; two taps with real touch events at 288 px.

### 1.2 Print check (done Dec 22)
**What the person does:** Tools, Print check. Steep undersides turn orange, open edges red, and a short list says: "Overhangs: 3 areas steeper than
45 degrees", "Open edges: none", "Touches the bed: 1,200 mm²". A slider sets the angle. "Turn the model" stands it on the face you tap.

**How**
- Overhang colour in the shader: the face normal against the up direction, with the angle as a uniform, so the slider is instant and costs no memory.
  The area is summed on the processor (47 ms for 1 million triangles on the Mac). Leave out faces resting on the bed.
- Group touching overhang triangles into areas, ignore areas under 4 mm², and let a tap on the list turn the camera there.
- **A bridge or a small teardrop is not a fault.** The wording is "may need support", and the panel says what is not looked at: bridges, wall
  thickness, supports in the file. The repo's own support scan (`tools/overhang_scan.py`) is stricter; porting it to the browser is a later step, and until
  then the site must not claim to do the same.
- Open edges: 0.3 returns the edge list, drawn as thick red lines that show through the model.
- Turn the model: tapped face down, the turn stored with the file like the unit is, used by printer fit, weight, print check and Save as. Only for loose
  models: a 3MF with plates keeps the slicer's layout.
- Works on the Print plates view and loose models. In an assembly the parts are not in print position, so the tool sends you to the plates.

**Tests:** a T shape (flagged, area known), the same T upside down (clean), a 45-degree cone at the limit, a cube with a missing face.

### 1.3 Colours from 3MF files
Today every 3MF part gets a colour from our palette; colours in the file are ignored. In order of value:
1. **Filament per object** (Bambu Studio, OrcaSlicer): `filament_colour` in `project_settings.config` with `extruder` in `model_settings.config`, which can
   differ per part of an object. `tools/buildpack/bambu.mjs` already reads both files. The owner's `a2l_kit_first.3mf` has both fields.
2. **Standard 3MF colours:** `basematerials` and `colorgroup` with `pid` / `p1` on objects and triangles.
3. **Painted faces:** `paint_color` per triangle. Whole triangles first ("4" is filament 1, "8" is filament 2, "0C" is filament 3, according to one
   developer's write-up; check with a file painted in Studio). A longer code means the triangle is split up: give it its main colour and say "painted detail is
   simplified". PrusaSlicer has its own attribute for the same thing: check a real file.

**How:** the reader returns a colour number per triangle only when a mesh has more than one; the view sorts the triangles by colour and draws one group per colour (up
to 16). Reading does not get slower: a test file with 318,000 triangles, half of them painted, took 483 ms against 469 ms.
**If anything reads oddly,** fall back to the palette with a note, as the plate reader does.
**Needs from the owner:** one 3MF painted in Bambu Studio with two or three colours.

### 1.4 Weight, volume and surface
About this file gets: size, volume, surface, triangles, and "Solid weight in PETG: 24 g", with a material picker (PLA 1.24, PETG 1.27, ABS 1.04, TPU 1.21 g/cm³;
take the density from the file when it is there). Per part when one is selected. **Say "if printed solid"**: a real print with infill weighs less, and only the
slicer knows how much. No print time guess. If the mesh is open, volume is "not reliable". If a 3MF was sliced, show the slicer's own time and weight and
name it as the source (no committed file of ours holds these values yet: get a sliced sample first).

## 5. Batch 2: hand it on

### 2.1 Save as STL or 3MF
**What the person does:** File, Save as, picks the format and either everything, the visible parts, or one file per part.
- New `tools/buildpack/write.mjs`, run in the worker, mirrors `write.py`. Zip compression through the browser's `CompressionStream`; store
  uncompressed if it is missing.
- 3MF keeps names, copies, colours and millimetres; STL cannot, and the menu says so. The chosen unit and turn are applied.
- For CAD files add Normal and Fine. Fine is slower: on one engine-block part, halving the deflection took 4.9 s against 1.4 s.
- Writing 1 million triangles as STL took 49 ms and is 50 MB: cap by triangles on phones and say why.
- **Gate:** every saved file is opened again by our own reader and compared (size, volume, count) before the download starts.
- *Tests:* round trip of every fixture; the 3MF also passes `tools/check3mf.py` and Bambu Studio's command-line slice (`tools/studio_slice.py`).
- Then the page `/step-to-stl/` has something real to offer (section 7).

### 2.2 Several files at once
Today the first file opens and a message says so. The zip reader already handles a zip of loose models, so treat several picked or dropped files as one.
Each keeps its own unit. Name the set after the first file ("bracket.stl and 3 more"). The same size limits count for the sum.

### 2.3 Compare two versions
File, Compare with. Old in grey, new in blue, a slider fades between them, and a table lists size, volume, parts added and removed. Same origin by
default; "Line up centres" when they do not overlap. Match parts by name, then by volume and size. Shape differences as a coloured distance map come
later, as they need a search structure. **Needs 2.2.** Memory doubles: refuse above half the triangle limit on a phone.

### 2.4 Filled section cuts
A cut shows hollow shells today. Fill it with the stencil buffer (three.js has an example), hatched in the Blueprint style. It draws the model extra times, so
switch it off in the draft mode for slow devices. Open meshes cannot be filled correctly: show their outline instead (finding the triangles on a cut took 7 ms per million).
Then Measure works on a cut wall, which gives wall thickness.

### 2.5 Open from the computer's file manager
Add `file_handlers` to the manifest and read `launchQueue` in `js/ui/import.js`. Documented for Chrome and Edge on computers only. Android already has Share. Offer
only 3D types, never `.zip`: vywr should not ask to become the zip program.

## 6. Batch 3: larger bets, each with a trial first

Do the trial alone and write down the result. Build only if it passes.

### 3.1 Sliced files, layer by layer
`.gcode` and `.gcode.3mf`: layer slider, colours by line type, the slicer's time and filament from its header.
- **Trial:** read a real 50 MB file as a stream in the worker, on the owner's phone. Pass: no crash, turns smoothly.
- Memory decides it: 5 million moves as plain floats is 120 MB. Store positions as 16-bit steps per layer, leave out travel moves, draw a range of layers.
- One entry inside a zip may be 50 MB today; this type needs its own limit. Arcs (G2, G3) and relative extrusion must work. Prusa's binary `.bgcode`: advice only at first.
- `tools/buildpack/formats.mjs` and `/formats/` now say G-code is not a 3D shape: change both.

### 3.2 See it at real size on your table
Useful for "is this bracket big enough?". Two separate paths:
- **Android:** WebXR through Chrome on phones with AR support. The model stays in the page.
- **iPhone:** no WebXR in Safari. Write a USDZ file and hand it to Apple's viewer. Reports show this breaking between iOS versions when the file is made in the page.
- **Trial:** a plain cube with a 100 mm edge on the owner's Android phone, measured with a ruler. Pass: within 5 mm, and no change to the CSP beyond what the page
  has. Skip the iPhone until someone has one to test on. The button appears only where it works.

### 3.3 OpenSCAD files with sliders
Open a `.scad`, change its numbers with sliders, save the result. No other idea here fits this repo as well: its own designs could be adjusted by the person printing them.
- Engine: OpenSCAD compiled for the browser, 14 MB unpacked, **GPL-2.0**. It must stay a separate download like the CAD engine; decide 0.1 before shipping it.
- The npm package may be old and lack the fast Manifold engine: check the version against a current build.
- A `.scad` file is a program. It runs only in its own worker with a time limit and Stop, no network, and `include` only of files the person opened.
- **Trial:** one of our parts from `templates/new-project`, built in the browser under the real headers (the CAD engine failed exactly there), compared with the desktop STL.
  Pass: same volume within 0.1 %, under 20 s on the Mac.

### 3.4 More file types
| Type | How | Do it? |
|---|---|---|
| GLB packed with meshopt or Draco | small decoders (MIT 0.3 MB, Apache-2.0 0.8 MB unpacked) | yes, first: common on the web, and we refuse them today |
| Rhino `.3dm` | `rhino3dm` (MIT, 9.7 MB unpacked); shows shapes only if the file stores a display mesh | trial with real files |
| DAE, 3DS, VRML (`.wrl`) | small readers of our own, in the worker | when someone asks |
| FBX, USDZ, Blender, IFC | large or changing formats | no, keep the advice text |
| SolidWorks, Fusion, Inventor | closed formats | no |

Run each new engine once under the real CSP before building on it. `/formats/` now says Rhino files need their own program: correct it if the trial passes.

## 7. The site

- **S.1 Search Console (owner):** the site is ready (Dec 22); follow `docs/SEARCH_CONSOLE.md`. Without it we are guessing about search.
- **S.2 Pages that answer one question, and only after the feature exists:** `/step-to-stl/` (after 2.1), `/measure-stl/` (after 1.1), `/3mf-viewer/`
  (after 1.3). Each needs its own working sample and text that is true only there. No page per file type with the words swapped: search engines treat those
  as spam, and `/formats/` already covers the list.
- **S.3 Share picture:** done Dec 22, one per page (`site/scripts/make_share.py`).
- **S.4 Safari and Firefox:** run `browser_site.mjs` in WebKit and Firefox too (needs a download, ask first). It is not the same as a real iPhone, but it finds
  most faults. Until then the site has only been tested in Chrome.
- **S.5 Tests on every push:** a GitHub Action for the node tests, the site build and the browser tests. Today they run only when an agent remembers.
- **S.6 What's new:** a short dated list, linked in the footer.

## 8. Not doing, and why
| Idea | Why not |
|---|---|
| Upload and share links, accounts, cloud storage | breaks the promise that files stay on the device, and brings cost, abuse and privacy duties |
| Slicing | slicers do it well; Print check only points at things to look for |
| Repairing meshes | a silent repair can change a part; name the fault and let the slicer fix it |
| Editing shapes | another product. Turn, unit and Save as are the limit; 3.3 changes numbers, not shapes |
| Ads, analytics scripts | no third-party requests |

## 9. Questions for the owner
1. Which licence (0.1)? Recommended: MIT for code, CC BY 4.0 for models.
2. Can you make a small 3MF painted in two or three colours, and one sliced file from Bambu Studio (1.3, 1.4, 3.1)?
3. Which browser does your phone use? AR (3.2) needs Chrome.

## 10. Done means, for every item
Node tests with a positive control; `browser_site.mjs` at 288, 390, 820 and 1440 px with the real headers; screenshots looked at; two files opened in a row; `bundle.sh`
run and `dist/` committed; one sentence in `toolhelp.js`; guide and `/formats/` text true again; lesson written; pushed, deployed and checked live; this file updated.

## Sources and how sure they are
Measured here on Dec 22 (the Mac, node, not a phone): the timings above, `www`, the missing licence, the colour fields. From the npm registry: engine sizes and licences.
From the web, to check again before building: [WebXR AR support](https://caniuse.com/wf-webxr-ar), [file handling](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Associate_files_with_your_PWA),
[a USDZ fault on iOS](https://bugs.webkit.org/show_bug.cgi?id=259141), [paint_color codes](https://dev.to/joyfunc/whats-actually-inside-a-bambuorca-3mf-24p0).
Not checked: how often people ask for each feature. The order is judgement, not data.
