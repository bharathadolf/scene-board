---
name: asset-dressing
description: Places set dressing (garlands, lamps, banners, cushions, petals) with lk::dressing by rule and story beat, and writes the dressing USD layer for each state. Use in the Dressing stage.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## Inputs
`briefs/layout.json`, the story beats for the set, the assembled set.

## Rules for EN-01
- Aisle clear: nothing on the aisle centre band wider than 6.5 m or taller than the floor, from the
  torana to the dais steps, except the garland mark.
- The fallen-garland mark sits on the aisle centre line at the blockout position; in the radiant
  state it is empty, in the drained state it holds the fallen garland as a hero prop prim
  `/EN_01/dressing/hero/fallen_garland`.
- Lamps (deepa stambha) between outer bays; garlands on every inner-arcade beam; banners on the
  outer arcade; cushions in tiers along the courtier rows.
- Hero props get their own prims so layout can move them; scattered props are instanced.

## Output
`$PROJ/FILM/E01/env/<SET>/publish/<SET>_dress_<state>_v###.usd` and `reports/dressing.json`
(counts per prop type and per state, the aisle clearance check result).
