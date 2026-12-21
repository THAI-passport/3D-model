#!/usr/bin/env python3
"""Pack part STLs onto as few bed plates as possible (2-D raster nesting, Z-rotation only, parts stay flat).

usage: pack_parts.py --out DIR [--bed 330x320] [--margin 5] [--gap 3] [--step 10] [--max-z 325] [--brim 0]
                    [--tries 1] [--groups "a,b;c,d"] [--max-hours 11] [--layer 0.24] [--flow 12] [--line 0.45] [--calib 1.0] [--setup 0.25]
                    [--tidy 1] [--balance 1]
                    [--profile "name:walls:top_bottom:infill% ..."] part.stl[:count] ...

Writes DIR/plate_01.stl, plate_02.stl, ... (each = the parts arranged on that plate, centred on the origin so that
tools/make_bambu_project.py can centre it on a bed), DIR/plate_NN.place.json + DIR/part_<sha1>.stl (each part's own mesh and its
rotation + offset: the 3MF is written from these, the plate STL is a float32 preview), DIR/plates.txt (one plate name per line), DIR/layout.png
(top view of every plate) and prints a report.
  margin  minimum distance part <-> bed edge (mm)           gap  minimum distance part <-> part (mm)
  step    rotation search step in degrees (smaller = tighter nesting, slower)
  brim    brim width you will use in the slicer: margin += brim (the brim must stay on the bed), gap >= brim + 1
          (each part keeps its own brim clear of its neighbours; two neighbouring brims may meet, Studio merges them and they snap apart)
  tries   number of part orderings tried (1 = largest first only); keeps fewest plates, then largest min margin; stops early
          once an ordering reaches the lower bound (footprint area / usable bed, hours / --max-hours)
  groups  parts (STL base names) that must land on the same plate, e.g. "stand_knob,tilt_trunnion;rail_wedge,focal_target_collar"
  max-hours  estimated print time per plate (volumetric model, see estimate()); profile = per-part walls/top-bottom/infill
             leave it out to minimise TOTAL hours: every plate costs --setup hours (heat-up, levelling, purge), so fewest plates wins
  balance 1 (default): after the fewest-plates pack, lower a per-plate cap step by step while the plate count stays the same, so the
          hours are spread evenly (the total does not change; no 11 h + 2 h pairs).  With --max-hours it balances below that cap.
  setup   slicer hours per plate on top of the parts (fitted by tools/time_calib.py; not multiplied by --calib)
  tidy    1 (default): after packing, re-arrange each plate as one compact group in the middle of the bed, parts square
          to the bed (0/90 deg) where they fit, else 45, else 15 deg steps, else the packed layout is kept.  0 = packed as is.
Silhouettes are cached on disk ($PACK_CACHE, default ~/.cache/3dmodel-pack), keyed by the STL's content hash.
Method: first-fit decreasing by footprint area; per candidate rotation the silhouette is rasterised at 1 mm, every
collision-free position is found with an FFT cross-correlation and the one hugging walls/other parts the most is taken
(so small parts end up inside the concavity of rings / holes of frames).  Silhouettes are inflated by gap/2 so the
result is conservative; a final exact re-check rasterises the placed meshes at 0.5 mm and fails on any overlap.
"""
import sys, os, math, struct, hashlib, pickle, random, json, shutil
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load

RES = 1.0   # mm per pixel for the search
CACHE = os.environ.get('PACK_CACHE', os.path.join(os.path.expanduser('~'), '.cache', '3dmodel-pack'))
RHO = 1.27e-3   # g/mm3 PETG (solid); grams in the report use x INFILL
INFILL = 0.6
# ---- print-time model (no slicer here; see docs/PLATE_PACKING.md "Print time").  Per part: walls + top/bottom + sparse infill.
PROFILE = {}            # base name -> (walls, top/bottom layers, infill fraction); --profile "name:walls:tb:infill% ..."
DEFAULT_PROFILE = (3, 4, 0.15)
LAYER, LINE_W = 0.24, 0.45          # mm
FLOW = 12.0                         # mm3/s max volumetric speed of the filament (Bambu "Generic PETG" class; PETG HF is faster)
V_OUTER, V_INNER, V_FILL, V_SOLID = 120.0, 200.0, 250.0, 150.0   # mm/s requested speeds (capped by FLOW)
ACCEL_EFF = 0.8                     # fraction of the requested flow reached on average (corners, short moves)
SEC_PER_LAYER = 2.0                 # travel / layer change per part per layer
PLATE_SETUP_H = 0.25                # heat-up, levelling, purge per plate
TIME_CALIB = 1.0                    # --calib: measured slicer hours / model hours (tools/time_calib.py); reported hours and --max-hours use it
MAX_H = None                        # --max-hours: open a new plate rather than exceed this estimate
BALANCE = True                      # --balance: keep the fewest plates (under --max-hours if given) but even out their hours (same total)
STOPPED = [None]                    # (orderings tried, lower bound) when the search stopped early at the plate-count lower bound
COARSE = 5.0                        # --coarse C: angles every C deg, then every --step deg near the best (best_spot; 0 = off). Dec 21:
                                    # same layouts as the full 1 deg sweep on every fresnel section measured, ~3x faster
COARSE_KEEP = 3                     # coarse angles refined
TIDY = True                         # --tidy: compact, centred, square-angled final layout per plate (see tidy())

def estimate(tris, volume, height, base):
    """(hours, grams) for one part with PROFILE settings: a volumetric-flow model, +-30 % until checked against a slice"""
    walls, tb, fill = PROFILE.get(base, DEFAULT_PROFILE)
    n = np.cross(tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0]); ar = np.linalg.norm(n, axis=1) / 2
    nz = n[:, 2] / np.maximum(2 * ar, 1e-12)
    a_side, a_flat = ar[np.abs(nz) < 0.7].sum(), ar[np.abs(nz) >= 0.7].sum()
    wall = min(volume, a_side * walls * LINE_W); solid = min(volume - wall, a_flat * tb * LAYER)
    sparse = max(0.0, volume - wall - solid) * fill
    f = lambda v: min(FLOW, v * LINE_W * LAYER) * ACCEL_EFF
    outer = min(wall, a_side * LINE_W)
    sec = outer / f(V_OUTER) + (wall - outer) / f(V_INNER) + solid / f(V_SOLID) + sparse / f(V_FILL) + SEC_PER_LAYER * height / LAYER
    return TIME_CALIB * sec / 3600.0, (wall + solid + sparse) * RHO

class PackError(Exception): pass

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
        self.base = os.path.splitext(os.path.basename(path))[0]; self.path = path
        self.name = self.base + ('#%d' % idx if idx else '')
        raw = open(path, 'rb').read(); self.key = hashlib.sha1(raw).hexdigest()
        self.tris = load(path).astype(np.float64)                      # (n,3,3)
        a = self.tris[:, 1] - self.tris[:, 0]; b = self.tris[:, 2] - self.tris[:, 0]
        self.volume = abs(float(np.einsum('ij,ij->i', self.tris[:, 0], np.cross(a, b)).sum()) / 6.0)
        xy = self.tris[:, :, :2].reshape(-1, 2)
        self.pivot = (xy.min(0) + xy.max(0)) / 2
        self.tris[:, :, :2] -= self.pivot
        self.zmin = float(self.tris[:, :, 2].min()); self.tris[:, :, 2] -= self.zmin
        self.height = self.tris[:, :, 2].max()
        lo, hi = self.tris[:, :, :2].reshape(-1, 2).min(0), self.tris[:, :, :2].reshape(-1, 2).max(0)
        self.size = hi - lo
        self.hours, self.grams = estimate(self.tris, self.volume, self.height, self.base)
        cf = os.path.join(CACHE, self.key + '.pkl')
        if os.path.exists(cf):
            try:
                self.cnt, self.hole, self.area, self.cache = pickle.load(open(cf, 'rb')); self.cache_file = cf; return
            except Exception: pass
        self.cache_file = cf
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

    def save_cache(self):
        try:
            os.makedirs(CACHE, exist_ok=True); tmp = self.cache_file + '.%d' % os.getpid()
            pickle.dump((self.cnt, self.hole, self.area, self.cache), open(tmp, 'wb')); os.replace(tmp, self.cache_file)
        except OSError: pass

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
        self.args = (bw, bh, margin, gap)
        self.W, self.H = int(round(bw / RES)), int(round(bh / RES))
        self.occ = np.zeros((self.H, self.W), np.uint8)
        # border band: the part mask is already inflated by infl px (gap/2 + 0.5 mm), so the band is the margin minus that,
        # plus 1 px of raster slack; the 0.5 mm re-check in verify_and_export still enforces the real margin
        infl = int(math.ceil((gap / 2.0 + 0.5) / RES))
        m = int(math.ceil(margin / RES)) + 1 - infl
        if m > 0: self.occ[:m, :] = 1; self.occ[-m:, :] = 1; self.occ[:, :m] = 1; self.occ[:, -m:] = 1
        self.items = []     # (part, angle, pivot_xy_mm)
        self.near = None
        self.hours = PLATE_SETUP_H

    def prepare(self, near_px):
        """the plate as float images, made once per placement (not once per angle); the 'near' image is rebuilt only when the plate changed"""
        occf = self.occ.astype(np.float32)
        if self.near is None or self.near[0] != int(self.occ.sum()):
            self.near = (int(self.occ.sum()), cv2.dilate(self.occ, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * near_px + 1, 2 * near_px + 1))).astype(np.float32))
        return occf, self.near[1]

    def try_place(self, part, ang, infl, near_px, prep=None):
        img, lo = part.mask(ang, infl)
        h, w = img.shape
        if h > self.H or w > self.W: return None
        occf, nearf = prep or self.prepare(near_px)
        t = img.astype(np.float32)
        r = cv2.matchTemplate(occf, t, cv2.TM_CCORR)
        ok = r < 0.5
        if not ok.any(): return None
        sc = cv2.matchTemplate(nearf, t, cv2.TM_CCORR)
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

def load_parts(paths):
    parts, seen = [], {}
    for spec in paths:
        p, _, n = spec.partition(':'); n = int(n or 1)
        for i in range(n):
            q = Part(p, i if n > 1 else 0)
            if q.key in seen: q.cnt, q.hole, q.area, q.cache = seen[q.key].cnt, seen[q.key].hole, seen[q.key].area, seen[q.key].cache
            else: seen[q.key] = q
            parts.append(q)
    return parts, list(seen.values())

_POOL = None
def _pool():
    """OpenCV releases the GIL inside matchTemplate, so the angles of one placement run on threads (same result, order kept)"""
    global _POOL
    if _POOL is None:
        from concurrent.futures import ThreadPoolExecutor
        _POOL = ThreadPoolExecutor(max_workers=max(1, min(8, (os.cpu_count() or 2))))
    return _POOL

def _scan(pl, part, angs, infl, near_px, prep):
    for a in angs: part.mask(a, infl)                    # fill the mask cache on this thread
    return [(r[0], a, r[1]) for a, r in zip(angs, _pool().map(lambda a: pl.try_place(part, a, infl, near_px, prep), angs)) if r]

def best_spot(pl, part, step, infl, near_px):
    """best (score, angle, spot) over the angles 0, step, 2 step ... (first best kept on ties).  With --coarse C (C > step): every
    C degrees first, then every step degrees within C of the COARSE_KEEP best coarse angles; when no coarse angle fits at all (a part
    that only slips in at a narrow angle) the full fine sweep runs, so coarse-to-fine never loses a fit the fine sweep would find."""
    prep = pl.prepare(near_px)
    fine = [float(a) for a in np.arange(0, 360, step)]
    if COARSE and COARSE > step:
        k = max(1, int(round(COARSE / step)))
        hits = _scan(pl, part, fine[::k], infl, near_px, prep)
        if hits:
            idx = {a: i for i, a in enumerate(fine)}; n = len(fine); want = set()
            for _, a, _ in sorted(hits, key=lambda h: -h[0])[:COARSE_KEEP]:
                i = idx[a]; want.update(fine[(i + d) % n] for d in range(-k + 1, k))
            hits += _scan(pl, part, sorted(want - {h[1] for h in hits}), infl, near_px, prep)
        else:                                            # fits at no coarse angle: the full fine sweep
            hits = _scan(pl, part, [a for i, a in enumerate(fine) if i % k], infl, near_px, prep)
    else:
        hits = _scan(pl, part, fine, infl, near_px, prep)
    best = None
    for sc, a, spot in sorted(hits, key=lambda h: h[1]):
        if best is None or sc > best[0]: best = (sc, a, spot)
    return best

def place_unit(pl, unit, step, infl, near_px):
    """place every part of a unit on plate pl, or nothing (state restored)"""
    if MAX_H and pl.items and pl.hours + sum(p.hours for p in unit) > MAX_H: return False
    occ0, n0, near0 = pl.occ.copy(), len(pl.items), pl.near
    for part in unit:
        b = best_spot(pl, part, step, infl, near_px)
        if not b:
            pl.occ, pl.near = occ0, near0; del pl.items[n0:]; return False
        pl.commit(part, b[1], b[2], infl)
    pl.hours += sum(p.hours for p in unit)
    return True

def pack_once(units, bw, bh, margin, gap, step):
    infl = int(math.ceil((gap / 2.0 + 0.5) / RES)); near_px = 12   # +0.5 mm: a 1 mm raster edge can fall ~0.5 mm short
    plates = []
    for unit in units:
        if any(place_unit(pl, unit, step, infl, near_px) for pl in plates): continue
        pl = Plate(bw, bh, margin, gap)
        if MAX_H and PLATE_SETUP_H + sum(p.hours for p in unit) > MAX_H:
            raise PackError('%s alone needs ~%.1f h (> --max-hours %g)' % ('+'.join(p.name for p in unit), PLATE_SETUP_H + sum(p.hours for p in unit), MAX_H))
        if not place_unit(pl, unit, step, infl, near_px):
            raise PackError('%s does not fit an empty %gx%g bed with margin %g' % ('+'.join(p.name for p in unit), bw, bh, margin))
        plates.append(pl)
    return plates

def tidy(pl, infl):
    """re-place the parts of plate pl as one compact group near the bed centre (largest first), preferring square angles.
    Returns the new plate, or pl unchanged when the parts no longer fit with the angle sets tried."""
    parts = sorted((p for p, _, _ in pl.items), key=lambda q: -q.area)
    for angles in ((0, 90, 180, 270), tuple(range(0, 360, 45)), tuple(range(0, 360, 15))):
        new = Plate(*pl.args); new.hours = pl.hours; box = None; ok = True
        for part in parts:
            best = None
            for ang in angles:
                img, lo = part.mask(ang, infl); h, w = img.shape
                if h > new.H or w > new.W: continue
                r = cv2.matchTemplate(new.occ.astype(np.float32), img.astype(np.float32), cv2.TM_CCORR)
                ys, xs = np.nonzero(r < 0.5)
                if not len(xs): continue
                if box is None:     # first part: in a corner (the group is centred at the end), prefer the wide way round
                    cost = (xs + ys) + 0.001 * h
                else:               # then: smallest bounding box of the group, ties -> the squarer group
                    x0 = np.minimum(xs, box[0]); y0 = np.minimum(ys, box[1]); x1 = np.maximum(xs + w, box[2]); y1 = np.maximum(ys + h, box[3])
                    cost = (x1 - x0) * (y1 - y0) + 0.01 * np.abs((x1 - x0) - (y1 - y0))
                k = int(np.argmin(cost))
                if best is None or cost[k] < best[0] - 1e-9: best = (float(cost[k]), ang, (int(xs[k]), int(ys[k]), img, lo))
            if best is None: ok = False; break
            new.commit(part, best[1], best[2], infl)
            xx, yy, img, _ = best[2]; h, w = img.shape
            box = (xx, yy, xx + w, yy + h) if box is None else (min(box[0], xx), min(box[1], yy), max(box[2], xx + w), max(box[3], yy + h))
        if ok:      # move the whole group so that its box sits in the middle of the bed (the 3MF centres it the same way)
            d = np.array([(new.W - box[0] - box[2]) / 2.0, (new.H - box[1] - box[3]) / 2.0]) * RES
            new.items = [(q, ang, v + d) for q, ang, v in new.items]
            return new
    return pl

def approx_margin(pl, margin):
    """smallest part-to-edge distance on the plate, from the search raster (mm)"""
    m = int(math.ceil(margin)) + 2; occ = pl.occ.copy(); occ[:m, :] = 0; occ[-m:, :] = 0; occ[:, :m] = 0; occ[:, -m:] = 0
    ys, xs = np.nonzero(occ)
    if not len(xs): return 1e9
    return min(xs.min(), ys.min(), pl.W - 1 - xs.max(), pl.H - 1 - ys.max()) * RES

def pack(paths, bw, bh, margin, gap, step, maxz, tries=1, groups=(), seed=1):
    global MAX_H
    parts, uniq = load_parts(paths)
    for q in parts:
        if q.height > maxz: raise PackError('%s is %.1f mm tall (> %.0f)' % (q.name, q.height, maxz))
    # units: every group = one unit (all its parts on one plate); every other part alone
    gidx = {}
    for gi, g in enumerate(groups):
        for nm in g: gidx[nm] = gi
    grouped, units = {}, []
    for q in parts:
        if q.base in gidx: grouped.setdefault(gidx[q.base], []).append(q)
        else: units.append([q])
    for g in grouped.values(): units.append(sorted(g, key=lambda q: -q.area))
    # order by ENVELOPE (silhouette with its holes filled), not by printed area: a thin ring (the Dec 21 spring ring, 304 mm across,
    # 0.9 mm wide) has a tiny printed area, went last, and could not be laid round parts already placed. Placed first, the small
    # parts nest inside it. Solid parts: envelope == area, so their order does not change.
    def envelope(q):
        if not hasattr(q, 'env'):
            q.env = max(q.area, sum(abs(cv2.contourArea(c.astype(np.float32))) for c, h in zip(q.cnt, q.hole) if not h))
        return q.env
    area = lambda u: sum(envelope(q) for q in u)
    # the fewest plates any ordering could reach: footprint area over the usable bed (and, with --max-hours, hours over the cap).
    # An ordering that reaches it cannot be beaten on plate count, and the tidy pass re-lays out every plate, so the remaining
    # orderings (which could only win on the packed min margin) are skipped: a2l_redo2 packed 6 orderings x 60 s per section for
    # the same 1-plate result (Dec 21)
    usable = max(1.0, (bw - 2 * margin) * (bh - 2 * margin))
    n_lb = max(1, math.ceil(sum(q.area for q in parts) / usable - 1e-9))
    if MAX_H: n_lb = max(n_lb, math.ceil(sum(q.hours for q in parts) / max(1e-9, MAX_H - PLATE_SETUP_H) - 1e-9))
    def search(n_target=None):
        rng = random.Random(seed); best = None
        for t in range(max(1, tries)):
            if t == 0: order = sorted(units, key=lambda u: -area(u))                    # first-fit decreasing
            else:                                                                        # perturbed: area x random factor
                order = sorted(units, key=lambda u: -area(u) * rng.uniform(0.6, 1.4))
            try: plates = pack_once(order, bw, bh, margin, gap, step)
            except PackError:
                if t == 0 and n_target is None: raise
                continue
            score = (len(plates), -min(approx_margin(p, margin) for p in plates))
            if best is None or score < best[0]: best = (score, plates, t)
            if n_target is not None and len(plates) <= n_target: break               # balancing: any ordering that keeps N plates will do
            if n_target is None and len(plates) <= n_lb:                              # at the lower bound: no ordering can do better
                STOPPED[0] = (t + 1, n_lb); break
        return best
    best = search()
    cap = MAX_H                                                                          # --max-hours: balance below it, never above
    if BALANCE and len(best[1]) > 1:
        # same plate count (= same total hours), but even out the hours: the lowest per-plate cap that still packs onto N plates
        n = len(best[1]); hrs = [pl.hours for pl in best[1]]
        lo, hi = max(sum(hrs) / n, max(q.hours for q in parts) + PLATE_SETUP_H), max(hrs)
        for _ in range(6):
            if hi - lo < 0.2: break                                                   # within ~12 min of even: good enough
            mid = (lo + hi) / 2; MAX_H = mid
            try: b = search(n)
            except PackError: b = None
            if b is not None and len(b[1]) == n: best, hi = b, mid
            else: lo = mid
        MAX_H = cap
    plates = best[1]
    if TIDY:
        infl = int(math.ceil((gap / 2.0 + 0.5) / RES)); plates = [tidy(pl, infl) for pl in plates]
    for q in uniq: q.save_cache()
    return plates, best[2]

def plate_name(pl):
    """'2x stand upright, 2x stand skid +16 small' : the three biggest part kinds first"""
    kinds = {}
    for p, _, _ in pl.items: kinds.setdefault(p.base, [0, p.area])[0] += 1
    ks = sorted(kinds.items(), key=lambda kv: -kv[1][1])
    big = [k for k in ks if k[1][1] >= 2000][:3] or ks[:1]
    rest = sum(v[0] for k, v in ks if (k, v) not in big)
    nm = ', '.join(('%dx ' % v[0] if v[0] > 1 else '') + k.replace('_', ' ') for k, v in big)
    return nm + (' +%d small' % rest if rest else '')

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
        if tot.max() > 1: raise PackError('plate %d: parts overlap!' % i)
        mind = 1e9
        for a in range(len(masks)):
            dt = cv2.distanceTransform(1 - masks[a], cv2.DIST_L2, 3) * res
            for b in range(len(masks)):
                if a != b and masks[b].any(): mind = min(mind, float(dt[masks[b] > 0].min()))
        allv = np.concatenate([m.reshape(-1, 3) for m in meshes])
        lo, hi = allv[:, :2].min(0), allv[:, :2].max(0)
        mg = min(lo[0], lo[1], bw - hi[0], bh - hi[1])
        if mg < margin - 0.25: raise PackError('plate %d margin %.2f < %.2f' % (i, mg, margin))
        if len(masks) > 1 and mind < gap - 1.0: raise PackError('plate %d gap %.2f < %.2f' % (i, mind, gap))
        cen = (lo + hi) / 2; out_t = np.concatenate(meshes); out_t[:, :, 0] -= cen[0]; out_t[:, :, 1] -= cen[1]
        write_stl(os.path.join(out, 'plate_%02d.stl' % i), out_t)
        with open(os.path.join(out, 'plate_%02d.parts' % i), 'w') as f:   # part name + bbox centre in plate STL coords (for per-object settings)
            for (p, _, _), m in zip(pl.items, meshes):
                c = (m[:, :, :2].reshape(-1, 2).min(0) + m[:, :, :2].reshape(-1, 2).max(0)) / 2 - cen
                f.write('%s %.3f %.3f\n' % (p.base, c[0], c[1]))
        # placement of each part (Dec 21): the plate STL is float32 at plate coordinates, where slivers finer than float32 collapse
        # (pivot_puck, lens_cover: doubled edges in complete.3mf). make_bambu_project.py writes each part from its own STL, untouched,
        # with this rotation + offset as the 3MF transform: plate point = R(ang) * (p - pivot) + t, z = p_z - zmin
        place = []
        for p, a, v in pl.items:
            src = 'part_%s.stl' % p.key
            if not os.path.exists(os.path.join(out, src)): shutil.copyfile(p.path, os.path.join(out, src))
            place.append(dict(name=p.name, base=p.base, src=src, ang=float(a), pivot=[float(p.pivot[0]), float(p.pivot[1]), p.zmin],
                              t=[float(v[0] - cen[0]), float(v[1] - cen[1])]))
        with open(os.path.join(out, 'plate_%02d.place.json' % i), 'w') as f: json.dump(dict(parts=place), f, indent=1)
        # preview.  Labels (Dec 20, they used to overlap and run off the plate): a part whose name fits inside its own silhouette gets
        # the name, centred on it, font sized to the part; any other part gets a small number tag, one number per part kind, and a
        # legend under the plate ("3  pivot_knob x2").
        pad = 4; canvas = np.full((int(bh) * 2 + 2 * pad, int(bw) * 2 + 2 * pad, 3), 245, np.uint8)
        cv2.rectangle(canvas, (pad, pad), (pad + int(bw) * 2, pad + int(bh) * 2), (120, 120, 120), 2)
        rng = np.random.RandomState(3); FONT = cv2.FONT_HERSHEY_SIMPLEX; labels = []; tags = {}
        for (p, a, v), m in zip(pl.items, meshes):
            col = tuple(int(c) for c in rng.randint(70, 210, 3)); img, lo = p.mask(a, 0)
            big = cv2.resize(img, None, fx=2 * RES, fy=2 * RES, interpolation=cv2.INTER_NEAREST)
            x0 = int(round((v[0] + lo[0] * RES) * 2)); y0 = int(round((v[1] + lo[1] * RES) * 2))
            ys, xs = np.nonzero(big); Y = int(bh) * 2 - 1 - (ys + y0); X = xs + x0
            okk = (Y >= 0) & (Y < int(bh) * 2) & (X >= 0) & (X < int(bw) * 2)
            canvas[pad + Y[okk], pad + X[okk]] = col
            if okk.any():
                own = np.zeros(canvas.shape[:2], bool); own[pad + Y[okk], pad + X[okk]] = True
                cx, cy = int(np.median(X[okk])) + pad, int(np.median(Y[okk])) + pad
                labels.append((p, cx, cy, int(np.ptp(X[okk])), own))
        placed = []                                      # text boxes already drawn: a name never overlaps another name
        for p, cx, cy, w_px, own in labels:
            sc = 0.45
            while sc > 0.3 and cv2.getTextSize(p.name, FONT, sc, 1)[0][0] > 0.9 * w_px: sc -= 0.05
            (tw, th), _ = cv2.getTextSize(p.name, FONT, sc, 1)
            x1, y1, x2, y2 = cx - tw // 2, cy - th // 2 - 2, cx + tw // 2, cy + th // 2 + 2
            inside = own[max(y1, 0):y2, max(x1, 0):x2].mean() if x2 > x1 and y2 > y1 else 0.0
            clash = any(not (x2 < a1 or a2 < x1 or y2 < b1 or b2 < y1) for a1, b1, a2, b2 in placed)
            if tw <= 0.9 * w_px and inside >= 0.6 and not clash:
                placed.append((x1, y1, x2, y2))
                cv2.putText(canvas, p.name, (x1, cy + th // 2), FONT, sc, (0, 0, 0), 1, cv2.LINE_AA)
            else:
                k = tags.setdefault(p.base, [len(tags) + 1, 0]); k[1] += 1; t = str(k[0])
                (tw, th), _ = cv2.getTextSize(t, FONT, 0.38, 1)
                cv2.circle(canvas, (cx, cy), max(tw, th) // 2 + 4, (255, 255, 255), -1, cv2.LINE_AA)
                cv2.circle(canvas, (cx, cy), max(tw, th) // 2 + 4, (60, 60, 60), 1, cv2.LINE_AA)
                cv2.putText(canvas, t, (cx - tw // 2, cy + th // 2), FONT, 0.38, (0, 0, 0), 1, cv2.LINE_AA)
        if tags:
            items = ['%d  %s x%d' % (n, b, c) if c > 1 else '%d  %s' % (n, b) for b, (n, c) in sorted(tags.items(), key=lambda kv: kv[1][0])]
            per = max(1, int((canvas.shape[1] - 16) // 215)); nrow = (len(items) + per - 1) // per
            leg = np.full((nrow * 18 + 8, canvas.shape[1], 3), 255, np.uint8)
            for j, txt in enumerate(items):
                cv2.putText(leg, txt, (8 + (j % per) * 215, 16 + (j // per) * 18), FONT, 0.42, (0, 0, 0), 1, cv2.LINE_AA)
            canvas = np.vstack([canvas, leg])
        cv2.putText(canvas, 'plate %d  %d parts  min margin %.1f  min gap %s' % (i, len(meshes), mg, ('%.1f' % mind if mind < 1e8 else 'n/a')), (12, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 160), 2, cv2.LINE_AA)
        grams = sum(p.grams for p, _, _ in pl.items)
        sheets.append(canvas); rep.append((i, [p.name for p, _, _ in pl.items], mg, mind, allv[:, 2].max(), plate_name(pl), grams, pl.hours))
    cols = 2; rows = (len(sheets) + 1) // 2
    hh = max(s.shape[0] for s in sheets); ww = sheets[0].shape[1]; big = np.full((rows * hh, cols * ww, 3), 255, np.uint8)
    for k, s in enumerate(sheets): big[(k // cols) * hh:(k // cols) * hh + s.shape[0], (k % cols) * ww:(k % cols + 1) * ww] = s
    cv2.imwrite(os.path.join(out, 'layout.png'), big)
    with open(os.path.join(out, 'plates.txt'), 'w') as f:
        for r in rep: f.write('%s (~%.1f h)\n' % (r[5], r[7]))
    return rep

if __name__ == '__main__':
    a = sys.argv[1:]; opt = dict(bed='330x320', margin='5', gap='3', step='10', out=None, brim='0', tries='1', groups='', **{'max-z': '325'})
    items = []; i = 0
    while i < len(a):
        if a[i].startswith('--'): opt[a[i][2:]] = a[i + 1]; i += 2
        else: items.append(a[i]); i += 1
    bw, bh = (float(x) for x in opt['bed'].split('x'))
    brim = float(opt['brim']); margin = float(opt['margin']) + brim; gap = max(float(opt["gap"]), brim + 1 if brim else 0)
    groups = [[n.strip() for n in g.split(',') if n.strip()] for g in opt['groups'].split(';') if g.strip()]
    for e in opt.get('profile', '').split():           # name:walls:top_bottom:infill%   (default 3:4:15)
        nm, w_, tb_, f_ = e.split(':'); PROFILE[nm] = (int(w_), int(tb_), float(f_.rstrip('%')) / 100.0)
    LAYER = float(opt.get('layer', LAYER)); FLOW = float(opt.get('flow', FLOW)); LINE_W = float(opt.get('line', LINE_W))
    TIME_CALIB = float(opt.get('calib', TIME_CALIB))
    MAX_H = float(opt['max-hours']) if opt.get('max-hours') else None
    PLATE_SETUP_H = float(opt.get('setup', PLATE_SETUP_H)); TIDY = opt.get('tidy', '1') != '0'; COARSE = float(opt.get('coarse', COARSE)) or None; BALANCE = opt.get('balance', '1') != '0'
    try:
        pls, t = pack(items, bw, bh, margin, gap, float(opt['step']), float(opt['max-z']), int(opt['tries']), groups)
        rep = verify_and_export(pls, opt['out'], bw, bh, margin, gap)
    except PackError as e: sys.exit('pack_parts: ' + str(e))
    tried = ('best of %s orderings: #%d' % (opt['tries'], t + 1)) if not STOPPED[0] else \
            ('ordering #%d of %s reached the lower bound of %d plate(s), the rest skipped' % (STOPPED[0][0], opt['tries'], STOPPED[0][1]))
    print('%d plates (bed %gx%g, margin>=%g incl. brim %g, gap>=%g, %s; time model: layer %g mm, flow %g mm3/s%s)'
          % (len(rep), bw, bh, margin, brim, gap, tried, LAYER, FLOW, (', line %g, calib x%g + %g h/plate' % (LINE_W, TIME_CALIB, PLATE_SETUP_H)) + (', max %g h/plate' % MAX_H if MAX_H else '')))
    for i, names, mg, mind, h, nm, g, hrs in rep:
        print('  plate %d "%s": %2d parts, margin %.1f, min gap %s, height %.1f, ~%.0f g, ~%.1f h : %s' % (i, nm, len(names), mg, ('%.1f' % mind if mind < 1e8 else 'n/a'), h, g, hrs, ' '.join(names)))
    big = sorted({p.base for pl in pls for p, _, _ in pl.items if min(p.size) >= 250})
    if big and brim < 5:
        print('  WARNING: %s %s >= 250 mm in both axes; PETG this size warps at the corners: use a >= 5 mm brim (--brim 5) or mouse ears' % (', '.join(big), 'is' if len(big) == 1 else 'are'))
