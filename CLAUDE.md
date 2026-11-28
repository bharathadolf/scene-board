# CLAUDE.md: The Unseen Sun (Loka Kalyanam)

Read once per session. Keep this file short: it is loaded every time.

## Project facts
- Film: *The Unseen Sun*. Rukmini is the protagonist. The Unseen Lord (Krishna) is never shown with a
  face or full body: only light, shadow, a moving object, or the empty prim `/<SET>/hero/unseen_presence`.
- Repo: this one, branch `dev`. Project drive (PC): `C:\Users\Adolf\Documents\PROJECTS\Draft_LokaKalyanam` (`$PROJ`).
- Sets: `film/env/specs/EN-xx.json` (Blender Z up, metres). Houdini (x, y, z) = Blender (x, z, -y).
- Asset state per set: `film/assets/<SET>/state.json` (read this first, not the docs). Log: `.../log.md`.
- Agents: `pipeline/agents/` (README = shared rules and contracts; `asset/` = definitions; run
  `python pipeline/agents/sync_agents.py` after editing). Houdini build rules and gotchas:
  `pipeline/agents/hda_build_brief.md`. Released HDAs: `$PROJ/templates/houdini/hda/<category>/`.
- CI ("build and test") fails if `dist/scene_board.html` is stale: after changing anything under `data/`,
  `story/` or `src/`, run `npm run build` and commit `dist/` with the change.
- EN-01 design: Indian temple-hall vocabulary only; no Greek/Roman orders, pediments, domes on drums,
  Mughal arches. Story sources and open questions: the EN-01 plan doc (claude.ai artifact
  WUqGrgT1diQXx7M68BF4bE). The garland scene's setting (court vs road vs Nandana) is still undecided.

## Token rules (follow every session, every agent)

Session
- One task per session. Do not carry a finished task's context into a new one.
- Connect only the tools the task needs (a Houdini build needs Houdini + the PC bridge, not Docs/Chrome/web).
- Check `state.json` and the open decisions before building. If a decision the work depends on is open,
  ask once, briefly, before spending on the build.
- Replies: short. Results go to files; the reply names the files and the one or two things to look at.
- Use the cheapest model that can do the step: routine build/check/publish = Sonnet or Haiku;
  design, briefs, visual critique = the larger model.

Agents
- Prefer a script over an agent for any deterministic step.
- Few agents, bigger tickets. Point to `pipeline/agents/hda_build_brief.md`; never paste it.
- Agent returns at most 120 words; everything else is written to files.
- Numbers before pictures: counts, bounds, errors first; at most one or two 512 px screenshots, at the end.
- Stop rules: max 2 retries per step, max `max_auto_passes` loop passes, then report instead of looping.
- Skip work whose spec `hash` is unchanged since the last build/render.
- Run agents one at a time when they share Houdini or Blender.

Context and knowledge
- Store facts as structured JSON (specs, state, reports), not prose. Query them; do not re-read folders.
- Read only the part of a file you need (offset/limit, grep, `tail` of logs on failure only).
- Internal plans live as repo markdown. Use Claude Docs (with diagrams) only for finished, shared documents;
  edit only the section that changes.
- Research once; save sources in the repo next to the work; use standard search unless it fails.
- Do not add MCP servers that do not fit the work (each one costs tokens every turn).

Houdini / HDAs
- Design lock (concept, references, callouts) before any HDA build.
- HDAs do layout and repetition; hero pieces are modelled, sculpted or bought and placed by the HDA.
- With the Python tool enabled (`FXHOUDINIMCP_TOOLS_ALLOW=execute_python,set_hda_section_content`),
  build and test an HDA with one script that returns a three-line summary; keep the script in the repo
  so variations run in Houdini without Claude. Without it, one `build_network` per network level.
- Prefer compact queries (`get_attrib_stats`, `get_geometry_info`) over full `verify_network` dumps;
  `force_cook` only when checking a change.
- Client changes are parameter edits, never rebuilds.

Scripts
- Every repeatable step is a script in the repo; it prints one summary line and writes full logs to a file.
- Validate inputs before calling Houdini or Blender (schemas: `pipeline/agents/validate.py`; reject empty
  or zero-polygon files).
- Run batch jobs headless in Houdini/Blender, not through chat.

Measure
- At the end of a session, ask for the token usage breakdown; note cost per HDA or per set in the set's
  `log.md` so methods can be compared.
