---
name: vywr-viewer-web
description: >-
  Add a CAD model to the interactive web viewer or modify tools/viewer/ and site/ (vywr.app)
  while obeying all design-token, CSP, mobile-288px, multi-project, and browser-test rules.
  Use whenever touching viewer.json, export_parts.scad, tools/viewer/, or site/.
---

# Web Viewer & `vywr.app` Site Workflow

Always read `tools/viewer/AGENTS.md` and `docs/WEB_PLAYBOOK.md` before changing the viewer or site. This skill consolidates the mandatory checks and pitfalls learned across Dec 18–26.

## 1. Adding or Updating a Project Model in the Viewer
1. Ensure `tools/pipeline.sh projects/<p>` is green first.
2. **Always ask about an interactive demo first (owner, Dec 26)**: before writing `viewer/viewer.json` or packaging a release `.buildpack.zip`, ask the user whether they want an interactive **Demo** tab (`"demo"` in `viewer.json`, e.g. `spin_launcher` or `mechanism`) showing how the printed device works, or Assembly + Disassembly + Plates only — unless their prompt already answered it. Static items (brackets, covers, spacers) usually need no demo; moving toys, launchers, hinges, and optical mounts often benefit from one.
3. Scaffold once: `tools/python.sh tools/build_viewer.py projects/<p> --init` (or `--plates-only` for plates without assembly steps).
4. Author `projects/<p>/viewer/viewer.json` + `viewer/export_parts.scad`:
   - `export_parts.scad` emits each part in its **assembled pose** and echoes `VIEWERPARAM name=value`.
   - Always include `"disassembly"` using `"undo": "<assembly step id>"` so disassembly stays derived (never retyped).
   - If the user confirmed an interactive demo, add declarative `"demo"` (`kind: "spin_launcher"` or `"mechanism"`, mandatory honest `caveat`, zero hardcoded physics numbers — `build_viewer.py` computes exact mass/CoM/inertia straight from the exported CAD meshes).
   - Keep `"options"` only for switches people genuinely use; **delete dropped/unwanted features everywhere at once** (spec, steps, checks, docs — never leave struck-through dead options).
   - Set `camera.focus` and `camera.follow` on steps that move large sub-assemblies (`@group` or long `dp`).
   - Tag every unprinted/untested step with `notVerified`; never imply a print test.
5. Build and test (NEVER commit data built with `--no-checks`):
   ```bash
   tools/pipeline.sh projects/<p> viewer
   ```
6. Refresh `tools/viewer/projects.json` (and `dist/` if `js/` changed):
   ```bash
   tools/viewer/bundle.sh
   ```
   (`bundle.sh` only advertises `.buildpack.zip` links that are git-tracked so committed `projects.json` never carries 404 download links.)
7. **Multi-project rule (Dec 26)**: after editing any generic viewer code or test, run `tools/viewer/test/*.test.mjs` against **at least two projects — one WITH a `demo` (`spin-battle`) and one WITHOUT (`fresnel-300mm-bezel`)** using `VIEWER_DATA=projects/<p>/exports/viewer`, plus `test/browser_demo.mjs` and `test/browser_site.mjs` when Chrome + Puppeteer are present!

## 2. Front-End, Phone (288 px), CSP & File-Reader Rules
1. **Front-end tokens (`test/frontend.test.mjs`)**: no emoji, no `alert`/`confirm`/`prompt`, no inline script, no raw hex colours outside `:root` tokens in `viewer.css`, no `innerHTML`, filter nulls before `replaceChildren(...)`.
2. **Real phone width is 288 CSS px** (plus 390, 820, 1440):
   - Keep what must be seen on the **first screen**; minimize box count (one bar on phones).
   - One scroller per page (window — no `overflow-y: auto` on `body`). Test swiping with real CDP touch events (`Input.dispatchTouchEvent`), not by reading CSS.
   - Touch has no hover: every tool needs a short text description; ignore phantom clicks for 400 ms after a tap; give every tap-based tool **Undo** (even for Clear) + exact numeric input from v1.
3. **File readers & state hygiene**:
   - Test with real exporters' quirky files (inches, ZIP64, multi-instance Bambu plates, stray STL bytes) alongside hostile fixtures.
   - **Open two files in a row** in every file-opening test (catches leaked mesh-id caches and sticky per-file settings like overhang angle!).
   - Test `instanceof Uint8Array`, never `file.bytes` (Chrome `File` has a `.bytes()` method).
   - Scope DOM queries by tag (`button[data-view]`, not `[data-view]`, which matches `<body>`).
   - Version every immutable asset URL, **including web workers** (`?v=<hash>`).
   - Escape `<` inside `<script type="application/ld+json">`.
4. **CSP, WebGL-off & Browser Tests**:
   - Always test new libraries and UI changes under the **real CSP headers** (`test/browser_site.mjs`) — searching source text for `eval` misses Emscripten `newFunc(Function, ...)`.
   - Test every page with **WebGL off** and **script off** (search engines must see a real heading, not "Something went wrong").
   - Wait on state (`!stage.glide`), never `sleep(900)`; use `polling: 100` in Puppeteer `waitForFunction` (background tabs pause rAF); use `process.cpuUsage()` for speed benchmarks.
   - After `cd site && npm run build && npx wrangler deploy`, check the **live site console** for edge-injected scripts (Cloudflare Web Analytics vs strict `script-src 'self'`).
