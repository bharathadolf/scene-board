#!/usr/bin/env python3
"""Validate an agent hand-off file against its contract.

    python pipeline/agents/validate.py hda_spec film/assets/EN-01/hda_specs/lk_pillar.json
    python pipeline/agents/validate.py state    film/assets/EN-01/state.json
"""
import json, pathlib, sys
from jsonschema import Draft202012Validator
from referencing import Registry, Resource

HERE = pathlib.Path(__file__).resolve().parent / "contracts"

def main(kind, path):
    schemas = {p.name: json.loads(p.read_text()) for p in HERE.glob("*.schema.json")}
    reg = Registry().with_resources((n, Resource.from_contents(s)) for n, s in schemas.items())
    v = Draft202012Validator(schemas[f"{kind}.schema.json"], registry=reg)
    errs = sorted(v.iter_errors(json.loads(pathlib.Path(path).read_text())), key=lambda e: list(e.path))
    for e in errs:
        print("/".join(map(str, e.path)) or "<root>", ":", e.message)
    print("valid" if not errs else f"{len(errs)} error(s)")
    sys.exit(1 if errs else 0)

if __name__ == "__main__":
    main(*sys.argv[1:3])
