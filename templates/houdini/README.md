# LokaKalyanam HDA templates

Released procedural kit HDAs for *The Unseen Sun*. Point Houdini at them by adding this folder to
`HOUDINI_OTLSCAN_PATH`, for example in `houdini.env`:

    HOUDINI_OTLSCAN_PATH = "C:/Users/Adolf/Documents/PROJECTS/Draft_LokaKalyanam/templates/houdini/hda/*;&"

Rules (see the EN-01 asset plan and `pipeline/agents/README.md` in the repo):

- Operator type `lk::<name>::<major>.<minor>`; file `hda/<category>/lk_<name>_<major>.<minor>.hda`.
- Released files are never overwritten. Minor = new options, same results. Major = results change.
- Working versions live with the set in `FILM/E01/env/<SET>/houdini/hda_src/`, never here.
- Every HDA: metres, Y up, pivot at base centre; outputs 0 render, 1 proxy, 2 collision;
  prim `name`, `material`, `variation`; detail `lod`, `state`.

## Index

| HDA | Version | Category | Builds | Used in | Thumbnail | Released |
|-----|---------|----------|--------|---------|-----------|----------|
| `lk::pillar` | 1.0 | architecture | Composite temple pillar: moulded plinth, square base, octagonal and 16-sided shaft, bands, kumbha capital, abacus, flower bracket or yali mount arm | EN-01 (planned: EN-12, EN-13, EN-06) | `thumbnails/lk_pillar_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::beam_cornice` | 1.0 | architecture | Lintel beam with stepped kapota cornice and a row of kudu horseshoe-arch ornaments along the front (+Z) | EN-01 (arcade) | `thumbnails/lk_beam_cornice_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::ceiling_bay` | 1.0 | architecture | Corbelled lantern ceiling for one bay seen from below: 3-6 square frames stepping inward and up, each rotated 45 degrees, sealed by a slab and a hanging lotus medallion | EN-01 (arcade) | `thumbnails/lk_ceiling_bay_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::plinth` | 1.0 | architecture | Moulded stepped platform (adhishthana): up to four tiers of flat band, rounded kumuda band, recessed kantha band and flat cap, with an optional thin top slab | EN-01 (hall base, dais) | `thumbnails/lk_plinth_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::stairs` | 1.0 | architecture | Straight flight of solid steps with optional hasti-hasta balustrades (sloped side walls ending in a volute curl) and top finial blocks; climbs toward -Z from the bottom front centre | EN-01 (dais, entrance steps) | `thumbnails/lk_stairs_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::floor_inlay` | 1.0 | architecture | Hall floor: square thin tiles with joint gaps either side of a gold aisle band with chevron or lozenge motif; per-tile `wear` float; switches to one mesh of flat quads on large floors | EN-01 (hall floor) | `thumbnails/lk_floor_inlay_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::jali` | 1.0 | architecture | Pierced screen panel: solid frame around a field of square, diamond or hex openings, stone or teak; stands on y=0 in the XY plane | EN-01 (planned: EN-13) | `thumbnails/lk_jali_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::torana` | 1.0 | architecture | Ceremonial gateway in the XY plane: two posts on bases with capitals, tie beam, circular-segment arched beam, makara curl-and-head terminals at both arch ends and an apex finial; clear opening 8 x 6.5 m by default | EN-01 (entrance z = +44) | `thumbnails/lk_torana_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::pool_channel` | 1.0 | nature | Lotus pool: rectangular channel or round basin sunk below y=0 with stepped edges, stone coping, a `water` surface whose level follows story state, and flat lotus pads when radiant | EN-01 (basins at (+-7, 0, 8), channels beside the aisle) | `thumbnails/lk_pool_channel_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::throne_canopy` | 1.0 | props | Throne for one or two seats on lion-foot legs with back, crest, arms and cushions, under a four-post canopy with 1-5 stepped pyramidal roof tiers and a kalasha, spire or no finial; pivot at throne footprint centre, faces +Z | EN-01 (throne at z = -38) | `thumbnails/lk_throne_canopy_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::relief_screen` | 1.0 | architecture | Back screen as a grid of framed panels (default 6 x 2 panels, 60 x 16 x 1.2 m): bevelled frame bars, each panel a recessed subdivided grid with noise relief placeholder and prim int `panel_id` (frame = -1) for a later displacement map; stands on y=0 in the XY plane | EN-01 (back screen at z = -44) | `thumbnails/lk_relief_screen_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::yali_bracket` | 1.0 | architecture | Placeholder yali bracket for the outer-pillar yali_mount arm: arm block with a rearing lion-like yali (haunch, tilted torso, head and snout blocks, legs, mane rings, curled tail); mirror and sculpt-override (object_merge) options; pivot at the arm attach face, +X outward | EN-01 (outer arcade) | `thumbnails/lk_yali_bracket_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::planter_tree` | 1.0 | nature | Stone planter with a procedural tree: kalpavriksha (broad dome, hanging streamers), asoka (tall narrow) or flowering (round, blossoms); tapered trunk, 4-10 branches, noisy sphere canopy clusters, blossoms when radiant, bare branches when drained | EN-01 (between outer bays, kalpavriksha behind the throne) | `thumbnails/lk_planter_tree_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::dressing` | 1.0 | props | One hall prop per instance: deepa stambha lamp pillar (1-5 lamp rings), marigold garland (fresh, wilted or fallen as a loose loop on the floor, the EN-01 hero state), pole banner with waved cloth, or rounded cushion with tassels; pivot at prop centre, y = 0 | EN-01 (lamps, garlands, Airavata scene) | `thumbnails/lk_dressing_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::arcade` | 1.0 | architecture | Run of bays along +Z built from released kit HDAs: pillars at each bay line, beams between them on the abacus tops, ceiling bays on the beams behind the row; inner or outer pillar preset (outer adds yali brackets on the arm ends), open-pillar list, mirrored second row | EN-01 (inner rows x = +-12, outer rows x = +-24) | `thumbnails/lk_arcade_1.0.png` | 28 Nov 2026, pre-G2 |
| `lk::set_sudharma` | 1.0 | sets | Whole EN-01 court from the blockout layout: floor, four arcade rows, dais and steps, throne, back screen, fountains, aisle channels, torana, trees, lamps, fallen garland (drained); per-part build toggles | EN-01 (set) | `thumbnails/lk_set_sudharma_1.0.png` | 28 Nov 2026, pre-G2 |
