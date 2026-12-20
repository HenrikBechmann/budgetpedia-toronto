---
title: Build the 2019 spreadsheet
status: queued
written: 2026-12-20
written_at: 26e8644
depends_on: cbrief-028, with its Review and the corrections after it
---

# cbrief-029: Build the 2019 spreadsheet

## Brief

**Goal:** a draft of the first 2019 spreadsheet, ready for review. Its notes say what the 2019 page says. No figure, label, rule or group changes, and the page changes only if the work finds a sentence that is wrong.

**Inputs**

- `docs/2019-budget-restated.md`, with the sources it cites. Its two sentences about the budget book were corrected after the review (section "After the Review" in [cbrief-028](cbrief-028-restate-2019.md)). Use the corrected wording.
- `output/2019.*.csv` and the approved `mappings/2019.*.csv`
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2020 block is the closest model. The notes at the top of `product_notes.py` say what a year can change
- `data/products/revisions.csv`
- The Report and Review of [cbrief-027](cbrief-027-spreadsheet-2020.md), which built the 2020 spreadsheet, and the section after its Review
- The skill's step 8, `.claude/skills/prepare-budget-year/SKILL.md`, on spreadsheets

**Approval** (Henrik, 2026-12-20, in the Budgetpedia Agenda session)

- The 2019 mappings ([pbrief-008](pbrief-008-plan-2019.md), Approval section, and the C01 text correction after the build).
- Building this spreadsheet.
- *Not approved:* any change in `mappings/` or `output/`, listing the spreadsheet as published, or uploading it.

### Part 1: the scripts

Change them only where 2019 needs it. The script must still stop when a code in the rows has no words, or when words are left for a code that the year doesn't have.

- **Codes in 2019 and not in 2020:** C32 (the Green Lane recovery, set against its cost), C33 (row 15951, all of it provincial gas tax) and E16 (the group rule for the Green Lane recovery). Take the words from `mappings/2019.*.csv`.
- **Codes in 2020 and not in 2019:** C22, C27, C28, C29, E14, E15 and J05. 2019 has no J01 or J02 either.
- **The script doesn't stop yet when `leave_out` names a code that the year's rows use** (cbrief-027 review, follow-up 2; the fix waits for the update of all years). So check by hand that every code in `leave_out` for 2019 is absent from `output/2019.normalized-budget.csv`, and say so in the Report.
- **Codes in both years can mean something different.** Read every shared and copied reason against the 2019 mappings. C01, C05, C30, C31 and the debt split (J04) all have 2019 figures and sources of their own.
- **Internal charges don't come to zero in 2019.** The difference is −$33.21 (the page, "The charges between divisions"). Use a line and words of its own, as 2020 does.
- **The Parking Authority's dividend line comes to zero,** as in 2020 (2 rows).

### Part 2: the 2019 spreadsheet

Add a 2019 block to `scripts/product_notes.py`, then build `data/products/2019.pro-forma-normalized-statement.revision-1.ods`.

- **Write the words from the 2019 page,** and check every sentence against that page and `output/`. Don't carry over a sentence from another year because it sounds right.
- **When a note cites a page for an amount,** read the rest of that page for anything that contradicts the note.
- **When a note rounds a typed figure to a share,** work any what-if out from the typed figure (skill, step 8).
- **Check words like "all", "only" and "none"** against the rows.
- **The reviewed-by note** has to stay true after the next review and after publishing, because a published file can't be changed.
- **The Open items sheet** follows the page's "Estimates and open items" table.
- **These need care in 2019.** Check each one against the page:
  - *Many 2019 documents show what staff recommended,* not what Council approved. Where a note quotes one, say which it is.
  - *This budget came before COVID-19.* It has no COVID-19 line.
  - *Debt charges* (row 15841, $637.4M) are split 43% interest and 57% principal (J04), an estimate from the 2019 financial report. The weak point is that the report's summary calls the principal "including sinking fund earnings" (PDF p. 15). The page gives the what-ifs: each percentage point moves $6.4M, and with the levies alone as principal the surplus is $47.8M lower.
  - *The Green Lane pair* (rows 16452 and 16457): the $40.2M recovery is set against the cost (C32, E16). The surplus is the same either way.
  - *Refugee money,* $45.4M in row 3849, is in federal support with a flag. The City had requested it. The surplus without it is $1,646.5M.
  - *The Parking Authority's surplus,* row 18323, $66.5M, splits into the $51.7M dividend and $14.8M for its own capital (C30, J03). Its own notes give a dividend $4.8M different, which the page discloses.
  - *Provincial gas tax* is all of row 15951, $91.6M (C33). In 2020 it was part of a row.
  - *Toronto Water and Solid Waste,* $887.5M together (rows 18635 and 18302), follow the City's label as contributions to reserves, as in 2020 and 2021. From 2022 on, the files leave that money out. The sheet should say so.
  - *The dividend in investment income,* $97.8M in row 15957, probably from Toronto Hydro.
  - *`Cont - Local Boards`,* $27.7M in 26 rows, stays as revenue. Henrik will decide it for all years together.
  - *The Exhibition Place pair,* $969,110 (rows 14698 and 14702), stays as published and disclosed. It comes out in the update of all years.
  - *The Toronto and Region Conservation Authority* is in with its whole budget, $51.4M of costs.
  - *Budget book:* the special levies alone explain the difference in total. The categories agree only once the property tax and `Other Subsidies` are counted as the book counts them.

**No link from the page yet.** The planner adds it after Henrik publishes the file.

**Output:** the draft spreadsheet, the two scripts, the skill if there is a general lesson, and this brief's Report with the draft's sha256. The page only if a sentence on it is wrong, with the reason in the Report. Nothing in `mappings/`, `output/`, `working/` or the rest of `data/`. Don't rebuild the file once the Report gives its checksum.

**Checks**

- **Figures:** the script's own comparison with `output/` passes, and a separate throwaway script agrees. Expected: 19,434 rows (19,428 of the City's and 6 added), revenues $12,174,197,222.42, expenses $10,482,310,610.93, operating surplus and net internal transfers both $1,691,886,611.49. The balance is zero to the cent.
- **Rules sheet:** the throwaway script adds up each code from the Rows sheet. Expected:

  | Block | Codes | Rows | Dollars |
  |---|---:|---:|---:|
  | Change rule | 29 (27 rules and 2 entries) | 19,434 | 0.00 |
  | Group rule | 33 | 18,955 | −1,691,886,611.49 |
  | Transfers, with no group rule | – | 479 | 1,691,886,611.49 |

- **Amounts in the notes:** each is worked out from `output/`, or is listed with its PDF page.
- **Formulas and images:** the totals are formulas, and no cell shows an error. Look at every sheet, every page of Rules and Open items, and the first and last pages of Rows. No text is cut off, apart from the long labels on the Rows sheet. The Statement sheet shows that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Other years:** build the next revisions of 2020 to 2026 in a scratch copy only, with the old scripts and the new ones, and compare them cell by cell. Nothing may differ except the time.
- **Published files:** all eight still match `revisions.csv`, and `data/MANIFEST.sha256` passes.
- **Break tests, in a scratch copy:** a filter that matches nothing, a typed amount, a wrong checksum, a 2019 rule code with no words, words for J05 in 2019, 2019 without its words for J03, 2019 without its words for internal charges, and 2020 without its words for J05. Say which ones the script stops.

**Out of scope:** uploading, listing the file as published, new revisions for other years, the "Why" heading on the Rules sheet, the script's stop on a left-out code, and the other items waiting for the update of all years. Changing how any row is treated. Leave `agenda.md` to the planner. Commit only your own files.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end.

**Done when:** both parts are in, every check is reported with its numbers, and the Report gives the draft's sha256. Then it needs a review in a fresh session, of that exact file. That review should also check the two sentences corrected on the 2019 page after the cbrief-028 review, which no separate session has checked yet.
