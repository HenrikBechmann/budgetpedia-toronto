---
title: The dashboard's About drawer, saving and sharing, compare layout and phone size
status: running
written: 2026-12-22
written_at: cf7ceca
depends_on: cbrief-037 (done 2026-12-22); Henrik's decisions of 2026-12-22, below
---

# cbrief-038: The dashboard's About drawer, saving and sharing, compare layout and phone size

## Brief

**Goal:** the dashboard has everything Henrik asked for on 2026-12-22 after cbrief-037, and a rebuilt copy ready to deploy when he says so. It is not deployed by this brief. One fresh review then covers cbrief-037 and this brief together.

**Inputs**

- cbrief-037's Report, its questions 1 to 4 (answered below).
- `notes/2026-12-22-dashboard-wording.md`: the approved wording. Anything new goes to Henrik in the Report.
- `docs/{year}-budget-restated.md`, `CLAUDE.md` ("Agreed terms"), `notes/known-data-problems.md`, the front page `web/public/index.html` ("Before you use the figures"): the sources for the About text. Say only what these say.
- cbrief-035's Review, follow-up 7 (Cite and CSV for trends).

**Approval:** Henrik, 2026-12-22, item by item as below.

**Output**

1. **cbrief-037's questions** (approved):
   - Hidden shares: "Not shown: amounts here can be negative, so shares would mislead."
   - Hidden percentage changes: "Not shown: the amount in B is negative or under $1 million."
   - Lens names in sentences: add a column to `mappings/lenses.csv` with the name as used in a sentence ("org units", "inputs", "program"), so the footer reads "Groupings by org units and the filters are ours, from the mapping files, and can change." The trend message follows the same way.
   - The front page, held for the deploy and written into the Report only: "Last updated {the deploy date}." and, under "What's next": "The dashboard is here: each year's approved budget by program, by inputs and by org units, two years side by side, and trends from 2019 to 2026. Next: all eight years in one table to download, for your own analysis."
2. **"Per 100,000 population"**, not "people", everywhere (`App.tsx`, `Metrics.tsx`, `model.ts`).
3. **Compare colours:** panel A has a very pale yellow background, panel B a very pale blue (not green, for colour-blind readers). The outliner takes the colour of the panel it is selecting for. Only the frame and heading are tinted; chart and table areas stay white. One panel: no tint. The active panel is also marked by its border. Check the contrast of text on each tint (at least 4.5:1).
4. **A movable divider** between the two compare panels and the measurements below, dragged up and down. The two panels scroll inside themselves when their contents don't fit. Like the other dividers: within limits, double-click resets, the browser remembers it. `Splitter.tsx` works only side to side today; give it an up-and-down form.
5. **An About drawer:** an "About" button in the header opens a panel from the side, closed by a button or Escape. Draft its text in plain language for journalists and advocates, in short sections:
   - what the dashboard shows and how to use it (select on the left, break down on the right, compare, trends);
   - the terms: approved budget (not spending), pro forma normalized statement, operating surplus, internal transfers, net cost, each lens, the filters;
   - where the figures come from, and the estimates (the 2026 price index, 2% over 2025; the 2026 population, the 2025 figure);
   - how to check and cite a figure (See the rows, Cite, the explanation pages, GitHub);
   - the weak points (names change between years; 2021 and 2022 aren't comparable; the detailed budgets' totals differ from the budget books'; the City's categories change);
   - the credit and draft notice.
   Keep the text in one file, so it can be changed without touching the code. All of it waits for Henrik's approval before deploying: list it in full in the Report.
6. **"Save the chart":** a visible button beside "Download the table" and "Cite", saving PNG or SVG. Keep the chart's own menu.
7. **"Copy link to this view":** a button that copies the address, which already records the view. Say "Copied".
8. **"Save as PDF":** a button that opens the browser's print dialog, with a print layout: title and selection, chart or table, measurements, notes, the citation with a live link back to this view, the year's explanation page and statement links, and the credit and draft notice. No settings bar, outliner or dividers. Charts stay vector. Check that links survive in a PDF saved from Chrome and Safari.
9. **Trend download and Cite** (cbrief-035 follow-up 7): "Download the table" gives the trend table as a CSV, years as columns, with the same comment lines as the other downloads; "Cite" gives the trend's citation.
10. **Phones:** a fixed desktop size of about 1,000 by 700 pixels, so no height depends on the screen. The reader scrolls around and can pinch-zoom. Check at a phone's width in the browser; Henrik checks on his phone.
11. **Rebuild** `web/public/dashboard/`, and say which commit it was built from.

**Checks**

- The year files are byte-identical: no figures change.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass; `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass; oxlint has no new warnings.
- Click through: compare mode (tints, outliner colour, divider, scrolling), the About drawer, each new button, a trend download opened in a spreadsheet, a saved PDF with its links clicked, a phone-width window.
- No "spending" or "spend" on screen.

**Out of scope:** deploying; the "By functions" lens (pbrief-012); the combined table of all years (later, on the agenda).

**Done when:** each item is done or listed in the Report with its reason, every check passes, and the built copy is current.

**Usage:** medium. Ask Henrik for a `/usage` reading at the start and end. Workboxes may be running headless browser tests: ask the Budgetpedia planner before long browser sessions.

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
