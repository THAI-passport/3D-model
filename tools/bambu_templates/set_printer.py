#!/usr/bin/env python3
"""Make a Bambu Studio project-settings template for another printer from Studio's own system profiles.

usage: set_printer.py "Bambu Lab P2S 0.4 nozzle" "0.20mm Standard @BBL P2S" "Generic PETG @BBL P2S" --template project_settings_a2l.json --out project_settings_p2s.json [--flow 12]
Resolves the machine, process and filament presets through their `inherits` chains in Studio's bundled profiles and overwrites every key the
template already has (same rule as set_filament.py: list lengths stay those of the template's one-extruder file). Machine-only keys such as
printable_area, bed_exclude_area, printable_height, printer_model and the g-code blocks therefore follow the new printer. Supports stay off.
NOT the same as a file Studio saved itself: open the result in Studio and check the printer name, the bed outline and the plate list.
"""
import sys, os, json
BASE = '/Applications/BambuStudio.app/Contents/Resources/profiles/BBL'
SKIP = ('name', 'inherits', 'from', 'type', 'instantiation', 'compatible_printers', 'compatible_printers_condition', 'setting_id', 'version', 'filament_id', 'filament_vendor')

def resolve(folder, name):
    idx = {}
    for f in os.listdir(folder):
        if f.endswith('.json'):
            try: d = json.load(open(os.path.join(folder, f))); idx[d.get('name')] = d
            except Exception: pass
    out, n = {}, name
    while n:
        if n not in idx: sys.exit('set_printer: no preset %r in %s' % (n, folder))
        d = idx[n]; out = {**d, **out}; n = d.get('inherits')
    return out

def main():
    a = sys.argv[1:]; names = []; tpl = None; out = None; flow = None
    while a:
        t = a.pop(0)
        if t == '--template': tpl = a.pop(0)
        elif t == '--out': out = a.pop(0)
        elif t == '--flow': flow = a.pop(0)
        else: names.append(t)
    if len(names) != 3 or not tpl or not out: sys.exit(__doc__)
    t = json.load(open(tpl)); report = {}
    for kind, nm in zip(('machine', 'process', 'filament'), names):
        p = resolve(os.path.join(BASE, kind), nm); n = 0
        for k, v in p.items():
            if k in t and k not in SKIP:
                if isinstance(v, list) and isinstance(t[k], list) and len(v) != len(t[k]): v = v[:len(t[k])]
                if t[k] != v: n += 1
                t[k] = v
        report[kind] = n
    t['printer_settings_id'], t['print_settings_id'], t['filament_settings_id'] = names[0], names[1], [names[2]]
    if flow: t['filament_max_volumetric_speed'] = ['%g' % float(flow)] * len(t.get('filament_max_volumetric_speed', [0]))
    t['enable_support'] = '0'
    json.dump(t, open(out, 'w'), indent=1)
    print('%s: %s | %s | %s; keys changed %s; bed %s, exclude %s, height %s, model %s' % (os.path.basename(out), *names, report,
          t.get('printable_area'), t.get('bed_exclude_area'), t.get('printable_height'), t.get('printer_model')))
main()
