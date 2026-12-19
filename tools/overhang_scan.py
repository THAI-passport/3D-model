#!/usr/bin/env python3
"""Layer-by-layer support scan of a printable STL: finds what a slicer would call a floating island or a floating cantilever.

usage: overhang_scan.py [--layer 0.2] [--res 0.25] [--angle 45] [--cantilever 2] [--bridge 10] [--strict 0] [--allow-z "z,z0-z1"]
                        [--quiet] file.stl ...

The part is sliced like a slicer does (even-odd fill of the cross-section at each layer centre, rasterised at --res mm).
Each layer may grow past the layer below by layer x tan(angle) (45 deg -> 0.2 mm per 0.2 mm layer); anything beyond that is
UNSUPPORTED. Every unsupported region is classified:
  ISLAND      no contact with the supported part of its layer: it starts in mid-air (always needs support)        -> FAIL
  CANTILEVER  some free edge hangs with no anchor across from it; reach = its distance to the nearest anchor            -> FAIL if reach > --cantilever
  BRIDGE      every free edge has an anchor across from it, reached in a straight line over this layer's material (not
              across a hole), or anchored all round (a roof); span = anchor to anchor                  -> WARN if span > --bridge
  LIP         (strict tier, --strict L > 0) a cantilever on the part's OUTSIDE skin whose lip (reach + one layer's 45 deg growth,
              i.e. about the real step size) is over L mm but within --cantilever: the size of step a slicer reports as a "floating
              cantilever" (Bambu Studio flagged a 0.9 mm step, Dec 20).  -> FAIL, unless its layer z is in --allow-z (a recorded exception)
              Lips facing an enclosed hole (round-hole crowns, bridged counterbores and nut pockets) are left to the hard tier: those
              are the bridging conventions of lib/printlib.scad.  --allow-z never allows a CANTILEVER, ISLAND or anything over --cantilever.
Exit 1 on any FAIL. Reports x, y, z of the worst point so the SCAD can be fixed (AGENTS.md: a part that needs supports is a bug).
Limits: per-layer check only, so a long steady 50-60 deg slope passes here (stlcheck.py's `ovh` area reports it); slivers
narrower than one pixel are ignored; it is a geometric check, not a slicer. Needs numpy + opencv-python.
"""
import sys, os, math
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load


def slice_masks(tris, layer, res):
    """yield (z, mask) per layer; mask[r, c] = inside at x = x0 + (c + .5) res, y = y0 + (r + .5) res (even-odd rule)"""
    lo = tris.reshape(-1, 3).min(0); hi = tris.reshape(-1, 3).max(0)
    x0, y0 = lo[0] - 2 * res + 0.0371 * res, lo[1] - 2 * res + 0.0583 * res   # odd offset: pixel centres never sit on CAD vertices
    W = int(math.ceil((hi[0] - x0) / res)) + 3; H = int(math.ceil((hi[1] - y0) / res)) + 3
    zmin = tris[:, :, 2].min(1); zmax = tris[:, :, 2].max(1)
    order = np.argsort(zmin); zmin_s = zmin[order]
    rows_y = y0 + (np.arange(H) + 0.5) * res
    n = int(math.floor((hi[2] - lo[2]) / layer + 1e-9))
    for k in range(n):
        z = lo[2] + (k + 0.5) * layer
        cand = order[:np.searchsorted(zmin_s, z, 'right')]
        t = tris[cand[zmax[cand] > z]]
        mask = np.zeros((H, W), np.uint8)
        if len(t):
            d = t[:, :, 2] - z
            pos = d > 0                                     # vertices above the plane (a vertex exactly on it counts as below)
            segs = []
            for a, b in ((0, 1), (1, 2), (2, 0)):           # edges that cross the plane
                m = pos[:, a] != pos[:, b]
                pa, pb, da, db = t[m, a], t[m, b], d[m, a], d[m, b]
                s = (da / (da - db))[:, None]
                segs.append((np.nonzero(m)[0], pa[:, :2] + s * (pb[:, :2] - pa[:, :2])))
            idx = np.concatenate([s[0] for s in segs]); pts = np.concatenate([s[1] for s in segs])
            o = np.argsort(idx, kind='stable'); pts = np.round(pts[o], 6)   # same edge -> same point in every layer
            p, q = pts[0::2], pts[1::2]                     # each crossing triangle gives exactly 2 points
            ylo, yhi = np.minimum(p[:, 1], q[:, 1]), np.maximum(p[:, 1], q[:, 1])
            r0 = np.ceil((ylo - y0) / res - 0.5).astype(int); r1 = np.ceil((yhi - y0) / res - 0.5).astype(int)  # rows with ylo <= y < yhi
            cnt = np.maximum(r1 - r0, 0)
            if cnt.sum():
                seg = np.repeat(np.arange(len(p)), cnt)
                rr = np.repeat(r0, cnt) + (np.arange(cnt.sum()) - np.repeat(np.cumsum(cnt) - cnt, cnt))
                yy = rows_y[rr]; pa, pb = p[seg], q[seg]
                xx = pa[:, 0] + (yy - pa[:, 1]) * (pb[:, 0] - pa[:, 0]) / (pb[:, 1] - pa[:, 1])
                cc = np.clip(np.ceil((xx - x0) / res - 0.5).astype(int), 0, W)   # first pixel centre right of the crossing
                tog = np.zeros((H, W + 1), np.int32); np.add.at(tog, (rr, cc), 1)
                mask = (np.cumsum(tog, 1)[:, :W] & 1).astype(np.uint8)
        yield z, mask, (x0, y0)


def outside_of(cur):
    """empty pixels connected to the image border (the outside of the part on this layer), as uint8"""
    emp = (1 - cur).astype(np.uint8)
    n, lab = cv2.connectedComponents(emp, connectivity=4)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    return np.isin(lab, edge[edge > 0]).astype(np.uint8) & emp


def scan(path, layer=0.2, res=0.25, angle=45.0, cant_max=2.0, bridge_max=10.0, min_area=0.5, strict=0.0):
    tris = load(path)
    grow = layer * math.tan(math.radians(angle)) / res        # px the next layer may grow
    k = 2 * int(math.ceil(grow)) + 1
    kern = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))
    one = np.ones((3, 3), np.uint8)
    found = []; prev = None; grow_mm = layer * math.tan(math.radians(angle))
    for z, cur, (x0, y0) in slice_masks(tris, layer, res):
        if prev is not None and cur.any():
            sup = cv2.dilate(prev, kern) if grow >= 0.5 else prev
            un = cur & (1 - sup)
            if un.any():
                anchored = cur & sup
                nc, lab, st, _ = cv2.connectedComponentsWithStats(un, connectivity=8)
                outs = cv2.dilate(outside_of(cur), one) if strict > 0 else None
                for c in range(1, nc):
                    if st[c, cv2.CC_STAT_AREA] * res * res < min_area: continue
                    comp = (lab == c).astype(np.uint8)
                    ring = cv2.dilate(comp, one) & (1 - comp)          # outline pixels just outside the region
                    anc = ring & anchored
                    ys, xs = np.nonzero(comp); cy, cx = ys.mean(), xs.mean()
                    at = (round(x0 + (cx + .5) * res, 1), round(y0 + (cy + .5) * res, 1), round(z, 2))
                    area = round(float(comp.sum()) * res * res, 1)
                    if not anc.any():
                        found.append(dict(kind='ISLAND', z=z, at=at, area=area, size=0.0, sev='FAIL')); continue
                    # free edge = region pixels next to empty space of this layer.  A free-edge point is BRIDGED when, besides its
                    # nearest anchor a1, there is an anchor on its far side (the half-plane away from a1): the extrusion can span
                    # a1 -> far anchor.  Otherwise it hangs off one side: a cantilever whose reach is the distance to a1.
                    A_all = np.argwhere(anc)                                # raster order = the label order of distanceTransformWithLabels
                    F = np.argwhere(comp & cv2.dilate((1 - cur).astype(np.uint8), one)).astype(float)
                    A = A_all.astype(float)
                    if len(A) > 600: A = A[np.linspace(0, len(A) - 1, 600).astype(int)]
                    if len(F) > 600: F = F[np.linspace(0, len(F) - 1, 600).astype(int)]
                    if len(F) == 0:                                         # closed roof: anchored all round
                        dt = cv2.distanceTransform((1 - anc).astype(np.uint8), cv2.DIST_L2, 5)
                        span = 2 * float(dt[comp > 0].max()) * res
                        if span > bridge_max: found.append(dict(kind='BRIDGE', z=z, at=at, area=area, size=round(span, 1), sev='WARN'))
                        continue
                    # nearest anchor exactly (the 600-point subsample of a long thin region can be mm away from the true one)
                    _, lbl = cv2.distanceTransformWithLabels((1 - anc).astype(np.uint8), cv2.DIST_L2, cv2.DIST_MASK_PRECISE,
                                                             labelType=cv2.DIST_LABEL_PIXEL)
                    Fi = F.astype(int); a1 = A_all[lbl[Fi[:, 0], Fi[:, 1]] - 1].astype(float)
                    v1 = a1 - F; d1 = np.linalg.norm(v1, axis=1)
                    V = A[None, :, :] - F[:, None, :]; D = np.linalg.norm(V, axis=2)
                    cosang = np.einsum('fak,fk->fa', V, v1) / np.maximum(D * d1[:, None], 1e-9)
                    far = (cosang < -0.7071) & (D * res <= 3 * bridge_max)  # an anchor within 45 deg of straight across, close enough to bridge to
                    # ...and the straight line to it must stay on this layer's material: a line across a hole is not a bridge
                    # (a counterbore printed from the bed side has anchors across its through-hole, but the strands are cut there)
                    Dm = np.where(far, D, np.inf); K = min(8, Dm.shape[1])
                    idx = np.argsort(Dm, 1)[:, :K]; Dk = np.take_along_axis(Dm, idx, 1)
                    P0 = F[:, None, :]; P1 = A[idx]; miss = np.zeros(Dk.shape, int)
                    for t in np.linspace(0, 1, 18)[1:-1]:                  # 16 samples; 1 miss allowed (a diagonal edge clips a pixel)
                        P = np.rint(P0 + t * (P1 - P0)).astype(int)
                        miss += cur[np.clip(P[..., 0], 0, cur.shape[0] - 1), np.clip(P[..., 1], 0, cur.shape[1] - 1)] == 0
                    ok = np.isfinite(Dk) & (miss <= 1)
                    d2 = np.where(ok, Dk, np.inf).min(1)
                    hang = ~np.isfinite(d2)
                    reach = float(d1[hang].max()) * res if hang.any() else 0.0
                    span = float((d1 + d2)[~hang].max()) * res if (~hang).any() else 0.0
                    if reach > cant_max:
                        w = F[hang][d1[hang].argmax()]
                        at = (round(x0 + (w[1] + .5) * res, 1), round(y0 + (w[0] + .5) * res, 1), round(z, 2))
                        found.append(dict(kind='CANTILEVER', z=z, at=at, area=area, size=round(reach, 1), sev='FAIL'))
                    elif strict > 0 and hang.any():
                        ext = hang & (outs[Fi[:, 0], Fi[:, 1]] > 0)            # hanging free-edge points on the outside skin
                        if ext.any():
                            lip = float(d1[ext].max()) * res + grow_mm
                            if lip > strict + 1e-6:
                                w = F[ext][d1[ext].argmax()]
                                at = (round(x0 + (w[1] + .5) * res, 1), round(y0 + (w[0] + .5) * res, 1), round(z, 2))
                                found.append(dict(kind='LIP', z=z, at=at, area=area, size=round(lip, 1), sev='LIP'))
                    elif span > bridge_max and not hang.any():           # a true bridge: every free edge point is spanned
                        found.append(dict(kind='BRIDGE', z=z, at=at, area=area, size=round(span, 1), sev='WARN'))
        prev = cur
    return found


if __name__ == '__main__':
    a = sys.argv[1:]; opt = dict(layer=0.2, res=0.25, angle=45.0, cantilever=2.0, bridge=10.0, strict=0.0); quiet = False; files = []
    allow = []                                   # (z0, z1) layer ranges where a LIP is a recorded exception
    while a:
        t = a.pop(0)
        if t == '--quiet': quiet = True
        elif t == '--allow-z':
            for tok in a.pop(0).replace(' ', ',').split(','):
                if not tok: continue
                lo, _, hi = tok.partition('-') if not tok.startswith('-') else (tok, '', '')
                allow.append((float(lo), float(hi or lo)))
        elif t.startswith('--'): opt[t[2:]] = float(a.pop(0))
        else: files.append(t)
    rc = 0
    for f in files:
        res = scan(f, opt['layer'], opt['res'], opt['angle'], opt['cantilever'], opt['bridge'], strict=opt['strict'])
        for r in res:
            if r['sev'] == 'LIP':
                ok = any(lo - 0.15 <= r['z'] <= hi + 0.15 for lo, hi in allow)
                r['sev'] = 'ALLOWED' if ok else 'FAIL'
        fails = [r for r in res if r['sev'] == 'FAIL']; warns = [r for r in res if r['sev'] == 'WARN']
        lips = [r for r in res if r['kind'] == 'LIP']; allowed = [r for r in lips if r['sev'] == 'ALLOWED']
        rc |= bool(fails)
        tail = ' (%d lip(s) allowed by exception)' % len(allowed) if allowed else ''
        print('%-30s %s%s' % (os.path.basename(f), 'FAIL %d unsupported, %d long bridges' % (len(fails), len(warns)) if fails
                              else ('ok, %d long bridges' % len(warns) if warns else 'ok (no support needed)'), tail))
        if not quiet or fails:
            # merge consecutive layers of the same feature: report the first layer and the worst size
            seen = {}
            for r in res:
                if quiet and r['sev'] not in ('FAIL',): continue
                key = (r['kind'], round(r['at'][0] / 3), round(r['at'][1] / 3))
                if key not in seen: seen[key] = dict(r)
                else: seen[key]['size'] = max(seen[key]['size'], r['size'])
            for r in list(seen.values())[:12]:
                what = {'ISLAND': 'starts in mid-air, area %.1f mm2' % r['area'], 'CANTILEVER': 'sticks out %.1f mm from one side' % r['size'],
                        'BRIDGE': 'spans %.1f mm' % r['size'],
                        'LIP': 'a %.1f mm step on the outside, no 45 deg chamfer' % r['size']}[r['kind']]
                print('    %-7s %-10s at x=%.1f y=%.1f z=%.2f: %s' % (r['sev'], r['kind'], r['at'][0], r['at'][1], r['at'][2], what))
    sys.exit(rc)
