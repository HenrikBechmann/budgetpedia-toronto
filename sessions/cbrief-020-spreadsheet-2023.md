---
title: Correct what the pages say about the Exhibition Place grant, then build the 2023 spreadsheet
status: queued
written: 2026-12-19
written_at: cc9a73a
depends_on: cbrief-019, with its Review
---

# cbrief-020: Correct the Exhibition Place wording, then build the 2023 spreadsheet

## Brief

**Goal:** the four pages say what the City's notes really show about the $969,110 grant, and a draft of the first 2023 spreadsheet is ready for review. Do part 1 first, because the spreadsheet's notes repeat the 2023 page. No figure, label, rule or group changes.

**Inputs**

- The Review in [cbrief-019](cbrief-019-review-fixes-2023.md), which has the evidence and suggested wording for part 1
- `docs/2023-budget-restated.md`, with the sources it cites, and the pages for 2024, 2025 and 2026
- `output/2023.*.csv` and the approved `mappings/2023.*.csv`
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2024 block is the closest model
- `data/products/revisions.csv`
- The Reports and Reviews of [cbrief-016](cbrief-016-spreadsheet-2024.md) and [cbrief-017](cbrief-017-correct-2024-notes.md), which built and corrected the 2024 spreadsheet

**Approval**

- The 2023 mappings were approved on 2026-12-19 ([pbrief-004](pbrief-004-plan-2023.md)).
- Henrik approved both parts of this brief on 2026-12-19, in the planner session, including the new wording for D01's reason.
- *Not approved:* listing the spreadsheet as published, or uploading it.

### Part 1: wording

Read each source yourself before writing. If one doesn't support a sentence, don't write it. Say so in the Report.

1. **The $969,110 grant.** The City's notes count it under "Sundry and Other Revenues", not under their category for City funding. The line equals our rows only with the grants included:

   | Budget | `Other Recoveries` + `Sundry Revenue` + grants | The notes, $ thousands | Source |
   |---|---:|---:|---|
   | 2022 | 17,772,458 | 17,772.5 | 2023 notes, PDF p. 11 |
   | 2023 | 18,224,747 | 18,224.7 | 2023 notes, PDF p. 11 |
   | 2025 | 17,150,153 | 17,150 | 2026 notes, PDF p. 17 |
   | 2026 | 33,448,673 | 33,449 | 2026 notes, PDF p. 17 |

   The 2026 grants are two rows, $969,110 (row 3664) and $748,749 (row 3640). We have nothing like this for 2024.
   - Correct the weak points on all four pages, `notes/known-data-problems.md` and step 4 of the skill. Give the sum as the evidence, for the years that a page covers.
   - Drop "more likely to be City money". What is left is the label, which says "municipal" in 2019 to 2024, and the matching expense. It may still be City money, but the files don't show it.
   - On the 2023 page, the reason for calling the larger pair's evidence weaker needs the same change. The list under "About these groups" says "One grant may be the City's own money": make it fit, and mention the larger row.
   - The 2025 page says that we have no 2025 notes. The 2026 notes give the 2025 budget, so say that.
2. **`mappings/2023.classification.csv`, D01's reason:** replace "which may belong to the category that the program's budget notes call City funding, though they show no amount in it for 2023" with "which the program's budget notes count under Sundry and Other Revenues, not under their category for City funding". Change nothing else in the row.
3. **The $1,000,000 in the reserve contributions** (`notes/known-data-problems.md`): the list headed "2023 Mayor's Proposed" (`backgroundfile-234125`, PDF p. 1) has the same five amounts and the same total, $298,958,588. So the mayor's version doesn't explain the difference. A later change by Council still could.
4. **2026 page:** replace "So nothing in the 2026 file suggests that they are the same money" with "The 2026 file alone doesn't show a link."
5. **"Not reviewed yet" on the four pages:** move what the cbrief-019 review covered to the part that says what was reviewed. On the 2025 and 2026 pages it checked only what cbrief-019 added, not the earlier items. List this brief's changes as not reviewed yet.
6. **The skill:** add the review's lesson. When a category that we expected to hold an amount is blank, add up the table's other lines to find where the City put it.

### Part 2: the 2023 spreadsheet

Add a 2023 block to `scripts/product_notes.py`, then build `data/products/2023.pro-forma-normalized-statement.revision-1.ods`.

- **Write the words from the 2023 page,** after part 1, and check every sentence against that page and `output/`. Don't carry over a sentence from another year because it sounds right.
- **When a note cites a page for an amount,** read the rest of that page for anything that contradicts the note.
- **The reviewed-by note** has to stay true after the next review and after publishing, because a published file can't be changed.
- **These differ in 2023.** Check each one:
  - Expected COVID-19 support, $932.8M (row 5794), has a line of its own, unlike 2024 to 2026. The City hadn't secured it, and received $109.9M. Make it easy to see, with what the surplus would be without it ($1,190.5M).
  - Debt interest is estimated at 41% of debt charges. The support includes the City's own interest of $333M in 2023.
  - Row 5754, $173.5M, stays a transfer. The City's list explains it.
  - Provincial gas tax, $91.6M of row 5780, is counted as provincial money. The other $878,400 stays a draw.
  - Development charges ($80.3M, 6 rows) and Planning Act money ($2.2M, 14 rows) count as revenue.
  - Toronto Community Housing: the yearly subsidy and the two one-time payments are explained on the page.
  - The total compared with the budget book: the special levies and the Toronto Atmospheric Fund explain the difference.
  - Both Exhibition Place pairs, as the page now describes them.
  - Labels are written as the City wrote them in 2023. Many differ from 2024's, so a filter copied from the 2024 block may match nothing. The script should stop when a filter matches no rows. Test that it does.
- **No link from the page yet.** The planner adds it after Henrik publishes the file.

**Output:** the draft spreadsheet, the two scripts, the files named in part 1, and this brief's Report with the draft's sha256. Nothing in `output/`, `working/` or the rest of `data/`. Don't rebuild the file once the Report gives its checksum.

**Checks**

- **Part 1:** a script recomputes the four sums from `working/`. `normalize_year.py 2023` leaves every file in `output/` unchanged. D01's reason is the only change in `mappings/`. No sentence still says that the notes call the grant City funding.
- **Figures:** the script's own comparison with `output/` passes, and a separate throwaway script agrees. Expected: 20,137 rows (20,127 of the City's and 10 added), revenues $15,009,835,734.93, expenses $12,886,607,251.91, operating surplus $2,123,228,483.02. Net internal transfers are 3 cents less.
- **Amounts in the notes:** each is worked out from `output/`, or is listed with its PDF page.
- **Formulas and images:** the totals are formulas, and no cell shows an error. Look at every sheet, and at the first and last pages of Rows. No text is cut off. The sheets show that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Other years:** build the next revisions of 2024, 2025 and 2026 in a scratch copy only. No figure may change from the published files.
- **Published files:** all four still match `revisions.csv`, and `data/MANIFEST.sha256` passes.
- **Break tests, in a scratch copy:** a filter that matches nothing, a typed amount, a wrong checksum, and an edited draft with its own checksum. Say which ones the script stops.

**Out of scope:** uploading, listing the file as published, new revisions for other years, and changing how any row is treated. Leave `agenda.md` to the planner.

**Done when:** both parts are in, every check is reported with its numbers, and the Report gives the draft's sha256. Then it needs a review in a fresh session, of that exact file.

## Report

## Review

_(added by a fresh session)_
