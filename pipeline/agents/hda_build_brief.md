# HDA build brief (read this first, every HDA agent)

Token rules: follow `CLAUDE.md` (repo root). Script first; compact queries; at most two screenshots;
max 2 retries per step; reply in at most 120 words.

You build ONE kit HDA for the EN-01 court (Sudharma) end to end: spec -> build -> test -> release.
You play, in order, the roles in `pipeline/agents/asset/04-asset-spec-writer.md`,
`05-asset-hda-builder.md`, `06-asset-hda-tester.md` and `14-asset-publisher.md`; follow their rules
and the shared rules in `pipeline/agents/README.md`. `lk::pillar` 1.0 is the worked example:
spec `film/assets/EN-01/hda_specs/lk_pillar.json`, network `film/assets/EN-01/builds/lk_pillar_network.json`,
reports `film/assets/EN-01/reports/lk_pillar_*.json`. Repo: `/home/claude/sb` (branch `dev`).
Project drive on the user's PC: `C:/Users/Adolf/Documents/PROJECTS/Draft_LokaKalyanam` ($PROJ).
The blockout layout is `film/env/specs/EN-01.json` (Blender Z up; Houdini (x,y,z) = (Bx, Bz, -By)).

Houdini 22 is shared and single-session: another agent ran before you and another runs after you.
Start with `new_scene`; leave the scene saved; never touch files of other HDAs.

## Steps

1. **Spec.** Write `film/assets/EN-01/hda_specs/lk_<name>.json` (schema `hda_spec`; copy the shape of
   the pillar spec: parms with folders Shape/Detail/Material/State/Output, build steps, outputs,
   attributes, budget, 4-5 test sets incl. min and max, sha1 `hash`). Validate:
   `python3 pipeline/agents/validate.py hda_spec <file>`.
2. **Subnet + interface.** `new_scene`. `build_network(parent_path="/obj/lk_<name>_build", nodes=[{"type":"subnet","name":"lk_<name>"}])`.
   Then `create_spare_parameters` on the subnet ONCE PER FOLDER (folder_name Shape, Detail, Material, State, Output).
   Menus: `menu_items` as [value,label] pairs.
3. **Network.** Write the node list with a small Python script in `/home/claude/work/hda/` (keeps
   expressions consistent), print it, and pass it to ONE `build_network` inside the subnet. Every
   dimension is an hscript expression on the subnet parms: `{"expr": "ch(\"../width\")*0.5"}`.
   Dry-run first if you use a node type not listed below.
4. **Verify + look.** `verify_network(force_cook=True)`; `get_attrib_stats` on `OUT_render` (prim
   `name`, `material`; vertex `uv`, `N`). Then `set_current_network` on the subnet, `frame_all` with
   node_paths [the render output], `capture_screenshot` to
   `$PROJ/FILM/E01/env/EN-01/houdini/hda_src/tests/lk_<name>_default.png`, stage it with
   `device_stage_files` and Read it. Fix what looks wrong (max 2 rounds).
5. **HDA.** `create_hda(node_path=subnet, hda_file="$PROJ/FILM/E01/env/EN-01/houdini/hda_src/lk_<name>_work_v001.hda", type_name="lk::<name>::1.0", label="LK <Name>", version="1.0")`.
   `get_hda_info`; if State is not before Output, `edit_hda_interface` op `{"op":"move","name":"State","before":"Output"}`.
   Add a `help` tooltip to every parm and `disable_when` where a toggle/menu makes a parm irrelevant (one call).
6. **Test.** For each spec test set: `set_parameters` on the HDA node, `verify_network(force_cook=True)`,
   `get_attrib_stats` with node_paths [OUT_render, proxy out, collision out] for P bounds, and prim
   `name` unique. Check: no errors, polys within budget, min y = 0 and x/z centred (unless the spec
   says the pivot is elsewhere, e.g. a curve-driven run starts at origin), required attributes.
   Reset to defaults, `update_hda`, `save_scene` to `.../hda_src/lk_<name>_work_v001.hip`.
7. **Release.** `device_stage_files` the work .hda and the default screenshot; `cp` them to
   `/mnt/user-data/outputs/templates/lk_<name>/` as `lk_<name>_1.0.hda` / `lk_<name>_1.0.png`;
   `device_commit_files` to `$PROJ/templates/houdini/hda/<category>/lk_<name>_1.0.hda` and
   `$PROJ/templates/houdini/thumbnails/lk_<name>_1.0.png`. Never overwrite an existing release.
   Then `new_scene`, `install_hda` from the templates path, build one instance at defaults in
   `/obj/<name>_check` and confirm it cooks without errors.
8. **Index + records.** Add your row to `templates/houdini/README.md` in the repo, copy it to
   `/mnt/user-data/outputs/templates/README.md`, commit it to `$PROJ/templates/houdini/README.md`
   (force=true). Write `film/assets/EN-01/reports/lk_<name>_build.json` and `_test.json` (validate
   `test_report`). In `film/assets/EN-01/state.json` set the item to status `in_review`, version `1.0`,
   pass 1, notes; append lines to `film/assets/EN-01/log.md`. Validate `state`.
   `git pull --rebase -q origin dev`, commit (message ends with the two trailer lines below), push.

       Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
       Claude-Session: https://claude.ai/code/session_01AyM7J52EMcNgJUZ2WBD8mk

9. **Return** at most 120 words: done or not, polys at defaults, test sets passed, released path,
   known issues. No other text.

## Known gotchas (learned on lk::pillar)

- No Python, HScript or VEX wrangles in this setup. Nodes only. `log_status` is fine.
- `attribcreate::2.0` string attribute: `type1` = `"index"` (label "String"), value in `string1`;
  class tokens `primitive` / `detail` / `point`. Only `*1` parms validate: use one attribcreate per attribute.
- A spare parm named `state` fails; use `story_state`.
- `switch` SOP parm `input`; an empty branch = `add` SOP with `points: 0`.
- `name` SOP: `numnames:1, group1:"", name1:"<part>"`. `copytopoints::2.0` with `pack:0`.
- `polybevel::3.0` parm `offset`; `normal` parm `cuspangle`; `uvunwrap` parm `scale:"none"` (world-size UVs);
  `attribrandomize` `class:"primitive"`, `min/max` are 4-vectors; `bound` for collision boxes;
  `output` SOP `outputidx` 0/1/2; `line` parms origin/dir/dist/points; `tube` cols/rad/height/cap;
  `sphere` type `polymesh` rows/cols. `sweep::2.0` and `polyextrude::2.0`: read `get_node_card` first.
- `create_spare_parameters` folders come out named shape, shape_1...; that is fine.
- Screenshots: always `frame_all` on the output node first or the capture is blank.
- `device_stage_files` copies take a second to land: `sleep 2` before reading.

## Shared conventions for every kit HDA

- Outputs 0 render, 1 proxy (a few dozen polys, simple bounds shape), 2 collision (`bound` box(es)).
- Prim attributes: `name` = part name, `material` (marble, sandstone, gold, crystal, teak, silk, water,
  foliage, bark, flower, bronze), `variation` (seed). Detail attributes: `lod` (Output/Detail Level),
  `state` (State/story_state: 0 radiant, 1 drained). Vertex `uv` (uvunwrap) and `N` (normal, cusp 40).
- Bevel block parts behind a `bevel` toggle. Budget default 8000 render polys unless stated.
- Indian temple-hall vocabulary only. No Greek/Roman orders, pediments, domes on drums, Mughal arches.
- Released HDAs you may use as inputs: `$PROJ/templates/houdini/hda/<category>/*.hda` (`install_hda`).

## Per-HDA design notes (from the EN-01 plan's kit table)

- **lk::beam_cornice** (architecture): lintel beam box + kapota cornice (a curved drip moulding: sweep a
  profile curve along the length, or stacked bevelled boxes stepping out) + a row of kudu ornaments
  (small horseshoe-shaped arches: half-torus on a block) copied along the front. Parms: length, beam
  height/depth, cornice projection, kudu count, kudu size, ends capped. Pivot: centre of the length at y=0.
- **lk::ceiling_bay** (architecture): corbelled "lantern" ceiling for one bay seen from below: 3-6
  square frames stepping inward and up, each rotated 45 deg from the last, closed by a lotus medallion
  (petal rings: a flattened, pointed petal copied around 1-4 circles). Parms: bay width, depth, step count,
  step height, petal rings, petals per ring, medallion drop. Pivot: bay centre at y=0, built upward.
- **lk::plinth** (architecture): moulded stepped platform (adhishthana) on a rectangular footprint:
  tiers of mouldings (flat band, rounded kumuda torus band, recessed band) stacked; parms width, depth,
  tier count, tier heights, moulding projection, top surface on/off. Used for the hall base and dais.
- **lk::stairs** (architecture): straight flight; step count/rise/run/width; hasti-hasta balustrades
  (elephant-trunk side walls: a sweep along an inward-curling curve that rolls into a volute at the
  bottom); balustrade toggle. Pivot: bottom front centre at y=0, stairs climb toward -Z.
- **lk::throne_canopy** (props): throne for one or two (seat block, back, arms, two cushions), lion-foot
  legs as simple stacked shapes, under a canopy: four posts + stepped pyramidal roof tiers + kalasha
  finial (stacked spheres/cones). Parms: seat width, seats (1/2), canopy height, tier count, finial type,
  cushions on/off. Materials gold + silk.
- **lk::relief_screen** (architecture): back screen as a grid of framed panels; each panel a subdivided
  grid displaced by noise as a relief placeholder, with prim int `panel_id` for a later displacement map.
  Parms: columns, rows, panel width/height, frame width/depth, relief depth, noise seed.
- **lk::torana** (architecture): gateway: two posts on bases + arched beam (sweep along an arc or
  ogee curve) + makara terminals at both ends (stylised: a curled tube + head block). Parms: clear width
  (default 8), clear height (default 6.5, Airavata with rider), post size, arch rise, makara on/off.
- **lk::pool_channel** (nature): lotus pool. Mode menu: rectangular channel (length, width) or round
  basin (radius). Stepped edges down (steps count, step depth), stone coping, a water surface prim
  named `water` (material water) whose level depends on story_state (radiant: brim, drained: low), and
  lotus pads scattered on the water (flat discs) when radiant. Pivot: centre at coping top y=0? NO: keep
  y=0 at the floor level the coping sits on.
- **lk::floor_inlay** (architecture): floor tiles as bevelled thin boxes on a grid with gap; a gold
  aisle inlay band (aisle width) with a repeating chevron or lotus-lozenge pattern; prim float `wear`
  random per tile (used by drained shading). Parms: width, depth, tile size, gap, aisle width,
  pattern menu, bevel. Pivot: centre, top surface at y=0.
- **lk::jali** (architecture): pierced screen panel: grid -> polyextrude inset of each face -> delete the
  inner faces -> polyextrude thickness. Pattern menu: square, diamond (grid rotated 45 inside a frame),
  hex. Parms: width, height, cell size, bar width, thickness, frame width, material stone/teak.
  Reused in EN-13.
- **lk::yali_bracket** (architecture): procedural PLACEHOLDER until sculpts exist: a rearing
  lion-like yali on a bracket arm, built from simple primitives (arm block, haunch, torso cylinder,
  head block with snout, curled tail sweep), mirrored option. Add an optional "sculpt override":
  toggle + string parm with an `object_merge` path, so a sculpt can replace the placeholder later.
  Parms: length, height, pose (0-1 rear angle), mane rings, mirror. Attaches at the pillar's
  `yali_mount` arm end (pivot at the attach face, +X outward).
- **lk::planter_tree** (nature): stone planter + procedural tree. Species menu: kalpavriksha (broad
  dome canopy, hanging garland-like streamers), asoka (tall narrow columnar), flowering (round, many
  blossoms). Trunk via line + sweep with taper; 4-10 branches via copytopoints on points along the trunk;
  canopy clusters as spheres + `mountain::2.0` noise; blossoms as small spheres scattered on the canopy
  (`name` blossom, material flower) when story_state is radiant, bare branches (canopy off) when drained.
  Parms: species, height, canopy size, branch count, bloom amount, planter size, seed. Budget 15000.
- **lk::dressing** (props): one prop per instance, prop menu: deepa_stambha (lamp pillar: shaft + 3-5
  tiers of lamp rings + top bowl), garland (swag: sweep a circle along a catenary curve between two
  points; length and sag parms; flower beads copied along it), banner (pole + cloth plane with a slight
  wave from a mountain noise), cushion (bevelled rounded box). Garland state menu fresh / wilted (more
  sag, drooped) / fallen (lying as a loose loop on the floor, y>=0). Parms per type with disable_when.
- **lk::arcade** (architecture): a run of bays along +Z from the origin: bay count, spacing; places
  released `lk::pillar` (install from templates) at each bay line, `lk::beam_cornice` spanning between
  pillars, `lk::ceiling_bay` in each bay behind; pillar preset menu inner/outer (inner: height 8,
  flower bracket, crystal/gold; outer: height 11.5, yali_mount, stone/stone); open-bay list string to skip
  pillars; mirror for the other side. Forward story_state/detail/seed to the children with expressions.
- **lk::set_sudharma** (sets): builds the whole court from parameters matching the blockout spec
  (`film/env/specs/EN-01.json`): `lk::floor_inlay` 64 x 90, `lk::arcade` inner rows at x = +-12
  (12 bays, 6 m) and outer rows at x = +-24 (9 bays, 8.25 m), `lk::plinth` + `lk::stairs` dais and steps,
  `lk::throne_canopy` at z = -38 (Houdini), `lk::relief_screen` at z = -44, `lk::pool_channel` round
  basins at (+-7, 0, 8) and channels beside the aisle, `lk::torana` at the entrance z = +44,
  `lk::planter_tree` between outer bays (kalpavriksha behind the throne), `lk::dressing` lamps and
  garlands. One story_state and one detail parm fanned out to every child. Prim `name` becomes
  `/EN_01/<group>/<element>/<part>` (name SOP with a prefix expression or attribstringedit). Also build
  `/stage` sopimport + usd_rop writing `$PROJ/FILM/E01/env/EN-01/publish/EN-01_set_v001.usd`, save
  `$PROJ/FILM/E01/env/EN-01/houdini/EN-01_asset_v001.hip`, and render it.
