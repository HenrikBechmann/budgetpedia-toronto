# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill. Older versions, with the settled items in full, are in this file's git history. The last long one is at 6a608d5.

Published spreadsheets and their links are in [published-files.md](published-files.md), and finished briefs in [history.md](history.md).

Last updated: 2026-12-30

## Carryforward

For the next planner session. Name it starting with "Budgetpedia Agenda". Read this first.

- **Where things stand.** [cbrief-072](cbrief-072-the-audit-fixes.md) is published (2026-12-29): 2026 revision 5, revision 4 of 2019 to 2025, and dashboard 1.9.0. The next deploy needs a new approval.
- **The audit is closed** (2026-12-30). [pbrief-021](pbrief-021-audit-of-the-work-so-far.md) has the evidence, and [findings.md](findings.md) has every finding and its outcome. The git tag `baseline-2026-12-30` marks the result (agreed, Henrik, 2026-12-29). No brief is open.
- **Recoveries and discounts are offsets, in every year** (Henrik, 2026-12-30). Every row of all eight years was checked by its label. Recoveries: all are taken off expenses, capital recoveries included, except three corporate or provincial rows that have their own approved rules (C38 in 2020, C21 in 2024, C40 in 2025). Discounts: all are offset, except the developer grants below.
- **Decided: the developer grants stay an expense** (`TIEGs`, or `Tax Increment Equivalent Grant` in 2022 and 2023), and property tax is left alone (Henrik, 2026-12-30). The pages already say so under "Some tax rebates are counted as expenses". Don't propose it again.
- **For Henrik's approval:** a trend note for Solid Waste's expenses, 2023 to 2026. Its `Other Recoveries` rose from $1.2 million in 2022 to $46.8 million in 2025, then fell to $9.5 million in 2026. The 2023 budget notes (PDF p. 13) say that the blue box program moves to "full cost recovery" from July 1, 2023 to December 31, 2025. The reason given here before, capital recoveries, was wrong. Transportation's total needs no note. The 2026 page says that the files don't say why the recoveries fell: change that for Solid Waste at the same time.
- **To do:** compare the figures on [Alex Freeman's page](https://freems88.github.io/budgetpedia-toronto-analysis/) with ours, once it has rebuilt from the 2026-12-29 files.

## Rules and facts to keep in mind

**Since the dashboard's deploy**

- Our own labels (statement lines, lens groups, display labels) are fixed, because links use them. A rename needs a line in `web/dashboard/src/link-renames.json`.
- Alex Freeman's page reads our files from GitHub every day, so keep them stable (the rule in `CLAUDE.md`). Our credit to Alex says that the list of points helped us review ours. It doesn't call Alex a reviewer, because Alex hasn't checked the restatement. If that happens, the credit can change.
- The front page's "Last updated" date changes on every deploy.
- A push with a new all-years zip needs `git -c http.postBuffer=200000000 -c http.version=HTTP/1.1 push`. Check that it worked, then deploy.
- Problem reports go to GitHub issues or Henrik's Bluesky profile.

**Decided about the dashboard, so don't raise again**

- "What if" is dropped: no modelling for users. So are small multiples and pie charts.
- No Sankey chart of a program: money isn't earmarked, so a flow from revenues to a program's expenses would be false.
- Charts are simple displays, "a basic analytical tool, not forensics". The library is Vega-Lite. Try Apache ECharts only if it becomes frustrating.
- No separate "Issues" page. "Weak points and issues" in the About covers it (2026-12-29). The outline for such a page, with design suggestions for the City's files and a section on continuity, is kept as source material in this file at commit 6a608d5.
- Measure needs no further review, and the page's own sideways slide on a phone is fine (2026-12-26).

**About the figures**

- **The City's file not balancing.** The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The budget books confirm the cause for 2024 to 2026, and the amounts for 2023. State the gap as a fact, without judging it.
- **The budget book's total.** It includes transfers inside the City and debt principal, and it leaves out the special levies. Showing what the total looks like without the transfers and principal is the reason for this project. The spreadsheet's "From City to normalized" sheet shows each step.
- **Where the detailed budget and another City document differ,** use the detailed budget's figure. The other is evidence (Henrik, 2026-12-19).
- **Offsets.** Offset a corporate item only if it's a cost of raising that revenue, or a recovery of that expense. The City's heading doesn't decide it (Henrik, 2026-12-19).
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, and say that it's a draft prepared with an AI assistant.

**Drive.** Run `python3 ai-scripts/check_drive_sources.py` after saving a source file and at the close of the day. Henrik uploads files over about 7 MB, which are too large for the planner's connection. The explanation pages link to the City's copies. They could also link to ours, most usefully for the council agenda items.

**Workboxes** has priority on this machine and in the weekly allowance. Ask its planner before any build, browser or full-CPU script, and check `ps` just before starting. When it sends a hold, Budgetpedia runs no browser, build, dev server or full-CPU script until "clear" or a granted gap. Pass each hold to every running coder.

**Usage.** Ask before larger work, and ask each new week whether there is a cap. As a guide, cbrief-018 (a whole year's output and page) took 28 minutes of working time, 43 replies and about 105,000 output tokens. A small correction like cbrief-017 took 8 minutes and 18 replies.

**The old site** was retired on 2026-12-20. A full copy, the snapshot `budgetpedia-ca-final-2026-12-20` (15.25 GB, $0.76 a month), is in Henrik's DigitalOcean account and can be turned back into a server. It should include the old databases, which nobody looked at. An older snapshot from 2017 ($0.42 a month) is there too.

## In January: the 2026 price index and population

Statistics Canada should publish both in January 2027.

- **Redraw the front page's chart.** `scripts/export_chart.py` stops until its 2% estimate is taken out, there and in the note on inflation. The words next to the chart are in that script, and Henrik approves changes to them. What the chart's figures rest on:
  - The City's budget is the detailed budget adjusted so that it balances (Henrik): 2019 to 2021 balance as published. For 2022 to 2026, J01 to J03 supply what the City's files leave out but imply, which gives the published revenue total.
  - The City's 2026 figure stays as published, with the note about its dip (Henrik).
  - The special levies are in the normalized revenues, as property tax. The entry that matches them goes to capital, a transfer, so they raise the operating surplus by their full amount: $84.6 million of $1,645.9 million in 2019, and $458.8 million of $1,219.2 million in 2026. The note says that they're included (Henrik, 2026-12-20).
- **Update the inflation and population tables,** and everything that uses them: the dashboard and the all-years table. The base year is 2026 (Henrik, 2026-12-19). The 2022 to 2025 population figures can still be revised.
- **Keep saying** that prices are for the Toronto metropolitan area, because there is no price index for the City alone, and that the index measures household costs, not the City's own.

## For the 2027 budget

- It will be the first real use of the `prepare-staff-positions` skill, which has been tested on 2020 only.
- The TTC's staff are split by the budget book's Wheel-Trans count, not by pay (C-01, Henrik, 2026-12-28). 2020 to 2026 are done that way.
- Add the year as [scripts/README.md](../scripts/README.md#adding-a-year) says, under "Adding a year".

## Questions for Henrik

1. **How good is good enough?** Henrik expects several rounds, and describes the goal as "reasonably sensible, relatable, pretty close" (2026-12-18). Claude's draft measures, not yet agreed:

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

2. **Where the circle around the City goes: Toronto Community Housing (TCHC).** Henrik raised it (2026-12-18), recalling that the spreadsheets show only the City's grant. The files support that, in $ millions:
   - TCHC's full 2026 budget is 672.1: 329.9 from its own revenues and 342.2 from the City (book PDF p. 151).
   - No row in any year's detailed budget names TCHC. The City's money is probably in the Housing Secretariat's row 5155 (509.6, `Subsidies-Nonprofits`), which would also cover other housing providers.
   - The audited statements consolidate TCHC in full, as Henrik expected, along with Toronto Seniors Housing (2025 financial report, PDF p. 44). Seniors Housing's 2026 budget is 145.2 (book PDF p. 153), and it isn't named in the rows either.
   - Including TCHC in full would replace the grant with its actual costs. Revenues and expenses would each rise by about 329.9 (1.9% of revenues). The surplus would stay about the same.

   For now, TCHC stays a grant. This follows from the scope above. The circle goes around the programs in the detailed budget, so the statement still reconciles to it. The explanation page says so and gives its full budget. A wider circle that matches the audited statements can come with the note 21 reconciliation; see "Other work" below.

## Dashboard

**Known and left after 1.8.2,** none urgent:

- On a phone, the small print under a trend's title is as wide as the table, so reading it means scrolling sideways.
- An area selected by itself doesn't mention that it was renamed. Only the units in it do.
- The three agency rows have no "Published as" names for older years.
- Facilities Management's line has its latest program's name for 2019 too, when it was in another program.

**Not checked by anyone,** and left until later (Henrik, 2026-12-27): the dashboard in Safari itself, on an iPhone, and the links in a PDF saved from Safari. Version 1.6.0 passed in the engines of Chrome, Safari and Firefox (cbrief-063), the phone layout in the first two only. Henrik's trials were on an Android phone.

**Agreed in the design of 2026-12-21, and not built:**

- **Charts:** a waterfall for "What changed?", slope charts, indexed lines (only the staffing trend starts at 100), treemaps, and sparklines in tables.
- **A Sankey chart for the whole City only:** from revenues into one pot, then out to expenses and transfers, perhaps on the Overview tab.
- **Example views** on the opening screen, such as "Who outsources the most?", to make the functions discoverable.
- **Links to the City's documents** (Henrik): the program's budget note for the year, and the budget book, at the City's own addresses. We don't have every note, so this needs a table of program, year and address. Also links to our restated page and detailed budget spreadsheet for the year.
- **Glossary popups** (Henrik): click or tap a marked term, rather than hover, which phones and keyboards can't do.
- **A notice on loading** (Henrik) when the figures have been revised, with a link to the list of changes. It also covers old links.
- **Report a problem** from any view, tied to the page for outside reviews below.

**Later ideas:**

- **Where a label appears** (Henrik, 2026-12-21). A search box that lists every place a label is used: in each tree, under each parent, in each year. Henrik's earlier prototype found it handy for commitment items. In 2026, 438 of 657 commitment items are in more than one program, and 14 are split between statement lines by our rules. In the City's own categories they nest almost strictly (one exception, in 2019). The trees now go down to the commitment items, so for one year, selecting an item and breaking down by Program already shows where it is.
- **Sub-totals of picked lines** (Henrik, 2026-12-21, for later). In the trend chart, more than one line can be picked by clicking it or its name in the legend. The picked lines could also show their sum, as one more line or in the tooltip, so a reader can follow, say, provincial and federal support together.
- **Moving services back between units in trends** (out of scope in cbrief-036). Each move in `mappings/program-scope-changes.csv` is a judgement.

## Other work, not ready for a brief

- **A general version of the skill, to share** (agreed, Henrik, 2026-12-20): a version of `prepare-budget-year` that other people can use, such as for another city's budget. **Waiting: "not quite yet" (Henrik, 2026-12-30). Don't raise it until Henrik does.**
  - Separate the method from the Toronto details, and change "Henrik approves" to the person responsible.
  - It can't run alone now. It relies on this project's scripts, mappings and files.
  - If possible, try it on another city's budget before sharing it.
  - Say what testing it has had: Toronto only, reviewed by separate Claude sessions, not by another person.
  - The present version can be shared now by its link, under CC BY 4.0. A search found no email addresses, passwords, keys or local paths in it (checked 2026-12-20).
- **A page for outside reviews and commentary** (idea, Henrik, 2026-12-20, not decided). Outside interest is welcome. Suggested: a page on budgetpedia.ca that links to outside reviews and analyses, such as Alex Freeman's, says how to send a correction, and lists the corrections that came from outside, with the revision that made each one.
- **The other years' summary tables.** 2019 to 2025 aren't extracted from their budget books, except the net budgets. `scripts/export_summaries.py` can't read the 2021 book's table headings, and stops on 2025, because some printed totals don't match the lines that it reads, mostly the corporate accounts' expenditures. Find out whether the book or the script is at fault. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. It is now the 2025 estimate. Our 2026 estimate is 42%, from the previous year's schedule, until the 2026 report is out.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. The 2025 budget book confirms the difference, 1,142.2 (PDF p. 103).
- **One line of inquiry, for later** (Henrik, 2026-12-21): how the City's capital budgets carry over into the audited statements, and what that does to the surplus. It joins three items here: the City's converted budget (note 21 in 2025), the statements based on audited accounts, and a normalized capital budget. Trace the note through all eight financial reports in `data/financial reports/`. Henrik's motivating question: the audited statements show a surplus of about $6.7 billion during the pandemic, while the budgets planned operating surpluses of $1.8 to $2.1 billion a year in 2020 to 2023, counting on COVID-19 support not yet promised. The two measure differently (accrual, a larger group of organizations, capital money counted as revenue), so part of the gap may come from that. Henrik doubts that explains much: the amount is too big and unusual, and audited surpluses used to be in the low hundreds of millions, though some accounting rules have changed. Test: compare the audited surpluses before and during the pandemic, and note each rule change.
- **Statements based on the audited accounts** (Henrik, 2026-12-19, reported by the cbrief-005 session). Henrik expects a later skill to start from the audited statements instead of the budgets. Every line of `output/2026.statement.csv` now has a `statement_base` column, "City of Toronto budgets", so the two can't be confused. Later, the dashboard could have a selector for budgets or audited statements. They are separate datasets, never mapped onto each other line by line: the mapping is highly problematic (Henrik), and the audited statements count a larger group of organizations. Related to the note 21 item above.
- **A normalized capital budget** (Henrik, 2026-12-18, lower priority). The operating budget comes first. What "normalized" means for capital is still to be worked out. We have no detailed capital files yet, only what the budget books and council agenda items say. The operating statement already shows the link between the two, $1,736.6 million going to capital in 2026. That money should be counted once if the two are ever shown together.

## Where this is heading

Henrik's "top of the mountain" (2026-12-18): a public analytical dashboard for diagnosis (drilling down), comparisons and timelines. It's live since 2026-12-23. It is also meant as a prototype for the City, to encourage it to provide the service itself. Henrik's very rough prototype from years ago is on [Data Studio](https://datastudio.google.com/u/0/reporting/9ab99198-d006-4ee3-b56a-352c3d9905cd/page/p_mtiztjgsoc). Nobody has looked at it for this project yet.

**Scope for now:** detailed budgets to statements (Henrik, 2026-12-18). Each year's detailed budget goes in, and a statement that reconciles to it by category comes out. Two things wait (Henrik): the full budgets of organizations such as TCHC, and the note 21 reconciliation. The budget book is used only as a check.
