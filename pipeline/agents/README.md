# Asset-phase agents

Fifteen agents that take an environment from its blockout to a published, look-developed asset,
built from procedural HDAs. EN-01 (Indra's court, Sudharma) is the first set through them.
The plan they follow is the doc *EN-01 Indra's Court (Sudharma) — Procedural Asset Plan*.

    pipeline/agents/
      README.md          this file: roster, loop, shared rules, file contracts
      asset/             one agent definition per file (Claude Code sub-agent format)
      contracts/         JSON schemas for every file the agents hand each other
      sync_agents.py     copies asset/*.md into .claude/agents/ so Claude Code can call them

Run `python pipeline/agents/sync_agents.py` after editing any agent. The copies in
`.claude/agents/` are generated; edit only the files here.

## Roster

| # | Agent | Model | Job |
|---|-------|-------|-----|
| 1 | asset-orchestrator | haiku | Reads `state.json`, picks the next ticket, hands it to one agent, records the result |
| 2 | asset-brief-writer | opus | Plan + texts + director notes -> one brief per department (`briefs/*.json`) |
| 3 | asset-concept-prompter | opus | Briefs -> image prompts and paint-over requests; picks -> `design_spec.json` |
| 4 | asset-spec-writer | opus | Callouts + design spec -> one HDA parameter spec per kit piece (`hda_specs/*.json`) |
| 5 | asset-hda-builder | sonnet | HDA spec -> HDA network in Houdini via the Houdini MCP -> working `.hda` |
| 6 | asset-hda-tester | haiku | Parameter sweeps, cook/budget/pivot/name/UV checks -> `reports/<hda>_test.json` |
| 7 | asset-set-assembler | sonnet | `lk::set_sudharma` from the layout, both states -> `EN-01_asset_v###.hip` |
| 8 | asset-surfacing | sonnet | Material sheet -> MaterialX by attribute, COP textures -> material layer |
| 9 | asset-render | haiku | Low-res turntables and story-camera stills; full res only at gates |
| 10 | asset-visual-critic | opus | Stills vs key paintings + checklist -> `critique.json` with parameter diffs |
| 11 | asset-dressing | sonnet | Garlands, lamps, banners, cushions by rule -> dressing layer |
| 12 | asset-lighting | sonnet | Radiant / drained rigs from the lighting brief; exposure from image stats |
| 13 | asset-fx-setup | sonnet | Pools, fountains, petals, dust, garland fall; attached by prim name |
| 14 | asset-publisher | haiku | HDA release to `templates/`, thumbnails, README, USD layers, git commit |
| 15 | asset-change-request | sonnet | Client note -> parameter diff -> rerun only the affected chain |

## The loop

    brief -> spec -> build -> test -> render -> critique --(meets brief?)--> human gate -> publish
                       ^                                      | no
                       +------------ parameter diff ----------+

The orchestrator stops the loop at a human gate when every checklist item passes or after
`max_auto_passes` (default 6) passes, whichever comes first, and leaves a contact sheet and
the critique history for the reviewer. Gates G1..G5 are in the plan; only a person passes them.

## Where things live

| What | Path |
|------|------|
| Small JSON the agents exchange (state, briefs, specs, reports, critiques) | `film/assets/<SET>/` in this repo |
| Working Houdini files | `FILM/E01/env/<SET>/houdini/` and `.../houdini/hda_src/` on the project drive |
| Released HDAs | `templates/houdini/hda/<category>/lk_<name>_<major>.<minor>.hda` |
| HDA thumbnails, presets, index | `templates/houdini/thumbnails/`, `templates/houdini/presets/`, `templates/houdini/README.md` |
| USD layers | `FILM/E01/env/<SET>/publish/` |

The project drive is `C:\Users\Adolf\Documents\PROJECTS\Draft_LokaKalyanam` (written `$PROJ` below).

## Token rules (agents)

The full list is in `CLAUDE.md` at the repo root; it applies to every agent. In short:

- Script first: if a step is deterministic, run or write a script instead of reasoning through it.
- Read the brief by path, read only the parts you need, and keep tool use narrow.
- Numbers before pictures; at most two 512 px screenshots per ticket, at the end.
- Max 2 retries per step and `max_auto_passes` loop passes; then report the blocker and stop.
- Skip anything whose spec `hash` is unchanged since its last build or render.
- Return at most 120 words; write results, logs and numbers to the files the ticket names.
- One agent at a time on a shared Houdini or Blender session.
- Record the ticket's token use in `film/assets/<SET>/log.md` when the orchestrator reports it.

## Shared rules (every agent)

1. **One ticket, one job.** Do only what the ticket names, write only the outputs it names, then stop
   and return a one-paragraph result plus the output paths. Never take the next ticket yourself.
2. **Files, not pastes.** Pass JSON and file paths. Never paste a scene dump, a whole network or a
   whole image description into a ticket or a report.
3. **Numbers before pictures.** Check cook errors, counts, bounds and attribute stats first. Look at
   images only after the numbers pass, and at most three 512 px stills per critique.
4. **Diffs, not rewrites.** After the first build, change HDA parameters, not nodes. Report what
   changed since the last pass, not the whole state.
5. **Cache by hash.** Every spec carries a `hash`. If an output for that hash exists, reuse it.
6. **Houdini through the Houdini MCP only.** Read `get_workflow_guide("discipline")` once per session.
   One `build_network` per network, `verify_network` after every change, never move nodes. Python and
   HScript are not available in this setup: do not try to reach them another way. If a step needs a
   tool that is missing, stop and write the missing operation into the report.
7. **Units and axes.** Metres, Houdini Y up, piece pivot at base centre, front faces +Z.
   Blender (x, y, z) = Houdini (x, -z, y).
8. **Story laws.** Rukmini is the protagonist. The Unseen Lord is never modelled, placed or lit as a
   figure: his presence is light, shadow or a moving object only, marked with an empty prim
   `/<SET>/hero/unseen_presence`.
9. **Design laws for EN-01.** Indian temple-hall vocabulary only (mandapa, composite pillars, yali,
   corbelled lotus ceilings, torana, jali). No Greek or Roman forms, no Mughal arches or domes.
   External reference renders set finish level only, never style.
10. **Versions only go up.** Never overwrite a released file. Working files are `_v###`; HDAs are
    `<major>.<minor>` (minor = same results with new options, major = results change).

## File contracts

Every exchanged file has a schema in `contracts/`. An agent validates its output against the schema
before it reports done; the orchestrator rejects a result whose file does not validate.

| File | Schema | Written by | Read by |
|------|--------|------------|---------|
| `state.json` | `state.schema.json` | orchestrator | all |
| ticket (inside `state.json`) | `ticket.schema.json` | orchestrator | the assigned agent |
| `briefs/<dept>.json` | `brief.schema.json` | brief-writer | the department's agent |
| `hda_specs/<hda>.json` | `hda_spec.schema.json` | spec-writer, change-request | hda-builder, hda-tester |
| `reports/<hda>_test.json` | `test_report.schema.json` | hda-tester | orchestrator, critic |
| `critique/<target>_pass<NN>.json` | `critique.schema.json` | visual-critic | orchestrator, spec-writer |
| `change_requests/CR-###.json` | `change_request.schema.json` | change-request | orchestrator |
