---
title: Build the 2019 normalized budget and its page
status: queued
written: 2026-12-20
written_at: 2791ccb
depends_on: pbrief-008, approved 2026-12-20; cbrief-027, done and committed (ce70478)
---

# cbrief-028: Build the 2019 normalized budget and its page

## Brief

**Goal:** 2019 has the same files in `output/` as 2020 to 2026, and its own page for outside readers. It's the last of the eight years. No figure for another year changes.

**Before starting:** check that [cbrief-027](cbrief-027-spreadsheet-2020.md) is done and committed. It changes `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the 2020 page, and this brief uses all four. If it isn't, stop and tell Henrik.

**Inputs**
- `mappings/2019.*.csv`, all six approved files
- [pbrief-008](pbrief-008-plan-2019.md): the Approval section for the decisions, then the Report and the Planner's check. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2020-budget-restated.md`, as corrected by cbrief-027, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2019 PDFs in `data/`. Most of the program notes, and the reserve forecast, show what staff recommended. Council's decision is item 2019.EX2.5, in `data/budget agendas/`.

**Approval:** Henrik approved the 2019 mappings on 2026-12-20, in the planner session, as recorded in pbrief-008. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2019 output

Run `.venv/bin/python scripts/normalize_year.py 2019`. The script shouldn't need any change. The result must match the files that the planner worked out separately: `2019.expected-totals.csv`, `2019.expected-classification.csv` and `2019.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2019 page

Write `docs/2019-budget-restated.md`, following step 8 of the skill. Take the 2020 page's structure, not its wording: check every sentence against 2019. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong. The reasons in the mappings have more of the sources.

**Near the top, with the result**

- **This budget is from before the pandemic.** Council approved it on March 7, 2019, with amendments (item EX2.5).
- **Reserves and capital can't be compared directly with 2022 to 2026.** As in 2020 and 2021, the file includes money that Toronto Water ($867.5M, row 18635) and Solid Waste (such as $20.0M, row 18302) put aside for capital, labelled as contributions to reserves. We follow the City's label. From 2022 on, the files leave this money out, and there we show it as going to capital. Work out which Solid Waste rows belong in this note, using the budget book and the reserve forecast. Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 43% of row 15841 (J04), from the 2019 financial report. Show what one point changes ($6.4M).
  - *The weak point:* the report's summary calls the principal figure "Debt principal repayments, including sinking fund earnings" (PDF p. 15). Its note (PDF p. 79) doesn't mention the earnings. They aren't paid from this budget line, so the principal may be too high and the interest too low. No figure in the files shows the share without them.
  - *The other evidence:* the sinking fund levies in the budget book ($315.5M, PDF p. 100) would put principal at 49.5% and the surplus $47.8M (2.8%) lower. Give the rest of the range that the mapping lists, up to 72%.
- **The Green Lane landfill pair** (C32, E16). Row 16452 is a cost of $42.1M and row 16457 a recovery of $40.2M. We set one against the other in grants and transfers. Give the evidence: neither row is in 2020, and the activity's cost and revenue both fell by almost as much. Mark it as an inference. Show revenues and expenses without this change. The surplus is the same.
- **Refugee money that wasn't confirmed, $45.4M** inside row 3849 (C31). Quote the budget book (PDF p. 109). It's 21% of federal support, and the surplus would be 2.7% lower without it. Say that the year-end report doesn't show whether it arrived, after checking.
- **The Parking Authority's surplus, $66.5M** (row 18323; C30, J03 and C12). The City lists it as an expense. Explain the split: the $51.7M dividend, which cancels with row 15959, and $14.8M that we take to be for the Authority's own capital. Mark the second as an inference. The Authority's budget note gives a dividend $4.8M higher, and the files don't say why. As labelled, the surplus would be $66.5M lower.
- **Money from the City's own boards, $27.7M** (`Cont - Local Boards`, 26 rows). It's counted as revenue. The payers are probably the City's own boards, so it may be internal. Say what would change. Henrik will decide for all years together.
- **Capital recoveries,** $207.0M (C20, 145 rows), listed by the City as revenue. Show both totals without this change.
- **Internal charges,** $316.1M each way. They cancel to within $33.21. The amount is twice 2020's, because in 2020 the City stopped charging between most of its tax-supported divisions.
- **General financial expenses,** $10.3M (E13).
- **Hotel rooms for shelter,** $22.8M (row 3814), are in outsourcing. Other shelter rent, such as row 3802 ($2.6M), is a direct cost.
- **Loan repayments recovered from the City's agencies,** $4,018,097.09 (C25, row 15851).

**Amounts that the files don't explain**

- **Pay and benefits in Non-Program Expenditures,** $145.8M (rows 15863, 15852 and 15853). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses`, $293.0M (16.2% of outsourcing), $155.7M of it the TTC's, and the other general labels.
- **General labels in revenue:** `Fees, Svc Charges`, $1,622.5M in user fees and licences, and `Sundry Revenue`, $74.8M in all other revenue. Say which programs the fees are in: $1,261.6M is the TTC's conventional service.
- **Corporate rows:** every row in the Report's table "Still unexplained, and disclosed in the rules", with what is inferred and what is left. Show what changes if the ones that lower expenses are revenue. For row 15942, about $23.9M is probably fees for unpaid parking tickets, an inference from the parking tags note (PDF p. 20).
- **The Exhibition Place pair,** $969,110 (rows 14698 and 14702). It stays as published. Henrik has decided to take it out of every year in the update of all years, so say that a later version will.
- **Negative labels among the expenses,** in one table: gapping, $195.7M (266 rows), and Income Credits, $33.8M (row 5024). These are the only two.

**Reserves and outside money**

- **The Toronto Hydro dividend, $97.8M,** counted as revenue. The budget book lists it as dividend income (PDF p. 163), and the year-end variance report (PDF p. 66) says it's Hydro's. It's 5.8% of the surplus. That it's in row 15957 is an inference. The 2020 page has the wording to start from.
- **The provincial gas tax,** $91.6M, the whole of row 15951 (C33).
- **Development charges,** $45.6M (9 rows), and **Planning Act money,** $0.46M (9 rows).
- **The conservation authority:** $5.08M from Toronto Water (C18, row 14771). The file shows the authority's whole budget ($51.4M), where 2020's shows only the City's share.
- **The Toronto Atmospheric Fund** isn't in the 2019 file or in the book's total.
- **Reserve draws with restricted money,** such as the Public Realm fund ($29.3M in two programs). They stay as transfers.
- **The hotel tax:** $28.6M of the $56.8M is passed on.
- **The waste rebate,** $109.7M (row 15890), and **property tax write-offs,** $84.5M (row 15912, $1.4M above the book's two lines).
- **Street furniture advertising:** look for it, as on the other pages. Mark any statement that it's missing as an inference.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** The special levies explain the whole difference: 13,468,974 + 84,586 = 13,553,560, in thousands. Every category agrees too (PDF p. 166).
- **The Budget Committee's schedules** are $403 thousand higher than the file. Council's later changes explain it.
- **Row 15840,** $1.5M, an internal administration charge. The book spreads it over the capital and debt lines, so both are slightly higher there.
- **Parking tags as a whole,** in a table like the other pages'. 2019 has a budget note for it, `backgroundfile-129943`. Say whether it shows staff's figures or Council's.
- **The City's 2019 labels,** quoted as the City wrote them.
- **The City's current file is the same as ours,** checked on 2026-12-20.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2019 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: 1% of the surplus is $16.9M, and the items under it need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages. This address worked on 2026-12-20: <https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/2c90a5d3-5598-4c02-abf2-169456c8f1f1/resource/27bc496e-1507-4d2e-b9f8-4392b1d44b5c/download/approved-operating-budget-summary-2019.xlsx>. Don't send automated requests to `secure.toronto.ca`, which refuses them. Link to it, and say in the Report that those links weren't checked.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained. All eight years are now restated.
- **`CLAUDE.md`:** the status line, the `docs/` and `output/` years, and the known problem on budget book totals. 2019 is now explained, so every year is.
- **`notes/known-data-problems.md`:** 2019's budget book difference, its unexplained corporate rows, the Green Lane pair and `Cont - Local Boards` by year (the figures are in the pbrief-008 Planner's check).

### 4. The skill

Add the ten lessons under "What the skill should learn" in the pbrief-008 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Also add 2019's debt ratio to the list of years, with its weak point.

Correct any sentence in the skill that 2019 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2019.normalized-budget.csv`, `2019.statement.csv`, `2019.reconciliation.csv` and `2019.by-category.csv`, with the same columns as 2020. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 19,428 City rows are in the output once, with 6 journal rows after them. 2019 has no filler rows and needs no balancing entries.
- The published total is zero within a cent, and so is the balance.
- Revenues ($12,174,197,222.42), expenses ($10,482,310,610.93) and net internal transfers ($1,691,886,611.49) match `2019.expected-totals.csv` exactly.
- Every one of the City's 17 categories reconciles to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `ai-scripts/compare_rules.py` runs on 2019 and 2020. Explain what it shows.
- `.venv/bin/python ai-scripts/check_page.py 2019 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2020 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2019 spreadsheet gets its own brief after this one is reviewed.
- The combined table of all eight years, and the update of all years.
- Changes to the approved mappings. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(filled in by the session that runs this)_

## Review

_(filled in by a fresh session)_
