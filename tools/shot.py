"""Headless check of explorer pages: screenshot + console errors.

usage: .venv/bin/python tools/shot.py URL [URL ...]   (outputs PNGs in tools/shots/)
URL may be a path relative to github-pages/ (served from http://127.0.0.1:8765/) or a full URL.
Optional suffix @WxH sets the viewport, e.g. flip_ladder.html@1400x900.
"""
import sys, pathlib, re
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765/"
out = pathlib.Path(__file__).parent / "shots"; out.mkdir(exist_ok=True)

def launch(p):
    try:
        return p.chromium.launch()
    except Exception:
        return p.chromium.launch(channel="chrome")

with sync_playwright() as p:
    b = launch(p)
    bad = 0
    for arg in sys.argv[1:]:
        m = re.match(r"(.*)@(\d+)x(\d+)$", arg)
        url, w, h = (m.group(1), int(m.group(2)), int(m.group(3))) if m else (arg, 1400, 900)
        full = url if re.match(r"^(https?|file):", url) else BASE + url
        pg = b.new_page(viewport={"width": w, "height": h})
        msgs = []
        pg.on("console", lambda m: msgs.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: msgs.append(f"pageerror: {e}"))
        pg.goto(full); pg.wait_for_timeout(1500)
        name = re.sub(r"[^\w.-]+", "_", url)[-80:] + ".png"
        pg.screenshot(path=str(out / name), full_page=True)
        print(f"{url}: {len(msgs)} problems -> tools/shots/{name}")
        for s in msgs: print("   ", s)
        bad += len(msgs)
        pg.close()
    b.close()
    sys.exit(1 if bad else 0)
