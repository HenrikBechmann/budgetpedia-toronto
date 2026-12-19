---
title: Build the 2024 spreadsheet, and close the last gaps in the script's checks
status: queued
written: 2026-12-19
written_at: 4177e25
depends_on: pbrief-003 (approved 2026-12-19). Can run at the same time as cbrief-015 and pbrief-004
---

# cbrief-016: Build the 2024 spreadsheet, and close the last gaps in the script's checks

## Brief

**Goal:** a draft of the first 2024 spreadsheet, ready for review. The 2024 page has its two wording changes, and the spreadsheet script has the three fixes from the cbrief-010 review.

**Inputs**
- `output/2024.*.csv` and the approved `mappings/2024.*.csv`.
- `docs/2024-budget-restated.md`, with the sources it cites.
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2025 and 2026 blocks are the models for 2024.
- `data/products/revisions.csv`.
- The Reviews of [cbrief-010](cbrief-010-spreadsheet-checks.md) and [cbrief-014](cbrief-014-wording-2024.md), and the Report of [cbrief-009](cbrief-009-spreadsheet-revisions.md), which built the first two files this way.

**Approval:** the 2024 mappings were approved on 2026-12-19 (pbrief-003). Henrik approved the script fixes, the two wording changes and this brief the same day. Henrik hasn't approved publishing the file.

### 1. The script's checks (`scripts/export_products.py`)

- **The reviewed file's checksum.** `--published` takes the sha256 of the file that was reviewed, and stops if it is missing or doesn't match. Each build prints the file's sha256, so that a review can quote it.
- **Order of work.** The script's instructions say to list a revision as published before editing the wording for the next one.
- **The typed-amount check.** It should also catch "per cent", "dollars", "thousands", "millions" and "billions" where the number is a word or is missing, and "12 row". It should allow a year before "rows" ("2024 rows"), and council item numbers such as `2026.MPB38.1`. If a rule would catch ordinary wording that is already in the notes, report it and propose the narrowest rule that works.

### 2. The words (`scripts/product_notes.py`)

- **Add a 2024 block.** Write it from the 2024 page, and check every sentence against that page and `output/`. Don't carry over a 2025 or 2026 sentence because it sounds right. These differ in 2024; check each one:
  - Debt interest is estimated at 42% of debt charges.
  - Row 5218, $250.3M: expected federal money for sheltering refugee claimants. This is our inference, so the note has to say so.
  - Row 5191, $27.4M: an unexplained recovery that lowers expenses.
  - Shelter rentals (rule E12) are outsourcing. Rule E13 covers general financial expenses.
  - Outside money labelled as reserve fund draws: development charges, Planning Act money and provincial gas tax. Row 5209 holds $91.6M of gas tax and $878,400 that stays a draw.
  - The CreateTO dividend, $30.0M.
  - Recoveries from capital, −$250.2M, are in a category of their own.
- **State the two principles in the shared notes:** separate the internal transfers, and offset recoveries and discounts, with the test for an offset. Use the meaning on the explanation pages ("The idea behind it"). This also changes the words for the next 2025 and 2026 revisions, so add it to their lists of changes.

### 3. The 2024 page

- **The $250.3 million section.** Replace "Two of those budgets aren't the approved ones." with: "Most programs' budgets changed during the year, while the total stayed the same. Two of the largest changes nearly match." After the table, add: "The other large drop, $188.2 million, is in Other Corporate Expenditures. The report doesn't link it to any other change." Check both statements against the year-end report first.
- **Parking tags as a whole.** In the first bullet under the table, add: "That note's own result for 2024 is $47.7 million, the same as ours (PDF p. 3)." The note is the City's 2025 Briefing Note 9. Check the figure in its Table 4, which is a picture.
- **Who has checked it.** The cbrief-014 review has covered the later changes and the parking tags table, so "Not reviewed yet" is out of date there. Mark this brief's two changes as not reviewed yet.
- **No link to the spreadsheet yet.** The planner adds it after Henrik publishes the file.

### 4. The skill (`.claude/skills/prepare-budget-year/SKILL.md`)

Add two lessons from the cbrief-014 review, and bring any instruction for `--published` into line with section 1:
- When evidence comes from the Budget column of a year-end variance report, say how many other budgets changed, and show the largest changes that don't fit the explanation.
- When a finding corrects one year's wording, search the other years' pages and mapping reasons for the same claim.

**Output**
- `data/products/2024.pro-forma-normalized-statement.revision-1.ods`, as a draft.
- The two scripts, the 2024 page and the skill.

**Checks**
- **Figures:** the script's own comparison with `output/` passes. A separate throwaway script compares every statement line and every row too. Expected: 18,595 rows, revenues $15,427.0M, expenses $13,788.1M, operating surplus $1,638.9M.
- **Amounts in the notes:** each one is worked out from `output/`, or is listed with its PDF page.
- **Break tests, in a scratch copy:** repeat the cbrief-010 review's hand-edited drafts and its draft that was rebuilt after a review. Add a missing checksum, a wrong checksum, and each kind of typed amount from section 1. Each must stop with nothing written or listed. Then list an unchanged draft with the right checksum, which must work.
- **2025 and 2026:** build their next revisions in the scratch copy only. No figure may change from the published files. Don't leave these files in `data/products/`.
- **Published files:** all three still match `revisions.csv`. `output/`, `mappings/`, `working/` and `data/summaries/` are unchanged.
- **Images:** look at every sheet, and at the first and last pages of Rows. No text is cut off. The sheets show that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Formulas:** the totals are formulas, and no cell shows an error.

**Out of scope**
- Listing the 2024 file as published, uploading it, or editing anything on Drive. After the review, the planner asks Henrik.
- Rebuilding the 2024 file once the Report gives its checksum. The review has to be of that exact file.
- New published revisions for 2025 or 2026, the figures, the mappings and `CLAUDE.md`.
- Any file that belongs to cbrief-015 or pbrief-004.

**Done when**
- The draft is in `data/products/`, and the Report gives its sha256.
- Every check above is reported with its numbers.
- The Budgetpedia Agenda session has been told, with any questions for Henrik.

## Report

- **Model and usage:** model used, and `ai-scripts/session_usage.py` at start and end
- **Built:** with the sha256 of the 2024 draft
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **sha256 of the file reviewed:**
- **Figures recomputed from `output/` and the original files:**
- **Words checked against the page and its sources:**
- **The script's checks:**
- **Problems and follow-ups:**
