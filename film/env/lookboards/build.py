#!/usr/bin/env python3
"""Builds the E01 set look boards page from the specs and the blockout renders.
    python build.py <specs dir> <renders root> <out dir>
"""
import glob, html, json, os, sys
from PIL import Image

specs_dir, renders_root, out = sys.argv[1:4]
os.makedirs(os.path.join(out, "img"), exist_ok=True)
E = html.escape

STATE_LABEL = lambda s: s.replace("_", " ").capitalize()
CAM_LABEL = lambda s: s.replace("_", " ")

sets = []
for p in sorted(glob.glob(os.path.join(specs_dir, "EN-*.json"))):
    sp = json.load(open(p, encoding="utf8"))
    shots = []
    for st in sp["states"]:
        for cm in sp["cameras"]:
            src = os.path.join(renders_root, sp["id"], "blockout", "renders", "%s_%s_%s.png" % (sp["id"], st, cm["name"]))
            if not os.path.exists(src):
                continue
            name = "%s_%s_%s.jpg" % (sp["id"], st, cm["name"])
            im = Image.open(src).convert("RGB")
            im.thumbnail((1400, 1400))
            im.save(os.path.join(out, "img", name), quality=82, optimize=True)
            shots.append(dict(img="img/" + name, state=st, cam=cm["name"], lens=cm.get("lens", 35)))
    sp["shots"] = shots
    sets.append(sp)

HERO = "img/EN-04_dawn_shore_wide.jpg"


def chips(sp):
    pal = sp.get("palette", {})
    base = pal.get("base", {})
    rows = []
    for st in sp["states"]:
        merged = dict(base)
        merged.update(pal.get(st, {}))
        keep = [k for k in merged if k not in ("sunlight", "fog", "torchlight") and not k.startswith("figure")]
        sw = "".join('<span class="chip"><i style="background:%s"></i><b>%s</b><em>%s</em></span>'
                     % (E(merged[k]), E(k.replace("_", " ").replace(" metal", "").replace(" water", " (water)").replace(" glow", "")),
                        E(merged[k].upper())) for k in keep[:9])
        rows.append('<div class="pal"><h4>%s</h4><div class="chips">%s</div></div>' % (E(STATE_LABEL(st)), sw))
    return "".join(rows)


def li(items):
    return "<ul>%s</ul>" % "".join("<li>%s</li>" % E(x) for x in items)


cards = []
nav = []
for sp in sets:
    lk = sp["look"]
    sid = sp["id"].lower()
    nav.append('<a href="#%s"><span>%s</span>%s</a>' % (sid, E(sp["id"]), E(sp["name"].split(",")[0].split(" (")[0])))
    figs = "".join('<figure><img loading="lazy" src="%s" alt="%s, %s, %s camera"><figcaption><b>%s</b> · %s · %d mm</figcaption></figure>'
                   % (s["img"], E(sp["name"]), E(STATE_LABEL(s["state"])), E(CAM_LABEL(s["cam"])), E(STATE_LABEL(s["state"])),
                      E(CAM_LABEL(s["cam"])), s["lens"]) for s in sp["shots"])
    notes = ('<div class="note"><h4>For the modellers</h4>%s</div>' % li(sp["notes"])) if sp.get("notes") else ""
    cards.append("""
<section class="set" id="%(sid)s">
  <header class="sethead">
    <p class="meta"><span class="id">%(id)s</span><span>%(tier)s tier</span><span>%(scenes)s</span><span>%(nstates)s</span></p>
    <h2>%(name)s</h2>
    <p class="mood">%(mood)s</p>
  </header>
  <div class="strip" tabindex="0" aria-label="%(name)s renders">%(figs)s</div>
  <div class="cols">
    <div class="col">
      <div class="key"><h4>Key image</h4><p>%(key)s</p></div>
      <h4>Light</h4><p>%(light)s</p>
      <h4>Palette</h4><p>%(palette)s</p>
      %(chips)s
    </div>
    <div class="col">
      <h4>Materials</h4>%(materials)s
      <h4>Look to</h4>%(refs)s
      <h4>Avoid</h4>%(avoid)s
      <details><summary>What the set must do (%(nreq)d)</summary>%(reqs)s</details>
      %(notes)s
    </div>
  </div>
</section>""" % dict(sid=sid, id=E(sp["id"]), tier=E(sp["tier"].capitalize() if sp["tier"] != "B" and sp["tier"] != "C" else sp["tier"]),
                    scenes=E(", ".join(sp["scenes"]) if len(sp["scenes"]) <= 4 else "%s to %s (%d scenes)" % (sp["scenes"][0], sp["scenes"][-1], len(sp["scenes"]))),
                    nstates=E("%d look%s" % (len(sp["states"]), "s" if len(sp["states"]) > 1 else "")),
                    name=E(sp["name"]), mood=E(lk["mood"]), figs=figs, key=E(lk["key_image"]), light=E(lk["light"]),
                    palette=E(lk["palette"]), chips=chips(sp), materials=li(lk["materials"]), refs=li(lk["references"]),
                    avoid=li(lk["avoid"]), nreq=len(sp["requirements"]), reqs=li(sp["requirements"]), notes=notes))

nshots = sum(len(s["shots"]) for s in sets)
page = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "template.html"), encoding="utf8").read()
page = (page.replace("{{NAV}}", "".join(nav)).replace("{{SETS}}", "".join(cards)).replace("{{HERO}}", HERO)
        .replace("{{NSHOTS}}", str(nshots)).replace("{{NSETS}}", str(len(sets))))
open(os.path.join(out, "index.html"), "w", encoding="utf8").write(page)
print(len(sets), "sets", nshots, "renders")
