# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill.

Last updated: 2026-12-18

## Carryforward from Friday, December 18, 2026

For the next daily planner session. Henrik plans to call it "Budgetpedia daily planner for Saturday December 19". Workboxes comes first, so a missed day just means Henrik is busy there. Remove this section once its items are settled or moved below.

**Where things stand.** The 2026 statement's ten lines are built and reviewed (cbrief-001 to cbrief-004). The second level has approved rules but isn't in `output/` yet; that is cbrief-005. Henrik has the first formatted spreadsheet, and the first reaction was "really really good, particularly for the first round".

**Waiting for Henrik**

1. **Planning Act money as revenue? Raise this first.** Henrik asked to be alerted to it, and will try to figure it out. $1,255,069.21, 13 rows. The planner and the cbrief-004 reviewer both suggest yes. It is the only thing holding up cbrief-005. See question 10.
2. **Layout comments on the spreadsheet**, if Henrik has any after using it in Google Sheets.

**Settled at the close of the day (Henrik, 2026-12-18)**

- **The name is "normalized" budgets.** It's the word Henrik has been using in public, recently on Bluesky, and people seem to accept it. It replaces the idea of "real budgets".
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, for transparency. An earlier version of the spreadsheet left Henrik's name out because the folder is public; Henrik does want it there.
- **To do at the next rebuild:** put the name and both credits on the spreadsheet, and change "pro forma" to "normalized" in its title, sheet names and file name. Do the same on the explanation page, through cbrief-005. Keep the notes that say which figures are estimates and that the work is a draft prepared with an AI assistant.
- **Baseline first.** Get the yearly statements reasonably good in nominal dollars, before any comparisons.

**Then, in order**

1. If Henrik says yes to the Planning Act money, put it in cbrief-005 and recompute the figures from `output/`. Expected, to confirm:

   | Line | Rows | Amount |
   |---|---|---|
   | All other revenue | 246 | −1,143,081,651.58 |
   | Total revenues | 699 | −16,981,453,275.24 |
   | Operating surplus | | −1,249,120,858.94 |
   | Contributions from reserves | 92 | −1,676,532,640.01 |
   | Net reserves | 348 | −462,214,543.47 |
   | Net internal transfers | 356 | 1,249,120,858.70 |

   It needs a new rule, C19, placed before C01, which then covers 90 rows. Set the brief to `queued`.
2. Henrik says "run the next cbrief" in a new session, then has it reviewed in another.
3. Point `scripts/export_products.py` at the groups in `mappings/`, rebuild the spreadsheet, and replace the Drive copy. Add a Google Sheets version; see Ideas.
4. Test the `prepare-budget-year` skill on 2025 in a fresh session.

**Worth remembering**

- **The City's file not balancing.** Henrik calls it a rookie mistake the City has been making for years. The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The cause is confirmed only for 2026. On public pages, state the gap and leave out the judgement.
- **The budget book's total.** Henrik considers it misleading, and correcting that impression is the reason for this project. The spreadsheet's "From City to pro forma" sheet is the evidence.
- **The Products folder is public.** Anyone with the link can read it, and about 47 people have access by name. Henrik has been told.
- **Usage.** The 20% limit was for this week only. Ask for the current one before larger work.

## Scope for now

Detailed budgets -> statements (Henrik, 2026-12-18). Each year's detailed budget goes in, and a statement that reconciles to it by category comes out. Widen it in steps later. Henrik agreed that three things wait: the full budgets of organizations such as TCHC, the note 21 reconciliation, and the view by function. The book tables are used only as a check.

## Questions for Henrik

1. **Two corporate items left over.** The other corporate offsets are built, in [cbrief-003](cbrief-003-corporate-offsets-2026.md).

   - **Toronto Hydro: settled, no mapping change.** Henrik treats Toronto Hydro as an external organization (2026-12-18), so money each way crosses the circle. The current output already does this, in $ millions:
     - **Paid to Hydro: 25.0, an expense** (row 6069). It is almost certainly the City's yearly investment, "ongoing annual investments of $25 million from 2025 through 2034" (2025 financial report, PDF p. 52). The row doesn't name Hydro.
     - **Received from Hydro: 40.0, revenue.** The book's Dividend Income line (PDF p. 267) has no row of its own. Added to the book's Interest/Investment Earnings (210.0) it makes exactly 250.0, the amount of row 6079, `Investment Income`. The book doesn't name Hydro as the payer. The 2025 figures fit: the book budgeted 60.0, and Hydro paid the City 60 (2025 financial report, PDF p. 81).
     - **To do:** the explanation page says the 25.0 recipient is unknown. Correct that, and say that investment income includes the 40.0 dividend.
   - **$41.3M of tax increment grants (TIEGs)** (row 6047). Are they an expense, or an offset against property tax? Henrik's 2021 model counts them as grants, an expense. Henrik's rule in question 2 points the same way. Claude suggests keeping that. The budget book lists $49.8M of tax rebates in all (PDF p. 265), but only the TIEGs have a workbook row.

2. **Second level of the statement.** Henrik wants a design discussion before anything is built. Claude's proposal is to start from the resource allocation layout in [Henrik's 2021 budget model](../notes/2026-12-18-integrated-budget-model.md), with gross, offset and net side by side, and to add the functional and organizational groupings as separate columns later. To settle:
   - Investment income: Henrik leans towards keeping it in revenue (2026-12-18), with debt interest as its own expense line. Claude agrees. Confirm when the layout is approved.
   - Kinds of expense and revenue: Henrik has set the groups. The decisions, reasons and weak points are in [the second-level notes](../notes/2026-12-18-statement-second-level.md). The rules that apply them are in [cbrief-005](cbrief-005-statement-second-level-2026.md) and Henrik has approved them, subject to refinement later (2026-12-18). Revenue has seven lines.
   - The default view is by inputs (Henrik, 2026-12-18). A view by function, such as mobility or health, comes later; see Ideas.

3. **Category names.** Use the names in the 2021 model, with the City's names beside them? Claude suggests yes. Henrik would approve the mapping first.

4. **How good is good enough?** Henrik expects several rounds, and describes the goal as "reasonably sensible, relatable, pretty close" (2026-12-18). Claude's draft measures, not yet agreed:

   | Measure | Test |
   |---|---|
   | Exact | Every row traces to the City's file, offsets leave the surplus alone, and the balance is within $1. No tolerance. |
   | Close | Figures match the budget book where it has them, or the difference is explained. |
   | Sensible | The share of each group whose purpose we can't tell is known and published. For expenses, the largest is $616M labelled "Other Expenses", 3.9% of the total. |
   | Relatable | Someone outside the project can say what each line means, and guess which line a familiar cost belongs to. |

   Henrik's overall test (2026-12-18): someone who reads the detailed notes can confirm that the result is approximate but a fair and relatable expression of the budget, and closer to its intention than the City's layout.

   Claude's suggestions for meeting it, not yet agreed:
   - For each change, the explanation page says what the City shows, why that can mislead, what we show instead, the best objection, and how much the result moves if the reader disagrees.
   - Open the explanation page with Henrik's principle: draw a circle around the City, and count the money that crosses it. Point out that the City makes much the same changes to its own budget for its financial statements (2025 financial report, PDF p. 10), and removes internal transactions from them (p. 44). Leave the word "distorted" to the reader.
   - Before publishing, ask someone outside the project to read the page and say whether they find the result fair.

   Draft stopping rule: settle or disclose anything that could move a main line or the surplus by 1% or more. Note smaller items and move on. Stop when a review finds nothing above that.

5. **Unclear items: settled.** No request to the City. Henrik has spent years trying to get information from it (2026-12-18). We make our best estimate, call the output pro forma, and add notes. The list is in [cbrief-005](cbrief-005-statement-second-level-2026.md).

6. **CreateTO's $16.3M: settled.** It stays in revenue, with a note (Henrik, 2026-12-18).

7. **Budget notes: settled.** Copies of the five are in `data/budget notes/`, with checksums (Henrik, 2026-12-18).

8. **Terms.** Henrik wants these agreed soon, and has agreed "detailed budget" and "operating surplus" (2026-12-18). The rest of Claude's draft is in [the terminology note](../notes/2026-12-18-terminology-draft.md). Henrik also wants the statement to reconcile to the City's detailed budget by category, and that budget treated as the authority for the City's view. It does for 2026, in all 15 categories. Claude suggests that the script publish that table as a file in `output/`.

9. **Where the circle around the City goes: Toronto Community Housing (TCHC).** Henrik raised it (2026-12-18), recalling that the spreadsheets show only the City's grant. The files support that, in $ millions:
   - TCHC's full 2026 budget is 672.1: 329.9 from its own revenues and 342.2 from the City (book PDF p. 151).
   - No row in any year's detailed budget names TCHC. The City's money is probably in the Housing Secretariat's row 5155 (509.6, `Subsidies-Nonprofits`), which would also cover other housing providers.
   - The audited statements consolidate TCHC in full, as Henrik expected, along with Toronto Seniors Housing (2025 financial report, PDF p. 44). Seniors Housing's 2026 budget is 145.2 (book PDF p. 153), and it isn't named in the rows either.
   - Including TCHC in full would replace the grant with its actual costs. Revenues and expenses would each rise by about 329.9 (1.9% of revenues). The surplus would stay about the same.

   For now, TCHC stays a grant. This follows from the scope above. The circle goes around the programs in the detailed budget, so the statement still reconciles to it. The explanation page says so and gives its full budget. A wider circle that matches the audited statements can come with the note 21 reconciliation; see Ideas.

10. **From the cbrief-004 review** (2026-12-18). The figures are sound: all ten statement lines were recomputed from the City's file and match to the cent.
   - **Planning Act money, $1,255,069.21** (13 rows, `Cont Frm Plan Act Rf`). Count it as revenue, like development charges? The budget book gives its source as "Contributions from Property Developers" (PDF p. 80). Revenues and the operating surplus would rise by $1.3M. The reviewer and the planner both suggest yes. It is the only remaining reserve draw whose label names an outside source. The others say only "Reserves" or "Res Fund", so outside money in those can't be ruled out, and the page should say so.
   - **Gap in the script's checks.** Wrong categories, offsets and a few other mapping errors get through without a warning. None is in the current files. The reviewer suggests a short brief before cbrief-005. The planner has put it first in cbrief-005 instead, because both change the same script, expected totals and page, and one review can cover them.
   - **Page corrections:** four, listed in the Review. They are also in cbrief-005.

## Next up

Suggested order, not yet agreed:

1. Settle the Planning Act money (question 10).
2. Run [cbrief-005](cbrief-005-statement-second-level-2026.md): the second level, the category table and the explanation page. Its rules are approved. It waits for Henrik's answer on the Planning Act money (question 10).
3. Test the `prepare-budget-year` skill on 2025 in a fresh session.

## Where this is heading

Henrik's "top of the mountain" (2026-12-18): a public analytical dashboard for diagnosis (drilling down), comparisons and timelines. Henrik isn't sure we'll get there, but it's something to aspire to, and it might inspire the City to provide the service itself. Henrik's very rough prototype from years ago is on [Data Studio](https://datastudio.google.com/u/0/reporting/9ab99198-d006-4ee3-b56a-352c3d9905cd/page/p_mtiztjgsoc). Nobody has looked at it for this project yet.

The order: yearly statements in nominal dollars, then comparisons, then the dashboard.

## Ideas, not ready for a brief

- **A formatted spreadsheet of the restated budget.** Henrik wants plain names, indented groups, underlined totals, a notes column, and the title, sources and date at the top, and to drop the `produced_on` column because it's noisy (2026-12-18). Henrik pointed to the 2024 budget catalogue for layout ideas. A first version for 2026 is built: `scripts/export_products.py` writes `data/products/2026.pro-forma-statement.ods`, and Henrik has a copy in the Budgetpedia Products folder on Google Drive (2026-12-18). Next: Henrik's comments on the layout. After cbrief-005, change the script to read the groups from `mappings/` instead of the brief, rebuild, and replace the Drive copy. Henrik will mostly read it in Google Sheets, so also upload a Google Sheets version with each rebuild, without overwriting a copy that Henrik has edited or commented on.
- **A view by function (outputs).** Mobility, utilities, health and so on, as a second way to see the same totals. May the row assignments in Henrik's 2021 spreadsheet be the starting point? They are later than the original Budgetpedia site and Henrik's own, but would need approval for 2026.
- **Parking tags.** Show the full cost and revenue together. Start with item 67 of 2026.MPB38.1 (PDF p. 23) and Parking Tag Operations (p. 25). Both list 394 positions, so they probably overlap.
- **Other years against their budget books.** Only 2026 is reconciled. The 2026 summary tables are in `data/summaries/`; the other years' aren't extracted yet. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. Our 2026 estimate is 42%. The 552 may not cover exactly the same debt.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. That supports the view that the workbook leaves out about 1,142 of expenses, as in 2026.
- **2025 and 2026 capital recoveries.** The City shows them as revenue in 2025 and as negative expenses in 2026. Henrik's view is that they should offset expenses in every year.
- **Comparisons across years, after the baseline** (Henrik, 2026-12-18). Adjust for inflation with Statistics Canada figures for Toronto, and show amounts per 100,000 population. Both need updating every year. To settle then: which price index, which population series, and the base year. Keep the nominal figures beside the adjusted ones.
- **Staffing measures for direct service costs** (Henrik, 2026-12-18). The council agenda items in `data/budget agendas/` give full-time equivalent staff, which could support measures such as direct service cost per position. Not yet checked: whether every year has them, and whether their programs match the detailed budget's.
- **A normalized capital budget** (Henrik, 2026-12-18, lower priority). The operating budget comes first. What "normalized" means for capital is still to be worked out. Starting points: we have no detailed capital files yet, only what the budget books and council agenda items say. The operating statement already shows the link between the two, $1,120.9M going to capital in 2026. That money should be counted once if the two are ever shown together.
