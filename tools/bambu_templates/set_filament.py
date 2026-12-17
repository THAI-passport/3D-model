#!/usr/bin/env python3
"""Rewrite the filament part of a Bambu Studio project-settings template from Studio's own system profile.

usage: set_filament.py "Generic PETG @BBL A2L" [--template project_settings_a2l.json] [--layer 0.2] [--flow 12] [--profiles DIR]
Resolves the named filament preset through its `inherits` chain in Bambu Studio's bundled profiles
(default /Applications/BambuStudio.app/Contents/Resources/profiles/BBL/filament), then overwrites every key of the
template that the preset defines, so the 3MF opens with that filament's temperatures, flow limit, fan and retraction.
--layer sets layer_height (keep it equal to the process preset named in print_settings_id, or Studio marks it modified).
--flow overrides the preset's filament_max_volumetric_speed (mm3/s); Studio then shows the filament as modified, which is intended.
Supports stay as they are in the template (off): the owner sets them per object.
"""
import sys, os, json

def resolve(folder, name):
    idx = {}
    for f in os.listdir(folder):
        if f.endswith('.json'):
            try:
                d = json.load(open(os.path.join(folder, f))); idx[d.get('name')] = d
            except Exception:
                pass
    out, n, chain = {}, name, []
    while n:
        if n not in idx: sys.exit('set_filament: no preset %r in %s' % (n, folder))
        d = idx[n]; chain.append(n); out = {**d, **out}; n = d.get('inherits')
    return out, chain

def main():
    a = sys.argv[1:]; name = None
    here = os.path.dirname(os.path.abspath(__file__))
    tpl = os.path.join(here, 'project_settings_a2l.json'); layer = None; flow = None
    prof = '/Applications/BambuStudio.app/Contents/Resources/profiles/BBL/filament'
    while a:
        t = a.pop(0)
        if t == '--template': tpl = a.pop(0)
        elif t == '--layer': layer = a.pop(0)
        elif t == '--flow': flow = a.pop(0)
        elif t == '--profiles': prof = a.pop(0)
        else: name = t
    fil, chain = resolve(prof, name)
    t = json.load(open(tpl)); n = 0
    for k, v in fil.items():
        if k in t and k not in ('name', 'inherits', 'from', 'type', 'instantiation', 'compatible_printers', 'setting_id'):
            if isinstance(v, list) and isinstance(t[k], list) and len(v) != len(t[k]): v = v[:len(t[k])]   # keep the template's one-extruder lists
            if t[k] != v: n += 1
            t[k] = v
    t['filament_settings_id'] = [name]
    if layer: t['layer_height'] = layer
    if flow: t['filament_max_volumetric_speed'] = ['%g' % float(flow)] * len(t.get('filament_max_volumetric_speed', [0]))
    t['enable_support'] = '0'
    json.dump(t, open(tpl, "w"), indent=1)
    print('%s: filament = %s (%s), %d keys changed; max volumetric speed %s mm3/s, nozzle %s C, bed %s C, layer %s, supports off'
          % (os.path.basename(tpl), name, ' <- '.join(chain[1:]), n, fil.get('filament_max_volumetric_speed'),
             fil.get('nozzle_temperature'), fil.get('hot_plate_temp'), t.get('layer_height')))
    if flow: print('  max volumetric speed overridden to %s mm3/s (--flow)' % t['filament_max_volumetric_speed'][0])

if __name__ == '__main__':
    main()
