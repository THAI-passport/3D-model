# Design: assembly viewer

The locked visual system of `tools/viewer/`. Every change to the viewer's look reads this first; change it on purpose, the file is
the rule. The tokens themselves live at the top of `css/viewer.css` (the source of truth); this page says what each one is for.
Built with the Hallmark skill (github.com/nutlope/hallmark), checked with its `sloplint.mjs --scope app`. Rules that every front-end
change must keep are in `AGENTS.md` section 7.

## 1. System
- Genre: modern-minimal. Shape: app screen (a tool someone works in, not a page someone reads).
- Theme: Blueprint, cyanotype sheet: a prussian-blue drafting sheet, white line for ink, keylines instead of cards, no shadows.
- Axes: mid paper / geometric-sans display / neutral accent. Posture: drenched (the sheet is the colour; there is no other field).
- Signature: the timeline is a dimension string. One hairline across the dock, a 45 degree tick at every step boundary, the
  current step drawn in heavy ink. It measures the real assembly, so it is the one thing that carries the drafting look.

## 2. Tokens (roles)
```css
--color-paper / -2 / -3   sheet; panels and toolbars (one step darker); wells, inputs, the checks page head row
--color-ink / -2          text and line; secondary text on dark wells
--color-muted             labels, captions, counts (6.2:1 on the sheet)
--color-rule / -2         1px keylines; quiet dividers
--color-grid / -2         the 24 px / 120 px drafting grid, only behind the 3D view
--color-accent            the white line: primary fill, current step, selection, focus ring. Never decoration
--color-accent-ink        text on an accent fill
--color-note              the one annotation colour (amber): "after printing" work, design findings, known gaps, tight margins
--color-error             failures only (a failed check, a load error)
--font-display            Chakra Petch 600: step title, panel titles, page title. Never on labels, buttons or data
--font-body               IBM Plex Sans 400 prose, 500 labels and controls
--font-outlier            IBM Plex Mono 500: a measurement with its unit, a step number, a check's numbers. Nothing else
--3d-*                    hex colours for the three.js scene (three.js cannot read oklch); js/core/theme.js reads them
--3d-measured             faces picked in Measure, Area
--3d-overhang, -thin, -open   Print check only: orange, magenta, red, always next to their name in the panel, never colour alone
```
Spacing is a 4 px scale (`--space-*`). Type scale ratio about 1.15 (`--text-xs` 12 px to `--text-2xl` 24 px), body 15 px. Radius 0
everywhere, `--rule-hair` 1 px, `--rule-heavy` 2 px. Fonts are self-hosted from `fonts/` (Latin subsets, SIL OFL, 72 KB).

## 3. Surfaces
- Lines only: a 1 px keyline on every surface. Depth is a second line, a heavy line or a one-step darker ground; never a shadow,
  a blur or a lifted card. No card inside a card: a card's inner groups are parted by a rule.
- The 3D view sits on the sheet with the drafting grid behind it; the canvas is transparent.
- Selected and current: a 2 px ink rule on the leading edge plus the darker ground; pressed tools invert (ink fill, sheet text).

## 4. Controls
- Primary: ink fill, accent-ink text, square, 36 px tall (44 px hit target on touch). One primary per view.
- Secondary: 1 px ink keyline, transparent, same size. Icon tools: 36 px square, keyline on hover, inverted when pressed.
- Inputs and selects: square, 1 px rule on paper-3. Range inputs: accent-color ink.
- Every control has rest, hover, active, focus-visible (2 px white outline, instant), disabled (muted text and a dashed rule,
  never opacity alone) and, where it applies, pressed or current.

### 4.2 Phone and view angles (Dec 22)
- **View cube** (`#cube`, `ui/viewcube.js`): six flat faces, 1 px rule, turned by CSS with the camera. A tap on a face looks from there. It is
  `aria-hidden`: the Views tool holds the same angles as named buttons for keyboard and screen reader.
- **One bar on a phone** (owner: the first version was "a bit too cluttered"): 52 px, size and count on the left (tap or pull for the sheet, at most 58 %),
  Fit and Tools on the right. No floating box over the model except the cube, two icons in the header, no drafting grid behind the floor grid,
  no tabs when there is nothing to switch to. Anything new goes in Tools, and a tool that does nothing for this file is left out.
- **Check at 288 px too**: the owner's phone has a large display size, so 390 px is not the narrow case. One scroller at a time: a list inside a dialog
  has no scroll of its own, and nothing scrolls sideways.
- **Tools on a phone**: three tiles across, icon over name; "What do these do?" turns them into a list with one sentence each (remembered).
- Popovers on a phone are sheets at the bottom of the 3D view, above any message.

### 4.1 Components added with hide and fade (Dec 21)
- **Tooltip** (`#tt`, `ui/tooltip.js`): one element for every icon button, `--color-paper-3` ground, 1 px rule, the tool name plus a
  `kbd` key cap. Shows after about 250 ms of hover, at once on keyboard focus, with no delay when moving between neighbouring tools;
  `Esc` hides it; on touch a 400 ms long-press shows it without running the tool. Buttons get `data-tip` and `aria-label` from one
  call, `tip(name, key)`; never a native `title`. It sits on `--z-tooltip` and takes no pointer events.
- **Rail groups and tool names**: the rail is four named groups (View, Show, Section, Capture) parted by a hairline. "Explain
  the tools" at its foot widens the rail into icon + name + one sentence each (remembered per browser); a phone has no rail (4.2).
- **Three-state eye toggle** (`button.eye` in the parts list): shown, faded, hidden. One press moves to the next state; the accessible
  name says the state and the next action, and a word chip repeats it so state is never colour alone. `aria-pressed` is true when the
  part is not shown. Hit area 36 px, 44 px on touch.
- **Selection bar** (`#selbar`): the selected part's name and state, a Show | Fade | Hide segmented control (the pressed segment is
  underlined, ink on paper-3), then copies / isolate / focus / undo / clear. On a phone it is one 44 px row (Show | Fade | Hide) and a
  More button that opens the same actions as a sheet.
- **Hidden chip** (`.vchip`): "2 hidden, 1 faded" with Show all and Undo; on a phone only the count and two icon buttons. It is absent
  when nothing is hidden or faded.
- **Context menu** (`.ctxmenu`, desktop mouse only): right-click on a part; `role=menu`, arrow keys, `Esc` closes and returns focus.
- **Rendering**: faded is about 16 % opacity with no depth write and dimmer solid creases (`--3d-edge-faded`); hidden is not drawn and
  not picked. The change is eased over 120 ms, instant under `prefers-reduced-motion`.

## 5. Motion
- State only: `--dur-micro` (120 ms) for hover and press, `--dur-short` (220 ms) for the drawer and toasts. Transform and opacity
  only. The progress lines are set per frame by JS, never transitioned. Under `prefers-reduced-motion` everything ends at once.

## 6. Copy
- Sentence case everywhere, labels included; no tracked capitals, no eyebrows, no middle-dot meta strings, no emoji.
- A unit on every figure, figures in tabular numerals. Say "CAD only" wherever a result could be read as a print test.

## 7. Variants
- Annotation colour: Blueprint keeps the white line as its only signal. The viewer adds one amber (`--color-note`) because
  "after printing" steps and design findings must stand apart from assembly steps at a glance; it is never used for decoration.
- Whiteprint (light sheet) is the planned light mode; not built yet.

## Exports
`css/viewer.css` `:root` holds every token. No Tailwind or DTCG export yet.
