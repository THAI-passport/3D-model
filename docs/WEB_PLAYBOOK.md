# Web playbook: what building vywr.app taught us, and what to reuse

For the next website, web app or page, in this repo or another. Section 1 is the order to work in, 2 the lessons, 3 the pieces to copy.
The full stories are in `LEARNED.md`; how this site works is in `docs/VIEWER.md` and `docs/ASTRO_SITE.md`. Written Dec 22 2026.

## 1. Order of work

1. **Say what the first screen must show**, and test that it is on the first screen. Below it, people do not know it exists.
2. **Pick the widths before the layout**: 288, 390, 820 and 1440 px. 288 is a real phone (the owner's, with a large display size).
3. Build it, then **use it the way a person does** in a real browser: swipe, tap, pick a file, go back, open a second file, reload, go offline.
4. **Look at the screenshots.** The word "null" in every tooltip passed all tests and was seen in the first picture.
5. Run the test suites side by side, deploy, then check the live address, not only the local build.
6. **Ask the owner to try it on their phone early.** Two rounds on a real phone found what about 300 automatic checks had not.

## 2. Lessons

### Phones
| What happened | Rule |
|---|---|
| No page of the site could be swiped: `body` had its own `overflow-y: auto` and `overscroll-behavior: none` kept the swipe | One scroller per page, and it is the window. No `overflow` on `body` of a normal page |
| The test said scrolling worked, because it read the CSS | Test a gesture by sending it (CDP `Input.dispatchTouchEvent`) and measuring `scrollY` |
| Checked at 390 px; the owner's phone is 288 | Take a known height in the owner's screenshot, work out the scale, test at that width |
| "A bit too cluttered", though the model had 70 % of the height | Count the separate boxes on screen. One bar, and everything else behind one button |
| The printer list scrolled inside a dialog, both ways, with cropped text | One scroller at a time, never sideways. On a narrow screen put the second value under the first |
| A 3D object that turns up and down also scrolled the page | Split the area: a drag on the object turns it (`touch-action: none` there), a drag beside it scrolls |
| Icons with a name only on hover | Touch has no hover: a visible "What do these do?" that adds one sentence per tool |
| One reach for every snap (24 px): on a phone each face lay within reach of an edge, so no face could be tapped | Give small targets (corner, rim) the finger's reach and lines half of it; test at 288 px with a small model |
| Eight extra looks per tap were free on a small file and 0.8 s on 1 million triangles | Give repeated work a time budget taken from its first run, not a fixed count |
| A new button at the end of a panel broke two tests that clicked "the last button" | Tests click a control by its name, never by its position |

### Files people open
| What happened | Rule |
|---|---|
| 73 hostile files passed, normal files from other programs did not | Test with other programs' files as well as hostile ones |
| The second file showed the first one's shape | Every file test opens two files in a row |
| Any file may be hostile | Read it in a worker, with limits on size and count and a time limit; never `innerHTML`; CSP without inline script |
| Files stay on the device, and we say so | Then nothing may send them: no upload path, and a CSP `connect-src 'self'` that enforces it |
| A library "without eval" still built functions from text (`newFunc(Function, ...)`), and only the built site with its real headers showed it | Run a new library once under the real CSP before building on it; searching its text proves nothing |
| WebAssembly needs `'wasm-unsafe-eval'` | Give it to the worker alone: a worker file has its own CSP from its own response headers |
| Other programs write a corner point once per face | Join equal points before counting open edges or volume |
| A file type that cannot be read | Say what to do instead ("export it as STEP"), not "unsupported" |
| STL, OBJ and PLY name no unit, and GLB often names a wrong one | Show the size, warn when it is hard to believe, let the person pick the unit and keep it with the file |

### Speed, caching, deploying
| What happened | Rule |
|---|---|
| A worker file cached for ever kept its old version | "Immutable" needs a content hash in **every** address that asks for the file, workers too |
| Service workers can serve an old site | Network first, the kept copy only without a connection; delete old caches on activate |
| Cloudflare adds a script that our CSP blocks | Check the live page's console, not only the local one |
| A 7.6 MB engine that few visitors need | Fetch it on first use, show the progress, keep it in a cache of its own that site updates do not clear |
| Work that cannot report progress looks hung to a watchdog | Announce it first, then only a long limit and Cancel apply |
| Large models filled a phone's memory | Share repeated geometry, free what a closed file used, draw only when something moves |

### Search engines
| What happened | Rule |
|---|---|
| Without WebGL the viewer page said only "Something went wrong", and a search engine may have no WebGL | Open every page with WebGL off and with script off: one heading, no error |
| Titles over 60 characters, one share picture for all pages, no 48 px icon: nobody saw it, because the pages looked right | Check the head of every built page in the build (`site/scripts/check-seo.mjs`) |

### Tests
| What happened | Rule |
|---|---|
| A check that slept 900 ms failed under load | Wait for the state, not for a time |
| Hidden text was counted as visible | Compare `innerText` (what shows), not `textContent` |
| `replaceChildren(null)` writes "null" | Filter empty children before calling the browser's own DOM methods |
| `home.html` missed `<link rel="icon" href="data:,">`, causing a 404 console error in real Chrome | Every standalone HTML shell carries an explicit icon link; assert zero console errors in browser suites |
| Five tabs (`Assembly`, `Disassemble`, `Demo`, `Plates`, `Checks`) ellipsized `Disassemble` on a 288 px phone | Keep phone tab labels <= 8 characters (`Apart` with `aria-label="Disassembly"`) and inspect real 288 px screenshots |
| Committed `projects.json` linked a gitignored `.buildpack.zip`, producing a 404 download link in fresh checkouts | Check `git ls-files` before advertising a zip in `projects.json` |

## 3. What to reuse

| Need | Copy | Notes |
|---|---|---|
| Look and feel | tokens at the top of `tools/viewer/css/viewer.css`, rules in `tools/viewer/DESIGN.md` | colours only as `:root` tokens, so a new project changes one block |
| Small DOM helper, no framework | `tools/viewer/js/core/dom.js` | `h()`, icons; text only, so no markup injection |
| Tooltips and tool explanations | `js/ui/tooltip.js`, `js/ui/toolhelp.js` | mouse, keyboard and long press; a test asks for one sentence per tool |
| Tool rail on desktop, "Tools" panel on a phone | `toolbar()` in `js/ui/shell.js` | one list of tools gives both |
| Bottom details sheet | `bindSheet()`, `summary()` in `js/ui/shell.js` | tap or pull |
| Files kept in the browser | `js/core/files.js` | IndexedDB; list, rename, remove |
| Read a file safely in a worker | `js/core/importer.js`, `tools/buildpack/*.mjs` | limits, time limit, plain error messages |
| Open STEP, IGES, BREP, FreeCAD, OBJ, PLY, OFF, AMF, glTF | `tools/buildpack/{formats,meshfiles,cad}.mjs`, `tools/viewer/vendor/occt-*`, `loadCad` in `js/workers/import.worker.js` | the engine is LGPL: keep it a separate file, with its licence and a link to its source |
| Tap to measure on a 3D model | `tools/viewer/js/core/measure.js`, `js/ui/measure.js`, `drawLens()` in `js/stage.js` | snapping, circle fit, draggable points, enlarged view under a finger |
| Check a mesh and colour the places found | `tools/viewer/js/core/printcheck.js`, `js/ui/printcheck.js` | long work as a generator in 12 ms slices, overlay sharing the model's points, a panel that shows only problems, tap to walk through them |
| Size any outline | `tools/viewer/js/core/shape.js` | cut a mesh, circle around and inside, widest, narrowest, areas; pure and tested |
| A slider with an exact number | `slider({exact: true})` in `tools/viewer/js/ui/shell.js` | typing, one step either side, 44 px on a phone |
| Built site plus real browser in one import | `tools/viewer/test/site_server.mjs` | the real security headers; suites run at the same time |
| Facts for a problem report | `tools/viewer/js/core/report.js` | shown before copying, never the file's name |
| `www` to the bare name | `site/www/` | a Worker of eight lines, so the site stays static |
| Live demo inside a page | `js/site.js`, `embedded()` in `js/main.js` | picture first, frame later, split between turning and scrolling |
| Offline, install, Android "Share" | `js/workers/sw.js`, `site/public/manifest.webmanifest`, end of step 2 in `site/scripts/sync-viewer.mjs` | change the list of files to keep |
| Security headers | `site/public/_headers` | strict CSP; test the site with these headers on, as `browser_site.mjs` does |
| Check titles, share pictures, links and the sitemap at every build | `site/scripts/check-seo.mjs`, `make_share.py` | no dependencies; has its own positive controls |
| Site frame: menu, search and share tags | `site/src/layouts/BaseLayout.astro` | Astro 5, static, on Cloudflare Workers |
| Browser tests without a framework | `tools/viewer/test/browser_site.mjs` | serves the build with its real headers; real touch drags, offline, file picker, 288 px checks, screenshots |
| Front-end rules as a test | `tools/viewer/test/frontend.test.mjs` | no emoji, no inline script, tokens only, no native `title` |
| Phone speed measurement | `tools/viewer/test/phone_bench.mjs` | slowed-down processor; not a real phone |

Not proven yet: iPhone and Safari, Firefox on a computer (the owner uses the site on a phone that may be Firefox), installing and sharing from a real share sheet.
