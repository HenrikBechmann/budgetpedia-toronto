---
title: Build the 2019 spreadsheet
status: done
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

## Report

_(session "Budgetpedia cbrief run", 2026-12-20)_

Both parts are done. The draft is ready for its review. It isn't listed as published or uploaded, and nothing has reviewed this brief's work yet. There is nothing for Henrik to decide before the review.

**Review this exact file, and don't rebuild it:** `data/products/2019.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 17:05.

`sha256 638e84d7d6013e1149cc5ed25270ace21558b1738597238c905c6d60a946cf4d`

The review should also check the two sentences corrected on the 2019 page after the cbrief-028 review (section "After the Review" in [cbrief-028](cbrief-028-restate-2019.md)). No separate session has checked them yet. This session didn't change the page.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`), from `session_usage.py`. The session's context was summarized along the way.

  | | Working time | Replies | New input | Cache written | Cache read | Output |
  |---|---:|---:|---:|---:|---:|---:|
  | Start, 16:43 | 0 min | 3 | 6 | 29,761 | 106,830 | 498 |
  | Just before this Report, 17:19 | 35 min | 128 | 262 | 592,337 | 14,438,706 | 122,114 |

- **Built:**
  - **Part 1:** `scripts/export_products.py` didn't need a change. The 2019 block does what 2019 needs through the keys the script already reads. The file is the same as at 26e8644.
  - **Part 2:** a 2019 block in `scripts/product_notes.py`, and the draft. Nothing was removed or changed in the other years' blocks or the shared words.
    - It leaves out J01, J02 and J05.
    - It has its own words for C01, C05, C30, C31, C32, C33, E16, J03 and J04, for the steps, for transfers and for internal charges (−$33.21).
    - Its Open items follow the page's "Estimates and open items" table.
    - The Parking Authority's dividend line comes to zero (2 rows), as in 2020.

- **Check results:**
  - **Figures: pass.** The script matched 19,434 rows and 233 totals with `output/`. A separate throwaway script read the finished file. All 19,434 rows have the same amount, to the cent, as `output/`, and all 24 statement lines match `output/2019.statement.csv`.

    | | Result | Expected |
    |---|---:|---:|
    | Rows | 19,434 (19,428 + 6) | 19,434 (19,428 + 6) |
    | Revenues | 12,174,197,222.42 | 12,174,197,222.42 |
    | Expenses | 10,482,310,610.93 | 10,482,310,610.93 |
    | Operating surplus | 1,691,886,611.49 | 1,691,886,611.49 |
    | Net internal transfers | 1,691,886,611.49 | 1,691,886,611.49 |
    | Balance | 0.00 | 0.00 |

  - **Rules sheet: pass.** I added up each code from the Rows sheet, and every code's row count and dollars match its line on the Rules sheet:

    | Block | Codes | Rows | Dollars |
    |---|---:|---:|---:|
    | Change rule | 29 (27 rules and 2 entries, J03 and J04) | 19,434 | 0.00 |
    | Group rule | 33 | 18,955 | −1,691,886,611.49 |
    | Transfers, with no group rule | – | 479 | 1,691,886,611.49 |

  - **Left-out codes, by hand: pass.** J01, J02 and J05 don't appear anywhere in `output/2019.normalized-budget.csv`. The only journal entries in it are J03 and J04.
  - **Amounts in the notes: pass.** Every amount is either a formula over `output/` or typed with its source. I found each typed amount on its page, except where the table says otherwise:

    | Amount | Source |
    |---|---|
    | $45.4M of refugee money requested | budget book, PDF p. 109 |
    | $120,218K of interest, $97,800K of dividend income and $27,900K of casino revenue | budget book, PDF p. 163, 2019 column |
    | Parking tag fees | worked out from the book's $113,072K of parking tag revenue (PDF p. 163) |
    | $315,499,453.71 of sinking fund levies | budget book, PDF p. 100 |
    | $243,438K, Toronto Community Housing's 2019 subsidy | budget book, PDF p. 161 |
    | $365M of debt principal | 2019 financial report, PDF p. 79 |
    | $56,558K, the City's 85% share of the Parking Authority's surplus | Parking Authority's budget notes, PDF p. 35 (staff recommended) |
    | 81% (staff recommended capital plan) | Parking Authority's budget notes, PDF p. 29 (staff recommended) |
    | $83.1M of restricted reserve draws | the page's table. I found the nine funds' names in the reserve forecast (PDF pp. 14, 19, 20 and 21), but didn't look up their amounts again |

    Where a note quotes a document that shows staff's recommendation, it says so.
  - **Formulas: pass.** There are 441 formulas outside Rows, and no cell shows an error or is empty. Five figures on Open items are typed, in blue, with a note.

    | Sheet | Formulas |
    |---|---:|
    | Statement | 39 |
    | From City to normalized | 49 |
    | Inside each group | 80 |
    | By City category | 112 |
    | Open items | 31 |
    | Rules | 130 |

  - **Images: pass, after one fix** (under "Also found"). The file prints to 202 pages:
    - Statement, p. 1
    - From City to normalized, p. 2
    - Inside each group, pp. 3–4
    - By City category, p. 5
    - Open items, pp. 6–9
    - Rules, pp. 10–12
    - Changes, p. 13
    - Rows, pp. 14–202

    On the first build I looked at pp. 1–14 and 202. On the final file I looked again at pp. 1, 6–14 and 202. Nothing is cut off, apart from the long labels on the Rows sheet. The Rows sheet prints in small type, as in the published 2020 file (its p. 187). The six added rows are at the end, highlighted. The footer says draft. The Statement sheet shows these:
    - "$ millions, nominal (not adjusted for inflation)"
    - "Statement base: City of Toronto budgets"
    - "Revision 1, a draft made on 2026-12-20 at 17:05"
    - the credit to Budgetpedia (Henrik Bechmann), with an AI assistant (Claude)

    Internal charges show as −0.0.
  - **Other years: pass.** I built the next revisions of 2020 to 2026 in two scratch copies, one with the old scripts and one with the new, and compared them cell by cell. The 2025 and 2026 blocks already list their next revision's changes, so for those two the scratch copies dropped the made-up list I had added. Nothing differs except the time. In 2020 to 2024 that is one cell, the time. 2025 and 2026 were built in the same minute, so nothing differs there. `content.xml` and `meta.xml` are the same once the times are masked. `styles.xml` lists the same styles in another order. In 2023 the page layouts are also numbered differently, but the layout each sheet resolves to is the same.

    | Year | Cells compared | Differ, apart from the time |
    |---|---:|---:|
    | 2020 (revision 2) | 250,373 | 0 |
    | 2021 (revision 2) | 241,180 | 0 |
    | 2022 (revision 2) | 277,434 | 0 |
    | 2023 (revision 2) | 283,164 | 0 |
    | 2024 (revision 2) | 261,549 | 0 |
    | 2025 (revision 2) | 289,080 | 0 |
    | 2026 (revision 3) | 253,809 | 0 |

  - **Published files: pass.** All eight match `revisions.csv`, and all 329 files in `data/MANIFEST.sha256` match. Nothing changed in `mappings/`, `output/`, `working/` or the rest of `data/`. The only new file in `data/` is the draft.
  - **Break tests,** in scratch copies. The script stopped 14 of 16 tests, and wrote nothing for those. Both controls, 2019 and 2020 with nothing changed, built.

    | Test | Stopped? |
    |---|---|
    | A filter that matches nothing | Yes |
    | A typed amount ($12.5M) | Yes |
    | `--published` with a wrong checksum (zeros) | Yes |
    | `--published` with another file's checksum | Yes |
    | `--published` with a checksum in the wrong format | Yes |
    | A wrong checksum in `revisions.csv`, building 2019 | Yes |
    | A wrong checksum in `revisions.csv`, building 2020 | Yes |
    | A 2019 rule code with no words (C32) | Yes |
    | Words for J05 in 2019 | Yes |
    | J05 not left out in 2019 | Yes |
    | **2019 without its words for J03** | **No** |
    | 2019 without its step for J03 | Yes |
    | 2019 without its line for J03's added rows | Yes |
    | 2019 without its words for internal charges | Yes ("come to -33.21 dollars") |
    | **2020 without its words for J05** | **No** |
    | J05 left out in 2020 | Yes |

    **The two it didn't stop** fall back on the shared words. This is the gap already described in the skill and in the cbrief-027 Report.
    - Without 2019's own J03 words, the Rules sheet says the City's file leaves the Parking Authority's surplus out. That's false for 2019.
    - Without 2020's own J05 words, the shared ones are nearly the same, but they lack the sentence on the book and the forecast.

    The draft has the right words for both.

- **The brief was wrong about, or left out:** nothing. Its codes, rows and amounts matched the files.

- **Also found:**
  - **Fixed in the draft:** the note under the Open items table (`typed_note`) was 360 characters long. That is wider than the table, and a one-line note doesn't wrap. So LibreOffice printed the whole sheet at about two thirds of its size, and nothing looked cut off. Compared with 2020's p. 6, the difference was clear. I shortened the note to 220 characters and rebuilt. The source line it dropped ("Amounts in the text that come from a City document give its page") is still true of the sheet.
  - **Not changed:**
    - The page says "With 72%, the surplus is $1,787.5 million". That figure comes from the rounded share. Worked from the typed $462M, the surplus would be $98.7M lower rather than $95.6M. The sentence isn't wrong as worded, so the page is unchanged. The spreadsheet doesn't include that what-if, and it leaves out the page's sentence on sinking fund earnings ($84.4M, financial report p. 21).
    - E09's reason says "The files don't explain $145.8M of corporate pay", while the open item gives what can be inferred. The two are consistent. The review may want to compare them.
  - **For a later brief:** a small tool that renders PDF pages to images without poppler (`render.js`, using PDFKit through `osascript`) made this work easier. It could go in `ai-scripts/` for reviews. I didn't add it, because it's outside this brief.

- **Left out or unfinished:** nothing from the brief. The page has no link to the spreadsheet, as the brief asks.

- **Decisions needed from Henrik:** none before the review.

- **For the skill:** added to step 8 of `prepare-budget-year`. Keep a one-line note under a table no wider than the table, about 240 characters on Open items. A longer one shrinks the whole printed sheet without looking cut off, so compare the page image with another year's. The other lessons from this work are already in the skill:
  - shared words can be wrong for a year without the script noticing
  - work what-ifs out from the typed figure, not a rounded share

## Review

_(fresh session "Cbrief-029 (budgetpedia)", Claude Opus 5.5, 2026-12-20)_

**Result:** the figures are right, and both parts are done. I found no dropped row, no double counting and no figure that disagrees with the rows. Nothing reaches the 1% line of rule 8. But one note on Open items gives the wrong name for a reserve fund twice, and the same mistake is on the 2019 page and in a mapping reason (follow-up 1). Under rule 8 a wrong label is always fixed, so the file shouldn't be published as it is. Three smaller wording problems follow. None changes a figure. The two corrected sentences on the 2019 page are right. I fixed nothing.

**The file I reviewed:** `data/products/2019.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 17:05. It was unchanged when I finished:

`sha256 638e84d7d6013e1149cc5ed25270ace21558b1738597238c905c6d60a946cf4d`

**What I checked,** with my own code, reading the spreadsheet file and the City's workbook directly:

- **Dropped rows and double counting: none.** The City's `2019` sheet has 19,428 rows and no blank ones. The Rows sheet has each of them once, with the same labels, character for character, and the same amounts. The only difference is row 9107, which the workbook stores as 21,525,851.509999998, a rounding artifact already noted in the cbrief-028 review. The 6 added rows are J03 (three lines on row 18323) and J04 (three on row 15841). Every row matches `output/2019.normalized-budget.csv` in amount, rules and line.
- **Totals: pass,** to the cent.

  | | Spreadsheet, and my own sums |
  |---|---:|
  | Rows | 19,434 (19,428 + 6) |
  | Revenues, 647 rows | 12,174,197,222.42 |
  | Expenses, 18,308 rows | 10,482,310,610.93 |
  | Operating surplus | 1,691,886,611.49 |
  | Net internal transfers, 479 rows | 1,691,886,611.49 |

  All 24 statement lines match `output/2019.statement.csv`. Every line of "Inside each group" and of "By City category" (17 lines, plus the lines for J03 and J04) matches my sums.
- **The bridge from the City's figures: pass.** All 14 steps recompute from the rows. The codes in no step (C17, C19, C31, C33, D01, D02) are the ones the footnote names, or have no effect.
- **The Rules sheet: pass.** All 29 change codes and 33 group codes match my row counts and dollars. I compared their words with the reasons in `mappings/2019.*`, and they agree.
- **The notes: pass, except follow-ups 1 to 3.** I recomputed every amount that comes from the rows, among them the refugee row ($45.8M) and both what-ifs (federal money: 12,128.8 and 1,646.5; the dividend: 12,076.4 and 1,594.1), the debt estimates ($6.4M a point, $47.8M lower with the levies alone), $293.0M of vague outsourcing and its four programs, $145.8M of corporate pay and the $32.6M of sick pay, $887.5M of Water and Waste money and the comparable $486.8M and $1,245.8M, $207.0M of capital staff, the Green Lane $40.2M, the $209.2M of draws not matched, $27.7M of `Cont - Local Boards` in 26 rows, $49.9M of property tax in 31 rows, the parking, sundry and fee remainders ($4.8M, $8.3M and $2.1M), and the internal charges that don't cancel ($33.21).
- **Quotes and PDF pages: pass, except follow-ups 1 and 2.** A helper session checked 27 citations on their pages, and I read the doubtful ones myself. The rest agree, among them the book's pp. 54, 109, 161, 163, 277, 295, 298 and 517, the agenda item's pp. 5 and 26, the financial report's pp. 15 and 79, the reserve forecast's pp. 7, 8, 11, 13, 19 and 20, and the Parking Authority's notes, pp. 29, 32 and 35.
- **The two sentences corrected on the 2019 page after the cbrief-028 review: pass.**
  - Without Toronto Water, Solid Waste, the Parking Authority, the levies (row 15967) and the property tax (row 15968), and with `Other Subsidies` counted as provincial, every category in the detailed budget equals the book's table on p. 166, to the thousand: expenses 11,558,827 and revenues 7,245,857. The three programs come to 1,910,147 on each side, the book's "Rate Programs". The four `Other Subsidies` rows are 1456, 13421, 14702 and 14767, $8,450,810. Row 15968 less the levies is $4,312,970 thousand, the book's net expenditures.
  - The Budget Committee's schedules (backgroundfile-130393, p. 8) have 7,246,413 + 1,909,994 = 9,156,407 thousand of revenue. The book and the detailed budget have 9,156,004, so the gap is $403 thousand. The three Council changes the page names account for it: the fee programs are $153 thousand apart, and the rest differ by $556 thousand ($150 − $707, with $1 thousand of rounding).
  - `ai-scripts/check_page.py 2019`: 459 passed, 0 failed, 396 not checked.
- **Nothing else moved: pass.** The commit (f9af0ca) changed only the draft, `scripts/product_notes.py` (additions only: the 2019 block and two constants), step 8 of the skill, `README.md` and this brief. Nothing in `mappings/`, `output/` or `working/`. `export_products.py` is the same as at 26e8644.
- **A scratch rebuild of the 2019 spreadsheet** with the committed scripts differs from the draft in one of 272,635 cells: the time.
- **The other years, in scratch copies: pass.** With the scripts from before and after this brief, 2026 revision 3 and 2020 revision 2 differ only in the time.
- **Published files: pass.** All eight match `revisions.csv`. Every file in `data/MANIFEST.sha256` matches.
- **Layout: pass.** I looked at pages 1, 6, 8, 9, 10 and 13 of a PDF made from the draft (202 pages). Nothing is cut off. The Open items sheet prints at full size, so the shortened note worked. The footer says "draft".
- **Break tests,** in a scratch copy. The script stopped all four, and wrote nothing. The control built.

  | What I broke | Stopped? |
  |---|---|
  | Wrong label for row 15915 in `named_rows` | Yes |
  | A typed figure's source with no PDF page | Yes |
  | A note naming a row that isn't in `named_rows` (15920) | Yes |
  | No 2019 words for group rule E13 | Yes |

  I didn't repeat the Report's 16, apart from reading its two "No" results, which are the known gap with shared words.

**Not checked**

- whether each approved rule is the right judgement. I checked only that it was applied as approved.
- how the file looks in Excel or Google Sheets. I used LibreOffice.
- pages 2 to 5, 7, 11, 12 and the Rows pages as images. I read all of their cells.
- links to outside web sites, and the citations given only in `mappings/`.

**Problems and follow-ups**

1. **One fund in the list of restricted reserve draws has the wrong name, and another is misspelled.** On Open items ("Draws on restricted reserve funds", $83.1M), in the page's table (lines 474 and 480 of `docs/2019-budget-restated.md`) and in the reason for C01 in `mappings/2019.classification.csv`. On p. 14 of the reserve forecast (read as an image, because the extracted text mixes up the blocks):
   - The $1,500 thousand draw by Employment & Social Services is from **XR2104 Kids @ Computers Scholarship Project**, not Social Housing Federal. **XR2105 Social Housing Federal** has its own operating draw in 2019, $2,772 thousand, for Shelter, Support & Housing Administration. The 2020 forecast agrees: it has Kids at Computers with $1,500 a year from Employment & Social Services (Briefing Note 34 Appendix 1, p. 13).
   - The fund is **"National Child Benefit Support"** in the 2019 forecast. "Supplement" is its name in the 2020 forecast. The 2019 notes and page should use the 2019 name.

   The total changes by at most $2.8M, 0.2% of the surplus. *Suggested fix:* in all three places, name Social Housing Federal with $2.8M, and either add Kids @ Computers ($1.5M, ten funds, $85.9M) or drop it (nine funds, $84.4M). The mapping reason is an approved file, so that change needs Henrik's OK. Then rebuild. The check on the new file can be short: compare it with this one, cell by cell. Only that note, the 83.1 and the time should differ.
2. **The note on internal charges cites a page for something it doesn't say.** The note says "in 2020 the City stopped charging between most of its tax-supported divisions (2020 budget book, PDF p. 136)". P. 136 is Court Services, and has only a footnote: 2019 figures "adjusted retroactively to remove interdepartmental charges and recoveries". Many other programs' pages have the same footnote. The page words this correctly (line 342): it quotes the footnote and says "and many other programs' pages". *Suggested fix:* use the page's wording, shortened, for example "The 2020 budget book shows 2019 figures adjusted to remove charges between divisions (PDF p. 136 and other programs' pages)." Small, and no figure changes.
3. **The Green Lane note's last sentence is not quite true.** Open items, "If that's wrong": "If the pair is internal, both would be about this much lower. The surplus is the same either way." If the pair were taken out, revenues wouldn't change on our statement, and expenses would fall by the $1.9M by which the cost (row 16452, $42.1M) is larger than the recovery ($40.2M). So the surplus would rise by $1.9M (0.1%). C32's reason on the Rules sheet says "The surplus is the same either way" too. There it compares only offsetting with counting as revenue, which is true. *Suggested fix:* in the Open item, say "If the pair is internal, revenues wouldn't change, expenses would be $1.9M lower and the surplus $1.9M higher."
4. **"Developers" for Planning Act money.** The book says "Contributions from property owners" (PDF p. 54). The spreadsheet's Open item says property owners, which is right. But the shared words for C19 and R20 (`product_notes.py`, lines 181 and 222) and the page (line 318) say "from developers", and the page then quotes the book. This predates the brief and applies to every year. *Suggested fix:* in the update of all years, "Planning Act money from property owners (mostly developers)", or just "Planning Act money".
5. **Carried over from the Report:** the page's "With 72%, the surplus is $1,787.5 million" what-if works from the rounded share. The spreadsheet doesn't have it. *Suggested fix:* when the page is next changed, work it out from the typed $462M ($98.7M rather than $95.6M lower).
6. **Wording that this review and publishing put out of date.** *Suggested fix:* change it in the publishing step.
   - The 2019 page, under "Who has checked it": the two corrected sentences "haven't been reviewed separately" (line 536), and "There is no published spreadsheet for 2019 yet" (line 541).
   - `CLAUDE.md` and `README.md`: the Status lines (2019 "has no spreadsheet yet", and the list of published spreadsheets).
   - The page's table and Open item, if follow-up 1 is made.

**Questions for Henrik**

1. **For the restricted reserve draws (follow-up 1), add Kids @ Computers as a tenth fund ($85.9M), or leave it out ($84.4M)?** *Recommendation:* add it. The list is of funds whose names suggest restricted money, and a scholarship fund is restricted by its purpose. Either way Social Housing Federal should show $2.8M. This also needs your OK to correct the C01 reason in `mappings/2019.classification.csv`.
2. **Correct follow-ups 1 to 3, rebuild, then publish the 2019 spreadsheet?** *Recommendation:* yes. No figure on the statement changes. Without follow-up 1, the file would name the wrong fund. Follow-ups 4 and 5 can wait for the update of all years and the next change to the page.

**What the skill should learn**

- **When text taken from a PDF table gives a total of several items, check each item against an image of the page.** Extracted text can put a block of figures under the wrong heading. Here the figures were right but the fund names weren't. Rendering the page (as the Report's `render.js` does, with PDFKit through `osascript`) settled it.
- **Use the name a source uses in the year cited.** A fund's name can change from one year's forecast to the next.
- **A citation for a general statement has to be on a page that makes it.** A footnote repeated on many program pages supports a narrower sentence: quote it, and say that it appears on many pages.
- **In "If that's wrong", give the effect against our statement, for each alternative.** "The surplus is the same either way" can be true of one alternative and not of the other.

**Usage:** `session_usage.py` just before writing this: 17:22 to 17:37, working time 16 min, 111 replies, new input 224, cache written 363,600, cache read 10,009,671, output 77,550. At the start: 3 replies, new input 6, cache written 31,194, cache read 109,653, output 626. The script counts only this session. One helper session (general-purpose) checked the PDF citations, and its usage isn't included. The session's context was summarized along the way, which may be why the working time looks short.

## After the Review

Recorded by the planner session, 2026-12-20.

- **Question 1:** Henrik approved adding Kids @ Computers. The list of restricted reserve funds has ten funds, $85.9M, with Social Housing Federal at $2.8M (Shelter) and the 2019 name National Child Benefit Support. The C01 reason in `mappings/2019.classification.csv` was corrected to match, with Henrik's approval, and `output/2019.reconciliation.csv` was rebuilt. Only C01's words changed there.
- **Question 2:** yes. Follow-ups 1 to 3 were made in `scripts/product_notes.py`, with the review's wording:
  - The internal-charges note now says that the 2020 budget book shows the 2019 figures adjusted to remove charges between divisions (PDF p. 136, and many other programs' pages).
  - The Green Lane note now gives the effect if the pair comes out. Its $1.9M is worked out from rows 16452 and 16457, not typed.
  - Follow-up 1 was also made in the 2019 page's table and estimates line.
- **Rebuild and check:**
  - `check_page.py 2019`: 460 passed, 0 failed.
  - The new draft has 19,434 rows, and all 233 totals match `output/`.
  - A comparison of all 272,635 cells with the reviewed draft (638e84d7…) found only five differences: the three notes, the 83.1 that became 85.9, and the time it was made.
  - Pages 1, 7 and 8 were rendered as images, and none of the notes is cut off.
- **Published:** 2019 revision 1, sha256 a91ab695e9edfdcdb25eceb6b92155e64b9fe64cba173e5faea2d3cf96d5dc16.
  - It is on Drive as a Google Sheet in the Products folder, and as an .ods in its Data folder. The .ods downloaded from Drive has the same sha256.
  - It is listed in `data/products/revisions.csv`.
- **Follow-up 6:** made. The 2019 page links the spreadsheet and describes this review. README, CLAUDE.md and the agenda were updated.
- **Follow-ups 4 and 5** are in the agenda: the first for the update of all years, the second for the page's next change.
- **The four lessons** are in the skill, under step 8.
