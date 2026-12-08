"""Static consistency checks for the hub (no browser needed).

- every chapter has lessons / walkthroughs / story / terms / controls entries
- every preset key is an element id in the target explorer
- ledger rows and map nodes point at real chapters
- local src/href targets exist, including claim and source anchors in the audit
- no em dashes in hub content (house style)
usage: .venv/bin/python tools/check_site.py
"""
import json, re, subprocess, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent / "github-pages"
JS = """
const fs=require('fs'), vm=require('vm'); const ctx={console}; vm.createContext(ctx);
for (const f of ['chapters','lessons','walkthroughs','terms','controls','ledger','references','experiments','meaning','analogies'])
  vm.runInContext(fs.readFileSync(process.argv[1]+'/hub/content/'+f+'.js','utf8').replace(/^"use strict";/m,'').replace(/\\bconst (\\w+) =/g,'var $1 ='),ctx);
vm.runInContext('out=JSON.stringify({CH,lessons,walkthroughs,story,chapterTerms,CONTROLS,LEDGER,NODES,EDGES,REFERENCES,AUDIT_TOPICS,meaning,chapterAnalogies,widgets:Object.keys(WIDGETS)})',ctx);
process.stdout.write(ctx.out);
"""
d = json.loads(subprocess.run(["node", "-e", JS, str(ROOT)], capture_output=True, text=True, check=True).stdout)
errs = []
ids = [c["id"] for c in d["CH"]]
audit = (ROOT / "evidence.html").read_text()
audit_ids = set(re.findall(r'\bid="([^"]+)"', audit))
source_ids = ["source-" + entry[3] for _, refs in d["REFERENCES"] for entry in refs]
if len(set(source_ids)) != len(source_ids): errs.append("duplicate bibliography ids")
for fragment in re.findall(r'href="#([^"]+)"', audit):
    if fragment not in audit_ids and fragment not in source_ids: errs.append(f"evidence.html: broken anchor #{fragment}")
for c in d["CH"]:
    i = c["id"]
    for name in ("lessons", "walkthroughs", "story", "chapterTerms", "CONTROLS", "chapterAnalogies"):
        if i not in d[name]: errs.append(f"{i}: missing {name}")
    if d["AUDIT_TOPICS"].get(i) not in audit_ids: errs.append(f"{i}: missing evidence section")
    M = d["meaning"].get(i)
    if not M: errs.append(f"{i}: missing meaning")
    else:
        for k in ("plain", "mid", "math"):
            if not M["means"].get(k): errs.append(f"{i}: meaning.means.{k} empty")
        if not M.get("not") or not M.get("sofar"): errs.append(f"{i}: meaning.not/sofar empty")
    L = d["lessons"].get(i, {})
    for k in ("plain", "mid", "math", "look", "next"):
        if not L.get(k): errs.append(f"{i}: lesson.{k} empty")
    src = c.get("src")
    if src:
        f = ROOT / src
        if not f.exists(): errs.append(f"{i}: src {src} missing"); continue
        html = f.read_text()
        have = set(re.findall(r'\bid="([^"]+)"', html))
        for label, settings in L.get("presets", []):
            for k, v in settings.items():
                tgt = v if k == "pause" else k
                if tgt not in have: errs.append(f"{i}: preset '{label}' key {k} -> no #{tgt} in {src}")
    for k in ("parent", "side"):
        if c.get(k) and c[k] not in ids: errs.append(f"{i}: {k} {c[k]} unknown")
    for related in c.get("related", []):
        if related not in ids: errs.append(f"{i}: related chapter {related} unknown")
for row in d["LEDGER"]:
    if row[3] not in ids: errs.append(f"ledger row '{row[0][:40]}' -> unknown chapter {row[3]}")
    if len(row) > 6 and row[6] not in audit_ids: errs.append(f"ledger row '{row[0][:40]}' -> missing audit anchor {row[6]}")
keys = {n["k"] for n in d["NODES"]}
for n in d["NODES"]:
    if n["ch"] not in ids: errs.append(f"node {n['k']} -> unknown chapter {n['ch']}")
for a, b in d["EDGES"]:
    if a not in keys or b not in keys: errs.append(f"edge {a}-{b} unknown node")
for w in d["widgets"]:
    if w not in ids: errs.append(f"widget {w} has no chapter")
for _, refs in d["REFERENCES"]:
    for cite, url, _w, _fragment in refs:
        if url and not url.startswith("http") and not (ROOT / url).exists(): errs.append(f"reference link {url} missing")
for f in ROOT.glob("*.html"):
    html = f.read_text()
    for m in re.findall(r'(?:src|href)="([^"#:?]+\.(?:js|css|html|gif|png|py))(?:[?#][^"]*)?"', html):
        if not (f.parent / m).exists(): errs.append(f"{f.name}: link {m} missing")
    for fragment in re.findall(r'href="evidence\.html#([^"]+)"', html):
        if fragment not in audit_ids: errs.append(f"{f.name}: missing evidence section {fragment}")
for f in (ROOT / "hub" / "content").glob("*.js"):
    for n, line in enumerate(f.read_text().splitlines(), 1):
        if "—" in line: errs.append(f"{f.name}:{n}: em dash")
for f in ROOT.glob("*.html"):
    t = f.read_text()
    if "<canvas" in t and 'class="cap"' not in t and f.name not in ("index.html", "universe_model_hub.html", "confluence_explorer_before_tribonacci.html"):
        errs.append(f"{f.name}: no panel captions")
for e in errs: print("ERROR", e)
print(f"{len(ids)} chapters checked, {len(errs)} problems")
sys.exit(1 if errs else 0)
