#!/usr/bin/env python3
"""Draw the 1200 x 630 pictures shown when a page of vywr.app is shared: site/public/og/<page>.png, one per page.
Same sheet, ink and faces as make_brand.py; text is turned into outlines, so no font has to be installed. A new page needs a line in
CARDS (scripts/check-seo.mjs fails without its picture). Run `npm run sync` first (it copies the fonts).

usage: python3 site/scripts/make_share.py
"""
import base64, io, os, subprocess
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from PIL import Image
from make_brand import INK, MUTED, PAPER, PAPER3, SITE, mark

W, H, M = 1200, 630, 72
FONTS = os.path.join(SITE, "public", "fonts")
SAMPLES = os.path.join(SITE, "..", "tools", "viewer", "samples")
OUT = os.path.join(SITE, "public", "og")
# page: (heading lines, line under it, sample picture or None for the large mark)
CARDS = {
    "home": (["See how it goes", "together before", "you print it."], "Free 3D file viewer. Nothing is uploaded.", "dune-sphere"),
    "viewer": (["Open a 3D file", "in your browser"], "STL, 3MF, STEP, OBJ, GLB and more", "helix-vase"),
    "guide": (["How to open an", "STL, 3MF or", "STEP file"], "On a phone or a computer", "moon-garden"),
    "formats": (["Files you", "can open"], "3MF, STL, STEP, IGES, FreeCAD, OBJ, GLB", "helix-vase"),
    "spec": (["Open build", "package format"], "Parts, plates and assembly steps in one zip", None),
    "pipeline": (["Prompt to", "3D-printable", "model"], "OpenSCAD source, checked at every stage", None),
    "privacy": (["Your files stay", "on your device"], "No upload, no account", None),
}


class Face:
    def __init__(self, name):
        self.f = TTFont(os.path.join(FONTS, name))
        self.gs, self.cmap, self.upm = self.f.getGlyphSet(), self.f.getBestCmap(), self.f["head"].unitsPerEm

    def text(self, s, x, y, size, fill):
        """-> (svg, width in px)"""
        k, adv, out = size / self.upm, 0, []
        for ch in s:
            g = self.gs[self.cmap[ord(ch)]]      # KeyError = the latin subset lacks this character
            pen = SVGPathPen(self.gs)
            g.draw(pen)
            out.append('<path transform="translate(%g 0)" d="%s"/>' % (adv, pen.getCommands()))
            adv += g.width
        return '<g fill="%s" transform="translate(%g %g) scale(%g %g)">%s</g>' % (fill, x, y, k, -k, "".join(out)), adv * k


def picture(name):
    """the sample's picture, cut to the shape, as PNG data"""
    im = Image.open(os.path.join(SAMPLES, name + ".webp")).convert("RGBA")
    im = im.crop(im.getchannel("A").getbbox())
    buf = io.BytesIO()
    im.save(buf, "PNG")
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()


def card(lines, sub, sample, head, body):
    s = ['<rect width="%d" height="%d" fill="%s"/>' % (W, H, PAPER), '<rect x="744" width="456" height="%d" fill="%s"/>' % (H, PAPER3)]
    s.append('<g transform="translate(%g 48) scale(1.25)">%s</g>' % (M - 20, mark(INK, INK, MUTED)))
    s.append(head.text("vywr", M + 60, 102, 46, INK)[0])
    size, lead = 74, 82
    y = 350 - lead * (len(lines) - 1) / 2
    for i, l in enumerate(lines):
        g, w = head.text(l, M, y + i * lead, size, INK)
        assert M + w < 730, "%r is %d px wide" % (l, w)
        s.append(g)
    g, w = body.text(sub, M, 560, 30, MUTED)
    assert M + w < 730, "%r is %d px wide" % (sub, w)
    s.append(g)
    if sample:
        s.append('<image x="782" y="115" width="380" height="400" preserveAspectRatio="xMidYMid meet" href="%s"/>' % picture(sample))
    else:
        s.append('<g transform="translate(748 78) scale(7)">%s</g>' % mark(INK, INK, MUTED, sw=1.6))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">%s</svg>' % (W, H, "".join(s))


def main():
    os.makedirs(OUT, exist_ok=True)
    head, body = Face("chakra-petch-latin-600-normal.woff2"), Face("ibm-plex-sans-latin-400-normal.woff2")
    for name, c in CARDS.items():
        subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), "-o", os.path.join(OUT, name + ".png")], input=card(*c, head, body).encode(), check=True)
    print("wrote", ", ".join(n + ".png" for n in CARDS))


if __name__ == "__main__":
    main()
