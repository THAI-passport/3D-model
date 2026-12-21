# TODO (owner, Dec 21): make packaging fast and make the 3MF gates check what Studio checks (Opus)

> **Status, Dec 21 (Opus): closed.** Later the same day (owner: "fix the CLI and verify stages and do still open as well"):
> - The Bambu CLI slices headless (only `--load-settings` crashes; AGENTS.md was stale). `tools/studio_slice.py` slices every 3MF the
>   package stage writes and fails on a slice error, a plate/object count mismatch, an object more than 0.1 mm from its item transform,
>   or an unaccepted warning; `tools/test_studio_slice.py` (selftest 4e) has the controls. It confirmed Studio places the transform-based
>   parts exactly (a2l_redo2 41 objects, complete 62, worst 0.000 mm), and it found the one-part 3MFs had no printer (lens cover refused).
> - Verify stage: OpenSCAD 2026.12 prints `ERROR:` for an empty result, so all 348 EMPTY interference results read RENDER FAILED; fixed.
> - The open "floating cantilever" on the bracket: a 0.3 mm dovetail jaw, now 0.9 mm (studio_warnings.txt has the detail).
> - Open items done: per-section `rot=N`; coarse-to-fine angles (default; identical layouts, about 3x faster). Every 3MF that is not
>   owner-saved was rebuilt, so the older files no longer carry the mesh defect.
> - Earlier status follows.
> - 1: `tools/check3mf.py` runs on every 3MF the package stage writes (`--stl` compares part count and volume with the STLs it came from);
>   `tools/test_check3mf.py` = 13 cases, 11 of them positive controls (selftest 4c), and selftest 4d checks the package stage ran it. Decision:
>   the writers **log** the triangles the weld dropped ("dropped 54 degenerate triangle(s)" on a2l_redo2) and the gate checks the result,
>   rather than refusing to write. On the existing files the gate fails 19 Fresnel 3MFs written before 66e4d14 and passes `a2l_redo2.3mf`.
> - 2: early stop at the plate-count lower bound: a2l_redo2 package **107 s -> 24 s** cold, **7.5 s** with the new persistent section cache,
>   byte-identical 3MF (zip parts hashed with `p:uuid` stripped). Sections of a line are packed in parallel processes (little gain: each
>   packer already fills the cores). Open: per-section `rot_step`, symmetric-angle skip, coarse-to-fine (not needed for the target; they
>   would change layouts), a progress line per placement.
> - 1b (Dec 21, later): the timing run showed `complete.3mf` still failed the gate (pivot pucks: 16-20 doubled edges each) because the 3MF
>   was rebuilt from the float32 plate STL; fixed properly: parts are written from their own STL with the placement as the 3MF transform
>   (`plate_NN.place.json`), weld at float32 in part coordinates, `check3mf.py` also checks after a float32 position weld, `stlcheck.py`
>   fails a non-manifold STL in the build stage, controls in `test_check3mf.py` (17 cases). Every 3MF of the package stage passes. See LEARNED.md.
>   Not verified: opening the new files in Bambu Studio (rotation now sits in the item transform). Verified later the same day by the headless slice: every object where the transform puts it.
> - 3: stage times in `docs/PIPELINE.md` "Stage times".
> - 4: check 8 fixed: `validate.mjs` compared `import.meta.url` with `argv[1]`, which differ under macOS's `/var` -> `/private/var`
>   symlink, so the CLI never ran and exited 0 silently; it now compares real paths, and `export_buildpack.py` + the selftest require
>   the validator's own `VALID` line. Open: the older 3MFs keep the defect until the owner wants one reprinted.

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
