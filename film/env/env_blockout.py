# -*- coding: utf-8 -*-
"""Blockout builder for film environments: turns a set requirement spec (JSON) into a Blender blockout.

    blender -b --factory-startup --python env_blockout.py -- --spec EN-01.json --out <dir> [--state radiant]
            [--quick] [--usd]

What it makes, all at real scale (metres, Z up):
  * the ground (procedural terrain or a flat floor) and an optional water plane,
  * every element in the spec's `elements` list (see BUILDERS below for the vocabulary),
  * the light rig and sky for the chosen state, optional fog,
  * one camera per spec camera, a 1.8 m scale figure set and a render of every camera.

Materials are matte and take the spec's palette (per state), so a blockout already reads with the
set's colour scheme. Writes <out>/<id>_blockout_<state>.blend, <out>/renders/<id>_<state>_<cam>.png and,
with --usd, <out>/<id>_blockout.usd for Houdini. Also writes <out>/<id>_blockout_<state>.json with what
it built (element counts, polygon count, bounding box) for the reviewer agent.

The spec vocabulary is deliberately small: blockouts are about size, layout, silhouette, light and colour,
not detail. Anything the vocabulary cannot say is listed in the spec's `notes` for the modellers.
"""
import json
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Vector, Euler, noise

# ----------------------------------------------------------------------------------------------- setup
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def arg(name, default=None, flag=False):
    if flag:
        return ("--" + name) in argv
    if ("--" + name) in argv:
        return argv[argv.index("--" + name) + 1]
    return default


SPEC = json.load(open(arg("spec"), encoding="utf8"))
OUT = os.path.abspath(arg("out", "."))
STATE = arg("state") or SPEC.get("states", ["default"])[0]
QUICK = arg("quick", flag=True)
os.makedirs(os.path.join(OUT, "renders"), exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
COLS = {}
STATS = {"elements": {}}


def col(name):
    if name not in COLS:
        c = bpy.data.collections.new(name)
        scene.collection.children.link(c)
        COLS[name] = c
    return COLS[name]


# ----------------------------------------------------------------------------------------------- palette
def hex_rgb(h):
    h = h.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(((c / 12.92) if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in srgb)


PAL = dict(SPEC.get("palette", {}).get("base", {}))
PAL.update(SPEC.get("palette", {}).get(STATE, {}))
MATS = {}


def mat(key):
    """A matte material from a palette key (or a literal #hex). Keys ending in _glow emit, _metal are metallic,
    _water / _glass are glossy."""
    k = key or "clay"
    if k in MATS:
        return MATS[k]
    h = PAL.get(k, k if str(k).startswith("#") else "#9a968e")
    m = bpy.data.materials.new("M_" + k.replace("#", "hex_"))
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    c = hex_rgb(h)
    b.inputs["Base Color"].default_value = (*c, 1)
    b.inputs["Roughness"].default_value = 0.8
    if k.endswith("_metal"):
        b.inputs["Metallic"].default_value = 0.9
        b.inputs["Roughness"].default_value = 0.35
    if k.endswith("_water") or k.endswith("_glass"):
        b.inputs["Roughness"].default_value = 0.3
    if k.endswith("_glow"):
        b.inputs["Emission Color"].default_value = (*c, 1)
        b.inputs["Emission Strength"].default_value = 6.0
    MATS[k] = m
    return m


def link(ob, collection, colour):
    collection.objects.link(ob)
    if ob.type == "MESH":
        ob.data.materials.append(mat(colour))
    return ob


def mesh_obj(name, bm):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    return bpy.data.objects.new(name, me)


# ----------------------------------------------------------------------------------------------- primitives
def box(name, size, at=(0, 0, 0), rot=0.0, base=True):
    """Box of size (x, y, z) standing on `at` (base=True) or centred on it."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if base:
        bmesh.ops.translate(bm, vec=Vector((0, 0, size[2] / 2.0)), verts=bm.verts)
    ob = mesh_obj(name, bm)
    ob.location = at
    ob.rotation_euler = (0, 0, math.radians(rot))
    return ob


def cyl(name, r, h, at=(0, 0, 0), seg=16, r2=None, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    bmesh.ops.translate(bm, vec=Vector((0, 0, h / 2.0)), verts=bm.verts)
    ob = mesh_obj(name, bm)
    ob.location = at
    ob.rotation_euler = rot
    return ob


def sphere(name, r, at=(0, 0, 0), scale=(1, 1, 1), seg=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    ob = mesh_obj(name, bm)
    ob.location = at
    ob.scale = scale
    return ob


def grid(name, sx, sy, nx, ny, height_fn=None, at=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=nx, y_segments=ny, size=0.5)
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        if height_fn:
            v.co.z = height_fn(v.co.x + at[0], v.co.y + at[1])
    ob = mesh_obj(name, bm)
    ob.location = at
    return ob


def arch(name, span, thick, depth, at=(0, 0, 0), rot=0.0, seg=12):
    """A half-ring arch, its springing line at z=0 of `at`."""
    bm = bmesh.new()
    r_in, r_out = span / 2.0, span / 2.0 + thick
    verts = []
    for i in range(seg + 1):
        a = math.pi * i / seg
        for r in (r_in, r_out):
            for y in (-depth / 2.0, depth / 2.0):
                verts.append(bm.verts.new((r * math.cos(a), y, r * math.sin(a))))
    for i in range(seg):
        q = [verts[i * 4 + k] for k in range(4)]
        n = [verts[(i + 1) * 4 + k] for k in range(4)]
        for f in ((q[0], q[1], n[1], n[0]), (q[2], q[3], n[3], n[2]), (q[0], q[2], n[2], n[0]),
                  (q[1], q[3], n[3], n[1])):
            bm.faces.new(f)
    ob = mesh_obj(name, bm)
    ob.location = at
    ob.rotation_euler = (0, 0, math.radians(rot))
    return ob


def apply_scale_shade(ob, smooth=False):
    if smooth and ob.type == "MESH":
        for p in ob.data.polygons:
            p.use_smooth = True


# ----------------------------------------------------------------------------------------------- terrain
def fbm(x, y, scale, octaves=5, seed=0):
    p = Vector((x / scale + seed * 13.1, y / scale - seed * 7.7, seed * 0.37))
    return noise.fractal(p, 0.55, 2.0, octaves, noise_basis="PERLIN_ORIGINAL")


def height_function(g):
    """Ground height: noise amplitude `amp`, feature size `scale`; `flat` zones keep play areas level;
    `slope` tilts the ground (e.g. a beach falling to the water); `dunes` adds long ridges."""
    amp, scale, seed = g.get("amp", 0.0), g.get("scale", 60.0), g.get("seed", 1)
    flats = g.get("flat", [])
    slope = g.get("slope")
    dunes = g.get("dunes")

    def h(x, y):
        z = amp * fbm(x, y, scale, seed=seed) if amp else 0.0
        if dunes:
            z += dunes["amp"] * (0.5 + 0.5 * math.sin((x * math.cos(dunes.get("dir", 0)) + y * math.sin(dunes.get("dir", 0)))
                                                      / dunes["wave"] * 2 * math.pi + 2.0 * fbm(x, y, dunes["wave"] * 2, seed=seed + 3)))
        if slope:
            ax = slope.get("axis", "y")
            v = y if ax == "y" else x
            z += (v - slope.get("from", 0.0)) * slope["grade"]
        for f in flats:
            d = math.hypot(x - f["at"][0], y - f["at"][1])
            r, fall = f["r"], f.get("fall", 20.0)
            if d < r + fall:
                w = 1.0 if d <= r else 1.0 - (d - r) / fall
                w = w * w * (3 - 2 * w)
                z = z * (1 - w) + f.get("z", 0.0) * w
        return z
    return h


GROUND_H = lambda x, y: 0.0


def build_ground(g):
    global GROUND_H
    c = col("TERRAIN")
    if g.get("type") == "none":
        return
    size = g.get("size", [400, 400])
    if g.get("type") == "terrain":
        GROUND_H = height_function(g)
        n = 64 if QUICK else int(min(400, max(64, max(size) / g.get("res", 2.0))))
        ob = grid("ground", size[0], size[1], n, n, GROUND_H, at=tuple(g.get("at", (0, 0, 0))))
        apply_scale_shade(ob, smooth=True)
    else:
        ob = grid("ground", size[0], size[1], 2, 2, at=tuple(g.get("at", (0, 0, 0))))
        GROUND_H = lambda x, y, z0=g.get("at", (0, 0, 0))[2]: z0
    link(ob, c, g.get("c", "ground"))


def ground_z(x, y):
    return GROUND_H(x, y)


# ----------------------------------------------------------------------------------------------- element builders
def b_box(e, c):
    ob = box(e.get("name", "box"), e["size"], e["at"], e.get("rot", 0), base=e.get("base", True))
    link(ob, c, e.get("c"))
    return 1


def b_floor(e, c):
    sx, sy = e["size"]
    ob = box(e.get("name", "floor"), (sx, sy, e.get("thick", 0.3)), (e["at"][0], e["at"][1], e["at"][2] - e.get("thick", 0.3)),
             e.get("rot", 0))
    link(ob, c, e.get("c"))
    return 1


def b_steps(e, c):
    n, rise, run, w = e["count"], e.get("rise", 0.18), e.get("run", 0.35), e["width"]
    a = Vector(e["at"])
    rot = math.radians(e.get("rot", 0))
    d = Vector((-math.sin(rot), math.cos(rot), 0))
    for i in range(n):
        p = a + d * (run * (i + 0.5))
        ob = box("step_%d" % i, (w, run, rise * (n - i)), (p.x, p.y, a.z), e.get("rot", 0))
        link(ob, c, e.get("c"))
    return n


def _points_along(e):
    a, b = Vector(e["from"]), Vector(e["to"])
    n = e["count"]
    return [a.lerp(b, i / max(1, n - 1)) for i in range(n)]


def b_columns(e, c):
    """A row of columns from `from` to `to`, optional base and capital blocks."""
    r, h = e.get("r", 0.4), e["h"]
    for i, p in enumerate(_points_along(e)):
        z = p.z if e.get("abs_z") else ground_z(p.x, p.y) + p.z
        ob = cyl("col_%d" % i, r, h, (p.x, p.y, z), seg=e.get("seg", 16), r2=r * e.get("taper", 1.0))
        apply_scale_shade(ob, True)
        link(ob, c, e.get("c"))
        if e.get("cap", True):
            link(box("cap_%d" % i, (r * 2.8, r * 2.8, r * 0.7), (p.x, p.y, z + h)), c, e.get("c_cap", e.get("c")))
            link(box("base_%d" % i, (r * 2.6, r * 2.6, r * 0.5), (p.x, p.y, z)), c, e.get("c_cap", e.get("c")))
    return e["count"]


def b_arcade(e, c):
    """Columns with arches between them and an entablature on top."""
    pts = _points_along(e)
    r, h = e.get("r", 0.4), e["h"]
    b_columns(dict(e, cap=True), c)
    a, bpt = Vector(e["from"]), Vector(e["to"])
    ang = math.degrees(math.atan2(bpt.y - a.y, bpt.x - a.x))
    for i in range(len(pts) - 1):
        m = (pts[i] + pts[i + 1]) / 2
        span = (pts[i + 1] - pts[i]).length - r * 2.8
        z = (m.z if e.get("abs_z") else ground_z(m.x, m.y) + m.z) + h + r * 0.7
        link(arch("arch_%d" % i, span, e.get("arch_thick", 0.5), r * 2.2, (m.x, m.y, z), ang), c, e.get("c_arch", e.get("c")))
    L = (bpt - a).length + r * 3
    mid = (a + bpt) / 2
    z = (mid.z if e.get("abs_z") else ground_z(mid.x, mid.y) + mid.z) + h + r * 0.7
    top = e.get("entab", 1.2)
    span = (pts[1] - pts[0]).length if len(pts) > 1 else 3
    link(box("entablature", (L, r * 2.6, top), (mid.x, mid.y, z + span / 2.0 + e.get("arch_thick", 0.5) * 0.5), ang),
         c, e.get("c_top", e.get("c")))
    return len(pts)


def b_wall(e, c):
    """A straight wall from `from` to `to`; `openings` are [t (0..1), width, height] doorways."""
    a, b = Vector(e["from"]), Vector(e["to"])
    L, h, t = (b - a).length, e["h"], e.get("thick", 0.8)
    ang = math.degrees(math.atan2(b.y - a.y, b.x - a.x))
    d = (b - a).normalized()
    cuts = sorted(e.get("openings", []))
    segs, s = [], 0.0
    for tt, w, oh in cuts:
        c0 = tt * L - w / 2
        segs.append((s, c0, h))
        segs.append((c0, c0 + w, -oh))
        s = c0 + w
    segs.append((s, L, h))
    n = 0
    for s0, s1, hh in segs:
        if s1 - s0 <= 0.01:
            continue
        m = a + d * ((s0 + s1) / 2)
        z = m.z if e.get("abs_z") else ground_z(m.x, m.y) + m.z
        if hh > 0:
            link(box("wall_%d" % n, (s1 - s0, t, hh), (m.x, m.y, z), ang), c, e.get("c"))
        else:
            link(box("lintel_%d" % n, (s1 - s0, t, h + hh), (m.x, m.y, z - hh), ang), c, e.get("c"))
        n += 1
    if e.get("crenel"):
        k = int(L / 1.6)
        for i in range(k):
            m = a + d * (L * (i + 0.5) / k)
            z = (m.z if e.get("abs_z") else ground_z(m.x, m.y) + m.z) + h
            link(box("merlon_%d" % i, (0.8, t * 1.05, 0.9), (m.x, m.y, z), ang), c, e.get("c"))
    return n


def b_roof(e, c):
    """Flat slab or a pitched roof (`pitch` metres of rise) over a rectangle."""
    sx, sy = e["size"]
    at = Vector(e["at"])
    if e.get("pitch"):
        bm = bmesh.new()
        p = e["pitch"]
        v = [bm.verts.new(x) for x in ((-sx / 2, -sy / 2, 0), (sx / 2, -sy / 2, 0), (sx / 2, sy / 2, 0), (-sx / 2, sy / 2, 0),
                                       (-sx / 2, 0, p), (sx / 2, 0, p))]
        for f in ((v[0], v[1], v[5], v[4]), (v[3], v[4], v[5], v[2]), (v[0], v[4], v[3]), (v[1], v[2], v[5]),
                  (v[0], v[3], v[2], v[1])):
            bm.faces.new(f)
        ob = mesh_obj("roof", bm)
        ob.location = at
        ob.rotation_euler = (0, 0, math.radians(e.get("rot", 0)))
    else:
        ob = box("roof", (sx, sy, e.get("thick", 0.6)), at, e.get("rot", 0))
    link(ob, c, e.get("c"))
    return 1


def b_mountain(e, c):
    """A mountain: displaced cone, crag noise, optional snow cap colour band via a second object."""
    r, h = e["r"], e["h"]
    seed = e.get("seed", 3)
    bm = bmesh.new()
    n = 48 if QUICK else 128
    bmesh.ops.create_grid(bm, x_segments=n, y_segments=n, size=r)
    for v in bm.verts:
        d = math.hypot(v.co.x, v.co.y) / r
        base = max(0.0, 1.0 - d) ** e.get("shape", 1.3)
        crag = fbm(v.co.x, v.co.y, r * 0.18, octaves=6, seed=seed)
        v.co.z = h * base * (1.0 + e.get("crag", 0.35) * crag) - (0 if d < 1 else 2)
    if e.get("as_ground"):                       # trees and rocks then sit on the mountain
        global GROUND_H
        ax, ay, az = e["at"]
        shape, crag_k = e.get("shape", 1.3), e.get("crag", 0.35)

        def mh(x, y):
            d = math.hypot(x - ax, y - ay) / r
            return az + h * max(0.0, 1.0 - d) ** shape * (1.0 + crag_k * fbm(x - ax, y - ay, r * 0.18, octaves=6, seed=seed))
        GROUND_H = mh
    ob = mesh_obj(e.get("name", "mountain"), bm)
    ob.location = e["at"]
    ob.rotation_euler = (0, 0, math.radians(e.get("tilt", 0)))
    apply_scale_shade(ob, True)
    link(ob, c, e.get("c"))
    STATS["mountain_peak"] = e["at"][2] + h
    return 1


def b_trees(e, c):
    """Scattered blockout trees: `kind` pine (cone over trunk) or broad (sphere crown)."""
    rnd = random.Random(e.get("seed", 7))
    cx, cy = e["center"]
    sx, sy = e["size"]
    n = e["count"] // (4 if QUICK else 1)
    lo, hi = e.get("h", [6, 12])
    avoid = e.get("avoid", [])
    placed = 0
    for i in range(n * 3):
        if placed >= n:
            break
        x = cx + (rnd.random() - 0.5) * sx
        y = cy + (rnd.random() - 0.5) * sy
        if any(math.hypot(x - a[0], y - a[1]) < a[2] for a in avoid):
            continue
        z = ground_z(x, y) if not e.get("on") else e["on"](x, y)
        if e.get("zmin") is not None and z < e["zmin"]:
            continue
        hh = lo + rnd.random() * (hi - lo)
        if e.get("kind", "pine") == "pine":
            link(cyl("trunk", hh * 0.03, hh * 0.3, (x, y, z), seg=6), c, e.get("c_trunk", "bark"))
            link(cyl("crown", hh * 0.22, hh * 0.8, (x, y, z + hh * 0.2), seg=8, r2=0.0), c, e.get("c", "foliage"))
        else:
            link(cyl("trunk", hh * 0.04, hh * 0.55, (x, y, z), seg=6), c, e.get("c_trunk", "bark"))
            cr = sphere("crown", hh * 0.32, (x, y, z + hh * 0.7), (1, 1, 0.75), seg=10)
            apply_scale_shade(cr, True)
            link(cr, c, e.get("c", "foliage"))
            if e.get("blossom"):
                for k in range(5):
                    a = rnd.random() * 6.28
                    link(sphere("bloom", hh * 0.08, (x + math.cos(a) * hh * 0.25, y + math.sin(a) * hh * 0.25,
                                                     z + hh * (0.75 + rnd.random() * 0.2)), seg=6), c, e["blossom"])
        placed += 1
    return placed


def b_rocks(e, c):
    rnd = random.Random(e.get("seed", 11))
    cx, cy = e["center"]
    sx, sy = e["size"]
    n = e["count"] // (3 if QUICK else 1)
    lo, hi = e.get("r", [0.2, 1.0])
    for i in range(n):
        x = cx + (rnd.random() - 0.5) * sx
        y = cy + (rnd.random() - 0.5) * sy
        r = lo + rnd.random() * (hi - lo)
        ob = sphere("rock", r, (x, y, ground_z(x, y) + r * 0.2),
                    (1 + rnd.random() * 0.6, 1 + rnd.random() * 0.4, 0.5 + rnd.random() * 0.3), seg=8)
        ob.rotation_euler = (rnd.random(), rnd.random(), rnd.random() * 6)
        link(ob, c, e.get("c", "rock"))
    return n


def b_scatter(e, c):
    """Small clutter (shells, petals, debris, coins): flat discs or tiny boxes on the ground."""
    rnd = random.Random(e.get("seed", 5))
    cx, cy = e["center"]
    sx, sy = e["size"]
    n = e["count"] // (4 if QUICK else 1)
    s = e.get("s", 0.15)
    z0 = e.get("z")
    for i in range(n):
        x = cx + (rnd.random() - 0.5) * sx
        y = cy + (rnd.random() - 0.5) * sy
        z = z0 if z0 is not None else ground_z(x, y)
        ob = cyl("bit", s, s * 0.15, (x, y, z), seg=6)
        ob.rotation_euler = (rnd.random() * 0.3, rnd.random() * 0.3, rnd.random() * 6)
        link(ob, c, e.get("c"))
    return n


def b_sphere(e, c):
    """A ball (a prop, a jewel, a dome): `at` is its centre unless `on_ground`, then it rests on the ground."""
    x, y, z = e["at"]
    if e.get("on_ground"):
        z = ground_z(x, y) + e["r"]
    ob = sphere(e.get("name", "sphere"), e["r"], (x, y, z), tuple(e.get("scale", (1, 1, 1))), seg=24)
    apply_scale_shade(ob, True)
    link(ob, c, e.get("c"))
    return 1


def b_water(e, c):
    sx, sy = e["size"]
    ob = grid(e.get("name", "water"), sx, sy, 2, 2, at=tuple(e["at"]))
    link(ob, c, e.get("c", "sea_water"))
    return 1


def b_huts(e, c):
    """Simple huts: walls + pitched roof, at listed [x, y, rot]."""
    w, d, h = e.get("size", [4, 3, 2.2])
    for i, (x, y, r) in enumerate(e["at"]):
        z = ground_z(x, y)
        link(box("hut_%d" % i, (w, d, h), (x, y, z), r), c, e.get("c"))
        rf = box("hutroof_%d" % i, (w * 1.2, d * 1.25, 0.25), (x, y, z + h), r)
        link(rf, c, e.get("c_roof", e.get("c")))
        link(cyl("hutpeak_%d" % i, max(w, d) * 0.62, h * 0.55, (x, y, z + h + 0.2), seg=4, r2=0.05,
                 rot=(0, 0, math.radians(r + 45))), c, e.get("c_roof", e.get("c")))
    return len(e["at"])


def b_tents(e, c):
    w = e.get("r", 3.0)
    for i, (x, y) in enumerate(e["at"]):
        z = ground_z(x, y)
        link(cyl("tent_%d" % i, w, w * 1.1, (x, y, z), seg=e.get("seg", 8), r2=0.08), c, e.get("c"))
    return len(e["at"])


def b_banners(e, c):
    """Poles with a cloth panel, at listed [x, y]."""
    h = e.get("h", 6.0)
    for i, (x, y) in enumerate(e["at"]):
        z = ground_z(x, y)
        link(cyl("pole_%d" % i, 0.06, h, (x, y, z), seg=6), c, e.get("c_pole", "wood"))
        link(box("flag_%d" % i, (1.4, 0.04, 2.2), (x + 0.75, y, z + h - 2.4)), c, e.get("c"))
    return len(e["at"])


def b_lattice(e, c):
    """A carved screen (jali): a frame with a grid of thin bars; `at` is its bottom centre, facing -Y after `rot`."""
    w, h = e["size"]
    t = e.get("bar", 0.05)
    n = e.get("cells", 12)
    at = Vector(e["at"])
    obs = [box("jali_top", (w, 0.12, 0.12), at + Vector((0, 0, h))), box("jali_bot", (w, 0.12, 0.12), at)]
    for i in range(n + 1):
        x = -w / 2 + w * i / n
        obs.append(box("jv", (t, 0.08, h), at + Vector((x, 0, 0))))
    m = int(n * h / w)
    for j in range(m + 1):
        obs.append(box("jh", (w, 0.08, t), at + Vector((0, 0, h * j / max(1, m)))))
    for k in range(n):
        for j in range(m):
            cx, cz = -w / 2 + w * (k + 0.5) / n, h * (j + 0.5) / max(1, m)
            d = box("jd", (t * 0.8, 0.06, (w / n) * 1.3), at + Vector((cx, 0, cz - (w / n) * 0.65)))
            d.rotation_euler = (0, math.radians(45 if (k + j) % 2 else -45), 0)
            obs.append(d)
    rot = math.radians(e.get("rot", 0))
    for ob in obs:
        rel = ob.location - at
        ob.location = at + Vector((rel.x * math.cos(rot) - rel.y * math.sin(rot), rel.x * math.sin(rot) + rel.y * math.cos(rot), rel.z))
        ob.rotation_euler.z += rot
        link(ob, c, e.get("c"))
    return len(obs)


def b_panels(e, c):
    """Painted panels on a wall (frescoes): each [x, y, z, w, h, colour, rot]."""
    for i, p in enumerate(e["items"]):
        x, y, z, w, h, colr, r = p
        link(box("panel_%d" % i, (w, 0.05, h), (x, y, z), r), c, colr)
        link(box("frame_%d" % i, (w + 0.16, 0.04, 0.08), (x, y - 0.01, z + h), r), c, e.get("c_frame", "trim"))
    return len(e["items"])


def b_table(e, c):
    L, W, H = e["size"]
    x, y, z = e["at"]
    link(box("tabletop", (L, W, 0.12), (x, y, z + H - 0.12), e.get("rot", 0)), c, e.get("c"))
    link(box("tablebase", (L * 0.95, W * 0.6, H - 0.12), (x, y, z), e.get("rot", 0)), c, e.get("c"))
    if e.get("seats"):
        for s in (-1, 1):
            link(box("bench", (L, 0.5, 0.45), (x, y + s * (W / 2 + 0.6), z), e.get("rot", 0)), c, e.get("c_seat", e.get("c")))
    return 1


def b_torches(e, c):
    for i, (x, y, z) in enumerate(e["at"]):
        link(cyl("torch_%d" % i, 0.05, 0.6, (x, y, z), seg=6), c, "wood")
        fl = sphere("flame_%d" % i, 0.12, (x, y, z + 0.7), (1, 1, 1.6), seg=8)
        fl.visible_shadow = False                # the light sits inside the flame: never let the flame block it
        link(fl, c, e.get("c", "fire_glow"))
        ld = bpy.data.lights.new("torch_%d" % i, "POINT")
        ld.energy, ld.color, ld.shadow_soft_size = e.get("energy", 300.0), hex_rgb(PAL.get("torchlight", "#ffa04a")), 0.15
        ld.use_shadow = len(e["at"]) <= e.get("max_shadowed", 6)   # dozens of shadowed lights stall Eevee
        lo = bpy.data.objects.new("torchlight_%d" % i, ld)
        lo.location = (x, y, z + 0.75)
        col("LIGHTS").objects.link(lo)
    return len(e["at"])


def b_fountain(e, c):
    x, y, z = e["at"]
    r = e.get("r", 3.0)
    link(cyl("basin", r, 0.7, (x, y, z), seg=32), c, e.get("c"))
    link(cyl("basin_water", r * 0.9, 0.05, (x, y, z + 0.62), seg=32), c, e.get("c_water", "fountain_water"))
    link(cyl("spout", 0.25, 2.2, (x, y, z), seg=12), c, e.get("c"))
    link(cyl("bowl", r * 0.35, 0.3, (x, y, z + 2.2), seg=24), c, e.get("c"))
    return 1


def b_shell(e, c):
    """Kurma's shell: a flattened dome with hexagonal plate ridges."""
    r = e["r"]
    ob = sphere("shell", r, e["at"], (1, 1, e.get("flat", 0.35)), seg=48)
    apply_scale_shade(ob, True)
    link(ob, c, e.get("c"))
    n = e.get("plates", 7)
    for i in range(n):
        for j in range(n):
            px, py = (i - n / 2 + 0.5) * r * 1.6 / n, (j - n / 2 + 0.5) * r * 1.6 / n + (i % 2) * r * 0.8 / n
            d = math.hypot(px, py) / r
            if d > 0.85:
                continue
            pz = e["at"][2] + r * e.get("flat", 0.35) * math.sqrt(max(0, 1 - d * d))
            link(cyl("plate", r * 0.8 / n, r * 0.01, (e["at"][0] + px, e["at"][1] + py, pz), seg=6), c, e.get("c_plates", e.get("c")))
    return 1


def b_figures(e, c):
    """1.8 m scale figures (capsules) for scale and staging."""
    h = e.get("h", 1.8)
    for i, (x, y) in enumerate(e["at"]):
        z = ground_z(x, y) if e.get("z") is None else e["z"]
        ob = cyl("figure_%d" % i, h * 0.13, h * 0.78, (x, y, z), seg=10)
        link(ob, c, e.get("c", "figure"))
        link(sphere("head_%d" % i, h * 0.1, (x, y, z + h * 0.88), seg=10), c, e.get("c", "figure"))
    return len(e["at"])


def b_crowd(e, c):
    """A block of scale figures on a grid, for army and court masses."""
    rnd = random.Random(e.get("seed", 3))
    cx, cy = e["center"]
    sx, sy = e["size"]
    sp = e.get("spacing", 1.5)
    pts = []
    nx, ny = int(sx / sp), int(sy / sp)
    step = 3 if QUICK else 1
    for i in range(0, nx, step):
        for j in range(0, ny, step):
            pts.append((cx - sx / 2 + (i + 0.5) * sp + (rnd.random() - 0.5) * sp * 0.4,
                        cy - sy / 2 + (j + 0.5) * sp + (rnd.random() - 0.5) * sp * 0.4))
    return b_figures(dict(e, at=pts), c)


def b_cloud_bank(e, c):
    """Mist or cloud masses: soft spheres in a band."""
    rnd = random.Random(e.get("seed", 9))
    cx, cy, cz = e["center"]
    sx, sy = e["size"]
    for i in range(e["count"]):
        r = e.get("r", 20) * (0.6 + rnd.random() * 0.8)
        ob = sphere("cloud", r, (cx + (rnd.random() - 0.5) * sx, cy + (rnd.random() - 0.5) * sy, cz + rnd.random() * r * 0.3),
                    (1.6, 1.2, 0.5), seg=12)
        apply_scale_shade(ob, True)
        link(ob, c, e.get("c", "mist"))
    return e["count"]


def b_torus(e, c):
    """A ring (a serpent's coils around a mountain, a rope): major radius R, tube radius r, at `at`."""
    bm = bmesh.new()
    R, r = e["R"], e["r"]
    nu, nv = 64, 12
    vs = []
    for i in range(nu):
        a = 2 * math.pi * i / nu
        row = []
        for j in range(nv):
            b = 2 * math.pi * j / nv
            row.append(bm.verts.new(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a),
                                     r * math.sin(b) + e.get("rise", 0.0) * i / nu)))
        vs.append(row)
    for i in range(nu - (0 if not e.get("rise") else 1)):
        for j in range(nv):
            bm.faces.new((vs[i][j], vs[(i + 1) % nu][j], vs[(i + 1) % nu][(j + 1) % nv], vs[i][(j + 1) % nv]))
    ob = mesh_obj(e.get("name", "ring"), bm)
    ob.location = e["at"]
    apply_scale_shade(ob, True)
    link(ob, c, e.get("c"))
    return 1


BUILDERS = dict(torus=b_torus, sphere=b_sphere, box=b_box, floor=b_floor, steps=b_steps, columns=b_columns, arcade=b_arcade, wall=b_wall, roof=b_roof,
                mountain=b_mountain, trees=b_trees, rocks=b_rocks, scatter=b_scatter, water=b_water, huts=b_huts,
                tents=b_tents, banners=b_banners, lattice=b_lattice, panels=b_panels, table=b_table, torches=b_torches,
                fountain=b_fountain, shell=b_shell, figures=b_figures, crowd=b_crowd, clouds=b_cloud_bank)


# ----------------------------------------------------------------------------------------------- light, world, camera
def build_light(L):
    w = bpy.data.worlds.new("WORLD_" + STATE)
    scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes.get("Background")
    sky_col = hex_rgb(PAL.get("sky", "#9fb4c8"))
    bg.inputs["Color"].default_value = (*sky_col, 1)
    bg.inputs["Strength"].default_value = L.get("sky_strength", 1.0)
    if L.get("fog") and arg("fog", flag=True):     # off by default: Eevee world volumes go black at landscape scale
        # aerial perspective: a scatter-only world volume, limited to the Eevee volume range
        vol = nt.nodes.new("ShaderNodeVolumeScatter")
        vol.inputs["Density"].default_value = L["fog"]
        vol.inputs["Color"].default_value = (*hex_rgb(PAL.get("fog", PAL.get("sky", "#c8c8c8"))), 1)
        nt.links.new(vol.outputs[0], nt.nodes.get("World Output").inputs["Volume"])
        try:
            scene.eevee.volumetric_start = 0.5
            scene.eevee.volumetric_end = L.get("fog_end", 1500.0)
            scene.eevee.volumetric_tile_size = "8"
        except Exception:
            pass
    if L.get("sun", True):
        sd = bpy.data.lights.new("SUN", "SUN")
        sd.energy = L.get("sun_energy", 4.0)
        sd.color = hex_rgb(PAL.get("sunlight", "#fff1dc"))
        sd.angle = math.radians(L.get("sun_softness", 1.5))
        so = bpy.data.objects.new("SUN", sd)
        el, az = math.radians(L.get("sun_elev", 40)), math.radians(L.get("sun_az", 135))
        so.rotation_euler = Euler((math.pi / 2 - el, 0, az), "XYZ")
        col("LIGHTS").objects.link(so)
    for i, p in enumerate(L.get("points", [])):
        ld = bpy.data.lights.new("P%d" % i, p.get("type", "POINT"))
        ld.energy = p["energy"]
        ld.color = hex_rgb(PAL.get(p.get("c", "sunlight"), p.get("c", "#ffffff")))
        if ld.type == "AREA":
            ld.size = p.get("size", 4)
        else:
            ld.shadow_soft_size = p.get("soft", 0.5)
        lo = bpy.data.objects.new("P%d" % i, ld)
        lo.location = p["at"]
        if p.get("aim"):
            lo.rotation_euler = (Vector(p["aim"]) - Vector(p["at"])).to_track_quat("-Z", "Y").to_euler()
        col("LIGHTS").objects.link(lo)


def build_cameras(cams):
    out = []
    for cm in cams:
        cd = bpy.data.cameras.new("CAM_" + cm["name"])
        cd.lens = cm.get("lens", 35)
        cd.sensor_width = 36
        cd.clip_start, cd.clip_end = 0.05, cm.get("clip", 20000)
        co = bpy.data.objects.new("CAM_" + cm["name"], cd)
        pos, aim = Vector(cm["pos"]), Vector(cm["aim"])
        if cm.get("ground_rel"):                 # pos z is height above the ground under the camera
            pos.z += ground_z(pos.x, pos.y)
        if cm.get("aim_ground_rel"):             # aim z is height above the ground under the aim point
            aim.z += ground_z(aim.x, aim.y)
        co.location = pos
        co.rotation_euler = (aim - pos).to_track_quat("-Z", "Y").to_euler()
        col("CAMERAS").objects.link(co)
        out.append((cm, co))
    return out


def setup_render():
    r = scene.render
    for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
        try:
            r.engine = eng
            break
        except TypeError:
            continue
    try:
        scene.eevee.taa_render_samples = 16 if QUICK else 48
        scene.eevee.use_shadows = True
    except Exception:
        pass
    r.resolution_x, r.resolution_y = (960, 402) if QUICK else (1600, 670)
    r.resolution_percentage = 100
    im = r.image_settings
    if hasattr(im, "media_type"):
        im.media_type = "IMAGE"
    im.file_format, im.color_mode = "PNG", "RGB"
    vs = scene.view_settings
    try:
        vs.view_transform = "AgX"
        vs.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    vs.exposure = SPEC.get("light", {}).get("exposure", 0.0)


# ----------------------------------------------------------------------------------------------- main
def main():
    build_ground(SPEC.get("ground", {"type": "none"}))
    for i, e in enumerate(SPEC.get("elements", [])):
        if e.get("states") and STATE not in e["states"]:
            continue
        kind = e["type"]
        c = col(e.get("group", kind.upper()))
        n = BUILDERS[kind](e, c)
        STATS["elements"][e.get("label", "%s_%d" % (kind, i))] = n
    light = dict(SPEC.get("light", {}))
    light.update(SPEC.get("light_states", {}).get(STATE, {}))
    SPEC["light"] = light
    build_light(light)
    cams = build_cameras(SPEC.get("cameras", []))
    setup_render()
    polys = sum(len(o.data.polygons) for o in scene.objects if o.type == "MESH")
    STATS.update(id=SPEC["id"], state=STATE, objects=len(scene.objects), polygons=polys, renders=[])
    blend = os.path.join(OUT, "%s_blockout_%s.blend" % (SPEC["id"], STATE))
    bpy.ops.wm.save_as_mainfile(filepath=blend)
    for cm, co in cams:
        scene.camera = co
        p = os.path.join(OUT, "renders", "%s_%s_%s.png" % (SPEC["id"], STATE, cm["name"]))
        scene.render.filepath = p
        bpy.ops.render.render(write_still=True)
        STATS["renders"].append(p)
    if arg("usd", flag=True):
        try:
            bpy.ops.wm.usd_export(filepath=os.path.join(OUT, "%s_blockout.usd" % SPEC["id"]), export_materials=True)
            STATS["usd"] = True
        except Exception as ex:
            STATS["usd"] = str(ex)
    json.dump(STATS, open(os.path.join(OUT, "%s_blockout_%s.json" % (SPEC["id"], STATE)), "w"), indent=1)
    print("env_blockout: %s [%s] %d objects, %d polygons, %d renders" % (SPEC["id"], STATE, STATS["objects"], polys,
                                                                       len(STATS["renders"])))


main()
