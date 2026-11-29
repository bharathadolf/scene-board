# Why every image failed QC, and what changed (benchmark v2)

## What I found

I read the stored QC results on the board. P01 image `EN-01_P01_v001_t004` is typical. It scored 8 on prompt match, 7 on story and 6 on modelling, which clears every score threshold. Of its 9 checks, 7 passed. It still failed, because of two checks:

- "The elephant is white with four tusks": failed because *"at this size and in profile only one or two tusks can be seen. Four cannot be confirmed."*
- "The throne seats two": failed because *"too small and distant to show a second seat."*

Neither one is a fault in the image. They are details that a wide key view cannot show. The benchmark was not failing bad images; it was failing to see. There were four design causes:

1. **All or nothing.** About 14 gates per image (5 score marks plus 9 or more checks). A single failed gate failed the image. With that many gates, even a good image almost always trips one.
2. **"Can't see it" counted as "wrong".** Checks only had pass or fail. Story checks written for close-ups (tusks, two seats) were applied to wide shots.
3. **Every check weighed the same.** "No deity figure" (a story law) and "the throne seats two" (a detail) had equal weight.
4. **Scores with no scale.** The model was never told what a 7 means, so a reference that is fine for modelling but rough on detail scored 6, below the mark.

The same model wrote the prompts and judged the images, so its strictness compounds: every rewrite adds more details that a wide shot then can't show.

## What changed (live on the board, and in this folder)

| Change | How it works |
|---|---|
| **Not visible** | Every check now returns `visible: true/false` as well as pass or fail. A detail that is too small, hidden or cropped is *Not visible*, and never counts as a fail. Old results are re-read using their notes ("cannot be confirmed", "too small", "cropped"…). |
| **Severity** | Studio checks are blockers: no Greek or Mughal forms, no text, no Krishna or Vishnu figure. Any blocker fail fails the image. All other checks are majors. |
| **Failed checks allowed** | A new pass mark, default 1: how many major checks may fail before the image fails. You can set it for the studio, by image type, or by shot. Tolerated fails show as *Fail (allowed)*. |
| **Score scale** | The QC model gets anchors: 9–10 production-ready, 7–8 usable with small fixes, 5–6 major problems, 0–4 wrong. It is told not to mark down details the framing cannot show. |
| **Manual approval** | Any image can be approved. If QC failed, the button reads **Approve anyway (override QC)**. The approval is recorded as your decision, with the reasons it overrode, in History and in the pipeline data (`approved_by`). These overrides are the first labels for calibration (see `BENCHMARK_ROADMAP.md`, phase 3). |

**What to do now**

1. Reopen the board. Grades are recalculated straight away, and some of the 24 failures should now pass.
2. Press **Analyze** if you want fresh results in the new format.
3. Approve the images you judge usable, even where QC disagrees.
4. Where you override QC, note why. A check that you keep overriding should be rewritten or moved to a close-up shot.

## Still worth fixing in the brief itself

- **Write story checks for what the framing can show.** Key views: layout, scale, light, story state. Callouts and details: counts, parts, materials (tusks belong on an Airāvata close-up).
- **Give one fact one place.** If "four tusks" matters, give it its own shot: an Airāvata turnaround callout.
- **Use a different judge.** Judge with a different model from the one that wrote the prompt: Claude writes and Qwen3-VL judges, or the other way round.
