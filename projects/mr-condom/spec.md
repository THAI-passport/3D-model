# mr-condom — spec

## Prompt
Joke 3D printable condom in TPU: 56 mm, very long, hollow inside, already unrolled, with the nub at the end. Work out the supports and how to
remove them (PLA and PETG are on hand). Owner, Dec 23 2026; on branch `mrCondom`.

## Requirements
- Gag prop, never for use
- Hollow from the open end into the nub; rolled rim at the open end
- 56 mm; as long as is sensible on the A2L (325 mm tall at most)
- TPU 95A, 0.4 mm nozzle, wall >= 1.2 mm
- No support inside the tube
- Acceptance: `verify/check_shape.py` all ok with both controls failing

## Open questions for the user
- None that stop the print

## Decisions taken without the user (defaults)
- 56 mm = outside diameter (bigger is funnier and it stands better); flat width is `flat_width = 1`
- 310 mm in one piece by default; the 480 mm two-piece print is an option of the same design
- Wall 1.26 mm = 3 lines: thinner flops more but wobbles more while it prints
- Shoulder is a 42 deg cone with rounded ends instead of a round dome, because a round dome would need support inside
- No web viewer spec: it is one part with nothing to assemble
