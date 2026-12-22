#!/usr/bin/env python3
"""Draw the vywr logo set into site/public/brand/ (and site/public/favicon.svg). Re-run after changing anything here; docs/BRAND.md
says what each file is for.

The mark is an exploded view of a box: the lid lifted off the body, with dashed explosion lines between them, drawn in the
Blueprint line style of the viewer (white ink on the prussian-blue sheet, tools/viewer/DESIGN.md). It says what vywr does (a part
lifted out of its assembly so you can see how it goes together) and it reads at 16 px. The wordmark is "vywr" in Chakra Petch 600,
the viewer's display face, converted to outlines so the files need no font.

Needs Pillow, fontTools + brotli (to read the woff2) and, for the PNGs, rsvg-convert (brew install librsvg).
usage: python3 site/scripts/make_brand.py
"""
import math, os, shutil, subprocess, tempfile
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
OUT = os.path.join(SITE, "public", "brand")
FONT = os.path.join(SITE, "public", "fonts", "chakra-petch-latin-600-normal.woff2")


def oklch_hex(L, C, h):
    """oklch -> sRGB hex (the viewer's tokens are oklch; SVG favicons and PNGs need sRGB)"""
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l_, m_, s_ = L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    rgb = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
           -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    enc = lambda x: 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055
    return "#" + "".join("%02x" % round(max(0, min(1, enc(c))) * 255) for c in rgb)


# tokens from tools/viewer/css/viewer.css
PAPER = oklch_hex(0.35, 0.105, 256)      # --color-paper (the sheet)
PAPER3 = oklch_hex(0.265, 0.095, 258)    # --color-paper-3
INK = oklch_hex(0.97, 0.012, 240)        # --color-ink
MUTED = oklch_hex(0.80, 0.045, 244)      # --color-muted
NOTE = oklch_hex(0.82, 0.13, 75)         # --color-note (amber)


def mark(ink, fill_lid, side, sw=2.5, dashed=True):
    """the mark in a 64 x 64 box: body (outline), lid lifted 6 units (solid top face), explosion lines"""
    w, k = 16.0, 16.0 * math.tan(math.radians(30))      # isometric half width and rise
    cx = 32.0

    def rh(y):                                          # rhombus at height y: left, front, right, back
        return [(cx - w, y), (cx, y + k), (cx + w, y), (cx, y - k)]

    def pts(p):
        return " ".join("%.2f,%.2f" % q for q in p)
    # body: top face at y=35, 12 tall
    bt, bh = 35.0, 12.0
    L, F, R, B = rh(bt)
    body = [L, B, R, (R[0], R[1] + bh), (F[0], F[1] + bh), (L[0], L[1] + bh)]
    # lid: top face at y=20, 5 thick; its underside sits 7 above the body top
    lt, lh = 20.0, 5.0
    l, f, r, b = rh(lt)
    lid_left = [l, f, (f[0], f[1] + lh), (l[0], l[1] + lh)]
    lid_right = [f, r, (r[0], r[1] + lh), (f[0], f[1] + lh)]
    s = []
    s.append('<g fill="none" stroke="%s" stroke-width="%.2f" stroke-linejoin="miter" stroke-miterlimit="1.5" stroke-linecap="butt">' % (ink, sw))
    # body outline + its front edges
    s.append('<polygon points="%s"/>' % pts(body))
    s.append('<polyline points="%s"/>' % pts([L, F, R]))
    s.append('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f"/>' % (F[0], F[1], F[0], F[1] + bh))
    s.append('</g>')
    # explosion lines: lid corners down to body corners
    if dashed:
        s.append('<g stroke="%s" stroke-width="%.2f" stroke-dasharray="2 2">' % (ink, sw * 0.6))
        for top, bot in (((l[0], l[1] + lh), L), ((f[0], f[1] + lh), F), ((r[0], r[1] + lh), R)):
            s.append('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f"/>' % (top[0], top[1] + sw, bot[0], bot[1] - sw))
        s.append('</g>')
    # lid: solid top face, side faces one tone down, ink outline
    s.append('<g stroke="%s" stroke-width="%.2f" stroke-linejoin="miter" stroke-miterlimit="1.5">' % (ink, sw))
    s.append('<polygon points="%s" fill="%s"/>' % (pts(lid_left), side))
    s.append('<polygon points="%s" fill="%s"/>' % (pts(lid_right), side))
    s.append('<polygon points="%s" fill="%s"/>' % (pts([l, f, r, b]), fill_lid))
    s.append('</g>')
    return "".join(s)


def wordmark(text="vywr"):
    """-> (svg path d, width, ascent, descent) in font units, y flipped"""
    font = TTFont(FONT)
    gs, cmap = font.getGlyphSet(), font.getBestCmap()
    upm = font["head"].unitsPerEm
    x, ds, lo, hi = 0, [], 0, 0
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        gs[g].draw(pen)
        bp = BoundsPen(gs)
        gs[g].draw(bp)
        if bp.bounds:
            lo, hi = min(lo, bp.bounds[1]), max(hi, bp.bounds[3])
        ds.append('<path transform="translate(%d 0)" d="%s"/>' % (x, pen.getCommands()))
        x += gs[g].width
    return "".join(ds), x, hi, lo, upm


def svg(w, h, body, title):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" width="%g" height="%g" role="img" aria-label="%s">'
            '<title>%s</title>%s</svg>\n' % (w, h, w, h, title, title, body))


def logo(ink, lid, side, bg=None, pad=0):
    """horizontal lock-up: mark, then the wordmark set so its x-height spans the body of the box"""
    d, wu, asc, desc, upm = wordmark()
    th = 30.0                                # wordmark height (ascender to descender of "vywr") in mark units
    sc = th / (asc - desc)
    gap = 9.0
    W = 64 + gap + wu * sc + 6
    H = 64.0
    ty = 32 + th / 2 + desc * sc             # baseline so the word is centred on the mark
    body = (('<rect width="%g" height="%g" fill="%s"/>' % (W + 2 * pad, H + 2 * pad, bg)) if bg else "")
    body += '<g transform="translate(%g %g)">' % (pad, pad)
    body += mark(ink, lid, side)
    body += '<g fill="%s" transform="translate(%g %g) scale(%g %g)">%s</g>' % (ink, 64 + gap, ty, sc, -sc, d)
    body += "</g>"
    return svg(W + 2 * pad, H + 2 * pad, body, "vywr")


def main():
    os.makedirs(OUT, exist_ok=True)
    files = {
        # the line mark, for the page header (sits on the sheet)
        "vywr-mark.svg": svg(64, 64, mark(INK, INK, MUTED), "vywr"),
        # app / favicon tile: the sheet as a square ground
        "vywr-icon.svg": svg(64, 64, '<rect width="64" height="64" fill="%s"/>' % PAPER + mark(INK, INK, MUTED), "vywr"),
        # lock-ups: on the sheet, on transparent (for dark grounds), and whiteprint (blue ink on white, for README / print)
        "vywr-logo.svg": logo(INK, INK, MUTED),
        "vywr-logo-on-blue.svg": logo(INK, INK, MUTED, bg=PAPER, pad=16),
        "vywr-logo-whiteprint.svg": logo(PAPER, PAPER, oklch_hex(0.62, 0.08, 250)),
        "vywr-mark-whiteprint.svg": svg(64, 64, mark(PAPER, PAPER, oklch_hex(0.62, 0.08, 250)), "vywr"),
    }
    for n, s in files.items():
        open(os.path.join(OUT, n), "w").write(s)
    shutil.copy(os.path.join(OUT, "vywr-icon.svg"), os.path.join(SITE, "public", "favicon.svg"))
    rsvg = shutil.which("rsvg-convert")
    if rsvg:
        for px in (32, 48, 96, 180, 192, 512):
            subprocess.run([rsvg, "-w", str(px), "-h", str(px), "-o", os.path.join(OUT, "vywr-icon-%d.png" % px),
                            os.path.join(OUT, "vywr-icon.svg")], check=True)
        # favicon.ico for programs that ask for it by name; Google wants a square icon of 48 px or a multiple
        with tempfile.TemporaryDirectory() as tmp:
            ims = []
            for px in (16, 32, 48):
                p = os.path.join(tmp, "%d.png" % px)
                subprocess.run([rsvg, "-w", str(px), "-h", str(px), "-o", p, os.path.join(OUT, "vywr-icon.svg")], check=True)
                ims.append(Image.open(p).convert("RGB"))
            ims[-1].save(os.path.join(SITE, "public", "favicon.ico"), sizes=[i.size for i in ims], append_images=ims[:-1])
        subprocess.run([rsvg, "-w", "1200", "-o", os.path.join(OUT, "vywr-logo-on-blue.png"), os.path.join(OUT, "vywr-logo-on-blue.svg")], check=True)
    else:
        print("rsvg-convert not found: SVGs written, PNGs skipped")
    print("colours: paper %s ink %s muted %s note %s" % (PAPER, INK, MUTED, NOTE))
    print("wrote", ", ".join(sorted(os.listdir(OUT))))


if __name__ == "__main__":
    main()
