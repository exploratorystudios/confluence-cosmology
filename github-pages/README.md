# Confluence Cosmology

A guided tour of one hypothesis: that our universe arises within the confluence of two traveling modes on a primordial line. Every claim is labelled in the ledger as derived, assumed, standard physics, refuted, or open.

Open `index.html` to preview the site. It works from a local folder (file://) and from any static host. No build step and no dependencies.

## Layout

| Path | What it is |
|---|---|
| `index.html` | The hub shell: chapter list, stage, teaching card. |
| `hub/hub.js`, `hub/hub.css` | Hub logic and styles. Content-free. |
| `hub/content/*.js` | All teaching text and data, one file per kind: `chapters`, `lessons` (three reading levels, exercises, presets), `walkthroughs` (closer look and chapter questions), `terms`, `controls`, `ledger` (ledger rows and concept map), `references`, `experiments` (widgets in the card), `meaning` (the story so far, what each chapter means and does not mean, the whole argument, the ledger summary). |
| `lib/core.js`, `lib/theme.css` | Shared drawing, formatting, complex-number and tribonacci helpers (global `CC`) and the dashboard theme used by the new explorers. |
| `lib/bridge.js` | Lets the hub set an explorer's controls by `postMessage`. Every explorer includes it. |
| `*.html` | The explorers. Each also runs on its own; most accept settings in the URL hash, e.g. `flip_ladder.html#rule=merge&eps=0.185`. |
| `evidence.html` | Derivations and source locators for the current tour. The chapter links use `AUDIT_TOPICS` in `hub/content/references.js`. |
| `research/` | Public reproduction scripts and the generated data for The Third Echo and From Echoes to Collective States. The scripts require NumPy and SciPy. |
| `universe_model_hub.html`, `confluence_explorer_before_tribonacci.html`, `confluence_explorer_loop.gif` | Archived earlier versions, linked from References. |

## Editing content

Teaching-card text lives in `hub/content/`. Explorer-specific captions live in each explorer. A preset is `["Button label", { elementId: value }]`, applied inside the explorer by `lib/bridge.js`:
- range, number and select inputs take a value;
- checkboxes take `true` or `false`;
- toggle buttons take `true` or `false` against their `.on` class;
- the key `pause` names a play button that should end up paused.

A missing id is skipped with a console warning.

House style: short plain sentences, no em dashes, and every physical claim gets a ledger row. Every chapter says what it means, not only what is on screen; every explorer panel has a one-line caption (`class="cap"`) saying what it shows.

## Checks

From the repository root, with the Python virtual environment:

```
.venv/bin/python tools/check_site.py      # every chapter has its content; preset ids exist; links resolve
.venv/bin/python tools/verify_math.py     # recompute every quoted number and find it in the content
.venv/bin/python tools/check_presets.py   # headless: click every preset under http and file://
.venv/bin/python tools/shot.py URL ...    # headless screenshots plus console errors
.venv/bin/python github-pages/research/check_model.py
.venv/bin/python github-pages/research/test_confluence_feedback.py --data github-pages/research/feedback_data.js
.venv/bin/python github-pages/research/test_confluence_collective.py --data github-pages/research/collective_data.js
```

`check_presets.py` needs `python3 -m http.server 8765 --bind 127.0.0.1` running in `github-pages/`.

## Publish

The repository's `.github/workflows/pages.yml` publishes this folder. Open **Actions → Publish universe model hub** and choose **Run workflow**. In **Settings → Pages** the source must be **GitHub Actions**.
