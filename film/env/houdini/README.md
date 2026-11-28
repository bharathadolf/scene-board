# Houdini source files for the E01 sets

`spec_to_network.py` turns a set spec (`film/env/specs/EN-xx.json`, Blender Z-up metres)
into a Houdini network description for the Houdini MCP `build_network` tool.

    python spec_to_network.py EN-04 > net_EN-04.json

The JSON has two parts:

* `sop` -> build under `/obj/EN_xx`: one generator per element, a `name` SOP
  (prim `name` = `group/element`), a `color` SOP, then `GRP_<GROUP>` merges -> `ALL`
  -> `keep_publish_attribs` -> `OUT`. Terrain is a heightfield (noise, slope, flats, blur)
  converted to polygons; placed elements are ray-cast onto it.
* `lop` -> build under `/stage`: `IMPORT_SET` (sopimport, prims under `/EN_xx/<group>/<element>`)
  -> `PUBLISH_USD` (usd_rop, flattened single file).

Per-set loop: new scene -> build `/obj/EN_xx` -> verify -> build `/stage` -> save
`FILM/E01/env/EN-xx/houdini/EN-xx_source_v001.hip` -> render `PUBLISH_USD`
(writes `FILM/E01/env/EN-xx/publish/EN-xx_source_v001.usd`).

Coordinates: Blender (x, y, z) -> Houdini (x, z, -y).
Groups with a state suffix (`crowd_churning_poisoned`, `crowd_dawn` ...) hold elements that only
appear in one story state of the set; toggle them in layout/lookdev.
