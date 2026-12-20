---
title: Build the 2022 normalized budget and its page
status: queued
written: 2026-12-20
written_at: 4893c20
depends_on: pbrief-005, approved 2026-12-20
---

# cbrief-021: Build the 2022 normalized budget and its page

## Brief

**Goal:** 2022 has the same files in `output/` as 2023 to 2026, and its own page for outside readers. No figure for another year changes.

**Inputs**
- `mappings/2022.*.csv`, all six approved files, and `mappings/label-pairs.2022-2023.csv`
- [pbrief-005](pbrief-005-plan-2022.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2023-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- `notes/known-data-problems.md`
- The 2022 PDFs in `data/`, including the 12 for 2022 in `data/budget notes/`

**Approval:** Henrik approved the 2022 mappings on 2026-12-20, in the planner session, as recorded in pbrief-005. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2022 output

Run `.venv/bin/python scripts/normalize_year.py 2022`. It must match the three files that the planner worked out separately: `2022.expected-totals.csv`, `2022.expected-classification.csv` and `2022.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2022 page

Write `docs/2022-budget-restated.md`, following step 8 of the skill. Take the 2023 page's structure, not its wording: check every sentence against 2022. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong.

**Near the top, with the result**

- **Expected COVID-19 support, $1,399.1M** (row 18719, C23). It is 70% of the operating surplus, which would be $608.5M without it. Say "expected", never "approved by the governments". The City's label says provincial, but the budget book says both governments, and no document gives shares.
  - "To date only $19 million in 2022 COVID-19 support funding has been secured" (Briefing Note 18, PDF p. 3).
  - Say what happened by year-end: $850.3M received, $153.5M of savings, and a $395.3M shortfall (year-end variance report, PDF pp. 1 and 2), and what covered the shortfall (p. 4). The same report's table of corporate accounts shows $867.4M for the COVID-19 recovery line (p. 17). Use $850.3M, and explain the other figure if the report does.

**Estimates and judgements**

- **Debt interest is an estimate** of 40% (J04), from the City's 2022 financial report. Show what one point changes ($7.3M), and the other evidence in J04's reason.
- **Debt principal outside the corporate accounts,** $137,500 (row 2088, C24).
- **Loan repayments recovered from the City's agencies,** $3,076,866 (row 18262, C25). They lower expenses. That the agencies are the payers is an inference. Give the other view, which is revenue.
- **Capital recoveries,** $207.2M (C20), listed by the City as revenue. Show both totals without this change.
- **Shelter rentals,** $89.7M (row 9651, E12). We count them as outsourcing, with hotel rent. The label says only rentals.
- **Public Health rent,** $5.56M (row 14961). It stays in direct service costs. Give the other view.
- **General financial expenses,** $16.4M (E13), almost all the TTC's.
- **Parking Authority's remaining surplus,** $7.3M (J03). The 2022 book doesn't say where it goes. The 2024 book does.

**Amounts that the files don't explain**

- **Four corporate amounts that lower expenses:** $10.0M (row 18701, C22), $5.8M (row 18698, C16), $5.6M (row 18260, C07) and $2.35M (row 18700, C07). Show what changes if they are revenue.
- **Corporate revenue that stays revenue:** $1.45M of fines (row 18699), $6.8M of tax levy (row 18702), and four rows in the book's Debt Charges line (18255, 18257, 18259 and 18261, $5.7M together). Row 18255 is labelled "Contribution From Current".
- **The "Contribution From Current" and "To Current" rows,** 12 in all. They nearly cancel: the difference is $2,834.52. If they are the City's own money, revenues and expenses are each about $2.2M too high, and the surplus is the same.
- **Both Exhibition Place pairs:** $3,801,300 (rows 18543 and 3313) and $969,110 (rows 18548 and 3331). They stay as published. Henrik will decide later, for all years together.
- **Income Credits,** −$44.0M (row 13610), and the other negative labels among the expenses, in one table.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing ($412.3M), the sundry items in all other revenue, and row 5159 ($177.3M of corporate salaries).

**Reserves and outside money**

- **The provincial gas tax,** $91.6M (J05). The City's list of reserve draws has exactly this amount. The split of the remaining $724,700 is an inference.
- **Development charges,** $65.7M (C17). Two rows don't match the City's reserve forecast: the Housing Secretariat's is $15.0M less, unexplained, and debt servicing's is $2.5M less. For debt servicing, the City's list of corporate reserve draws matches our row to the dollar ($20,200,856 and $9,595,322, PDF p. 1), and the forecast has the 2021 file's amount. We follow the detailed budget.
- **Planning Act money,** $1.6M (C19).
- **The conservation authority,** $5.5M (C18), and the $72.36 difference.
- **Street furniture advertising,** $32.1M (row 19668). It is outside money that the City then puts in a reserve fund.
- **The versions of the documents.** The reserve list, the forecast and the budget notes came with the proposed budget. The list's total still equals the approved file's rows within a dollar.

**Comparisons and checks**

- **How the detailed budget differs from the budget book:** the special levies ($233.6M), and the Toronto Atmospheric Fund ($9.0M, rows 12966 to 12969 and 19278). Together they explain the whole difference in revenues and in gross expenditures.
- **Parking tags as a whole,** in a table like the other pages', from the City's 2022 Briefing Note 5 and the budget book. Say what can and can't be found in the detailed budget.
- **The City's 2022 labels.** The page quotes them as the City wrote them that year.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2022 with other years line by line. The page may say where the years' methods or the City's labels differ.

Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The number in a budget note's file name is the one in its address. The detailed budget's link must download the file, as on the other pages.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, and the known problem on budget book totals. The levies and the Atmospheric Fund explain 2022 too, so 2019 to 2021 are the years not checked.
- **`notes/known-data-problems.md`:**
  - the 2022 gas tax, now checked
  - the reason for the 2022 budget book difference
  - the two reserve forecast figures that don't match
  - rows 2088 and 18262
  - the "Contribution From Current" rows looked at closely in 2022

### 4. The skill

Add the lessons under "What the skill should learn" in the pbrief-005 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Changes and additions:

- **Fines in Non-Program Expenditures** stay revenue (Henrik, 2026-12-20). A fine is paid by someone outside the City.
- **Step 3, debt:** add 2022's ratio (60% principal, 40% interest; 2022 report, PDF p. 79) to the list of years.
- **Loan repayments recovered from the City's agencies** lower expenses (Henrik, 2026-12-20).
- Leave out the lesson marked "For the next brief". It is about briefs, not budget years.

Correct any sentence in the skill that 2022 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2022.normalized-budget.csv`, `2022.statement.csv`, `2022.reconciliation.csv` and `2022.by-category.csv`, with the same columns as 2023. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 19,714 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,003,351,699.34, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2022.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- Every figure and quote on the page is checked by script, after the page is written, against `output/`, the detailed budget or the exact PDF page cited. If the session is summarized partway, run these checks again on the finished page.
- The output files for 2023 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2022 spreadsheet gets its own brief after this one is reviewed. It will add the Rules sheet.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
