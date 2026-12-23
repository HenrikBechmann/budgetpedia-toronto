---
title: Small dashboard fixes, and the additions from Alex Freeman's list
status: done 2026-12-23, in the planner session (20deb84; checks pass; deployed 2026-12-23 at 11:54 EST, f371582, and again at 12:02 with the numbered date, 49aae8a)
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

- **Model and usage:** Claude Opus 5.6 (Claude Code), in the planner session. The last `/usage` reading, before cbrief-047, was 66% of the week and 98% of Fable.
- **Built:** all 13 items, in commit 20deb84. The dashboard was built from it at 11:47 EST.
- **Check results:** every check in the Brief passes on that build.
  - **Data:** `scripts/export_dashboard.py` ran without errors, and no note is waiting. The eight year files are unchanged. `common.json` differs only in the two new notes.
  - **Approved texts:** all five (the page, two trend notes, two passages in About) are word for word in the page and the built files.
  - **Notes:** World Cup shows for the whole City, City Manager Services and its `FIFA` service. City Planning shows for City Planning, Development Review, and Engineering and Construction Services. Neither shows for Toronto Water, in Trend or Compare.
  - **Item 13:** for all 53 to 59 programs in each of the eight years, the Internal charges in the built data equal the sum of the rows in `output/`. On screen, every 2026 program was checked too. Facilities Management in 2019 is $73.23 million, of which −$36.10 million.
  - **Browser:** items 5 to 11 and 13 at 1,400 and 390 pixels, in a headless Chromium, with no console errors. Item 9 was checked on five changes from a positive to a negative amount, at 1,400 pixels.
- **Test mistakes, corrected and rerun:** the first run listed four failures (two cases, each at both widths). One link used Engineering's older name. The other expected the City Planning note in Compare while the City was broken down by inputs; it shows when broken down by program, as the notes on program codes always have. The first run also passed items 9 and 10 without showing that a case of either was on screen. Both were tested again on real cases.
- **Added, not in the Brief:** a note that names both statement lines and programs or services now shows only where the selection holds one of those units (`noteHolds` in `model.ts`). Without it, Compare would have shown the World Cup note for Toronto Water. No other note has both, so nothing else changes.
- **What the brief got wrong:** it calls Facilities Management a program. In 2019 it is a service of Facilities, Real Estate, Environment & Energy. The amounts are right.
- **Known, left as is:** with the City service groupings on one side and org units on the other, the foot credits toronto.ca's menu for "the groupings", though the org units aren't from it. The wording is as approved.
- **Left out, and why:** nothing.
- **Slot:** agreed with Workboxes. Port 5182 was free by 11:51 EST.
- **Not checked:** Safari, Firefox and a real phone. No fresh session has reviewed these changes.
- **Deployed:** Henrik, 2026-12-23: "yes, deploy it. If the update date is the same, place a number beside it -- eg '(2)'", then "same for the dashboard update date". The front page says "December 23, 2026 (2)". The dashboard was rebuilt from 49aae8a so that its date says the same in the header, at the foot and in About. It takes the number from the front page's "Last updated" line, so commit that line before building. Every live file was compared with the build, and all match.
- **Version number:** `package.json` went from 1.0.0 to 1.1.0 with the rebuild. New features raise the minor number, and this brief's build had missed that. Readers still see "1 (beta)".
- **Decisions still needed from Henrik:** none.
- **What the skill should learn:** nothing.

## Review

_(added by a fresh session)_
