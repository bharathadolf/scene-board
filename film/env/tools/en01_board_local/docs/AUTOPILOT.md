# Autopilot

> **On hold.** The Autopilot button is hidden while the rest of the board is finished. The code stays in `app.js`; set `const AUTOPILOT_ON=true` there to bring the button back.

Autopilot runs the whole loop for every shot you choose:

```
prompt (current version) ─► images ─► import (auto-renamed) ─► Analyze (QC)
      ▲                                                          │
      └── next version written from the failures ◄── every image failed
                                                     an image passed ─► stop (or auto-approve) ─► next shot
```

It works only in the local edition (`python serve.py`), because it needs ComfyUI and your downloads folder.

## Midjourney and automation

Midjourney has no official API. The "Midjourney APIs" on sale are unofficial tools that operate your account through Discord or the website. That breaks Midjourney's terms and can get the account banned, so the board doesn't use them. Instead there are two ways to get images:

### 1. ComfyUI: fully automatic

1. In ComfyUI, open a text-to-image workflow (Flux, SDXL…). Choose **Workflow → Export (API)**.
2. Open **Autopilot**, choose **ComfyUI**, then **Load image workflow (API JSON)**.

The board finds the inputs it needs:
- **Prompt:** the positive text, found by following the sampler's `positive` input (or `BasicGuider` for Flux).
- **Negative:** the negative text.
- **Size and batch:** the latent image size and its `batch_size`.
- **Seed:** a new seed for every run.

To control exactly which inputs it uses, put `{{PROMPT}}` or `{{NEGATIVE}}` in the text fields of the workflow.

The Midjourney prompt is converted for ComfyUI:
- the text before the parameters becomes the prompt;
- `--no …` becomes the negative;
- `--ar 21:9` sets the width and height (about 1 megapixel, rounded to 64);
- the other Midjourney flags are dropped.

### 2. Midjourney: you paste, the board does the rest

1. Open **Autopilot** and choose **Midjourney**.
2. When a shot needs images, a panel shows the prompt, with **Copy prompt** and **Open Midjourney** buttons.
3. Generate in Midjourney, then download the images you want checked.
4. `serve.py` watches your **Downloads** folder. To watch a different folder, start it with `--watch "D:\MJ"`. New images are imported into the waiting shot and version, renamed, analysed and moved on automatically.
5. If you want fewer images than the target, press **Done with this shot**.

Your only manual steps are the paste and the downloads.

## Settings

| Setting | Default | Meaning |
|---|---|---|
| Images per version | 4 | how many images to generate or wait for |
| Stop at version | 4 | if every image fails up to this version, the shot is handed back to you |
| Approve the best passing image automatically | off | when off, autopilot stops at "Pick the reference" for you to approve |
| Shots | all not yet approved | which shots to run, in order |

**Stop** halts it at any point. Finished results are kept.

## What decides each step

Autopilot follows each shot's status:

| Status | What autopilot does |
|---|---|
| Needs images | generates images (ComfyUI), or waits for downloads (Midjourney) |
| To check | runs Analyze on that version's images |
| Needs a new prompt | opens the prepared next version, or writes one with the context-building model; stops at the version limit |
| Pick the reference | auto-approves (if allowed), or leaves it for you |
| Approved | moves on to the next shot |

Everything is recorded in the run log and each shot's History. Every version records which model wrote it, and every check records which model made it.

## Cost and time

Each version costs one QC call per image and, when every image fails, one prompt-writing call.

With Claude through the API, the `serve.py` window prints the tokens used for every call. With Qwen through Ollama, there is no cost, but each check takes longer.

As a guide: 16 shots × 4 images × up to 4 versions is at most 256 checks. Start with 2 or 3 shots to see how it behaves.
