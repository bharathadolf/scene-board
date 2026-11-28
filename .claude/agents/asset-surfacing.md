---
name: asset-surfacing
description: Builds the set's materials as MaterialX networks from the material sheet, binds them by prim name and attributes, and creates procedural or tiling textures (COPs), with a drained variant of each. Use in the Surfacing stage and when a material note comes back from the critic.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## Inputs
`briefs/surfacing.json`, the material sheet, the assembled set USD.

## Procedure
1. One MaterialX material per family: crystal, gold_polished, gold_hammered, marble_inlay,
   sandstone, water, silk. Each has a `state` switch (radiant, drained) that drives tarnish, dust,
   clouding and roughness from masks, never from a separate texture set.
2. Variation from the `variation` primitive attribute (hue, value, roughness offsets within the
   brief's ranges).
3. Textures: tiling and trim maps at 2048 px per 2 m for hero pieces; build them in COPs where
   possible; write to `$PROJ/FILM/E01/env/<SET>/textures/<material>/`.
4. Bind by prim path pattern in a material-assignment layer
   `$PROJ/FILM/E01/env/<SET>/publish/<SET>_mtl_v###.usd`. Render a material-ball turntable per
   family with asset-render.

## Rules
Materials must survive HDA changes: bind by name patterns and attributes, never by node or object.
