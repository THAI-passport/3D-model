# TODO (owner, Dec 21): make packaging fast and make the 3MF gates check what Studio checks (Opus)

Written by Claude (Sonnet) after the owner asked why packaging takes so long and after Studio flagged "1 non-manifold edge, reversed faces"
on `pivot_puck` and the lens springs of a file that had passed every gate. Opus may push back on any point.

## What already changed (Claude, commit 66e4d14; do not redo)
- `tools/make3mf.py` `load_objs` drops triangles that name a vertex twice after the 1e-4 mm weld (they were the "non-manifold edge").
  15 of 41 objects in `a2l_redo2.3mf` had them; now 0. The older 3MFs still carry the defect.
- `tools/pack_parts.py`: the 360 angles of one placement run on a thread pool, and the plate image is converted once per placement.
  Plate 1: 137 s -> 25 s, identical layout. Whole `a2l_redo2` package: about 7 min -> 88 s.

## 1. Gate the finished 3MF, not only the STL (the bug that got through)
The watertight gate runs on STLs. The defect appeared when the 3MF was written. Add a check on the written file (a small script in
`tools/`, called by the package stage and by `selftest.sh`): for every object in every plate, each directed edge appears exactly once
and its reverse exactly once, no triangle repeats a vertex, signed volume > 0, and object count and total volume equal the packed STLs.
Give it a positive control (a mesh with a doubled triangle; one with a collapsed sliver) so green means something. Also decide whether
the writer should refuse to write a mesh it had to repair, or just log how many triangles it dropped.

## 2. Packaging time: find the next 2x
Profile of plate 1 before the fix: 90 % of the time was `cv2.matchTemplate` (the raster collision test), 140 000 calls per plate
(1 degree steps x 6 orderings x 66 placements). Ideas, in the order I would try them; measure each on the real `a2l_redo2` lines:
- `rot_step` per AUTOPACK section instead of per line: a section of parts that sit square (trunnions, ties, pucks) needs 90 (or 180 for
  symmetric parts), only nested arcs need 1. Today `a2l_redo2|3.5|3|1|...` uses 1 for both.
- Skip symmetric angles (a part whose mask at a equals its mask at a+180).
- Coarse-to-fine search: 5 degree steps, then refine +-4 degrees around the best.
- Early exit: stop trying orderings once one reaches the plate count a volume lower bound allows.
- Reuse masks and the `near` image between orderings; cache packs on disk keyed by (STL hashes, options), so an unchanged section is not
  repacked (pipeline.sh has a per-run cache; make it persistent).
- `tools/pipeline.sh` package stage: run the independent AUTOPACK lines and sections in parallel processes (they are independent); keep
  the output order.
- A progress line per placement so a long run does not look hung.
Target: a2l_redo2 package under 30 s on this laptop (Intel i7-9750H, 6 cores) with an identical layout (compare the 3MF contents without
the zip timestamps and UUIDs).

## 3. Cheaper checks elsewhere
- The full `tools/build_viewer.py` takes about a minute; `build.sh` re-exports every part in every mode. Time each stage once and put
  the numbers in `docs/PIPELINE.md`, so the next slow step is found by measuring, not guessing.
- `tools/selftest.sh` takes 55 s; see whether the template project can pack with `rot_step` 90 there.

## 4. Fix what is already broken
- `tools/selftest.sh` check 8 ("build package: validates, controls fail") fails at HEAD and before commit 66e4d14: the corrupted-zip
  control (`corrupt=0`) is accepted by `tools/buildpack/validate.mjs`. Either the byte flip does not land in the data or the validator
  does not check the CRC / fingerprint of that member. Fix whichever is wrong and keep the control.
- Rebuild `a2l_kit_first`, `a2l_redo`, `complete` and the other 3MFs only if the owner wants one printed (they carry the old defect).
  Do not overwrite the owner's saved Studio projects.

## Done when
The 3MF check exists with positive controls and runs in the package stage; the a2l_redo2 package is under 30 s with the same layout;
`tools/selftest.sh` passes; the numbers are in `docs/PIPELINE.md`; `LEARNED.md` says what you measured.
