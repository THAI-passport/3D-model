#!/usr/bin/env python3
"""Parallel Bambu Studio CLI what-if slicer with real owner settings injection.

Realizes two Dec 22 / Dec 26 lessons from LEARNED.md:
  * Slicing a 3MF with the owner's saved Metadata/project_settings.config injected matches the Studio GUI time
    to the minute (8:58:43 vs 8:59); our short template settings run ~1.9x slow in CLI -> never quote hours from those.
  * For fast prints, measure geometry and process variants in parallel through the CLI instead of guessing
    (6 variants in ~43 s).

usage:
  studio_time.py file.3mf [file2.3mf ...] [--ref owner_saved.3mf | --settings cfg.json]
                 [--try "label:key=val,key2=val2" ...] [--jobs 4] [--slices] [--require]

Examples:
  # Accurate Studio time for a generated 3MF using an owner-saved project's settings:
  tools/studio_time.py projects/spin-battle/exports/default/spin_battle.3mf --ref path/to/owner_saved.3mf

  # Compare process tweaks in parallel (base + variants):
  tools/studio_time.py plate.3mf --ref owner.3mf --try "0.28mm:layer_height=0.28" --try "3_bot:bottom_shell_layers=3" --try "no_brim:brim_type=no_brim"

  # Compare several 3MF geometry revisions side by side:
  tools/studio_time.py v1.3mf v2.3mf v3.3mf --ref owner.3mf

Inputs are NEVER modified; every slice runs in a temporary copy.
Exit 0 = ok (or SKIP if Bambu Studio absent unless --require), 1 = slice failure, 2 = usage / missing Studio.
"""
import json, os, re, shutil, subprocess, sys, tempfile, zipfile
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import studio_slice


def load_settings(ref_3mf=None, settings_json=None):
    if ref_3mf:
        with zipfile.ZipFile(ref_3mf) as zf:
            if 'Metadata/project_settings.config' not in zf.namelist():
                raise ValueError('%s has no Metadata/project_settings.config' % ref_3mf)
            return json.loads(zf.read('Metadata/project_settings.config').decode('utf-8'))
    if settings_json:
        return json.load(open(settings_json, encoding='utf-8'))
    return None


def apply_overrides(cfg, overrides):
    """Apply key=val strings into a Bambu Studio project_settings.config dict, preserving list-of-str conventions."""
    out = dict(cfg)
    for k, v in overrides.items():
        if k in out and isinstance(out[k], list):
            out[k] = [str(v)] * max(1, len(out[k]))
        else:
            out[k] = str(v)
    return out


def rewrite_3mf(src, dst, base_cfg, overrides):
    with zipfile.ZipFile(src, 'r') as zi:
        cfg = dict(base_cfg) if base_cfg is not None else json.loads(zi.read('Metadata/project_settings.config').decode('utf-8'))
        if overrides:
            cfg = apply_overrides(cfg, overrides)
        cfg_bytes = json.dumps(cfg, indent=4).encode('utf-8')
        with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zo:
            wrote_cfg = False
            for info in zi.infolist():
                if info.filename == 'Metadata/project_settings.config':
                    zo.writestr(info.filename, cfg_bytes)
                    wrote_cfg = True
                else:
                    zo.writestr(info, zi.read(info.filename))
            if not wrote_cfg:
                zo.writestr('Metadata/project_settings.config', cfg_bytes)


def fmt_hm(sec):
    m = int(round(sec / 60.0))
    return '%d:%02d' % (m // 60, m % 60)


def fmt_delta(dsec):
    if abs(dsec) < 30:
        return '   0m'
    sign = '+' if dsec > 0 else '-'
    m = int(round(abs(dsec) / 60.0))
    return '%s%dh%02dm' % (sign, m // 60, m % 60) if m >= 60 else '%s%dm' % (sign, m)


def parse_try(spec):
    if ':' in spec:
        label, rest = spec.split(':', 1)
    else:
        label, rest = spec, spec
    ov = {}
    for kv in rest.split(','):
        kv = kv.strip()
        if not kv:
            continue
        if '=' not in kv:
            raise ValueError('bad --try item %r (want key=val)' % kv)
        k, v = kv.split('=', 1)
        ov[k.strip()] = v.strip()
    return label.strip(), ov


def plate_parts(path):
    """Read per-plate part counts from Metadata/model_settings.config for --slices output."""
    with zipfile.ZipFile(path) as zf:
        if 'Metadata/model_settings.config' not in zf.namelist():
            return []
        cfg = zf.read('Metadata/model_settings.config').decode('utf-8', errors='replace')
    obj_names = {m.group(1): m.group(2) for m in re.finditer(
        r'<object\s+id="(\d+)"[^>]*>.*?<metadata\s+key="name"\s+value="([^"]*)"', cfg, re.S)}
    out = []
    for pm in re.finditer(r'<plate>(.*?)</plate>', cfg, re.S):
        counts = {}
        for oid in re.findall(r'<metadata\s+key="object_id"\s+value="(\d+)"', pm.group(1)):
            base = re.sub(r'[\s_]+\d+$', '', obj_names.get(oid, 'obj_' + oid).strip())
            counts[base] = counts.get(base, 0) + 1
        out.append(' '.join('%s:%d' % (k, v) if v > 1 else k for k, v in sorted(counts.items())))
    return out


def slice_one(exe, job):
    idx, label, src, base_cfg, ov, tmp = job
    dst = os.path.join(tmp, 'job_%02d.3mf' % idx)
    rewrite_3mf(src, dst, base_cfg, ov)
    out_dir = os.path.join(tmp, 'out_%02d' % idx)
    os.makedirs(out_dir, exist_ok=True)
    p = subprocess.run([exe, '--slice', '0', '--outputdir', out_dir, dst],
                       stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=900)
    rj = os.path.join(out_dir, 'result.json')
    if not os.path.exists(rj):
        return dict(label=label, src=src, ok=False, err='no result.json (exit %d)' % p.returncode)
    r = json.load(open(rj))
    if r.get('return_code') != 0:
        return dict(label=label, src=src, ok=False, err=r.get('error_string', 'slice failed'))
    plates = r.get('sliced_plates', [])
    p_sec = [float(pl.get('total_predication') or pl.get('main_predication') or 0.0) for pl in plates]
    p_g = [sum(float(f.get('total_used_g', 0.0)) for f in pl.get('filaments', [])) for pl in plates]
    warns = [pl.get('warning_message', '').strip() for pl in plates if (pl.get('warning_message') or '').strip()]
    return dict(label=label, src=src, ok=True, plates=len(plates), sec=sum(p_sec), p_sec=p_sec,
                grams=sum(p_g), p_g=p_g, warns=warns)


def main():
    a = sys.argv[1:]
    ref = None; settings = None; tries = []; jobs_n = min(4, os.cpu_count() or 2)
    slices_fmt = False; require = False; files = []
    while a:
        t = a.pop(0)
        if t == '--ref': ref = a.pop(0)
        elif t == '--settings': settings = a.pop(0)
        elif t == '--try': tries.append(parse_try(a.pop(0)))
        elif t == '--jobs': jobs_n = max(1, int(a.pop(0)))
        elif t == '--slices': slices_fmt = True
        elif t == '--require': require = True
        elif t.startswith('-'): print(__doc__.strip()); return 2
        else: files.append(t)
    if not files:
        print(__doc__.strip()); return 2
    exe = studio_slice.find_studio()
    if not exe:
        print('SKIP studio_time: Bambu Studio not found (set BAMBU_STUDIO)')
        return 2 if require else 0
    base_cfg = load_settings(ref, settings)
    if base_cfg is None:
        print('note: no --ref owner_saved.3mf given; using each 3MF\'s own settings (repo templates run ~1.9x slow in CLI, LEARNED.md)')
    work = []
    tmp = tempfile.mkdtemp(prefix='studio_time_')
    try:
        idx = 0
        for f in files:
            bn = os.path.basename(f)
            work.append((idx, bn if not tries else bn + ' (base)', f, base_cfg, {}, tmp)); idx += 1
            for lbl, ov in tries:
                tag = lbl if len(files) == 1 else '%s [%s]' % (bn, lbl)
                work.append((idx, tag, f, base_cfg, ov, tmp)); idx += 1
        with ThreadPoolExecutor(max_workers=min(jobs_n, len(work))) as ex:
            results = list(ex.map(lambda j: slice_one(exe, j), work))
        base_sec = results[0]['sec'] if results and results[0]['ok'] else None
        bad = 0
        print('%-34s %6s %8s %8s %7s  %s' % ('scenario', 'plates', 'time', 'delta', 'grams', 'warnings'))
        for r in results:
            if not r['ok']:
                bad += 1
                print('%-34s FAIL: %s' % (r['label'], r['err']))
                continue
            delta = '    base' if base_sec is None or r is results[0] else '%8s' % fmt_delta(r['sec'] - base_sec)
            wstr = '; '.join(r['warns']) if r['warns'] else 'none'
            print('%-34s %6d %8s %8s %6.1fg  %s' % (r['label'], r['plates'], fmt_hm(r['sec']), delta, r['grams'], wstr))
            if slices_fmt:
                pp = plate_parts(r['src'])
                for ps, pts in zip(r['p_sec'], pp or [''] * len(r['p_sec'])):
                    print('  %s  %s' % (fmt_hm(ps), pts))
        return 1 if bad else 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == '__main__':
    sys.exit(main())
