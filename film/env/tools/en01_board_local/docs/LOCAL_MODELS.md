# Local models (Ollama, Qwen)

## What runs on a model

| Job | When | Needs |
|---|---|---|
| **Context building** | Writing a new prompt version (automatically after a failed version, or by hand) | a text model; a vision model also works |
| **Image QC** | Analyze | a **vision** model that reads images |

In **Models** you pick Claude or a local model for each job separately. Every result records the model that made it: `analysis.by` on images, `by` on prompt versions. You will see it in the viewer, in "Prompt used for …", and in the pipeline data.

## Why local models need the local edition

The hosted board runs in a sandbox on claude.ai and cannot reach programs on your PC, so it cannot reach Ollama on `localhost`. The local edition fixes this: `serve.py` passes the page's model calls on to Ollama (`/ollama/*`). Claude also works in the local edition through the Anthropic API (see below). The two editions keep separate records.

## Setup

1. Install Ollama and keep it running (`ollama serve`; the desktop app does this for you).
2. Pull a vision model. A good starting point is `ollama pull qwen3-vl:8b`, about 6 GB. Qwen3-VL also comes in 2b, 4b, 30b and 32b sizes. Larger is better, but slower and needs more GPU memory. Qwen3-VL needs a recent Ollama (0.12.7 or later).
3. Optional: pull a separate text model for context building, for example a Qwen3 or Qwen3.5 text model, and type its name in **Local text model**.
4. Run `python serve.py`, open http://localhost:8765, open **Models**, then click **Test the Ollama connection**. The installed models fill the name boxes.

The board calls Ollama's `/api/chat` with `format: "json"`, temperature 0.2 and a 16k context, so answers come back as JSON. Images are sent as base64, already resized to 1600 px or less. A slow GPU means slow checks; the run log shows seconds per image.

## Is it a context problem or a Midjourney problem?

So far 20 images have failed, all made from prompts Claude wrote. Before you change the model, find out which link in the chain is breaking. The **Why images fail QC** chart tells you:

- **"Matches the prompt" is low, but "Fits the story" is high.** The prompt is right and Midjourney isn't following it. A different context model won't help much. Change how the prompt is phrased for Midjourney:
  - put fewer ideas in each prompt;
  - put the subject in the first words;
  - drop words that compete for attention;
  - use `--sref` with an approved image;
  - for callouts, use a tool that can actually draw orthographic views.
- **Story checks or "Fits the story" fail even when the image matches the prompt.** The prompt is missing story facts. That is context building, and it's where comparing Qwen with Claude is worth doing.
- **Callout checks fail every time** (orthographic, neutral light). This is a known Midjourney weakness. No prompt model will fix it on its own.

## Claude in the local edition

The local board can call Claude through the Anthropic API. `serve.py` makes the call with your key, so the key never reaches the page or `index.html`.

1. Create an API key in the Anthropic Console (console.anthropic.com → API keys). API use is billed to that Console account, separately from your Claude plan.
2. Set the key once, in a new terminal:
   ```
   setx ANTHROPIC_API_KEY "sk-ant-..."
   ```
   Close that terminal and open a new one, because `setx` only takes effect in new windows.
3. Start the board: `python serve.py`. The start line should say `Claude: API key set`.
4. In **Models**, choose **Claude** for context building, image QC or both. Then pick the Claude model:
   - **Haiku 5.5**: fastest and cheapest. Good for re-checks.
   - **Sonnet 5.5**: balanced. This is the default.
   - **Opus 5.5**: strongest and slowest. Use it for prompt writing or hard judgements.

The server window prints the input and output tokens of every Claude call, so you can see the cost as you go. You can mix models: for example, Claude writes the prompts and Qwen judges the images, which avoids the self-judging bias described above.

## A fair test of Qwen against Claude for context building

1. Pick 3 shots that failed, one of each type. P01, P04 and P14 cover key view, callout and detail.
2. For each shot, write the next version twice: once with Qwen (local edition) and once with Claude (hosted board). Keep everything else the same.
3. Generate the same number of images from each prompt, for example 4, with the same Midjourney settings.
4. Judge all of them with the **same QC model**. Don't let a model judge only its own prompts, because that favours it.
5. Compare pass rates, the failed criteria, and the time each took. The pipeline data export has everything you need for this.

What to look for:
- **Small models drop facts.** Check the "What changed" list against the story checks.
- **Local models may write prompts that are too long.** Midjourney pays most attention to the first words of a prompt.
