"""Builds blockouts for the given set ids (all states), several Blender processes at a time.
    python run_blockouts.py EN-01 EN-02 ... [--quick] [--jobs 4]
Writes FILM/E01/env/<id>/blockout/ and prints one line per set/state."""
import json, os, subprocess, sys, time
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = r"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"
args = [a for a in sys.argv[1:] if a.startswith("EN-")]
quick = "--quick" in sys.argv
jobs = int(sys.argv[sys.argv.index("--jobs") + 1]) if "--jobs" in sys.argv else 4
todo = []
for sid in args:
    sp = json.load(open(os.path.join(F, "E01", "env", "specs", sid + ".json"), encoding="utf8"))
    for st in sp["states"]:
        todo.append((sid, st))
running, done = [], []
while todo or running:
    while todo and len(running) < jobs:
        sid, st = todo.pop(0)
        out = os.path.join(F, "E01", "env", sid, "blockout")
        cmd = [B, "-b", "--factory-startup", "--python", os.path.join(F, "pipeline", "env_blockout.py"), "--",
               "--spec", os.path.join(F, "E01", "env", "specs", sid + ".json"), "--out", out, "--state", st] + (["--quick"] if quick else [])
        running.append((sid, st, subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)))
    for r in running[:]:
        if r[2].poll() is not None:
            o = r[2].stdout.read()
            line = [l for l in o.splitlines() if "env_blockout:" in l or "Error" in l]
            print(r[0], r[1], r[2].returncode, line[-1] if line else o[-300:], flush=True)
            running.remove(r)
    time.sleep(0.5)
print("DONE")
