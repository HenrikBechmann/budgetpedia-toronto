---
title: Small dashboard fixes, and the additions from Alex Freeman's list
status: running 2026-12-23, in the planner session
written: 2026-12-23
written_at: 2c4c251
depends_on: pbrief-016
---

# cbrief-048: Small dashboard fixes, and the additions from Alex Freeman's list

## Brief

**Goal:** the small faults found around the deploy are fixed, and the dashboard and the 2026 page say what pbrief-016 found missing.

**Inputs:** [pbrief-016](pbrief-016-outside-caveats.md) (Report, "Proposals"); `web/dashboard/src/`; `mappings/trend-notes.csv`; `docs/2026-budget-restated.md`; findings 1 and 3 in [cbrief-041](cbrief-041-trend-chart-fixes.md)'s Review.

**Approval:** Henrik, 2026-12-23: "all approved as written, go ahead and build". No wording changed. The deploy isn't covered.

**Part 1. Additions from pbrief-016,** word for word as approved:

1. The World Cup paragraph in `docs/2026-budget-restated.md`, and the trend note `world-cup-2025-2026`.
2. The trend note `city-planning-2026`.
3. The sentences on the $95.1 million and the $250.3 million in `about.md`.
4. The weak point on Toronto Community Housing in `about.md`.

**Part 2. Fixes in the dashboard:**

5. **Estimated staff counts in a trend of several programs.** Today the note repeats every program's full reason, in one very long block. Group them by method instead, and keep the full reasons for a single program and in the downloaded table:

   > \* Some counts are our estimates:
   > - All positions taken as operating: Toronto Police Service (2019 to 2026), …
   > - The budget book's total less the capital positions: Legal Services (2023), …
   >
   > Choose one program to see why its count is an estimate. The downloaded table has every reason.

   Use the methods' existing names (`METHOD_WORDS`). The years and programs come from the data.
6. **By functions, "All three" for the whole City** no longer shows the note on dashes, because that view has none.
7. **The foot's credit.** It says that all groupings are ours. When the City service groupings are in use, it says instead: "The groupings follow the main menu of toronto.ca, the City's site. Placing the services in them for earlier years, and the filters, are ours."
8. **A link with a grouping or staffing measure that doesn't exist** opens the default, as now, but says so: "This link asks for a grouping that the dashboard doesn't have, so it shows the usual one." For a measure: "This link asks for a staffing measure that the dashboard doesn't have, so it shows operating positions." Use the notice that other bad links already get (`notice` in App.tsx).
9. **Percentage changes in Compare** show a dash when the later amount is negative and the earlier one positive, on screen and in the download. Today, $12.2 million to −$0.7 million gives a fall of more than 100%. The explanation becomes: "Not shown: an amount is negative, or the amount in B is under $1 million."
10. **A line with one year only** is easy to miss in a trend chart, because it is a single dot that another line's dot can cover. Draw such dots larger, with a white edge, above the other lines.
11. **An end dot can touch the "2026" axis label.** Leave enough room between the plot and the label.
12. **The comment at the top of `staffing.ts`** gives 394 parking tag positions as if for every year. The counts are 407 in 2019, 397 in 2020 and 394 from 2021.
13. **Charges between City units** (cbrief-043, question C). Under the measurements for a selection, when it isn't zero, one more line: "Of which charges from other City units, less recoveries: $X". It is the selection's amount on the statement's Internal charges line, in expenses only, under every lens.

**Output:** the files named above. Nothing in `output/` or `data/` changes. `web/public/index.html` changes only at the deploy ("Last updated").

**Checks:**

- `scripts/export_dashboard.py` runs without errors, lists no note as waiting, and gives the same totals for every year as before. A changed total fails.
- Each approved text is found word for word in the built files.
- The World Cup note shows for the whole City's expenses, for City Manager Services and for its FIFA service. The City Planning note shows for City Planning, Development Review, and Engineering and Construction Services. Neither shows for Toronto Water.
- Item 13, by script for every program and year: the line equals the sum of the selection's Internal charges rows in `output/{year}.normalized-budget.csv`. For Facilities Management it is $36.1 million less than zero in 2019 (73.2 with it, 109.3 without).
- In a browser: each of items 5 to 11 and 13 looked at once, at 1,400 and 390 pixels wide, with no console errors.

**Working rules:** ask the planner for a Workboxes slot before any build, browser or preview server. Never use port 8080. Commit named files only, and commit before building. Don't deploy: that needs Henrik's word.

**Out of scope:** anything that changes a figure; activity matching; small multiples; the combined table.

**Done when:** every item above is built and checked, or listed under "Left out" with the reason, and the planner has the build's version line for Henrik.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_
