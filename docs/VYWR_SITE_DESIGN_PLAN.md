# vywr.app: site design plan (Dec 21)

Domain: **vywr.app**, bought by the owner on Dec 21 and held in his Cloudflare account. Recorded here, in `site/astro.config.mjs`
(`site`), `site/wrangler.jsonc`, `AGENTS.md`, `docs/ASTRO_SITE.md`, `docs/VIEWER.md` and `tools/viewer/AGENTS.md`. Deployed Dec 21 at the
owner's request (`docs/ASTRO_SITE.md` section 6); P2 is done, the `www` redirect too (Dec 22). Logo and tagline: `docs/BRAND.md`.

This is the plan for what the site looks like and says. The build already exists (Astro 5 in `site/`, the viewer engine in
`tools/viewer/`, `docs/VIEWER_SITE.md`); this page decides the design on top of it. Design rules that already bind every page:
`tools/viewer/DESIGN.md` (Blueprint tokens, no shadows, no emoji, no pop-ups, sentence case) and the strict CSP in `site/public/_headers`.

## 1. Who comes, and what they came to do
| Visitor | Arrives from | Wants in the first 10 seconds | The page that serves it |
|---|---|---|---|
| A maker with a file | a link, a forum post, a `.3mf` or `.buildpack.zip` someone sent | open it and see every part, step and plate | `/viewer/` (drop zone on `/` leads there) |
| A curious builder | search, a shared project link | what the device is, what it costs to print, whether it was ever printed | `/projects/<id>/` |
| A developer or agent author | GitHub, the spec | how a package is made and checked | `/spec/`, `/pipeline/` |
| The owner | bookmark | his own projects and his saved files | `/viewer/` (My files) |

The first row is the product. Every other page exists to send people there or to explain what they will see.

## 2. Positioning
- Name: **vywr** (say "viewer"). Lower case everywhere, including the wordmark; `.app` only in the address and the footer.
- Logo: an exploded box, the lid lifted off its body on dashed explosion lines, in the Blueprint line style; files and rules in `docs/BRAND.md`.
- Tagline (Dec 21): **"See how it goes together before you print it."** It names the moment vywr is for (before the printer runs)
  and what you get (how the parts fit), in eight plain words, with no product jargon. Was: "Open a 3D build package and see every part,
  step and print plate, in your browser." That sentence is now the lead under the tagline, with the file types spelled out.
- Proof line under it: "Nothing is uploaded. CAD only until someone records a print." The honesty badge is part of the brand, not a
  disclaimer: every number on the site says where it comes from.
- What it is not: not a slicer, not a model marketplace, not a cloud service. Saying so on the page stops the wrong expectations.

## 3. Information architecture
```
/                 landing: drop zone hero, 3 steps, featured projects, privacy promise, CAD-only line
/viewer/          the app (tools/viewer, unchanged): Open, My files, Assembly / Disassembly / Print plates / File
/projects/<id>/   one page per project: poster, facts, plates and hours, bought hardware, claims, Open / Download
/spec/            the .buildpack.zip format (from docs/BUILDPACK_SPEC.md), with the three example packages to try
/pipeline/        how the prompt-to-print pipeline gates a design (from docs/PIPELINE.md)
/privacy/         new: what runs where, what is stored on the device, what is never sent (short, plain)
/404              exists
later: /create (BYOK runner, docs/TODO_BYOK_AGENT_PIPELINE.md), /gallery (packages others publish)
```
Navigation: wordmark (home), Viewer, Projects, Spec, Pipeline, GitHub. On a phone: wordmark + "Open viewer" button + a menu button
that opens an in-page panel (no native pop-up). Footer: privacy, spec version, licence (once decided), "CAD only" line.

## 4. Visual system: Blueprint, extended from the app to pages
Keep one system. The site uses the viewer's tokens (`--color-paper`, `--color-ink`, `--color-accent`, `--color-note`, the 4 px space
scale, radius 0, keylines only), so moving from `/` to `/viewer/` feels like opening the drawing, not leaving the site.
- **Type**: Chakra Petch 600 for page and section titles only; IBM Plex Sans for prose and controls; IBM Plex Mono for every number with
  its unit (plates, hours, grams, mm). Body 16 px on pages (the app keeps 15 px). Measure 64 to 72 characters.
- **Signature motif**: the dimension string from the viewer timeline (hairline, 45 degree ticks) used as the section divider and under the
  hero, with a real measurement on it ("300 mm lens", "7 plates", "35.2 h"). One motif, used sparingly; no other decoration.
- **Grid**: the 24 / 120 px drafting grid shows only behind the hero poster and the drop zone, as it does behind the 3D canvas.
- **Colour use**: the sheet is the colour. White ink for primary actions, amber (`--color-note`) only for "CAD only" and caveats, red only
  for errors. No gradients, no glow, no stock 3D renders.
- **Imagery**: real renders of the projects only, drawn as line art on the sheet (edges in ink, faces one step lighter), made by the
  viewer itself in headless Chrome at build time. No photos until a print exists; then a photo carries its date and printer.
- **Theme**: dark Blueprint only for launch. A light "whiteprint" theme (white sheet, blue ink) is a later, optional token set.

## 5. Page designs
**Landing (`/`)**, top to bottom, all of it readable on a 390 px phone without zooming:
1. Hero: the one line (section 2), the proof line, and a **drop zone** the size of a card: "Drop a .3mf, .stl or .buildpack.zip, or
   choose a file". Choosing a file goes to `/viewer/` and opens it there (no upload; the file is handed over in the same tab). Beside it,
   a line-art poster of the Fresnel bezel exploded, with the dimension string under it.
2. "How it works" in 3 numbered steps: open a file; step through the assembly; check the plates before you print. Each step is one
   sentence and one small screenshot crop of the real app.
3. Featured projects: one row per project (poster, title, plates and hours in mono, "CAD only" chip, Open and Details). Fewer buttons
   than today: "Open" (whole device) and "Details"; plates-only and download move to the project page.
4. Privacy promise in three short lines (runs on your device; files stay in your browser; no account), linking `/privacy/`.
5. For developers: one paragraph on the open format and the pipeline, links to `/spec/` and GitHub.
**Project page (`/projects/<id>/`)**: poster; a facts table (parts printed / bought, plates, total hours, longest plate, filament, printer
profile, last design change); the plate list with hours; bought hardware; claims and what is not verified, copied from the package;
buttons Open in viewer, Print plates only, Download package. One honest line about print status at the top.
**Viewer (`/viewer/`)**: unchanged design (DESIGN.md). Only additions: the wordmark links home; the empty state matches the landing drop zone.
**Privacy (`/privacy/`)**: what the page loads (only its own files), what it stores (My files in IndexedDB, view settings), what it never
does (upload, analytics cookies, third-party requests), and how to clear it.

## 6. Interaction and motion
- No autoplaying WebGL on the landing page: the poster is a static image (fast first paint, works without GL, no CSP exceptions). The live
  3D starts when the person opens the viewer.
- Motion only to show state (drop zone highlight, progress), 150 to 200 ms, none under `prefers-reduced-motion`.
- Every action is a real link or button; no hover-only content; 44 px touch targets; visible focus ring (the accent line).

## 7. Budgets and quality bars
- Landing: under 120 KB before images, posters under 60 KB each (WebP), LCP under 1.5 s on a mid phone.
- Zero third-party requests on every page; the CSP in `_headers` stays as strict as `tools/viewer/index.html`.
- WCAG 2.2 AA contrast on the sheet (the tokens already meet it; keep the muted text at 6:1 or better).
- Hallmark sloplint 0 FAIL on every page; the browser test (`tools/viewer/test/browser_csp.mjs`) extended to the built site.
- Copy: no emoji, no exclamation marks, sentence case, numbers with units, "CAD only" wherever a number could be read as tested.

## 8. Phases
| Phase | What | Needs from the owner |
|---|---|---|
| P0 | Domain recorded, design plan (this page) | nothing |
| P1 | Landing redesign per section 5, `/privacy/`, line-art posters and OpenGraph images made by the viewer at build time, favicon and wordmark | approve the one line and the wordmark |
| P2 | Deploy to Cloudflare Workers Static Assets, `vywr.app` + `www` redirect, header check on the live site | Cloudflare account, domain DNS, licence choice, repo public or not |
| P3 | Installable and offline (Ticket C): manifest, service worker, update toast, open `.3mf` / `.buildpack.zip` from the phone's files | nothing beyond P2 |
| P4 | Gallery of packages others publish (validated, fingerprinted, never executed) | whether to accept outside packages at all |
| P5 | `/create` BYOK runner on a separate origin (`run.vywr.app`), docs/TODO_BYOK_AGENT_PIPELINE.md | cost and abuse limits |

## 9. Open decisions (owner)
1. Licence for the code, the format and the models (blocks P2: the site links to the repo).
2. Whether the GitHub repo is public at launch (the landing page links to it today).
3. Analytics: none (current plan) or a cookieless counter; none keeps the privacy page to three lines.
4. A light theme, and whether project pages may show print photos once a print exists.
5. Whether `vywr.app` hosts only this repo's projects or packages from other people (P4).
