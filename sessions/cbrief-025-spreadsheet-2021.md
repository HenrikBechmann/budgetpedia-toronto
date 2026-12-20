---
title: Apply the 2021 review's follow-ups, then build the 2021 spreadsheet
status: done
written: 2026-12-20
written_at: 14b9ef0
depends_on: cbrief-024, with its Review
---

# cbrief-025: Apply the 2021 review's follow-ups, then build the 2021 spreadsheet

## Brief

**Goal:** the 2021 page is corrected and says that it has been reviewed. The spreadsheet scripts can handle a year whose rules differ from the shared ones. A draft of the first 2021 spreadsheet is ready for review. Do the parts in order, because the spreadsheet's notes repeat the page. No figure, label, rule or group changes.

**Inputs**

- The Review in [cbrief-024](cbrief-024-restate-2021.md), with the evidence for part 1
- `docs/2021-budget-restated.md`, with the sources it cites
- `output/2021.*.csv` and the approved `mappings/2021.*.csv`
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2022 block is the closest model
- `data/products/revisions.csv`
- The Report and Review of [cbrief-022](cbrief-022-spreadsheet-2022.md), which built the 2022 spreadsheet and the Rules sheet

**Approval**

- Henrik approved the 2021 mappings on 2026-12-20 ([pbrief-006](pbrief-006-plan-2021.md), Approval section). Row 4951 stays as it is (Henrik, same day, in [agenda.md](agenda.md)).
- Wrong labels, quotes and row counts are always fixed (Henrik, 2026-12-20, rule 8 in [README.md](README.md)). That covers part 1.
- *Not approved:* any change in `mappings/`, listing the spreadsheet as published, or uploading it.

### Part 1: the page

Read each source yourself before writing. If one doesn't support a sentence, don't write it. Say so in the Report.

1. **Correct the Parking Authority dividend's history** (change 4, near line 329). The page says that the staff's budget had $8 million. It had none. Suggested: "The staff's budget had no dividend (staff report's appendices, PDF p. 4). The budget that reached Council had $8 million, and a motion there added $4 million (agenda item, PDF p. 49)." The appendices are `data/budget notes/2021.Staff Report Appendices.backgroundfile-163792.pdf`. Check whether the page says the same thing anywhere else.
2. **Say where the variance report's $19.0 million gap is** (near line 149). It's in the "Municipal" row of the COVID-19 table (PDF p. 2). Its two parts, 459.7 and 18.2, add up to 477.9, but 458.9 is printed. One sentence is enough. Mark it as an inference that this is a misprint.
3. **Say that 2021 has been reviewed:** at the top of the page, under "Who has checked it", and in the Status lines of `README.md` and `CLAUDE.md`. Use the 2022 page's wording as the model. Take what was and wasn't checked from the cbrief-024 Review. List this brief's own changes as not reviewed yet, and say that the 2021 spreadsheet is a draft, not published yet.

### Part 2: the scripts

The shared words in `scripts/product_notes.py` assume things that aren't true in 2021. Change the scripts so that a year can leave out or replace a shared entry. Don't hide a mismatch: the script must still stop when a code in the rows has no words, or when words are left for a code that the year doesn't have.

| What's shared now | Why it fails in 2021 |
|---|---|
| `STEPS`, `CHANGE_RULES` and a line on By City category use entries J01 to J03 | 2021 has only J04 and J05. The City's file balances, so no surplus was added |
| `TRANSFERS` says that To capital includes the Water and Waste surpluses | In 2021, that $963.6M is in contributions to reserves, as the City labels it |
| `TRANSFERS` says that the Parking Authority dividend comes to zero | In 2021 it is −$12.0M, because no row pays it |
| `TRANSFERS` has no line for "Parking Authority earlier earnings" | 2021 has one, −$2,237,000.24 |
| `DIVISIONS` says that charges and recoveries come to zero, and the script explains any remainder as cents from rounding | In 2021 the difference is −$1,522,332.19. It's in the City's budget, and needs its own line and words. It must show on the Statement sheet |
| `FIGURES["divisions"]` finds recoveries by the category `Inter-Divisional Recoveries` | In 2021 that is a sub-category, under `Other Revenue`. The script would find nothing |
| Reasons for E01, C06 and C12 may say that the two sides cancel | They don't in 2021. Read every shared reason against the 2021 mappings |

- **Words that 2021 needs:** change rules C20, C22, C23 and C25 to C29, and group rules E11 to E14 and R22. A code can mean something different from year to year. Take each one from `mappings/2021.*.csv`, not from the 2022 block.
- **Rules that the steps must cover:** C25 (agency loan repayments), C26 (cover for the Parking Authority's deficit), C27 (contribution from current), and C28 and C29 (City programs paying each other, labelled from and to "current").
- **Carried over from [cbrief-022](cbrief-022-spreadsheet-2022.md):**
  - Say "one main row" for debt charges, on the Statement sheet and in rule J04.
  - On the Open items sheet, keep a heading with the rows under it when printing, and line up the column headings with their text.

  These three appear in other years' next revisions. They are the only differences allowed there.

### Part 3: the 2021 spreadsheet

Add a 2021 block to `scripts/product_notes.py`, then build `data/products/2021.pro-forma-normalized-statement.revision-1.ods`.

- **Write the words from the 2021 page,** after part 1, and check every sentence against that page and `output/`. Don't carry over a sentence from another year because it sounds right.
- **When a note cites a page for an amount,** read the rest of that page for anything that contradicts the note.
- **The reviewed-by note** has to stay true after the next review and after publishing, because a published file can't be changed.
- **The Open items sheet** follows the page's "Estimates and open items" table.
- **These need care in 2021.** Check each one:
  - *Expected COVID-19 support,* $1,519.0M (row 4969), has a line of its own. Show the surplus without it ($434.5M). About 60% was secured when Council approved the budget.
  - *Toronto Water and Solid Waste,* $963.6M, follow the City's label as contributions to reserves, with the page's note. In 2022 the same kind of money went to capital. So the reserves and capital lines can't be compared between the two years, and the sheet should say so.
  - *Parking Authority:* the $12.0M special dividend and the $2.2M cover for its deficit both come from earlier earnings.
  - *Contribution from current,* $10.3M (row 217), lowers what goes to capital. It is an internal transfer. The ten other rows labelled from and to "current" are charges between programs.
  - *Debt charges* (row 209) are split 40% interest and 60% principal, an estimate.
  - *Provincial gas tax* is $91.6M of row 4980. The other $724,700.20 stays a draw.
  - *Budget book:* the levies and the Toronto Atmospheric Fund don't explain the whole difference. The Water and Waste money and the Parking Authority's deficit do the rest.

**No link from the page yet.** The planner adds it after Henrik publishes the file.

**Output:** the draft spreadsheet, the two scripts, `docs/2021-budget-restated.md`, the Status lines of `README.md` and `CLAUDE.md`, the skill if there is a general lesson, and this brief's Report with the draft's sha256. Nothing in `mappings/`, `output/`, `working/` or the rest of `data/`. Don't rebuild the file once the Report gives its checksum.

**Checks**

- **Part 1:** run `ai-scripts/check_page.py 2021`. It had no failures in the cbrief-024 Review. No sentence in the three files still says that 2021 hasn't been reviewed. `normalize_year.py 2021` leaves every file in `output/` unchanged.
- **Figures:** the script's own comparison with `output/` passes, and a separate throwaway script agrees. Expected: 17,133 rows (17,127 of the City's and 6 added), revenues $13,134,524,109.30, expenses $11,181,067,467.74, operating surplus and net internal transfers both $1,953,456,641.56. The balance is zero.
- **Rules sheet:** the throwaway script adds up each code from the Rows sheet. Expected:

  | Block | Codes | Rows | Dollars |
  |---|---:|---:|---:|
  | Change rule | 31 (29 rules and 2 entries) | 17,133 | 0.00 |
  | Group rule | 35 | 16,667 | −1,953,456,641.56 |
  | Transfers, with no group rule | – | 466 | 1,953,456,641.56 |

- **Amounts in the notes:** each is worked out from `output/`, or is listed with its PDF page.
- **Formulas and images:** the totals are formulas, and no cell shows an error. Look at every sheet, every page of Rules and Open items, and the first and last pages of Rows. No text is cut off, apart from the long labels on the Rows sheet. The Statement sheet shows that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Other years:** build the next revisions of 2022 to 2026 in a scratch copy only. No figure may change from the published files, and no words except the three carried over from cbrief-022. The Rules sheet will be new for 2023 to 2026.
- **Published files:** all six still match `revisions.csv`, and `data/MANIFEST.sha256` passes.
- **Break tests, in a scratch copy:** a filter that matches nothing, a typed amount, a wrong checksum, a 2021 rule code with no words, words for J01 in 2021, and 2022 without its words for J01. Say which ones the script stops.

**Out of scope:** uploading, listing the file as published, publishing new revisions for other years, teaching `export_summaries.py` to read the 2021 tables, and changing how any row is treated. Leave `agenda.md` to the planner, and the 2020 files to [pbrief-007](pbrief-007-plan-2020.md), which may still be running.

**Done when:** all three parts are in, every check is reported with its numbers, and the Report gives the draft's sha256. Then it needs a review in a fresh session, of that exact file.

## Report

_(session "Budgetpedia cbrief run", 2026-12-20)_

All three parts are done. The draft is ready for its review. It isn't listed as published, and nothing has reviewed this brief's work yet. There is nothing for Henrik to decide before the review.

**Review this exact file, and don't rebuild it:** `data/products/2021.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 13:30.

`sha256 7ca8ea653fdfa16c6a1740fe03acb3c7a29f74cec2f5b4039f113870c9a3ba43`

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). `session_usage.py`, just before this Report was written: 13:13 to 13:37, working time 25 min, 54 replies, new input 7,639, cache written 898,252, cache read 5,244,074, output 84,582. No reading was taken at the start. The session's context was summarized along the way.

- **Built:**
  - **Part 1:** the dividend's history, the place of the $19.0 million gap, and the account of the review, on the 2021 page. The Status lines of `README.md` and `CLAUDE.md` say that 2021 is reviewed and that its spreadsheet is a draft. The page also says that Henrik opened the link to the agenda item. I have that from the planner session, not from Henrik directly.
  - **Part 2, `scripts/export_products.py` and the shared words in `scripts/product_notes.py`:**
    - A year can leave out shared codes, reword a shared step, add transfer lines, and give internal charges a line of their own. The notes at the top of `product_notes.py` explain how.
    - The script stops if the transfer lines in the notes differ from the year's. It also stops if internal charges don't cancel and the year doesn't explain them, or if they cancel and the year does.
    - Rows can be picked by sub-category.
    - The three items carried over from cbrief-022 are in: "one main row", headings that stay with their rows, and column headings lined up on Open items.
  - **Part 3:** the 2021 block in `scripts/product_notes.py`, and the draft.

- **Check results:**
  - **Part 1: pass.** `check_page.py 2021`: 535 passed, 0 failed, 468 not checked. Before the edits it was 532, 0 and 458. `normalize_year.py 2021`, run in a scratch copy, gave four files identical to the ones in `output/`. No sentence in the three files still says that 2021 hasn't been reviewed.
  - **Figures: pass.** The script matched 17,133 rows and 252 totals with `output/`. Separate throwaway scripts read the finished file. All 17,133 rows have the same amount, to the cent, and the same codes as `output/`. The 26 lines compared on the Statement sheet match `output/2021.statement.csv`:

    | | Result | Expected |
    |---|---:|---:|
    | Rows | 17,133 (17,127 + 6) | 17,133 (17,127 + 6) |
    | Revenues | 13,134,524,109.30 | 13,134,524,109.30 |
    | Expenses | 11,181,067,467.74 | 11,181,067,467.74 |
    | Operating surplus | 1,953,456,641.56 | 1,953,456,641.56 |
    | Net internal transfers | 1,953,456,641.56 | 1,953,456,641.56 |

  - **Rules sheet: pass.** Added up from the Rows sheet:

    | Block | Codes | Rows | Dollars |
    |---|---:|---:|---:|
    | Change rule | 31 | 17,133 | 0.00 |
    | Group rule | 35 | 16,667 | −1,953,456,641.56 |
    | Transfers, with no group rule | – | 466 | 1,953,456,641.56 |

  - **Amounts in the notes: pass.** The others are worked out from `output/`. These are typed, because they come from a document. I found each one on its page, except where the table says otherwise:

    | Amount | Source |
    |---|---|
    | $611.5M unsecured, 60% secured, $68M in two programs | budget book, PDF p. 101. The 60% is worked out from its two lines |
    | $251.0M, Toronto Community Housing's subsidy | budget book, PDF p. 102 |
    | $1,578.3M received | variance report, PDF p. 19 |
    | $438M of principal, and $274M of the City's own interest (37% of the row) | 2021 financial report, PDF pp. 32 and 39 |
    | $361M of interest and $471M of principal, with the agencies (43%) | 2021 financial report, PDF pp. 33 and 26 |
    | $103.19M for hotels and other open spaces | Briefing Note 27, PDF p. 2 |
    | $77.2M, the restricted reserve draws | reserve forecast, PDF pp. 8, 9, 29, 31, 33 and 35 to 37. Taken from the page's table. I didn't add it up again |

  - **Formulas: pass.** No cell shows an error. The only typed numbers outside Rows are a zero on From City to normalized, as in the other years, and the 77.2 and 251.0 on Open items, which are in blue and have a note.
  - **Images: pass.** I looked at every sheet, every page of Rules and Open items, and the first and last pages of Rows. For pages 2 to 5, I looked at the build before this one, which differs only in three notes on other sheets and the time. Nothing is cut off or overlaps, apart from the long labels on the Rows sheet. No heading is left alone at the end of a page. The Statement sheet shows nominal figures, the statement base, revision 1, the date and time, and the credit.
  - **Other years: pass.** Built in a scratch copy only. 2022 to 2024 needed a made-up list of changes, which isn't in the real script.

    | Trial, against the published revision | Figures on the other sheets | Rows | Moved |
    |---|---:|---:|---:|
    | 2022 | 457 | 19,724 | 0 |
    | 2023 | 308 | 20,137 | 0 |
    | 2024 | 302 | 18,595 | 0 |
    | 2025 | 294 | 20,562 | 0 |
    | 2026 | 283 | 18,044 | 0 |

    I also compared builds from the old and new scripts, cell by cell. Four cells differ in each year: the time, and the three places that now say "one main row". The only other change is the layout of Open items.
  - **Published files: pass.** All six match `revisions.csv`, and all 329 files in `data/MANIFEST.sha256` match. Nothing changed in `mappings/`, `output/`, `working/` or the rest of `data/`.
  - **Break tests,** in a scratch copy. I checked that each break had been made. The script stopped all ten, and wrote nothing:

    | Test | Stopped? |
    |---|---|
    | A filter that matches nothing | Yes |
    | An amount typed into a note | Yes |
    | `--published` with a wrong checksum | Yes |
    | A 2021 rule code with no words (C27) | Yes |
    | J01 no longer left out in 2021 | Yes |
    | Words for J01 added to 2021 | Yes |
    | 2022 without its words for J01 | Yes |
    | 2021 without the words for internal charges | Yes |
    | 2022 with words for internal charges, though they cancel | Yes |
    | 2021 without its extra transfer line | Yes |

- **What the brief got wrong:** nothing that changes the work.

- **Also found:**
  - **TTC "Other Expenses".** The page gives $155.6M, which is the conventional service only. The sheet gives $163.4M, with Wheel-Trans, and says so. Both are right.
  - **The "Why" heading on the Rules sheet** sits slightly to the left of its text, in every year. The brief asked for this fix on Open items only, so I left it.
  - **A row's height is an estimate.** In an earlier build, the COVID-19 note on the Statement sheet ran into the next line. I shortened the note. I didn't change the estimate.

- **Left out, and why:** the link on the page, listing and uploading are out of scope. The `data/products/` line in `CLAUDE.md` still says "2022 to 2026 so far". I suggest "2021 to 2026 so far", with the publishing step.

- **Decisions still needed from Henrik:** publishing the 2021 file, after its review.

- **What the skill should learn** (added to step 8): the spreadsheet's shared words describe the usual year. Read each one against the new year's mappings before building, because a wrong sentence can sit beside a right figure. The lessons that cbrief-022 left were already in.
