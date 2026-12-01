# Cost meter and sync

## Cost meter

The **Cost** button at the right of the toolbar opens the meter. Every model call is logged with:
- the shot and the job (image QC, prompt writing, object list);
- the provider and model;
- tokens in and out, and seconds taken;
- cost.

| Provider | Tokens | Cost |
|---|---|---|
| Claude API (local board, your key) | exact, from the API | Claude Platform list prices: Opus 5.5 $4 / $20, Sonnet 5.5 $2 / $10, Haiku 5.5 $0.10 / $0.50 per million input / output tokens (Haiku is $0.50 / $2.50 above 100k-token prompts) |
| Claude on claude.ai (online board) | estimated (marked ~): text length ÷ 4, plus about 1,500 per image | included in your plan, shown as – |
| Ollama (local) | exact, from Ollama | free |

The meter shows totals, plus breakdowns by model, by job and by shot.

There are two budgets:
- **Stop a run at ($)** ends an Analyze run once that run's billed spend reaches the amount.
- **Total budget ($)** blocks further billed calls once total spend reaches it.

**Copy the call log (CSV)** gives every call for a spreadsheet. The current run's cost also shows in the Analyze progress panel.

Prices are set in `app.js` (`PRICE`). Update them there if Anthropic changes its prices.

## Sync between the online and the local board

The two boards keep separate records. The **Sync** button moves records between them using a file:

1. On one board, press **Sync → Export**. Keep "Include the images" ticked the first time: the file then carries every image (about 0.3 MB each). The local board downloads the file directly; the online board asks you to confirm the download.
2. On the other board, press **Sync → Choose an export file**.

Import merges the two boards:

| What | Rule |
|---|---|
| Images | Added if new. The same image is recognised by its id, or by its original file name, shot and size. |
| QC results | The newer result wins. |
| Prompt versions | Missing versions are added. If both boards have the same version with different text, this board's text is kept and the difference is listed. |
| Approvals | Taken if this board has none. If the two boards approved different images, this board's approval is kept and the difference is listed. |
| History, object lists, SAM 3D jobs, cost log | Combined, without duplicates. |
| QC rules (benchmarks) | This board's are kept unless you tick "Also take the other board's QC rules". |

Importing the same file twice adds nothing. SAM 3D output files stay on your PC: the online board lists the jobs, but cannot open those files.
