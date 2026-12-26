#!/usr/bin/env python3
"""Inspect or diff Bambu Studio 3MF print files before committing regenerated exports.

Realizes two Dec 21-22 lessons from LEARNED.md:
  1) Before committing regenerated exports, diff part counts and placements against HEAD.
  2) Before committing a rebuilt 3MF, check its plate names and look for Metadata/plate_1.png
     (Bambu Studio's save mark — catches when Studio was still open and overwrote the file).

usage:
  diff3mf.py file.3mf                    # compare working copy against git HEAD
  diff3mf.py old.3mf new.3mf             # compare two 3MF files directly
  diff3mf.py --git [--fail-saved]        # inspect every modified/staged .3mf in git status
Exit 0 normally, 1 on --fail-saved when a generated file carries Studio's save mark, 2 on usage error.
"""
import io, os, re, subprocess, sys, zipfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check3mf import read_3mf, mesh_checks, item_volume


def summarize_bytes(data, label):
    """Return structured summary dict for a 3MF byte blob."""
    zf = zipfile.ZipFile(io.BytesIO(data))
    names = set(zf.namelist())
    saved = 'Metadata/plate_1.png' in names
    plates = []
    obj_names = {}
    if 'Metadata/model_settings.config' in names:
        cfg = zf.read('Metadata/model_settings.config').decode('utf-8', errors='replace')
        for m in re.finditer(r'<object\s+id="(\d+)"[^>]*>.*?<metadata\s+key="name"\s+value="([^"]*)"', cfg, re.S):
            obj_names[m.group(1)] = m.group(2)
        for pm in re.finditer(r'<plate>(.*?)</plate>', cfg, re.S):
            pb = pm.group(1)
            nm = re.search(r'<metadata\s+key="plater_name"\s+value="([^"]*)"', pb)
            oids = re.findall(r'<metadata\s+key="object_id"\s+value="(\d+)"', pb)
            bases = {}
            for oid in oids:
                raw = obj_names.get(oid, 'obj_' + oid)
                base = re.sub(r'[\s_]+\d+$', '', raw.strip())
                bases[base] = bases.get(base, 0) + 1
            plates.append(dict(name=nm.group(1) if nm else '(unnamed)', count=len(oids), parts=bases))
    # Write to temp path only if needed? No — read_3mf takes a path, so parse via tempfile only if from bytes,
    # OR inspect volume directly cleanly:
    import tempfile
    with tempfile.NamedTemporaryFile(suffix='.3mf', delete=False) as tf:
        tf.write(data)
        tp = tf.name
    try:
        objs, items = read_3mf(tp)
        for o in objs.values():
            if o['mesh'] is not None:
                o['vol'] = mesh_checks(*o['mesh'])[2]
        vol = sum(item_volume(objs, (f, i), m) for f, i, m in items)
        pos = sorted((round(float(m[0, 3]), 1), round(float(m[1, 3]), 1), round(float(m[2, 3]), 1)) for _, _, m in items)
    finally:
        os.unlink(tp)
    return dict(label=label, size=len(data), saved=saved, n_items=len(items), volume=vol, plates=plates, positions=pos)


def summarize_file(path):
    return summarize_bytes(open(path, 'rb').read(), path)


def git_head_bytes(path):
    rel = os.path.relpath(os.path.abspath(path), subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip())
    p = subprocess.run(['git', 'show', 'HEAD:' + rel], capture_output=True)
    return p.stdout if p.returncode == 0 else None


def fmt_parts(d):
    return ', '.join('%s:%d' % (k, v) if v > 1 else k for k, v in sorted(d.items()))


def print_summary(s, indent='  '):
    tag = 'OWNER-SAVED (Metadata/plate_1.png)' if s['saved'] else 'generated'
    print('%s%s [%s]: %d plate(s), %d object(s), %.0f mm3 (%d KB)' % (
        indent, s['label'], tag, len(s['plates']) or 1, s['n_items'], s['volume'], round(s['size'] / 1024)))
    for i, p in enumerate(s['plates'], 1):
        print('%s  plate %d "%s" (%d): %s' % (indent, i, p['name'], p['count'], fmt_parts(p['parts'])))


def compare(old_s, new_s):
    """Print human-readable diff between old and new summaries; return list of notable warning strings."""
    warns = []
    if old_s is None:
        print('NEW %s' % new_s['label'])
        print_summary(new_s)
        return warns
    print('DIFF %s' % new_s['label'])
    print_summary(old_s, '  HEAD: ')
    print_summary(new_s, '  WORK: ')
    if not old_s['saved'] and new_s['saved']:
        warns.append('Studio save mark (Metadata/plate_1.png) APPEARED: Bambu Studio saved over a generated 3MF!')
    elif old_s['saved'] and not new_s['saved']:
        warns.append('Studio save mark (Metadata/plate_1.png) REMOVED: an owner-saved 3MF was overwritten!')
    if len(old_s['plates']) != len(new_s['plates']):
        warns.append('plate count changed: %d -> %d' % (len(old_s['plates']), len(new_s['plates'])))
    if old_s['n_items'] != new_s['n_items']:
        warns.append('object count changed: %d -> %d' % (old_s['n_items'], new_s['n_items']))
    dv = new_s['volume'] - old_s['volume']
    if abs(dv) > max(1.0, 1e-3 * abs(old_s['volume'])):
        warns.append('total volume changed by %+.1f mm3 (%+.1f%%)' % (dv, 100 * dv / max(1.0, abs(old_s['volume']))))
    old_p = [p['parts'] for p in old_s['plates']]
    new_p = [p['parts'] for p in new_s['plates']]
    if old_p != new_p:
        warns.append('plate part lists differ')
    elif old_s['positions'] != new_s['positions']:
        warns.append('placements shifted (same parts, different positions)')
    for w in warns:
        print('  NOTE: ' + w)
    if not warns:
        print('  identical layout, parts, and volume')
    return warns


def main():
    a = sys.argv[1:]
    fail_saved = '--fail-saved' in a
    git_mode = '--git' in a
    a = [x for x in a if x not in ('--fail-saved', '--git')]
    rc = 0
    if git_mode:
        root = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip()
        out = subprocess.check_output(['git', 'status', '--porcelain'], text=True)
        files = []
        for ln in out.splitlines():
            p = ln[3:].strip().split(' -> ')[-1]
            if p.lower().endswith('.3mf'):
                files.append(os.path.join(root, p))
        if not files:
            print('diff3mf: no modified .3mf files in git status')
            return 0
        for f in files:
            if not os.path.exists(f):
                print('DELETED %s' % os.path.relpath(f, root))
                continue
            hb = git_head_bytes(f)
            old_s = summarize_bytes(hb, 'HEAD:' + os.path.relpath(f, root)) if hb else None
            new_s = summarize_file(f)
            new_s['label'] = os.path.relpath(f, root)
            compare(old_s, new_s)
            if fail_saved and new_s['saved'] and (old_s is None or not old_s['saved']):
                rc = 1
        return rc
    if len(a) == 1:
        hb = git_head_bytes(a[0])
        old_s = summarize_bytes(hb, 'HEAD:' + a[0]) if hb else None
        new_s = summarize_file(a[0])
        compare(old_s, new_s)
        if fail_saved and new_s['saved'] and (old_s is None or not old_s['saved']):
            rc = 1
        return rc
    if len(a) == 2:
        compare(summarize_file(a[0]), summarize_file(a[1]))
        return 0
    print(__doc__.strip())
    return 2


if __name__ == '__main__':
    sys.exit(main())
