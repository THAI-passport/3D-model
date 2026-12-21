# TODO (Opus): hide / fade a part in the viewer, tool-name tooltips, and a UX pass

> **Status, Dec 21 (built by Claude, not Opus):** A, B and the do-first part of C (C1, C2, C3, C4, C7, C11, C12, C13) are built and pushed:
> `js/core/visibility.js`, `js/ui/visibility.js`, `js/ui/tooltip.js`, assembly view rendering, rail groups and the "Show tool names"
> switch, Copy link with camera and flags. Tests in `test/visibility.test.mjs` and `test/frontend.test.mjs`. Documented in
> `docs/VIEWER.md` 3.8 and `tools/viewer/DESIGN.md` 4.1. Not built: C5, C9, C10 (listed under "Next" in VIEWER.md); C8 is a rule for the
> PWA brief. Checked in the browser at 390, 820 and 1440 px (emulated); never on a real touch device.

Owner, Dec 21 (looking at assembly step 23 of 28 on a phone-sized layout): "I want to be able to hide selection, an option to hide the
part selected so I can see how the screw works inside. The choice is undoable, and we can have both a transparent mode and the part
entirely gone. Design this beautifully to support the hide and revert. The side panel does not really show what it does: show the
tool's name when the mouse hovers over it. The hidden part should still work as that part, not gone, just hidden, and reversible.
Any other improvement to the design and UI/UX is welcome."

Read first: `tools/viewer/AGENTS.md` (how the engine is built, section 7 front-end rules), `tools/viewer/DESIGN.md` (the locked
Blueprint look), `docs/VIEWER.md`. The code you will touch: `tools/viewer/js/views/assembly.js` (`apply`/`applyInst`, `select`, `pick`),
`js/ui/assembly.js` (toolbar, step card), `js/ui/shell.js` (`toolbar()`, popovers, toasts), `js/ui/plates.js`, `css/viewer.css`,
`test/`. **Nothing in `tools/viewer/` may name a project, a part or a dimension** (the repo rule, AGENTS.md; no test enforces it yet, so check by grep); the examples below are for you.
Any change under `js/` needs `tools/viewer/bundle.sh` and the new `dist/` committed. Verify at 390 / 820 / 1440 px, no console errors,
Hallmark linter `0 FAIL` (AGENTS.md section 7). CAD only: the viewer must keep saying nothing here was printed.

Three jobs, in this order: **A. hide and fade a part (undoable)**, **B. tooltips on the tool rail**, **C. the UX pass**.

Revision 3 (Dec 21) folds in two rounds of outside review (Gemini); round 2 changes are marked "(r3)". **You may push back on anything in this brief, including the owner's wishes
and my corrections to the review.** If you disagree, say so in your first report with a reason and a smaller alternative; do not silently
build something different and do not silently skip a requirement. Where the brief says "try both" or "default", the choice is yours.
This brief and `docs/TODO_VIEWER_PWA_IMPORT.md` do not overlap in files, so they can run at the same time, but both touch `js/` and
`dist/` only in tickets B and C of the other brief: do not run those at the same time as this one.

## A. Hide and fade the selected part

### A.1 What the owner wants, in their words, as requirements
1. Select a part (click it, or pick it in a list), then **hide** it (gone entirely) or **fade** it (see-through, still there). Either one
   shows what is behind: the use case is looking at how a screw sits inside the ring it passes through.
2. **Fully reversible**: one step back at any time, a "show everything again" button, and a per-part way back. No state is ever lost.
3. **Hidden is not removed.** The part stays in the model for everything that is not drawing it: the timeline, its pose and animation in
   every step (it keeps moving, so unhide at step 12 shows it exactly where step 12 puts it), explode, drill ops, the step card, the
   KNOWN/overlap checks, the data. Only its **presentation** changes. Do not delete it from the scene graph or the timeline.
4. Beautiful, in the existing Blueprint language (lines only, no shadows, no emoji, tokens only, sentence case).

### A.2 Naming (avoid a clash)
The toolbar already has **"Preview the next step"** (icon `ghost`, key G: draws the part the next step adds at 14 % opacity) and
**"X-ray the other parts"** (X). Do not reuse "ghost" for the new feature. Suggested words: **Hide** and **Fade**. Re-icon the old ghost
tool (a dashed outline of a part, "next step") so the two do not look alike, and keep both working together.

### A.3 State model (a small pure module, so it can be unit-tested without three.js)
- `visibility`: `Map<instanceId, 'show' | 'fade' | 'hide'>`; absent = show. Lives next to `opts` in the assembly view, **separate from
  the timeline's own `visible`** (a part not yet added is still "not there yet" whatever the owner chose; a hidden part that the
  timeline adds later stays hidden).
- Scope of one action: **this instance**, or **all copies of this part** (four pucks, six wedges: a checkbox or a segmented
  "This one / All copies" in the control). Instances of one part share a `part` id in the data already.
- History: a stack of states with `undo()`, `redo()`, `reset()` (show all). Cap about 50. Selecting and camera moves are not history.
- Survives: step changes, play/pause, scrubbing, explode, section cut, assembly <-> disassembly. Reset on: switching project or mode
  (say so in the "Reset" toast). Persist across a reload in `sessionStorage` per project+mode; also write it into the share link (C.7). **Load precedence:** a URL hash beats `sessionStorage`, which beats the default. Keep the hash short (one key per concern, instance ids not names, e.g. `hide=<id>,<id>`) and ignore, never throw on, a hash that names an instance that does not exist.
- Plates view: leave it as it is (a plate shows what prints; hiding a part there would mislead). Say that in the help.

### A.4 Rendering (in `applyInst`, where `opacity`/`holder.visible`/`raycast` are decided today)
- **Fade**: opacity about 0.16 with `depthWrite=false`, outlines kept but dimmer, no emissive, **not pickable by default** (clicks go
  through to the part behind) but pickable through the list and by a modifier (Alt-click). Faded must be told apart from X-ray at a
  glance. Prefer **solid, dimmed crease lines** (a lighter token colour, same width) over `LineDashedMaterial`: dashes need
  `computeLineDistances` on every edge mesh, shimmer when the camera moves and read as noise at phone size. Try dashes only if the dim
  line is not distinguishable from X-ray; add a small eye-off mark in the list either way.
- **Hide**: `holder.visible = false`, `raycast` off, and the things that belong to the part follow it (its label, its selection
  outline). **`drill` and `callout` operations name a group, not a part or instance** (see `viewer.schema.json`), so "follows the part"
  cannot be implemented as first written. Rule **(r3)**: an op with no `group` (the field is optional) or an empty group is always shown;
  otherwise it follows its **group**: hidden when **every instance in the group is hidden**, faded when every *non-hidden* instance is
  faded (so one hidden and three faded gives faded, not opaque), otherwise shown. The hole the drill makes belongs to the part being cut and stays
  drawn when the screw is hidden: that is the point of seeing the screw inside.
- **Precedence** of opacity states when several things want to change one instance's look (highest first; write it as a pure function
  with a table test): timeline-not-yet-added (not drawn) > user **hide** > user **fade** > X-ray of others > part-level `ghost` /
  hardware translucency > next-step preview > normal. Two rules fall out: a user fade is never made *more* opaque by anything below it,
  and hide always wins. **(r3) Section-cut clipping is not a tier**: it is spatial and orthogonal, so it clips every visible state
  (shown, faded, X-ray, ghost) equally; hidden parts are simply not drawn.
- **Active-step notice.** If the current step moves or adds a part that is hidden, show one line in the step card: "1 active part is
  hidden. Show" (a button, undoable like any other). The owner must not follow a step that moves something they cannot see without being told.
- Hide must not change the auto-camera framing or the explode centre (they use the timeline's bounds, not what is drawn), so a
  hide never makes the camera jump.
- The selected part must stay reachable after it is hidden: keep the selection (and its card) and show it as "Hidden" with a one-click
  Show. Do not deselect on hide.

### A.5 The controls (design this carefully; mock at three widths before coding)
1. **Selection bar**, appears when a part is selected. **(r3) Two layouts, because 44 px targets cannot fit eight controls in 390 px:**
   **desktop (over 640 px)**: a compact top-centre bar with everything below; read-only details (what it is, the step that adds it, copy
   count, the clearance involving it) sit in the right panel with **no duplicate action buttons** (that is C.3). **Phone (640 px or less)**:
   a single 44 px row at the top of the stage with only `Show | Fade | Hide` and a `More` button; `More` opens a sheet over the stage with
   `All copies`, `Isolate`, `Focus`, `Undo` and the read-only details. The **playback dock stays untouched** (the owner steps while
   inspecting a part). While a part is selected on phone, the hidden chip collapses to a count badge inside that same top row so the two never
   overlap; test at 390 px that the row, the badge, the sheet and the dock never collide. Desktop content: the part name (mono id small), a **three-state segmented control `Show | Fade | Hide`** (the current
   state pressed), `This one / All copies`, `Isolate` (hide everything else; toggles back), `Focus` (frame it), `Undo`. Keyline panel,
   pressed = ink fill, no card inside a card (AGENTS.md section 7).
2. **A "hidden" chip, always visible while anything is hidden or faded**, top-left of the stage: `2 hidden, 1 faded` with a **Show all**
   button and an **Undo**. This is the safety net: the owner must never wonder why a part is missing. Clicking the chip opens the parts
   list (A.5.3).
3. **Parts list** (new tab or drawer in the left panel, grouped by sub-assembly, search box): one row per part and a count of copies,
   an eye toggle (three states, tap cycles Show, Fade, Hide; long-press or the row menu for "this copy only"), a swatch with the part
   colour, hover highlights the part in 3D (and the reverse: hovering a part highlights its row). Parts the timeline has not added yet
   are listed dimmed ("added at step 14"), so the owner can pre-hide before they appear.
4. **Toast with an action**: "Hid the ring screw. Undo" (extend `toast()` to take one action button; keyboard reachable; stays 6 s).
5. **Keyboard**: `H` hide selection, **`T` fade selection** (default; `V` is also free today and is a fine alternative, your call: pick
   one and list it), `Shift+H` show all, `I` isolate, `Ctrl/Cmd+Z` and `Ctrl/Cmd+Shift+Z` undo and redo visibility, `Esc` deselects.
   Taken today in `main.js onKey`: Space, arrows, 1-4, **a-f (mode letters, so `F` is not free)**, X, G, E, S, Esc, `?`. `onKey`
   returns early on any Ctrl/Meta/Alt combo or when the target is a text field, so undo and redo need **their own branch placed before that
   line, guarded so it does nothing while the focus is in an input or textarea** (the browser's own text undo must keep working there).
   List all keys in the help dialog (`<dialog>`, not `alert`).
6. **Context menu** on a part: **right-click on desktop only**. A touch long-press on the canvas is not used: it collides with
   orbit and pinch, and the selection bar and the parts list already cover touch. A popover, not a browser menu; Hide, Fade, Isolate,
   Focus, Show hidden; it must close on Esc and return focus.
7. Motion: state only (120 ms opacity ramp when a part fades or hides, so it is easy to follow; none under reduced motion).
8. Copy examples: "Hide this part", "Fade this part", "Show all", "2 hidden, 1 faded", "Undo hide". Sentence case, no emoji.

### A.6 Tests and gates (add to `tools/viewer/test/`)
- Pure-module tests: hide, fade, show, all-copies scope, undo/redo order, reset, history cap, serialise/restore.
- **Positive control** for requirement 3: at every step the pose of an instance is identical whether it is shown, faded or hidden (the
  test drives the timeline to several `t` and compares the matrices); and the overlap/KNOWN checks do not change.
- Pick test: a hidden instance is never returned by `pick`; a faded one only with the modifier.
- Three more invariance tests: **(1) camera focus** frames the part's own bounds and never a hidden part's neighbours by accident, and a
  hide never changes the auto-framing; **(2) explode** uses the same centroid with and without hidden parts; **(3) assembly and
  disassembly** end in identical visibility state for a part hidden before the switch (the `undo` reversal does not reset it).
- The **precedence** function (A.4) has a table test with every pair, and the `drill` / `callout` rule has tests for: a group with one
  hidden and three faded (stays faded, not opaque), a half-hidden group, and an op with no `group`. A section cut clips a faded part.
- **(r3)** A part hidden in the parts list **before** its step arrives stays hidden when the step plays and triggers the active-step
  notice; a part hidden while in Disassembly is still hidden after switching back to Assembly.
- The **`Ctrl/Cmd+Z` guard**: with focus in a text input, undo does not touch the visibility history.
- Front-end rules test still passes (no emoji, no pop-ups, no hard-coded colours, `prefers-reduced-motion`, focus ring).
- Report in the commit what was verified (tests, widths, linter) and what was not (no real-device touch test unless you have one).

## B. Tool names on the rail (the "side panel does not show what it does")
Today each tool is a bare icon with a native `title`, which is slow, invisible on touch and unlabelled for the owner. Replace that:
1. **A tooltip that opens on hover and on keyboard focus** (immediately on focus, about 250 ms on hover, no delay when moving to the next
   tool): the **name** and the **shortcut** as a key cap (`Follow the steps`, `X-ray the other parts  X`). Placed to the side of the vertical
   rail, never off-screen, never covering the tool you are on. Same line-only style as the existing in-scene part-name label (keyline,
   paper ground, no shadow). `role="tooltip"`, `aria-describedby` on the button, dismissible with Esc.
2. **Touch**: a tap runs the tool as now; a long-press (about 400 ms) shows the name without running it. **(r3)** Give rail buttons
   `-webkit-touch-callout: none; user-select: none` so iOS does not open its own callout, and cancel the long-press timer on
   `pointermove` over 8 px or on `pointercancel`, so scrolling the horizontal phone rail never shows a tooltip or fires a tap. Also a **"Labels" toggle at the
   rail's foot that widens the rail into icon + name rows** (the owner can leave it open; remember it in `localStorage`). On phone the
   rail becomes a horizontal strip, so the label goes under the icon or in a sheet: design it, do not just shrink the desktop one.
3. **Group the rail** with the existing separators and give each group a one-line accessible name (View, Show, Section, Capture), and
   keep `aria-pressed` right so the pressed state says what is on. Add the new Hide/Fade entry to the rail too (it opens the selection
   bar or the parts list when nothing is selected).
4. Apply the same tooltip component to the dock buttons (prev, play, next, speed) and the header icons, so there is one pattern.
5. Test: every `[data-tool]` has a visible name on focus, the tooltip text equals its `aria-label`, no tooltip uses a colour that is
   not a token.

## C. Other UI/UX improvements (do what fits; each is optional, in rough order of value)
Review split (Dec 21): **do first** C1, C2, C3 (merged with A.5.1), C4, C7, C11, C12, C13. **Later, written down and not built now**:
C5 (gizmo), C9 (playback loop and hold), C10 (section cut with hide); they are good but each is a project of its own. The owner asked for
improvements, so deferred is not rejected: list them in `docs/VIEWER.md` under "Next". Also note that C8 must never auto-open or
auto-restore anything that came from a file the user brought (see `docs/TODO_VIEWER_PWA_IMPORT.md`, S.8): only the owner's own toggles.
Seen in the owner's screenshot (assembly step 23 of 28, narrow layout):
1. **The step list is hidden under the options.** The "Build options" block takes a third of the panel and the list shows steps 18-22
   while the title says step 23. Scroll the list so the **current step is always in view** (and keep it there on step change), and make
   Build options **collapsible**, summarised in one line when closed (`Ring screws on, safety pins off, focal rail on`).
2. **The switch reads wrong.** On and off are a white box with a dark square or a grey square: unclear which is on. Use a clear on/off
   switch, with the word or a check mark (not colour alone), in the keyline style.
3. **Selection card (r3: the read-only half of A.5.1, no action buttons of its own).** The right panel already has a step card; add a
   selected-part card (name, what it is, which step adds it, its copies, print time and grams if known, the clearance or finding that
   involves it). The hide / fade / focus actions live only in the selection bar (A.5.1); on phone the same details appear in its `More` sheet.
4. **Focus on a part:** double-click or tap-twice frames it (camera eases to fit its bounds); with a documented shortcut (not a-f). Click on
   empty space or `Esc` deselects.
5. **Orientation:** a small view gizmo or a clearer camera group (front / back / side / top / iso) so five unlabelled camera icons
   are not the only way to turn the model; the tooltips from B help; a "reset view" tool.
6. **Part names in 3D:** the hover label exists ("Tilt knob (v3)"); on touch show it on tap, and let a tap on a step-card part chip
   select and highlight that part.
7. **Share view:** a "Copy link" tool that writes camera, step, build options, x-ray/outline flags and hidden/faded parts into the URL
   hash, so the owner can send exactly this view to a phone. Restore it on load (the demo page is static, so it must be client-only).
8. **Remember the owner's toggles** (x-ray, outlines, preview next step, labels, speed) in `localStorage`, per browser.
9. **Playback:** loop one step, and a "hold" at the end of a step; arrow keys step, Space plays (already), `[` and `]` for previous /
   next optional step; show the step's shortcuts in the step card header.
10. **Section cut with hide:** make the section popover show where the cut plane sits (a thin line in the 3D view) and let it ignore
    hidden parts' cap faces; check that section, explode and hide compose without visual glitches.
11. **Empty, loading, error states** for every new region (the parts list with no match, the chip with nothing hidden is absent).
12. **Accessibility:** announce visibility changes in a polite live region ("Ring screw hidden"), the parts list as a real list with
    `aria-pressed` toggles, contrast checked on the faded outline, and everything operable without a mouse.
13. **Performance guard:** the hide state changes opacity and visibility only, no geometry rebuilds; keep render-on-demand (request a
    frame on change) and the load budgets in `docs/TODO_VIEWER_PERF_UI.md`.

## Done means
- A, B and as many of C as you judge worth it, each with tests; `tools/pipeline.sh projects/fresnel-300mm-bezel viewer` green;
  `tools/viewer/bundle.sh` run and `dist/` committed; `tools/selftest.sh` passes if anything outside `js/` and `css/` changed.
- `tools/viewer/DESIGN.md` gets the new components (tooltip, three-state eye toggle, selection bar, hidden chip) and
  `docs/VIEWER.md` gets a short "Hide and fade" section; `tools/viewer/AGENTS.md` mentions the visibility state module.
- Screenshots (or a clear statement that you had no browser) at 390 / 820 / 1440 px of: nothing selected, a part selected, a part
  faded, a part hidden with the chip, the parts list, a tooltip, and the phone rail.
- Rebuild and commit the viewer data if the data builder changed; push to `main` (no PR), as in `AGENTS.md`.
