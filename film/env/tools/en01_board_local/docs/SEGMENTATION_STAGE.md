# Stage 4: from an approved image to separate objects

The goal is not image-to-3D of the whole frame. Each environment image holds many objects: pillars, brackets, trees, pools, the throne, the elephant. Each must be understood, named and built on its own, so they can be reused as kit pieces and fit the story. The pipeline below gets there.

```
Approved image ─► 1 Breakdown ─► 2 Segment ─► 3 Isolate / complete ─► 4 Per-object 3D or hand model ─► 5 Layout
   (board)       (VLM + brief)   (SAM 3 text)   (crop, amodal fill)     (SAM 3D / Hunyuan3D / Houdini)   (USD set)
```

## 1. Breakdown: the image analysed against the brief (built)

On the board, once a shot has an approved image, its row shows **Stage 4: segmentation → Break down into objects**. This uses the vision model that does image QC, Claude or Qwen3-VL. It receives three things:
- the approved image;
- the prompt it was made from, the story checks, and the set context (texts, requirements, avoid list);
- the QC modelling notes.

It returns the list of objects the 3D team must build. Each object has:

| Field | Meaning |
|---|---|
| `name`, `kind` | e.g. *crystal pillar*, kit piece / hero / repeat / set dressing / vegetation / water / prop |
| `count` | identical repeats grouped |
| `brief_ref` | the prompt phrase or story fact it comes from, or *not in brief* (Midjourney invented it) |
| `sam_prompt` | a 1–5 word noun phrase for SAM 3 |
| `box` | one clear instance, 0–1 image coordinates (shown as boxes on the image in the viewer) |
| `occluded` | none, partial or heavy (heavy means it needs amodal completion or modelling by hand) |
| `route` | model by hand / modular kit / scatter instance / sculpt / image-to-3D candidate / matte painting |
| `notes` | shape, parts and material for the modeller |

It also lists **what the brief asks for but the image doesn't show**, for example pearl arches. Those items must be modelled from the brief and texts, not from the image.

There are two buttons:
- **Copy ComfyUI SAM 3 job**: JSON with the image name, the list of SAM 3 prompts and every object.
- **Copy SAM 3 prompts**: a comma-separated list, ready to paste.

## 2. Segment with SAM 3 in ComfyUI

- SAM 3 takes a text prompt such as "red car parked on left" and makes masks for every matching object in an image or video [stable-diffusion-art]. SAM 2 needed you to click on each object; SAM 3 does what Grounding DINO + SAM 2 did together, in one model [stable-diffusion-art].
- ComfyUI supports SAM 3.1 natively [docs.comfy.org]. The workflow templates *"SAM3: Image Segmentation"* and *"SAM3: Video Segmentation"* are under Browse Templates → Utility [docs.comfy.org].
- It handles several objects at once from comma-separated prompts [docs.comfy.org], which is exactly what **Copy SAM 3 prompts** gives you.
- Each prompt can be at most 32 tokens, and short, specific prompts work best [docs.comfy.org]. This is why the board keeps `sam_prompt` to 1–5 words.
- An alternative is PozzettiAndrea's ComfyUI-SAM3 custom nodes [stable-diffusion-art].
- For one object at a time, the hub workflow *"SAM3 – Remove Background via Prompt"* cuts out a subject by prompt and saves a transparent PNG [comfy.org hub].

Practical tip: segment repeats (pillars, trees) once each and keep the cleanest instance. Kit pieces need one good view, not every copy.

## 3. Isolate and complete hidden parts

Most objects in an environment are partly hidden. There are three options, in order of maturity:

- **SAM 3D Objects (Meta).** It turns masked objects in one image into 3D models with pose, shape, texture and layout, one object or several at once [github sam-3d-objects]. It is built for natural images where occlusion and clutter are common [arXiv SAM 3D]. Code and weights are released [arXiv SAM 3D, github]. There is a ComfyUI wrapper, **ComfyUI-SAM3DObjects** (by PozzettiAndrea, installable through ComfyUI Manager) [runcomfy]. This is the closest match to "segment, then build each object".
- **Research methods**, in case you need them:
  - **Gen3DSR** finds the separate objects, fills their hidden parts (amodal completion) and reconstructs each one on its own [arXiv Gen3DSR].
  - **Amodal3R** goes further and rebuilds whole 3D objects from partly hidden views [Amodal3R].
  - **HiScene** builds scenes from complete, separate 3D objects [arXiv HiScene].
- **By hand.** Fill the hidden part of a mask crop by inpainting with the brief text (Flux or SDXL in ComfyUI), then treat it as a single-object image.

## 4. Per-object 3D: choose the route per object

| Route on the board | Use |
|---|---|
| modular kit | Build in Houdini as an HDA from the callout. Pillars, beams and arches stay procedural, and the image gives proportions only |
| sculpt / model by hand | Hero pieces: throne, yāḷi, Airāvata. The image and its notes are the reference |
| image-to-3D candidate | One-off props and set dressing. Run SAM 3D Objects on the mask, or the Hunyuan3D image-to-model templates in ComfyUI [docs.comfy.org Hunyuan3D], then clean up |
| scatter instance | Trees, petals, lotus pads: build a few variants, then scatter |
| matte painting | Distant city, sky: 2D or 2.5D only |

This matches the rule already in `CLAUDE.md`: HDAs do layout and repetition, and hero pieces are modelled and then placed.

## 5. Layout back into the set

SAM 3D Objects also predicts each object's pose and the scene layout [github sam-3d-objects]. Use that only as a blocking guide. The real layout comes from the set spec (`EN-01.json` and the `lk::set_sudharma` HDA), because the spec and the story set the 64 × 90 m plan, not the image.

## Next steps

1. Approve one image each for P01 (key view) and P04 (callout), and run **Break down into objects**.
2. In ComfyUI, load *SAM3: Image Segmentation*, paste the SAM 3 prompts and save the masks.
3. Try **ComfyUI-SAM3DObjects** on two masks, for example a pillar and the throne, and compare the result with a Houdini kit piece.
4. Then decide whether a small ComfyUI bridge is worth building (the board sends the job, ComfyUI returns the masks and they are stored with the image), or whether copy-and-paste is enough.

## Sources

- SAM 3 in ComfyUI (native, templates, prompt limits): https://docs.comfy.org/tutorials/utility/video-segment-sam3
- SAM 3 tutorial (text prompts, custom nodes): https://stable-diffusion-art.com/sam3-comfyui-image/
- SAM3 – Remove Background via Prompt: https://comfy.org/hub/workflows/sam3-remove-background-via-prompt-9be3d7110c75/
- SAM 3D paper: https://arxiv.org/pdf/2511.16624
- SAM 3D Objects code: https://github.com/facebookresearch/sam-3d-objects
- ComfyUI-SAM3DObjects: https://www.runcomfy.com/comfyui-nodes/ComfyUI-SAM3DObjects
- Hunyuan3D workflows in ComfyUI: https://docs.comfy.org/tutorials/partner-nodes/hunyuan3d/hunyuan3d-3-0/workflow
- Gen3DSR: https://arxiv.org/html/2404.03421v2
- Amodal3R: https://ar5iv.labs.arxiv.org/html/2503.13439
- HiScene: https://arxiv.org/html/2504.13072v1
