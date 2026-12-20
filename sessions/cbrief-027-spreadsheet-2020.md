---
title: Apply the 2020 review's follow-ups, then build the 2020 spreadsheet
status: done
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

_(session "Cbrief 027 budgetpedia", 2026-12-20)_

All three parts are done. The draft is ready for its review. It isn't listed as published, and nothing has reviewed this brief's work yet. There is nothing for Henrik to decide before the review.

**Review this exact file, and don't rebuild it:** `data/products/2020.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 14:30.

`sha256 f0a5b6c6954288a1e114f712caab1f77e1022fd6e91d5e6d1a79d04b677e9ea0`

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`), from `session_usage.py`. The session's context was summarized along the way.

  | | Working time | Replies | New input | Cache written | Cache read | Output |
  |---|---:|---:|---:|---:|---:|---:|
  | Start, 14:11 | 0 min | 2 | 158 | 27,448 | 64,114 | 541 |
  | Just before this Report, 14:36 | 25 min | 44 | 6,695 | 713,954 | 3,958,934 | 69,848 |

- **Built:**
  - **Part 1:** follow-ups 1 to 4 are on the 2020 page, and follow-up 5 is in `notes/known-data-problems.md`. The page, `README.md` and `CLAUDE.md` say that 2020 has been reviewed and that its spreadsheet is a draft. The page lists this brief's changes as not reviewed. It leaves out the dividend's shortfall, and cites the variance report only for the name Toronto Hydro. The sources supported every sentence that the brief asked for.
  - **Part 2, `scripts/export_products.py`:**
    - A year can now leave out part of a shared step or of a shared line for added rows, if its own block has a step and a line (`added`) for the rest. If not, the script stops.
    - The note on By City category now takes the category's name from the rows. The script stops if property tax, the land transfer tax and water sales aren't all in one category.
  - **Part 3:** the 2020 block in `scripts/product_notes.py`, and the draft. The words for `TRANSFERS`, internal charges and J03 are 2020's own. The shared ones didn't change.

- **Check results:**
  - **Part 1: pass.** `check_page.py 2020`: 413 passed, 0 failed, 395 not checked. I didn't use `--web`, so 12 web addresses are among those not checked. `normalize_year.py 2020`, run in a scratch copy, gave four files identical to the ones in `output/`. No sentence in the three files still says that 2020 hasn't been reviewed.
  - **Figures: pass.** The script matched 17,788 rows and 249 totals with `output/`. A separate throwaway script read the finished file. All 17,788 rows have the same amount, to the cent, and the same labels and codes as `output/`.

    | | Result | Expected |
    |---|---:|---:|
    | Rows | 17,788 (17,779 + 9) | 17,788 (17,779 + 9) |
    | Revenues | 12,446,981,011.64 | 12,446,981,011.64 |
    | Expenses | 10,625,704,968.95 | 10,625,704,968.95 |
    | Operating surplus | 1,821,276,042.69 | 1,821,276,042.69 |
    | Net internal transfers | 1,821,276,042.69 | 1,821,276,042.69 |
    | Balance | 0.00 | 0.00 |

  - **Rules sheet: pass.** Added up from the Rows sheet. Every code's row count and dollars match its line on the Rules sheet:

    | Block | Codes | Rows | Dollars |
    |---|---:|---:|---:|
    | Change rule | 32 | 17,788 | 0.00 |
    | Group rule | 34 | 17,292 | −1,821,276,042.69 |
    | Transfers, with no group rule | – | 496 | 1,821,276,042.69 |

  - **Amounts in the notes: pass.** The others are worked out from `output/`. These are typed, because they come from a document. I found each one on its page, except where the table says otherwise:

    | Amount | Source |
    |---|---|
    | $76.9M requested and $6.3M regional, for refugees | budget book, PDF p. 199 |
    | $125.5M of interest, $105.0M of dividend income, $27.9M of casino revenue | budget book, PDF p. 106 |
    | $25.1M of parking tag fees | worked out: the book's parking tag revenue (PDF p. 106) less the fines in row 5115 |
    | $366.9M of sinking fund levies | budget book, PDF p. 100 |
    | $368M of principal taken out of the budget | 2020 financial report, PDF p. 95 |
    | $402M of principal repaid, with the agencies (60% of the row, worked out) | 2020 financial report, PDF p. 81 |
    | $22M of property tax paid by the Parking Authority | 2020 financial report, PDF p. 76 |
    | $78.0M for repairs at Toronto Community Housing | shelter program's budget notes, PDF pp. 15 and 27 |
    | $2.773M of capital money left over | agenda item 2020.EX13.2, PDF pp. 5, 20 and 23: $1.070M, $0.858M and $0.845M |
    | $251.0M, Toronto Community Housing's subsidy | budget book, PDF p. 103 |
    | $12.2M between services and salaries | worked out: $5,785,299 thousand of salaries in the book (PDF p. 109) less $5,773,099 thousand in the detailed budget, as on the page |
    | $79.1M, the restricted reserve draws | the page's table adds up to it. I didn't look up its eight amounts in the reserve forecast again |

  - **Formulas: pass.** There are 469 formulas outside Rows, and no cell shows an error. Five figures on Open items are typed, in blue, with a note.
  - **Images: pass.** I looked at every sheet, every page of Rules and Open items, and the first and last pages of Rows. That was on the first build. It showed the two problems under "Also found", which I fixed. On the final file I looked again at pages 1, 2, 3, 5, 6, 10 and 14, which include both fixes. Nothing is cut off, apart from the long labels on the Rows sheet. The Statement sheet shows nominal figures, the statement base, revision 1, the date and time, and the credit.
  - **Other years: pass.** The next revisions of 2021 to 2026, built in scratch copies with the old scripts and the new ones, with a made-up list of changes. Nothing differs except the time. The files also list their page styles in a different order, with the same contents.

    | Year | Cells compared | Differ |
    |---|---:|---:|
    | 2021 | 236,870 | 0 |
    | 2022 | 271,129 | 0 |
    | 2023 | 276,949 | 0 |
    | 2024 | 255,679 | 0 |
    | 2025 | 282,748 | 0 |
    | 2026 | 248,158 | 0 |

  - **Published files: pass.** All seven match `revisions.csv`, and all 329 files in `data/MANIFEST.sha256` match. Nothing changed in `mappings/`, `output/`, `working/` or the rest of `data/`.
  - **Break tests,** in scratch copies. The script stopped 12 of 13, and wrote nothing for those:

    | Test | Stopped? |
    |---|---|
    | A filter that matches nothing | Yes |
    | A typed amount | Yes |
    | A wrong checksum in `revisions.csv` | Yes |
    | 2020 without its words for C30 | Yes |
    | Words for J01 in 2020 | Yes |
    | J01 not left out in 2020 | Yes |
    | **2020 without its words for J03** | **No** |
    | 2020 without its step for J03 | Yes |
    | 2020 without its line for J03's added rows | Yes |
    | 2020 without its words for internal charges | Yes |
    | 2022 without the shared words for J01 | Yes |
    | 2022 leaving out J01 without a step of its own | Yes |
    | Taxes and water sales in two City categories | Yes |

    **The one it didn't stop:** without 2020's own words for J03, the Rules sheet falls back on the shared ones, which say that the City's file leaves the Parking Authority's surplus out. In 2020 that is false. The script can tell that words are missing, but not that they are wrong for the year. The draft has the right words.

- **The brief was wrong about, or left out:** a fifth shared sentence didn't fit 2020. It's the note on By City category, under "Also found". The rest of the brief matched the files.

- **Also found, and fixed in the draft:**
  - The note on By City category named the category "Other Revenue". In 2020 the City calls it "Sundry and Other Revenues".
  - The note for Federal support on the Statement sheet was cut off. It's shorter now.

- **Left out or unfinished:** nothing from the brief. The page has no link to the spreadsheet, as the brief asks.

- **Decisions needed from Henrik:** none before the review.

- **For the skill:** added to `prepare-budget-year`. Read the sentences inside `export_products.py` too, take the City's names from the year's rows, and don't count on the script to notice shared words that are wrong for a year.

## Review

_(fresh session, Claude Opus 5.5, 2026-12-20)_

**Result:** the work is sound, and all three parts are done. I found no wrong figure, quote, page number or row count. Nothing reaches the 1% line of rule 8. One note on Open items gives a what-if that is about $2M off its own source figure (follow-up 1). One promise in the script's comments isn't kept (follow-up 2). Neither changes a figure. I fixed nothing.

**The file I reviewed:** `data/products/2020.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 14:30. It was unchanged when I finished:

`sha256 f0a5b6c6954288a1e114f712caab1f77e1022fd6e91d5e6d1a79d04b677e9ea0`

**What I checked,** with my own code, reading the spreadsheet file directly:

- **Dropped rows and double counting: none.** The City's `open data` sheet has 17,779 rows, which add up to 0.00. The Rows sheet has each of them once, with the same labels, character for character, and the same amounts, and the 9 added rows. Every row matches `output/2020.normalized-budget.csv`.
- **Totals: pass.** 169 totals shown outside Rows match my own sums, with no difference.

  | | Spreadsheet, and my own sums |
  |---|---:|
  | Rows | 17,788 (17,779 + 9) |
  | Revenues | 12,446,981,011.64 |
  | Expenses | 10,625,704,968.95 |
  | Operating surplus | 1,821,276,042.69 |
  | Net internal transfers | 1,821,276,042.69 |

- **The bridge from the City's figures: pass.** All 16 steps on "From City to normalized" recompute from the rows.
- **Formulas: pass.** No cell shows an error. The only typed numbers outside Rows are the five in blue on Open items (76.9, 105, 79.1, 251 and 12.2), and the zero in D8 of "From City to normalized".
- **The notes: pass, except follow-up 1.** I recomputed every amount that comes from the rows, among them $302.3M of vague outsourcing, $142.7M of corporate pay, the $181.1M of reserve draws not matched, the $1.2M of internal charges that don't cancel, $1.7M of capital money, and both what-ifs (federal money: 12,370.1 and 1,744.4; the dividend: 12,342.0 and 1,716.3).
- **The typed amounts: pass.** I found each one on its PDF page: the budget book (pp. 52, 100, 103, 104, 106, 109, 199, 304, 344 and 625), the 2020 financial report (pp. 76, 81 and 95), the shelter notes (pp. 15 and 27), the agenda item (pp. 5, 20 and 23), and the variance report (pp. 22, 57 and 61). I added up the eight restricted reserve draws from the reserve forecast, which the Report hadn't: they come to $79.05M, so $79.1M is right. The book's $5,785,299 thousand of salaries, less $5,773,099 thousand in the detailed budget without the fee-funded programs, the levies and the Toronto Atmospheric Fund, gives the $12.2M.
- **The Rules sheet: pass.** Every code's row count and dollars match my sums. I compared its words for 18 codes with the full reasons in `mappings/`, and they agree.
- **Part 1, the page and the notes: pass.** The new sentences agree with their sources. Row 5120 is $232,561,199.47, and the book's two lines are $125,533 and $105,000 thousand, so the gap is $2.0M. The variance report ties the dividend to "lower Toronto Hydro earnings in 2019" (PDF p. 61). Rows 11006 and 11010 are $2,500,000.00 each, and row 5086 is $31,500,000.00, the same as the sick leave draw on p. 7 of the reserve forecast. `check_page.py 2020` gives 413 passed, 0 failed, 395 not checked, as the Report says.
- **Nothing else moved: pass.** The commit changed nothing in `mappings/`, `output/` or `working/`, and added only the draft to `data/`. In a scratch copy, `normalize_year.py 2020` gives the same four files.
- **A scratch rebuild of the 2020 spreadsheet** differs from the draft in one cell: the time.
- **The other years, in scratch copies: pass.** I built 2021 to 2026 with the scripts from before and after this brief. Only the time differs.
- **Published files: pass.** All seven match `revisions.csv`. All 329 files in `data/MANIFEST.sha256` match.
- **Layout: pass.** I looked at pages 1, 2, 6 to 10, 14 and 187 of a PDF made from the draft. Nothing is cut off, apart from the long labels on Rows. The 9 added rows are highlighted at the end. The footer says "draft".
- **Break tests,** in scratch copies. The script stopped 11 of 12, and wrote nothing for those. Publishing behaved as it should in all four tests.

  | Area | What I broke | Stopped? |
  |---|---|---|
  | 2020's own block | No step for J03. No line for J03's added rows. Nothing left out. No words for internal charges. No words for C31. C31 taken out of `not_steps` | Yes |
  | 2020's own block | **J03 added to `leave_out`** | **No** (follow-up 2) |
  | Amounts | A typed amount in a note. $1 changed in an output row. An output row removed | Yes |
  | City categories | A property tax row moved to another category | Yes |
  | Published files | One changed | Yes |
  | `--published` | A wrong checksum. A changed file with its own checksum. No checksum | Refused |

  In a scratch copy, `--published` with the checksum above works.

**Not checked**

- whether each approved rule is the right judgement. I checked only that it was applied as approved.
- how the file looks in Excel or Google Sheets. I used LibreOffice.
- pages 3 to 5, 11 to 13 and 15 as images, and the Rows pages between the first and last. I read all of their cells.
- links to outside web sites

**Problems and follow-ups**

1. **The what-if for the interest share is about $2M off.** On Open items: "$402M ... That is 60% of the row. The surplus would then be about $33M higher." $402M is 60.3% of row 214 ($666.7M). The interest would then be $264.7M, and the surplus $35.3M higher. The $33M comes from the rounded 60%, not from the $402M (`scripts/product_notes.py`, lines 1384 to 1386). That is 0.1% of the surplus, so rule 8 doesn't require a fix. *Suggested fix:* work the what-if out from the $402M, or say "about 60%" and "about $33M to $35M". Rebuild before publishing. The check on the new file can be short: compare it with this one, cell by cell. Only that note and the time should differ.
2. **Leaving out a code that the year has doesn't always stop the script.** The comments in `export_products.py` (line 39) and `product_notes.py` (lines 43 and 44) say that it does. With J03 added to 2020's `leave_out`, the build went ahead and made the same file. 2020's own words, step and line for J03 override the leave-out. The draft is right, and this predates the brief. *Suggested fix,* when the script is next changed: stop if a left-out code is in the year's rows, whatever the year's own block has.
3. **Wording that this review and publishing put out of date.** *Suggested fix:* change it in the publishing step.
   - The 2020 page, under "Who has checked it": "they haven't been reviewed yet" (line 547), and "There is no published spreadsheet for 2020 yet" (line 555).
   - `CLAUDE.md`: the Status line ("cbrief-001 to cbrief-026", and the 2020 draft). `README.md`: the Status line.

**Question for Henrik**

1. **Correct follow-up 1, then publish the 2020 spreadsheet?** *Recommendation:* yes. No figure changes, and it avoids publishing a note that we know doesn't follow from its own source. The file reviewed here could also be published as it is, because its figures are right and the difference is far below the 1% line.

**What the skill should learn**

- **When a note rounds a typed figure to a share, work the what-if out from the typed figure, not from the rounded share.** Otherwise two numbers in one sentence don't agree.
- **Break-test every stop that the script's comments promise,** not only the ones that the brief asks for. A comment can promise a stop that the code doesn't make.

**Usage:** `session_usage.py` just before writing this: 14:38 to 14:49, working time 11 min, 30 replies, new input 3,757, cache written 536,456, cache read 2,567,464, output 30,755. At the start: 1 reply, new input 2, cache written 18,031, cache read 23,036, output 262. No subagents were used. The session's context was summarized along the way.

## After the Review

_(2026-12-20, planner session)_

Henrik approved correcting the wording and publishing the file.

- **Follow-up 1:** done in `scripts/product_notes.py`. The note now gives 60.3% and works the what-if out from the $402M: $35.3M. The file was rebuilt at 14:50. Compared with the reviewed file, two cells differ: that note and the time. Formulas, formatting and page layout are the same.
- **Published:** the rebuilt file, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1c9-mdBgI0EcMXdwZaIeiLbhXbCnIdfZHxhWnjreIZK0/edit) and an [.ods file](https://drive.google.com/file/d/18SLXZsFV550hvQh9eTohD_UWdrO2jMoF/view). The public .ods has the same checksum as ours, `7bb0f58088fea23440f57989f9999b45103d632f4ca7c3073d6e48f965e733fc`. It's listed in `data/products/revisions.csv`.
- **Follow-up 2:** added to the update of all years in `sessions/agenda.md`.
- **Follow-up 3:** done on the 2020 page, which now links to the spreadsheet. `README.md` and `CLAUDE.md` wait for [cbrief-028](cbrief-028-restate-2019.md) to finish, because it changes the same files. The review's two lessons for the skill wait too.
