---
title: Staffing measures: pay and support per operating position, 2019 to 2026
status: queued
written: 2026-12-22
depends_on: cbrief-013 and cbrief-015 (the staff position tables); pbrief-010 (program codes); Henrik's decisions of 2026-12-19 and 2026-12-21 on staffing measures
---

# pbrief-011: Staffing measures: pay and support per operating position, 2019 to 2026

## Brief

**Goal:** a method, approved by Henrik, for two measures per program and year, and the proposed estimates that fill the gaps in the staff counts. Then a coding brief can put them in the dashboard. The measures:

- **Pay per operating position:** salaries and benefits, after recoveries from capital, divided by operating positions.
- **Support per operating position:** the program's other direct service costs, divided by operating positions. Divided by pay instead, it is the support weighting in Henrik's article.

This is step 6 of the order in `agenda.md` ("Average direct cost per staff position"). The dashboard design lists "pay and support per position where staff counts exist" among the comparison measurements.

**What is already decided:**
- Divide by operating positions only (Henrik, 2026-12-21).
- No contracted services count as support (Henrik, 2026-12-19).
- Salaries are taken after recoveries from capital (Henrik, 2026-12-19).
- The refined products leave out the corporate accounts, unless the point is to compare budget totals (Henrik, 2026-12-19).
- This is analytics: accuracy has to be meaningful, not precise. The TTC's counts will need estimating, and Henrik expects a basis can be found (2026-12-21).
- Staff figures come from the council agenda items first, for their operating and capital split. Budget book totals are an estimate, with a note (2023 is staff's recommended figures).

**Inputs:**
- `data/summaries/{year}.staff-positions.csv`, 2019 to 2026, from `scripts/export_staff_positions.py` (cbrief-013, corrected by cbrief-015). Add up only the `total` and `book only` rows. Each row has the City's words and the PDF page.
- `mappings/codes.programs.csv` (pbrief-010): one code per unit across all years. The staff tables' program names can now be matched by code, so the 58 name matches in `agenda.md` that were waiting for Henrik mostly become lookups. In a first count, 48 to 53 of each year's 52 to 56 rows match a published name in the detailed budget for that year. Propose matches for the rest, each with a reason (renames apart from reorganizations, as for every mapping).
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`: the statement's lines, including direct service costs and salaries and benefits.
- Henrik's article, "A general performance metric for tracking City of Toronto staff operations" (November 2021), as a PDF in `data/articles/`. Its support weighting was 27.87% for the whole City in 2021. It counted minor contracted services as support, which Henrik has since decided against.
- The trial of 2026-12-19, in `agenda.md` under "Staffing measures for direct service costs": direct service costs other than salaries and benefits, divided by salaries and benefits, were 16.9% in 2024, 16.4% in 2025 and 14.5% in 2026 (17.3%, 16.6% and 15.1% with the corporate accounts). Fleet Services went from 160% to 97% in 2026, when its positions went from 211 to 410.2. The trial was never published.
- `notes/known-data-problems.md`, on categories that change between years: salaries and benefits, inter-divisional charges and capital recoveries.
- `sessions/agenda.md`: the items "Cost per staff" and "Staffing measures for direct service costs".

**The gaps** (from the staff tables; check each before relying on it):
- **Toronto Police Service, 2021 to 2026:** the City gives a total (7,524 in 2021, 8,419 in 2026) but not the operating and capital split. 2019 and 2020 say 0 capital positions out of 7,881. Over 7,000 positions a year, the largest gap.
- **The TTC:** from 2020 on, the agenda items give Conventional and Wheel-Trans together (16,167 in 2020, 18,644 in 2026), while the detailed budget has two programs (P56 and P57). In 2022 there is no split at all: the 15,875.1 and 592 are the budget book's totals. Capital positions are a large share (2,373 of 15,314 in 2019, 3,345 of 18,644 in 2026).
- **Toronto Water, Solid Waste and the Parking Authority, 2020 to 2022 (Parking to 2025):** budget book totals only, with no split.
- **Others without a split:** the TRCA in 2019 (812.9), and smaller ones: the accountability offices, City Council and the Mayor's Office, from 1 to 44 positions each.
- **Capital recoveries:** in 2026 they come off salaries (`Contra-Cap-S&B`, −$327.1M). In 2024 and 2025 they are a category of their own (−$250.2M and −$308.6M). Earlier years need checking. Put them on the same basis in every year before any trend.

**Questions for Henrik**, each to be brought with a recommendation:
1. **Police's split, 2021 to 2026.** Recommendation to test: treat all positions as operating, as in 2019 and 2020, with a note citing those years. Look first in the budget notes and the variance reports for a stated split.
2. **The TTC.** Recommendation to test: split each year's combined operating positions between Conventional and Wheel-Trans by their shares of salaries and benefits in the detailed budget, and check the method on 2019, where the City gives both. For 2022, apply the 2021 and 2023 capital shares to the book's totals. Show the TTC's measures as estimates.
3. **Rate-supported programs, 2020 to 2022.** Use the capital share of the nearest year with a split, or show no measure for those years?
4. **Where the measures show.** Recommendation: in the dashboard's measurements for a whole program, and for groups of whole programs (an Organization area, or the rate-supported filter), but never for a service or an activity, since positions are given by program only. A program with an estimated count shows the measure marked as an estimate.
5. **Whether to publish the support weighting itself** beside the per-position figures, and how to explain why it isn't comparable with the article's 27.87%.

**Method, for the session to settle and show:**
- Which statement lines and City categories count as pay and as support, for each year, after the changes between years in `known-data-problems.md`. Internal charges: the brief should propose whether they count as support (they are costs to the program but not to the City).
- How capital recoveries are put on one basis across the years, with the amounts moved each year.
- A trial table, not published: pay and support per operating position for each program and year, the whole City's figures, and the support weighting, with every estimate marked. Explain any program whose figure moves by more than 25% in a year, or say that the files don't explain it.

**The five lessons of cbrief-015** (from its Report and Review; not yet in any skill). Propose where each belongs: in `prepare-budget-year`, in a new skill for staff positions, or in this project's notes.
1. Before calling a difference between a decision and a summary table unexplained, look at the program's own pages in the same book. They may print both figures.
2. When two printed totals disagree, test each one against the change printed beside it.
3. When a note cites evidence, have the script check that the words are on the page cited.
4. When a note cites a document for one year as evidence about another, say which years the document covers, and that the rest is our reading.
5. When a note points to another row, use the name that the row has in that table.

**Deliverable:**
- In the Report: the method, the trial table's main figures, the proposed matches and estimates, each with a reason and source, and the questions above with recommendations.
- Proposed mapping files, with `status = proposed`, for Henrik to approve: matches from staff table names to program codes (if any are needed beyond the published names), and the estimated position counts, each with its basis. Estimates go in a file of their own, so they can't be mistaken for the City's figures.
- No processing code. The trial may use a scratch script, which isn't kept.

**Out of scope:**
- Building the measures into the dashboard (a later coding brief).
- Capital positions as a measure of their own.
- Actual staffing (the variance reports' actuals): these are approved budgets.
- Asking the City for anything.

**Done when:**
- Every program in every year has an operating position count that is either the City's or a proposed estimate with its basis, or is marked as having none, with the reason.
- The trial's whole-City figures for 2024, 2025 and 2026 are compared with the trial of 2026-12-19, and any difference is explained.
- Capital recoveries are on one stated basis in every year.
- Each of the five lessons has a proposed home.
- Henrik has the questions, each with a recommendation.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
