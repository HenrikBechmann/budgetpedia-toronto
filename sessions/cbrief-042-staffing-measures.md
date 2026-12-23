---
title: Staffing measures in the dashboard (operating positions, pay and support per position), before the deploy; with three small fixes
status: done 2026-12-22 (approved by Henrik 2026-12-22; parking tag operations added by Henrik the same day; About wording and CLAUDE.md lines approved by Henrik 2026-12-22); commits 8d931bb, 0ba700a; built, not deployed; click-through partly pending (Workboxes hold)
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

Run on 2026-12-22 by Claude Opus 5.5 (Claude Code). Commits: **8d931bb** (the data and `output/staffing.csv`) and **0ba700a** (the dashboard), then this Report. Built, not pushed, not deployed.

**Usage:** start reading 56% weekly, 83% Fable (from the planner); end reading 57% weekly, 84% Fable (Henrik, 2026-12-22).

**Added by Henrik, 2026-12-22 (parking tag operations).** Through the planner, Henrik chose (A): the positions in Non-Program Expenditures (P30) show as parking tag operations, with no figure per position. That's 394 positions (407 in 2019, 397 in 2020). They're left out of every group's total, and wherever a count shows, a separate line reads "Plus 394 in parking tag operations, which have no measure." **Point 4 corrected by Henrik's choice of (A):** these positions are a count with no measure, which item 4 didn't foresee.

### What was done, item by item

1. **The City's figures in the staff tables.** `export_staff_positions.py` adds seven budget-note rows, each with its quote, file and PDF page, and checks that the words are on that page:
   - 2020 rows 76 to 78 (Solid Waste 50.4 capital and 1,077.9 operating; Parking Authority 326.5, all operating; Toronto Water 95 capital and 1,725.3 operating);
   - 2021 rows 61 to 63 (the same three programs: 47.6 and 1,077.7; 326.5; 116.0 and 1,725.3);
   - 2022 row 63 (the TTC's 13,841 operating positions for its lines together, 2023 TTC budget note, p. 11).

   The count kind for these rows is `budget note`. The notes on the existing rows for those programs now point to the new rows. One 2023 note changed as a result: the Parking Authority's nearest year with a split is now 2021, not 2026. No column changed in either file.

   **Rows removed from `staff-positions.estimates.csv`:** 2020 P44, P51 and P58, and 2021 P44, P51 and P58. These are six rows. The TTC's 2022 rows (P56, P57) stay, because the split between Conventional and Wheel-Trans is still our estimate. Only the total they split is now a City figure. That's why the brief's "seven City figures" removed six rows.
2. **`output/staffing.csv` is a new file**, written by the new `scripts/export_staffing.py`. It has 468 rows, one per program code and year, 2019 to 2026. No existing file in `output/` or `mappings/` changed its columns. Its columns are:
   - `year`, `code`, `program`;
   - `operating_positions`, `count_source` (`city`, `estimate` or `none`), `count_method`, `count_note`;
   - `pay`, `capital_recoveries_off_pay`, `support`;
   - `pay_per_position`, `support_per_position`;
   - `measure`, `in_group_totals`, `measure_note`;
   - `sources`, `produced_on`.

   The method is pbrief-011's. The TTC's two programs share one pay per position (`pair_pay`). The Toronto Atmospheric Fund has no row for 2019, because it isn't in that year's detailed budget. P30 has `count_source` `city`, `in_group_totals` `no`, and the parking tag note.
3. **The dashboard's data.** `export_dashboard.py` adds a `staffing` key to `common.json`, by code and year. It carries:
   - the positions, pay and support in dollars of each year;
   - the estimate method and note;
   - the reason where there's no measure;
   - the parking tag line, with `method` "parking tag operations", `n` and `mnote`.

   cbrief-043's Corporate accounts node can read P30 from there. The year files are unchanged.
4. **Where a measure shows**, as in the brief, with the parking tag correction above:
   - only at whole programs, groups of programs, and the root of any lens or filter;
   - nothing for a service, an activity, a category or By inputs below its root;
   - a group adds first, then divides;
   - estimates are marked with an asterisk, and the reason shows on hover and in the notes;
   - the measures follow Dollars, and are never shown per 100,000.
5. **Compare:** staffing rows for positions, pay and support, with the difference and the percentage change, and a row for parking tag positions. Where either side can't show a measure, one line says "Staffing measures are given for whole programs and groups of programs only."
6. **One panel:** a Staff block below the panel, with the three figures, the marks, the notes, the source, and a Cite.
7. **Trend:** the choices "Chart: Amounts / Staffing" and "Staffing: Operating positions / Pay per position / Support per position".
   - The lines are the selection's parts, with the rule of five; the rest adds up first, then divides.
   - Estimated years have an asterisk in the table, explained in the notes.
   - The code notes and the moves sentence still show.
   - "As published" and "In the 2026 structure" have one sentence about the staffing lines (see correction 2).
8. **The support weighting** is in About: 17.0, 16.7, 17.5, 17.1, 16.6, 16.9, 16.4 and 14.6%, from 2019 to 2026, with the sentence on the 27.87%.
9. **About:** a "Staffing measures" section, for Henrik's approval (below).
10. **Downloads and citations:** "Download the table" in Compare includes the staffing rows. The Staff block's Cite names `output/staffing.csv`. "Where the figures come from" lists it. In Trend, the staffing view's download and citation name the same file.
11. **Three small fixes:** see corrections 1 and 4.
12. **`notes/known-data-problems.md`:** one entry, "Staff counts are incomplete or don't fit the dollars". It has no new figures, and points to pbrief-011 and `output/staffing.csv`.
13. **Rebuilt:** `export_dashboard.py`, then the dashboard build. The built copy is current, including the CSS fix found in the click-through.

### Corrections to the Brief

1. **The disabled-name rule is `.ctl:not(.seg):has(:disabled) > span`**, not `.ctl:has(:disabled) > span`. The broader rule would grey "Break down" whenever one of its buttons is disabled.
2. **"As published" and "In the 2026 structure" don't always give the same lines.** The programs' figures are the same, but where a program moved between groups the grouping differs. The sentence near the chart says so.
3. **Compare had no "Download the table" before.** I added one: `{name}-measurements.csv`, with the measures, the staffing rows and the notes as comment lines.
4. **`.vega-embed summary { z-index: 4 }` had no effect.** vega-embed adds its own style sheet when it runs, after ours, with `z-index: 1000`, and it puts the `vega-embed` class on our `div.vega` itself. The rule is now `.vega.vega-embed summary, .vega.vega-embed .vega-actions { z-index: 4; }`. The menu itself is lowered too, so an open menu also passes under the bars. Checked in the browser.
   - The older rule `.vega .vega-embed { width: 100%; }` (index.css, line 118) has never matched, for the same reason. The charts are full width anyway, so I left it.
5. **Support leaves out contracted services** (pbrief-011's method). The brief's About list says so. An early draft of the dashboard's wording got it wrong, and it was corrected before the commit.

### Checks

- **Against pbrief-011's trial:** the whole City's positions, pay and support are the same in every year, and so are the pay and support per position.
  - The "estimated positions" column differs only by the "book total less capital" counts, which are now marked as estimates (Further question C).
  - The differences are 11,807 in 2020 and 10,347 in 2023, the figures the trial lists separately, and smaller in other years.
  - Moving the City's figures out of the estimates file changed no count.
- **Every program-year with pay has a count, an estimate or a "none" with its reason:**
  - 328 City counts and 83 estimates, all in the group totals;
  - 49 with no measure;
  - 8 parking tag rows.
- **The estimates files:** no column changed, and only the six rows above were removed. `staff-positions.program-codes.csv` is unchanged.
- **The dashboard's figures, checked by a script that runs the dashboard's own code** against `output/staffing.csv`. All match:
  - all 411 single program-years, in dollars of each year and in 2026 dollars, with their marks;
  - the whole City, every year and every lens root, with the tags 407, 397 and 394, and the programs left out;
  - Police: 2019 7,881 positions, $129,373 pay per position ($158,182 in 2026 dollars) and $3,640 support per position; 2026 8,419\*, $184,503 and $4,687;
  - the TTC in 2022: Conventional 13,274.6\*, $113,434 and $28,653; Wheel-Trans 566.4\*, $113,434 and $26,554;
  - Fleet Services: 2025 207, $116,710 and $186,542; 2026 341.1, $119,597 and $115,899;
  - Infrastructure Services in 2024: 8 programs, 5,293.5\*, $101,736 and $43,403;
  - rate-supported 2019: 3,130.4, $96,632 and $61,037; 2026: 3,306.1, $112,156 and $63,772;
  - a service, a drill by category and By inputs › Expenses all give no measure. A trend under a service isn't offered.
- **Unchanged amounts:** the eight year files are byte-identical; only `common.json` gained `staffing`.
- **`check_organization.py` and `export_dashboard.py` pass.** `tsc -b` gives no errors (both configs). oxlint is at its baseline of 15 warnings.
- **Click-through**, with the planner's OK: `vite preview` on port 5191 (pid 78636) and one headless Chromium at a time, one page at a time.
  - Checked and as expected:
    - Police in One panel 2026 (the Staff block, its marks and notes);
    - a service under Police (no block);
    - the City root, and the By inputs root (the block, the parking tag line, the estimates note and the programs left out);
    - By inputs › Expenses (no block; Measure's name greys out, and the segment labels stay dark);
    - Infrastructure Services in the By org units lens, 2024;
    - rate-supported 2019;
    - the chart's "…" menu: only "Save as SVG" and "Save as PNG"; the button and the open menu pass under the sticky "Break down" bar when scrolling (after correction 4).
  - **Stopped at 14:47 for the Workboxes hold.** I closed the server by its pid. Each Chromium closed itself at the end of its run, the last one being pid 79347, and port 5191 is free.
  - **Still to click through,** after the planner's "clear" or in Henrik's own browsing. These figures are already checked by script; what remains is how they show:
    - Compare, Police 2026 against 2019: the staffing rows, and the new download;
    - Trend for Police: the "Chart" and "Staffing" choices, and positions;
    - Trend for Police, pay in 2026 dollars;
    - Trend, By org units root, positions (by group);
    - Trend under a service: no "Chart" choice.

### New wording for Henrik

The About section is in `web/dashboard/src/about.md`, under "## Staffing measures", with a new source bullet in "Where the figures come from" and a new weak point. It covers, in order:
- three measures, for whole programs only;
- approved budgets, not actual staffing;
- what they count;
- a group adds up first, then divides;
- where the counts come from;
- our estimates;
- who has no measure, and why, including parking tag operations;
- better over time than between programs;
- the support weighting;
- how to check them.

In the dashboard:
- **Staff block:** "Staff, {year}: {selection}". Rows "Operating positions", "Pay per position" and "Support per position". "Plus {n} in parking tag operations, which have no measure."
- **Notes:**
  - "\* {share} of the {n} positions ({%}) are our estimates: {methods with programs}";
  - "Left out of both the positions and the dollars, with no measure: {programs}.";
  - "Approved budgets, not actual staffing: positions the budget pays for, in dollars of {year}. Pay is salaries and benefits, less what is recovered from capital projects; support is the rest of direct service costs, such as materials, equipment and utilities, but not contracted services. A group adds up first, then divides.";
  - "Source: output/staffing.csv ({date}). About this dashboard explains the measures and their weak points."
- **Estimate methods:**
  - "all positions taken as operating";
  - "the TTC's count split between its two programs by pay";
  - "the budget book's total less the capital positions";
  - "the budget book's total less an estimated capital share".
- **Where no measure can show** (Compare): "Staffing measures are given for whole programs and groups of programs only."
- **Trend:**
  - the title "{selection}: {measure}, by {level}, 2019 to 2026";
  - "A dash means no measure that year: the reasons are in the notes.";
  - "Plus parking tag operations, which have no measure";
  - "Parking tag operations (Non-Program Expenditures) have positions but no figures per position, so they are left out of the totals and shown on a line of their own."

### Proposals (not done)

- **CLAUDE.md, Data layers:** a row for `output/staffing.csv`: "Staffing measures by program code and year, 2019–2026: operating positions, pay and support, with each count's source; written by `scripts/export_staffing.py` from the staff tables, the estimates file and `output/`."
- **CLAUDE.md, Known problems:** a new kind of problem, for one line: "**Staff counts are incomplete.** Many are totals without an operating and capital split, or from before later changes; a large share from 2020 on are our estimates."
- **The parking tag positions** need no new column or file: `output/staffing.csv` already carries them, with `in_group_totals` = `no`.

### Questions for Henrik

1. Is the About section's wording approved, including the paragraph on parking tag operations and the sentence on the 27.87%?
2. Should the two CLAUDE.md lines above be added?

### For the skill (`prepare-staff-positions`, later)

- When a program's budget note splits positions that the agenda item gives only as a total, take the note's split as a City figure, and record its quote and page. Estimate only where no City document gives the figure.
- When an estimate splits a City total between programs, the total moves to the staff table and the split stays in the estimates file.
- When a ratio needs a count and dollars, a count with no matching dollars, such as parking tag operations inside a corporate account, gets its own line and stays out of every total. It doesn't get a ratio.

### Henrik's answers (2026-12-22, recorded by the planner)

1. The About wording is approved as written ("agreed, approve the About wording and the CLAUDE.md changes").
2. The CLAUDE.md lines are approved and added by the planner: a Data layers row for `output/staffing.csv`, the Known problems line, and the staff positions row brought up to date (`budget note` rows; used by `scripts/export_staffing.py`).

## Review

_(added by a fresh session, 2026-12-23, Opus 5.6. cbrief-042 to cbrief-046 were reviewed together. Reviewed at 394b8cb, with the build made from 3481a73.)_

**Result:** the staffing measures are right. Every row recomputes from its sources, and the five pending click-through checks now pass. Nothing blocks the deploy. One sentence of wording needs fixing (finding 1).

**What was checked**

- **Every row of `output/staffing.csv`, recomputed** from the staff tables, the estimates file and `output/`, with my own script: all 468 rows match. 328 counts are the City's, 83 are estimates, 49 have no measure and 8 are parking tag operations. All the estimates are approved.
- **The whole City,** 2019 to 2026:

  | | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
  |---|---|---|---|---|---|---|---|---|
  | Operating positions | 52,224.1 | 52,972.0 | 53,459.2 | 55,136.2 | 56,144.9 | 57,658.4 | 59,929.7 | 61,224.2 |
  | Average pay ($) | 105,687 | 108,269 | 110,281 | 111,590 | 115,618 | 117,974 | 123,628 | 133,002 |
  | Average support ($) | 17,947 | 18,108 | 19,348 | 19,075 | 19,238 | 19,904 | 20,240 | 19,380 |
  | Support weighting | 17.0% | 16.7% | 17.5% | 17.1% | 16.6% | 16.9% | 16.4% | 14.6% |
  | Share of positions estimated | 0% | 48% | 48% | 49% | 58% | 45% | 50% | 40% |

  The weightings are the ones in About. pbrief-011's trial has $111,589 for pay in 2022, a rounding difference.
- **The seven new staff rows** match their documents and pages: Solid Waste 2020 (p. 6) and 2021 (p. 9), the Parking Authority 2020 (p. 5) and 2021 (p. 6), Toronto Water 2020 (p. 5) and 2021 (p. 7), and the TTC's 13,841 for 2022 (2023 budget note, p. 11). The other changes to the staff tables are to notes only.
- **The dashboard's staffing data** matches `output/staffing.csv` in all 468 rows.
- **About's sentence on the 27.87%** is right. The 2021 article's text says that it leaves out "Non-Program Costs", which seems to contradict About. But its pay figure, $6,232,586,831.36, equals all the salaries and benefits in the 2021 workbook to the cent. That includes $131.4 million in Non-Program Expenditures, and nothing is taken off for capital recoveries.
- **The CLAUDE.md lines and `notes/known-data-problems.md`** agree with the files.

**The five pending click-through checks,** done in a headless Chromium on the build:

- **Compare, Toronto Police Service, 2026 against 2019:** positions 8,419 and 7,881 (+538, 6.8%), pay $184,503 and $129,373 (+42.6%), support $4,687 and $3,640 (+28.8%). In 2026 dollars the changes are 16.6% and 5.3%. The measurements download has the same figures.
- **Trend for the Police,** positions, and pay in 2026 dollars: as recomputed.
- **Trend by org units:** the groups add up to the City. In the 2026 structure, 2019 needs its "Not in the 2026 structure" row (967 positions) to do so.
- **A service in Trend:** Staffing is greyed out, with the reason in words.
- **The explanations** for Housing 2022 and for parking tag operations show.

**Findings**

1. **The staffing citation describes a revision number it doesn't have.** The Cite box always says "The revision number names the published version of the year's figures; earlier revisions stay public" (`Dialogs.tsx:106`). A staffing citation has no revision number. Show the sentence only when the citation has one.
2. **A comment in `staffing.ts` (line 7) says parking tag operations have 394 positions.** It's 407 in 2019 and 397 in 2020. Readers don't see it, and the figures shown are right.

**Not checked:** Safari, Firefox and a real phone.

**Usage:** no reading was given at the start. At the end, 66% of the week and 98% of Fable, both resetting Sunday December 27 (Henrik, 2026-12-23). This covers the joint review of all five briefs, and other sessions share the same limits.
