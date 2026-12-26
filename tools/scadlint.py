#!/usr/bin/env python3
"""Lint a project's design file against its build.conf and the AGENTS.md conventions, before the slow build.

usage: scadlint.py projects/<name>
ERRORS (exit 1):
  * a PARTS name with no `render_part == "<name>"` branch; no "assembly" branch;
  * MODE_VAR not a top-level variable; a MODES value never mentioned in the .scad (when > 1 mode);
  * an absolute path in include/use/import; an include/use target that does not exist;
  * SUPPORT_EXCEPTIONS naming an unknown mode/part;
  * LIP_EXCEPTIONS with bad format (want `mode/part@z reason`), unknown mode/part, bad z, or missing reason;
  * BIG_PARTS_OK naming an unknown part or missing a reason;
  * AUTOPACK referencing an undefined @GROUP (`<GROUP>_ITEMS` missing in build.conf).
WARNINGS:
  * no assert() or no echo() (AGENTS.md rule 3); no PRINTER in build.conf;
  * PACKAGES or AUTOPACK naming a part not in PARTS (and not an existing STL in exports/);
  * spec.md still containing the unfilled PROMPT_TEXT template placeholder.
"""
import sys, os, re, subprocess


def conf(path, names):
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; shift; for n in "$@"; do printf "%s\\x1f" "${!n:-}"; done', '_', path] + names,
                         capture_output=True, text=True).stdout.split('\x1f')
    return dict(zip(names, out))


def conf_env(path):
    """Read all *_ITEMS and EXTRA_* variables defined in build.conf."""
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; compgen -v | grep -E "(_ITEMS|^EXTRA_)$" | while read -r v; do printf "%s\\x1e%s\\x1f" "$v" "${!v}"; done', '_', path],
                         capture_output=True, text=True).stdout
    env = {}
    for rec in out.split('\x1f'):
        if '\x1e' in rec:
            k, v = rec.split('\x1e', 1)
            env[k] = v
    return env


def _valid_z(zstr):
    for tok in zstr.split(','):
        if not tok:
            return False
        if not re.fullmatch(r'\d+(?:\.\d+)?(?:-\d+(?:\.\d+)?)?', tok):
            return False
    return True


def main():
    proj = os.path.abspath(sys.argv[1]); err = []; warn = []
    bconf = os.path.join(proj, 'build.conf')
    c = conf(bconf, ['SCAD', 'MODE_VAR', 'MODES', 'PARTS', 'SUPPORT_EXCEPTIONS', 'LIP_EXCEPTIONS',
                     'BIG_PARTS_OK', 'PACKAGES', 'AUTOPACK', 'PRINTER'])
    scad = os.path.join(proj, c['SCAD'])
    if not os.path.isfile(scad):
        sys.exit('scadlint: missing %s' % scad)
    src = open(scad).read()
    code = re.sub(r'//[^\n]*', '', re.sub(r'/\*.*?\*/', '', src, flags=re.S))
    parts = c['PARTS'].split()
    part_set = set(parts)
    modes = c['MODES'].split()
    mode_set = set(modes)

    branches = set(re.findall(r'render_part\s*==\s*"([^"]+)"', code))
    for p in parts:
        if p not in branches:
            err.append('PARTS has "%s" but the .scad has no render_part == "%s" branch' % (p, p))
    if 'assembly' not in branches:
        err.append('no render_part == "assembly" branch (AGENTS.md rule 2)')
    if c['MODE_VAR'] and not re.search(r'^\s*%s\s*=' % re.escape(c['MODE_VAR']), code, re.M):
        err.append('MODE_VAR=%s is not a top-level variable of the .scad' % c['MODE_VAR'])
    if len(modes) > 1:
        for m in modes:
            if '"%s"' % m not in code:
                err.append('mode "%s" (build.conf MODES) never appears in the .scad' % m)
    for kind, path in re.findall(r'\b(include|use|import)\s*[<(]\s*"?([^>")]+)', code):
        if path.startswith('/') or re.match(r'^[A-Za-z]:[\\/]', path) or path.startswith('~'):
            err.append('absolute path in %s: %s (use a path relative to the .scad)' % (kind, path))
        elif kind != 'import' and not os.path.exists(os.path.join(os.path.dirname(scad), path)):
            err.append('%s <%s> not found next to the .scad' % (kind, path))
    for ex in c['SUPPORT_EXCEPTIONS'].split():
        m, _, p = ex.partition('/')
        if m not in mode_set or p not in part_set:
            err.append('SUPPORT_EXCEPTIONS entry %s is not a mode/part of this project' % ex)

    # LIP_EXCEPTIONS: one per line, `mode/part@z reason` (mode may be *, z may be z0-z1)
    for ln in c['LIP_EXCEPTIONS'].splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#'):
            continue
        toks = ln.split(None, 1)
        key = toks[0]
        reason = toks[1].strip() if len(toks) > 1 else ''
        if '@' not in key or '/' not in key.split('@', 1)[0]:
            err.append('LIP_EXCEPTIONS entry %r malformed (want mode/part@z reason)' % ln)
            continue
        kp, kz = key.split('@', 1)
        m, p = kp.split('/', 1)
        if m != '*' and m not in mode_set:
            err.append('LIP_EXCEPTIONS entry %r names unknown mode %r' % (key, m))
        if p not in part_set:
            err.append('LIP_EXCEPTIONS entry %r names unknown part %r' % (key, p))
        if not _valid_z(kz):
            err.append('LIP_EXCEPTIONS entry %r has invalid z range %r' % (key, kz))
        if not reason:
            err.append('LIP_EXCEPTIONS entry %r has no reason' % key)

    # BIG_PARTS_OK: "name reason; name reason"
    for entry in c['BIG_PARTS_OK'].split(';'):
        entry = entry.strip()
        if not entry:
            continue
        toks = entry.split(None, 1)
        if toks[0] not in part_set:
            err.append('BIG_PARTS_OK names unknown part %r' % toks[0])
        if len(toks) < 2 or not toks[1].strip():
            err.append('BIG_PARTS_OK entry %r has no reason (AGENTS.md rule 9)' % toks[0])

    # PACKAGES & AUTOPACK part references (catch typos before build/package)
    def has_exported(p):
        return any(os.path.exists(os.path.join(proj, 'exports', m, p + '.stl')) for m in modes)

    for pk in c['PACKAGES'].split():
        if '=' not in pk:
            continue
        name, rhs = pk.split('=', 1)
        for p in rhs.split(','):
            p = p.strip()
            if p and p not in part_set and not has_exported(p):
                warn.append('PACKAGES %s references "%s" which is not in PARTS (and no exports/*/%s.stl)' % (name, p, p))

    env = conf_env(bconf)
    for ln in c['AUTOPACK'].splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#') or '|' not in ln:
            continue
        fields = ln.split('|')
        if len(fields) < 5:
            err.append('AUTOPACK line %r needs 5 |-separated fields (name|margin|gap|step|items)' % ln)
            continue
        pname, items = fields[0].strip(), fields[4]
        tokens = []
        for tok in items.split():
            if tok == '>>' or tok.startswith('--') or tok.startswith('rot='):
                continue
            elif tok == '@EXTRA':
                for m in modes:
                    tokens.extend(env.get('EXTRA_' + m, '').split())
            elif tok.startswith('@'):
                gv = tok[1:] + '_ITEMS'
                if gv not in env:
                    err.append('AUTOPACK %s references %s but %s is not defined in build.conf' % (pname, tok, gv))
                else:
                    tokens.extend(env[gv].split())
            else:
                tokens.append(tok)
        for tok in tokens:
            if tok == '>>' or tok.startswith('--') or tok.startswith('rot='):
                continue
            base = tok.split(':', 1)[0]
            if base and base not in part_set and not has_exported(base):
                warn.append('AUTOPACK %s references "%s" which is not in PARTS' % (pname, base))

    spec = os.path.join(proj, 'spec.md')
    if os.path.isfile(spec) and 'PROMPT_TEXT' in open(spec).read():
        warn.append('spec.md still contains template placeholder PROMPT_TEXT')
    if 'assert(' not in code.replace(' ', ''):
        warn.append('no assert(): put every hard requirement in an assert (AGENTS.md rule 3)')
    if 'echo(' not in code.replace(' ', ''):
        warn.append('no echo(): echo a summary of the key derived numbers (AGENTS.md rule 3)')
    if not c['PRINTER']:
        warn.append('no PRINTER in build.conf: bed/height checks fall back to BED/MAX_Z set by hand')
    for w in warn:
        print('scadlint: warning: ' + w)
    for e in err:
        print('scadlint: ERROR: ' + e)
    print('scadlint: %s: %d parts, %d modes, %s' % (os.path.relpath(scad), len(parts), len(modes),
                                                   'ok' if not err else '%d errors' % len(err)))
    sys.exit(1 if err else 0)


if __name__ == '__main__':
    main()
