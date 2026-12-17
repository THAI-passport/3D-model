#!/usr/bin/env python3
"""Compare the print-time model (pack_parts.estimate) with real slicer times, and derive the calibration factor.

usage: time_calib.py SLICES_FILE [--tol 0.15] [--calib X]
SLICES_FILE (one per project, e.g. projects/<p>/verify/studio_slices.txt):
    # free comment lines
    settings: layer=0.20 line=0.42 flow=8 mode=toolless_twist_lock profile=build.conf
    6:00  lens_cover stand_knob:2 focal_target_collar ...      <- slicer time (h:mm) then the parts on that plate
Parts are read from <project>/exports/<mode>/<part>.stl; profile=build.conf takes PRINT_PROFILE from the project's build.conf.
Prints model vs slicer per plate, the total ratio (use it as --calib / TIME_CALIB) and, with the factor applied, the worst
per-plate error.  Exit 1 if any plate is off by more than --tol after calibration (the model no longer tells the truth:
re-slice and update the file, or fix the model).
"""
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pack_parts as pp


def conf_var(conf, name):
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; printf %s "${!2:-}"', '_', conf, name], capture_output=True, text=True)
    return out.stdout


def main():
    a = sys.argv[1:]; tol = 0.15; calib = None; path = None
    while a:
        t = a.pop(0)
        if t == '--tol': tol = float(a.pop(0))
        elif t == '--calib': calib = float(a.pop(0))
        else: path = t
    proj = os.path.dirname(os.path.dirname(os.path.abspath(path)))
    st = {}; plates = []
    for ln in open(path):
        ln = ln.split('#')[0].strip()
        if not ln: continue
        if ln.startswith('settings:'):
            st = dict(kv.split('=', 1) for kv in ln[9:].split()); continue
        hm, *parts = ln.split(); h, m = hm.split(':'); plates.append((int(h) + int(m) / 60.0, parts))
    pp.LAYER = float(st.get('layer', pp.LAYER)); pp.FLOW = float(st.get('flow', pp.FLOW)); pp.LINE_W = float(st.get('line', pp.LINE_W))
    prof = conf_var(os.path.join(proj, 'build.conf'), 'PRINT_PROFILE') if st.get('profile') == 'build.conf' else ''
    for e in prof.split():
        nm, w_, tb_, f_ = e.split(':'); pp.PROFILE[nm] = (int(w_), int(tb_), float(f_.rstrip('%')) / 100.0)
    cache = {}
    def part_h(name):
        if name not in cache:
            cache[name] = pp.Part(os.path.join(proj, 'exports', st.get('mode', 'default'), name + '.stl'), 0).hours
        return cache[name]
    rows = []
    for real, parts in plates:
        model = pp.PLATE_SETUP_H
        for it in parts:
            n, _, c = it.partition(':'); model += part_h(n) * int(c or 1)
        rows.append((real, model, parts))
    R = sum(r for r, _, _ in rows); M = sum(m for _, m, _ in rows)
    k = calib if calib is not None else R / M
    print('time model vs slicer  (layer %g, line %g, flow %g mm3/s; %s)' % (pp.LAYER, pp.LINE_W, pp.FLOW, os.path.relpath(path)))
    worst = 0.0
    for i, (r, m, parts) in enumerate(rows, 1):
        e = (m * k - r) / r; worst = max(worst, abs(e))
        print('  plate %d  slicer %5.2f h  model %5.2f h  x%.3f = %5.2f h  (%+5.1f %%)' % (i, r, m, k, m * k, 100 * e))
    print('  total   slicer %5.2f h  model %5.2f h  ratio %.3f  -> calib %.3f; worst plate after calib %.1f %% (tol %.0f %%)'
          % (R, M, R / M, k, 100 * worst, 100 * tol))
    sys.exit(1 if worst > tol else 0)


if __name__ == '__main__':
    main()
