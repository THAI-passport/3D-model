#!/usr/bin/env python3
"""Slice a WRITTEN 3MF with the real Bambu Studio command line and check what Studio made of it.
usage: studio_slice.py file.3mf [--warnings verify/studio_warnings.txt] [--require] [--fresh] [--quiet]

The geometric gates (stlcheck, overhang_scan, check3mf) are models of the slicer; this runs the slicer.  It checks:
  * the slice succeeds (result.json return_code 0) and every plate of the project is sliced;
  * Studio sees the same objects where this repo put them: one Studio object per build item, each matched to an item's world
    bounding box (x, y min corner, width, depth, height) within 0.1 mm, standing on the bed (z min ~ 0).  This is what proves
    the item transforms (rotation sign, plate offsets) are read the way tools/make_bambu_project.py writes them;
  * no slicer warning (result.json warning_message: "floating cantilever", "floating regions", "large overhangs" ...).  A warning
    FAILS unless --warnings names that object (the name without Studio's instance number) on a line with status "accepted".
It reports grams per plate from the slice.  The CLI's hours are NOT reported as print hours: on this machine they run about 1.9x
the owner's Studio GUI slices (docs/BAMBU_3MF.md); hours come from tools/time_calib.py.

How it is run (docs/BAMBU_3MF.md): `BambuStudio --slice 0 --outputdir <dir> file.3mf` with the project's own settings.
Do not add --load-settings (segfaults headless, Studio 2.9) or --export-3mf.  Results are cached by the file's SHA-256 and the
Studio version in ${STUDIO_SLICE_CACHE:-~/.cache/3dmodel-studio-slice} (--fresh ignores the cache).
No Studio installed: prints SKIP and exits 0 (exit 2 with --require).  $BAMBU_STUDIO overrides the binary.
Exit 0 = sliced and every check passed, 1 = a check failed, 2 = usage / no Studio with --require.
Positive control: tools/test_studio_slice.py (a part with Studio's "floating cantilever", a shifted placement).  Added Dec 21:
the headless slice was assumed broken for a week (only --load-settings is), and it names the bracket that every gate passed.
"""
import sys, os, re, json, hashlib, shutil, subprocess, tempfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check3mf import read_3mf

CANDIDATES = ['/Applications/BambuStudio.app/Contents/MacOS/BambuStudio', 'bambu-studio', 'BambuStudio']


def find_studio():
    env = os.environ.get('BAMBU_STUDIO')
    if env:
        return env if os.path.exists(env) or shutil.which(env) else None
    for c in CANDIDATES:
        if os.path.exists(c):
            return c
        w = shutil.which(c)
        if w:
            return w
    return None


def studio_version(exe):
    plist = os.path.join(os.path.dirname(os.path.dirname(exe)), 'Info.plist')
    if os.path.exists(plist):
        m = re.search(r'CFBundleShortVersionString</key>\s*<string>([^<]+)', open(plist, errors='replace').read())
        if m:
            return m.group(1)
    return 'unknown'


def local_points(objs, key, m, depth=0):
    """the item's vertices in its object's own frame (component transforms applied, the build item's not)"""
    o = objs[key]; pts = []
    if o['mesh'] is not None:
        pts.append(o['mesh'][0] @ m[:3, :3].T + m[:3, 3])
    for f, i, cm in o['comps']:
        if depth < 8:
            pts.extend(local_points(objs, (f, i), m @ cm, depth + 1))
    return pts


def item_boxes(path):
    """per build item, the box Studio reports: the object's own axis-aligned box, its 8 corners moved by the item transform,
    boxed again (a loose box for a turned part, not the tight box of its vertices; checked against Studio by the self-test)"""
    objs, items = read_3mf(path)
    boxes = []
    for f, i, m in items:
        p = np.concatenate(local_points(objs, (f, i), np.eye(4)))
        lo, hi = p.min(0), p.max(0)
        c = np.array([[x, y, z] for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])])
        w = c @ m[:3, :3].T + m[:3, 3]
        lo, hi = w.min(0), w.max(0)
        boxes.append((lo[0], lo[1], hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2], lo[2]))
    return boxes


def count_plates(path):
    import zipfile
    z = zipfile.ZipFile(path)
    if 'Metadata/model_settings.config' in z.namelist():
        n = len(re.findall(rb'<plate>', z.read('Metadata/model_settings.config')))
        if n:
            return n
    return 1


def accepted_objects(wfile):
    acc = set()
    if wfile and os.path.exists(wfile):
        for ln in open(wfile, encoding='utf-8'):
            if ln.startswith('#') or '|' not in ln:
                continue
            f = [x.strip() for x in ln.split('|')]
            if len(f) >= 4 and f[3] == 'accepted':
                obj = f[1].split(':', 1)[-1]
                for o in obj.split(','):
                    acc.add(re.sub(r'\s+\d+$', '', o.strip()))
    return acc


def run_slice(exe, path, fresh=False):
    """-> (result dict, cached?)"""
    h = hashlib.sha256(open(path, 'rb').read()).hexdigest()
    cdir = os.path.join(os.environ.get('STUDIO_SLICE_CACHE', os.path.expanduser('~/.cache/3dmodel-studio-slice')),
                        studio_version(exe))
    cfile = os.path.join(cdir, h + '.json')
    if not fresh and os.path.exists(cfile):
        return json.load(open(cfile)), True
    tmp = tempfile.mkdtemp(prefix='studio_slice_')
    try:
        try:
            p = subprocess.run([exe, '--slice', '0', '--outputdir', tmp, os.path.abspath(path)],
                               stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=900)
            log = p.stdout.decode(errors='replace')
        except subprocess.TimeoutExpired:
            return dict(return_code=-1, error_string='Studio CLI timed out after 900 s'), False
        rj = os.path.join(tmp, 'result.json')
        if not os.path.exists(rj):
            return dict(return_code=p.returncode or -1, error_string='no result.json (exit %d): %s' % (p.returncode, log[-400:])), False
        r = json.load(open(rj))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if r.get('return_code') == 0:
        os.makedirs(cdir, exist_ok=True)
        json.dump(r, open(cfile, 'w'))
    return r, False


def check(path, wfile=None, require=False, fresh=False, quiet=False, exe=None):
    name = os.path.basename(path)
    exe = exe or find_studio()
    if not exe:
        print('SKIP %s: Bambu Studio not found (set BAMBU_STUDIO)' % name)
        return 2 if require else 0
    r, cached = run_slice(exe, path, fresh)
    if r.get('return_code') != 0:
        print('FAIL %s: Studio slice failed: %s' % (name, r.get('error_string'))); return 1
    plates = r.get('sliced_plates', [])
    bad = 0
    want = count_plates(path)
    if len(plates) != want:
        bad += 1; print('FAIL %s: Studio sliced %d plate(s), the project has %d' % (name, len(plates), want))
    sobj = [(o['name'], o['bbox']) for p in plates for o in p['objects']]
    mine = item_boxes(path)
    if len(sobj) != len(mine):
        bad += 1; print('FAIL %s: Studio sees %d objects, the 3MF has %d build items' % (name, len(sobj), len(mine)))
    used = [False] * len(mine); worst = 0.0
    for nm, b in sobj:
        sb = np.array([b['x'], b['y'], b['width'], b['depth'], b['height']])
        best, bi = None, -1
        for k, mb in enumerate(mine):
            if used[k]:
                continue
            d = float(np.abs(sb - np.array(mb[:5])).max())
            if best is None or d < best:
                best, bi = d, k
        if best is None or best > 0.1:
            bad += 1
            print('FAIL %s: Studio object "%s" at x %.2f y %.2f (%.2f x %.2f x %.2f) matches no build item%s'
                  % (name, nm, b['x'], b['y'], b['width'], b['depth'], b['height'],
                     '' if best is None else ' (nearest off by %.2f mm)' % best))
        else:
            used[bi] = True; worst = max(worst, best)
        if abs(b['z']) > 0.01:
            bad += 1; print('FAIL %s: Studio object "%s" does not sit on the bed (z min %.3f)' % (name, nm, b['z']))
    acc = accepted_objects(wfile)
    for p in plates:
        w = (p.get('warning_message') or '').strip()
        if not w:
            continue
        m = re.search(r'object (.+?) has ', w)
        base = re.sub(r'[\s_]+\d+$', '', m.group(1)) if m else ''
        if base and base in acc:
            print('WARN %s plate %d (accepted in %s): %s' % (name, p['id'], os.path.basename(wfile), w))
        else:
            bad += 1; print('FAIL %s plate %d: Studio warns: %s' % (name, p['id'], w))
    grams = [sum(f['total_used_g'] for f in p.get('filaments', [])) for p in plates]
    msg = '%s: %d plate(s), %d objects placed as written (worst %.3f mm), %s g (%s)%s' % (
        name, len(plates), len(sobj), worst, round(sum(grams)), ' + '.join('%.0f' % g for g in grams),
        ' [cached]' if cached else '')
    if bad:
        print('STUDIO SLICE FAILED ' + msg); return 1
    if not quiet:
        print('Studio slice ok ' + msg)
    return 0


if __name__ == '__main__':
    a = sys.argv[1:]
    flags = {f for f in ('--require', '--fresh', '--quiet') if f in a}
    a = [x for x in a if x not in flags]
    wfile = None
    if '--warnings' in a:
        k = a.index('--warnings'); wfile = a[k + 1]; del a[k:k + 2]
    if len(a) != 1:
        print(__doc__.split('\n')[1]); sys.exit(2)
    sys.exit(check(a[0], wfile, '--require' in flags, '--fresh' in flags, '--quiet' in flags))
