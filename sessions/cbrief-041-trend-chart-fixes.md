---
title: The trend chart's names in one column at the right, trends charted as clicked, and the cbrief-040 review's follow-ups, before the deploy
status: queued (approved by Henrik 2026-12-22, with item 9's About section)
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
