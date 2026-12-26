# NAME — spec

## Prompt
PROMPT_TEXT

## Requirements (fill in before designing; each one should be checkable)
- Function: what it must do, loads, moving parts
- Fit: mating parts / hardware and their **measured** dimensions (say how they were measured; guessed sizes go under defaults)
- Printer: PRINTER_ID (see ../../printers/PRINTER_ID.conf) — every part must fit with >= MIN_MARGIN
- Material: PETG (owner default, light colour) / PLA / TPU and why (heat, outdoor, flex)
- Hardware allowed: none / list (sizes from `hw()` in lib/printlib.scad)
- Print budget: total hours <= ? (the objective: least total hours); plates ~7 h soft (reported, not split); print order of the parts
- Supports: none — every part flat on z = 0 and passing the support scan (exceptions listed with a reason)
- Acceptance checks: what verify/ must prove (clearances + positive control via tools/verify_lib.py, all-pairs interference, press-fit twins, motion sweep, functional simulation with friction for moving mechanisms, bed fit, strength hand-calcs)

## Open questions for the user
- (ask before guessing anything that changes the design)

## Decisions taken without the user (defaults)
- Fits from lib/printlib.scad (fit_snug 0.2, fit_slide 0.3 mm per side), not yet calibrated on this printer
- (record each default and why)
