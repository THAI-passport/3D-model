#!/usr/bin/env python3
"""Fit, motion, balance and strength checks for spin-battle, on the exported STLs (what gets printed).
Booleans run in-process with manifold3d. Every kind of check has a positive control that must fail. Exit 1 on any failure.
Launcher frame = the body's print frame (../src/spin-battle.scad)."""
import math, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np, trimesh, manifold3d as m3
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(HERE)
SCAD = os.path.join(P, 'src', 'spin-battle.scad'); TOOL = os.path.join(P, '..', '..', 'tools', 'scad.sh')
RINGS = ['ring_shield', 'ring_star', 'ring_saw', 'ring_flower']
TOUCH = 0.05   # mm3: below this two parts only touch
bad = 0
def report(ok, name, text):
    global bad; bad += not ok; print(f"{'ok  ' if ok else 'FAIL'} {name}: {text}")
def render(out, *defs):
    r = subprocess.run([TOOL, '-o', out] + [x for d in defs for x in ('-D', d)] + [SCAD], capture_output=True, text=True)
    if r.returncode or not os.path.exists(out): sys.exit(f'RENDER FAILED {defs}: {r.stderr[-400:]}')
    return r.stderr
def solid(path):
    t = trimesh.load(path, force='mesh'); t.merge_vertices()
    s = m3.Manifold(m3.Mesh(np.asarray(t.vertices, np.float32), np.asarray(t.faces, np.uint32)))
    if s.status() != m3.Error.NoError or s.volume() <= 0: sys.exit(f'not a solid: {path}')
    return s
tmp = tempfile.mkdtemp()
with ThreadPoolExecutor(3) as ex:     # ribs off: the same press-fit parts without their crush ribs; body also returns the KV lines
    a = ex.submit(render, tmp + '/lid0.stl', 'render_part="lid"', 'rib_press=-0.6')
    b = ex.submit(render, tmp + '/core0.stl', 'render_part="core"', 'rib_press=-0.6')
    c = ex.submit(render, tmp + '/body.stl', 'render_part="body"'); a.result(); b.result(); log = c.result()
K = {k: float(v) for k, v in re.findall(r'KV (\w+)=([-\d.e]+)', log)}
part = {n: solid(os.path.join(P, 'exports', 'default', n + '.stl')) for n in ['body', 'lid', 'spindle', 'ripcord', 'core'] + RINGS}
if abs(solid(tmp + '/body.stl').volume() - part['body'].volume()) > 0.5: sys.exit('exports/ are older than the SCAD: run the build stage')
vol = lambda a, b: (a ^ b).volume()
def lid_at(s, dz=0.0): return s.rotate([0, 180, 0]).translate([0, 0, K['body_h'] + K['lid_t'] + dz])
def spin_at(deg, dz=0.0, dx=0.0, dy=0.0): return part['spindle'].rotate([0, 0, deg]).translate([dx, dy, K['spindle_z'] + dz])
def rack_at(d, dy=0.0, dz=0.0): return part['ripcord'].translate([d, dy, K['spindle_z'] + dz])
body, lid = part['body'], lid_at(part['lid']); rp, pitch = K['rp'], K['pitch']; roll = lambda d: -math.degrees(d / rp)

# 1. ripcord: threaded in from the shoulder stop to leaving the pinion
d0 = next((d for d in np.arange(30, 0, -0.25) if vol(rack_at(d), body) + vol(rack_at(d), lid) > TOUCH), 0) + 0.25
d1 = (K['rack_teeth'] - 1) * pitch; ds = np.linspace(d0, d1, 60)
report(0 < d0 < 25, 'ripcord stop', f'shoulder meets the head at d = {d0:.2f} mm; teeth in mesh for {d1 - d0:.0f} mm = {(d1 - d0) / (2 * math.pi * rp):.2f} turns')
report(max(vol(rack_at(d), body) + vol(rack_at(d), lid) for d in ds) < TOUCH, 'ripcord in its channel', 'no overlap with body or lid over the stroke (60 steps)')
report(min(vol(rack_at(d, dy=K['rack_clear'] + 0.2), body) for d in ds[:-10]) > TOUCH, '  control', '0.2 mm past its side clearance does overlap')
# 2. gear mesh
for dy, tag in ((0, 'nominal'), (-K['rack_clear'] + 0.02, 'pushed fully into the pinion'), (K['rack_clear'], 'pushed fully away')):
    v = max(vol(rack_at(d, dy), spin_at(roll(d))) for d in ds)
    report(v < TOUCH, f'mesh, ripcord {tag}', f'largest overlap {v:.3f} mm3 over the stroke')
    hold = min(vol(rack_at(d, dy), spin_at(roll(d) + s * 6)) for d in ds[:-1] for s in (-1, 1))
    report(hold > TOUCH, f'  engaged, {tag}', f'turning the pinion 6 deg always hits a tooth (least {hold:.2f} mm3): it cannot skip')
report(vol(rack_at(ds[20], -0.9), spin_at(roll(ds[20]))) > TOUCH, '  control', 'ripcord 0.9 mm too close does overlap')
# 3. spindle turns free at both ends of its axial play
pl = K['cav_play'] - 0.02
v = max(vol(spin_at(g, dz), o) for g in range(0, 36, 4) for dz in (-pl, 0, pl) for o in (body, lid))
report(v < TOUCH, 'spindle in body + lid', f'free at every angle and at both ends of the +-{K["cav_play"]} mm play (worst {v:.3f} mm3)')
report(vol(spin_at(0, dx=0.6), body) + vol(spin_at(0, dx=0.6), lid) > TOUCH, '  control', '0.6 mm off centre does overlap')
report(vol(spin_at(0, dz=1.5), lid) > TOUCH, '  held in', 'the gear cannot leave through the lid hole')
# 4. press fits: overlap only at the crush ribs
lid0, core, core0 = lid_at(solid(tmp + '/lid0.stl')), part['core'], solid(tmp + '/core0.stl')
v, v0 = vol(lid, body), vol(lid0, body); report(0.1 < v < 25 and v0 < TOUCH, 'lid pegs _PRESS', f'{v:.2f} mm3 at the ribs, {v0:.3f} without them')
for r in RINGS:
    v, v0 = vol(part[r], core), vol(part[r], core0)
    report(0.1 < v < 25 and v0 < TOUCH, f'{r} on core _PRESS', f'{v:.2f} mm3 at the ribs, {v0:.3f} without them')
    report(vol(part[r].translate([0, 0, 0.5]), core0) > 1, '  seat', 'the 45 deg flare stops it (0.5 mm further overlaps)')
# 5. drive: seats, drives, lets go
at = lambda s, dz=0.0, g=0.0: s.rotate([0, 0, g]).translate([0, 0, K['core_z'] + dz])
sp = spin_at(0); v = max(vol(at(core, dz), sp) for dz in np.arange(0, 6, 0.5))
report(v < TOUCH, 'top on the drive', f'seats and lifts off with no overlap ({v:.3f} mm3)')
g = next(g for g in np.arange(0, 30, 0.5) if vol(at(core, 0, g), sp) > TOUCH); report(g < 10 and vol(at(core, 0, 15), sp) > 2, '  drives', f'the cross takes up after {g:.1f} deg of play; 15 deg would need {vol(at(core, 0, 15), sp):.1f} mm3 of plastic to give way (a hex: 0.1 mm of corner)')
stand = lambda s, dz=0.0: s.translate([0, 0, K['leg_top'] - K['core_h'] + dz])          # top on the table, launcher on its legs, spindle hanging on the lid
hang = spin_at(0, K['cav_play'] - 0.02); whole = {r: part[r] + core0 for r in RINGS}
v = max(vol(stand(w), o) for w in whole.values() for o in (body, lid, hang))
report(v < TOUCH, 'standing on its legs', f'no top touches body, legs, lid or spindle ({v:.3f} mm3), so nothing presses on it or brakes it')
v = max(vol(stand(w), rack_at(d)) for w in whole.values() for d in ds[::6]); report(v < TOUCH, '  ripcord', f'passes over every top ({v:.3f} mm3)')
report(vol(stand(core0, -K['leg_gap'] - 0.3), hang) > TOUCH, '  control', f'legs {K["leg_gap"] + 0.3:.1f} mm shorter would press on the top')
report(vol(stand(core.rotate([0, 0, 15])), hang) > 1.5, '  drives', f'{K["drive_len"] - K["leg_gap"]:.1f} mm of the cross stays in the socket')
turn = max(vol(whole['ring_star'].rotate([0, 0, g]).translate([0, 0, K['leg_top'] - K['core_h']]), body) for g in range(0, 45, 5)); report(turn < TOUCH, '  clears the legs', 'the widest top turns between the legs')
# 6. tops: balance and the lowest speed at which they stand ("sleeping top": w > 2 sqrt(m g h It) / Ia, uniform density)
tip = np.array([0, 0, K['core_h']]); w_pull = 1000 / rp
def top_numbers(mesh):
    mp = mesh.mass_properties; c = mp['center_mass']; I = mp['inertia']; m = mp['mass']; h = tip[2] - c[2]
    Ia, It = I[2, 2], (I[0, 0] + I[1, 1]) / 2 + m * h * h
    return math.hypot(c[0], c[1]), 2 * math.sqrt(m * 9810 * h * It) / Ia, h
def tm(n): t = trimesh.load(os.path.join(P, 'exports', 'default', n + '.stl'), force='mesh'); t.merge_vertices(); return t
cm = tm('core')
for r in RINGS:
    rm = tm(r); off, w, h = top_numbers(trimesh.util.concatenate([cm, rm])); R = np.hypot(*rm.vertices[:, :2].T).max()
    report(off < 0.1 and w * 2 < w_pull, f'top with {r}', f'off balance {off:.3f} mm, centre of mass {h:.1f} mm up, stands above {w * 9.549:.0f} rpm; a gentle 1 m/s pull gives {w_pull * 9.549:.0f} rpm; leans {math.degrees(math.atan((K["core_h"] - K["ring_t"]) / R)):.0f} deg before the rim touches')
rm = tm('ring_shield'); rm.apply_translation([2, 0, 0]); report(top_numbers(trimesh.util.concatenate([cm, rm]))[0] > 0.1, '  control', 'a ring 2 mm off centre reads as unbalanced')
# 7. strength by hand calc: 40 N pull with the top jammed (assumed PETG: 45 MPa in plane, 12 MPa shear across layers)
F = 40.0; tau = lambda w: 3 * F * rp / (2 * K['drive_d'] * w * w); lewis = F / (K['gear_h'] * K['gear_m'] * 0.30)
report(tau(K['drive_w']) < 12, 'drive cross', f'{tau(K["drive_w"]):.1f} MPa shear at {F:.0f} N (limit 12)')
report(tau(1.6) > 12, '  control', f'1.6 mm arms would fail ({tau(1.6):.0f} MPa)')
report(lewis < 45 / 1.5, 'gear tooth', f'{lewis:.0f} MPa bending at {F:.0f} N (Lewis, limit 30)')
print('spin-battle checks:', 'all passed' if not bad else f'{bad} FAILED'); sys.exit(1 if bad else 0)
