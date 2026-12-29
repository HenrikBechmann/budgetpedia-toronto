# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill. Older versions, with the settled items in full, are in this file's git history.

Last updated: 2026-12-29

## Carryforward from Monday, December 28, 2026

For the next planner session. Name it starting with "Budgetpedia Agenda". Read this first. The carryforward of December 27 is in this file's git history (35a0438).

**Where things stand.** Everything finished is pushed, and nothing of ours is running. Dashboard 1.8.0, 1.8.1 and 1.8.2 all went live on December 28, the last from 480fa31 (Henrik approved each beforehand). All 20 live files match the build, and the live pages were opened in Chromium, on a desktop and an emulated phone. The front page says "December 28, 2026 (3)": change it on every deploy. The next deploy needs a new approval. [pbrief-021](pbrief-021-audit-of-the-work-so-far.md), an audit of the work so far, is approved (Henrik, 2026-12-28). Its findings go in [findings.md](findings.md).

**Done on December 28**
- 1.8.0: [cbrief-069](cbrief-069-open-names-under-any-lens-in-trend.md), names open under any lens in Trend, a breadcrumb and shorter titles, "Select, by lens" and "Further breakdown, by lens", and *Programs* on white (Henrik's interface changes, first numbered 1.7.3).
- 1.8.1: [cbrief-070](cbrief-070-org-units-follow-renamed-units.md), a unit's trend By org units keeps the years when its name was spelled differently, and a phone returns to the start of the new trend.

- 1.8.2: [cbrief-071](cbrief-071-moved-units-names-and-file-names.md), a trend says which area its unit was under in other years, that Corporate Services was renamed, and which names the unit was published under. Lines that share a service name show their program instead of a code, long file names stay different, and "City's category" is "City category" (Henrik approved the wording, 2026-12-28).

**Known and left after 1.8.2,** none urgent:
- On a phone, the small print under a trend's title is as wide as the table, so reading it means scrolling sideways.
- An area selected by itself doesn't mention that it was renamed. Only the units in it do.
- The three agency rows have no "Published as" names for older years.
- Facilities Management's line has its latest program's name for 2019 too, when it was in another program.

**Offered, not answered:** a planning brief for a version of `prepare-budget-year` that others can use (see "A general version of the skill" below).

**Decided on December 27** (Henrik)
- "What if" is dropped: no modelling for users.
- Small multiples are dropped: the trend charts the five largest rows, and readers can tick others.

**Next.** The audit in pbrief-021. Parts A and B are done, and Henrik has answered the 20 judgements (six change our statements: J-04, J-06, J-09, J-10, J-12 and J-19 in [findings.md](findings.md). Henrik's [cash rule](../notes/2026-12-28-judgements-for-henrik.md#the-cash-rule) of 2026-12-29 replaced the reserve rule of 2026-12-28: a draw from a reserve is a transfer, not revenue. The one exception is the provincial gas tax, which stays revenue and is labelled as our correction to the City's record. Keep such corrections to a minimum). Every finding of parts A and B is decided. Part C is done (six findings, C-01 to C-06, all confirmed, none High), and so is part D (eight findings, D-01 to D-08, all confirmed, none High). Every outcome is decided (Henrik, 2026-12-28), and [cbrief-072](cbrief-072-the-audit-fixes.md) is written to make all the fixes and publish once. Stage 1 is done (2026-12-28), on the branch `cbrief-072`, in the folder `budgetpedia-toronto-cbrief-072` beside this one; it isn't pushed. Its proposed mappings and `notes/cbrief-072-wording.md` were redone for the cash rule (2026-12-29), and Henrik approved them at stop 1 (2026-12-29). Stage 2 (mappings, `output/`, staffing, scripts, skills) is done and committed on the branch; its checks and the notes for later stages are in the brief's report there. Stage 3, the spreadsheets and pages, is next, and needs a gap from Workboxes for LibreOffice. The brief's own rules and results table are out of date: its report section "Stage 1 redone for the cash rule" says what replaces them. The surplus falls by 1.3% to 4.6% a year from what is published. Questions 3, 6, 7 and 11 of stage 1's 12 no longer apply. Henrik approved the recommendations on the other eight (2026-12-29): 1, the childcare capital reserve money ($1.0 million a year, 2019 to 2023) goes to capital; 2 and 4, the names "Investments" and "Set aside for other capital and investments"; 5, separate rules for Toronto Water and Solid Waste; 8, 616.2 Wheel-Trans staff in 2024; 9, leave out the six unused staff name pairs; 10, the 15 programs in the wording file; 12, Shelter's $327.7 million (2026) stays a transfer. The pages also say that development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, "and we count that as a transfer, consistent with the budget's cash-basis accounting", and explain in plain words why the audited statements differ. For the brief that makes the fixes: the new spreadsheet revisions need our CC BY 4.0 notice, the front page chart may need redrawing, part C lists the sentences that become untrue, and the 2025 and 2026 pages still have a "Not reviewed yet" paragraph (second principle, parking tags); part E waits for Henrik and a slot from Workboxes (no rush, and deferred if it threatens the Opus quota for Workboxes; Henrik, 2026-12-28). It finds and doesn't fix, and no new dashboard features start meanwhile. What else is left has its own time: the next spreadsheet revisions and the chart in January (both under "Still open from earlier days"), and 2027.

**Worth knowing:** a push with a new all-years zip needs `git -c http.postBuffer=200000000 -c http.version=HTTP/1.1 push`. The smaller buffer failed on 2026-12-29. Push first and check that it worked, then deploy. No separate session has reviewed the wording of the six trend notes changed in 1.6.1.

**For 2027:** the TTC's staff are to be split by the budget book's Wheel-Trans count, not by pay (C-01, Henrik, 2026-12-28; cbrief-072). It will also be the first real use of the `prepare-staff-positions` skill, which has been tested on 2020 only.

**Settled, and worth knowing:** On a phone, the page's own sideways slide doesn't get in the way of swiping the trend tables (Henrik, 2026-12-26). Measure needs no further review (Henrik, 2026-12-26). Net cost stays in the Measure menu, because it's the only balance for services, activities and functions (Henrik, 2026-12-24). "Expenses" and "Revenues" keep their names, and "where the money goes" and "comes from" are for the combinations. Problem reports go to GitHub issues or Henrik's Bluesky profile.

**Not checked by anyone,** and left until later (Henrik, 2026-12-27): the dashboard in Safari itself, and on an iPhone. Version 1.6.0 passed in the engines of Chrome, Safari and Firefox (cbrief-063), the phone layout in the first two only. Henrik's trials were on an Android phone.

**Drive:** all 325 source files are there (checked at the close of December 27).

**Usage:** 19% of the week and 32% of Fable on December 24 at 16:42 (Henrik's reading), Workboxes included. Both reset on Sunday, December 27, at 12:00 AM. No cap for the week of December 27 (Henrik, 2026-12-26). Budgetpedia stays on Opus, which leaves Fable to Workboxes (Henrik, 2026-12-22), unless Henrik starts a session on another model.

**Workboxes** has priority on this machine. Ask its planner before any build, browser or full-CPU script, and check `ps` just before starting. When it sends a hold, Budgetpedia runs no browser, build, dev server or full-CPU script until "clear" or a granted gap. Pass each hold to every running coder.

## Still open from earlier days

**Rules that hold since the dashboard's deploy:**
- Our own labels (statement lines, lens groups, display labels) are fixed, because links use them. A rename needs a line in `web/dashboard/src/link-renames.json`.
- [Alex Freeman's page](https://freems88.github.io/budgetpedia-toronto-analysis/) reads our files from GitHub every day, so keep them stable (the rule in `CLAUDE.md`). Our credit to him says that his list of points helped us review ours. It doesn't call him a reviewer, because he hasn't checked the restatement. If he does, that can change.

**For each year's next spreadsheet revision:** add the notice that our own work is under CC BY 4.0 (agreed, Henrik, 2026-12-22). The published revisions have only the City's licence notice. The Planning Act wording, and the corrected amount in 2019's note, are already in `scripts/product_notes.py` (cbrief-067).

**Not checked:** the links in a PDF saved from Safari.

**Small follow-ups from the joint review of December 20:** in [cbrief-067](cbrief-067-small-follow-ups.md). One stays here: the corrections to the pages after that review (four what-ifs and one sentence) haven't been reviewed. The pages say so.

**Tool still missing:** `scripts/export_summaries.py` can't read the 2021 budget book's table headings yet (cbrief-024).

**In January: redraw the chart** when Statistics Canada publishes the 2026 price index. `scripts/export_chart.py` stops until its 2% estimate is taken out, there and in the note on inflation. The words next to the chart are in that script, and Henrik approves changes to them. The chart's figures and the reasons for them:

- The City's budget is the detailed budget adjusted so that it balances (Henrik): 2019 to 2021 balance as published. For 2022 to 2026, J01 to J03 supply what the City's files leave out but imply, which gives the published revenue total.
- The City's 2026 figure stays as published, with the note about its dip (Henrik).
- The special levies are in the normalized revenues, as property tax. The contribution to reserves that matches them is a transfer (C04), so they raise the operating surplus by their full amount: $84.6 million of $1,691.9 million in 2019, and $458.8 million of $1,249.1 million in 2026. The note says that they're included (Henrik, 2026-12-20).

**Worth remembering**

- **The City's file not balancing.** The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The budget books confirm the cause for 2024 to 2026, and the amounts for 2023. State the gap as a fact, without judging it.
- **The budget book's total.** It includes transfers inside the City and debt principal, and it leaves out the special levies. Showing what the total looks like without the transfers and principal is the reason for this project. The spreadsheet's "From City to normalized" sheet shows each step.
- **Where the detailed budget and another City document differ,** use the detailed budget's figure. The other is evidence (Henrik, 2026-12-19).
- **Offsets.** Offset a corporate item only if it's a cost of raising that revenue, or a recovery of that expense. The City's heading doesn't decide it (Henrik, 2026-12-19).
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, and say that it's a draft prepared with an AI assistant.
- **Source files on Drive.** All 325 were there on 2026-12-20. Henrik uploads files over about 7 MB, which are too large for the planner's connection. Run `python3 ai-scripts/check_drive_sources.py` after saving a source file and at the close of the day. Henrik uploads new ones, or the planner does when Henrik asks. The explanation pages link to the City's copies. They could also link to ours, most usefully for the council agenda items.
- **Usage.** Ask before larger work, because Workboxes shares the allowance. As a guide, cbrief-018 (a whole year's output and page) took 28 minutes of working time, 43 replies and about 105,000 output tokens. A small correction like cbrief-017 took 8 minutes and 18 replies.

## Scope for now

Detailed budgets -> statements (Henrik, 2026-12-18). Each year's detailed budget goes in, and a statement that reconciles to it by category comes out. Widen it in steps later. Henrik agreed that three things wait: the full budgets of organizations such as TCHC, the note 21 reconciliation, and the view by function. The budget book is used only as a check.

## Questions for Henrik

1. **Second level of the statement: settled (Henrik, 2026-12-20).** The inputs statement needs no level below the groups that it has now. Further levels belong to the dashboard's other views; see "Views for the dashboard" below.

2. **Category names: dropped (Henrik, 2026-12-20).** The inputs statement has its own agreed groups, and every row keeps the City's labels.

3. **How good is good enough?** Henrik expects several rounds, and describes the goal as "reasonably sensible, relatable, pretty close" (2026-12-18). Claude's draft measures, not yet agreed:

   | Measure | Test |
   |---|---|
   | Exact | Every row traces to the City's file, offsets leave the surplus alone, and the balance is within $1. No tolerance. |
   | Close | Figures match the budget book where it has them, or the difference is explained. |
   | Sensible | The share of each group whose purpose we can't tell is known and published. For expenses, the largest is $616M labelled "Other Expenses", 3.9% of the total. |
   | Relatable | Someone outside the project can say what each line means, and guess which line a familiar cost belongs to. |

   Henrik's overall test (2026-12-18): someone who reads the detailed notes can confirm that the result is approximate but a fair and relatable expression of the budget, and closer to its intention than the City's layout.

   Claude's suggestions for meeting it, not yet agreed:
   - For each change, the explanation page says what the City shows, why that can mislead, what we show instead, the best objection, and how much the result moves if the reader disagrees.
   - Open the explanation page with Henrik's principle: draw a circle around the City, and count the money that crosses it. Point out that the City makes much the same changes to its own budget for its financial statements (2025 financial report, PDF p. 10), and removes internal transactions from them (p. 44). Leave any judgement to the reader.
   - Before publishing, ask someone outside the project to read the page and say whether they find the result fair.

   **Stopping rule, agreed (Henrik, 2026-12-20):** settle or disclose anything that could move a main line or the surplus by 1% or more. Note smaller items and move on. Stop when a review finds nothing above that.
   - It's in the skill (step 6) and in the rules in [README.md](README.md).
   - Always fix wrong labels, quotes and row counts, whatever their size (agreed, Henrik, 2026-12-20).

4. **Terms: settled** (Henrik, 2026-12-24: "yes, I agree with all eight"). They're in `CLAUDE.md` and [the terminology note](../notes/2026-12-18-terminology-draft.md).

5. **Where the circle around the City goes: Toronto Community Housing (TCHC).** Henrik raised it (2026-12-18), recalling that the spreadsheets show only the City's grant. The files support that, in $ millions:
   - TCHC's full 2026 budget is 672.1: 329.9 from its own revenues and 342.2 from the City (book PDF p. 151).
   - No row in any year's detailed budget names TCHC. The City's money is probably in the Housing Secretariat's row 5155 (509.6, `Subsidies-Nonprofits`), which would also cover other housing providers.
   - The audited statements consolidate TCHC in full, as Henrik expected, along with Toronto Seniors Housing (2025 financial report, PDF p. 44). Seniors Housing's 2026 budget is 145.2 (book PDF p. 153), and it isn't named in the rows either.
   - Including TCHC in full would replace the grant with its actual costs. Revenues and expenses would each rise by about 329.9 (1.9% of revenues). The surplus would stay about the same.

   For now, TCHC stays a grant. This follows from the scope above. The circle goes around the programs in the detailed budget, so the statement still reconciles to it. The explanation page says so and gives its full budget. A wider circle that matches the audited statements can come with the note 21 reconciliation; see Ideas.

## Where this is heading

Henrik's "top of the mountain" (2026-12-18): a public analytical dashboard for diagnosis (drilling down), comparisons and timelines. Henrik isn't sure we'll get there, but it's something to aspire to, and it might inspire the City to provide the service itself. Henrik's very rough prototype from years ago is on [Data Studio](https://datastudio.google.com/u/0/reporting/9ab99198-d006-4ee3-b56a-352c3d9905cd/page/p_mtiztjgsoc). Nobody has looked at it for this project yet.

**The order** (Henrik, 2026-12-19):

1. Yearly statements back to 2019. Done, 2026-12-20.
   - Then one update of every year to the latest form. Done, 2026-12-20.
2. A combined table of all the years, in nominal dollars.
3. The same table adjusted for inflation, in 2026 dollars. The base year moves forward every year.
4. A chart of table 3.
5. Measures: a combined table per 100,000 population.
6. Average direct cost per staff position.
7. Then consider the dashboard: drilling down, comparisons and trend lines that the user chooses, each shown as graphs and numbers. On 2026-12-21, Henrik asked to go to the dashboard next, starting with a design conversation (see the carryforward). Whether steps 2 to 6 still come first is part of that conversation.

After that, something similar for the audited statements. The `statement_base` column is there to keep the two apart.

**The update of all years:** done and published, 2026-12-20 ([pbrief-009](pbrief-009-plan-update-all-years.md), and cbrief-030 to cbrief-033). The combined table is built from it.

**A general version of the skill, to share** (agreed, Henrik, 2026-12-20). After the update of all years, plan a version of `prepare-budget-year` that other people can use, such as for another city's budget.

- Separate the method from the Toronto details, and change "Henrik approves" to the person responsible.
- It can't run alone now. It relies on this project's scripts, mappings and files.
- If possible, try it on another city's budget before sharing it.
- Say what testing it has had: Toronto only, reviewed by separate Claude sessions, not by another person.
- The present version can be shared now by its link. It's already public on GitHub, under CC BY 4.0. A search found no email addresses, passwords, keys or local paths in it (checked 2026-12-20).

**Trend analysis and the web site** (Henrik, 2026-12-20). Once the combined table is done, do some trend analysis before the dashboard. The dashboard will be a second tab on budgetpedia.ca, beside the present front page (Henrik, 2026-12-21). It's hosted on Firebase, and Henrik prefers React, though that's open for discussion.

- Trend charts (agreed, Henrik, 2026-12-20; to be revisited for the dashboard): use Altair, a Python chart package. It saves each chart as a Vega-Lite file, which a React page can also show. It's in `requirements.txt` since 2026-12-20, for the front page's chart. A trial install on 2026-12-20 found no conflict with the project's Python.
- Dashboard (Claude's suggestion, not agreed yet): React and TypeScript, as a static site on Firebase Hosting. The scripts write small summary files for it, so it needs no database to start. Choose its chart package after the trend analysis shows which charts are useful.
- The old site is retired (2026-12-20). Henrik deleted its DigitalOcean server, and the `tabs`, `pubs`, `prototype`, `org` and `db` addresses that pointed to it. The server no longer answers (checked 2026-12-20). A full copy, the snapshot `budgetpedia-ca-final-2026-12-20` (15.25 GB, $0.76 a month), is in Henrik's DigitalOcean account and can be turned back into a server. It should include the old databases, which nobody looked at. `org` was a 2017 blog that Henrik doesn't need. `tabs` was almost certainly an earlier name for `pubs`: the archived `pubs` README is titled "wwwtabs", and its home page is the same size as the one `tabs` served (2,530 bytes). An older snapshot from 2017 ($0.42 a month) is there too. The public files of the main site and `pubs` match Henrik's archived copy, and GitHub (`rafic20/budgetpedia-html`) has the latest `prototype`, except that its 11 PHP pages couldn't be compared.
- The new site (Henrik, 2026-12-20): start completely fresh. Claude created an empty Firebase project, `budgetpedia-ca`, on Henrik's account that day. The old Firebase project isn't on that account. The newer prototype is saved beside the old one in Henrik's archive folder. `pubs` and `prototype` won't move to the new site: Henrik wants a clean Toronto dashboard for now, and may review that later. **The first page is live** at [budgetpedia-ca.web.app](https://budgetpedia-ca.web.app) (approved, Henrik, 2026-12-20), and its files are in `web/`. **[budgetpedia.ca](https://budgetpedia.ca) now shows it,** with a secure certificate (checked 2026-12-20). `www.budgetpedia.ca` was added in Firebase and at easyDNS on 2026-12-20, and its secure address redirects to `budgetpedia.ca` (checked 2026-12-20).
- Phones (Henrik, 2026-12-20): for a simple start, the dashboard is a one-page app with a small desktop-size area that phone users scroll around on. The first page doesn't need this, because it fits a phone as it is.

**A page for outside reviews and commentary** (idea, Henrik, 2026-12-20, not decided). Outside interest is welcome. On 2026-12-20 Henrik found an independent analysis built on our published spreadsheets (freems88.github.io/budgetpedia-toronto-analysis). It credits Budgetpedia under CC BY 4.0 and reads our `output/` files. Claude's suggestions for later: a page on budgetpedia.ca that links to outside reviews and analyses, says how to send a correction, and lists the corrections that came from outside, with the revision that made each one. Until then, note any change to the layout of the files in `output/` in the pages' change lists, because outside pages read them.

**Dashboard design** (agreed, Henrik, 2026-12-21, unless marked). Where it differs from the core thoughts and notes below, follow this.

- **Main rule:** the left side drives the right, and the right never changes the left. One exception (approved, Henrik, 2026-12-25; cbrief-058 builds it): the selection's part of the breadcrumb is the selection, so clicking it moves the left side too.
- **Tabs** on budgetpedia.ca: "Overview" is the present front page, which stays as it is. "Dashboard" is the new part.
- **Left, selection:** an outliner with a lens (inputs, structure or outputs). Changing this lens starts over.
- **Right, analysis:** its own lens, for how the selection is broken down. Clicking a row drills deeper within that lens. Changing the left selection keeps the right lens. It also keeps the drill depth as far as it exists, and otherwise steps back to the nearest level that does. Test that last part with the prototype.
- **Lenses on offer:** only those that split the selection into more than one row. The others are greyed out, with the reason. Cost per staff and trends have their own checks: whether positions exist, and whether names match.
- **Panels:** one for diagnostics or a trend. Two side by side for comparisons (by year or by category) or for two trends, with a third below them, across both, for the measurements.
- **Comparison measurements:** dollars, difference, % change, share of the City's total, per 100,000 population, and pay and support per position where staff counts exist. Suggested by Claude, not confirmed: changing the year changes both sides, unless the user separates them.
- **Parameters:** year; nominal or inflation-adjusted; table or chart; KPIs; expenses, revenues or net cost.
- **Cost per staff:** two figures, pay (salaries and benefits, after recoveries from capital) and support (the other direct service costs), each divided by operating positions. Only for whole programs, because the City gives positions by program. Put the capital recoveries on the same basis in every year before showing a trend.
- **For legibility:** a trail and a plain title on every panel, and notes beside the figures (estimates, trend breaks, years that aren't comparable). Internal charges need their own line inside a program.
- **Movable dividers** (Henrik) between the outliner and the analysis, and between panels, within limits. Suggested by Claude, not confirmed: minimum widths so tables stay legible, a double-click resets a divider, the two comparison panels start equal, and the browser remembers each user's layout, but shared links don't carry it.
- **Links and Back:** each step changes the page's address, so the browser's Back button, bookmarks and shareable links all work. Also export.
- **Generation:** dynamic, in the browser. All eight years down to activity and expense group are about 175 KB compressed. The commitment items add about 1.5 MB, and can load when needed.
- **Structure groups:** the sections in the City's 2026 budget book (PDF p. 264), applied back to earlier years as a rough cut and labelled that way. Agencies are split at $200 million in 2026: Police, TTC, Wheel-Trans, Public Health and the Library are large. The table of programs and groups still needs Henrik's approval, above all for programs that no longer exist in 2026.
- **Outputs groups:** start from Henrik's [2023 City of Toronto Budget Catalog](https://docs.google.com/document/d/1Xe-t6p-78DcXo2p6zvlz9W1Dwmo7_ksakkqNSugSATY/edit), and use its names ("Emergency services", "Governance"). Assign services, not whole programs (replaced for the Budgetpedia groupings, Henrik, 2026-12-25: each program is whole in one group). Use its groups only, and our normalized figures.
- **Display names:** clean up the City's labels where needed. In 2026, Toronto Public Health's services start with a stray "z".

- **Charts:** line, stacked area, column and stacked column (Henrik). No pie charts (Henrik, on the advice of data visualization professionals). Also (Claude's suggestions, agreed by Henrik, 2026-12-21): sorted horizontal bars for rankings (long names fit), waterfall for "What changed?", slope charts, indexed lines, small multiples, treemaps, sparklines in tables. Negative amounts (offsets, internal charges, capital recoveries) don't stack legibly: show them apart, or switch to plain bars.
- **Charts are simple displays** (agreed, Henrik, 2026-12-21: "a basic analytical tool, not forensics"). The dashboard does the arithmetic and keeps the user's choices; a chart gets finished figures, draws them and reports clicks. Each chart is described in the dashboard's own terms (type, data, title, source line), and one small layer translates that for the library, so changing libraries later, or adding a second one, touches only that layer.
- **Chart library** (agreed, Henrik, 2026-12-21): Vega-Lite, because the front page already uses it. Try Apache ECharts only if Vega-Lite becomes frustrating. Amounts can be shown on or inside bars and segments, with reference lines and notes, as layers. Vega-Lite doesn't hide labels on segments too small for them, so the translating layer sets a rule for that, and text colours that stay readable. Performance isn't the issue at these sizes; download size on phones is.
- **Sankey charts: not in the dashboard** (agreed, Henrik, 2026-12-21). Money isn't earmarked, so a flow from revenues to a program's expenses would be false. A later idea: one for the whole City, from revenues into one pot, then out to expenses and transfers, perhaps on the Overview tab.
- **More user capabilities** (agreed, Henrik, 2026-12-21):
  - **Search** by name, opening the outliner at each match.
  - **The rows behind a figure:** the City's rows that make up any number, with their labels and source row numbers.
  - **"What changed?":** all rows of a selection with the change from the year before, sortable.
  - **Cite this view:** a citation with the view's title, the date and the revision of our data.
  - **Charts as images,** with the title, filters and source line inside the image.
  - **Example views** on the opening screen, such as "Who outsources the most?", to make the functions discoverable.
  - **Links to the City's documents** (Henrik): the program's budget note for the year, and the budget book, at the City's own addresses. We don't have every note, so this needs a table of program, year and address. Also links to our restated page and detailed budget spreadsheet for the year.
  - **Glossary popups** (Henrik): click or tap a marked term, rather than hover, which phones and keyboards can't do.
  - **A notice on loading** (Henrik) when the figures have been revised, with a link to the list of changes. It also covers old links.
  - **The statement base** (Henrik) in the notice, "City of Toronto budgets". Later, a selector for budgets or audited statements. These are separate datasets, never mapped onto each other line by line: the mapping is highly problematic (Henrik), and the audited statements count a larger group of organizations.
  - **Report a problem** from any view, tied to the page for outside reviews.
  - **Accessibility:** keyboard use, screen readers, colours that colour-blind readers can tell apart.

What goes in which version (agreed, Henrik, 2026-12-21):

1. **First:** diagnostics and comparisons within a single year, with the inputs and structure lenses, table or chart, per 100,000 population, notes, links and export; search, the rows behind a figure, "What changed?", citations, charts as images, example views, links to the City's documents, glossary popups, and the notices on loading. Order: the core first, then what makes figures citable, a high priority for Henrik (the rows behind a figure, citations, charts as images, links to the City's documents), then the rest. The rest can slip to a later version if the work gets bogged down or workboxes needs Henrik (Henrik, 2026-12-21). Trends for the whole City by type of revenue and expense, with the inflation adjustment.
2. **Next:** trends and comparisons across years for programs, once names are matched; pay and support per position.
3. **Then:** the outputs lens, once Claude has proposed a group for each 2026 service and Henrik has corrected the table.

**Henrik's core thoughts on the dashboard** (2026-12-21, "not thought through", for the design conversation). Nothing here is decided, except the points marked "Henrik's choice".

- **Layout:** a column with an outliner, where the user picks a line, and a display area beside it. Picking a line automatically lists the items just below it for inclusion in the display. This should allow a ragged hierarchy (some branches deeper than others).
- **Analytics:** drilldown (diagnostics), including access to the commitment items; comparisons, in two areas side by side; trends.
- **Shape:** inputs, structure or outputs.
- **Dollars:** inflation-adjusted or nominal.
- **KPIs:** by 100,000 population, direct delivery costs per staff, and probably more.
- **The key:** it must be legible for the reasonably knowledgeable user, and the functions should be discoverable.
- **Names across years:** a challenge, but active comparisons could be limited to the higher levels, where the challenge is limited. Commitment items could just be listed, without a chart for each, so that only the aggregate categories need resolving. Henrik has done this before, with a dictionary, and doesn't expect it to be too hard. The dictionary is a list of the names in each year, then a list of the common name for each.
- **Codes for names** (Henrik, "just a thought"): one approach to comparisons across years is to assign formal codes to every entry in the classification columns, in all years, with a common lookup for the names. To derive the common names, list all the classification names from all years, and give them shared codes, based on comparisons and research.
- **Display:** an option to see numbers or charts, and an option to export the related numbers.
- **Comparisons, side by side:** the user puts the focus on the left side and picks an item from the outliner, then puts the focus on the right side and picks an item for that. The choice on the left would presumably limit what's allowed on the right. The parameters would presumably be common to both sides.
- **Trends (Henrik's choice, for now):** where a program was reorganized, the trend line breaks.
- **Cost per staff (Henrik's choice):** divide by operating positions only.
- **Estimates:** staff measures may need some estimation, the TTC above all, which has been troublesome before. Henrik expects that a basis can be found.
- **Accuracy:** this is analytics, so accuracy has to be meaningful, not precise.
- **Purpose:** a prototype for the City, to encourage it to make a dashboard itself, as it should.
- **Priority:** the product needs to ship quickly.

Claude's notes for that conversation (2026-12-21; counts are from `working/`):

- In 2026, the structure has 60 programs, 161 services and 314 activities. 22 programs have only one service, and 98 services have only one activity. The outliner could skip a level that has a single item, which makes the hierarchy ragged.
- An activity has a median of 41 rows in 2026, and at most 691. That suits a plain list.
- Listing the commitment items without matching them saves the most work: there are 1,245 different labels over the eight years, and only 180 appear in all of them.
- In the structure view, the highest level is the program, and that's where names change (32 of 88 appear in all eight years). So that view needs the program dictionary first. The inputs view needs none.
- The dictionary is a mapping: each entry needs a reason and Henrik's approval, with renames kept apart from reorganizations.
- Staff positions by program are in `data/summaries/`. The City doesn't give operating positions for 4 to 13 programs a year. Most are small offices, but they include the Police Service from 2021 to 2026 (over 7,000 positions) and the conventional TTC in 2022. Suggested: use the total with a note for the Police Service, which had no capital positions when the City last gave the split (2020), and estimate the TTC in 2022, because its total includes capital positions. A possible basis is the operating share in the years beside it: 84.5% in 2021 and 82.7% in 2023, both with Wheel-Trans included. Label it as an estimate. 2023 has staff's recommended figures, not Council's.
- The dictionary can carry the breaks by itself: names with the same common name join into one line, and a reorganized program gets a new common name, so its line stops and another starts.
- On codes: this is a good form for the dictionary. One table in `mappings/`, with a row for each year, column and label, its code, the kind of match (same, rename, reorganized), the reason and the source; and one lookup from code to common name. The City's labels stay untouched, and a common name can be improved later without changing a code.
   - Size over the eight years, by different labels: programs, services and activities together have about 680; categories 22; sub-categories 64, of which 59 appear in every year; commitment items 1,245, which can wait, because they're only listed.
   - A code needs the parent too: 10 service names and 13 activity names appear under more than one parent in the same year, such as Facilities Management and Winter Operations.
   - The same name in two years doesn't prove the same scope. Check the dollar jumps between years before giving two entries one code.
- Suggested limit for the right side: the same shape, and the same kind of figure (revenues with revenues, expenses with expenses). Both sides use the same scale.
- Suggested for exports: the parameters chosen, the City's own labels, and the source file and row numbers, so that a figure can be traced and cited.
- Suggested first version: the inputs shape, with the outliner, trends, side by side, numbers or charts, inflation, per 100,000 population, and export. None of these needs the dictionary. Structure, commitment items and cost per staff come next, then outputs. **To settle first with Henrik:** is that enough to ship, or is structure needed from the start?
- Open: if the parameters are common to both sides, the year is too, so two years of the same line can't be set side by side. Is the trend view enough for that?

**Views for the dashboard** (Henrik, 2026-12-20). The inputs statement stays as it is. Two other versions come with the dashboard, and need two or more levels:

- **Structure:** follows the City's spreadsheets, from program to service to activity.
- **Outputs:** follows Henrik's own taxonomy of basic services, support services, administration services and corporate accounts. The groups under each are in [the 2021 model](../notes/2026-12-18-integrated-budget-model.md).

Agreed (Henrik, 2026-12-20):
- Internal charges cancel for the whole City, but not inside one program or function. These views need a line for them.
- Most tax revenue is in the corporate accounts, so a program has a net cost paid from general revenue, not a surplus.
- Both views should use the same classified rows as the inputs statement, so that all three have the same totals.

To explore once the yearly normalized statements are done (Henrik, 2026-12-20): assigning services, not whole programs, to the outputs taxonomy. (Built by cbrief-043. Henrik went back to whole programs for the Budgetpedia groupings on 2026-12-25. The City groupings still use services.) A first look at the files:
- 2026 has 161 services in 60 programs. 23 programs have only one, so the choice makes no difference for them.
- Some services clearly differ from their program, such as Ferry Management in Fleet Services, City Beautification in Solid Waste, and Urban Forestry in Environment, Climate and Forestry.
- 108 of the 218 service names appear in all eight years, against 32 of the 88 program names. Services may be easier to follow when programs are reorganized. The same name doesn't prove the same scope.
- The first step (agreed, Henrik, 2026-12-20): Claude proposes a domain and group for each 2026 service, starting from Henrik's 2021 assignments, and Henrik corrects the table.

**What each step needs** (Claude's notes, 2026-12-19):

- **Steps 2 to 5 work for the whole City without matching program names.** Step 6 by program, and most of step 7, need the names matched across years. Only 32 of the 88 names appear in all eight years.
- **Step 2 needs notes where years aren't comparable,** such as between 2021 and 2022.
- **Steps 3 and 5 need the 2026 price index and population,** which should come out in January 2027.

## Ideas, not ready for a brief

- **No separate "Issues" page** (Henrik, 2026-12-29). The section "Weak points" in the dashboard's About already covers most of it, so it is edited instead, in stage 4 of cbrief-072, and Henrik sees the words before anything is published. The heading becomes **"Weak points and issues"**, with the purpose at the top and two short lists: issues in the City's files, and limits of our own work. It gains two points that it lacks: transfers to reserves and capital are listed as expenses (Toronto Water is the example), and draws from reserves are listed as revenue. The outline below is kept as source material only. It was for a public page on the issues that our work has raised about the City's detailed budget files. For each issue: what the file shows, the amounts and rows, why it matters to a reader, how we handled it, and what design would show it better.
  - **It starts with its purpose** (Henrik, 2026-12-29): not so much to make corrections, as to make the case for better designs, which would give more meaningful and accessible analysis. Draft: "The City publishes its operating budget in great detail, and that is what makes this work possible. This page isn't a list of errors. It shows where the design of the files makes the budget hard to read or compare, what we did about it, and what design would let anyone do the same without our help."
  - So each issue ends with a design suggestion, such as: one column that says whether a row is a revenue, an expense or a transfer; a fixed code for each program, service and activity, beside its name; a label that names the source or the purpose; and a short list of what changed since last year, with each file.
  - **Labels that don't say what the money is.** $426.5M of "Other Expenses" in 2023, and $250.3M of "Other Recoveries" in 2024.
  - **Withdrawals from reserves are listed as revenue.** $1,823.1M in 2026, by the City's category. That includes $91.6M of provincial gas tax, which we count as revenue.
  - **Contributions to reserves and to capital are listed as expenses** (Henrik, 2026-12-29), which distorts what the City seems to spend. By the City's categories, in $M, reserves and capital together: 2019 1,717.8 of 13,553.6 (12.7%); 2020 1,835.7; 2021 1,919.0 (13.5%); 2022 1,026.9; 2023 1,163.2; 2024 1,149.1; 2025 1,404.0; 2026 1,215.6 of 18,143.5 (6.7%). Debt principal is also in expenses, inside the debt charges: about $590.4M in 2026, by our estimate.
  - **The same money changes label between years.** Money that Toronto Water and Solid Waste set aside for capital was a contribution to reserves up to 2021 ($963.6M that year). From 2022 it isn't in the files. So the drop in the line above is a change of listing, not of the budget. Toronto Water is the clearest example (Henrik, 2026-12-29: it collects a lot of revenue for capital projects, and its yearly operating expense should be fairly consistent). It is: the statement's operating expenses are $437.2M in 2019, 440.5, 434.0, 433.9, 447.5, 468.5, 488.4 and 519.6 in 2026. The City's listed expenses for it fall from $1,415.3M in 2021 to $471.2M in 2022. In 2026, $1,111.7M of its $1,643.0M of revenue goes to capital.
  - **Totals that don't match.** Revenues exceed expenses by $1.0 to $1.2 billion from 2022 on, and the files' totals differ from the budget books'.
  - **Expected COVID-19 money looks like other revenue.** $932.8M in 2023, of which $109.9M had been received by year end.
  - **A section on continuity** (Henrik, 2026-12-29): what breaks between one year's file and the next. We read it as continuity from year to year, and Henrik can correct that. The evidence is in `notes/known-data-problems.md`, `mappings/trend-notes.csv` and `mappings/program-scope-changes.csv`.
    - **Names:** only 32 of 88 program names are in all eight years, and 10 of 21 category names. About 180 of 1,250 commitment item labels are. Some changes are only spelling, and 2022 and 2023 spell most commitment items differently from the other years.
    - **Units:** programs split and merge, and services move between them. The files don't say so.
    - **Contents:** a service can keep its name while its contents change, as Engineering Review & Acceptance does.
    - **Listing:** the same money changes sides or label, or leaves the file. The Toronto Water item above is one example. Another is the money recovered from capital projects: $308.6M of revenue in 2025, and $337.5M of negative expenses in 2026.
    - **What we did:** codes that stay the same through renames, and notes on the years that can't be compared.
  - **Limits:** say what the files show, not why. Mark our own inferences. The files list the City's budget as it was approved, so the page shouldn't call a listing an error unless the files show that it is one.
- **Where a label appears** (Henrik, 2026-12-21). A search box that lists every place a label is used: in each tree, under each parent, in each year. Henrik's earlier prototype found it handy for commitment items. In 2026, 438 of 657 commitment items are in more than one program, and 14 are split between statement lines by our rules. In the City's own categories they nest almost strictly (one exception, in 2019). The trees now go down to the commitment items, so for one year, selecting an item and breaking down by Program already shows where it is.
- **Sub-totals of picked lines** (Henrik, 2026-12-21, for later). In the trend chart, more than one line can be picked by clicking it or its name in the legend. The picked lines could also show their sum, as one more line or in the tooltip, so a reader can follow, say, provincial and federal support together.
- **Moving services back between units in trends** (out of scope in cbrief-036). Each move in `mappings/program-scope-changes.csv` is a judgement.
- **A view by function (outputs).** Mobility, utilities, health and so on, as a second way to see the same totals. Internal services is a group of its own, under Administration services as in the 2021 model: "small, but functionally unique" (Henrik, 2026-12-21). Some of its units are small, but together they are large: roughly $0.85 to $1.1 billion of approved gross expenses in 2026, about 5 to 6% of the total, depending on whether City Manager Services counts. Much of that is charged on to other programs, so it is partly counted twice in the City's gross total. The function lens should show that. It isn't the same as the Organization lens's Corporate Services area, which also runs public services such as 311 and Environment and Climate. May the row assignments in Henrik's 2021 spreadsheet be the starting point? They are later than the original Budgetpedia site and Henrik's own, but would need approval for 2026.
- **Other years against their budget books.** 2023 to 2026 are reconciled; 2019 to 2022 aren't. The 2026 summary tables are in `data/summaries/`; the other years' aren't extracted yet. `scripts/export_summaries.py` stops on 2025, because some printed totals don't match the lines that it reads, mostly the corporate accounts' expenditures. Find out whether the book or the script is at fault. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. It is now the 2025 estimate. Our 2026 estimate is 42%, from the previous year's schedule, until the 2026 report is out.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. The 2025 budget book confirms the difference, 1,142.2 (PDF p. 103).
- **One line of inquiry, for later** (Henrik, 2026-12-21): how the City's capital budgets carry over into the audited statements, and what that does to the surplus. It joins three items here: the City's converted budget (note 21 in 2025), the statements based on audited accounts, and a normalized capital budget. Trace the note through all eight financial reports in `data/financial reports/`. Henrik's motivating question: the audited statements show a surplus of about $6.7 billion during the pandemic, while the budgets planned operating surpluses of $1.8 to $2.1 billion a year in 2020 to 2023, counting on COVID-19 support not yet promised. The two measure differently (accrual, a larger group of organizations, capital money counted as revenue), so part of the gap may come from that. Henrik doubts that explains much: the amount is too big and unusual, and audited surpluses used to be in the low hundreds of millions, though some accounting rules have changed. Test: compare the audited surpluses before and during the pandemic, and note each rule change.
- **Statements based on the audited accounts** (Henrik, 2026-12-19, reported by the cbrief-005 session). Henrik expects a later skill to start from the audited statements instead of the budgets. Every line of `output/2026.statement.csv` now has a `statement_base` column, "City of Toronto budgets", so the two can't be confused. Related to the note 21 item above.
- **Comparisons across years, after the baseline** (Henrik, 2026-12-18). Adjust for inflation with Statistics Canada figures for Toronto, and show amounts per 100,000 population. Both need updating every year. Keep the nominal figures beside the adjusted ones. The Statistics Canada figures are saved (2026-12-19) in `data/summaries/toronto.price-index.csv` and `toronto.population.csv`.
  - **Population is for the City itself,** every July 1 from 2001 to 2025. Earlier years, from 1976, come from two archived tables for the same area. The tables don't join exactly: the newer one is 5% higher in 1986 and 0.3% lower in 2001. The 2022 to 2025 figures can still be revised.
  - **Prices are for the Toronto metropolitan area,** because Statistics Canada publishes no price index for the City alone. Say so wherever it's used.
  - **The base year is 2026** (Henrik, 2026-12-19). **Still to settle:** what to use until the 2026 figures are out. The 2026 population and yearly price index should come out in January 2027. The price index measures household costs, not the City's own costs, so the pages should say that too.
- **Staffing measures for direct service costs** (Henrik, 2026-12-18). Now planned in [pbrief-011](pbrief-011-staffing-measures.md), queued 2026-12-22. Source: Henrik's article, [A general performance metric for tracking City of Toronto staff operations](https://medium.com/@henrikbechmann/a-general-performance-metric-for-tracking-city-of-toronto-staff-operations-734f54922fb5), November 2021, read 2026-12-19 from the PDF in `data/articles/`. The council agenda items in `data/budget agendas/` give full-time equivalent staff, which could support measures such as direct service cost per position. [cbrief-013](cbrief-013-staff-positions.md) puts them in tables, finished 2026-12-19. Compare yearly totals, not the operating or capital columns, because the number of programs with a split changes every year. Next: match the 58 program rows whose names differ in their words from the detailed budget's, which needs Henrik's approval, and decide whether a measure counts capital positions. The City puts their cost in the operating budget and recovers it from capital projects (2023 budget book, PDF p. 150).
  - **The article's metric** is the support weighting: the direct costs that support staff, divided by the salaries and benefits of those staff. It was 27.87% for the whole City in 2021. It leaves out outsourced services, grants, financing, internal charges and corporate accounts. It needs dollars only. The article's table also shows positions, and salaries and benefits per position, which do need the name matches.
  - **Trial, 2026-12-19, on those choices, not published.** Direct service costs other than salaries and benefits, divided by salaries and benefits: 16.9% in 2024, 16.4% in 2025, 14.5% in 2026. With corporate accounts: 17.3%, 16.6%, 15.1%. These aren't comparable with 27.87%, because the article counts minor contracted services as support. Fleet Services went from 160% to 97% in 2026, when its positions went from 211 to 410.2.
  - **One assumption:** 2026 takes the recoveries off salaries (`Contra-Cap-S&B`, −$327.1M). 2024 and 2025 have them in a category of their own (−$250.2M and −$308.6M), which doesn't say what cost they recover. The trial takes them off salaries too. Most programs' amounts are close to their 2026 ones, which supports this.
  - **Decided (Henrik, 2026-12-19):**
    - No contracted services count as support.
    - Salaries are taken after recoveries from capital.
    - The refined products leave out the corporate accounts, unless the point is to compare budget totals.
- **A normalized capital budget** (Henrik, 2026-12-18, lower priority). The operating budget comes first. What "normalized" means for capital is still to be worked out. Starting points: we have no detailed capital files yet, only what the budget books and council agenda items say. The operating statement already shows the link between the two, $1,120.9M going to capital in 2026. That money should be counted once if the two are ever shown together.

## Published files

**Published files that must stay put.** Don't trash, move, rename or replace them. The checksums are in `data/products/revisions.csv`, and later versions get a new revision number. The Google Sheets and the .ods files are all in the public [Products folder](https://drive.google.com/drive/folders/1MWNpQPfH4vQ2Iy3GdlIYT2yiZ8SON32q).

| File | Google Sheet | Download | Henrik's post |
|---|---|---|---|
| 2026 revision 1 (shows only its date and time, 12:02) | [Sheet](https://docs.google.com/spreadsheets/d/1tBd6UUBmIOFo7Ui4v-d4vGST8gjNMdQRDwWPCZ2MXw8/edit) | [.ods](https://drive.google.com/file/d/1SnTaCukySKlpVRH-LiOSqgZquWk-E0UJ/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n4zyvxy5gs2d) |
| 2026 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1ak16NkJ0DiHzoRMsC473ho6B73WbGRqsG4JEa__8Bwc/edit) | [.ods](https://drive.google.com/file/d/1nam-OVABku0hrzH3a5OnfaQMKTvkowvK/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n527qtzbbk2r) |
| 2025 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/10h03hHhVZl51fX--7oDlmFw1CDQVM4oSb1yda4VMpsE/edit) | [.ods](https://drive.google.com/file/d/1-A9wpiPJ6qgUHykaFf5E7W6sAiUGO8Hc/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n527nmzr7s2r) |
| 2024 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/12ldAG2qJIzG28fw22AkU39W8BslxOGWWYpXpM_3IzAk/edit) | [.ods](https://drive.google.com/file/d/1HDDDQ5-8QQubzqpj0W5CBW_BEci3BfHq/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n52mphxuxs2h) |
| 2023 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1Qpb_km3P_IEOEDnkyQ7lgQvwIk8f6M40v7vyjbzeAAM/edit) | [.ods](https://drive.google.com/file/d/14Bwx8CGhM4Y-NZawf2QPoJw_ClEoX14N/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n52qnehnq22j) |
| 2022 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1fejxFtVKPNUqYuPnnZbsPfTBYz0f1fLZxDFnApUB5ps/edit) | [.ods](https://drive.google.com/file/d/1zB1UXEDO_YaG6UMlXCARLYNdmamLoz8a/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54e46d46c2g) |
| 2021 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1um2TisKeVjcoTNUE5NEfuUIlGs54utF1qa44w78jXic/edit) | [.ods](https://drive.google.com/file/d/1uZiv-Vrt9cO7TZ0zLYHy0ynjH0y-siyp/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54pc3g5vk2b) |
| 2020 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1c9-mdBgI0EcMXdwZaIeiLbhXbCnIdfZHxhWnjreIZK0/edit) | [.ods](https://drive.google.com/file/d/18SLXZsFV550hvQh9eTohD_UWdrO2jMoF/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54snp7cgc2y) |
| 2019 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1Qn6X_vjKb1RttSkGzWPsw_rAzjb-3RfGNgBn5IDM4ek/edit) | [.ods](https://drive.google.com/file/d/1_TjkTSMbQEYlb_Nu3Of9g1tvvAMudKqw/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n554f4rmjc2y) |
| 2026 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/16YoocKl-wqNavWocLzqt6kX2w5wi1aBpmBHSp038Ozg/edit) | [.ods](https://drive.google.com/file/d/1857VpA_oKk0UVANn6Au_yrmtXfu_U8Xv/view) | |
| 2025 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/12oiRBqjKt75xBuTQAz2rrDkWEqBtIlksKo2p0K3FNa8/edit) | [.ods](https://drive.google.com/file/d/1lpJ7Eqwj_x_iAICkULS36YiL0B4VXk_U/view) | |
| 2024 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1MbT4PqhjFxq8GoWnb8Ex6tVH55eCG1aqXoacN6xPByE/edit) | [.ods](https://drive.google.com/file/d/1kzLoA1tVGvKJWSgVaM2lgmAjJ12oYedA/view) | |
| 2023 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1Y1b5Zfqs-gsoRZSlHEdHdtcD0OJrwE4BoZkGMGwWIIs/edit) | [.ods](https://drive.google.com/file/d/1ytg9FJAAtnOHEa6z2ThhHH0ivnAb9nfi/view) | |
| 2022 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1bRnxQAiaKT_iusvQfXcdPzvDgHOgcRSGTwzZ_cY2IPI/edit) | [.ods](https://drive.google.com/file/d/1odRp5G2fTY1RQXpqAoTjXPEs1e_oU_xw/view) | |
| 2021 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1aC-ty3xZLehhGwOT_GsPsdSsf85sQ8ZO6ocOml1nwkk/edit) | [.ods](https://drive.google.com/file/d/15oUfpWyiDn7B13vDbDgXmfc8XaEYltjG/view) | |
| 2020 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1kHJQXljifMN2GDPXUAL-jlHGtaqe02DmTC8qon-SXgI/edit) | [.ods](https://drive.google.com/file/d/1F_effzlX4wvKlUSAwv96OFkL-GYWs9hA/view) | |
| 2019 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1bz4EQ5SiZhei6VoE8qwqAin1rQiG_815_FbZuQr7CL4/edit) | [.ods](https://drive.google.com/file/d/17pY29mhZwBv0WcLmnDNdxYL9-tPSVNLW/view) | |
| 2026 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1YIa7lubQfg36DBt5-vixsyQWl-N-anQ-fCRAPEfdke8/edit) | [.ods](https://drive.google.com/file/d/1RcDQIeiQKgiYKH_o4_R-T4EW2IYKQZ48/view) | |
| 2025 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1eBqGepcrFloYQdkfgdPuhMsVWWs80qR9tR01v3q5B1w/edit) | [.ods](https://drive.google.com/file/d/1hkODqTble6hsAEMrB_5C38AUZ4Mo3yh6/view) | |
| 2024 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1D5BNN5udoQ6uMVz9oAsehq2hds1k2fIbuW3EDnBp9Tw/edit) | [.ods](https://drive.google.com/file/d/1czoxZkWsILBiMOE75stR7rG10EaBkDPI/view) | |
| 2023 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1E2Gnu6-cWAlO_vFIKEokBFKldeJdi3heJWFgkAY74tc/edit) | [.ods](https://drive.google.com/file/d/1Ypd_IdTG89-icJlaOjD2eZ3735g2gTVf/view) | |
| 2022 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1Cq38S1YF0NwD3osFO75rC6sDy-X-wZvmHN-m5JtwrCc/edit) | [.ods](https://drive.google.com/file/d/1lqbZ-xq6SY19Si6HHFGcWG7pFXnvoC6x/view) | |
| 2021 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/11oVoxGJAQLD-V-BHa8014C5qplfXGsyyatfEMM7AcEc/edit) | [.ods](https://drive.google.com/file/d/11oralqITmPV6nnh-TEULtllhkxY_bnly/view) | |
| 2020 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1YBaRmVmataoIaWhtlu6DYJFaYFCBOh0rs-q-4vxOpBo/edit) | [.ods](https://drive.google.com/file/d/16soi6yUvHOQ4e3cC28VkCc4SJ1YT5U1a/view) | |
| 2019 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1cEGZ8ei3k27Z18YDLvXVfdyZm-Ea1KU2xey8XT-EdgQ/edit) | [.ods](https://drive.google.com/file/d/1co3oWEBeZIqJLOFizq3O6BrVBfJiVGnJ/view) | |
| 2026 revision 5 | [Sheet](https://docs.google.com/spreadsheets/d/15sV9CFWuW2kYc4dHKoT1jWF_Beo4UtvR5ViWx3zxB7A/edit) | [.ods](https://drive.google.com/file/d/1qbRSEnMC_o9upZVDEibealZFpGQj1NcB/view) | |
| 2025 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1TMF6MvDOJxeruJ2PQrh4QRogZ3RC6nyWO7Ouyr7i5D8/edit) | [.ods](https://drive.google.com/file/d/1B-r8p80g24LRpeql__RsjReIFxXDcgly/view) | |
| 2024 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1iH8bWFCfG20LG1LUbCXbwS19SQvSuS2bNVr4tksoXG8/edit) | [.ods](https://drive.google.com/file/d/1mx9hMgTGVMahgDwdie0zlwErgge3el4E/view) | |
| 2023 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1BLWoaquSmKJLWhFlBR67W9VcppQEHHE3IybyJOzpSZk/edit) | [.ods](https://drive.google.com/file/d/1N8qqOGXhnYtsl2L9rfe5CvD46kMtS-TT/view) | |
| 2022 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1VVf7XpUA_WZolTBrkp1big_ex02XlDJxsK5ejgovvH0/edit) | [.ods](https://drive.google.com/file/d/1xsjkbT_lEeO7Cf-VMUchp8dMp-b-bcFk/view) | |
| 2021 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1Z5ek9o62hkeTaYoXHNveqwk7zcp_3V38tssA09OF4JA/edit) | [.ods](https://drive.google.com/file/d/1h-Xfbk9OzG7ZH9zvKJJLALQTrQEEijMG/view) | |
| 2020 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1_RAQBFveyfdEL6mJym0pBpnByhVfL2zBjzsJKyJ8m5k/edit) | [.ods](https://drive.google.com/file/d/13lR8JZgIVIT0tl5OyOL9HE6pXeJxKscc/view) | |
| 2019 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1w891CKuG7R3eqilYRY0r3gpYeMK7Wy2ILVKegjY2IHs/edit) | [.ods](https://drive.google.com/file/d/1LrBNMu6S6nPixirFhnDu0ovYWK-eW7MU/view) | |

This repository is public too, and [linked from Bluesky](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n4zzfubeqk2d).
