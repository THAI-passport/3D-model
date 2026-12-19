#!/usr/bin/env python3
"""Compare the print-time model (pack_parts.estimate) with real slicer times, and derive the calibration factor.

usage: time_calib.py SLICES_FILE [--tol 0.15] [--calib X] [--setup H] [--abs H]
SLICES_FILE (one per project, e.g. projects/<p>/verify/studio_slices.txt):
    # free comment lines
    settings: layer=0.20 line=0.42 flow=8 mode=toolless_twist_lock profile=build.conf
    6:00  lens_cover stand_knob:2 focal_target_collar ...      <- slicer time (h:mm) then the parts on that plate
Parts are read from <project>/exports/<mode>/<part>.stl; profile=build.conf takes PRINT_PROFILE from the project's build.conf; profile=build.conf:VAR takes VAR instead
(use it when the slice was made with another profile than the current one).
When a part changed after the slice, rebuild it as it was sliced: settings ... rebuild=stand_skid,other defines=skid_end_w=36,x=1
recompiles only the listed parts from the project's SCAD (build.conf SCAD / MODE_VAR, tools/scad.sh) with those -D values.
Several slices: start each with its own settings: line (older first).  Each block is fitted on its own as
    slicer hours = calib x model part hours + setup x plates        (least squares; 3+ plates, else setup is held at --setup)
Each block belongs to a printer: printer=<id> on its settings line (printers/<id>.conf; default bambu_a2l).  For EACH printer the
LAST of its blocks is that printer's current calibration: use its calib / setup as TIME_CALIB / PLATE_SETUP_H in printers/<id>.conf
(a P2S slice no longer overwrites the A2L calibration).  The fitted value is compared with the profile's TIME_CALIB and a gap over 0.05
is reported as STALE (exit 1): the profile and the slices disagree.
Parts: a block for another printer often packs the parts in a subfolder (exports/<mode>/p2s/); the STLs are the same, so they are
read from exports/<mode>/ as for any block.
Exit 1 if a plate of the last block is off by more than --tol after the fit (and by more than --abs hours: a 25-minute plate
may be 30 % off and not matter), i.e. the model no longer tells the truth: re-slice and update the file, or fix the model.
Older blocks are printed for the record only.
"""
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pack_parts as pp


def conf_var(conf, name):
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; printf %s "${!2:-}"', '_', conf, name], capture_output=True, text=True)
    return out.stdout


def fit(rows, setup0):
    """least squares  real = k * parts + s * 1  per plate; s >= 0; fewer than 3 plates -> s fixed"""
    import numpy as np
    R = np.array([r for r, _, _ in rows]); M = np.array([m for _, m, _ in rows])
    if len(rows) >= 3:
        (k, s), *_ = np.linalg.lstsq(np.c_[M, np.ones(len(M))], R, rcond=None)
        if s >= 0: return float(k), float(s)
    return float((R - setup0).sum() / M.sum()), setup0


def block(st, plates, proj, path, calib, setup0, tol, abs_h, gate, ret_fit=False):
    pp.PROFILE.clear()
    pp.LAYER = float(st.get('layer', 0.2)); pp.FLOW = float(st.get('flow', 8)); pp.LINE_W = float(st.get('line', 0.42)); pp.TIME_CALIB = 1.0
    pv = st.get('profile', '')        # profile=build.conf (PRINT_PROFILE) or build.conf:VAR (the profile the slice was made with)
    prof = conf_var(os.path.join(proj, 'build.conf'), pv.split(':', 1)[1] if ':' in pv else 'PRINT_PROFILE') if pv.startswith('build.conf') else ''
    for e in prof.split():
        nm, w_, tb_, f_ = e.split(':'); pp.PROFILE[nm] = (int(w_), int(tb_), float(f_.rstrip('%')) / 100.0)
    cache = {}
    rebuild = [x for x in st.get('rebuild', '').split(',') if x]
    defines = [x for x in st.get('defines', '').split(',') if x]
    tmp = None
    if rebuild:
        import tempfile
        tmp = tempfile.mkdtemp(prefix='time_calib_')
        conf = os.path.join(proj, 'build.conf'); scad = os.path.join(proj, conf_var(conf, 'SCAD')); mv = conf_var(conf, 'MODE_VAR')
        tool = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scad.sh')
        for n in rebuild:
            cmd = [tool, '-o', os.path.join(tmp, n + '.stl'), '-D', 'render_part="%s"' % n]
            if mv: cmd += ['-D', '%s="%s"' % (mv, st.get('mode', 'default'))]
            for d in defines: cmd += ['-D', d]
            cmd.append(scad)
            r = subprocess.run(cmd, capture_output=True, text=True)
            if r.returncode or not os.path.exists(os.path.join(tmp, n + '.stl')): sys.exit('time_calib: rebuilding %s failed:\n%s' % (n, r.stderr[-800:]))
        print('time_calib: rebuilt as sliced: %s with %s' % (', '.join(rebuild), ' '.join(defines) or 'no -D'))
    def part_h(name):
        if name not in cache:
            src = os.path.join(tmp, name + '.stl') if name in rebuild else os.path.join(proj, 'exports', st.get('mode', 'default'), name + '.stl')
            cache[name] = pp.Part(src, 0).hours
        return cache[name]
    rows = []
    for real, parts in plates:
        model = 0.0
        for it in parts:
            n, _, c = it.partition(':'); model += part_h(n) * int(c or 1)
        rows.append((real, model, parts))
    k, s = fit(rows, setup0) if calib is None else (calib, setup0)
    R = sum(r for r, _, _ in rows); M = sum(m for _, m, _ in rows)
    print('%s: time model vs slicer  (layer %g, line %g, flow %g mm3/s, profile %s; %s)'
          % ('CURRENT' if gate else 'record', pp.LAYER, pp.LINE_W, pp.FLOW, pv or '-', os.path.relpath(path)))
    worst = 0.0; bad = False
    for i, (r, m, parts) in enumerate(rows, 1):
        e = (m * k + s - r) / r
        if abs(e) > tol and abs(m * k + s - r) > abs_h: bad = True
        worst = max(worst, abs(e))
        print('  plate %d  slicer %5.2f h  model parts %5.2f h  x%.3f + %.2f = %5.2f h  (%+5.1f %%)' % (i, r, m, k, s, m * k + s, 100 * e))
    print('  total   slicer %5.2f h  fit %5.2f h  -> calib %.3f, setup %.2f h/plate; worst plate %.1f %% (tol %.0f %% or %.2f h)'
          % (R, k * M + s * len(rows), k, s, 100 * worst, 100 * tol, abs_h))
    return (bad, k, s) if ret_fit else bad


def profile_calib(proj, printer):
    """TIME_CALIB and PLATE_SETUP_H from printers/<printer>.conf (repo root = two levels above the project)"""
    conf = os.path.join(os.path.dirname(os.path.dirname(proj)), 'printers', printer + '.conf')
    if not os.path.exists(conf): return None, None
    k, s = conf_var(conf, 'TIME_CALIB'), conf_var(conf, 'PLATE_SETUP_H')
    return (float(k) if k else None), (float(s) if s else None)


def main():
    a = sys.argv[1:]; tol = 0.15; calib = None; path = None; setup0 = 0.25; abs_h = 0.25
    while a:
        t = a.pop(0)
        if t == '--tol': tol = float(a.pop(0))
        elif t == '--calib': calib = float(a.pop(0))
        elif t == '--setup': setup0 = float(a.pop(0))
        elif t == '--abs': abs_h = float(a.pop(0))
        else: path = t
    proj = os.path.dirname(os.path.dirname(os.path.abspath(path)))
    blocks = []
    for ln in open(path):
        ln = ln.split('#')[0].strip()
        if not ln: continue
        if ln.startswith('settings:'):
            blocks.append((dict(kv.split('=', 1) for kv in ln[9:].split()), [])); continue
        if not blocks: blocks.append(({}, []))
        hm, *parts = ln.split(); h, m = hm.split(':'); blocks[-1][1].append((int(h) + int(m) / 60.0, parts))
    bad = False
    printers = [st.get('printer', 'bambu_a2l') for st, _ in blocks]
    for i, (st, plates) in enumerate(blocks):
        pr = printers[i]
        last = i == max(j for j, q in enumerate(printers) if q == pr)       # the newest block of this printer is its current one
        print('[%s]' % pr, end=' ')
        if not last:
            block(st, plates, proj, path, None, setup0, tol, abs_h, False); continue
        pk, ps = profile_calib(proj, pr)
        b, k, s_ = block(st, plates, proj, path, calib, ps if ps is not None else setup0, tol, abs_h, True, ret_fit=True)
        bad |= b
        if pk is not None:
            stale = calib is None and abs(k - pk) > 0.05
            print('  printers/%s.conf: TIME_CALIB %.3f, fitted %.3f%s' % (pr, pk, k, '  -> STALE: update TIME_CALIB' if stale else '  ok'))
            bad |= stale
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
