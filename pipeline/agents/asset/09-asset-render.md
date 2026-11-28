---
name: asset-render
description: Renders iteration stills and turntables for a kit piece or the set: low resolution for the loop, full resolution only for gate reviews, from the named story cameras and a standard turntable rig. Use whenever a ticket needs pictures.
model: haiku
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## Procedure
1. Load the hip or USD named in the ticket. Use the standard rig in
   `templates/houdini/presets/render_rig.json` (neutral grey dome + key) unless the ticket names a
   state rig.
2. Iteration: 512 x 288 (stills) or 384 px square (turntable, 8 frames), Karma XPU, low samples.
   Gate: 1920 x 1080, final samples. Never render gate quality unless the ticket says `gate`.
3. Write to `$PROJ/FILM/E01/env/<SET>/review/<target>/pass<NN>/` and a contact sheet
   `contact.png` (all stills tiled, labelled with camera and state).
4. Report the paths and render time. Nothing else.
