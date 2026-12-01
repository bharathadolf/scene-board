# EN-01 Reference Board

The board turns the story of *The Unseen Sun* into Midjourney reference images that are good enough to model from. It covers set EN-01, Indra's assembly hall: 16 assets ("shots"), P01 to P16.

It is stage 3 of 5 in the environment pipeline:

| Stage | What happens | Status |
|---|---|---|
| 1 Prompt | A prompt is written for each asset from the source texts and the film's design choices | built |
| 2 Midjourney | You generate images with the prompt | manual |
| 3 QC | The board checks every image against the prompt, the story and modelling needs | built |
| 4 Segment | Objects are separated from the approved image | next |
| 5 3D | Objects are modelled from the references (ComfyUI) | later |

## Two editions, one script

| | Hosted board | Local edition (this folder) |
|---|---|---|
| Where | claude.ai artifact (`https://claude.ai/artifact/UwZ9wUecuzfmt3GpHQMa2v`) | `python serve.py`, then http://localhost:8765 |
| Images stored | artifact assets | `data/blobs/` |
| Board saved | as a new artifact version | `index.html`, with backups in `data/backups/` |
| Models | Claude | Claude (Anthropic API key on your PC) or local models through Ollama (Qwen etc.) |

`app.js` is the same file in both editions. `claude_shim.js` is what makes it run locally: it supplies image storage and saving through `serve.py`, and the Models pop-up sends model calls to Ollama.

## Quick start (local)

1. Install Python 3.10 or newer and Ollama. In Ollama, pull a vision model, for example `ollama pull qwen3-vl:8b`.
2. From this folder, run `python serve.py`. If Ollama or ComfyUI are not on the default addresses, add `--ollama http://host:11434` or `--comfy http://host:8188`. Midjourney downloads are picked up from your Downloads folder; use `--watch "folder"` to pick another.
3. Open http://localhost:8765, then click **Models** and choose **Local model (Ollama)** for context building, image QC or both. Click **Test the Ollama connection**.
4. Import images, then press **Analyze**.

## Files

| File | What it is |
|---|---|
| `index.html` | The page; the board's whole state is stored inside it in `<script id="state">` |
| `app.js` | All the logic: prompts, versions, naming, QC, auto versioning, logs, models |
| `claude_shim.js` | Local stand-in for the hosted runtime (storage and saving) |
| `serve.py` | Local server: static files, image store, saving with backups, Ollama proxy |
| `docs/HOW_IT_WORKS.md` | The workflow and the data, step by step |
| `docs/BENCHMARK.md` | The QC benchmark in depth |
| `docs/BENCHMARK_ROADMAP.md` | How to grow the benchmark to every environment in the film |
| `docs/LOCAL_MODELS.md` | Using Ollama and Qwen, and how to tell a context problem from a Midjourney problem |
| `docs/AUTOPILOT.md` | Autopilot (on hold: the button is hidden until the board is complete; set `AUTOPILOT_ON` in app.js to bring it back) |
| `docs/COST_AND_SYNC.md` | Cost meter (tokens, billed spend, budgets) and syncing the online and local boards |
| `docs/BENCHMARK_V2_DIAGNOSIS.md` | Why every image failed QC, and the v2 rules (not visible, severity, allowed fails, manual approval) |
| `docs/SEGMENTATION_STAGE.md` | Stage 4: object breakdown on the board, SAM 3 in ComfyUI, per-object 3D routes |

Source of truth for the code: the `scene-board` repo, branch `dev`, `film/env/tools/en01_board_app.js`.
