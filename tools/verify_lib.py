#!/usr/bin/env python3
"""Reusable in-process verification harness for OpenSCAD mechanical projects (manifold3d + trimesh).

Realizes the verification lessons from LEARNED.md (Dec 17 - Dec 26):
  * Check the exported STLs (what gets printed) and guard against stale exports/ (check_fresh).
  * Run booleans in-process with manifold3d (~15 ms instead of ~1.3 s per OpenSCAD call).
  * Require a positive control in every suite (finish() fails if controls == 0).
  * Press fits use a twin check: ribs-on overlaps in [lo, hi] mm3 AND body-only clears (< touch).
  * Test all pairs (check_all_pairs), not only the pairs that touched before.
  * For moving parts: sweep the motion across clearances (check_sweep), measure loose-drive play & bite (check_drive),
    and list every surface still touching after release (check_contacts).

Usage from projects/<p>/verify/check.py:
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'tools'))
    from verify_lib import Suite, parse_kv, overlap, mass_props
"""
import math, os, re, shutil, subprocess, sys, tempfile
import numpy as np, trimesh, manifold3d as m3

TOOLS = os.path.dirname(os.path.abspath(__file__))
SCAD_SH = os.path.join(TOOLS, 'scad.sh')


def render(scad, out, *defs):
    """Render `scad` to `out` via tools/scad.sh with -D defs. Deletes `out` first (OpenSCAD writes nothing on empty)."""
    if os.path.exists(out):
        os.remove(out)
    cmd = [SCAD_SH, '-o', out] + [x for d in defs for x in ('-D', d)] + [scad]
    r = subprocess.run(cmd, capture_output=True, text=True)
    err_lines = [ln for ln in r.stderr.splitlines() if 'Current top level object is empty' not in ln]
    if r.returncode or any('ERROR:' in ln or 'Assertion' in ln for ln in err_lines) or not os.path.exists(out):
        raise RuntimeError('RENDER FAILED %s: %s' % (defs, '\n'.join(err_lines[-12:])))
    return r.stderr


def parse_kv(log):
    """Extract `ECHO: "KV name=1.23"` lines emitted by a SCAD file into {name: float}."""
    return {k: float(v) for k, v in re.findall(r'KV\s+(\w+)=([-\d.eE+]+)', log)}


def trimesh_load(path):
    """Load an STL as a merged trimesh.Trimesh."""
    t = trimesh.load(path, force='mesh')
    t.merge_vertices()
    return t


def solid(path):
    """Load an STL as a verified closed manifold3d.Manifold."""
    t = trimesh_load(path)
    s = m3.Manifold(m3.Mesh(np.asarray(t.vertices, np.float32), np.asarray(t.faces, np.uint32)))
    if s.status() != m3.Error.NoError or s.volume() <= 0:
        raise RuntimeError('not a valid closed solid: %s (status=%s, vol=%.3f)' % (path, s.status(), s.volume()))
    return s


def overlap(a, b):
    """Boolean intersection volume (mm3) between two manifold3d.Manifold solids."""
    return float((a ^ b).volume())


def mass_props(meshes, density=1.27e-3):
    """Mass properties of one or more trimesh objects (units: mm, density g/mm3; default PETG 1.27e-3).
    Returns dict(mass_g, cg, inertia, xy_offset_mm, volume_mm3)."""
    mesh = trimesh.util.concatenate(meshes) if isinstance(meshes, (list, tuple)) else meshes.copy()
    mesh.density = density
    mp = mesh.mass_properties
    cg = np.asarray(mp['center_mass'], float)
    return dict(
        mass_g=float(mp['mass']),
        volume_mm3=float(mp['volume']),
        cg=cg,
        inertia=np.asarray(mp['inertia'], float),
        xy_offset_mm=float(math.hypot(cg[0], cg[1])),
    )


class Suite:
    """Structured mechanical check runner that enforces positive controls and clean exit status."""

    def __init__(self, touch=0.05):
        self.touch = float(touch)
        self.bad = 0
        self.checks = 0
        self.controls = 0
        self._tmp = None

    @property
    def tmpdir(self):
        if self._tmp is None:
            self._tmp = tempfile.mkdtemp(prefix='verify_')
        return self._tmp

    def cleanup(self):
        if self._tmp and os.path.isdir(self._tmp):
            shutil.rmtree(self._tmp, ignore_errors=True)
            self._tmp = None

    def report(self, ok, name, text, control=False):
        ok = bool(ok)
        self.bad += not ok
        if control:
            self.controls += 1
            label = '  control' + ('' if not name else ' (%s)' % name)
        else:
            self.checks += 1
            label = name
        print('%s %s: %s' % ('ok  ' if ok else 'FAIL', label, text))
        return ok

    def load_exports(self, proj, parts, mode='default'):
        """Load {name: Manifold} from projects/<p>/exports/<mode>/<name>.stl."""
        return {n: solid(os.path.join(proj, 'exports', mode, n + '.stl')) for n in parts}

    def check_fresh(self, proj, scad, part, mode='default', mode_var='variant', defs=(), tol=0.5):
        """Re-render `part` from `scad` and fail if exports/<mode>/<part>.stl is stale. Returns SCAD stderr log (for parse_kv)."""
        exp_path = os.path.join(proj, 'exports', mode, part + '.stl')
        out = os.path.join(self.tmpdir, '_fresh_%s.stl' % part)
        dlist = ['render_part="%s"' % part] + ([f'{mode_var}="{mode}"'] if mode_var else []) + list(defs)
        log = render(scad, out, *dlist)
        dv = abs(solid(out).volume() - solid(exp_path).volume())
        if dv > tol:
            raise RuntimeError('exports/%s/%s.stl is stale vs %s (vol diff %.2f mm3): run build stage' % (mode, part, os.path.basename(scad), dv))
        return log

    def check_clear(self, a, b, name, touch=None, control=False):
        t = self.touch if touch is None else touch
        v = overlap(a, b)
        return self.report(v < t, name, 'overlap %.3f mm3 (limit < %.2f)' % (v, t), control=control)

    def check_overlap(self, a, b, name, min_vol=None, control=True):
        """Positive control (or interference requirement): passes when overlap(a, b) > min_vol."""
        mv = self.touch if min_vol is None else min_vol
        v = overlap(a, b)
        return self.report(v > mv, name, 'overlap %.3f mm3 (want > %.2f)' % (v, mv), control=control)

    def check_press_fit(self, with_ribs, body_only, mate, name, lo=0.1, hi=25.0, touch=None):
        """Press-fit twin check (Dec 21/22): ribs-on must overlap in [lo, hi] mm3 AND body-only must clear (< touch)."""
        t = self.touch if touch is None else touch
        v = overlap(with_ribs, mate)
        v0 = overlap(body_only, mate)
        return self.report(lo <= v <= hi and v0 < t, name + ' _PRESS',
                           '%.2f mm3 with ribs (want %.1f..%.1f), %.3f mm3 body only' % (v, lo, hi, v0))

    def check_sweep(self, steps, moving_fn, obstacles, name, touch=None):
        """Sweep `moving_fn(s)` across `steps` against one or more obstacles; pass if max overlap < touch."""
        t = self.touch if touch is None else touch
        obs = obstacles if isinstance(obstacles, (list, tuple)) else [obstacles]
        worst, at = 0.0, None
        for s in steps:
            m = moving_fn(s)
            for o in obs:
                v = overlap(m, o)
                if v > worst:
                    worst, at = v, s
        where = '' if at is None else ' (worst at %s)' % (at,)
        return self.report(worst < t, name, 'max overlap %.3f mm3 over %d steps%s' % (worst, len(steps), where))

    def check_all_pairs(self, named_solids, name='all pairs', allowed=(), touch=None):
        """Check EVERY unordered pair of named solids not listed in `allowed` (Dec 22: everything vs everything)."""
        t = self.touch if touch is None else touch
        allow = {frozenset(p) for p in allowed}
        names = list(named_solids.keys())
        hits = []
        n_checked = 0
        for i in range(len(names)):
            for j in range(i + 1, len(names)):
                a, b = names[i], names[j]
                if frozenset((a, b)) in allow:
                    continue
                n_checked += 1
                v = overlap(named_solids[a], named_solids[b])
                if v >= t:
                    hits.append('%s x %s (%.2f mm3)' % (a, b, v))
        detail = '%d pairs clear (< %.2f mm3)' % (n_checked, t) if not hits else 'unexpected overlaps: ' + ', '.join(hits)
        return self.report(not hits, name, detail)

    def check_drive(self, driver, socket_fn, name, max_play_deg=10.0, bite_deg=15.0, min_bite=1.5, step_deg=0.5, touch=None):
        """Check a rotational drive (Dec 26): play angle before contact <= max_play_deg AND overlap at bite_deg >= min_bite."""
        t = self.touch if touch is None else touch
        play = None
        g = 0.0
        limit = max(35.0, bite_deg)
        while g <= limit + 1e-9:
            if overlap(driver, socket_fn(g)) > t:
                play = g
                break
            g += step_deg
        bite = overlap(driver, socket_fn(bite_deg))
        ok = (play is not None) and (play <= max_play_deg) and (bite >= min_bite)
        pstr = 'none (<= %.0f deg)' % limit if play is None else '%.1f deg' % play
        return self.report(ok, name, 'play %s (limit <= %.1f), bite at %.0f deg = %.2f mm3 (want >= %.1f)'
                           % (pstr, max_play_deg, bite_deg, bite, min_bite))

    def check_contacts(self, body, obstacles, name='contacts after release', allowed=(), touch=None):
        """List every obstacle touching `body` (Dec 26: catch unexpected braking/rubbing surfaces after release)."""
        t = self.touch if touch is None else touch
        allow = set(allowed)
        touches = []
        for oname, osolid in obstacles.items():
            v = overlap(body, osolid)
            if v >= t and oname not in allow:
                touches.append('%s (%.2f mm3)' % (oname, v))
        detail = 'none of %d obstacles touch' % len(obstacles) if not touches else 'touching: ' + ', '.join(touches)
        return self.report(not touches, name, detail)

    def finish(self, label, require_controls=True, exit_on_done=True):
        """Print summary, enforce that at least one positive control ran, clean up temp dir, and optionally sys.exit."""
        if require_controls and self.checks > 0 and self.controls == 0:
            self.bad += 1
            print('FAIL %s: 0 positive controls ran (every gate needs a positive control that fails, LEARNED.md)' % label)
        self.cleanup()
        status = 'all passed (%d checks, %d controls)' % (self.checks, self.controls) if not self.bad else '%d FAILED' % self.bad
        print('%s: %s' % (label, status))
        rc = 1 if self.bad else 0
        if exit_on_done:
            sys.exit(rc)
        return rc
