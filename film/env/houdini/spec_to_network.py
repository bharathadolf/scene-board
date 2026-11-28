#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Turns a set requirement spec (film/env/specs/EN-xx.json) into Houdini node networks for the MCP's
build_network: one SOP network that rebuilds the set procedurally from native nodes, and one LOP network
that publishes it as USD.

    python spec_to_network.py EN-01 > EN-01.network.json

The SOP network (/obj/EN_xx) has one branch per spec element: a generator (box, tube, torus, grid,
heightfield...) or a copy-to-points of a kit piece onto points, placed by ray onto the terrain where the
spec places things on the ground, then `name` (prim attribute `name` = <group>/<label>) and `color`
(palette Cd, linear). Branches merge per group (TERRAIN, ARCHITECTURE, ...) into ALL -> OUT.
Terrain is a heightfield (noise, slope, dunes, flat play areas) kept as layers, converted to polygons once.

Coordinates: the spec is Blender (metres, Z up); Houdini is Y up: H(x, y, z) = (Bx, Bz, -By); a rotation
of r degrees about Blender Z is r degrees about Houdini Y.
Blockout-only atmosphere (`clouds`) and lights are not rebuilt here: they belong to lookdev.
"""
import json
import math
import os
import random
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SPECS = os.path.join(os.path.dirname(HERE), "specs")


def H(p):
    return [round(p[0], 4), round(p[2], 4), round(-p[1], 4)]


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return [round((v / 12.92) if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4, 4) for v in c]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")[:40] or "x"


class Net:
    def __init__(self, spec):
        self.spec = spec
        self.nodes = []
        self.groups = {}
        pal = dict(spec.get("palette", {}).get("base", {}))
        pal.update(spec.get("palette", {}).get(spec["states"][0], {}))
        self.pal = pal
        self.ground = None          # node name of the polygon terrain, rays land on it
        self.ground_z = 0.0         # flat ground height (Blender z) when there is no terrain
        self.n = 0
        self.multi = False

    def add(self, type_, name, parms=None, inputs=None, **kw):
        d = dict(type=type_, name=name)
        if parms:
            d["parms"] = parms
        if inputs:
            d["inputs"] = inputs
        d.update(kw)
        self.nodes.append(d)
        return name

    def colour(self, key):
        h = self.pal.get(key or "", key if str(key or "").startswith("#") else "#9a968e")
        return lin(h)

    def finish(self, src, group, label, ckey):
        p = self.p
        nm = self.add("name", p + "name", {"numnames": 1, "group1": "", "name1": "%s/%s" % (group.lower(), slug(label))},
                      [src])
        if self.multi:                  # the builder coloured its parts itself
            out = self.add("null", p + "out", None, [nm])
        else:
            out = self.add("color", p + "out", {"class": 1, "color": self.colour(ckey)}, [nm])
        self.groups.setdefault(group, []).append(out)

    # ---- points: explicit list (Blender x, y, z or None for "on the ground")
    def points(self, pts, abs_z=None):
        """pts: [(bx, by, bz_or_None)]. Returns a node of points at their final heights."""
        p = self.p
        on_ground = any(z is None for _, _, z in pts)
        lift = 2000.0
        hp = [H((x, y, (lift if z is None and self.ground else (self.ground_z if z is None else z))))
              for x, y, z in pts]
        if len(hp) >= 4:                      # evenly spaced row -> one Line SOP
            n = len(hp) - 1
            d = [(hp[-1][k] - hp[0][k]) / n for k in range(3)]
            if all(abs(hp[i][k] - (hp[0][k] + d[k] * i)) < 1e-3 for i in range(len(hp)) for k in range(3)):
                L = sum((hp[-1][k] - hp[0][k]) ** 2 for k in range(3)) ** 0.5
                src = self.add("line", p + "pts", {"origin": [round(v, 3) for v in hp[0]],
                                                   "dir": [round(hp[-1][k] - hp[0][k], 3) for k in range(3)],
                                                   "dist": round(L, 3), "points": len(hp)})
                if on_ground and self.ground:
                    src = self.ray(src)
                return src
        parms = {"points": len(pts)}
        for i, (x, y, z) in enumerate(pts):
            zz = (lift if z is None and self.ground else (self.ground_z if z is None else z))
            parms["usept%d" % i] = 1
            parms["pt%d" % i] = H((x, y, zz))
        src = self.add("add", p + "pts", parms)
        if on_ground and self.ground:
            src = self.ray(src)
        return src

    def ray(self, src, target=None):
        p = self.p
        r = self.add("ray", p + "ray", {"method": "project", "dirmethod": "vector", "dir": [0, -1, 0],
                                         "newgrp": 1, "hitgrp": "hit"},
                     [src, target or self.ground], override_expression=True)
        return self.add("blast", p + "keephits", {"group": "hit", "negate": 1}, [r])

    def area_points(self, center, size, count, seed, target=None):
        """count random points over a Blender rectangle, dropped onto the ground (or a target)."""
        p = self.p
        g = self.add("grid", p + "area", {"orient": "zx", "size": [size[0], size[1]], "rows": 2, "cols": 2,
                                          "t": H((center[0], center[1], 2000.0))})
        s = self.add("scatter::2.0", p + "scatter", {"npts": int(count), "seed": seed}, [g])
        tgt = target or self.ground
        if tgt:
            return self.ray(s, tgt)
        return self.add("xform", p + "drop", {"t": [0, self.ground_z - 2000.0, 0]}, [s])

    def copy(self, piece, pts, pscale=None):
        p = self.p
        if pscale:
            pts = self.add("attribrandomize", p + "pscale", {"class": "point", "name": "pscale", "dimensions": 1,
                                                             "distribution": "uniform", "min": [pscale[0], 0, 0, 0],
                                                             "max": [pscale[1], 0, 0, 0], "seed": self.n}, [pts])
        return self.add("copytopoints::2.0", p + "copy", {"pack": 0}, [piece, pts])

    # ---- kit pieces (unit pieces with their origin at the base)
    def piece_column(self, r, h, taper, seg, cap):
        p = self.p
        parts = [self.add("tube", p + "shaft", {"type": "poly", "orient": "y", "cap": 1, "rad": [r, r * taper],
                                                 "height": h, "cols": seg, "t": [0, h / 2.0, 0]})]
        if cap:
            parts.append(self.add("box", p + "capital", {"size": [r * 2.8, r * 0.7, r * 2.8], "t": [0, h + r * 0.35, 0]}))
            parts.append(self.add("box", p + "plinth", {"size": [r * 2.6, r * 0.5, r * 2.6], "t": [0, r * 0.25, 0]}))
        return self.add("merge", p + "piece", None, parts) if len(parts) > 1 else parts[0]

    def piece_figure(self, h):
        p = self.p
        b = self.add("tube", p + "body", {"type": "poly", "orient": "y", "cap": 1, "rad": [h * 0.13, h * 0.13],
                                           "height": h * 0.78, "cols": 10, "t": [0, h * 0.39, 0]})
        hd = self.add("sphere", p + "head", {"type": "polymesh", "rad": [h * 0.1] * 3, "t": [0, h * 0.88, 0],
                                              "rows": 8, "cols": 10})
        return self.add("merge", p + "piece", None, [b, hd])

    # ---- element builders
    def e_box(self, e):
        sx, sy, sz = e["size"]
        x, y, z = e["at"]
        zc = z + sz / 2.0 if e.get("base", True) else z
        return self.add("box", self.p + "box", {"size": [sx, sz, sy], "t": H((x, y, zc)), "r": [0, e.get("rot", 0), 0]})

    def e_floor(self, e):
        sx, sy = e["size"]
        t = e.get("thick", 0.3)
        x, y, z = e["at"]
        return self.add("box", self.p + "floor", {"size": [sx, t, sy], "t": H((x, y, z - t / 2.0)), "r": [0, e.get("rot", 0), 0]})

    def e_sphere(self, e):
        x, y, z = e["at"]
        if e.get("on_ground"):
            z = self.ground_z + e["r"]
        s = e.get("scale", [1, 1, 1])
        return self.add("sphere", self.p + "sphere", {"type": "polymesh", "rad": [e["r"] * s[0], e["r"] * s[2], e["r"] * s[1]],
                                                      "t": H((x, y, z)), "rows": 16, "cols": 24})

    def e_steps(self, e):
        n, rise, run, w = e["count"], e.get("rise", 0.18), e.get("run", 0.35), e["width"]
        a = e["at"]
        rot = math.radians(e.get("rot", 0))
        d = (-math.sin(rot), math.cos(rot))
        parts = []
        for i in range(n):
            px, py = a[0] + d[0] * run * (i + 0.5), a[1] + d[1] * run * (i + 0.5)
            hh = rise * (n - i)
            parts.append(self.add("box", self.p + "step%d" % i, {"size": [w, hh, run], "t": H((px, py, a[2] + hh / 2.0)),
                                                                 "r": [0, e.get("rot", 0), 0]}))
        return self.add("merge", self.p + "steps", None, parts)

    def _row(self, e):
        a, b, n = e["from"], e["to"], e["count"]
        pts = []
        for i in range(n):
            t = i / max(1, n - 1)
            x, y, z = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t
            pts.append((x, y, z if e.get("abs_z") or not self.ground else None))
        return pts

    def e_columns(self, e):
        r, h = e.get("r", 0.4), e["h"]
        piece = self.piece_column(r, h, e.get("taper", 1.0), e.get("seg", 16), e.get("cap", True))
        return self.copy(piece, self.points(self._row(e)))

    def e_arcade(self, e):
        r, h = e.get("r", 0.4), e["h"]
        cols = self.e_columns(e)
        a, b, n = e["from"], e["to"], e["count"]
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        step = math.hypot(b[0] - a[0], b[1] - a[1]) / max(1, n - 1)
        span = step - r * 2.8
        th = e.get("arch_thick", 0.5)
        z0 = (a[2] if (e.get("abs_z") or not self.ground) else self.ground_z) + h + r * 0.7
        arch = self.add("torus", self.p + "arch", {"type": "poly", "orient": "z", "rad": [span / 2.0 + th / 2.0, th / 2.0],
                                                     "angleu": [0, 180], "rows": 8, "cols": 16, "r": [0, ang, 0],
                                                     "capu": 1})
        mids = []
        for i in range(n - 1):
            t = (i + 0.5) / max(1, n - 1)
            mids.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z0))
        keep = self.p
        self.p = keep + "a_"                       # the arches get their own points/copy nodes
        arches = self.copy(arch, self.points(mids))
        self.p = keep
        L = math.hypot(b[0] - a[0], b[1] - a[1]) + r * 3
        mid = ((a[0] + b[0]) / 2.0, (a[1] + b[1]) / 2.0)
        top = e.get("entab", 1.2)
        ent = self.add("box", self.p + "entablature", {"size": [L, top, r * 2.6],
                                                       "t": H((mid[0], mid[1], z0 + span / 2.0 + th + top / 2.0)),
                                                       "r": [0, ang, 0]})
        return self.add("merge", self.p + "arcade", None, [cols, arches, ent])

    def e_wall(self, e):
        a, b = e["from"], e["to"]
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        h, t = e["h"], e.get("thick", 0.8)
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        d = ((b[0] - a[0]) / L, (b[1] - a[1]) / L)
        segs, s = [], 0.0
        for tt, w, oh in sorted(e.get("openings", [])):
            c0 = tt * L - w / 2.0
            segs.append((s, c0, h, 0))
            segs.append((c0, c0 + w, h - oh, oh))
            s = c0 + w
        segs.append((s, L, h, 0))
        z0 = a[2] if (e.get("abs_z") or not self.ground) else self.ground_z
        parts = []
        for i, (s0, s1, hh, base) in enumerate(segs):
            if s1 - s0 <= 0.01 or hh <= 0.01:
                continue
            m = (a[0] + d[0] * (s0 + s1) / 2.0, a[1] + d[1] * (s0 + s1) / 2.0)
            parts.append(self.add("box", self.p + "seg%d" % i, {"size": [s1 - s0, hh, t],
                                                                 "t": H((m[0], m[1], z0 + base + hh / 2.0)),
                                                                 "r": [0, ang, 0]}))
        return self.add("merge", self.p + "wall", None, parts) if len(parts) > 1 else parts[0]

    def e_roof(self, e):
        sx, sy = e["size"]
        x, y, z = e["at"]
        if not e.get("pitch"):
            return self.add("box", self.p + "roof", {"size": [sx, e.get("thick", 0.6), sy],
                                                     "t": H((x, y, z + e.get("thick", 0.6) / 2.0)), "r": [0, e.get("rot", 0), 0]})
        p = e["pitch"]
        slope = math.hypot(sy / 2.0, p)
        tilt = math.degrees(math.atan2(p, sy / 2.0))
        parts = []
        for side in (-1, 1):
            parts.append(self.add("box", self.p + "slope%d" % (side + 1), {
                "size": [sx, 0.25, slope], "t": H((x, y + side * sy / 4.0, z + p / 2.0)),
                "r": [side * tilt, 0, 0]}))
        return self.add("merge", self.p + "roof", None, parts)

    def e_mountain(self, e):
        r, h = e["r"], e["h"]
        x, y, z = e["at"]
        cone = self.add("tube", self.p + "cone", {"type": "poly", "orient": "y", "cap": 1, "rad": [r, 0.0], "height": h,
                                                  "rows": 48, "cols": 64, "t": H((x, y, z + h / 2.0))})
        m = self.add("mountain::2.0", self.p + "crags", {"height": h * e.get("crag", 0.35) * 0.35,
                                                          "elementsize": r * 0.22, "offset": [e.get("seed", 3) * 7.1, 0, 0]},
                     [cone])
        if e.get("as_ground"):
            self.ground = m
        return m

    def e_trees(self, e):
        p = self.p
        broad = e.get("kind", "pine") != "pine"
        trunk = self.add("tube", p + "trunk", {"type": "poly", "orient": "y", "cap": 1, "rad": [0.04, 0.03],
                                               "height": 0.55 if broad else 0.3, "cols": 6,
                                               "t": [0, 0.275 if broad else 0.15, 0]})
        if broad:
            crown = self.add("sphere", p + "crown", {"type": "polymesh", "rad": [0.32, 0.24, 0.32], "t": [0, 0.7, 0],
                                                      "rows": 8, "cols": 10})
        else:
            crown = self.add("tube", p + "crown", {"type": "poly", "orient": "y", "cap": 1, "rad": [0.22, 0.0],
                                                    "height": 0.8, "cols": 8, "t": [0, 0.6, 0]})
        tc = self.add("color", p + "trunkcd", {"class": 1, "color": self.colour(e.get("c_trunk", "bark"))}, [trunk])
        cc = self.add("color", p + "crowncd", {"class": 1, "color": self.colour(e.get("c", "foliage"))}, [crown])
        piece = self.add("merge", p + "piece", None, [tc, cc])
        self.multi = True
        pts = self.area_points(e["center"], e["size"], e["count"], e.get("seed", 7))
        lo, hi = e.get("h", [6, 12])
        return self.copy(piece, pts, pscale=(lo, hi))

    def e_rocks(self, e):
        rock = self.add("sphere", self.p + "rock", {"type": "polymesh", "rad": [1.3, 0.6, 1.0], "rows": 6, "cols": 8,
                                                     "t": [0, 0.15, 0]})
        rock = self.add("mountain::2.0", self.p + "rough", {"height": 0.35, "elementsize": 0.8}, [rock])
        pts = self.area_points(e["center"], e["size"], e["count"], e.get("seed", 11))
        lo, hi = e.get("r", [0.2, 1.0])
        return self.copy(rock, pts, pscale=(lo, hi))

    def e_scatter(self, e):
        s = e.get("s", 0.15)
        bit = self.add("tube", self.p + "bit", {"type": "poly", "orient": "y", "cap": 1, "rad": [s, s], "height": s * 0.15,
                                                 "cols": 6, "t": [0, s * 0.075, 0]})
        if e.get("z") is not None:
            g = self.add("grid", self.p + "area", {"orient": "zx", "size": e["size"], "rows": 2, "cols": 2,
                                                   "t": H((e["center"][0], e["center"][1], e["z"]))})
            pts = self.add("scatter::2.0", self.p + "scatter", {"npts": int(e["count"]), "seed": e.get("seed", 5)}, [g])
        else:
            pts = self.area_points(e["center"], e["size"], e["count"], e.get("seed", 5))
        return self.copy(bit, pts)

    def e_water(self, e):
        x, y, z = e["at"]
        return self.add("grid", self.p + "water", {"orient": "zx", "size": e["size"], "rows": 2, "cols": 2, "t": H((x, y, z))})

    def e_huts(self, e):
        w, d, h = e.get("size", [4, 3, 2.2])
        body = self.add("box", self.p + "walls", {"size": [w, h, d], "t": [0, h / 2.0, 0]})
        roof = self.add("tube", self.p + "thatch", {"type": "poly", "orient": "y", "cap": 1, "rad": [max(w, d) * 0.72, 0.05],
                                                     "height": h * 0.6, "cols": 4, "r": [0, 45, 0], "t": [0, h + h * 0.3, 0]})
        rc = self.add("color", self.p + "thatchcd", {"class": 1, "color": self.colour(e.get("c_roof", e.get("c")))}, [roof])
        bc = self.add("color", self.p + "wallscd", {"class": 1, "color": self.colour(e.get("c"))}, [body])
        piece = self.add("merge", self.p + "piece", None, [bc, rc])
        self.multi = True
        return self.copy(piece, self.points([(x, y, None) for x, y, _ in e["at"]]))

    def e_tents(self, e):
        r = e.get("r", 3.0)
        cone = self.add("tube", self.p + "tent", {"type": "poly", "orient": "y", "cap": 1, "rad": [r, 0.08], "height": r * 1.1,
                                                   "cols": e.get("seg", 8), "t": [0, r * 0.55, 0]})
        return self.copy(cone, self.points([(x, y, None) for x, y in e["at"]]))

    def e_banners(self, e):
        h = e.get("h", 6.0)
        pole = self.add("tube", self.p + "pole", {"type": "poly", "orient": "y", "cap": 1, "rad": [0.06, 0.06], "height": h,
                                                   "cols": 6, "t": [0, h / 2.0, 0]})
        pc = self.add("color", self.p + "polecd", {"class": 1, "color": self.colour(e.get("c_pole", "wood"))}, [pole])
        flag = self.add("box", self.p + "flag", {"size": [1.4, 2.2, 0.04], "t": [0.75, h - 1.3, 0]})
        fc = self.add("color", self.p + "flagcd", {"class": 1, "color": self.colour(e.get("c"))}, [flag])
        piece = self.add("merge", self.p + "piece", None, [pc, fc])
        self.multi = True
        return self.copy(piece, self.points([(x, y, None) for x, y in e["at"]]))

    def e_lattice(self, e):
        w, h = e["size"]
        n = e.get("cells", 12)
        m = max(1, int(n * h / w))
        x, y, z = e["at"]
        g = self.add("grid", self.p + "screen", {"orient": "xy", "size": [w, h], "rows": m + 1, "cols": n + 1,
                                                  "t": [0, h / 2.0, 0]})
        ln = self.add("convertline", self.p + "bars", None, [g])
        wire = self.add("polywire", self.p + "wire", {"radius": e.get("bar", 0.05) / 2.0}, [ln])
        return self.add("xform", self.p + "place", {"r": [0, e.get("rot", 0), 0], "t": H((x, y, z))}, [wire])

    def e_panels(self, e):
        parts = []
        for i, (x, y, z, w, h, colr, r) in enumerate(e["items"]):
            b = self.add("box", self.p + "panel%d" % i, {"size": [w, h, 0.05], "t": H((x, y, z + h / 2.0)), "r": [0, r, 0]})
            parts.append(self.add("color", self.p + "panel%dcd" % i, {"class": 1, "color": self.colour(colr)}, [b]))
            fr = self.add("box", self.p + "frame%d" % i, {"size": [w + 0.16, 0.08, 0.04],
                                                            "t": H((x, y - 0.01, z + h + 0.04)), "r": [0, r, 0]})
            parts.append(self.add("color", self.p + "frame%dcd" % i, {"class": 1,
                                                                       "color": self.colour(e.get("c_frame", "trim"))}, [fr]))
        self.multi = True
        return self.add("merge", self.p + "panels", None, parts)

    def e_table(self, e):
        L, W, Hh = e["size"]
        x, y, z = e["at"]
        r = [0, e.get("rot", 0), 0]
        parts = [self.add("box", self.p + "top", {"size": [L, 0.12, W], "t": H((x, y, z + Hh - 0.06)), "r": r}),
                 self.add("box", self.p + "base", {"size": [L * 0.95, Hh - 0.12, W * 0.6], "t": H((x, y, z + (Hh - 0.12) / 2.0)), "r": r})]
        if e.get("seats"):
            for s in (-1, 1):
                parts.append(self.add("box", self.p + "bench%d" % (s + 1), {"size": [L, 0.45, 0.5],
                                                                             "t": H((x, y + s * (W / 2.0 + 0.6), z + 0.225)), "r": r}))
        return self.add("merge", self.p + "table", None, parts)

    def e_torches(self, e):
        stick = self.add("tube", self.p + "stick", {"type": "poly", "orient": "y", "cap": 1, "rad": [0.05, 0.05], "height": 0.6,
                                                     "cols": 6, "t": [0, 0.3, 0]})
        sc = self.add("color", self.p + "stickcd", {"class": 1, "color": self.colour("wood")}, [stick])
        flame = self.add("sphere", self.p + "flame", {"type": "polymesh", "rad": [0.12, 0.19, 0.12], "t": [0, 0.7, 0],
                                                       "rows": 6, "cols": 8})
        fl = self.add("color", self.p + "flamecd", {"class": 1, "color": self.colour(e.get("c", "fire_glow"))}, [flame])
        piece = self.add("merge", self.p + "piece", None, [sc, fl])
        self.multi = True
        return self.copy(piece, self.points([tuple(p) for p in e["at"]]))

    def e_fountain(self, e):
        x, y, z = e["at"]
        r = e.get("r", 3.0)
        parts = [self.add("tube", self.p + "basin", {"type": "poly", "orient": "y", "cap": 1, "rad": [r, r], "height": 0.7,
                                                      "cols": 32, "t": H((x, y, z + 0.35))}),
                 self.add("tube", self.p + "spout", {"type": "poly", "orient": "y", "cap": 1, "rad": [0.25, 0.25], "height": 2.2,
                                                      "cols": 12, "t": H((x, y, z + 1.1))}),
                 self.add("tube", self.p + "bowl", {"type": "poly", "orient": "y", "cap": 1, "rad": [r * 0.35, r * 0.35],
                                                     "height": 0.3, "cols": 24, "t": H((x, y, z + 2.35))})]
        return self.add("merge", self.p + "fountain", None, parts)

    def e_shell(self, e):
        r = e["r"]
        x, y, z = e["at"]
        s = self.add("sphere", self.p + "shell", {"type": "polymesh", "rad": [r, r * e.get("flat", 0.35), r], "t": H((x, y, z)),
                                                   "rows": 32, "cols": 48})
        return self.add("mountain::2.0", self.p + "plates", {"height": r * 0.02, "elementsize": r * 0.12, "basis": "worleyFB",
                                                              "fractal": "none"}, [s])

    def e_figures(self, e):
        h = e.get("h", 1.8)
        z = e.get("z")
        return self.copy(self.piece_figure(h), self.points([(x, y, z) for x, y in e["at"]]))

    def e_crowd(self, e):
        rnd = random.Random(e.get("seed", 3))
        cx, cy = e["center"]
        sx, sy = e["size"]
        sp = e.get("spacing", 1.5)
        nx, ny = int(sx / sp), int(sy / sp)
        pts = [(cx - sx / 2 + (i + 0.5) * sp + (rnd.random() - 0.5) * sp * 0.4,
                cy - sy / 2 + (j + 0.5) * sp + (rnd.random() - 0.5) * sp * 0.4, None) for i in range(nx) for j in range(ny)]
        if len(pts) > 60:         # masses: a regular grid of points instead of a long Add SOP
            g = self.add("grid", self.p + "block", {"orient": "zx", "type": "points", "size": [sx, sy], "rows": max(2, ny),
                                                     "cols": max(2, nx), "t": H((cx, cy, 2000.0 if self.ground else self.ground_z))})
            pts_node = self.ray(g) if self.ground else g
        else:
            pts_node = self.points(pts)
        return self.copy(self.piece_figure(e.get("h", 1.8)), pts_node)

    def e_torus(self, e):
        x, y, z = e["at"]
        return self.add("torus", self.p + "coil", {"type": "poly", "orient": "y", "rad": [e["R"], e["r"]], "rows": 12, "cols": 96,
                                                    "t": H((x, y, z + e.get("rise", 0) / 2.0))})

    # ---- ground
    def build_ground(self):
        g = self.spec.get("ground", {"type": "none"})
        if g.get("type") == "none":
            return
        size = g.get("size", [400, 400])
        at = g.get("at", [0, 0, 0])
        self.p = "terrain_"
        if g["type"] == "plane":
            self.ground_z = at[2]
            src = self.add("grid", "terrain_plane", {"orient": "zx", "size": size, "rows": 2, "cols": 2, "t": H(at)})
            self.finish(src, "TERRAIN", "ground", g.get("c", "ground"))
            return
        res = max(g.get("res", 2.0), max(size) / 700.0)
        hf = self.add("heightfield", "terrain_hf", {"size": [size[0], size[1]], "gridspacing": res, "divisionmode": "size",
                                                    "t": H((at[0], at[1], 0)), "initialheight": at[2]})
        cur = hf
        if g.get("amp"):
            cur = self.add("heightfield_noise", "terrain_noise", {"combine": "add", "amp": g["amp"] * 2.0,
                                                                  "elementsize": g.get("scale", 60) * 2.0, "centernoise": 1,
                                                                  "offset": [g.get("seed", 1) * 13.1, 0, g.get("seed", 1) * 7.7],
                                                                  "basis": "perlin", "fractal": "fBm", "oct": 5}, [cur])
        if g.get("dunes"):
            du = g["dunes"]
            cur = self.add("heightfield_noise", "terrain_dunes", {"combine": "add", "amp": du["amp"], "elementsize": du["wave"],
                                                                  "elementscale": [1, 1, 6], "basis": "sine", "fractal": "fBm",
                                                                  "oct": 2, "dolwarp": 1, "disp": 0.4}, [cur])
        if g.get("slope"):
            sl = g["slope"]
            ang = math.degrees(math.asin(max(-0.9, min(0.9, sl["grade"]))))
            plane = self.add("grid", "terrain_slopeplane", {"orient": "zx", "size": [size[0] * 1.5, size[1] * 1.5], "rows": 2,
                                                            "cols": 2, "r": [ang, 0, 0], "t": [at[0], -sl.get("from", 0) * sl["grade"], 0]})
            cur = self.add("heightfield_project", "terrain_slope", {"combine": "add", "maxraydist": 100000}, [cur, plane])
        for i, f in enumerate(g.get("flat", [])):
            disc = self.add("tube", "terrain_flat%d" % i, {"type": "poly", "orient": "y", "cap": 1, "cols": 32,
                                                          "rad": [f["r"] + f.get("fall", 20) * 0.5] * 2, "height": 0.01,
                                                          "t": H((f["at"][0], f["at"][1], f.get("z", 0.0)))})
            cur = self.add("heightfield_project", "terrain_level%d" % i, {"combine": "replace", "maxraydist": 100000}, [cur, disc])
        if g.get("flat"):
            cur = self.add("heightfield_blur", "terrain_soften", {"radius": max(2.0, res * 3)}, [cur])
        mesh = self.add("convertheightfield", "terrain_mesh", {"conversion": "poly"}, [cur])
        self.ground = mesh
        self.finish(mesh, "TERRAIN", "ground", g.get("c", "ground"))

    def build(self):
        self.p = "x_"
        self.build_ground()
        for i, e in enumerate(self.spec.get("elements", [])):
            if e["type"] in ("clouds",):
                continue
            if e.get("states") and self.spec["states"][0] not in e["states"] and e["type"] not in ("mountain", "torus", "shell"):
                pass                    # state-only dressing is still built, tagged by its group name below
            self.n = i
            self.multi = False
            label = e.get("label", "%s_%d" % (e["type"], i))
            self.p = "e%02d_%s_" % (i, slug(label)[:18])
            src = getattr(self, "e_" + e["type"])(e)
            group = e.get("group", {"crowd": "CROWD", "figures": "CROWD", "trees": "VEGETATION", "rocks": "DRESSING",
                                    "scatter": "DRESSING", "water": "WATER", "mountain": "TERRAIN", "shell": "HERO",
                                    "torus": "HERO", "torches": "DRESSING", "table": "DRESSING", "panels": "HERO",
                                    "banners": "DRESSING", "tents": "ARCHITECTURE", "huts": "ARCHITECTURE"}.get(e["type"], "ARCHITECTURE"))
            if e.get("states"):
                group = group + "_" + "_".join(s.upper() for s in e["states"])
            self.finish(src, group, label, e.get("c"))
        merges = []
        for gname, outs in self.groups.items():
            merges.append(self.add("merge", "GRP_" + gname, None, outs))
        allm = self.add("merge", "ALL", None, merges)
        clean = self.add("attribdelete", "keep_publish_attribs", {"ptdel": "* ^P ^N", "primdel": "* ^name ^Cd",
                                                                 "vtxdel": "*", "dtldel": "*"}, [allm])
        out = self.add("null", "OUT", None, [clean], flags={"display": True, "render": True})
        return self.nodes


def lop_nodes(sid):
    sop = "/obj/%s/OUT" % sid.replace("-", "_")
    return [dict(type="sopimport", name="IMPORT_SET", parms={"soppath": sop, "primpath": "/%s" % sid.replace("-", "_"),
                                                             "enable_pathattr": 1, "pathattr": "name",
                                                             "enable_pathprefix": 1, "pathprefix": "/%s" % sid.replace("-", "_"),
                                                             "enable_savepath": 0}),
            dict(type="usd_rop", name="PUBLISH_USD", inputs=["IMPORT_SET"],
                 parms={"lopoutput": "$HIP/../publish/%s_source_v001.usd" % sid, "flattenfilelayers": 1, "flattensoplayers": 1})]


if __name__ == "__main__":
    sid = sys.argv[1]
    spec = json.load(open(os.path.join(SPECS, sid + ".json"), encoding="utf8"))
    net = Net(spec).build()
    json.dump(dict(sop_parent="/obj/%s" % sid.replace("-", "_"), sop=net, lop_parent="/stage", lop=lop_nodes(sid)),
              sys.stdout, indent=None)
