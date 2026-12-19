#!/usr/bin/env python3
"""Slicer-feedback log check: fail while a warning the owner reported from Bambu Studio is still open.

usage: studio_warnings.py projects/<p>/verify/studio_warnings.txt
The CLI cannot slice here, so Studio's warnings reach us only when the owner reports them. Each one gets a line, so it cannot be forgotten:
    date | 3MF: object | Studio's message | status | resolution
status: open (not dealt with yet: exit 1), fixed (the design changed; say how and where), accepted (kept on purpose; say why).
A fixed/accepted line without a resolution is an error too. Comment lines start with #.
"""
import sys

def main(path):
    bad = 0; n = 0
    for i, ln in enumerate(open(path), 1):
        ln = ln.strip()
        if not ln or ln.startswith('#'): continue
        f = [x.strip() for x in ln.split('|')]
        n += 1
        if len(f) != 5:
            print('%s:%d: need 5 fields (date | 3MF: object | message | status | resolution), got %d' % (path, i, len(f))); bad += 1; continue
        date, obj, msg, status, res = f
        if status not in ('open', 'fixed', 'accepted'):
            print('%s:%d: status must be open, fixed or accepted, not %r' % (path, i, status)); bad += 1
        elif status == 'open':
            print('OPEN  %s  %s: %s' % (date, obj, msg)); bad += 1
        elif not res:
            print('%s:%d: %s line without a resolution' % (path, i, status)); bad += 1
        else:
            print('%-8s %s  %s: %s -> %s' % (status, date, obj, msg, res))
    print('studio warnings: %d logged, %s' % (n, 'all dealt with' if not bad else '%d open or malformed' % bad))
    return 1 if bad else 0

if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
