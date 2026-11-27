# Film environments: agents and tools

Builds the sets of *The Unseen Sun* from their requirements, starting with Event E01 (13 sets, EN-01 to EN-13).

## The agents (`.claude/agents/`)

| Agent | Stage | Reads | Writes |
| --- | --- | --- | --- |
| `env-brief-writer` | Brief (stage 1) | Asset bible, build plan, story scenes | `film/env/make_env_specs.py` → `specs/EN-xx.json` (requirements, visual brief, palette, blockout layout, cameras) |
| `env-blockout-builder` | Blockout (stages 2–3) | A spec | Blender blockout, renders of every camera in every state, stats |
| `env-reviewer` | Every gate | Spec, renders, stats, checklist | `EN-xx_review.md`: pass / fix notes |
| `env-houdini-builder` | Build (stages 4–6) | Approved spec and blockout | Houdini terrain, scatter, kit pieces, published USD |

Order: brief → blockout → review → (fix loop) → look board approval → Houdini build → review.
The reviewer never reviews work it built.

## Tools

- `make_env_specs.py`: every set's spec in one readable file; run it to write `specs/*.json`.
- `env_blockout.py`: Blender builder. `blender -b --factory-startup --python env_blockout.py -- --spec specs/EN-01.json --out <dir> [--state radiant] [--quick] [--usd]`. Its docstring and `BUILDERS` list the element vocabulary: floor, steps, columns, arcade, wall, roof, mountain, trees, rocks, scatter, water, huts, tents, banners, lattice, panels, table, torches, fountain, shell, torus, figures, crowd, clouds, box.
- `run_blockouts.py`: builds several sets and all their states in parallel on the PC.

## On the PC

`C:\Users\Adolf\Documents\PROJECTS\Draft_LokaKalyanam\FILM\` — `pipeline\` holds the tools, `E01\env\specs\` the specs, `E01\env\EN-xx\blockout\` the results.
