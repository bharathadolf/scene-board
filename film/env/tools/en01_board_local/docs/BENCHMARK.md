# The QC benchmark in depth

## Why it exists

A Midjourney image is only useful to the pipeline if it does three things at once:

- **It shows what was asked.** Midjourney often drops or swaps details in a long prompt.
- **It agrees with the story.** The garland must be celestial flowers, not marigold. The elephant has four tusks. Krishna is never shown.
- **It can be built from.** Stage 4 needs clear silhouettes to segment, and stage 5 needs readable parts and proportions to model.

The benchmark makes those three things explicit, measurable and the same for every image. That makes "this image passes" a decision you can repeat and explain, not a matter of taste. It is the gate between stage 3 and stage 4.

## Two kinds of test

### 1. Scores (0 to 10, set by the QC model)

| Score | Question | Default pass mark |
|---|---|---|
| Matches the prompt | Does the image show what the prompt asked for? | 7 |
| Fits the story | Does it agree with the texts and the film's choices? | 7 |
| Use for modelling | Could a modeller build from it: parts, proportions, construction? | 6 |
| Overall | The average of the three scores | 7 |
| Avoided elements | How many forbidden elements the model saw (Greek, Mughal, domes, text, deity figure…) | at most 0 |

### 2. Checks (pass or fail, one sentence each)

A check is a sentence that must be true of the image, for example *"The elephant is white with four tusks"*. The model answers each check with true or false plus a short note.

## Three layers of rules

The rules stack. An image is held to all three layers:

1. **Studio rules** apply to every EN-01 image. They set the default pass marks and these checks:
   - No Greek, Roman, Mughal or Gothic forms.
   - No text, signature or watermark.
   - No Krishna or Vishnu figure.
2. **Image-type rules** add what each kind of image needs. Pass marks left blank fall back to the studio marks.

   | Type | Stricter mark | Checks |
   |---|---|---|
   | Key view | story 7 | scale reads; light matches the story state |
   | Callout | modelling 7 | truly orthographic; even neutral light on a plain background; whole object in frame with clear edges (ready for segmentation) |
   | Detail | modelling 6 | material reads clearly; one subject without clutter (ready for segmentation) |

3. **Story checks for each shot** are written from the texts. They are the main link between the mythology and the image. Two examples:
   - P01: white elephant with four tusks; trees inside the hall; a throne for two (Indra and Śacī); radiant, not ruined.
   - P03: pale celestial flowers, not marigold; the garland on the ground before the elephant; Durvāsā present.

   You can edit them under **QC rules for this shot**, and add extra checks there too.

   As an option, a shot can also **use different pass marks**. Its own marks then override the type and studio marks.

The pass mark for a score is resolved in this order: shot (if turned on), then type, then studio. The QC panel shows where each pass mark came from, for example "needs 7, key view mark".

## How an image is graded (`qc()` in app.js)

For each image the board builds a list of results:
- the five score tests;
- one result for every check in every layer.

Each result is one of three things:

- **ok**: it passed.
- **fail**: the model checked it, and it failed.
- **miss**: this check did not exist when the image was analysed. The board keeps the list of checks it asked for in `analysis.asked`, which is how it can tell.

The image's QC state then follows:

| State | Rule | Effect |
|---|---|---|
| pass | every result is ok | the shot can be approved |
| fail | at least one known result failed | counts toward "every image failed", which triggers auto versioning |
| re-check | nothing known has failed, but some checks are missing | not counted as failed; Analyze checks it again |
| check failed | the model call or its JSON failed | counts as failed |

**Changing a pass mark** re-grades every image straight away, with no model call: the scores are already stored.

**Adding a check** marks the affected images as needing a re-check. The next Analyze run sends only those images.

## How the benchmark drives the loop

The board repeats the same loop for every shot:

1. **Analyze.** Every image in the latest version is graded.
2. **Any image passes:** the status becomes "Pick the reference". You approve one image and the shot moves on to segmentation.
3. **Every image fails:** auto versioning opens the next version. The new prompt is written from the failed criteria and the problems the model noted. You generate new images with it, and the loop starts again at step 1.

The **Why images fail QC** chart counts the failed criteria across all images. It is the quickest way to see what is going wrong and where to fix it.

| Failures cluster on | What it means | Where to fix it |
|---|---|---|
| Matches the prompt | Midjourney is not following the prompt | Prompt wording: shorter, subject first, fewer competing nouns, stronger `--no`, a style reference |
| Fits the story, or story checks | The prompt itself is missing or contradicting the story | Context building |
| Callout checks (orthographic, neutral light) | Midjourney's known weak spot | Callout wording, or a different tool for callouts |
| Use for modelling | The image is pretty but not buildable | Ask for elevations or sections, or less atmosphere |

## Known limits

- **The judge can be fooled.** One vision model grades every image. It can be lenient, or simply wrong on details such as counting tusks. Watch for this by approving images yourself and comparing your decisions with QC (see the roadmap, calibration).
- **The same model may write and judge.** By default, the model that writes the prompts also grades the images. Choose a different model in **Models** for one of the two jobs to cut this bias.
- **Scores drift between models.** Claude's 7 and Qwen's 7 are not the same. Keep the model fixed for a set, or set pass marks per model (see the roadmap).
- **Checks are sentences, not measurements.** "Orthographic" is the model's opinion. Pixel-level checks belong in stage 4 tooling.
