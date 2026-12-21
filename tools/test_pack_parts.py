#!/usr/bin/env python3
"""Self-test for pack_parts.py (run by verify/run_all.sh; exits non-zero on failure).
1. a normal pack of simple boxes verifies (no overlap, margins, gap) and honours a group;
2. POSITIVE CONTROL: two parts forced onto overlapping positions must be rejected by the 0.5 mm re-check;
3. POSITIVE CONTROL: a part forced past the requested bed margin must be rejected;
4. a print-time cap (--max-hours) splits plates that would fit by area, and every plate stays under it;
5. without a cap, balancing keeps the fewest plates and its longest plate is no longer than the plain pack's;
6. tidy: every plate's group is centred on the bed (left = right and top = bottom margin within 1.5 mm), and the
   rectangular boxes come out square to the bed (0/90/180/270 deg); POSITIVE CONTROL: with tidy off the group is off-centre;
7. coarse-to-fine angles (--coarse 5 --step 1) give the same layout as the full 1 deg sweep, and still place a 136 mm bar on a 125 x 85
   bed, where it fits only near 32 deg (off the 5 deg grid: the fallback to the full sweep); POSITIVE CONTROL: --step 5 alone cannot."""
import os, sys, tempfile, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('PACK_CACHE', tempfile.mkdtemp(prefix='packcache_'))
import pack_parts as pp

def box_stl(path, sx, sy, sz):
    v = np.array([[x, y, z] for x in (0, sx) for y in (0, sy) for z in (0, sz)], float)
    f = [(0, 2, 3), (0, 3, 1), (4, 5, 7), (4, 7, 6), (0, 1, 5), (0, 5, 4), (2, 6, 7), (2, 7, 3), (0, 4, 6), (0, 6, 2), (1, 3, 7), (1, 7, 5)]
    pp.write_stl(path, np.array([[v[a], v[b], v[c]] for a, b, c in f]))

d = tempfile.mkdtemp(prefix='packtest_'); ok = True
A, B, C = (os.path.join(d, n + '.stl') for n in ('big', 'mid', 'small'))
box_stl(A, 200, 150, 10); box_stl(B, 120, 100, 10); box_stl(C, 40, 30, 10)
pls, _ = pp.pack([A + ':2', B + ':2', C + ':4'], 330, 320, 5, 3, 15, 325, tries=2, groups=[['small']])
rep = pp.verify_and_export(pls, os.path.join(d, 'out'), 330, 320, 5, 3)
same = [i for i, names, *_ in rep if any(n.startswith('small') for n in names)]
print('normal pack: %d plates, margins %s, small boxes on plates %s' % (len(rep), [round(r[2], 1) for r in rep], same))
if len(set(same)) != 1: print('FAIL: group split across plates'); ok = False

def forced(pos2, margin=5):
    pl = pp.Plate(330, 320, margin, 3); p1, p2 = pp.Part(A, 0), pp.Part(A, 1)
    pl.items = [(p1, 0.0, np.array([165.0, 160.0])), (p2, 0.0, np.array(pos2))]
    try: pp.verify_and_export([pl], os.path.join(d, 'ctl'), 330, 320, margin, 3); return None
    except pp.PackError as e: return str(e)
e1 = forced([175.0, 170.0]); print('control overlap  ->', e1 or 'NOT CAUGHT'); ok &= e1 is not None and 'overlap' in e1
pl = pp.Plate(330, 320, 5, 3); p = pp.Part(A, 0); pl.items = [(p, 0.0, np.array([101.0, 160.0]))]   # left edge at 1 mm
try: pp.verify_and_export([pl], os.path.join(d, 'ctl2'), 330, 320, 5, 3); e2 = None
except pp.PackError as e: e2 = str(e)
print('control margin   ->', e2 or 'NOT CAUGHT'); ok &= e2 is not None and 'margin' in e2
free, _ = pp.pack([B + ':4'], 330, 320, 5, 3, 15, 325)
one = pp.Part(B, 0).hours; pp.MAX_H = pp.PLATE_SETUP_H + 2.5 * one
capped, _ = pp.pack([B + ':4'], 330, 320, 5, 3, 15, 325); pp.MAX_H = None
hrs = [round(pl.hours, 2) for pl in capped]
print('time cap: %d plate(s) free, %d with a cap of %.2f h, plate hours %s' % (len(free), len(capped), pp.PLATE_SETUP_H + 2.5 * one, hrs))
ok &= len(free) == 1 and len(capped) == 2 and max(hrs) <= pp.PLATE_SETUP_H + 2.5 * one + 1e-9
pp.BALANCE = False; plain, _ = pp.pack([A + ':3', C + ':10'], 330, 320, 5, 3, 15, 325)
pp.BALANCE = True;  bal, _ = pp.pack([A + ':3', C + ':10'], 330, 320, 5, 3, 15, 325)
hp, hb = [round(pl.hours, 2) for pl in plain], [round(pl.hours, 2) for pl in bal]
print('balance: plain %s -> balanced %s' % (hp, hb)); ok &= len(bal) == len(plain) and max(hb) <= max(hp) + 1e-9
cen_ok = True; sq_ok = True
for pl in bal:
    m = np.concatenate([pp.placed_tris(q, a_, v).reshape(-1, 3) for q, a_, v in pl.items])
    lo_, hi_ = m[:, :2].min(0), m[:, :2].max(0)
    cen_ok &= abs(lo_[0] - (330 - hi_[0])) < 1.5 and abs(lo_[1] - (320 - hi_[1])) < 1.5
    sq_ok &= all(abs(a_ % 90) < 1e-6 for _, a_, _ in pl.items)
print('tidy: group centred %s, boxes square %s' % (cen_ok, sq_ok)); ok &= cen_ok and sq_ok
pp.TIDY = False; raw, _ = pp.pack([A + ':3', C + ':10'], 330, 320, 5, 3, 15, 325); pp.TIDY = True     # control: untidied packs hug a corner
m = np.concatenate([pp.placed_tris(q, a_, v).reshape(-1, 3) for q, a_, v in raw[0].items]); lo_, hi_ = m[:, :2].min(0), m[:, :2].max(0)
ctl = abs(lo_[0] - (330 - hi_[0])) >= 1.5 or abs(lo_[1] - (320 - hi_[1])) >= 1.5
print('control tidy off -> group off-centre:', ctl); ok &= ctl
pp.TIDY = False; lay = {}
for co in (None, 5.0):
    pp.COARSE = co; pl7, _ = pp.pack([A + ':2', B + ':2', C + ':4'], 330, 320, 5, 3, 1, 325)
    lay[co] = [[(q.name, a_, tuple(np.round(v, 3))) for q, a_, v in p_.items] for p_ in pl7]
same7 = lay[None] == lay[5.0]
bar = os.path.join(d, 'bar.stl'); box_stl(bar, 136, 3, 5); got = {}
for step, co in ((1, 5.0), (5, None)):
    pp.COARSE = co
    try: got[step] = pp.pack([bar], 125, 85, 0, 0, step, 100)[0][0].items[0][1]
    except pp.PackError: got[step] = None
pp.COARSE = 5.0; pp.TIDY = True
print('coarse-to-fine: same layout as the 1 deg sweep %s; narrow bar placed at %s deg; CONTROL step 5 alone -> %s' % (same7, got[1], got[5] or 'no fit'))
ok &= same7 and got[1] is not None and got[5] is None
print('RESULT:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)
