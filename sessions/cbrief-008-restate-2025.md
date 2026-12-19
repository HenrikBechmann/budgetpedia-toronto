---
title: Build the 2025 normalized budget and its page
status: done
written: 2026-12-19
written_at: 0e2dd9a
depends_on: pbrief-002, approved 2026-12-19
---

# cbrief-008: Build the 2025 normalized budget and its page

## Brief

**Goal:** 2025 has the same files in `output/` as 2026, and its own page for outside readers. The two fixes left over from the cbrief-007 review are also made. No 2026 figure changes.

**Inputs**
- `mappings/2025.*.csv`, all six approved files
- `sessions/pbrief-002-test-skill-on-2025.md`: the Approval section for the decisions, and the Report for the evidence. The Report's figures are the proposed ones, so take every figure from `output/` instead.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2026-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- The Review section of `cbrief-007-review-fixes-2026.md`
- The 2025 PDFs in `data/`, and `2024.9515-2024-City-of-Toronto-Financial-Report.pdf`

**Approval:** Henrik approved the 2025 mappings on 2026-12-19, as recorded in pbrief-002. Henrik agreed the same day that the two review fixes go in this brief.

### 1. Script checks

Make `scripts/normalize_year.py` stop, with nothing written, when:

- the lines of a journal entry aren't numbered 1, 2, 3 and so on, each once
- a status has a second date that is earlier than its first

Test each with bad inputs in a scratch copy. Then confirm that 2026 still gives the same `output/` files, byte for byte.

### 2. The 2025 output

Run `.venv/bin/python scripts/normalize_year.py 2025`. It must match the three files that the planner worked out separately: `2025.expected-totals.csv`, `2025.expected-classification.csv` and `2025.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 3. The 2025 page

Write `docs/2025-budget-restated.md`, following step 8 of the skill. Say near the top that the dollars are nominal, which means not adjusted for inflation. Take the 2026 page's structure, not its wording: check every sentence against 2025.

It must disclose all of these:

- **Debt interest is an estimate** of 43%. Give the three pieces of evidence: the $552M of principal that the 2025 report takes out (PDF p. 12), what the City paid (p. 58), and the 40% in the previous year's schedule (2024 report, PDF p. 60). Show what changes at 40%. Say that 2026 uses its previous year's schedule, because the 2026 report isn't out, so the two years' methods differ.
- **Capital recoveries,** $308.6M (C20). The City lists them as revenue. We lower direct service costs with them, as the City itself does in 2026. Show both totals without this change.
- **Two unexplained corporate amounts,** $7.5M and $5.9M (C16 and C22). We lower expenses with them. The files don't say what they are for. If they are revenue instead, revenues and expenses both rise by $13.4M and the surplus stays the same.
- **Row 7082,** $34.0M. It is labelled "Other Recoveries" and lowers revenue. The files don't say why.
- **The conservation authority,** $5.9M (C18): the evidence, and the $17,228.65 difference.
- **The provincial gas tax** (J05): that its place in row 7068 is an inference.
- **Development charges and Planning Act money** (C17, C19), including the Planning Act mismatch with the book, and the positive row that cancels a grant.
- **Restricted reserve funds that no row names:** the list in question 7 of pbrief-002. They stay transfers.
- **The $25.0M to local boards and agencies** (row 7067), and the dividend in investment income (R13). Both links to Toronto Hydro are inferences. The dividend and interest lines in the book come to about $2.1M more than the row.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing, and the sundry items in all other revenue.
- **Negative labels among the expenses,** in one table, with the ones the files don't explain.
- **How the detailed budget differs from the budget book:** the special levies, and the gas tax.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2025 with 2026 line by line. Comparisons come later, after the baseline. The page may say where the two years' methods or the City's labels differ.

In "Check it yourself", tell readers that our copy of the 2025 detailed budget was identical to the City's download on 2026-12-19.

### 4. The 2026 page

- Add one sentence on row 6029. It is the only negative expense row in Non-Program Expenditures, so at least $8.2M of the book's −$22.0M line must be netted inside rows that are positive overall.
- Say near the top that the dollars are nominal, as on the 2025 page.
- Replace the paragraph in "Who has checked it" that says the sixth review's two suggestions haven't been acted on. Say what was done, and that it hasn't been reviewed.

### 5. Pointers

Update the README (status, start here) and `CLAUDE.md` (status) to include the 2025 page.

**Output:** `output/2025.normalized-budget.csv`, `2025.statement.csv`, `2025.reconciliation.csv` and `2025.by-category.csv`, with the same columns as 2026. Also the two pages, the script, the README and `CLAUDE.md`.

**Checks**
- All 20,552 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,142,211,259.53, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2025.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- Every figure on the 2025 page is found in `output/`, the workbook or the cited PDF page.
- The 2026 output files are unchanged.

**Out of scope**
- The formatted spreadsheets, for either year ([cbrief-009](cbrief-009-spreadsheet-revisions.md)), and anything on Google Drive.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- Other years, and comparisons between years.

**Done when:** the four output files and the page exist, every check above is reported, both script checks reject their bad inputs, and the queue and Report are updated.

## Report

- **Model and usage:** Claude Opus 5.5, 2026-12-19, in the session that ran pbrief-002. No `/usage` reading was taken. From `ai-scripts/session_usage.py`, shortly before this Report: 24 replies, 3,587 new input tokens, 310,666 written to cache, 2,685,775 read from cache, 54,224 output, 11 minutes of working time. The session's context was summarized once along the way.
- **Built:**
  - **Script:** two checks in `normalize_year.py`. The lines of every journal entry are numbered 1, 2, 3 and so on, in that order. The dates in a status are in order.
  - **Output:** the four `output/2025.*` files.
  - **Page:** `docs/2025-budget-restated.md`.
  - **2026 page:** the row 6029 sentence, the nominal dollars, the paragraph on the sixth review, and the two checks in the list of what stops the script.
  - **Pointers:** `README.md` and the status line in `CLAUDE.md`.
- **Check results:**
  - **Rows:** all 20,552 City rows, once each, with 10 journal rows after them. My own comparison with the workbook found no difference in labels or amounts, and `ai-scripts/check_rows.py` agrees.
  - **Totals:** published −1,142,211,259.53; balance 0.13. Revenues 16,973,556,236.75, expenses 15,156,337,886.99 and net internal transfers 1,817,218,349.89 match the expected totals to the cent.
  - **Script:** all 82 checks pass for 2025. J01 to J03 bring Water, Solid Waste and Parking to 0.00. J04 and J05 net to 0.00. Internal charges net to 0.03. All 16 City categories reconcile to the cent.
  - **Budget book, to the nearest thousand:** the total, the three surpluses, net debt charges, federal, provincial and reserve draws, as in the page's table. Also gross spending and revenue for Capital & Corporate Financing, Non-Program Expenditures, Non-Program Revenues, the community centres, the arenas and the three rate programs (PDF pp. 105 and 107). Also equipment, materials, service and rent, contributions to capital, transfers from capital and the rate programs' total (p. 110).
  - **Categories that differ from the book's p. 110, and why:** contributions to reserves (1,292,502 against 868,046) by the special levies, 424,456. Provincial subsidies and reserve draws by the gas tax, 91,600. User fees by the licences and permits that the book lists separately, 162,109.
  - **2026:** the script passes all 77 checks, and the four output files are identical to before, byte for byte. Every file in `data/` matches its checksum.
  - **Break tests, each in a scratch copy, for both years:** rejected with nothing written were line numbers repeated, blank, skipped, starting at 0 or 2, written "02" or "x", or out of order; a second date earlier than the first in a journal entry, a rule and an expected total; a second date in the future; an impossible date; and "proposed". Accepted were an untouched copy, two dates in order and the same date twice. The old script accepted the blank line number and the reversed dates.
  - **Page figures:** a script recomputed the figures from `output/` and the workbook, and looked up 55 figures and quotes on the PDF pages cited. The numbers it couldn't match by itself I traced by hand. This caught three mistakes, now fixed: what row 119 is, a transit total without Wheel-Trans, and salaries before vacancy adjustments. The links within the repository work. I opened only one web link, the 2024 notes.
- **What the brief got wrong:** nothing that changes a result. The files add two things:
  - **A fourth piece of evidence on interest.** The budget book's chart (PDF p. 64) reads by eye as about 42%.
  - **The conservation authority difference has a likely origin.** The planner session found it, and I checked it. In 2024 the authority's revenue rose by 2.5% and Toronto Water's payment by 2.2%, from the same 2023 figure. Both rates are in the authority's 2024 budget notes (PDF p. 9). The page gives the arithmetic as fact and the cause as an inference.
- **Choices I made:**
  - The 2025 page sends readers to the 2026 page for the full list of what stops the script, so that there is one list to keep up to date.
  - It includes the conservation authority's 2024 notes as a source, although the PDF isn't in `data/`. I read a copy in the scratch folder.
- **Left out, and why:** the formatted spreadsheets and Google Drive (cbrief-009), changes to mappings, and comparisons between years.
- **Decisions still needed from Henrik:** none from this brief. The reason text of rule C18 says that the files don't explain the difference. The planner is asking Henrik about that wording and about adding the 2024 notes to `data/`. No mapping looks wrong.
- **What the skill should learn** (not added yet):
  - When two rows for the same money differ, compare both with earlier years. A gap that grows at a steady rate has a starting year, and that year's budget notes may show why.
  - Don't reuse a sentence about direction from another year's page. Reserves go up in 2025 and down in 2026.
  - Read a row's category before saying what it is. The book shows a revenue, but the row may be a recovery between divisions (row 119).
  - When a total is quoted for an organization with several programs, such as the TTC and Wheel-Trans, include them all or say which.
  - Check the page's figures by script after writing it, not only the figures collected beforehand.

## Review

_(added by a fresh session)_
