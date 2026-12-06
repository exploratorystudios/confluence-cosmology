"""Click every preset button in the hub and confirm the explorer's controls took the values.

usage: .venv/bin/python tools/check_presets.py [http|file]   (default: both)
Needs the local server on 127.0.0.1:8765 for the http run.
"""
import sys, json, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent / "github-pages"
BASES = {"http": "http://127.0.0.1:8765/index.html", "file": (ROOT / "index.html").as_uri()}

CHECK = """(settings) => {
  const bad = [];
  for (const [id, v] of Object.entries(settings)) {
    if (id === "pause") { const b = document.getElementById(v); if (!b) bad.push("missing pause button " + v); else if (/pause/i.test(b.textContent)) bad.push(v + " still playing"); continue; }
    const el = document.getElementById(id);
    if (!el) { bad.push("missing " + id); continue; }
    if (el.tagName === "BUTTON") { if (typeof v === "boolean" && el.classList.contains("on") !== v) bad.push(id + " on=" + !v); continue; }
    if (el.type === "checkbox") { if (el.checked !== !!v) bad.push(id + " checked=" + el.checked); continue; }
    if (el.type === "range" || el.type === "number") { if (Math.abs(+el.value - +v) > 1e-6 && !(id === "phi" || id === "alpha")) bad.push(id + "=" + el.value + " want " + v); continue; }
    if (String(el.value) !== String(v)) bad.push(id + "=" + el.value + " want " + v);
  }
  return bad;
}"""

def run(kind, page):
    base = BASES[kind]
    page.goto(base); page.wait_for_timeout(800)
    chapters = page.evaluate("CH.filter(c => c.src && lessons[c.id].presets).map(c => [c.id, lessons[c.id].presets])")
    fails = 0
    for cid, presets in chapters:
        page.evaluate(f"go(chapterIndex('{cid}'))"); page.wait_for_timeout(1600)
        frame = page.frame(name=None, url=lambda u: "index.html" not in u and u != "about:blank")
        for i, (label, settings) in enumerate(presets):
            page.click(f'#card [data-preset="{i}"]'); page.wait_for_timeout(450)
            frame = next(f for f in page.frames if f != page.main_frame and f.url != "about:blank")
            bad = frame.evaluate(CHECK, settings)
            status = "ok" if not bad else "FAIL " + "; ".join(bad)
            if bad: fails += 1
            print(f"[{kind}] {cid:7s} {label:28s} {status}")
    return fails

msgs = []
with sync_playwright() as p:
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(channel="chrome")
    total = 0
    for kind in (sys.argv[1:] or ["http", "file"]):
        pg = b.new_page(viewport={"width": 1400, "height": 900})
        pg.on("console", lambda m: msgs.append(m.text) if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: msgs.append("pageerror " + str(e)))
        total += run(kind, pg); pg.close()
    b.close()
for m in msgs: print("console:", m)
print("preset failures:", total, "console problems:", len(msgs))
sys.exit(1 if total or msgs else 0)
