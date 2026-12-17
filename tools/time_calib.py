#!/usr/bin/env python3
"""Compare the print-time model (pack_parts.estimate) with real slicer times, and derive the calibration factor.

usage: time_calib.py SLICES_FILE [--tol 0.15] [--calib X]
SLICES_FILE (one per project, e.g. projects/<p>/verify/studio_slices.txt):
    # free comment lines
    settings: layer=0.20 line=0.42 flow=8 mode=toolless_twist_lock profile=build.conf
    6:00  lens_cover stand_knob:2 focal_target_collar ...      <- slicer time (h:mm) then the parts on that plate
Parts are read from <project>/exports/<mode>/<part>.stl; profile=build.conf takes PRINT_PROFILE from the project's build.conf; profile=build.conf:VAR takes VAR instead
(use it when the slice was made with another profile than the current one).
When a part changed after the slice, rebuild it as it was sliced: settings ... rebuild=stand_skid,other defines=skid_end_w=36,x=1
recompiles only the listed parts from the project's SCAD (build.conf SCAD / MODE_VAR, tools/scad.sh) with those -D values.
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
