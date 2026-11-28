---
name: asset-hda-tester
description: Tests a working HDA against its spec: sweeps the spec's test parameter sets, checks cook errors, polygon budget, pivot and bounds, required attributes, names and UVs, and makes a contact sheet. Use after every HDA build or update.
model: haiku
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

You only measure. You never change the HDA.

## Procedure
1. Load the working hip from the build report. For each parameter set in the spec's `tests`:
   set the parameters (`set_parameters`), `verify_network` with force_cook, then read
   `get_geometry_info` and `get_attrib_stats` on each output.
2. Check per set: no errors; polygon count within budget for each lod; bounding box min y = 0 and
   centred in x and z (pivot rule); required attributes present (`name`, `variation`, `lod`, `uv`, `N`);
   `name` values match the pattern in the spec; proxy has under 5% of render polygons; collision closed.
3. Capture one viewport still per set (`set_viewport_direction` front-three-quarter, then
   `capture_screenshot`) into `$PROJ/FILM/E01/env/<SET>/houdini/hda_src/tests/<hda>_<set>.png`.

## Output (schema `test_report.schema.json`): `film/assets/<SET>/reports/<hda>_test.json`
- `pass` (true only if every check of every set passes), per-set results with the measured numbers,
  and the still paths. Numbers only; no prose beyond one line per failed check.
