---
title: Apply the 2020 review's follow-ups, then build the 2020 spreadsheet
status: queued
written: 2026-12-20
written_at: 335a25a
depends_on: cbrief-026, with its Review
---

# cbrief-027: Apply the 2020 review's follow-ups, then build the 2020 spreadsheet

## Brief

**Goal:** the 2020 page discloses the dividend inside investment income and says that it has been reviewed. A draft of the first 2020 spreadsheet is ready for review. Do the parts in order, because the spreadsheet's notes repeat the page. No figure, label, rule or group changes.

**Inputs**

- The Review in [cbrief-026](cbrief-026-restate-2020.md), with the evidence for part 1
- `docs/2020-budget-restated.md`, with the sources it cites
- `output/2020.*.csv` and the approved `mappings/2020.*.csv`
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2021 block is the closest model, and the notes at the top of `product_notes.py` explain what a year can change
- `data/products/revisions.csv`
- The Report and Review of [cbrief-025](cbrief-025-spreadsheet-2021.md), which built the 2021 spreadsheet

**Approval** (Henrik, 2026-12-20, in the Budgetpedia Agenda session)

- The 2020 mappings ([pbrief-007](pbrief-007-plan-2020.md), Approval section).
- All of the cbrief-026 Review's follow-ups, 1 to 5. They go in before the spreadsheet is built.
- The Exhibition Place pair ($969,110, rows 3501 and 3507) will be taken out of revenues and expenses **in every year, in the later update of all years.** Don't take it out here. It stays as published and disclosed.
- *Not approved:* any change in `mappings/`, listing the spreadsheet as published, or uploading it.

### Part 1: the page

Read each source yourself before writing. If one doesn't support a sentence, don't write it. Say so in the Report.

1. **Investment income includes a dividend** (follow-up 1). Add a bullet under "About these groups", and a line in "Estimates and open items" with the figures if the dividend were internal. Row 5120 is $232.6M. The budget book has $125.5M of interest and investment earnings and $105.0M of dividend income (PDF p. 106). That the whole dividend comes from Toronto Hydro, and is in row 5120, is an inference.
   - **If you mention the shortfall, show that the variance report disagrees with itself.** Its tables have 12,360 thousand (PDF pp. 22 and 57), and its text says $9.3 million (PDF p. 61). The page can leave the shortfall out. It can still cite the text for the name Toronto Hydro.
   - Fit it with the line near 440 about "the book's two lines", so that the page doesn't explain the same thing twice.
2. **The `Sick Pay` row,** 5086, $31.5M (follow-up 2). The same amount was planned as a draw on the Sick Leave Reserve Fund (reserve forecast, PDF p. 7). Mark the link as an inference.
3. **The refugee money in row 9800** (follow-up 3). The book has another $6.3M for the regional refugee response (PDF p. 199). With the $76.9M, that is $83.2M, against $83.6M in the row. Only the $76.9M is described as a request. Keep the $6.3M apart from it.
4. **The `Tax Levy` in row 5097,** $4.6M (follow-up 4). The book has 4,616 thousand as both a cost and a revenue, for tax rebates to registered charities (PDF pp. 104 and 106).
5. **The Solid Waste pair** (follow-up 5). Add a line to `notes/known-data-problems.md`, not to the page: rows 11006 and 11010, $2.5M each.
6. **Say that 2020 has been reviewed:** at the top of the page, under "Who has checked it", and in the Status lines of `README.md` and `CLAUDE.md`. Use the 2021 page's wording as the model. Take what was and wasn't checked from the cbrief-026 Review. List this brief's own changes as not reviewed yet, and say that the 2020 spreadsheet is a draft, not published yet.
   - Henrik opened the link to agenda item 2020.EX13.2 on 2026-12-20, and it opens the right item.
   - Both files also mention other years. Change only what is about 2020. [pbrief-008](pbrief-008-plan-2019.md), on 2019, may still be running.

### Part 2: the scripts

Change them only where 2020 needs it. The script must still stop when a code in the rows has no words, or when words are left for a code that the year doesn't have.

| What's shared now | Why 2020 doesn't fit |
|---|---|
| One step, and one line in `ADDED`, cover J01, J02 and J03. A step has to be left out whole | 2020 has J03, J04 and J05, but not J01 or J02. Water's and Waste's money is already in the City's file |
| The words for J03 say that the City's file leaves the Parking Authority's surplus out | In 2020 the file has it, as one expense row (14758). J03 splits that row into the dividend and the Authority's own capital |
| `TRANSFERS` says that To capital includes the Water and Waste surpluses | In 2020, as in 2021, that money is in contributions to reserves, as the City labels it |
| `DIVISIONS` says that charges and recoveries come to zero | In 2020 the difference is −$1,161,032.56. It needs a line and words of its own (`internal_charges`) |

- **The parking dividend does come to zero in 2020.** The words for it in 2021 don't apply.
- **Codes in 2020 and not in 2021:** C30 (the Parking Authority's surplus row), C31 (the requested refugee money, which changes nothing and so isn't a step) and E15 (row 10217). 2020 doesn't have C23, C26, E12 or R22. Take the words from `mappings/2020.*.csv`.
- **Codes in both years can mean something different.** Read every shared and copied reason against the 2020 mappings, above all C07, C10, C14, C22, C25, C27, C28 and C29.

### Part 3: the 2020 spreadsheet

Add a 2020 block to `scripts/product_notes.py`, then build `data/products/2020.pro-forma-normalized-statement.revision-1.ods`.

- **Write the words from the 2020 page,** after part 1, and check every sentence against that page and `output/`. Don't carry over a sentence from another year because it sounds right.
- **When a note cites a page for an amount,** read the rest of that page for anything that contradicts the note.
- **Check words like "all", "only" and "none"** against the rows. The cbrief-025 review found one that was wrong.
- **The reviewed-by note** has to stay true after the next review and after publishing, because a published file can't be changed.
- **The Open items sheet** follows the page's "Estimates and open items" table, with the new line for the dividend.
- **These need care in 2020.** Check each one:
  - *This budget came before COVID-19.* It has no expected COVID-19 support, so 2021's extra line doesn't belong here.
  - *Refugee money,* $76.9M, is in federal support. The City had requested it, and the budget documents don't say that it was confirmed. Give the surplus without it, $1,744.4M, in a note.
  - *Row 10217,* $78.1M, is set against grants (E15). That it is provincial money for Toronto Community Housing repairs is probable, not certain.
  - *Toronto Water and Solid Waste,* $940.0M together (rows 15976 and 12853), follow the City's label as contributions to reserves. 2021 does the same, and 2022 doesn't. The sheet should say so.
  - *The Parking Authority's surplus,* $70.1M, splits into the $54.7M dividend and $15.4M for its own capital.
  - *Contribution from current,* row 217, is an internal transfer. The other rows labelled from and to "current" are charges between programs.
  - *Debt charges* (row 214) are split 45% interest and 55% principal, an estimate.
  - *Provincial gas tax* is $91.6M of row 5113. The other $724,700.20 stays a draw.
  - *Restricted reserve draws,* $79.1M, couldn't be matched to rows.
  - *Budget book:* the special levies ($132.2M) and the Toronto Atmospheric Fund ($5.6M) explain the whole difference. The $12.2M between services and salaries stays unexplained, and doesn't change the total.

**No link from the page yet.** The planner adds it after Henrik publishes the file.

**Output:** the draft spreadsheet, the two scripts, `docs/2020-budget-restated.md`, `notes/known-data-problems.md`, the Status lines of `README.md` and `CLAUDE.md`, the skill if there is a general lesson, and this brief's Report with the draft's sha256. Nothing in `mappings/`, `output/`, `working/` or the rest of `data/`. Don't rebuild the file once the Report gives its checksum.

**Checks**

- **Part 1:** `ai-scripts/check_page.py 2020` has no failures. It had none in the cbrief-026 Review. No sentence in the three files still says that 2020 hasn't been reviewed. `normalize_year.py 2020`, in a scratch copy, gives the same files as `output/`, apart from the production date.
- **Figures:** the script's own comparison with `output/` passes, and a separate throwaway script agrees. Expected: 17,788 rows (17,779 of the City's and 9 added), revenues $12,446,981,011.64, expenses $10,625,704,968.95, operating surplus and net internal transfers both $1,821,276,042.69. The balance is zero.
- **Rules sheet:** the throwaway script adds up each code from the Rows sheet. Expected:

  | Block | Codes | Rows | Dollars |
  |---|---:|---:|---:|
  | Change rule | 32 (29 rules and 3 entries) | 17,788 | 0.00 |
  | Group rule | 34 | 17,292 | −1,821,276,042.69 |
  | Transfers, with no group rule | – | 496 | 1,821,276,042.69 |

- **Amounts in the notes:** each is worked out from `output/`, or is listed with its PDF page.
- **Formulas and images:** the totals are formulas, and no cell shows an error. Look at every sheet, every page of Rules and Open items, and the first and last pages of Rows. No text is cut off, apart from the long labels on the Rows sheet. The Statement sheet shows that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Other years:** build the next revisions of 2021 to 2026 in a scratch copy only, with the old scripts and the new ones, and compare them cell by cell. Nothing may differ except the time.
- **Published files:** all seven still match `revisions.csv`, and `data/MANIFEST.sha256` passes.
- **Break tests, in a scratch copy:** a filter that matches nothing, a typed amount, a wrong checksum, a 2020 rule code with no words, words for J01 in 2020, 2020 without its words for J03, 2020 without its words for internal charges, and 2022 without its words for J01. Say which ones the script stops.

**Out of scope:** uploading, listing the file as published, new revisions for other years, taking the Exhibition Place pair out, fixing the "Why" heading on the Rules sheet (it waits for the update of all years), and changing how any row is treated. Leave `agenda.md` to the planner, and the 2019 files to pbrief-008. Commit only your own files.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end.

**Done when:** all three parts are in, every check is reported with its numbers, and the Report gives the draft's sha256. Then it needs a review in a fresh session, of that exact file.

## Report

_(filled in by the session that runs this)_

## Review

_(filled in by a fresh session)_
