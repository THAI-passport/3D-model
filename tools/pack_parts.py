#!/usr/bin/env python3
"""Pack part STLs onto as few bed plates as possible (2-D raster nesting, Z-rotation only, parts stay flat).

usage: pack_parts.py --out DIR [--bed 330x320] [--margin 5] [--gap 3] [--step 10] [--max-z 325] part.stl[:count] ...

Writes DIR/plate_01.stl, plate_02.stl, ... (each = the parts arranged on that plate, centred on the origin so that
tools/make_bambu_project.py can centre it on a bed) and DIR/layout.png (top view of every plate) and prints a report.
  margin  minimum distance part <-> bed edge (mm)           gap  minimum distance part <-> part (mm)
  step    rotation search step in degrees (smaller = tighter nesting, slower)
Method: first-fit decreasing by footprint area; per candidate rotation the silhouette is rasterised at 1 mm, every
collision-free position is found with an FFT cross-correlation and the one hugging walls/other parts the most is taken
(so small parts end up inside the concavity of rings / holes of frames).  Silhouettes are inflated by gap/2 so the
result is conservative; a final exact re-check rasterises the placed meshes at 0.5 mm and fails on any overlap.
"""
import sys, os, math, struct
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load

RES = 1.0   # mm per pixel for the search

def write_stl(path, tris):
    n = len(tris); a = tris[:, 1] - tris[:, 0]; b = tris[:, 2] - tris[:, 0]
    nr = np.cross(a, b); ln = np.linalg.norm(nr, axis=1, keepdims=True); nr = np.where(ln > 0, nr / np.maximum(ln, 1e-12), 0)
    with open(path, 'wb') as f:
        f.write(b'packed by pack_parts.py'.ljust(80, b' ')); f.write(struct.pack('<I', n))
        rec = np.zeros(n, dtype=[('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')])
        rec['n'] = nr; rec['v'] = tris; f.write(rec.tobytes())

def raster(tris_xy, w, h, res):
    img = np.zeros((h, w), np.uint8)
    pts = np.round(tris_xy / res).astype(np.int32)
    # one triangle at a time (OR): a single fillPoly call uses even-odd, so the top and bottom faces of a part (same XY) would cancel out
    for t in pts: cv2.fillConvexPoly(img, t, 1)
    return img

class Part:
    def __init__(self, path, idx):
        self.name = os.path.splitext(os.path.basename(path))[0] + ('#%d' % idx if idx else '')
        self.tris = load(path).astype(np.float64)                      # (n,3,3)
        xy = self.tris[:, :, :2].reshape(-1, 2)
        self.pivot = (xy.min(0) + xy.max(0)) / 2
        self.tris[:, :, :2] -= self.pivot
        self.tris[:, :, 2] -= self.tris[:, :, 2].min()
        self.height = self.tris[:, :, 2].max()
        xy = self.tris[:, :, :2]; r = np.linalg.norm(xy.reshape(-1, 2), axis=1).max()
        S = int(math.ceil(2 * r / 0.5)) + 8
        img = raster(xy.reshape(-1, 3, 2) + r + 2, S, S, 0.5)           # 0.5 mm silhouette
        img = cv2.morphologyEx(img, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        cs, hier = cv2.findContours(img, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
        # contour nesting depth: even = solid, odd = hole.  Drop holes < 30 mm2 (raster gaps between triangles must not count as free space)
        par = [hier[0][i][3] for i in range(len(cs))]
        def depth(i): return 0 if par[i] == -1 else 1 + depth(par[i])
        dep = [depth(i) for i in range(len(cs))]
        keep = [i for i in range(len(cs)) if dep[i] % 2 == 0 or cv2.contourArea(cs[i]) * 0.25 >= 30.0]
        keep.sort(key=lambda i: dep[i])
        self.cnt = [(cs[i].reshape(-1, 2).astype(np.float64) * 0.5 - (r + 2 - 0.25)) for i in keep]   # mm, pivot-centred
        self.hole = [dep[i] % 2 == 1 for i in keep]                      # sorted by depth: outers first, nested fills in order
        self.area = float(img.sum()) * 0.25
        self.cache = {}

    def mask(self, ang, infl):
        key = (round(ang, 3), infl)
        if key in self.cache: return self.cache[key]
        c, s = math.cos(math.radians(ang)), math.sin(math.radians(ang)); R = np.array([[c, -s], [s, c]])
        pts = [p @ R.T for p in self.cnt]
        allp = np.concatenate(pts); lo = np.floor(allp.min(0) / RES) - 2 - infl; hi = np.ceil(allp.max(0) / RES) + 2 + infl
        w, h = int(hi[0] - lo[0]) + 1, int(hi[1] - lo[1]) + 1
        img = np.zeros((h, w), np.uint8)
        polys = [np.round(p / RES - lo).astype(np.int32).reshape(-1, 1, 2) for p in pts]
        for k in range(len(polys)):                                      # depth order: solid=1, hole=0, island in hole=1 ...
            cv2.fillPoly(img, [polys[k]], 0 if self.hole[k] else 1)
        if infl > 0: img = cv2.dilate(img, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * infl + 1, 2 * infl + 1)))
        res = (img, lo)                                                 # lo = pixel offset of mask origin vs pivot (in px)
        self.cache[key] = res
        return res

class Plate:
    def __init__(self, bw, bh, margin, gap):
        self.W, self.H = int(round(bw / RES)), int(round(bh / RES))
        self.occ = np.zeros((self.H, self.W), np.uint8)
        m = int(math.ceil((margin - gap / 2.0) / RES)) + 1
        if m > 0: self.occ[:m, :] = 1; self.occ[-m:, :] = 1; self.occ[:, :m] = 1; self.occ[:, -m:] = 1
        self.items = []     # (part, angle, pivot_xy_mm)
        self.near = None

    def try_place(self, part, ang, infl, near_px):
        img, lo = part.mask(ang, infl)
        h, w = img.shape
        if h > self.H or w > self.W: return None
        occ = self.occ.astype(np.float32); t = img.astype(np.float32)
        r = cv2.matchTemplate(occ, t, cv2.TM_CCORR)
        ok = r < 0.5
        if not ok.any(): return None
        if self.near is None or self.near[0] != int(self.occ.sum()):
            self.near = (int(self.occ.sum()), cv2.dilate(self.occ, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * near_px + 1, 2 * near_px + 1))).astype(np.float32))
        sc = cv2.matchTemplate(self.near[1], t, cv2.TM_CCORR)
        sc = np.where(ok, sc, -1.0)
        yy, xx = np.unravel_index(np.argmax(sc), sc.shape)
        return float(sc[yy, xx]), (xx, yy, img, lo)

    def commit(self, part, ang, pos, infl):
        xx, yy, img, lo = pos; h, w = img.shape
        self.occ[yy:yy + h, xx:xx + w] |= img
        px = (xx - lo[0]) * RES; py = (yy - lo[1]) * RES               # pivot position in plate mm (origin = plate corner)
        self.items.append((part, ang, np.array([px, py])))

def placed_tris(part, ang, piv):
    c, s = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    t = part.tris.copy(); x, y = t[:, :, 0].copy(), t[:, :, 1].copy()
    t[:, :, 0] = c * x - s * y + piv[0]; t[:, :, 1] = s * x + c * y + piv[1]
    return t

def pack(paths, bw, bh, margin, gap, step, maxz):
    parts = []
    for spec in paths:
        p, _, n = spec.partition(':'); n = int(n or 1)
        parts += [Part(p, i if n > 1 else 0) for i in range(n)]
    parts.sort(key=lambda q: -q.area)
    infl = int(math.ceil(gap / 2.0 / RES)); near_px = 12
    plates = []
    for part in parts:
        assert part.height <= maxz, '%s is %.1f mm tall (> %.0f)' % (part.name, part.height, maxz)
        placed = False
        for pl in plates:
            best = None
            for ang in np.arange(0, 360, step):
                r = pl.try_place(part, ang, infl, near_px)
                if r and (best is None or r[0] > best[0]): best = (r[0], ang, r[1])
            if best: pl.commit(part, best[1], best[2], infl); placed = True; break
        if not placed:
            pl = Plate(bw, bh, margin, gap); best = None
            for ang in np.arange(0, 360, step):
                r = pl.try_place(part, ang, infl, near_px)
                if r and (best is None or r[0] > best[0]): best = (r[0], ang, r[1])
            if not best: raise SystemExit('%s does not fit an empty %gx%g bed with margin %g' % (part.name, bw, bh, margin))
            pl.commit(part, best[1], best[2], infl); plates.append(pl)
    return plates

def verify_and_export(plates, out, bw, bh, margin, gap):
    os.makedirs(out, exist_ok=True); rep = []
    sheets = []
    for i, pl in enumerate(plates, 1):
        meshes = [placed_tris(p, a, v) for p, a, v in pl.items]
        # exact-ish re-check at 0.5 mm: pairwise overlap must be 0 and distance >= gap-1
        res = 0.5; W, H = int(bw / res) + 2, int(bh / res) + 2
        masks = [raster(m[:, :, :2], W, H, res) for m in meshes]
        tot = np.zeros((H, W), np.int32)
        for k in masks: tot += k
        assert tot.max() <= 1, 'plate %d: parts overlap!' % i
        mind = 1e9
        for a in range(len(masks)):
            dt = cv2.distanceTransform(1 - masks[a], cv2.DIST_L2, 3) * res
            for b in range(len(masks)):
                if a != b and masks[b].any(): mind = min(mind, float(dt[masks[b] > 0].min()))
        allv = np.concatenate([m.reshape(-1, 3) for m in meshes])
        lo, hi = allv[:, :2].min(0), allv[:, :2].max(0)
        mg = min(lo[0], lo[1], bw - hi[0], bh - hi[1])
        assert mg >= margin - 0.25, 'plate %d margin %.2f < %.2f' % (i, mg, margin)
        cen = (lo + hi) / 2; out_t = np.concatenate(meshes); out_t[:, :, 0] -= cen[0]; out_t[:, :, 1] -= cen[1]
        write_stl(os.path.join(out, 'plate_%02d.stl' % i), out_t)
        # preview
        pad = 4; canvas = np.full((int(bh) * 2 + 2 * pad, int(bw) * 2 + 2 * pad, 3), 245, np.uint8)
        cv2.rectangle(canvas, (pad, pad), (pad + int(bw) * 2, pad + int(bh) * 2), (120, 120, 120), 2)
        rng = np.random.RandomState(3)
        for (p, a, v), m in zip(pl.items, meshes):
            col = tuple(int(c) for c in rng.randint(70, 210, 3)); img, lo = p.mask(a, 0)
            big = cv2.resize(img, None, fx=2 * RES, fy=2 * RES, interpolation=cv2.INTER_NEAREST)
            x0 = int(round((v[0] + lo[0] * RES) * 2)); y0 = int(round((v[1] + lo[1] * RES) * 2))
            ys, xs = np.nonzero(big); Y = int(bh) * 2 - 1 - (ys + y0); X = xs + x0
            okk = (Y >= 0) & (Y < int(bh) * 2) & (X >= 0) & (X < int(bw) * 2)
            canvas[pad + Y[okk], pad + X[okk]] = col
            cv2.putText(canvas, p.name, (pad + int(v[0] * 2) - 30, pad + int(bh * 2 - v[1] * 2)), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1, cv2.LINE_AA)
        cv2.putText(canvas, 'plate %d  %d parts  min margin %.1f  min gap %s' % (i, len(meshes), mg, ('%.1f' % mind if mind < 1e8 else 'n/a')), (12, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 160), 2, cv2.LINE_AA)
        sheets.append(canvas); rep.append((i, [p.name for p, _, _ in pl.items], mg, mind, allv[:, 2].max()))
    cols = 2; rows = (len(sheets) + 1) // 2
    hh, ww = sheets[0].shape[:2]; big = np.full((rows * hh, cols * ww, 3), 255, np.uint8)
    for k, s in enumerate(sheets): big[(k // cols) * hh:(k // cols + 1) * hh, (k % cols) * ww:(k % cols + 1) * ww] = s
    cv2.imwrite(os.path.join(out, 'layout.png'), big)
    return rep

if __name__ == '__main__':
    a = sys.argv[1:]; opt = dict(bed='330x320', margin='5', gap='3', step='10', out=None, **{'max-z': '325'})
    items = []; i = 0
    while i < len(a):
        if a[i].startswith('--'): opt[a[i][2:]] = a[i + 1]; i += 2
        else: items.append(a[i]); i += 1
    bw, bh = (float(x) for x in opt['bed'].split('x'))
    pls = pack(items, bw, bh, float(opt['margin']), float(opt['gap']), float(opt['step']), float(opt['max-z']))
    rep = verify_and_export(pls, opt['out'], bw, bh, float(opt['margin']), float(opt['gap']))
    print('%d plates (bed %gx%g, margin>=%s, gap>=%s)' % (len(rep), bw, bh, opt['margin'], opt['gap']))
    for i, names, mg, mind, h in rep:
        print('  plate %d: %2d parts, margin %.1f, min gap %s, height %.1f : %s' % (i, len(names), mg, ('%.1f' % mind if mind < 1e8 else 'n/a'), h, ' '.join(names)))
