#!/usr/bin/env python3
"""Tabletop stand checks: tilt-sweep interference, table clearance, tipping margin, friction-lock margin.
usage: python3 verify/stand_check.py [--tilts -30,0,15,30,45,60] [--control]
Renders moving/static solids with OpenSCAD via tools/scad.sh, then uses manifold3d booleans.
--control also runs positive controls (must come out NON-empty): tilt 75 deg (rail into the table) and the
ring shifted 4 mm toward one upright (trunnion into the brake boss).
Bezel v3 (default, bezel_gen_default = 3): the printed pivot (puck + stud, keyed washer, knob) turns with the bezel, so it is part
of the moving solids; the v3 ties and their wedges are in the stand. The friction lock is then: boss on the puck face + keyed washer
on the post's outer face, clamp from the printed thread (K = 0.25, printed PETG thread), and the stud (printed standing: pulled across
its layers) is checked at the same clamp force. EXTRA="-D bezel_gen_default=2" checks the v2 stand (M8 bolt) instead."""
import os, sys, re, subprocess, tempfile, numpy as np, trimesh, manifold3d as m3
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
SCAD = os.path.join(PROJ, 'src', 'fresnel_300mm_mount_v2.scad')
SCADSH = os.path.join(PROJ, '..', '..', 'tools', 'scad.sh')   # picks the binary + Manifold backend when available
EXTRA = os.environ.get('EXTRA', '').split()
TMP = tempfile.mkdtemp(prefix='stand_')

def render(part, what='all', ss='all', extra=()):
    out = os.path.join(TMP, f'{part}_{what}_{ss}_{len(extra)}.stl')
    r = subprocess.run([SCADSH, '-o', out, '-D', f'render_part="{part}"', '-D', f'ms_what="{what}"', '-D', f'ss_what="{ss}"',
                        *EXTRA, *extra, SCAD], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stderr[-2000:])
    return trimesh.load(out), r.stderr + r.stdout

def to_m(t):
    return m3.Manifold(m3.Mesh(vert_properties=np.asarray(t.vertices, np.float32), tri_verts=np.asarray(t.faces, np.uint32)))

def tilt_T(e, H, zp, dx=0.0):
    a = np.radians(90 + e); c, s = np.cos(a), np.sin(a)
    R = np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    T = np.eye(4); T[:3, :3] = R; T[:3, 3] = R @ np.array([0, 0, -zp]) + np.array([dx, 0, H])
    return T

def main():
    tilts = [-30, 0, 15, 30, 45, 60]
    a = sys.argv[1:]
    if '--tilts' in a: tilts = [float(x) for x in a[a.index('--tilts') + 1].split(',')]
    mov, log = render('moving_solids')
    sta, _ = render('stand_static')
    num = [float(x) for x in re.search(r'STANDNUM ([^"]+)"', log).group(1).split()]
    gen = int(re.search(r'STANDGEN (\d)', log).group(1))
    piv = [float(x) for x in re.search(r'PIVOTNUM ([^"]+)"', log).group(1).split()]
    H, zp, R_rail, z_focus, x_out, foot, m_lens, m_rail, m_tgt, fill, boss_d, bolt_d = num
    M, S = to_m(mov), to_m(sta)
    table = m3.Manifold.cube([3000, 3000, 1000]).translate([-1500, -1500, -1000])
    def check(e, dx=0.0):
        T = tilt_T(e, H, zp, dx)
        mm = M.transform(T[:3, :])
        return (mm ^ S).volume(), (mm ^ table).volume()
    ok = True
    print('tilt  moving∩stand  moving∩table  (mm3; |v|<1 = face contact only)')
    for e in tilts:
        vs, vt = check(e)
        bad = vs > 1 or vt > 1; ok &= not bad
        print(f'{e:5.0f}  {vs:12.1f}  {vt:12.1f}  {"FAIL" if bad else "ok"}')
    # stand parts against each other (post in skid slot, lock pin through both, tie ends in the skid channels)
    def static_pairs(extra=()):
        keys = ('posts', 'skids', 'pins', 'ties', 'wedges') if gen == 3 else ('posts', 'skids', 'pins', 'ties', 'knobs')
        g = {k: to_m(render('stand_static', ss=k, extra=extra)[0]) for k in keys}
        ks = list(g); return {f'{ks[i]}∩{ks[j]}': (g[ks[i]] ^ g[ks[j]]).volume() for i in range(len(ks)) for j in range(i + 1, len(ks))}
    sp = static_pairs(); bad = {k: v for k, v in sp.items() if v > 1}; ok &= not bad
    print('stand parts vs each other:', 'all empty' if not bad else f'FAIL {bad}')
    if '--control' in a:
        print('positive controls (must be NON-empty):')
        cp = static_pairs(('-D', 'lockpin_clear=-0.3', '-D', 'post_slot_clear=-0.3'))
        hit = cp['posts∩skids'] > 1 and cp['skids∩pins'] > 1 and cp['posts∩pins'] > 1
        print(f'  clearances -0.3: post∩skid {cp["posts∩skids"]:.0f}, pin∩skid {cp["skids∩pins"]:.0f}, pin∩post {cp["posts∩pins"]:.0f} mm3 -> {"ok" if hit else "CONTROL FAILED"}')
        ok &= hit
        vs, vt = check(75); print(f'  tilt 75 deg, rail into table: table {vt:.0f} mm3 -> {"ok" if vt > 1 else "CONTROL FAILED"}'); ok &= vt > 1
        vs, vt = check(0, dx=4.0); print(f'  ring +4 mm in x into the boss: stand {vs:.0f} mm3 -> {"ok" if vs > 1 else "CONTROL FAILED"}'); ok &= vs > 1
    # ---- mass, centre of mass, tipping, friction lock ----
    rho = 1.27e-3 * fill   # g/mm3 effective for printed parts
    pr, _ = render('moving_solids', 'printed'); ln, _ = render('moving_solids', 'lens'); rl, _ = render('moving_solids', 'rail')
    parts = [(pr.volume * rho, pr.center_mass), (m_lens, ln.center_mass), (m_rail, rl.center_mass), (m_tgt, np.array([0, R_rail, z_focus]))]
    m_mov = sum(p[0] for p in parts); c_mov = sum(p[0] * p[1] for p in parts) / m_mov
    m_sta = sta.volume * rho + (0 if gen == 3 else 2 * 25.0)       # v2: + two M8x45 bolts, nuts, washers (v3: printed, in the moving part)
    c_sta = sta.center_mass
    print(f'\nmass: tilting part {m_mov:.0f} g (printed {pr.volume*rho:.0f}, lens {m_lens:.0f}, rail {m_rail:.0f}, target {m_tgt:.0f}); stand {m_sta:.0f} g')
    worst = (0, None); grav = 0
    for e in np.arange(min(tilts), max(tilts) + 0.1, 5):
        T = tilt_T(e, H, zp); cw = T[:3, :3] @ c_mov + T[:3, 3]
        cy = (m_mov * cw[1] + m_sta * c_sta[1]) / (m_mov + m_sta)
        grav = max(grav, m_mov * 9.81e-3 * abs(cw[1]) / 1000)          # N*m about the pivot
        if abs(cy) > abs(worst[0]): worst = (cy, e)
    margin = foot / abs(worst[0]) if worst[0] else float('inf')
    print(f'tipping: worst combined CoM y = {worst[0]:.1f} mm at {worst[1]:.0f} deg; foot reaches +-{foot:.0f} mm -> margin {margin:.1f}x (need >= 2)')
    ok &= margin >= 2.0
    # ---- wind on the ring (outdoors), flat-on to the wind = worst case; informational, not gated ----
    # F = 1/2 rho v^2 Cd A (rho 1.2, Cd 1.17, A = disc of the 330.8 mm bezel OD) acting at the pivot height H;
    # tips about the downwind skid end (lever = foot - worst CoM offset), slides when F > mu m g (PETG on a table, mu 0.3)
    kw = 0.5 * 1.2 * 1.17 * np.pi * 0.1654 ** 2                       # N per (m/s)^2
    mt = (m_mov + m_sta) / 1000; lev = foot - abs(worst[0])           # kg, mm
    def wind(extra_kg):                                               # extra_kg ballast centred on the skids (lever = foot)
        m = mt + extra_kg; g = 9.81
        return np.sqrt(0.3 * m * g / kw), np.sqrt((mt * g * lev + extra_kg * g * foot) / (kw * H))
    print(f'\nwind: assembly {mt:.2f} kg, ring area {np.pi*0.1654**2:.4f} m2, F = {kw:.4f} v^2 N, acts at {H:.0f} mm, tipping lever {lev:.1f} mm')
    print('  v m/s   force N   tipping margin   sliding margin')
    for v in (5, 8, 10, 12):
        F = kw * v * v; print(f'  {v:5d}   {F:7.1f}   {mt*9.81*lev/(F*H):14.1f}   {0.3*mt*9.81/F:14.1f}')
    for kg in (0, 3):
        vs, vt = wind(kg); print(f'  ballast {kg} kg centred on the skids: slides at {vs:.1f} m/s, tips at {vt:.1f} m/s')
    reff = lambda ro, ri: 2 / 3 * (ro**3 - ri**3) / (ro**2 - ri**2)
    if gen == 2:
        mu, K = 0.30, 0.20; ro, ri = boss_d / 2, bolt_d / 2
        r_eff = reff(ro, ri)
        for Tk in (0.5, 1.0, 1.5):
            F = Tk / (K * 0.008); hold = 2 * mu * F * r_eff / 1000
            print(f'friction lock @ {Tk:.1f} N*m per knob: clamp {F:.0f} N, holds {hold:.2f} N*m vs gravity {grav:.2f} N*m -> {hold/grav:.1f}x')
            if Tk == 1.0: ok &= hold / grav >= 2.0
    else:
        # v3 printed pivot: two rubbing faces per side, both turning with the bezel's puck / keyed washer against the fixed post:
        # boss (d boss_d) on the puck face (inscribed radius puck_s/2), and the washer (washer_d) on the post's outer face; inner edge =
        # the post's bore. Only ONE side's faces are counted (conservative: both knobs are tightened, but one may be looser).
        minor_r, washer_d, thr_d, puck_s, pitch, depth = piv
        mu, K, S_LAYER = 0.30, 0.25, 20.0
        ri = bolt_d / 2
        r1 = reff(min(boss_d / 2, puck_s / 2), ri); r2 = reff(washer_d / 2, ri)
        A = np.pi * minor_r ** 2
        print(f'printed pivot: rubbing radii {r1:.1f} (boss on puck) + {r2:.1f} (washer on post) mm, stud core {A:.1f} mm2 '
              f'(printed standing, {S_LAYER:.0f} MPa across layers assumed), K {K} (printed thread)')
        for Tk in (0.4, 0.7, 1.0):
            F = Tk / (K * thr_d / 1000); hold = mu * F * (r1 + r2) / 1000; sf = S_LAYER / (F / A)
            print(f'friction lock @ {Tk:.1f} N*m on ONE knob: clamp {F:.0f} N, holds {hold:.2f} N*m vs gravity {grav:.2f} N*m -> {hold/grav:.1f}x; '
                  f'stud {F/A:.1f} MPa -> {sf:.1f}x')
            if Tk == 0.7: ok &= hold / grav >= 2.0 and sf >= 1.8
    print('\nRESULT:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)
main()
