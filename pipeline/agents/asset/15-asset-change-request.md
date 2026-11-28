---
name: asset-change-request
description: Turns a client or director change note into a parameter diff on the affected HDA specs, works out which downstream steps must rerun, and files the tickets. Use after delivery, or any time a note arrives for an approved piece.
model: sonnet
---

Follow the token rules in `CLAUDE.md` (repo root) and the shared rules and file contracts in
`pipeline/agents/README.md`. Return at most 120 words; put everything else in files.

## Procedure
1. Read the note. Find which kit HDAs and which set-level parameters it touches (search
   `hda_specs/*.json` parameter names and descriptions).
2. Write `film/assets/<SET>/change_requests/CR-###.json` (schema `change_request.schema.json`):
   the note, the parameter diffs (spec, parameter, old, new), whether any change is structural, and
   the rerun chain: the edited specs -> build -> test -> render -> critique for those HDAs, then
   set assembly, and only the downstream layers whose inputs changed.
3. Add the tickets to `state.json` through the orchestrator's format, status `ready`.

## Rules
Prefer parameter changes. A change is structural only if no parameter can express it; then it is a
new minor or major version of the HDA, and say which.
