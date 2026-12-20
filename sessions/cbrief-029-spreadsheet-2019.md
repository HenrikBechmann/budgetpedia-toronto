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
