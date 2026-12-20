---
title: Build the 2021 normalized budget and its page
status: queued
written: 2026-12-20
written_at: 47bd833
depends_on: pbrief-006, approved 2026-12-20
---

# cbrief-024: Build the 2021 normalized budget and its page

## Brief

**Goal:** 2021 has the same files in `output/` as 2022 to 2026, and its own page for outside readers. No figure for another year changes.

**Inputs**
- `mappings/2021.*.csv`, all six approved files
- [pbrief-006](pbrief-006-plan-2021.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section. The Report's statement is from before the changes to row 217 and the other "current" rows.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2022-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2021 PDFs in `data/`. The program notes are the approved versions. The staff report, its appendices and the reserve forecast show what staff recommended.

**Approval:** Henrik approved the 2021 mappings on 2026-12-20, in the planner session, as recorded in pbrief-006. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The script

Change `scripts/normalize_year.py`:

- **Filler rows.** Skip a row whose seven label columns are all `0` or empty, after the comparison with the workbook. Print how many were skipped and what they add up to, and stop if that isn't zero. 2021 has 3,689. No other year should have any that reach this step.
- **Row order.** Stop if the row numbers in `working/` don't rise.
- **Missing files.** Give the usual "Stopped" message for a missing classification, journal or working file.

Make `ai-scripts/compare_rules.py` leave out the same filler rows. Keep C06 as it is, with its list of labels: no sub-category column is needed.

Test each change by breaking a scratch copy. Then rebuild 2022 to 2026 and confirm that their output files are identical.

### 2. The 2021 output

Run `.venv/bin/python scripts/normalize_year.py 2021`. It must match the files that the planner worked out separately: `2021.expected-totals.csv`, `2021.expected-classification.csv` and `2021.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 3. The 2021 page

Write `docs/2021-budget-restated.md`, following step 8 of the skill. Take the 2022 page's structure, not its wording: check every sentence against 2021. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong.

**Near the top, with the result**

- **Expected COVID-19 support, $1,519.0M** (row 4969, C23). Give its share of the operating surplus, and the surplus without it. Say that about 60% was secured when the budget was approved, and that the City received $1,578.3M. The reason in C23 and the year-end variance report have the sources.
- **Reserves and capital can't be compared directly with 2022 to 2026.** The 2021 file includes Toronto Water's $946.5M (row 15428) and Solid Waste's $17.1M (row 10932), labelled as contributions to reserves. We follow the City's label. The 2022 to 2026 files leave this money out, and there we show it as going to capital. Say that the 2021 budget book calls it a "Capital Contribution" (PDF pp. 325, 332, 394 and 399), and that the reserve forecast lists it as contributions to reserve funds (PDF pp. 13 and 35). Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 40% (J04), from the 2021 financial report. Show what one point changes ($7.3M), and that actual payments would give about 37%.
- **Contribution from current, $10.3M** (row 217, C27). Explain the term once, in plain words, with the names readers may meet: capital from current, CFC. The City lists the row as revenue. We count it as a transfer, which lowers "To capital". Give the evidence, its limit, and the surplus if it were revenue.
- **The Parking Authority's special dividend, $12.0M** (row 4981, C12), and **its deficit cover, $2.2M** (row 14248, C26). Both come from earlier earnings. Quote Council's words on the second.
- **Internal charges don't cancel: recoveries are $1.52M higher than charges.** The gap is in the City's budget, and has two parts. $1.17M is in the rows with inter-divisional labels (C06). Say where it seems to be (Solid Waste), and mark that as an inference. $0.35M is in the rows below.
- **Ten rows labelled "from current" or "to current"** (C28 and C29): $9.87M listed as revenue, and $9.52M as expenses. We count them as charges between City programs. Say why, with the 2019 labels: Legal Services and the Police, and the Police Services Board and Legal Services. Say which rows have no match (4329, and the five in Corporate Real Estate Management and Parks), so that counting them is our judgement. Show revenues and expenses both ways. The surplus is the same. Explain how these rows differ from row 217, which has the same label.
- **Capital recoveries,** $192.4M (C20), listed by the City as revenue. Show both totals without this change.
- **Shelter rentals,** $108.8M (E12), and what the City's briefing note shows about motel and hotel rooms.
- **General financial expenses,** $12.8M (E13).
- **Loan repayments recovered from the City's agencies,** $3,076,866 (C25).

**Amounts that the files don't explain**

- **Pay and benefits in Non-Program Expenditures,** $131.4M (rows 4913 to 4915). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses` ($305.8M), and 23.7% with three other labels.
- **General labels in revenue:** `Fees, Svc Charges` ($848.5M), and the sundry items in all other revenue.
- **Corporate rows:** 4970 ($19.2M), 4983 ($10.5M), 4960 ($9.1M), 4946 and 4951 ($10.8M together), 210, 211 and 214 ($4.2M together), and `Other Recoveries` in 216, 4950 and 4982 ($2.0M together). Show what changes if the ones that lower expenses are revenue (C07, C16 and C22).
- **Both Exhibition Place pairs.** They stay as published. Henrik will decide later, for all years together.
- **Income Credits,** and the other negative labels among the expenses, in one table.

**Reserves and outside money**

- **The provincial gas tax,** $91.6M (J05). For 2021 the reserve forecast also shows the rest of the row: sick leave and police sick pay (PDF pp. 26 and 27).
- **Development charges,** $52.0M (C17), **Planning Act money,** $2.1M (C19), and the conservation authority, $5.3M (C18).
- **Street furniture advertising,** $29.0M (row 16738). It is outside money that the City then puts in a reserve fund.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** Use the sum in pbrief-006's Report, under Checks, and name each part.
- **Three category differences from the book** (PDF p. 108), with the late Council change marked as an inference.
- **The filler rows:** 3,689 rows with no labels and no money. We skip them, and the totals don't change.
- **Parking tags as a whole,** in a table like the other pages'. Say what can and can't be found in the detailed budget.
- **The City's 2021 labels,** quoted as the City wrote them.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2021 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages.

### 4. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, the term below, and the known problem on budget book totals. 2021 is now explained, so 2019 and 2020 are the years not checked.
- **`CLAUDE.md`, Agreed terms,** add: *Contribution from current* (also capital from current, CFC): money that Council directs from the operating surplus to capital costs. It's an internal transfer.
- **`notes/known-data-problems.md`:** the unexplained corporate rows, the fillers and the budget book difference. The sections on "From Current" and on internal charges that don't cancel are already up to date.

### 5. The skill

Add the lessons under "What the skill should learn" in the pbrief-006 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Leave out "For the coding brief". Also:

- **Contribution from current** (Henrik, 2026-12-20) is an internal transfer, from the operating surplus to capital. In the detailed budget, only rows in the corporate accounts have turned out to be that so far (2021 row 217).
- **The same label on payments between City programs** (Henrik, 2026-12-20). From 2020 on, some inter-divisional charges and recoveries are labelled `Cont To Current` and `Cont From Current`. Treat them as inter-divisional. To tell which is which, look at the program, look for the other side, and compare the same service in the 2019 file, which still has the inter-divisional labels. List the rows with no match on the page. Replace the skill's present sentence on these labels with this and the point above.
- **Inter-divisional charges and recoveries don't always cancel** (Henrik, 2026-12-20). In the labelled rows they do, to within $34, in 2019 and from 2022 to 2026, but not in 2020 ($286,975.58) or 2021 ($1,173,183.00). Correct the skill's sentence that says they must net to zero: look for the reason, show the gap on its own line, and don't adjust it.
- **A table in a PDF may be a picture.** Then a text search won't find its figures, so look at the page image.
- **Debt:** add 2021's ratio to the list of years.

Correct any sentence in the skill that 2021 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2021.normalized-budget.csv`, `2021.statement.csv`, `2021.reconciliation.csv` and `2021.by-category.csv`, with the same columns as 2022. Also the page, the two scripts, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 17,127 real City rows are in the output once, with 6 journal rows after them. The 3,689 fillers are reported and add up to zero.
- The published total is zero within a cent, and so is the balance.
- Revenues, expenses and net internal transfers match `2021.expected-totals.csv` exactly.
- All 14 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `.venv/bin/python ai-scripts/check_page.py 2021 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2022 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2021 spreadsheet gets its own brief after this one is reviewed.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(Added by the session that runs it)_

## Review

_(Added by a fresh session)_
