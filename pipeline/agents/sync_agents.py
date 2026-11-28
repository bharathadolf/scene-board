#!/usr/bin/env python3
"""Copy pipeline/agents/asset/*.md into .claude/agents/ so Claude Code can call them.

    python pipeline/agents/sync_agents.py          copy (drops the NN- order prefix)
    python pipeline/agents/sync_agents.py --check  exit 1 if a copy is missing or out of date

The files in pipeline/agents/asset/ are the source. Never edit the copies.
"""
import pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
DEST = HERE.parents[1] / ".claude" / "agents"

def main():
    check = "--check" in sys.argv
    DEST.mkdir(parents=True, exist_ok=True)
    stale = []
    for src in sorted((HERE / "asset").glob("*.md")):
        dst = DEST / re.sub(r"^\d+-", "", src.name)
        text = src.read_text(encoding="utf-8")
        if not dst.exists() or dst.read_text(encoding="utf-8") != text:
            stale.append(dst.name)
            if not check:
                dst.write_text(text, encoding="utf-8")
    if check and stale:
        print("out of date:", ", ".join(stale)); sys.exit(1)
    print(("checked" if check else "synced"), len(list((HERE / "asset").glob("*.md"))), "agents")

if __name__ == "__main__":
    main()
