# Growing the benchmark to every environment in the film

EN-01 is one set out of 13 in E01, and later episodes add more. Today the board's rules for EN-01 are written into `app.js`: the prompts (`P`), the set context (`CTX`), the type rules (`TDEF`) and the story checks (`SC`). To cover the whole film, those rules have to move out of the code and into data, and the benchmark has to start measuring itself. The phases below are ordered by what gives the most value first.

## Phase 1: one board for every set (data, not code)

**Goal: any set's board can be generated from files, with no code edits.**

- **One board pack per set.** A pack is a JSON file such as `film/env/boards/EN-04.json` that holds:
  - `set`, `episode` and `states` (for example `still_glass`, `churning`, `poisoned` and `dawn` for EN-04);
  - `context`: what the texts say, the film's choices, the requirements, and the avoid list;
  - `sources`: text, chapter and URL;
  - `shots`: id, title, type, `why`, the `v001` prompt, and the story checks.
- **Generate the packs.** The packs come from `film/env/specs/EN-xx.json` (already in the repo) plus `E01_midjourney_prompts.md`. A script makes the first draft, and an art director edits it.
- **Make the board read its pack.** `app.js` reads the pack, so `P`, `CTX` and `SC` come from it. The same page then serves every set, picked with `?set=EN-04`, or with `#en-04` on the hosted board.
- **Story law as studio rules.** Rules that hold for the whole film live in one studio-level pack that every set inherits. For example: the Unseen Lord is never shown; Rukmiṇī is the protagonist; Indian temple vocabulary only.

## Phase 2: richer rule layers

The rules stack the same way as now, with more layers in between:

```
Film rules
  └─ Episode rules (e.g. E01: Churning palette)
       └─ Set rules (EN-04: white sand, milk sea, no tropical look)
            └─ State rules (poisoned: black tideline, green-black sky)
                 └─ Image-type rules (key view / callout / detail / turnaround / texture)
                      └─ Shot story checks
```

- **State layers.** The same shot can be judged differently for each story state. A drained EN-01 image fails if the gold is still bright.
- **Weights and severity.** Each check gets a severity:
  - *blocker*: always fails the image, for example a deity figure or marigold;
  - *major*: counts toward a limit, for example "at most 1 major";
  - *minor*: only reported.

  This replaces the current rule that any failed check fails the image.
- **Scores per area.** Ask for scores on architecture, materials, light and scale as well as the overall three. The failure chart then points at one department.
- **New image types**, added as the pipeline needs them: turnaround (three or four views), texture swatch (flat and tileable), and a scale sheet (with a human figure).

## Phase 3: trust the judge (calibration)

The benchmark is only as good as its agreement with the art director.

- **Gold set.** Keep 50 to 100 images per set that a person has graded, with pass or fail per check. Every rule or model change is re-run against it.
- **Agreement numbers.** For each check, compare model and human:
  - *precision*: of the images the model passed, how many the human passes;
  - *recall*: of the images the human passes, how many the model passes;
  - *agreement*: how often they give the same answer.

  Show these on the board. A check with low agreement is rewritten, or moved to human review.
- **Human overrides.** An approval or rejection by a person is a label. Store it next to the model's result. Disagreements feed the gold set.
- **Two judges.** Run two different models, for example Claude and Qwen3-VL. Send an image to a person only when they disagree. This cuts the judge's own bias.
- **Pass marks per model.** Calibrate pass marks against the gold set for each model, so that "7" means the same thing whichever model judges.

## Phase 4: close the loop on prompt writing (context building)

- **Measure prompts, not just images.** Every version already records its parent (`from`), its model (`by`) and what changed. Add each version's pass rate, then compare by model (Claude against Qwen), by prompt style, and by number of versions until a pass.
- **A/B runs.** For one shot, write two v002 prompts with two context models. Generate the same number of images from each (for example 4) and compare their pass rates.
- **Prompt rules as data.** "Subject first", "parameters last" and "name traditions, not myths" are rules that live in the prompt-writing instruction. Version them, and record which rule set wrote each prompt.
- **Knowledge-graph context.** Replace the hand-written `CTX` with facts pulled from a sources graph: text → passage → fact → set → shot. A story check then links back to its passage, so a failure can say which verse it breaks.
- **Image and style references.** Store each set's approved key image, and add it automatically as `--sref` to the prompts written next, so every image in a set looks consistent.

## Phase 5: connect the next stages

- **Segmentation readiness.** After approval, run a segmentation model (SAM or similar) to get masks. Measure how cleanly the objects separate (how many masks, edge quality, coverage), and feed the result back as a score. An image that segments badly gets flagged before modelling starts.
- **Stage 5 hand-off.** The approved image, its masks, the modelling notes from QC, and the shot's spec go into a ComfyUI job, for example image-to-3D or multi-view generation. Store the job and its result next to the image, so the pipeline view covers all 5 stages.
- **Back-propagation.** If a modeller rejects a reference in stage 5, that rejection becomes a QC label, and the check that should have caught it gets stricter.

## Phase 6: running it at production scale

- **Storage.** Move state out of the page into a small database: SQLite locally, or the artifact `db` capability when hosted. Images go in an asset store with a hash, so the same image is never stored twice. The page then only displays.
- **Batch runs.** A headless script runs Analyze across every set overnight, through Ollama or the API, and writes one summary line per set.
- **Cost and speed.** Record seconds and tokens per check and per model, then choose the cheapest model that keeps agreement above the bar for each check.
- **Reports.** For each set, report pass rate per version, mean versions to approval, top failure reasons, and judge agreement. This is what tells you whether the pipeline is improving.
- **Access and audit.** Record who approved what, and make rule changes reviewable, because rules are now production data.

## Suggested next three steps

1. Move EN-01's `P`, `CTX` and `SC` into `EN-01.json`, and load it. This is the foundation for every other set.
2. Add a human pass or fail on each image, and an agreement view. Use your judgement on the 20 images already made as the first gold set.
3. Generate the first-draft packs for EN-02 to EN-13 from the existing specs, then review them.
