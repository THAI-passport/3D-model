#!/usr/bin/env python3
"""Lint a project's design file against its build.conf and the AGENTS.md conventions, before the slow build.

usage: scadlint.py projects/<name>
ERRORS (exit 1): a PARTS name with no `render_part == "<name>"` branch; no "assembly" branch; MODE_VAR not a top-level variable;
                 a MODES value never mentioned in the .scad (when there is more than one mode); an absolute path in include/use/import;
                 an include/use target that does not exist; SUPPORT_EXCEPTIONS naming an unknown mode/part.
WARNINGS:        no assert() (hard requirements), no echo() (summary of derived numbers), a PARTS name that is not a printable part
                 according to the spec (not checked), numbers with units-free comments are not checked either.
"""
import sys, os, re, subprocess

def conf(path, names):
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; shift; for n in "$@"; do printf "%s\\x1f" "${!n:-}"; done', '_', path] + names,
                         capture_output=True, text=True).stdout.split('\x1f')
    return dict(zip(names, out))

def main():
    proj = os.path.abspath(sys.argv[1]); err = []; warn = []
    c = conf(os.path.join(proj, 'build.conf'), ['SCAD', 'MODE_VAR', 'MODES', 'PARTS', 'SUPPORT_EXCEPTIONS', 'PRINTER'])
    scad = os.path.join(proj, c['SCAD'])
    if not os.path.isfile(scad): sys.exit('scadlint: missing %s' % scad)
    src = open(scad).read()
    code = re.sub(r'//[^\n]*', '', re.sub(r'/\*.*?\*/', '', src, flags=re.S))
    branches = set(re.findall(r'render_part\s*==\s*"([^"]+)"', code))
    for p in c['PARTS'].split():
        if p not in branches: err.append('PARTS has "%s" but the .scad has no render_part == "%s" branch' % (p, p))
    if 'assembly' not in branches: err.append('no render_part == "assembly" branch (AGENTS.md rule 2)')
    if c['MODE_VAR'] and not re.search(r'^\s*%s\s*=' % re.escape(c['MODE_VAR']), code, re.M):
        err.append('MODE_VAR=%s is not a top-level variable of the .scad' % c['MODE_VAR'])
    modes = c['MODES'].split()
    if len(modes) > 1:
        for m in modes:
            if '"%s"' % m not in code: err.append('mode "%s" (build.conf MODES) never appears in the .scad' % m)
    for kind, path in re.findall(r'\b(include|use|import)\s*[<(]\s*"?([^>")]+)', code):
        if path.startswith('/') or re.match(r'^[A-Za-z]:[\\/]', path) or path.startswith('~'):
            err.append('absolute path in %s: %s (use a path relative to the .scad)' % (kind, path))
        elif kind != 'import' and not os.path.exists(os.path.join(os.path.dirname(scad), path)):
            err.append('%s <%s> not found next to the .scad' % (kind, path))
    for ex in c['SUPPORT_EXCEPTIONS'].split():
        m, _, p = ex.partition('/')
        if m not in modes or p not in c['PARTS'].split(): err.append('SUPPORT_EXCEPTIONS entry %s is not a mode/part of this project' % ex)
    if 'assert(' not in code.replace(' ', ''): warn.append('no assert(): put every hard requirement in an assert (AGENTS.md rule 3)')
    if 'echo(' not in code.replace(' ', ''): warn.append('no echo(): echo a summary of the key derived numbers (AGENTS.md rule 3)')
    if not c['PRINTER']: warn.append('no PRINTER in build.conf: bed/height checks fall back to BED/MAX_Z set by hand')
    for w in warn: print('scadlint: warning: ' + w)
    for e in err: print('scadlint: ERROR: ' + e)
    print('scadlint: %s: %d parts, %d modes, %s' % (os.path.relpath(scad), len(c['PARTS'].split()), len(modes),
                                                   'ok' if not err else '%d errors' % len(err)))
    sys.exit(1 if err else 0)

if __name__ == '__main__':
    main()
