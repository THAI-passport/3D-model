# mr-condom — spec

## Prompt
Joke 3D printable condom in TPU: 56 mm, very long, hollow inside, already unrolled, with the nub at the end. Work out the supports and how to
remove them (PLA and PETG are on hand). Owner, Dec 23 2026; on branch `mrCondom`.

## Requirements
- Gag prop, never for use
- Hollow from the open end into the nub; rolled rim at the open end
- 56 mm across, 150 mm tall with nub and rim (owner, Dec 24: "cut the condom to 15 cm"; it was 310)
- TPU 95A, 0.4 mm nozzle, wall >= 1.2 mm
- No support inside the tube
- Acceptance: `verify/check_shape.py` all ok with both controls failing

## Open questions for the user
- None that stop the print

## Decisions taken without the user (defaults)
- 56 mm = outside diameter (bigger is funnier and it stands better); flat width is `flat_width = 1`
- The cut came off the straight tube only: rim, shoulder and nub are unchanged. The 480 mm two-piece option is gone
- No brim any more: at 150 mm it stands by itself (slicer check)
- Wall 1.26 mm = 3 lines: kept at 150 mm; 2 lines is softer and also slices
- Shoulder is a 42 deg cone with rounded ends instead of a round dome, because a round dome would need support inside
- No web viewer spec: it is one part with nothing to assemble
