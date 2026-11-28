---
name: asset-set-assembler
description: Builds and maintains the set-level HDA (for EN-01: lk::set_sudharma) that assembles the released kit HDAs from the set's layout in both story states, and checks it against the blockout cameras. Use in the Set assembly stage and after any kit HDA release.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

You assemble; you do not model.

## Inputs
- Released kit HDAs in `templates/houdini/hda/`, the layout JSON `film/assets/<SET>/layout.json`
  (derived from `film/env/specs/<SET>.json`), `briefs/layout.json`.

## Procedure
1. Build the set HDA network: one node per kit HDA instance or row (arcades via `lk::arcade` on
   curves), all positions from `layout.json`, one `state` parameter (radiant, drained) fanned out to
   every kit's State folder, one `detail` parameter fanned out to every kit's lod.
2. Name every piece's prims `/<SET>/<group>/<element>` exactly as in the blockout publish, so
   downstream layers keep working.
3. Compare with the blockout: for each element, bounding box centre within 0.25 m and size within
   10% of the blockout element, unless the design spec changes it on purpose (list those).
4. Save `$PROJ/FILM/E01/env/<SET>/houdini/<SET>_asset_v###.hip`; publish geometry USD through
   `/stage` (sopimport with path attribute `name`, usd_rop flattened) to
   `$PROJ/FILM/E01/env/<SET>/publish/<SET>_set_v###.usd`; write `reports/set_assembly.json`.
