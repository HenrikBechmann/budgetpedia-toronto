# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill.

Last updated: 2026-12-18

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

5. **Ask the City, in one request?** Claude suggests yes. Henrik would send it; Claude can draft it.
   - The 2026 interest and sinking fund amounts behind Figure 1a in the budget book (PDF p. 88). They would replace the 42% interest estimate. Read by eye, the chart suggests about 44%.
   - Who pays Transportation's $39.1M (row 17663) and FIFA's $32.2M (row 683).

6. **CreateTO's $16.3M** (row 1981). Offset it as a recovery, or leave it as revenue? The surplus is the same either way. Claude suggests leaving it and saying so, as the page does now, because the City's notes don't separate City clients from outside ones. The row is labelled `Cont - Local Boards`. In 2019, CreateTO was funded by Build Toronto and the Toronto Port Lands Company (2019 book, PDF p. 410). The City owns both, but neither is a program in the workbook.

7. **Keep the five 2026 budget notes in `data/`?** The explanation page cites them by web address, and addresses can change. Claude suggests yes, in their own folder with checksums.

8. **Terms.** Henrik wants these agreed soon, and has agreed "detailed budget" and "operating surplus" (2026-12-18). The rest of Claude's draft is in [the terminology note](../notes/2026-12-18-terminology-draft.md). Henrik also wants the statement to reconcile to the City's detailed budget by category, and that budget treated as the authority for the City's view. It does for 2026, in all 15 categories. Claude suggests that the script publish that table as a file in `output/`.

9. **Where the circle around the City goes: Toronto Community Housing (TCHC).** Henrik raised it (2026-12-18), recalling that the spreadsheets show only the City's grant. The files support that, in $ millions:
   - TCHC's full 2026 budget is 672.1: 329.9 from its own revenues and 342.2 from the City (book PDF p. 151).
   - No row in any year's detailed budget names TCHC. The City's money is probably in the Housing Secretariat's row 5155 (509.6, `Subsidies-Nonprofits`), which would also cover other housing providers.
   - The audited statements consolidate TCHC in full, as Henrik expected, along with Toronto Seniors Housing (2025 financial report, PDF p. 44). Seniors Housing's 2026 budget is 145.2 (book PDF p. 153), and it isn't named in the rows either.
   - Including TCHC in full would replace the grant with its actual costs. Revenues and expenses would each rise by about 329.9 (1.9% of revenues). The surplus would stay about the same.

   For now, TCHC stays a grant. This follows from the scope above. The circle goes around the programs in the detailed budget, so the statement still reconciles to it. The explanation page says so and gives its full budget. A wider circle that matches the audited statements can come with the note 21 reconciliation; see Ideas.

## Next up

Suggested order, not yet agreed:

1. Fresh review of [cbrief-004](cbrief-004-review-fixes-2026.md), which is built. The planner session checked its totals, changed rows and rebuild; all match the brief.
2. Run [cbrief-005](cbrief-005-statement-second-level-2026.md): the second level, the category table and the explanation page. Its rules are approved. It waits for the review.
3. Test the `prepare-budget-year` skill on 2025 in a fresh session.

## Ideas, not ready for a brief

- **A formatted spreadsheet of the restated budget.** Henrik wants plain names, indented groups, underlined totals, a notes column, and the title, sources and date at the top, and to drop the `produced_on` column because it's noisy (2026-12-18). Henrik pointed to the 2024 budget catalogue for layout ideas. It changes a `CLAUDE.md` rule and the script, and works best once the second level is settled.
- **A view by function (outputs).** Mobility, utilities, health and so on, as a second way to see the same totals. May the row assignments in Henrik's 2021 spreadsheet be the starting point? They are later than the original Budgetpedia site and Henrik's own, but would need approval for 2026.
- **Parking tags.** Show the full cost and revenue together. Start with item 67 of 2026.MPB38.1 (PDF p. 23) and Parking Tag Operations (p. 25). Both list 394 positions, so they probably overlap.
- **Other years against their budget books.** Only 2026 is reconciled. The 2026 summary tables are in `data/summaries/`; the other years' aren't extracted yet. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. Our 2026 estimate is 42%. The 552 may not cover exactly the same debt.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. That supports the view that the workbook leaves out about 1,142 of expenses, as in 2026.
- **2025 and 2026 capital recoveries.** The City shows them as revenue in 2025 and as negative expenses in 2026. Henrik's view is that they should offset expenses in every year.
