# Build package format, version 0.1.0 (draft)

A **build package** is one ZIP file that carries everything needed to print and put together one physical design: the parts,
the print plates as the slicer should open them, the assembly instructions (order, motions, options, controls, post-print work,
disassembly) and an honest record of what was and was not checked. It is data only. Any program may write or read it; nothing in it
is ever run.

The words MUST, MUST NOT, SHOULD and MAY are used as in RFC 2119. Version 0.1.0 is a draft: one real design has been packaged with it.
Expect changes before 1.0.

Reference material that ships with this spec (all plain files, no build step):

| File | What |
|---|---|
| `tools/buildpack/schema/0.1.0/*.schema.json` | JSON Schema (2020-12) for the four JSON files |
| `tools/buildpack/validate.mjs` | the normative validator: `node validate.mjs x.zip` (exit 0 = valid) |
| `tools/buildpack/player.mjs` | the reference evaluation of the steps ("Playing the steps", below) |
| `tools/buildpack/examples/` | three small packages and the Python that writes them |
| `tools/buildpack/conformance/` | good and bad packages with the error code each bad one must produce |
| `tools/buildpack/write.py` | a small writer (Python standard library only) |

Where this text and the validator disagree, the validator is the bug report: please report it.

## 1. Container

- The file is a ZIP archive. Extension `.buildpack.zip` (plain `.zip` is also fine).
- Entries are stored (method 0) or deflated (method 8). ZIP64, multi-disk archives and encrypted entries are not allowed.
- Every entry name is UTF-8, uses `/` as the separator, is relative, has no `..`, `.` or empty segment, no backslash, no drive letter,
  no control character and no bidirectional-override character, and is at most 255 characters. Two names that are equal after Unicode
  NFC and case folding are a duplicate (`buildpack.json` and `BUILDPACK.JSON` are the same file on common file systems).
- Entries are regular files. A zero-byte directory entry (name ending in `/`) is allowed and ignored. Symbolic links, devices, pipes and
  sockets are not allowed.
- The central directory is the source of truth. Each local header MUST agree with it (name, method, and sizes and CRC unless a data
  descriptor is declared). Data descriptors (general-purpose flag bit 3, with or without the `PK\x07\x08` signature) are allowed: common
  3MF writers set bit 3 on every entry.
- The entries' bytes MUST cover the archive from byte 0 to the central directory with no overlap and no gap. A deflate stream MUST end
  exactly at the entry's compressed size, and the inflated bytes MUST match the CRC-32 and the uncompressed size.

### 1.1 Allowed entries

Only these may appear at the top level of a package (subfolders allowed):

| Name or type | Media type | Meaning |
|---|---|---|
| `buildpack.json` | application/json | the manifest (section 3); MUST be at the root |
| `model.json`, `plates.json`, `assembly.json` | application/json | fixed names, section 4 to 6 |
| `parts/parts.3mf` | model/3mf | the part meshes (section 4) |
| `*.3mf` | model/3mf | print files, listed by `plates.json` |
| other `*.json`, `*.md`, `*.txt` | as named | notes, a plain-text manual, the authoring source; inert |

Any other entry (for example `.html`, `.js`, `.svg`, `.wasm`, `.png`, `.scad`, executables) makes the package invalid. A reader that
opens such a package anyway MUST NOT read those entries.

### 1.2 Nesting

A 3MF file is itself a ZIP archive. A reader opens at most two levels (package, then 3MF). Inside a 3MF a reader reads only the
package relationships (`_rels/.rels`) and `.model` parts; everything else (thumbnails, slicer settings) is left unread.

## 2. Units and coordinates

Millimetres, right-handed, Z up, everywhere in the format. A pose is a position `[x, y, z]` and a unit quaternion `[x, y, z, w]`
meaning `v' = rotate(q, v) + p`. Angles are degrees. Every number is finite and its magnitude is at most 1,000,000 (sample values
of controls included). No number in a package is written as an expression: `"90 + tilt"` where a number belongs is an error
(`EXPR_STRING`).

## 3. `buildpack.json`

```json
{ "format": "buildpack", "version": "0.1.0", "title": "...", "generator": { "name": "...", "version": "...", "source_commit": "...",
  "design_hash": "...", "data_build": "...", "stale": false }, "created": "2026-12-21",
  "capabilities": ["model", "print", "assembly", "evidence"], "licence": "UNDECIDED",
  "files": [ { "path": "model.json", "media_type": "application/json", "sha256": "<64 hex>", "size": 1234 } ],
  "claims": { "records": [ ... ], "not_verified": [ "..." ] },
  "printer": { ... }, "notes": [ "..." ] }
```

- `version`: semantic version of this spec. A 0.1 reader reads `0.1.x` and refuses anything else (`PKG_VERSION`). From 1.0 on, a
  reader reads the same major version and ignores unknown fields.
- Unknown fields: a writer MUST NOT add fields this version does not define, except extension fields, which start with `x-` (allowed in
  every object) and never change behaviour. The validator rejects other unknown fields. A reader that meets one anyway MUST ignore it and
  MUST NOT let it change behaviour.
- `files` lists every entry except `buildpack.json` itself, with its exact name, media type, SHA-256 and size. An entry that is present
  but not listed, or listed but not present, is an error. The hashes protect against **accidental corruption, not tampering**: whoever
  edits a file can recompute its hash in the same package.
- **Integrity fingerprint (not a signature):** the first 16 hex characters of SHA-256 of the `buildpack.json` bytes, in groups of four
  (`a1b2-c3d4-e5f6-0718`). An author MAY publish it beside a download link. There is no signing in 0.1.
- `capabilities`: every package has `model`. `print`, `assembly` and `evidence` each require only `model`.
  `model` needs `model.json` and `parts/parts.3mf`; `print` needs `plates.json`; `assembly` needs `assembly.json`; `evidence` needs at
  least one `claims` record. A reader shows a view only when its data exists.
- `licence` is optional free text; `"UNDECIDED"` is allowed. This spec does not choose a licence.
- `generator.stale` is `true` when the writer knows that the assembly was compiled from data older than the design.

### 3.1 `claims` (required)

`records` is a list of `{ id, scope, method, tool?, status, summary }` with `method` one of `automated_gate`, `manual_review`,
`physical_print_test` and `status` one of `pass`, `known` (a known, accepted finding), `fail`, `not_run`. A `physical_print_test`
record MUST also carry `tester`, `date`, `printer` and `material`. `not_verified` is a list of plain sentences; it MAY be empty, it MUST
NOT be missing. A reader SHOULD show, when no `physical_print_test` record passes: "CAD only: no physical print test recorded", and
MUST label claims as "Self-reported by the package author. Not checked by this viewer." A reader never shows PASS for a check it did
not run itself.

### 3.2 `printer` (optional)

`{ id?, name, bed: [w, d] or [w, d, h], bed_shape: "rectangular" | "circular", origin: "corner" | "centre", margin_mm?, keepout_rects?:
[[x, y, w, d], ...], nozzle_mm?, source: "slicer-file" | "chosen" | "unknown" }`. Fill only what is known. Never invent a keep-out.

## 4. `model.json` and `parts/parts.3mf`

```json
{ "parts": [ { "id": "lid", "title": "Lid", "kind": "printed", "color": "#c9a27a", "description": "..." },
             { "id": "screw", "title": "Screw", "kind": "hardware", "hardware": { "spec": "M2 x 12 pan-head screw", "qty": 1 } } ],
  "meshes": { "file": "parts/parts.3mf", "objects": [ { "object": "lid", "part": "lid" } ] } }
```

- `kind: hardware` is something you buy, not print. A reader draws it translucent and labels it "not printed".
- `parts/parts.3mf` is a 3MF (core specification) whose mesh objects carry a unique `name`. `meshes.objects` maps object names to
  parts. One object per part is the simplest form; a writer MAY instead store one object per placed instance (for example meshes that
  were exported already in their assembled position), several objects naming the same part.
- The 3MF reading rules: one root model from the 3D-model relationship in `_rels/.rels`; objects with `<mesh>` (vertices, triangles)
  or `<components>`; Production-extension `p:path` references MUST stay inside the archive (absolute part names, no `..`, no
  percent-encoded `.`, `/` or `\`); component cycles are an error, found globally by (model path, object id); triangle indices MUST be in
  range; no DTD, entities, CDATA or processing instructions (XML comments are fine).

## 5. `plates.json` and the print files

```json
{ "bed": [330, 320], "plates": [ { "index": 1, "file": "plates/print.3mf", "title": "...", "hours": 6.4,
  "items": [ { "object": "2", "part": "bracket", "name": "bracket 1", "transform": [12 numbers], "bbox": [6], "volume": 1.0 } ] } ] }
```

- The print files are byte-identical to what the slicer should open. One file MAY hold several plates (slicer project files do).
- `plates.json` is the normalised table a reader uses instead of any slicer's private metadata: per plate, per item, the root-model
  object id of the build item, the part, a display name, the **plate-local** transform (3MF row-vector form `m00 m01 m02 m10 m11 m12
  m20 m21 m22 tx ty tz`, origin at the bed corner; the slicer's plate grid removed), the plate-local box and the volume in mm³.
- `hours` is optional and is the writer's estimate. A reader MUST NOT show print hours or grams for a file that is not a package.
- Size note: `parts/parts.3mf` and the print files overlap in content (one mesh per part against N placed copies). That is accepted;
  what a package avoids is any additional derived mesh format.

## 6. `assembly.json`

```json
{ "units": "mm",
  "groups":   [ { "id": "lidset", "title": "The lid", "rest": "closed" } ],
  "poses":    [ { "id": "closed", "position": [0, 0, 40], "quaternion": [0, 0, 0, 1] },
                { "id": "hinged", "control": "lid_angle", "samples": [ [0, [x, y, z], [x, y, z, w]], [1, ...], ... ] } ],
  "controls": [ { "id": "lid_angle", "label": "Lid angle", "unit": "deg", "min": 0, "max": 90, "default": 0, "step": 1, "steps": ["open"] } ],
  "options":  [ { "id": "screw", "label": "Screw the post down", "default": true, "help": "...", "hardware": "1 x M2 x 12" } ],
  "instances":[ { "id": "lid", "part": "lid", "mesh": "lid", "group": "lidset", "provenance": "illustrative",
                  "rest": { "position": [0, 0, 0], "quaternion": [0, 0, 0, 1] } } ],
  "cameras":  { "iso": { "az": 38, "el": 30 } },
  "stages":   [ { "id": "build", "title": "Build", "phase": "assembly" } ],
  "steps":    [ ... ],
  "disassembly": { "title": "Taking it apart", "stages": [ ... ], "steps": [ ... ] } }
```

**Frames.** An instance's mesh (the `parts/parts.3mf` object named by `mesh`) is placed by its `rest` pose (identity when absent) in
its group's frame, or in the world frame when it has no group. A group's pose places the group frame in the world. The world pose of
an instance is therefore: rest, then the instance's current motion pose (both in the group frame), then the group's current pose.

**Provenance** says how far to trust a position: `designed` (from the design itself), `measured`, `derived` (worked out from what it
fits into), `illustrative` (shows the idea only), `hardware` (a bought part placed by the author).

**Poses.** A fixed pose has `position` and `quaternion`. A controlled pose follows one control: `samples` are `[value, position,
quaternion]` with strictly increasing values; between two samples the position is interpolated linearly and the quaternion by slerp;
outside the samples the first or last sample is used. A writer SHOULD sample densely enough that the chord error is below what it
claims (the reference writer samples every 1 unit of the control). A group's `rest` names a pose (a controlled one at the control's
default); with no `rest` the group starts at the identity.

**Controls** are values the person sets (a tilt angle, say). `steps` lists where a reader SHOULD offer the control. A control the
person has set replaces the `value` of every key that uses a pose following that control, everywhere in both sequences.

**Options** are build choices of the one part set (a screw or no screw). A step with `when: { option, is }` plays only while that
option has that value; an option a person has not set takes its `default`.

### 6.1 Steps

`{ id, stage, title, text?, warning?, source?, lang?, duration (seconds), optional?, when?, needs?: { tools[], hardware[], minutes? },
camera?: { focus: [instance ids], az, el, zoom }, evidence?: { verified?, not_verified?, derived?: [instance ids] }, motions?: [...],
operations?: [...], undo?: [step ids] }`

`optional: true` lets the person skip the step. `stage.phase` is `assembly` or `post_print` (work after printing, such as drilling).
`camera` is a hint. `undo` (disassembly steps) names the assembly steps the step reverses; in 0.1 a disassembly step carries its own
motions, so `undo` is information for the reader's text, and a reader MAY use it to link the two.

### 6.2 Motions

Each motion moves one target during a window `[a, b]` (fractions of the step's duration) through keys at times `u` in 0..1 of the
window. `easing` is `in_out` (default; `s = t^2 (3 - 2t)` applied within each pair of keys) or `linear`. `hide_after: true` hides the
target from the end of the window.

- **Instance target** (`"target": "<instance id>"`): keys `{ u, offset: [x, y, z], degrees? }`, with optional `axis` and `pivot` on the
  motion. A key's pose is a turn of `degrees` about `axis` through `pivot`, followed by a translation by `offset`, all in the group
  frame and applied after the rest pose. Between keys, `offset` and `degrees` are interpolated (so a turn about a pivot follows an
  arc, not a chord). The resting pose is the zero key: offset `[0, 0, 0]`, no turn.
- **Group target** (`"target": "@<group id>"`): keys `{ u, pose, value?, offset? }`. The key's pose is the named pose (at `value` when
  the pose follows a control; `value` is then required) followed by a translation by `offset`. Between two keys naming **the same**
  pose, `value` and `offset` are interpolated and the pose is evaluated at the interpolated value (a tilt sweeps through the angles);
  between different poses the two resolved poses are interpolated (position linearly, quaternion by slerp).

### 6.3 Operations

`operations[]` describe work that is not a rigid move: `{ type, window?, group?, label?, at, axis?, diameter?, depth?, surface?,
approach?, text? }`. Registered types in 0.1: `drill` (a hole of `diameter` and `depth` along unit `axis` from `at`; `surface` is the
distance from `at` to the part's face; `approach` is where the bit starts) and `callout` (a note at `at`). **A reader shows an
unknown type as text and never executes anything.**

## 7. Playing the steps (normative)

`tools/buildpack/player.mjs` implements this section; a reader that draws a package MUST give the same poses.

1. **Option values**: each option's `default`, replaced by the person's choice.
2. **Kept steps**: a step is kept unless it is `optional` and the person skipped it, or its `when` does not match the option values.
3. **Dropped instances** (assembly only): an instance whose first motion in the sequence is in a step that is not kept never appears,
   and later motions of it are ignored.
4. **Timeline**: kept steps follow each other; a step starts where the previous kept one ended and lasts `duration`. A step whose
   motions all fall away (every target dropped or, in the disassembly, absent) and that has no operations is skipped.
5. **Instance state at time T**: before the step of its first motion, an instance is not shown. From the start of that step it is
   shown at the pose its motion gives (the first key's pose until the window opens). Motions are applied in time order; the last one
   that has started gives the pose. `hide_after` hides it from the end of that window.
6. **Group state at time T**: the group's start pose (its `rest`, or where the assembly left it in the disassembly), then, as for
   instances, the last group motion that has started.
7. **Disassembly** starts from the end state of the assembly played with the same options, skips and controls: instances shown at the
   end stay shown at their end poses, others are absent and their disassembly motions are ignored; groups start where they ended.

## 8. Limits

A reader MUST enforce caps measured on real bytes and real counts, never on size fields from the file. The reference values
(`tools/buildpack/limits.mjs`) are: input 100 MB; 500 entries per archive; 50 MB per entry; 150 MB decompressed per open, nested
archives included; expansion ratio 100:1 for entries over 1 MB; comment 64 KB; name 255; nesting 2; JSON 5 MB, depth 64, 250,000
keys; 2,000,000 triangles and 3,000,000 vertices; 5,000,000 rendered triangles (unique triangles times expanded instances); 2,000
expanded instances and component depth 16; XML depth 64, 64 attributes per element, 1 MB per text or attribute value, 64 KB comments;
coordinates within ±1,000,000 mm. A writer whose design needs more SHOULD split it into several packages.

## 9. Error codes

The validator reports each failure with one of these codes (one rule, one code; the conformance fixtures hold one bad package per code).

| Code | Meaning |
|---|---|
| `ZIP_EOCD`, `ZIP_AMBIGUOUS`, `ZIP_TRUNCATED` | no, two, or a damaged end-of-central-directory / central directory |
| `ZIP_ZIP64`, `ZIP_MULTIDISK`, `ZIP_ENCRYPTED`, `ZIP_METHOD` | unsupported archive features |
| `ZIP_ENTRY_TYPE` | symlink, device, pipe, socket or non-empty directory entry |
| `ZIP_LOCAL`, `ZIP_OVERLAP`, `ZIP_GAP` | local header disagrees; entries share bytes; unaccounted bytes |
| `ZIP_CRC`, `ZIP_SIZE`, `ZIP_DEFLATE`, `ZIP_TOO_BIG`, `ZIP_TOO_MANY`, `ZIP_COMMENT` | data integrity and size limits |
| `NAME_INVALID`, `NAME_TRAVERSAL`, `NAME_DUPLICATE` | entry name rules |
| `PKG_NO_MANIFEST`, `PKG_FORMAT`, `PKG_VERSION`, `PKG_ENTRY_TYPE`, `PKG_NESTING` | package-level rules |
| `PKG_UNLISTED`, `PKG_MISSING_FILE`, `PKG_SELF`, `PKG_SIZE`, `PKG_HASH`, `PKG_MEDIA_TYPE`, `PKG_CAPABILITY` | `files` and `capabilities` |
| `CLAIMS_MISSING` | `claims` absent or not `{records, not_verified}` |
| `JSON_PARSE`, `JSON_TOO_BIG`, `JSON_DEPTH`, `JSON_KEYS`, `JSON_PROTO` | JSON limits; the keys `__proto__`, `constructor`, `prototype` |
| `SCHEMA`, `EXPR_STRING`, `NUM_NONFINITE`, `NUM_RANGE` | schema; an expression where a number belongs; bad numbers |
| `DUP_ID`, `REF_PART`, `REF_MESH`, `REF_INSTANCE`, `REF_GROUP`, `REF_POSE`, `REF_CONTROL`, `REF_OPTION`, `REF_STAGE`, `REF_STEP`, `REF_OBJECT` | cross references |
| `QUAT_NORM`, `SAMPLES_ORDER`, `RANGE`, `MISSING_VALUE`, `MISSING_AXIS` | pose and motion rules |
| `XML_MALFORMED`, `XML_DOCTYPE`, `XML_CDATA`, `XML_PI`, `XML_ENTITY`, `XML_CHARREF`, `XML_DUP_ATTR`, `XML_DEPTH`, `XML_ATTRS`, `XML_TEXT`, `XML_COMMENT` | XML rules |
| `MF_NO_MODEL`, `MF_PATH`, `MF_OBJECT`, `MF_INDEX`, `MF_TRANSFORM`, `MF_CYCLE`, `MF_DEPTH`, `MF_INSTANCES`, `MF_TRIANGLES`, `MF_VERTICES`, `MF_RENDERED`, `MF_UNIT` | 3MF rules (`MF_UNIT`: a model unit that is not one of the six core units; the others are converted to mm) |

Warnings (the package stays valid): `NO_MESH` (a printed instance without a mesh is not drawn).

## 10. Security considerations

- **A package is data.** No reader executes, evaluates, includes, imports or navigates to anything from it. There are no expressions,
  scripts, style sheets or links that a reader follows. Text from a package is displayed as text only (never as HTML), length-capped,
  with control and bidirectional characters removed or shown escaped; a URL in a package is shown as text and is not clickable.
- **Hostile input is expected.** Every rule in sections 1, 4 and 8 exists because an archive can lie about its sizes (zip bombs),
  store one blob under many names (overlapping entries), hide bytes (gaps, trailing deflate data), point outside itself (`..`,
  `p:path`), loop (component cycles) or fan out (component DAGs, instanced triangles). Readers MUST check sizes on real output and stop
  the moment a cap is passed.
- **JSON**: refuse `__proto__`, `constructor` and `prototype` keys anywhere; build objects without a prototype; copy only known fields.
- **XML**: no DTDs or entities beyond the five predefined ones and valid numeric references; a streaming tokenizer, no regular
  expression parser.
- **No network.** A reader never fetches a URL found in a package (including `$schema`). Validation needs no network.
- **Hashes are integrity, not authenticity.** The fingerprint helps a person check that a download is the file its author published;
  it does not prove who the author is.
- **Not a malware scanner.** A valid package is well-formed; that says nothing about whether its 3MF files are safe to open in a
  particular slicer, or whether the part works.
- **Isolation (readers in browsers):** parse untrusted bytes in a Web Worker with no DOM; send only validated, size-bounded typed
  arrays and plain data to the page; serve the page with a Content-Security-Policy that allows scripts from the page's own origin only.

## 11. Writing a package by hand (or with a language model)

1. Export your parts as meshes and put them in one 3MF as named objects (`parts/parts.3mf`); list them in `model.json`.
2. If you have print plates, add the slicer's 3MF unchanged under `plates/` and describe each plate's items in `plates.json`.
3. For instructions, write `assembly.json`: one instance per placed copy, then steps whose motions bring each instance in from an
   offset to its zero key. Use a group and a controlled pose for anything the person can tilt or swing.
4. Write `claims` honestly: what an automated check proved, and the sentences of what nobody checked.
5. List every file with its SHA-256 in `buildpack.json`, zip it, and run `node tools/buildpack/validate.mjs your.buildpack.zip` until it
   says VALID. `tools/buildpack/examples/make_examples.py` is a complete worked example of each step.

## 12. Design notes for 0.1 (where this spec departs from its brief, and why)

- **Instance keys are offsets from the rest pose, not absolute poses.** An absolute position + quaternion per key cannot express a turn
  about a pivot (interpolating two absolute poses gives a chord). Storing `offset` + `degrees` about a motion-level `axis` / `pivot`
  reproduces the arc exactly with fewer numbers, and every key is still explicit (the rest pose is declared, and the zero key is it).
- **Controlled poses are sampled, never affine bindings.** A tilt about a pivot is not affine in its pose. 0.1 has one form (samples),
  which also covers anything a future affine binding would.
- **Meshes per instance are allowed.** Designs exported already in place have one mesh per placed copy; requiring one mesh per part
  would force a writer to recover each copy's transform. `meshes.objects` maps either form to parts.
- **No `.vpk`, `.png` or other derived formats in 0.1.** Each one is another decoder on the attack surface.
- **Interactive use demos via `x-demo` (0.1.x extension, candidate 0.2.0 capability).** Writers MAY include a declarative `x-demo`
  object on `assembly.json` (and `x-follow` / `x-atEnd` on step `camera`, `x-live_in` / `x-seek` on `controls`) carrying resolved,
  finite numbers only (no expression strings, no scripts, no URLs). Because extension keys starting with `x-` are ignored by 0.1.0
  validators and other readers, packages stay valid under 0.1.0 while capable viewers (such as vywr) sanitize, range-clamp, and play
  the interactive demo offline. Never put executable code or formulas inside `x-demo`.
