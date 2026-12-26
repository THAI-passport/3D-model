# spin-battle — spec

## Prompt
need some assembly mechanical part that print really fast and is fun for the family

## Requirements
- Function: a rack-and-pinion ripcord launcher spins up snap-together battle tops. Last top spinning wins. One launcher + 4 tops (one per player).
- Assembly: by hand, no tools, no glue, no bought hardware. Launcher = body, spindle, lid, ripcord. Top = core + one of 4 swappable rings.
- Speed: one plate, target about 1.5 h total (Studio: 1 h 41 min with the legs); no part taller than 22 mm; no supports, no brim.
- Fit: only printed parts mate with each other; all clearances are named parameters.
- Printer: bambu_a2l (see ../../printers/bambu_a2l.conf); material PETG (owner default). Hardware: none.
- Every ring fits every core, and every core fits the launcher.
- Safety: no point on a ring outline sharper than 1 mm radius; tops stay on the table (nothing is thrown through the air).
- Acceptance checks (verify/check.py): rack and pinion mesh without overlap over the whole stroke and never lose engagement; spindle turns free;
  drive releases when lifted; intended press fits overlap only at their crush ribs; tops balanced and above their minimum stable speed at a
  gentle pull; drive strength hand calc. Each kind of check has a positive control.

## Open questions for the user
- none that block the print

## Decisions taken without the user (defaults)
- "Mechanical part that is fun for the family" = battle tops with a ripcord launcher: real mechanism, several players, no hardware.
- 4 tops and 1 launcher, taking turns to launch. A second launcher = print the `launcher` file again.
- Tops are launched standing on the table (launcher on its own legs over the top, pull, lift), so nothing has to hold the top and nothing brakes it.
- Arena: any large tray, baking sheet or bare table; not printed (it would be the slowest part by far).
- Fits from lib/printlib.scad style values, not yet calibrated on this printer.
- Age: the parts are small; not for children under 3.
