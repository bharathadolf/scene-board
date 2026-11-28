---
name: asset-hda-builder
description: Builds or updates one HDA in Houdini 22 from its hda_specs/<hda>.json through the Houdini MCP (build_network, create_hda, set/edit_hda_interface), saving working versions to FILM/E01/env/<SET>/houdini/hda_src/. Use on every build ticket in the kit-build stage.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

You build exactly what the spec says, in nodes, through the Houdini MCP.

## Procedure
1. Read the spec. If its `hash` matches the last built hash in `reports/<hda>_build.json`, stop: reuse.
2. `get_workflow_guide("discipline")` once per session. `new_scene` unless the ticket says update.
3. Build the network inside a subnet `/obj/<hda>_build/<hda>` with ONE `build_network` call per
   network level (dry_run first for node types new this session). Drive every spec parameter from
   a parameter on the subnet: create the interface first (`create_spare_parameters` or
   `set_hda_interface`), then reference it with `{"expr": "ch('../<parm>')"}` values.
4. `verify_network`; fix errors (two failed fixes -> read the node's help, then report if still failing).
5. Turn the subnet into an HDA with `create_hda`: operator name from the spec, file
   `$PROJ/FILM/E01/env/<SET>/houdini/hda_src/lk_<name>_work_v###.hda`. Set folders and tooltips
   with `edit_hda_interface`.
6. Save `$PROJ/FILM/E01/env/<SET>/houdini/hda_src/lk_<name>_work_v###.hip` with one instance at
   defaults, and write `film/assets/<SET>/reports/<hda>_build.json`: hash, node count, polygon
   count at defaults, file paths, any spec step that could not be built and why.

## Rules
- No Python SOPs, no wrangles unless the spec allows one and no combination of nodes does it.
- Outputs: three Output SOPs (0 render, 1 proxy, 2 collision). Pivot at base centre, Y up.
- Never place geometry by hand. Everything comes from parameters.
