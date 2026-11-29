# How the board works

## 1. Shots and prompts

The board holds 16 shots, one per EN-01 asset. Each shot is one of three kinds of image:

| Kind | What it is for | Shots |
|---|---|---|
| A key view | mood, scale, light; figures for scale | P01 to P03 |
| B callout | orthographic, neutral light; this is what modellers build from | P04, P05, P07 to P12, P15, P16 |
| C detail | material close-up for surfacing | P06, P13, P14 |

Every shot carries:
- `v001`, the original prompt from `E01_midjourney_prompts.md`;
- why the prompt exists: the source text it serves;
- the set context `CTX`, which is sent with every model call: what the Mahābhārata and Purāṇa texts say about Sudharmā, the film's choices, the set's requirements, the avoid list, and the story law that Krishna is never shown.

All three are defined at the top of `app.js` (`P`, `TYPE`, `CTX`).

## 2. Versions (iterations)

- A shot's prompt has versions: `v001`, `v002`, and so on. Every image belongs to exactly one version.
- A new version opens only when every image in the latest version has been checked and has failed QC. See `visV()` and `allFailed()`.
- Once a version has been opened, it stays open, even if the rules change later (`iter.opened`).
- A version can already exist without being open. The verified v002 prompts for P01 to P06 and P14 are like this: they open only when their v001 images all fail.
- The **Version** dropdown on each row decides three things together: which images are shown, which prompt is shown under them, and where **Add images** puts new images.
- **Import images** at the top always sends images to each shot's latest version.

## 3. Naming

You never rename files. Each imported image becomes `EN-01_<shot>_<version>_<take>.jpg`, for example `EN-01_P01_v002_t003.jpg`. The original file name is kept as `orig` and can be searched.

The board finds the shot in a file name. `EN-01_P01_v2_03.png` is also understood, as shot P01, version v2 (but only if that version is open), take 03. A name with no shot in it goes to **Unsorted**, where you can assign the image in the viewer. Moving an image to another shot or version renames it.

Images are resized to at most 1600 px and saved as JPEG before they are stored. This keeps storage small and model calls cheap.

## 4. Analyze (QC)

**Analyze** checks every image that has no result yet, plus every image that has not been checked against newer rules. For each image the model receives:

- the set context;
- the prompt of that image's version;
- the image type;
- the numbered list of QC checks.

It returns JSON with these fields:
- three scores (`prompt_match`, `story_fit`, `modelling_use`) and a verdict;
- `matches`, `problems` and `forbidden` (avoided elements it saw);
- `modelling_notes`, a `prompt_fix`, and a pass or fail with a note for each check.

The board then grades the result against the benchmark (see `BENCHMARK.md`).

**Progress.** A panel under the toolbar shows a progress bar, pass and fail counts, the time left, and a run log. The log has one line per image and one line for each prompt written or opened.

**Charts.** Two charts sit under the toolbar: all images split by QC state, and the most common reasons images fail.

**Viewing results.** Hover over a failed image to see its reasons. Open an image to see the full QC result, grouped by rule layer.

## 5. Auto versioning

After a run, if every image in a shot's latest version failed QC, the board does one of two things:
- if a next version already exists, it opens that version;
- otherwise it writes one with the context-building model.

The model is given the current prompt, the problems and avoided elements found in every image of that shot, and the rules for good prompts. It returns a new prompt plus a list of what it changed. The board records the version's model (`by`) and parent (`from`), switches the row to the new version, and logs it.

This happens at most once per version, and you can turn it off in **Benchmarks**. When it is off, a version can still be written by hand (**Write v00x by hand** on the row), but only at the same point: when every image in the latest version has failed.

## 6. Approval

When an image passes QC, open it and press **Approve as modelling reference**. One image per shot can be approved. Approved images are the input to stage 4 (segmentation).

## 7. Where things are recorded

- **History** (per shot): imports, checks, versions, approvals and changes to the rules.
- **Pipeline** (pop-up): every shot's latest version, image counts, best score, QC passes, status and reference. You can filter by status and search.
- **Copy pipeline data**: the full record as JSON. This is what to give Claude or another tool: every version with its prompt, parent, model and changes; every image with its version, take, verdict, score, QC result and failed criteria; the benchmark; the history.

The statuses, in order:
1. **Needs images**: the latest version has no images.
2. **To check**: some images have no result yet.
3. **Needs a new prompt**: every image failed QC.
4. **Pick the reference**: at least one image passed QC.
5. **Approved**: an image has been approved.

## 8. State and saving

Everything lives in one JSON object, `st`, stored in `<script id="state">` inside `index.html`:

- `images`: `{id, name, orig, prompt, pv, take, asset, analysis{…, asked, checks, by}, failed}`
- `prompts`: `{P01:[{v, text, changes, from, by, on}]}` (v001 lives in the code)
- `iter`: `{P01:{active, view, opened, approved, autoFrom}}`
- `bench`: `{global, type{A,B,C}, per{P01:{story, checks, on, pm…}}}`
- `llm`: `{ctx, qc, textModel, visionModel}`
- `log`: `[{at, pid, text}]` (the last 500 entries)
- `auto`: the auto-versioning switch

To save, the page fetches `index.html`, replaces the state block, and publishes the result. On the hosted board this becomes a new artifact version. Locally, `serve.py` writes `index.html` and keeps 30 backups. Saves are batched and wait until any open pop-up is closed and any run has finished.
