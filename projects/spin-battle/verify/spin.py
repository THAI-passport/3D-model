#!/usr/bin/env python3
"""Does it really spin?  Launch, release and spin-down of every top, simulated from the exported meshes.  Exit 1 on failure.
1. Release: from the ripcord leaving the pinion until the launcher is lifted, the top still turns the spindle: friction there brakes it.
2. Spin-down: rigid symmetric top with a ball tip on a table: gravity, sliding Coulomb friction, pivot friction (Hertz contact), air drag.
   It "falls" when it leans far enough for the rim to touch.  Released leaning 5 deg (about what the play in the drive allows).
Assumed, not measured: friction, air drag x2 for the rough outline, density of the infilled parts, hand speed.  A print can only confirm it."""
import math, os, re, sys, subprocess
from concurrent.futures import ProcessPoolExecutor
import numpy as np, trimesh
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G = 9.81; RHO = 1270.0
RINGS = ['ring_shield', 'ring_star', 'ring_saw', 'ring_flower']
FILL = dict(ring=0.65, core=0.95, spindle=1.0)     # printed mass / solid mass
MU, LIFT, LEAN0, TIP = 0.30, 0.5, 5.0, 1.2e-3       # friction, s until the launcher is lifted, deg, tip ball radius (tip_r)
RP = 7.5e-3
def mesh(n):
    t = trimesh.load(os.path.join(P, 'exports', 'default', n + '.stl'), force='mesh'); t.merge_vertices(); t.apply_scale(1e-3); return t
def body(ring):
    """mass, inertia about the axis and across it (at the centre of mass), ball centre to centre of mass, rim radius, lean at which the rim touches"""
    ms = [(mesh('core'), FILL['core']), (mesh(ring), FILL['ring'])]; H = ms[0][0].bounds[1, 2]; parts = []
    for t, f in ms:
        t.density = RHO * f; q = t.mass_properties; parts.append((q['mass'], q['center_mass'][2], q['inertia']))
    m = sum(p[0] for p in parts); zc = sum(p[0] * p[1] for p in parts) / m
    Ia = sum(p[2][2, 2] for p in parts); It = sum((p[2][0, 0] + p[2][1, 1]) / 2 + p[0] * (p[1] - zc) ** 2 for p in parts)
    v = ms[1][0].vertices; r = np.hypot(v[:, 0], v[:, 1]).max(); rim = H - v[:, 2].max()
    return m, Ia, It, H - TIP - zc, r, math.degrees(math.atan(rim / r))
def drag(w, r): return 0 if w <= 0 else 2 * 0.5 * 1.2 * w * w * r ** 5 * 3.87 / math.sqrt(max(w * r * r / 1.5e-5, 1))   # laminar disc, both sides, x2
def spin(ring, w0, mu=MU, lean=LEAN0, tmax=60.0, h=4e-4, lossless=False):
    """seconds until the rim touches (tmax = still up), and the relative energy drift (for the lossless control)"""
    m, Ia, It, l, r, limit = body(ring); cap = math.cos(math.radians(limit)); R = TIP; eps = 5e-3
    a = (3 * m * G * R / (4 * 1.0e9)) ** (1 / 3); s = math.sin(math.radians(lean)); mu = 0 if lossless else mu
    def f(y):
        nx, ny, nz, Lx, Ly, Lz, vx, vy = y
        La = Lx * nx + Ly * ny + Lz * nz; k = La * (1 / Ia - 1 / It)
        wx, wy, wz = Lx / It + k * nx, Ly / It + k * ny, Lz / It + k * nz
        rx, ry, rz = -l * nx, -l * ny, -l * nz - R                                        # centre of mass -> contact point
        cx, cy = vx + wy * rz - wz * ry, vy + wz * rx - wx * rz; c = math.sqrt(cx * cx + cy * cy + eps * eps)
        fx, fy = -mu * cx / c, -mu * cy / c                                               # friction per newton of normal force
        tz = -(3 * math.pi / 16) * mu * a * max(-1, min(1, wz))                          # pivot friction per newton
        T1 = (ry - rz * fy, rz * fx - rx, rx * fy - ry * fx + tz); D = 0 if lossless else drag(La / Ia, r)
        dx, dy, dz = wy * nz - wz * ny, wz * nx - wx * nz, wx * ny - wy * nx               # dn/dt
        A = (T1[0] * ny - T1[1] * nx) / It; B = (-D * (nx * ny - ny * nx) + Lx * dy - Ly * dx) / It
        N = m * (G + l * B) / (1 - m * l * A); N = max(N, 0.0)
        return (dx, dy, dz, N * T1[0] - D * nx, N * T1[1] - D * ny, N * T1[2] - D * nz, N * fx / m, N * fy / m)
    y = [s, 0.0, math.cos(math.radians(lean))]; y += [Ia * w0 * c for c in y] + [0.0, 0.0]
    def energy(y):
        n, L = y[:3], y[3:6]; La = sum(p * q for p, q in zip(n, L)); d = (L[0] * n[1] - L[1] * n[0]) / It
        return La * La / (2 * Ia) + (sum(q * q for q in L) - La * La) / (2 * It) + m * G * l * n[2] + m * (y[6] ** 2 + y[7] ** 2 + (l * d) ** 2) / 2
    e0 = energy(y); t = 0.0
    while t < tmax:
        k1 = f(y); k2 = f([p + h / 2 * q for p, q in zip(y, k1)]); k3 = f([p + h / 2 * q for p, q in zip(y, k2)]); k4 = f([p + h * q for p, q in zip(y, k3)])
        y = [p + h / 6 * (q1 + 2 * q2 + 2 * q3 + q4) for p, q1, q2, q3, q4 in zip(y, k1, k2, k3, k4)]
        q = math.sqrt(y[0] ** 2 + y[1] ** 2 + y[2] ** 2); y[0] /= q; y[1] /= q; y[2] /= q; t += h
        if y[2] < cap: break
    return t, abs(energy(y) - e0) / (m * G * l)
def after_release(ring, w, press=None):
    """spin left when the launcher is lifted.  Standing on its legs: only the hanging spindle rubs (on the lid).  press = N of hand + launcher on the top"""
    m, Ia, *_ = body(ring); t = mesh('spindle'); t.density = RHO; q = t.mass_properties
    torque = MU * (q['mass'] * G * 7.3e-3 if press is None else press * 6.0e-3)            # mean rubbing radius on the lid / on the floor
    return max(0.0, w - torque / (Ia + q['inertia'][2, 2]) * LIFT)
def job(a): return spin(*a[0], **a[1])
if __name__ == '__main__':
    bad = 0; rpm = 60 / (2 * math.pi)
    def report(ok, name, text):
        global bad; bad += not ok; print(f"{'ok  ' if ok else 'FAIL'} {name}: {text}")
    W = {(r, v): after_release(r, v / RP) for r in RINGS for v in (0.7, 1.0, 1.5)}
    jobs = [((r, w), {}) for (r, v), w in W.items()] + [(('ring_star', W['ring_star', 1.0]), dict(mu=u)) for u in (0.15, 0.45)] + \
           [(('ring_star', 20.0), {}), (('ring_star', 100.0), dict(lossless=True, tmax=5.0)), (('ring_star', W['ring_star', 1.0]), dict(h=2e-4, tmax=60.0))]
    with ProcessPoolExecutor(min(8, os.cpu_count() or 4)) as ex: res = list(ex.map(job, jobs))
    T = dict(zip(W, res)); sens = res[len(W):]
    for r in RINGS:
        m, Ia, It, l, rr, lim = body(r)
        w = [W[r, v] for v in (0.7, 1.0, 1.5)]; t = [T[r, v][0] for v in (0.7, 1.0, 1.5)]
        report(t[1] >= 10, r, f'{m * 1000:.1f} g; pull 0.7 / 1.0 / 1.5 m/s leaves {" / ".join(f"{x * rpm:.0f}" for x in w)} rpm after release and stays up {" / ".join(f"{x:.0f}" for x in t)} s (60 = the end of the run)')
    report(min(sens[0][0], sens[1][0]) >= 5, 'friction 0.15 / 0.45', f'star stays up {sens[0][0]:.0f} / {sens[1][0]:.0f} s at 1 m/s')
    old = after_release('ring_star', 1.0 / RP, press=1.0)
    report(old == 0, '  control', 'without legs, 1 N on the top (a light hand) stops it dead before the launcher is lifted')
    report(sens[2][0] < 2, '  control', f'at 190 rpm it falls over in {sens[2][0]:.1f} s')
    report(sens[3][1] < 0.02, '  control', f'no friction, no air: energy drifts {sens[3][1] * 100:.2f} % in {sens[3][0]:.1f} s')
    a, b = T['ring_star', 1.0][0], sens[4][0]; report(abs(a - b) < 0.1 * max(a, b), '  control', f'half the time step gives the same result ({a:.1f} / {b:.1f} s)')
    print('spin:', 'all passed' if not bad else f'{bad} FAILED'); sys.exit(1 if bad else 0)
