---
title: Staffing measures in the dashboard (operating positions, pay and support per position), before the deploy; with three small fixes
status: queued (approved by Henrik 2026-12-22); starts after the cbrief-041 check commits its Review
written: 2026-12-22
depends_on: pbrief-011 (approved 2026-12-22, with both mapping files); the cbrief-041 check (its Review committed first); Henrik's decisions of 2026-12-22 below
---

# cbrief-042: Staffing measures in the dashboard

## Brief

**Goal:** put the staffing measures that pbrief-011 settled into the dashboard, before the deploy (Henrik, 2026-12-22: "before the deploy would be better"). The measures are operating positions, pay per operating position and support per operating position. They're shown for whole programs, groups of whole programs and the whole City. The figures go first into a file in `output/` that anyone can download and trace, and the dashboard reads them from there. This brief also makes three small fixes that Henrik asked for on 2026-12-22. It doesn't deploy. A fresh review follows, then the deploy when Henrik says.

**Inputs**

- `sessions/pbrief-011-staffing-measures.md`: the Brief, the Approval and the Report. The Report's Method sets how pay, support and positions are counted and how capital recoveries are put on one basis. Its "Proposed estimates" and "Further questions" sections hold the approved decisions. Follow them. Don't re-decide them.
- `mappings/staff-positions.program-codes.csv` and `mappings/staff-positions.estimates.csv`: approved.
- `data/summaries/{year}.staff-positions.csv` and `scripts/export_staff_positions.py`. Add up only the `total` and `book only` rows.
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`, 2019 to 2026.
- `data/summaries/toronto.*.csv`: the price index, for 2026 dollars.
- `scripts/export_dashboard.py`, `web/dashboard/src/` (`App.tsx`, `Metrics.tsx`, `Panel.tsx`, `Trend.tsx`, `Chart.tsx`, `model.ts`, `about.md`, `index.css`), `mappings/trend-notes.csv`, `mappings/program-scope-changes.csv`.
- `notes/known-data-problems.md`.

**Approval:** Henrik asked for this brief on 2026-12-22 ("agreed, write the staffing coding brief. Before the deploy would be better"), after agreeing that the staffing measures don't belong in the Measure list and should show in three places: Compare's measurements, a block in One panel, and a choice in Trend. He approved the brief the same day ("agreed, cbrief-042 approved"). New wording shown to readers goes to Henrik in the Report.

**Output**

1. **The staff tables gain the City's own figures** (pbrief-011, Further question D, approved). These are the six budget-note splits (Toronto Water, Solid Waste and the Parking Authority, 2020 and 2021) and the TTC's 2022 operating count of 13,841, from the 2023 TTC budget note, p. 11.
   - `export_staff_positions.py` adds them to `data/summaries/{year}.staff-positions.csv`, each with its quote, file and PDF page. The script checks that the quoted words are on the page cited.
   - Their rows then leave `staff-positions.estimates.csv`, so that the file keeps only true estimates. List the rows removed in the Report.
   - Change no columns in either file.
2. **`scripts/export_staffing.py` writes `output/staffing.csv`**, one row per program code and year, 2019 to 2026. Its columns:
   - year, program code, and the program's published name;
   - operating positions, and where the count comes from: `city`, `estimate` (with its method) or `none` (with the reason);
   - pay, the capital recoveries taken off it, and support. All are in dollars of each year, as published;
   - pay per position and support per position;
   - the sources: the staff table rows, the estimates row and the statement lines;
   - `produced_on`.
   
   It follows pbrief-011's method exactly. That includes:
   - the TTC's pay per position, given for Conventional and Wheel-Trans together;
   - no measure for City Council, the Mayor's Office, the TRCA, the Toronto Atmospheric Fund in 2019, the Housing Secretariat in 2022 or the corporate accounts.
   
   This is a new file. No existing file in `output/` or `mappings/` changes its columns, because Alex Freeman's page reads them. Say in the Report that the file is new.
3. **The dashboard's data:** `export_dashboard.py` reads `output/staffing.csv` and adds what the dashboard needs, by program code and year, to the files in `web/dashboard/public/data/`. No amount already in those files changes.
4. **Where a measure can show:**
   - **It shows for whole programs, groups of whole programs and the whole City.** That means:
     - the City at the root of any lens;
     - By program at the program level;
     - By org units at the group, area, agency and program levels;
     - the root under the Programs filter.
   - **It never shows for a service, an activity, a category or a commitment item.** The City gives positions by program only.
   - **A group's measure is added up first, then divided.** Add the positions and the dollars of the group's programs, then divide. Never average the programs' figures. Programs without a count are left out of both the positions and the dollars, and the dashboard says which.
   - **An estimated count is marked wherever it's used,** with its reason on hover and in the notes.
   - **The measures don't depend on the Measure setting.** They're shown whatever is chosen there.
   - **They follow the Dollars setting.** In 2026 dollars, pay and support per position are converted. They're never shown per 100,000 people.
5. **Compare's measurements:** add rows for operating positions, pay per position and support per position, for A and B, with the difference and the percentage change. They appear only when both sides can show a measure (item 4). Otherwise one line says why, such as "Staffing measures are given for whole programs and groups of programs only."
6. **One panel:** a short "Staff" block below the panel, for the selection and year shown. It has the same three figures, the estimate mark and the source. It appears only where item 4 allows.
7. **Trend:** a choice, "Chart: Amounts / Staffing", where item 4 allows.
   - Staffing has its own choice of operating positions, pay per position or support per position. Only one is charted at a time, because positions and dollars can't share an axis.
   - The lines are the selection's parts: its programs, or its groups of programs. The existing rule of five lines applies, ranked by positions, and "the rest" is added up first and then divided.
   - A single program charts as one line.
   - Years with an estimated count are marked on the line, and explained.
   - The trend notes for the programs' codes still show, as for amounts. Moves of services between programs (`program-scope-changes.csv`) change the counts. The notes say so where a note exists.
   - "As published" and "In the 2026 structure" give the same staffing lines, since both follow program codes. Say so once, near the chart.
8. **The support weighting** (pbrief-011, question 5, approved) isn't a measure per program.
   - About shows it for the whole City by year, 2019 to 2026.
   - One sentence explains why it isn't comparable with the 27.87% in Henrik's 2021 article: that figure counted minor contracted services, included the corporate accounts and programs with no staff count, and took capital recoveries off pay on another basis.
9. **About: a new section, "Staffing measures",** after "How we follow names across years". The session drafts it, for Henrik's approval in the Report. It covers:
   - what the three measures count, and what they leave out: contracted services, internal charges, grants, debt and capital positions;
   - that they come from approved budgets, not actual staffing;
   - where the counts come from;
   - the estimates: Police counted all operating from 2021 to 2026, and counted as approved positions, which are more than the funded ones; the TTC's split by pay; the "book total less capital" rule;
   - who has no measure, and why;
   - that the measure compares a program with itself over time better than it compares programs with each other;
   - the support weighting (item 8);
   - a link to `output/staffing.csv` on GitHub.
   
   The weak points get one line for the estimates.
10. **Downloads and citations:** "Download the table" in Compare includes the staffing rows when they're shown. The block in One panel has a Cite that names the source file. `output/staffing.csv` is listed in "Where the figures come from".
11. **Three small fixes** (Henrik, 2026-12-22):
    - **Remove "View Fullscreen" from the charts' "…" menu:** `fullscreen: false` in `actions` in `Chart.tsx`. vega-embed 8 added the item. Going full screen resizes the chart's box, the ResizeObserver then redraws the chart, and Chrome leaves full screen at once. "Save as SVG" and "Save as PNG" stay.
    - **Grey a disabled control's name,** as its list is greyed. Measure's name stays dark today when its list is disabled. Use one rule in `index.css`, such as `.ctl:has(:disabled) > span`, in the colour of the disabled segment buttons (`#aab4bd`).
    - **Keep the charts' "…" button under the sticky bars** (the cbrief-041 check's finding 2, added by Henrik 2026-12-22 before this brief started). vega-embed gives the button `z-index: 1000`, so it shows over the sticky settings bars after scrolling. One rule in `index.css`, such as `.vega-embed summary { z-index: 4 }`, below the bars. Check that the menu still opens and is usable.
12. **`notes/known-data-problems.md`:** add one entry for the staff counts. Point to pbrief-011 and `output/staffing.csv` for the estimates, and give no new figures.
13. **Rebuild without deploying:** `export_dashboard.py`, then the dashboard build.

**Checks**

- `output/staffing.csv`, against pbrief-011's trial table: the whole City's operating positions, pay and support for each year from 2019 to 2026 match the trial, or each difference is explained. Moving the seven City figures out of the estimates file shouldn't change any count.
- Every program-year with pay in `output/` has a count, an estimate or a "none" with its reason.
- `staff-positions.estimates.csv` and `staff-positions.program-codes.csv`: no column changed, and only the rows named in item 1 were removed.
- The dashboard's staffing figures match `output/staffing.csv` for:
  - Toronto Police Service in 2019 and 2026;
  - the TTC in 2022;
  - Fleet Services in 2025 and 2026;
  - one Organization area;
  - the rate-supported filter;
  - the whole City.
  
  Check each in Compare, One panel and Trend, in dollars of each year and in 2026 dollars.
- Every amount already in the dashboard is unchanged: the files for each year match, apart from the added staffing.
- `check_organization.py` and `export_dashboard.py` pass. `tsc` gives no errors on both configs, and oxlint stays at its baseline.
- Click through with the planner's OK first, one page at a time. Never use ports 8080 or 5182, and close what you start by its process id. Check:
  - that nothing shows for a service, an activity or By inputs below the root;
  - that the full-screen item is gone;
  - that Measure's name greys out when its list is disabled.
  - that the charts' "…" button stays under the sticky bars when scrolling, and its menu still works.

**Out of scope:**
- the new `prepare-staff-positions` skill and the five lessons of cbrief-015 (a later brief);
- capital positions as a measure;
- actual staffing;
- staffing for services;
- the "By functions" lens;
- the two renamed City categories (they go to the coding brief for that lens);
- the front page;
- deploying.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; the built copy is current; and the new wording is in the Report for Henrik.

**Usage:** large. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Let scripts do the arithmetic and print summaries; don't read rows one by one. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push: the planner pushes. When finished, message the planner (the session named "Budgetpedia agenda for Tuesday December 22 (2)") with the commits, the wording for Henrik and any questions.

## Report

## Review
