# vywr brand: logo, tagline, files (Dec 21)

Name **vywr** (say "viewer"), lower case. Domain **vywr.app** (owner's, on his Cloudflare account; live since Dec 21).

## Tagline
**See how it goes together before you print it.**

Lead under it on the landing page: "Open a `.3mf`, `.stl` or `.buildpack.zip` and step through every part, assembly step and print
plate, with the checks that passed and the hours each plate takes. It runs in your browser; nothing is uploaded."

Short forms: "See how it goes together." (social bio, app stores); "Every part, every step, every plate." (a second line where room allows).
The honesty line stays with the brand, not in small print: "CAD only until someone records a print."

## Logo
The mark is an **exploded box**: the lid lifted off the body, with dashed explosion lines between them, drawn as a drafting sheet would:
white ink line on prussian blue, square joins, no gradients or shadows (`tools/viewer/DESIGN.md`). It shows what vywr is for, a part
lifted out of its assembly so you can see how it goes in, and it still reads as a box with a lid at 16 px. The wordmark is "vywr" in
Chakra Petch 600 (the viewer's display face), converted to outlines so no font is needed. Colours are the viewer tokens, converted from
oklch to sRGB: sheet `#0d3970` (`--color-paper`), ink `#eef6fd` (`--color-ink`), lid sides `#a6c2d9` (`--color-muted`).

| File (`site/public/brand/`) | Use |
|---|---|
| `vywr-mark.svg` | the mark alone, white ink, transparent: page header, on the blue sheet |
| `vywr-icon.svg` (= `site/public/favicon.svg`) | mark on a blue square: favicon, app icon |
| `vywr-icon-32/48/96/180/192/512.png`, `site/public/favicon.ico` | search result and tab icon (48, 96, ico), Apple touch icon (180), PWA icons (192, 512), logo for search engines (512) |
| `site/public/og/<page>.png` (1200 x 630) | picture shown when that page is shared (`site/scripts/make_share.py`) |
| `vywr-logo.svg` | mark + wordmark, white ink, transparent: on dark grounds |
| `vywr-logo-on-blue.svg` / `.png` (1200 px) | the lock-up on its own sheet: slides, profiles |
| `vywr-logo-whiteprint.svg`, `vywr-mark-whiteprint.svg` | blue ink on white: README, print, light pages |

Clear space around the lock-up: half the mark's height. Smallest size: mark 16 px, lock-up 80 px wide. Do not recolour beyond the two
sets above, add effects, or set the wordmark in another face.

## Rebuild
`python3 site/scripts/make_brand.py` writes every file above from code (fontTools reads the woff2; `rsvg-convert` from `brew install librsvg`
makes the PNGs). Change the drawing there, never by hand in the SVGs.

Not done: a trademark search on "vywr", and a check that the mark does not resemble an existing logo; both are the owner's call before launch.
