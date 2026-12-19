---
title: Build the 2024 normalized budget and its page
status: queued
written: 2026-12-19
written_at: 8692c54
depends_on: pbrief-003, approved 2026-12-19
---

# cbrief-011: Build the 2024 normalized budget and its page

## Brief

**Goal:** 2024 has the same files in `output/` as 2025 and 2026, and its own page for outside readers. No 2025 or 2026 figure changes.

**Inputs**
- `mappings/2024.*.csv`, all six approved files. The reasons and sources in them are newer than the pbrief-003 Report.
- `sessions/pbrief-003-plan-2024.md`: the Approval section for the decisions and the newer evidence, then the Report and its Follow-up.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2025-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- The 2024 PDFs in `data/`, including the seven for 2024 in `data/budget notes/`

**Approval:** Henrik approved the 2024 mappings on 2026-12-19, as recorded in pbrief-003. Henrik also said to use the detailed budget as the base: where another City document differs, it is evidence only.

### 1. The 2024 output

Run `.venv/bin/python scripts/normalize_year.py 2024`. It must match the three files that the planner worked out separately: `2024.expected-totals.csv`, `2024.expected-classification.csv` and `2024.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2024 page

Write `docs/2024-budget-restated.md`, following step 8 of the skill. Take the 2025 page's structure, not its wording: check every sentence against 2024. State both principles under "The idea behind it", as the other two pages now do.

It must disclose all of these:

- **Row 5218, $250.3M** (C21). We count it as federal support for sheltering refugee claimants. Give the evidence on both sides, and say that no page names the row. Show what changes if it is other revenue, or an offset.
- **Debt interest is an estimate** of 42% (J04), from the City's 2024 report. Show what one point changes.
- **Capital recoveries,** $250.2M (C20), listed by the City as revenue. Show both totals without this change.
- **Three unexplained corporate amounts:** $27.4M (row 5191, C07), $7.5M (C16) and $5.9M (C22). We lower expenses with them. Show what changes if they are revenue.
- **Shelter rentals,** $101.3M (E12). We count them as outsourcing, with hotel rent. The label says only rentals.
- **General financial expenses,** $40.9M (E13), almost all the TTC's.
- **The CreateTO dividend,** $30.0M (row 5216). We count it as outside revenue. Give the reason and the best case against it.
- **The provincial gas tax** (J05): that its place in row 5209 is an inference, and what the rest of the row is.
- **Development charges,** $73.9M (C17), including why they are 54% above 2025's, and the $0.8M inside row 5189 that stays a transfer.
- **Planning Act money,** $2.2M (C19), including the $1.78M that the reserve forecast puts in the Land Acquisition fund.
- **The conservation authority,** $5.7M (C18), and the $16,808.44 difference. The 2025 page already explains it.
- **Draws on reserves that name no source.** Say what rows 113, 5189 and 5210 are. List the restricted funds that no row names, with their operating draws, from the reserve forecast. They stay transfers. The forecast came with the proposed budget, so say that the approved amounts may differ.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing, and the sundry items in all other revenue.
- **Negative labels among the expenses,** in one table, with the ones the files don't explain. Include row 13447, Income Credits, −$44.0M.
- **How the detailed budget differs from the budget book:** the special levies and the gas tax. Also the two small differences nobody has explained: about $10 thousand between two categories, and $845 thousand in the tax write-offs.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2024 with other years line by line. The page may say where the years' methods or the City's labels differ.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other two pages. GitHub can't display it.

### 3. Pointers

Update the README (status, start here, and the sentence saying for which years the budget book's total is explained) and the status line in `CLAUDE.md`.

**Output:** `output/2024.normalized-budget.csv`, `2024.statement.csv`, `2024.reconciliation.csv` and `2024.by-category.csv`, with the same columns as 2025. Also the page, the README and `CLAUDE.md`.

**Checks**
- All 18,585 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,087,830,164.08, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2024.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- Every figure and quote on the page is checked by script, after the page is written, against `output/`, the workbook or the cited PDF page.
- The 2025 and 2026 output files are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, and anything on Google Drive. The 2024 spreadsheet gets its own brief after this one is reviewed.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- Other years, and comparisons between years.

**Done when:** the four output files and the page exist, every check above is reported, and the queue and Report are updated.

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
