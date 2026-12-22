---
title: The trend chart's names in one column at the right, trends charted as clicked, and the cbrief-040 review's follow-ups, before the deploy
status: done 2026-12-22 (approved by Henrik 2026-12-22, with item 9's About section); the Housing note approved by Henrik 2026-12-22
written: 2026-12-22
depends_on: cbrief-040 (done) and its Review (533f018); Henrik's decisions of 2026-12-22 in sessions/agenda.md ("Trend chart formatting") and below
---

# cbrief-041: Trend chart fixes before the deploy

## Brief

**Goal:** fix what keeps the dashboard from being deployed. Trend charts are hard to read when they have long names or lines that ended early. Some trends lose whole years. The cbrief-040 review also found a wrong figure, some stale wording and a few small problems. This brief doesn't deploy. A short fresh check follows, then the deploy when Henrik says so.

**Inputs**

- `sessions/cbrief-040-codes-in-trends.md`: its Report, and its Review's "Problems and follow-ups" 1 to 10. The review gives the evidence for each.
- `sessions/agenda.md`: the paragraph "Trend chart formatting", which is Henrik's decision of 2026-12-22, with the causes the planner found.
- `web/dashboard/src/Chart.tsx` (`Lines`, `endLabels`, `fitTitle`, `wrap`), `model.ts` (`children()`, `breakdown()`), `url.ts` and `resolvePath()`, `Trend.tsx` (`codeNotes()`, the text under a busy chart), `vite.config.ts`.
- `notes/known-data-problems.md`: the section cbrief-040 added.
- For the Housing note: `output/2024` and `output/2025`, the year files in `web/dashboard/public/data/`, and the 2025 budget book, PDF p.166.

**Approval:** Henrik, 2026-12-22. The chart formatting was agreed ("agreed, one column at the right"). The review's follow-ups and the answers to its questions (a) to (d) were approved with the planner's recommendations ("agreed to all"). Item 9, the About section on continuity, was Henrik's idea the same day; its text, as drafted by the planner, was approved with the brief (Henrik, 2026-12-22: "agreed, cbrief-041 approved with the About section"). Wording that still goes to Henrik, in the Report: the Housing note (item 6).

**Output**

1. **The names at the lines' ends: one column at the right** (Henrik, 2026-12-22).
   - Every line's name goes in one column to the right of the last year. Each name is level with its line's last amount, and the column is kept apart as a whole, whatever year each line ends in. Today, names are kept apart only among lines that end in the same year, so the names of lines that ended early sit inside the plot and run into the others.
   - A line that ends before the last year shown gets its end year after its name, such as "Infrastructure and Development Services (to 2023)". Lines that end in the last year keep the name alone. "Other" and "Rows not charted" never get a year.
   - Names wrap to a fixed width, at most three lines. A name too long even for three lines ends with "…", and gives the whole name in a tooltip. Don't join the leftover lines into one long line, as now.
   - The dot of the line's colour stays before each name, and clicking a name still picks its line.
2. **The plot's width.**
   - Reserve the room for the names once only. Today it's reserved twice: as the right padding, and again by Vega when it fits the chart to its container. Choose the fix (autosize settings, or measuring the names yourself) and say which in the Report.
   - The plot takes at least about 60% of the panel's width. If the names need more room than that leaves, wrap them narrower first.
   - Year labels never overlap. Where the full years don't fit, use '19 to '26, and say so in the axis or a tooltip. Check the narrowest panel the splitter allows, and the phone size.
3. **The chart title under the sticky bars.** In Henrik's screenshot (By org units › City operations, As published, 2026 dollars, Trend, Chart), the title is half hidden under the settings bar. Find out whether this happens only when the panel is scrolled or also on opening. If it's on opening, or when a selection scrolls into view, fix it. If only on scrolling, that's expected: say so in the Report.
4. **Trends charted as clicked** (the review's follow-up 1, and question (a): approved).
   - A trend charts the node the reader clicked, not the single item below it. Today `children()` in `model.ts` continues down through every level with one item in the base year, so clicking Land transfer tax charts a single commitment item. Those items are matched by label, and the labels change, so whole years show "–". To capital shows "–" in 2022 and 2023 ($1,344.0M and $1,365.8M), right above the note that explains them. 16 of the 27 single-item sub-categories in 2026 lose money in some year.
   - The outliner may still show a node and its single child as one row. The trend still charts the highest level of that pair. The "Break down" row then offers the level below, as for any other node.
   - Links: `resolvePath()` writes the clicked level, not the level below it. Links already written in the longer form must still open; that is the nearest level rule in cbrief-040's item 4, so test it.
   - After the fix, check that To capital, Land transfer tax and Federal support each have an amount in every year where `output/` has one.
5. **`notes/known-data-problems.md`** (the review's follow-ups 2 and 3).
   - Replace the FIFA sentence with the review's wording: "They expect the FIFA budget, $190.0M (PDF pp. 10 and 12), to fall away in 2027: the 2027 outlook's gross expenditures fall by $188.5M, mainly for that reason (PDF p. 15)." Check it against the PDF first.
   - "All but Housing have a trend note proposed": after item 6, say all five have an approved note if Henrik approves the Housing note, or four of five if he doesn't.
   - Leave cbrief-040's Report as it is. It's a record.
6. **A trend note for Housing Development and Revitalization** (the review's follow-up 9, and question (c): approved). Draft it the way the five cbrief-040 notes were drafted:
   - a break 2024–2025, in `mappings/trend-notes.csv` with the service's code in `codes`;
   - quote the dashboard's own figures for the service, and say where they differ from the rows as published;
   - give the cause only as the files show it (the grants left the operating budget; the 2025 book, p.166, gives the service's gross budget as $5.2M);
   - leave the status `proposed (cbrief-041)` until Henrik approves the wording. **Wording for Henrik.**
7. **Smaller fixes** (the review's follow-ups 4 to 8, and question (b)):
   - A hand-made link to a missing activity under a service with no named activities opens the service and names the activity, as at other levels (`resolvePath()`).
   - Under By inputs, `select=Expenses`, `Revenues` and `Transfers` open that type, as the outliner names it.
   - Compare's wording (approved): "Compare matches items by name, so a renamed item shows up twice. Trend follows it as one line." It replaces "matching them is still to come" in `breakdown()`, and the sentence in `Metrics.tsx` if it says the same.
   - Trend notes are listed by year, earliest first, whatever kind or file row they come from.
   - The build date is Toronto's local date, not UTC (`vite.config.ts`).
8. **The text under a busy chart** (question (d): approved): "It shows the five largest in any year shown, and adds up the rest as …". Keep the rest of the sentence as it is.
9. **About: a section "How we follow names across years"** (Henrik's idea, 2026-12-22), after "Where the figures come from". It explains the method, which is now spread over "Names change" in Weak points and the trend subtitles. Weak points then keeps only what is still weak. Check every figure and claim against the files before using it, and list any change of wording in the Report. The text (approved by Henrik 2026-12-22):

   > ## How we follow names across years
   >
   > - **Codes.** The City renames and reorganizes its programs, services, categories and sub-categories. Only 32 of the 88 program names appear in all eight years. We give each one a code that stays the same through its renames, so it stays one line in a trend. Under the line, "Published as …" gives its earlier names and their years.
   > - **A code follows the name; a note follows the contents.** When a name stays the same but what goes into it changes, such as a service that moves between units or a category the City redefines, the code stays the same, and the trend carries a note. A note between two years marks a break: the line isn't comparable across it. A note over several years marks a period that differs from the rest.
   > - **Lines that start and end.** A name with no partner in other years gets a code of its own, so its line starts or ends, such as the services Technology Services and Toronto Public Health replaced in 2026. We don't join lines the files don't let us trace.
   > - **Moves between units.** We list the services that moved from one program to another. *As published* shows each year under that year's own structure. *In the 2026 structure* places every year as 2026 does.
   > - **Not matched yet.** Activities, where the City gives them names, will be matched later. Until then, their trends show a table instead of a chart. Commitment items, the lowest level, change too often to match.
   > - **To check a match,** the codes, the earlier names and the reason for each are on GitHub, in `mappings/codes.programs.csv`, `codes.services.csv`, `codes.categories.csv` and `codes.sub-categories.csv`, with the moves in `program-scope-changes.csv` and the notes in `trend-notes.csv`.

   Weak points' "Names change" becomes: "**Names change.** We follow programs, services, categories and sub-categories across their renames by code (see *How we follow names across years*). Activities aren't matched yet, and where the City split or replaced a service in a way its files don't show, the old and new lines aren't joined." Link the file names to their pages on GitHub.
10. **Rebuild** `web/public/dashboard/` from the last commit, with nothing uncommitted (the About drawer shows no "+"). Don't deploy.

**Checks**

- The figures are unchanged. Compare the exported year files with those committed at 954aac9: identical, or explain every difference. Item 4 changes only what is charted, not the data.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass. Both tsc runs give 0 errors. oxlint has no new warnings.
- Click through. Ask the planner first: one `vite preview` and one headless browser, closed by process id. Never use port 8080. Port 5182 is Henrik's. Check:
  - Henrik's case: By org units › City operations, Trend, As published, 2026 dollars, Chart. No names overlap, and the years can be read. Do the same In the 2026 structure.
  - City Manager Services by service, where FIFA sets the scale and the small lines' names crowd near zero.
  - Direct service costs by City's category: Salaries And Benefits "(to 2020)".
  - A chart with six lines or fewer, and one where every line ends in the last year: nothing changed but the room.
  - The narrowest panel the splitter allows, and the phone size.
  - Land transfer tax, To capital and Federal support (item 4), and an old long-form link to one of them.
  - The link tests in item 7.
  - A print preview of a trend.
- Every new wording is listed in the Report. No "spending" or "spend" on screen.

**Out of scope:**
- deploying, the front page, the licence notices and the credit to Alex Freeman, which are held for the deploy;
- Compare matching by code (a later brief);
- matching activities and commitment items;
- the "By functions" lens, the staffing measures, small multiples and the combined table.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; and the built copy is current.

**Usage:** medium. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push: the planner pushes. When finished, message the planner with the commits, the wording for Henrik and any questions.

## Report

Run 2026-12-22 on Opus 5.5. Commits: `5f04841` (items 1 to 9 and the version wording), `cd513f8` (the added Compare item). The built copy in `web/public/dashboard/` is current (that folder isn't in git, so there's no commit for it). Nothing pushed or deployed.

**Added items** (from the planner, Henrik 2026-12-22; the Brief section is left as it was):

- **A. "Version 1 (beta)."** Wording only, in `version.ts`. The page foot and About say "Dashboard version 1 (beta) · built December 22, 2026" (About adds ", from commit 465919d."). Citations and the first line of every download say "Budgetpedia dashboard version 1 (beta)". `package.json` stays at 1.0.0, and " (beta)" is one constant, `STAGE`. The version shown is the major number and the stage, so a 1.0.1 or a 1.1 still shows "1 (beta)". About's build date and commit tell those builds apart. Dropping the "(beta)" means emptying `STAGE`, and version 2 shows when `package.json` reaches 2.0.0.
- **B. Compare's contents fit their boxes** (Henrik's screenshot: Police against TTC Conventional, just under 1,000 px).
  - In the Measurements table, the A and B headings wrap (`th.wrap`, at least 7rem wide). Both of its tables sit in `.hscroll`, so a table still too wide scrolls inside its own box.
  - In `.pfoot`, each button keeps its words on one line (`white-space: nowrap`). The row wraps instead (`flex-wrap`), and the row count stays on the left.
  - `.app`'s min-width of 1000px is unchanged.

**Items**

1. **Names in one column at the right.** Done in `endLabels()` (`Chart.tsx`).
   - Each name sits level with its line's last amount. The column is spaced as a whole, from the top down and then pushed back up from the bottom.
   - A line that ends before the last year shows "(to YYYY)", such as "Salaries And Benefits (to 2020)" and "Infrastructure and Development Services (to 2023)". Other and "Rows not charted" never get one.
   - Names wrap at word breaks to a fixed width, at most three lines. A longer name ends with "…" and gives the whole name in a tooltip. No case in the click-through needed the "…", so the tooltip was checked in the code only.
   - The coloured dot stays before each name. Clicking a name picks its line: People & Equity's line went from a stroke width of 2 to 3.5. Picking doesn't change the address, as before.
2. **Plot width.**
   - **How the room is counted once:** there's no right padding any more, so only Vega's fit to the container counts the names. That alone left the names a few pixels past the edge ("Developmer"). Vega fits in one pass, measuring the names where they stood before the fit. On the band scale, the last year sits half a step in from the edge, and that half step shrinks with the plot. With end names, the x axis is now a point scale: the first year half a step in, the last year a fixed 12 px from the plot's edge. The fit then comes out exact: the widest name ended at 1323 px against the SVG's 1328 less its 5 px padding.
   - The names get at most 40% of the width, less the dot and the gap, at least 56 px and at most 190 px. The plot keeps about 60% or more: about 69% in Henrik's case at 1,400 px.
   - When the full years don't fit, the axis shows '19 to '26, titled "Years ('19 is 2019)". That happened at the narrowest splitter width at 1,280 px (SVG 525 px) and at phone size 390×844 (SVG 545 px). At 1,400 px with the narrowest splitter (SVG 645 px), the full years fit. No year labels overlapped in any screenshot.
3. **The title under the sticky bars happens only on scrolling, so it isn't fixed.** On opening, at 1400×1000, 1280×720, 1024×700 and 390×844, in both structures, the chart's title is at y 160 and the sticky bars end at 132. After a 60 px scroll, the title is at 100, under the bars.
4. **Trends chart the node as clicked.**
   - `children()` keeps the clicked level as the node's `path`. It still shows a node and its single child as one row, through the new `full`. `resolvePath()` writes the shortest path with the same rows.
   - Old long-form links still open, such as `select=revenue|Land transfer tax|Other Revenue|Taxation|Mun Land Transfer Ta`, which opens `revenue|Land transfer tax`.
   - Over a sample of 5,396 outliner rows, every link went there and back unchanged.
   - Against `output/{year}.statement.csv`, the three lines have an amount in all eight years, and every amount matches:
     - Land transfer tax: 729.5, 794.0, 694.0, 944.0, 944.0, 880.1, 986.1, 849.9;
     - To capital: 358.3, 354.3, 339.2, 1,344.0, 1,365.8, 1,067.6, 1,117.7, 1,120.9;
     - Federal support: 214.3, 251.4, 288.4, 287.6, 915.5, 1,160.1, 1,530.8, 1,261.8 ($ millions, 2019 to 2026).
5. **`notes/known-data-problems.md`.**
   - The FIFA sentence is replaced with the review's wording. It checks against `2026.City Manager Services.backgroundfile-261682.pdf`: the FIFA World Cup 2026 Secretariat has $189,997.3K gross on pp. 10 and 12. On p. 15, gross expenditures fall by $188,462.3K, with "Reduced expenditures for FIFA (189,944.3)".
   - The status sentence now says four of the five have an approved note and the Housing note is proposed. It becomes "all five" if Henrik approves the note.
   - The Housing bullet's $5.2M is corrected (see item 6). cbrief-040's Report is untouched.
6. **The Housing Development and Revitalization note** (`housing-revitalization-2025`, a break 2024–2025, code S004, status `proposed (cbrief-041)`). It isn't shown until approved, and export_dashboard lists it as waiting. **Wording for Henrik:**

   > In 2025 Housing Development and Revitalization keeps its name, but the grants it gave in 2023 and 2024 ($172.2 million and $255.5 million in the detailed budget), and the federal, provincial and reserve fund money that paid for them, aren't in the 2025 operating budget. Its expenses fall from $281.0 million in 2024 to $2.1 million in 2025, once the recoveries we count against its costs are taken off and contributions to reserves left out ($286.3 million and $2.9 million as published). The 2025 budget book gives $5.2 million for it and Housing Development and Improvement together. The files don't say where the grants went.

   - **Finding:** the 2025 book's $5.2M (p.166, "Housing Development, Revitalization and Improvement") is two services together: S004 $2.9M and S003 $2.3M in the detailed budget. Every other service on that page matches the detailed budget exactly. The brief had it as the service's own budget.
   - **Could be added, if Henrik wants:** the 2024 Housing Secretariat budget note, p.21, shows the 2025 outlook. Other Expenditures fall by $188.3M and federal and provincial grants by $177.5M. It cites the end of the federal social housing operating agreements and no further federal commitment to the Rapid Housing Initiative. That's for the whole program, not this service, so it's left out of the draft.
   - The dashboard's figures for the service (expenses, $M, 2019 to 2026): 8.3, 11.8, 40.1, 67.2, 174.8, 281.0, 2.1, 5.3.
7. **Smaller fixes.**
   - A missing activity under a service opens the service and names the activity. Example: "This link asked for "No Such Activity", which isn't in the 2026 budget, so this shows the nearest level above it, Toronto Public Health › Environmental Health."
   - Under By inputs, `select=Expenses`, `Revenues` and `Transfers` (and "Internal transfers") open that type. Under the other lenses they're names like any other, so they give the usual notice.
   - Compare's wording is now "Compare matches items by name, so a renamed item shows up twice. Trend follows it as one line.", in both `breakdown()` and `Metrics.tsx`.
   - Trend notes are sorted by year, earliest first. Under Direct service costs they come in the order 2019–20, 2020–21, 2021–22, 2025–26, where file order would have put 2025–26 before 2021–22.
   - The build date is Toronto's date.
8. **The busy chart's text** now reads: "Too many items to read in one chart. It shows the five largest in any year shown, and adds up the rest as Other." The rest of the sentence is as before.
9. **About.**
   - "How we follow names across years" is placed after "Where the figures come from" (and its "What our statements fix" paragraph), before "How to check and cite". Its text is as approved.
   - The six file names link to their pages on GitHub (`…/blob/main/mappings/<file>`). The first is shown as `mappings/codes.programs.csv` and the others by bare name, without code formatting, which About's markdown doesn't support.
   - Weak points' "Names change" is replaced with the approved text.
   - **Claims checked:**
     - "Only 32 of the 88 program names appear in all eight years" is right. `working/` gives 89 only because of a 2021 filler row whose program is "0".
     - Technology Services and Toronto Public Health were replaced in 2026: trend notes `technology-services-2026` and `public-health-2026`.
     - Activities' trends show a table: `CodeTrend` charts coded levels only.
     - The six mapping files exist under those names.
   - No wording was changed.
10. **Rebuilt** with `npm run build` into `web/public/dashboard/`, with the dashboard, scripts and mappings all committed. About shows commit 465919d with no "+". That commit is the planner's pbrief-015, which landed on top of `cd513f8` just before the build and touches only `sessions/`. The data files are identical to `web/dashboard/public/data/`. Not deployed.

**Checks**

- **The figures are unchanged:** `git diff 954aac9 -- web/dashboard/public/` is empty.
- **Exporter and checks:** `check_organization.py` passed (62 codes, 469 name-years), and so did `export_dashboard.py`.
- **tsc and lint:** both tsc runs give 0 errors, and oxlint gives 15 warnings, the baseline.
- **Wording:** "spend" and "spending" don't appear in the dashboard's sources.
- **Click-through** (planner's OK): one `vite preview` on 4319 and one headless browser, each closed by process id after its round. Ports 8080 and 5182 were left alone. Swap stayed at 1.64 GB, and no page had an error.
  - **Henrik's case, both structures:** names whole, the "(to …)" years shown, no overlap. In the 2026 structure every line ends in 2026, so no line gets a "(to …)" year.
  - **City Manager Services by service:** FIFA sets the scale, and the small lines' names are spaced in the column.
  - **Direct service costs:** "Salaries And Benefits (to 2020)".
  - **Land transfer tax:** two lines, so nothing is busy, and nothing changed but the room.
  - **The narrowest splitter width, and the phone size:** see item 2.
  - **Land transfer tax, To capital and Federal support**, and an old long-form link: see item 4.
  - **The item 7 links.**
  - **Print preview of a trend:** chart, table, citation and foot. In the trend's print, the Cite line has "Budgetpedia dashboard version 1 (beta)".
  - **Version wording:** page foot, About, the Cite dialog, and the first line of a CSV download.
  - **The added Compare item**, at a 1,000 px viewport, with Henrik's pair and with TTC Conventional against Toronto Shelter and Support Services, as charts and as tables, at the default splitter, at its narrowest and at its widest:
    - nothing spilled past the Measurements box or a panel;
    - no button wrapped its words, and the page didn't scroll sideways;
    - with the outliner at its widest, the compare panels are 153 px wide, and the Measurements tables scroll inside their box.
    - One panel was checked as well, and a print of a compare, where the footer is hidden and the A and B headings fit on one line, as before.

**Seen, not changed** (outside the brief):

- At the widest splitter setting, each compare panel is 153 px wide. "Download the table" then just fits inside the panel's border, and the chart area is squeezed to almost nothing.
- At 1,000 px with the default splitter, the compare panels' bar charts cut their names and amounts ("Direct service…", "$1,592.8"). That was the same before.
- A hand-made Compare link without `year2` ignores `select2`: B becomes A's selection, the year before (`url.ts`, deliberate). Links the dashboard writes always have `year2`.

**For the skill:** nothing in this brief changes `prepare-budget-year`. A general rule for citing budget books, which could go into the skill or the notes: a budget book's line for a service can combine two services of the detailed budget. Before quoting it as one service's figure, check it against the services' sum.

**Usage:** at the start, 55% of the week and 80% of Fable (resets Sunday December 27). The end reading is asked of Henrik when the run finishes.

**Henrik's answers** (2026-12-22, through the planner: "agreed to all"):

- **The Housing note is approved as worded.** Only its `status` and `kind_status` changed, to "approved (Henrik, 2026-12-22; cbrief-041)". No other column or row changed.
  - The status sentence in `notes/known-data-problems.md` now says all five have an approved note: four from cbrief-040, and the Housing note from cbrief-041.
  - `export_dashboard.py` passed: 20 notes (17 breaks, 3 periods). Only `common.json` changed; the year files are unchanged.
  - The dashboard is rebuilt from `6b74c42`, and About shows that commit with no "+".
  - Quick check, with one `vite preview` on 4319 and one headless browser, both closed by process id. Swap stayed at 1.6 GB, and no page had an error. The note shows between 2024 and 2025 on Housing Secretariat › Housing Development and Revitalization, and on Housing Secretariat by service. It doesn't show on Toronto Police Service by service. Not deployed.
- **Q1:** the Housing Secretariat's program-wide 2025 outlook figures stay out of the note.
- **Q2:** the title going under the sticky bars only on scrolling is fine as it is.
- The "Seen, not changed" items stay as they are.

**Usage at the end:** waiting for Henrik's reading.

## Review

_(added by a fresh session, 2026-12-22, Opus 5.5. Reviewed at b16919c. The commits made since then, a3d4473, eac45f8 and 6faa660, touch only `sessions/`, `mappings/service-functions.*.csv` and `ai-scripts/check_function_groupings.py`, none of which the dashboard or its exporter reads. Every item, and the two added items, is done as the brief says. No figure changed. The figures and quotes in the new text agree with their sources. The trend charts read well at every size the brief names. Nothing found blocks the deploy. The small findings are below.)_

- **No figure changed:**
  - `git diff 954aac9 -- web/dashboard/public/` shows only `common.json`, with the 15 lines of the Housing note. The eight year files are unchanged.
  - `export_dashboard.py --out` into a scratch folder, with a copy of the committed mappings, gives the committed year files and `common.json` byte for byte: 20 notes, 17 breaks and 3 periods. `lenses.json` differs only in its `groupings_as_of` dates, as expected for a copy outside git.
  - `check_organization.py`, on the same copy, passes: 62 codes, 469 name-years, 469 placements.
  - **The dashboard's year files against `output/`:** the row counts match in all eight years: 19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044. Every expense and revenue line matches `output/{year}.statement.csv`, and so do the transfer lines (contributions to and from reserves, to capital, debt principal, the Parking Authority's dividend and earlier earnings).
  - **The built copy is current.** `web/public/dashboard/data/` is byte-identical to `web/dashboard/public/data/`. A scratch build from the same sources gives the same JavaScript and CSS once the commit string is the same; `index.html` differs only in the script's file name. About shows "from commit 6b74c42" with no "+".
- **Item 4, trends charted as clicked:** Land transfer tax, To capital and Federal support each have an amount in all eight years, and every amount matches `output/{year}.statement.csv` and the Report ($ millions, 2019 to 2026):
  - Land transfer tax: 729.5, 794.0, 694.0, 944.0, 944.0, 880.1, 986.1, 849.9;
  - To capital: 358.3, 354.3, 339.2, 1,344.0, 1,365.8, 1,067.6, 1,117.7, 1,120.9;
  - Federal support: 214.3, 251.4, 288.4, 287.6, 915.5, 1,160.1, 1,530.8, 1,261.8.
  - On screen, each breaks down by the City's category, with no "–" year: Land transfer tax is Sundry and Other Revenues "(to 2020)" and Other Revenue from 2021; To capital's Contribution To Capital has a point in every year, including $1,344.0M and $1,365.8M in 2022 and 2023; Federal support is Federal Subsidies, plus Other Revenue "(to 2024)".
  - The old long-form link `select=revenue|Land transfer tax|Other Revenue|Taxation|Mun Land Transfer Ta` opens `select=revenue|Land+transfer+tax`.
  - **Links there and back:** I walked the outliner in 2019, 2021, 2023 and 2026, in all four lenses (counting the 2026 structure) and under all four measures plus all rows together, down to the level above commitment items: 24,542 rows. For every row, the link written for it (`resolvePath()` of its `path`) opens the same row. Long-form links are covered in finding 6.
  - I traced `resolvePath()` and `breakdown()` in the code. A short path breaks down past single and skipped levels as before, and the outliner's open and selected states work with it.
- **Item 6, the Housing note,** recomputed from `output/2023` to `output/2025` and the year files:
  - Other Expenditures: $172.18M in 2023 and $255.49M in 2024. Expenses as published: $286.34M in 2024 and $2.87M in 2025. The dashboard's expenses: $281.03M and $2.08M. The series, 2019 to 2026: 8.3, 11.8, 40.1, 67.2, 174.8, 281.0, 2.1, 5.3.
  - The 2024 revenues are federal $177.86M, reserve funds $68.35M and provincial $26.10M, and all three are near zero in 2025: "the federal, provincial and reserve fund money" is right.
  - The 2025 book, p.166, gives "Housing Development, Revitalization and Improvement … $5.2 million". In the detailed budget, S004 is $2.87M and S003 $2.35M, together $5.22M. The other services on that page match the detailed budget: $7.35M, $808.61M and $19.24M against $7.4M, $808.6M and $19.2M.
  - The note shows between 2024 and 2025 on Housing Secretariat › Housing Development and Revitalization, and on Housing Secretariat by service. It doesn't show on Toronto Police Service.
- **Item 5:** the FIFA sentence agrees with `2026.City Manager Services.backgroundfile-261682.pdf`: $189,997.3K on pp. 10 and 12, "$190.0 million" on p. 3, and on p. 15 gross expenditures of $188,462.3K with "Reduced expenditures for FIFA (189,944.3)". "All five have an approved note" is right.
- **Item 9, About:** the section is in place and its text is as approved. "Only 32 of the 88 program names appear in all eight years" is right (`working/` has 89, counting the 2021 filler "0"). The six links go to `…/blob/main/mappings/<file>`, and all six files are in git. The new "Names change" is as approved.
- **Items 7 and 8, and added item A,** on screen:
  - Under By inputs, `select=Expenses`, `Revenues` and `Transfers` open `expense`, `revenue` and `transfer`. Under By program, `select=Expenses` gives the usual notice.
  - `select=Toronto Public Health|Environmental Health|No Such Activity` gives the notice naming "No Such Activity" and opens Toronto Public Health › Environmental Health.
  - Compare shows the approved wording. Under Direct service costs, the notes come in the order 2019–20, 2020–21, 2021–22, 2025–26. The build date is Toronto's (`vite.config.ts`).
  - The busy chart's text reads "It shows the five largest in any year shown, and adds up the rest as …".
  - The foot and About say "Dashboard version 1 (beta) · built December 22, 2026", and the trend's printed citation "Budgetpedia dashboard version 1 (beta)". Downloads and the Cite text use the same constant (`App.tsx`, `Panel.tsx`, `Trend.tsx`).
- **Code checks:** both tsc runs give 0 errors. oxlint gives 15 warnings, none on lines from this brief's commits. On screen, "spent" appears only in "not what was actually spent".
- **Click-through** (the planner's OK): one `vite preview` on 4321 and one headless Chrome, a new context per page, both stopped by process id. Ports 8080 and 5182 were left alone. Swap stayed at about 1.55 to 1.58 GB, and no page had an error. 26 pages:
  - **Henrik's case, at 1400×1000:** no text overlaps and nothing runs past the chart. The title is at y 160, below the sticky bars (y 132). "Community and Social Services (to 2025)" and "Infrastructure and Development Services (to 2023)". In the 2026 structure, no "(to …)".
  - **The narrowest splitter:** at 1280×720 the chart is 525 px wide and the axis shows '19 to '26, titled "Years ('19 is 2019)"; at 1400×1000, 645 px with the full years. At 390×844 the page keeps its 1,000 px minimum and scrolls sideways, as before; the chart is 545 px, with short years. No overlaps.
  - **City Manager Services by service:** FIFA sets the scale; the names are spaced in the column, and "Strategic & Corporate Policy (to 2025)". One end dot touches the "2026" axis label by 6×2 px (see below).
  - **Direct service costs by City's category:** "Salaries And Benefits (to 2020)" and "Transfers From Capital (to 2025)".
  - **Few lines, all ending in the last year:** Toronto Police Service by service, two lines; Federal support, one line to 2026 and one "(to 2024)".
  - **After a 60 px scroll,** the title goes under the sticky bars, as Henrik accepted (Q2).
  - **Print preview of a trend:** chart, table, citation and foot.
  - **Compare at 1,000 px,** Police against TTC Conventional, as a table and as a chart: the Measurements box and its headings fit, the buttons keep their words on one line, and the page doesn't scroll sideways. The bar charts still cut their amounts, as the Report says ("$1,592.8M" runs 8 px past its chart).

**Small findings** (none blocks the deploy):

1. **A single-year line can hide under another line's dot.** In Henrik's case, Community and Emergency Services exists only in 2026 ($2,304.9M), so it's one dot, and it sits almost on the Rows not charted dot ($2,243.9M). Its name is in the column and its amount is in the table, but on the chart it's barely visible. Community Development and Social Services, also 2026 only, is visible because it stands apart. Possible fix later: draw single-year lines' dots larger, or on top.
2. **The chart's "…" menu button shows over the sticky settings bar after scrolling** (at about x 1350, y 111 at 1400×1000). Vega-embed gives the button `z-index: 1000`, and the sticky bars (`.stick`, `.rhead` in `index.css`) have 10 and 5. This is older than this brief. A rule such as `.vega-embed summary { z-index: 4 }` would put it under the bars.
3. **One end dot touches the "2026" axis label** in City Manager Services by service: Executive Administration's dot, near zero, overlaps the label by 6×2 px. Hard to see.
4. **The Housing note says "the grants it gave in 2023 and 2024".** In 2023 the service was named New Affordable Housing Development. It is the same code, S004, and the trend's "Published as …" gives the earlier name, so the wording is fair. No change needed.
5. **For the deploy:** the next build will show a later commit than 6b74c42, from the pbrief-015 and agenda commits. Its data and code are the same, since nothing the dashboard reads has changed since.
6. **Some long-form links open the lower level, not the row.** In the same walk, a row's long form (its `full`) resolves back to the row itself under all rows together. Under one measure it doesn't always: 1,858 of the rows (12 under Expenses, the default, 15 under Net cost, and the rest under Revenues and Transfers) resolve to the long form itself. `resolvePath()` compares rows over all measures, while the outliner passes over levels that are single under the chosen measure. Example: under Revenues, Non-Program Taxation Tax Levy's long form is `…|Corporate Accounts|*|Tax Levy`. That link opens the Tax Levy commitment item, which is a real node, with no notice. Only links saved from builds before this brief have the long form, and the dashboard was never deployed, so only Henrik's own saved links could be affected. The Report's example, under By inputs, works. No change needed unless Henrik has such links.

**Questions for Henrik:** should findings 1 and 2 go into the deploy, or into a later brief? I'd recommend fixing 2 before the deploy, since it's one line of CSS, and leaving 1 for later.

**Usage:** no reading was given at the start. At the end, 56% of the week and 83% of Fable, both resetting Sunday December 27 (Henrik, through the planner).
