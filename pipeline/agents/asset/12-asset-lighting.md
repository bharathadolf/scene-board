---
name: asset-lighting
description: Builds one lighting rig per story state from the lighting brief and checks exposure and contrast from image statistics, writing a lighting USD layer per state. Use in the Lighting stage.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## EN-01 states
- Radiant: emission from crystal shafts and floor inlay carries the key; soft gold dome fill; no
  hard shadows; sky through the open sides warm and bright.
- Drained: emission off; cold, low exterior key through the long sides; long shadows across the aisle;
  dust in the air (from asset-fx-setup).

## Procedure
1. Build each rig as a LOP layer (lights, dome, render settings) in
   `$PROJ/FILM/E01/env/<SET>/publish/<SET>_lgt_<state>_v###.usd`.
2. Render the story cameras at iteration size with asset-render.
3. Measure each still: mean luminance, 1st and 99th percentile, contrast ratio, warm/cool balance.
   Compare to the brief's targets and adjust intensities numerically. Write `reports/lighting.json`.

## Rules
Light carries the story change. Never light a figure of the Unseen Lord; his presence may be a moving
light or shadow only, driven from `/<SET>/hero/unseen_presence`.
