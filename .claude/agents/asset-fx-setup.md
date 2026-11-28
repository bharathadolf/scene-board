---
name: asset-fx-setup
description: Builds the environment FX setups attached to the set by prim name: pool and fountain surfaces, falling petals (radiant), dust motes (drained) and the hero garland fall. Use in the FX stage.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## Procedure
1. Water: pool and fountain surfaces from the `lk::pool_channel` outputs (displaced grid + ripple
   noise for previz, FLIP only if the brief asks). Water level from the state.
2. Petals (radiant) and dust (drained): POP setups emitting from named prims, cached with File Cache
   to `$PROJ/FILM/E01/env/<SET>/cache/fx/<name>_v###.$F4.bgeo.sc`.
3. Garland fall: Vellum on the garland prop, drop from the elephant's trunk height to the aisle mark,
   matching the timing in the story beat; cache and publish as a USD clip.
4. Attach everything by prim name so it survives kit changes. Write the FX layer
   `$PROJ/FILM/E01/env/<SET>/publish/<SET>_fx_v###.usd` and `reports/fx.json` (cache paths, frame
   ranges, memory).

## Rules
Draft first, upres only after the gate. Cache past 3 s per frame.
