---
title: Build the 2020 normalized budget and its page
status: waiting
written: 2026-12-20
written_at: d1b4303
depends_on: pbrief-007, approved 2026-12-20; cbrief-025, done and committed
---

# cbrief-026: Build the 2020 normalized budget and its page

## Brief

**Goal:** 2020 has the same files in `output/` as 2021 to 2026, and its own page for outside readers. No figure for another year changes.

**Before starting:** check that [cbrief-025](cbrief-025-spreadsheet-2021.md) is done and committed. It changes `README.md`, `CLAUDE.md` and the 2021 page, and this brief uses all three.

**Inputs**
- `mappings/2020.*.csv`, all six approved files
- [pbrief-007](pbrief-007-plan-2020.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2021-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2020 PDFs in `data/`. The program notes are the approved versions, with two exceptions: Solid Waste's shows what staff recommended (PDF p. 6), and Toronto Community Housing's has no recommendations page. The staff report and the reserve forecast show what staff recommended.

**Approval:** Henrik approved the 2020 mappings on 2026-12-20, in the planner session, as recorded in pbrief-007. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2020 output

Run `.venv/bin/python scripts/normalize_year.py 2020`. The script shouldn't need any change. The result must match the files that the planner worked out separately: `2020.expected-totals.csv`, `2020.expected-classification.csv` and `2020.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2020 page

Write `docs/2020-budget-restated.md`, following step 8 of the skill. Take the 2021 page's structure, not its wording: check every sentence against 2020. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong. The reasons in the mappings have more of the sources.

**Near the top, with the result**

- **This budget is from before the pandemic.** Council approved it on February 19, 2020. It has no line for expected COVID-19 support, and it doesn't show what happened later that year.
- **Reserves and capital can't be compared directly with 2022 to 2026.** As in 2021, the file includes money that Toronto Water ($921.2M, row 15976) and Solid Waste (such as $18.8M, row 12853) put aside for capital, labelled as contributions to reserves. We follow the City's label. From 2022 on, the files leave this money out, and there we show it as going to capital. Work out which Solid Waste rows belong in this note, using the budget book and the reserve forecast. Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 45% (J04), from the 2020 financial report. Show what one point changes ($6.7M). Give the second piece of evidence, the sinking fund levies in the budget book, and what 60%, the 2021 share, would give (a surplus $33.3M higher).
- **Row 10217, $78.1M in Shelter** (E15). The City lists it as a transfer from capital. We set it against grants, because it seems to pay for Toronto Community Housing repairs. Say that the money is probably provincial, and why. Counted as provincial support, revenues and expenses would each be $78.1M higher, and the surplus the same.
- **Refugee money that wasn't confirmed, $76.9M** inside row 9800 (C31). Quote the budget book (PDF p. 199). Say what the variance report shows (PDF p. 27), and that the surplus would be 4% lower without it.
- **The Parking Authority's surplus, $70.1M** (row 14758; C30, J03 and C12). The City lists it as an expense. Explain the split: the $54.7M dividend, which cancels with row 5133, and $15.4M that we take to be for the Authority's own capital. Mark the second as an inference. As labelled, the surplus would be $70.1M lower.
- **Contribution from current, $4.5M** (row 217). A transfer, as in 2021. Council's decision on item EX13.2 explains $2.773M of it (PDF pp. 5, 20 and 23). The other $1.737M is an inference.
- **Internal charges don't cancel: recoveries are $1.16M higher than charges.** The gap is in the City's budget, and has two parts. $286,975.58 is in the rows with inter-divisional labels, in Toronto Water and Solid Waste. $874,056.98 is in rows labelled "from current" and "to current" (C28, 3 rows, and C29, 10 rows). Say which of those rows have no match. Show revenues and expenses both ways. The surplus is the same.
- **Capital recoveries,** $278.8M (C20, 135 rows), listed by the City as revenue. Show both totals without this change.
- **General financial expenses,** $11.3M (E13).
- **Hotel rooms for shelter,** $33.7M (row 9723), have their own label and are in outsourcing. Other shelter rent, $7.6M (row 9770), is a direct cost. There's no rule like 2021's for shelter rentals (E12), so leave that section out.
- **Loan repayments recovered from the City's agencies,** $3,366,741.09 (C25, row 222).

**Amounts that the files don't explain**

- **$12.2M between services and salaries.** The detailed budget and the budget book (PDF p. 109) differ by this much in each, in opposite directions.
- **Pay and benefits in Non-Program Expenditures,** $142.7M (rows 5051, 5066 and 5086). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses`, $302.3M (15.8% of outsourcing), and the other general labels.
- **General labels in revenue:** `Fees, Svc Charges`, $1,694.8M (96 rows in user fees and licences), and the sundry items in all other revenue. Say which programs the fees are in: $1,331.7M is the TTC's conventional service.
- **Corporate rows:** 5107 ($9.8M), 5129 ($6.5M of its $34.4M; the casino's $27.9M is an inference), 5114 ($2.2M of its $27.3M), 5093 ($5.7M), 5096 ($1.0M), and the smaller ones: 215, 219 and 221 ($4.2M together), `Other Recoveries` in 220, 5095 and 5124 ($3.9M together), and the differences from the City's documents in 5120 ($2.0M) and 5123 ($3.7M). Show what changes if the ones that lower expenses are revenue.
- **The Exhibition Place pair,** $969,110 (rows 3501 and 3507). It stays as published. A footnote in the 2020 budget note (PDF p. 17) suggests that it's the City paying the Royal Agricultural Winter Fair's rent. Henrik will decide for all years together.
- **Income Credits,** $44.0M (row 13973), and the other negative labels among the expenses, in one table.

**Reserves and outside money**

- **The provincial gas tax,** $91.6M of row 5113 (J05). The other $724,700.20 is a reserve draw.
- **Development charges,** $38.4M (9 rows), **Planning Act money,** $1.14M (13 rows), and the conservation authority, $5.2M (C18, row 13256).
- **The hotel tax:** $30.0M of the $61.6M is passed on.
- **The waste rebate,** $85.4M (row 5089), and **property tax write-offs,** $71.3M (row 5087). Say how the write-offs compare with the book.
- **Street furniture advertising** isn't in the 2020 operating budget, as far as we can tell. Mark this as an inference.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** The special levies and the Toronto Atmospheric Fund explain the whole difference: 13,534,664 + 40,699 + 91,461 + 5,630 = 13,672,454, in thousands. Name each part.
- **Parking tags as a whole,** in a table like the other pages'. The book has 114,840 thousand in revenue and 62,112 thousand in costs. No briefing note on parking tags was found for 2020, so say what can't be checked.
- **The City's 2020 labels,** quoted as the City wrote them. 2020's category names differ from 2021's.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2020 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, and the known problem on budget book totals. 2020 is now explained, so 2019 is the only year not checked.
- **`notes/known-data-problems.md`:** the unexplained corporate rows, the budget book difference, the $12.2M, and the Exhibition Place footnote.

### 4. The skill

Add the ten lessons under "What the skill should learn" in the pbrief-007 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Also add 2020's debt ratio to the list of years.

For the last lesson, the table of category names by year, write a small CSV in `mappings/` if it doesn't fit in a few lines of the skill. It's a reference for planning, so nothing should read it.

Correct any sentence in the skill that 2020 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2020.normalized-budget.csv`, `2020.statement.csv`, `2020.reconciliation.csv` and `2020.by-category.csv`, with the same columns as 2021. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 17,779 City rows are in the output once, with 9 journal rows after them. 2020 has no filler rows.
- The published total is zero within a cent, and so is the balance.
- Revenues ($12,446,981,011.64), expenses ($10,625,704,968.95) and net internal transfers ($1,821,276,042.69) match `2020.expected-totals.csv` exactly.
- Every one of the City's categories reconciles to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `ai-scripts/compare_rules.py` runs on 2020 and 2021. Explain what it shows.
- `.venv/bin/python ai-scripts/check_page.py 2020 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2021 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2020 spreadsheet gets its own brief after this one is reviewed.
- Changes to the approved mappings. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(filled in by the session that runs this brief)_

## Review

_(filled in by a fresh session)_
