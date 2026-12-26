#!/usr/bin/env python3
"""Layer-by-layer thin-wall / thin-jaw / slicer-drop scan of a printable STL.

Realizes the Dec 21 owner rule (AGENTS.md / LEARNED.md / docs/DESIGN_RULES_A2L.md):
  * A wall or dovetail jaw thinner than ~2 extrusion lines (0.84 mm) passes overhang_scan.py yet Bambu Studio drops
    sub-line regions and warns "floating cantilever" (the Fresnel trunnion's 0.3 mm inner jaw).
  * Owner rule: any dovetail jaw / structural web next to a bore or slot must be >= 3 lines (1.3 mm).

usage:
  thin_wall_scan.py [--layer 0.2] [--res 0.15] [--min-wall 0.84] [--warn-wall 0] [--drop-wall 0.50]
                    [--min-span 1.5] [--min-layers 2] [--allow-z "z,z0-z1"] [--quiet] file.stl ...

How it separates real thin walls / jaws from harmless sharp 90-deg corners, chamfers, gear tooth tips and thread crests:
  1. On each layer mask `cur`, compute morphological opening at diameter `min_wall` -> `thick`, `thin = cur & ~thick`,
     and local Euclidean half-thickness `dt` (full width = 2 * dt).
  2. Ignore tiny corner/tip slivers whose distance to `thick` is small: a 90-deg corner has max reach <= 0.414 * r (~0.17 mm).
  3. Flag a connected component of `thin` as THIN_WALL (FAIL) when EITHER:
     (a) it is a protruding thin fin/jaw extending >= --min-span mm away from `thick` (while peak width < --min-wall), OR
     (b) it is a thin neck/bridge connecting >= 2 separate parts of `thick`, OR separating two empty regions (like a bore
         and a slot: removing `thin` merges empty components!) with extent >= --min-span mm,
     AND the same XY spot persists for at least --min-layers layers (ignoring single-layer taper tips).
  4. Also check SLICER_DROP (FAIL): if removing sub-line regions (`< --drop-wall`, default 0.50 mm) from layer z-1 leaves
     material on layer z unsupported beyond a 45-deg overhang, report the exact floating cantilever Studio would warn about.
  5. Optional --warn-wall W (e.g. 1.26 = 3 lines): reports walls between --min-wall and W as WARN (jaw check).
Exit 0 = ok, 1 = any FAIL. Needs numpy + opencv-python.
"""
import math, os, sys
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load
from overhang_scan import slice_masks


def _disk(diam_mm, res):
    rad = max(1, int(round(diam_mm / (2.0 * res))))
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * rad + 1, 2 * rad + 1)), rad


def _find_thin_on_layer(cur, res, wall_mm, min_span_mm):
    """Return list of dicts(kind, at_xy, width, span) for genuine thin jaws / webs narrower than `wall_mm`."""
    if not cur.any():
        return [], cur
    kern, rad = _disk(wall_mm, res)
    thick = cv2.morphologyEx(cur, cv2.MORPH_OPEN, kern)
    thin = cur & (1 - thick)
    if not thin.any():
        return [], thick
    dt = cv2.distanceTransform(cur, cv2.DIST_L2, cv2.DIST_MASK_PRECISE) * res
    # distance of every pixel from the thick body (0 on thick; grows outward along protruding thin fins/jaws)
    if thick.any():
        d_thick = cv2.distanceTransform((1 - thick).astype(np.uint8), cv2.DIST_L2, cv2.DIST_MASK_PRECISE) * res
    else:
        d_thick = np.full(cur.shape, 1e6, np.float32)
    # empty-space connected components before vs after removing thin: if removing a thin component merges
    # two distinct empty regions (e.g., a bore and a slot!), that thin component is a thin web/jaw!
    n_emp_before, lab_emp = cv2.connectedComponents((1 - cur).astype(np.uint8), connectivity=4)
    one = np.ones((3, 3), np.uint8)
    nc, lab, st, _ = cv2.connectedComponentsWithStats(thin, connectivity=8)
    # Also label thick components to detect thin necks bridging two thick parts
    _, lab_thick = cv2.connectedComponents(thick, connectivity=8)
    hits = []
    min_px = max(4, int(round((min_span_mm * 0.35) / (res * res))))
    for c in range(1, nc):
        if st[c, cv2.CC_STAT_AREA] < min_px:
            continue
        x0, y0, bw, bh, _ = st[c]
        # work inside a padded local ROI for speed
        p = 3
        r0, r1 = max(0, y0 - p), min(cur.shape[0], y0 + bh + p)
        c0, c1 = max(0, x0 - p), min(cur.shape[1], x0 + bw + p)
        comp = (lab[r0:r1, c0:c1] == c).astype(np.uint8)
        dt_roi = dt[r0:r1, c0:c1]
        # peak thickness of this thin region (2 * max distance to nearest boundary)
        peak_w = 2.0 * float(dt_roi[comp > 0].max())
        if peak_w >= wall_mm - 1e-6:
            continue
        # geometric span of the thin component (diagonal of its bounding box)
        span = math.hypot(bw * res, bh * res)
        reach = float(d_thick[r0:r1, c0:c1][comp > 0].max())
        # Check whether this thin component separates two distinct empty regions (bore vs slot / outside)
        border = cv2.dilate(comp, one) & (1 - cur[r0:r1, c0:c1])
        adj_emp = np.unique(lab_emp[r0:r1, c0:c1][border > 0])
        adj_emp = adj_emp[adj_emp > 0]
        splits_voids = len(adj_emp) >= 2
        # Check whether it bridges two distinct thick bodies
        tborder = cv2.dilate(comp, one) & thick[r0:r1, c0:c1]
        adj_thick = np.unique(lab_thick[r0:r1, c0:c1][tborder > 0])
        adj_thick = adj_thick[adj_thick > 0]
        bridges_thick = len(adj_thick) >= 2
        # Corner/tip rejection:
        #   - Protruding jaw/fin: sticks out past `min_span_mm` from `thick` (corners stick out <= 0.414 * r)
        #   - Web/jaw between voids (bore & slot): splits_voids AND span >= min_span_mm
        #   - Thin bridge between two thick parts: bridges_thick AND span >= min_span_mm
        #   - Standalone thin island/ring: thick is absent nearby (reach > 1e3) AND span >= min_span_mm
        is_jaw = (reach >= min_span_mm) or ((splits_voids or bridges_thick) and span >= min_span_mm)
        if not is_jaw:
            continue
        ys, xs = np.nonzero(comp)
        # pinpoint the thinnest interior pixel (or centroid if uniform)
        cy, cx = r0 + float(ys.mean()), c0 + float(xs.mean())
        why = 'web/jaw between cavities' if splits_voids else ('thin bridge' if bridges_thick else 'protruding thin wall/jaw')
        hits.append(dict(kind='THIN_WALL', px=(cx, cy), width=round(peak_w, 2), span=round(span, 1), why=why))
    return hits, thick


def scan(path, layer=0.2, res=0.15, min_wall=0.84, warn_wall=0.0, drop_wall=0.50, min_span=1.5, min_layers=2, angle=45.0):
    tris = load(path)
    grow_px = max(1, int(math.ceil(layer * math.tan(math.radians(angle)) / res)))
    gkern = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * grow_px + 1, 2 * grow_px + 1))
    dkern, _ = _disk(drop_wall, res) if drop_wall > 0 else (None, 0)
    one = np.ones((3, 3), np.uint8)
    raw = []       # (sev, kind, x, y, z, width, span, why)
    prev_cur = None
    prev_kept = None
    for z, cur, (x0, y0) in slice_masks(tris, layer, res):
        if cur.any():
            # 1) Hard thin wall (< min_wall)
            hits, _ = _find_thin_on_layer(cur, res, min_wall, min_span)
            for h in hits:
                cx, cy = h['px']
                raw.append(dict(sev='FAIL', kind='THIN_WALL', z=z,
                                at=(round(x0 + (cx + 0.5) * res, 1), round(y0 + (cy + 0.5) * res, 1), round(z, 2)),
                                width=h['width'], span=h['span'], why=h['why']))
            # 2) Optional warn tier (e.g. 3-line jaw check: min_wall .. warn_wall)
            if warn_wall > min_wall:
                whits, _ = _find_thin_on_layer(cur, res, warn_wall, min_span)
                for h in whits:
                    if h['width'] >= min_wall - 1e-6:
                        cx, cy = h['px']
                        raw.append(dict(sev='WARN', kind='THIN_JAW', z=z,
                                        at=(round(x0 + (cx + 0.5) * res, 1), round(y0 + (cy + 0.5) * res, 1), round(z, 2)),
                                        width=h['width'], span=h['span'], why=h['why']))
            # 3) Slicer-drop check: did dropping sub-line regions (< drop_wall) on layer z-1 leave layer z unsupported?
            if dkern is not None:
                kept = cv2.morphologyEx(cur, cv2.MORPH_OPEN, dkern)
                if prev_cur is not None and prev_kept is not None:
                    geo_sup = cv2.dilate(prev_cur, gkern)
                    drop_sup = cv2.dilate(prev_kept, gkern)
                    # pixels that Studio KEEPS on layer z, that look supported geometrically, yet lose support once sub-line regions below are dropped
                    lost = kept & geo_sup & (1 - drop_sup)
                    if lost.any():
                        nc, lab, st, _ = cv2.connectedComponentsWithStats(lost, connectivity=8)
                        for c in range(1, nc):
                            area = st[c, cv2.CC_STAT_AREA] * res * res
                            span = math.hypot(st[c, cv2.CC_STAT_WIDTH] * res, st[c, cv2.CC_STAT_HEIGHT] * res)
                            if area >= 0.4 and span >= min_span:
                                comp = (lab == c).astype(np.uint8)
                                ys, xs = np.nonzero(comp)
                                at = (round(x0 + (xs.mean() + 0.5) * res, 1), round(y0 + (ys.mean() + 0.5) * res, 1), round(z, 2))
                                raw.append(dict(sev='FAIL', kind='SLICER_DROP', z=z, at=at, width=round(drop_wall, 2),
                                                span=round(span, 1), why='upper layer loses support after sub-line wall below is dropped'))
                prev_kept = kept
            prev_cur = cur
        else:
            prev_cur = None
            prev_kept = None

    # Group by (kind, 3 mm XY grid) and require >= min_layers consecutive/nearby layers for THIN_WALL / THIN_JAW
    # (filters single-layer tapered tips / bevel starts; SLICER_DROP triggers on 1 layer)
    groups = {}
    for r in raw:
        key = (r['sev'], r['kind'], round(r['at'][0] / 3.0), round(r['at'][1] / 3.0))
        g = groups.setdefault(key, [])
        g.append(r)
    found = []
    for (_, kind, _, _), items in groups.items():
        if kind != 'SLICER_DROP' and len(items) < min_layers:
            continue
        first = min(items, key=lambda d: d['z'])
        worst_w = min(d['width'] for d in items)
        max_span = max(d['span'] for d in items)
        z_hi = max(d['z'] for d in items)
        out = dict(first)
        out['width'] = worst_w
        out['span'] = max_span
        out['z_end'] = round(z_hi, 2)
        out['layers'] = len(items)
        found.append(out)
    found.sort(key=lambda d: (0 if d['sev'] == 'FAIL' else 1, d['z']))
    return found


def main():
    a = sys.argv[1:]
    opt = dict(layer=0.2, res=0.15, min_wall=0.84, warn_wall=0.0, drop_wall=0.50, min_span=1.5, min_layers=2, angle=45.0)
    quiet = False; files = []; allow = []
    while a:
        t = a.pop(0)
        if t == '--quiet':
            quiet = True
        elif t == '--allow-z':
            for tok in a.pop(0).replace(' ', ',').split(','):
                if not tok: continue
                lo, _, hi = tok.partition('-') if not tok.startswith('-') else (tok, '', '')
                allow.append((float(lo), float(hi or lo)))
        elif t.startswith('--'):
            k = t[2:].replace('-', '_')
            if k not in opt:
                sys.exit('unknown option ' + t)
            opt[k] = int(a.pop(0)) if k == 'min_layers' else float(a.pop(0))
        else:
            files.append(t)
    if not files:
        print(__doc__.strip())
        return 2
    rc = 0
    for f in files:
        res = scan(f, **opt)
        for r in res:
            if r['sev'] == 'FAIL' and any(lo - 0.25 <= r['z'] <= hi + 0.25 for lo, hi in allow):
                r['sev'] = 'ALLOWED'
        fails = [r for r in res if r['sev'] == 'FAIL']
        warns = [r for r in res if r['sev'] == 'WARN']
        rc |= bool(fails)
        verdict = 'FAIL %d thin-wall issue(s)' % len(fails) if fails else ('ok, %d narrow jaw warning(s)' % len(warns) if warns else 'ok')
        print('%-30s %s' % (os.path.basename(f), verdict))
        if not quiet or fails:
            for r in res[:12]:
                if quiet and r['sev'] != 'FAIL':
                    continue
                print('    %-7s %-11s at x=%.1f y=%.1f z=%.2f..%.2f (%d layers): width %.2f mm, span %.1f mm (%s)'
                      % (r['sev'], r['kind'], r['at'][0], r['at'][1], r['z'], r['z_end'], r['layers'], r['width'], r['span'], r['why']))
    return rc


if __name__ == '__main__':
    sys.exit(main())
