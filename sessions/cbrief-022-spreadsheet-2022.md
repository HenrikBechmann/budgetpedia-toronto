---
title: Apply the 2022 review's follow-ups, then build the 2022 spreadsheet with a Rules sheet
status: done
written: 2026-12-20
written_at: 2923c40
depends_on: cbrief-021, with its Review
---

# cbrief-022: Apply the 2022 review's follow-ups, then build the 2022 spreadsheet

## Brief

**Goal:** the 2022 page discloses row 5167, cites the approved budget notes and says that it has been reviewed. A draft of the first 2022 spreadsheet, with a new Rules sheet, is ready for review. Do part 1 first, because the spreadsheet's notes repeat the page. No figure, label, rule or group changes.

**Inputs**

- The Review in [cbrief-021](cbrief-021-restate-2022.md), with the evidence and suggested wording for part 1
- `docs/2022-budget-restated.md`, with the sources it cites
- `output/2022.*.csv` and the approved `mappings/2022.*.csv`
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2023 block is the closest model
- `data/products/revisions.csv`
- The Report and Review of [cbrief-020](cbrief-020-spreadsheet-2023.md), which built the 2023 spreadsheet

**Approval**

- The 2022 mappings were approved on 2026-12-20 ([pbrief-005](pbrief-005-plan-2022.md)).
- Henrik approved these on 2026-12-20, in the planner session: keep row 5167 in Outsourcing and disclose it, cite the approved budget notes, and do the follow-ups and the spreadsheet in one brief.
- Henrik approved the Rules sheet, starting with 2022, on the same day.
- *Not approved:* any change in `mappings/`, listing the spreadsheet as published, or uploading it.

### Part 1: the page and the notes

Read each source yourself before writing. If one doesn't support a sentence, don't write it. Say so in the Report.

1. **Disclose row 5167:** $95,100,000, labelled `Other Services`, in Non-Program Expenditures.
   - *The page, "Where the money goes":* a paragraph beside the one on row 5159. Say where we count it, and that no document we found explains it. Quote the year-end variance report on Other Corporate Expenditures (PDF p. 53). Mark as an inference that the row may be that provision for COVID-19 costs, because the report gives no amount for the provision.
   - *The page, "Estimates and open items":* a line in the table. If it isn't an outside expense at all, expenses are $95.1M lower and the surplus is $95.1M higher, at $2,102.7M. In another expense group, the totals don't change.
   - *`notes/known-data-problems.md`:* add it to the unexplained corporate rows.
2. **Cite the approved budget notes** for the five programs that the page uses, in the text and under Sources. Link to the City's copies. The planner checked on 2026-12-20 that each address returns a PDF. Each is `https://www.toronto.ca/wp-content/uploads/2022/04/` and then:

   | Program | End of the address | File in `data/budget notes/` |
   |---|---|---|
   | Toronto Public Health | `8f86-Toronto-Public-Health-Budget-Note.pdf` | `2022.Toronto Public Health.` and then the same |
   | Toronto and Region Conservation Authority | `8eaa-Toronto-and-Region-Conservation-Authority-Budget-Note.pdf` | `2022.Toronto and Region Conservation Authority.` and then the same |
   | Exhibition Place | `964a-Exhibition-Place-Budget-Note.pdf` | `2022.Exhibition Place.` and then the same |
   | Transportation Services | `96fa-Transportation-Services-Budget-Note.pdf` | `2022.Transportation Services.` and then the same |
   | Toronto Employment and Social Services | `8f24-Toronto-Employment-Social-Services-Budget-Notes.pdf` | `2022.Toronto Employment and Social Services.` and then the same |

   - Check each quote, figure and page number against the approved file.
   - Under "Weak points", narrow the sentence that says the approved amounts may differ. It still holds for the reserve forecast, the list of corporate reserve draws and the briefing notes.
   - Leave the source of rule C18 in the mappings as it is. It names the staff version, and the pages agree.
3. **Say that 2022 has been reviewed:** at the top of the page, under "Who has checked it", and in the Status lines of `README.md` and `CLAUDE.md`. Use the 2023 page's wording as the model, and take what was and wasn't checked from the cbrief-021 Review. List this brief's own changes as not reviewed yet. Also say that the 2022 spreadsheet is a draft, not published yet.
4. **The skill:** after a build, list every row in the corporate programs that is 1% or more of the surplus or of its statement line. Each one needs a label that explains it, a source, or a note on the page.

### Part 2: the Rules sheet

Add a sheet named Rules to `scripts/export_products.py`, for every year. It explains each code in the Rows sheet's "Change rule" and "Group rule" columns, so that a reader can look up any row.

- **Two blocks, one for each column.** Put every code on its own line, including D01, D02 and the added entries (J01 to J05).
- **Columns:** the code, its plain meaning, the reason, the number of rows, and the dollars.
- **Rows and dollars are formulas over the Rows sheet.** Show dollars and cents with the City's signs, as on By City category. Explain the signs at the top.
- **The words:**
  - *Meanings:* use `RULE_NAMES` for the group rules. Write the missing ones for the change rules.
  - *Reasons:* one or two plain sentences each, taken from the `reason` column in `mappings/`. Don't copy that column whole: some reasons run to 1,600 characters and were written for us, not for readers. Say at the top that the full reasons and sources are in the mapping files, with links to them in the public repository.
  - *Estimates, judgements and inferences:* say so where the mapping does.
  - *Amounts:* work them out from the rows, as in the other notes.
- **Explain the codes that come to zero.** J04 and J05 each split one City row into parts.
- **End each block with a total.** Transfers have no group rule, so give them a line of their own in the second block. Then both blocks cover every row.
- **The script must stop** if a code in the rows has no line on the sheet, if a line's code isn't in that year's rows or mappings, or if a count or amount differs from `output/`.
- **The comparison between revisions** must cope with a sheet that the older revision doesn't have. The Changes sheet should say in one sentence that the Rules sheet is new, not list each of its figures as moved.

### Part 3: the 2022 spreadsheet

Add a 2022 block to `scripts/product_notes.py`, then build `data/products/2022.pro-forma-normalized-statement.revision-1.ods`.

- **Write the words from the 2022 page,** after part 1, and check every sentence against that page and `output/`. Don't carry over a sentence from another year because it sounds right.
- **When a note cites a page for an amount,** read the rest of that page for anything that contradicts the note.
- **The reviewed-by note** has to stay true after the next review and after publishing, because a published file can't be changed.
- **These need care in 2022.** Check each one:
  - Expected COVID-19 support, $1,399.1M (row 18719), has a line of its own, as in 2023. Show what the surplus would be without it ($608.5M). The City received $850.3M. Say that it wasn't certain, not that none was promised: the page names $19M already secured, and the Public Health money.
  - Two rules are new in 2022. C24 takes out debt principal of $137,500 (row 2088). C25 lowers expenses by $3.1M of agency loan repayments (row 18262). Both need a place in the steps from the City's totals to ours.
  - Debt interest is estimated at 40% of debt charges.
  - Provincial gas tax is $91.6M of row 18705. The other $724,700 stays a draw.
  - Rows 5159 ($177.3M) and 5167 ($95.1M) are both unexplained, and belong on the Open items sheet.
  - Eight restricted reserve funds, $101.1M, can't be matched to rows.
  - The special levies and the Toronto Atmospheric Fund explain the difference from the budget book.
  - Labels are written as the City wrote them in 2022. The shared filters `Cont Frm Dev Chg Rf`, `Motel/Hotel Rent Chg` and `Welfar Per Diem Cost` match nothing in 2022, and there are no `Vacancy Adjustments` rows. `mappings/label-pairs.2022-2023.csv` pairs the labels.
- **No link from the page yet.** The planner adds it after Henrik publishes the file.

**Output:** the draft spreadsheet, the two scripts, `docs/2022-budget-restated.md`, `notes/known-data-problems.md`, the skill, the Status lines of `README.md` and `CLAUDE.md`, and this brief's Report with the draft's sha256. Nothing in `mappings/`, `output/`, `working/` or the rest of `data/`. Don't rebuild the file once the Report gives its checksum.

**Checks**

- **Part 1:** a script finds every quote and figure taken from the five approved notes on the PDF page cited. The page has no link to a staff version of those five. No sentence in the three files still says that 2022 hasn't been reviewed. `normalize_year.py 2022` leaves every file in `output/` unchanged.
- **Figures:** the script's own comparison with `output/` passes, and a separate throwaway script agrees. Expected: 19,724 rows (19,714 of the City's and 10 added), revenues $13,943,526,227.41, expenses $11,935,915,395.71, operating surplus $2,007,610,831.70. Net internal transfers are 12 cents more.
- **Rules sheet:** the throwaway script adds up each code from the Rows sheet. Expected:

  | Block | Codes | Rows | Dollars |
  |---|---:|---:|---:|
  | Change rule | 31 (26 rules and 5 entries) | 19,724 | 0.12 |
  | Group rule | 34 | 19,174 | −2,007,610,831.70 |
  | Transfers, with no group rule | – | 550 | 2,007,610,831.82 |

- **Amounts in the notes:** each is worked out from `output/`, or is listed with its PDF page.
- **Formulas and images:** the totals are formulas, and no cell shows an error. Look at every sheet, every page of Rules, and the first and last pages of Rows. No text is cut off, apart from the long labels on the Rows sheet. The Statement sheet shows that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Other years:** build the next revisions of 2023, 2024, 2025 and 2026 in a scratch copy only. Each gets a correct Rules sheet, and no other figure may change from the published files.
- **Published files:** all five still match `revisions.csv`, and `data/MANIFEST.sha256` passes.
- **Break tests, in a scratch copy:** a filter that matches nothing, a typed amount, a wrong checksum, a rule code with no line on the Rules sheet, and a line for a code that isn't in the year. Say which ones the script stops.

**Out of scope:** uploading, listing the file as published, publishing new revisions for other years, the two points about `scripts/normalize_year.py` (follow-up 4), and changing how any row is treated. Leave `agenda.md` to the planner.

**Done when:** all three parts are in, every check is reported with its numbers, and the Report gives the draft's sha256. Then it needs a review in a fresh session, of that exact file.

## Report

_(2026-12-20)_

All three parts are done and every check passes. The draft is ready for its review. It isn't listed as published.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). `session_usage.py` at the start: 3 replies, output 906. Just before this Report was written: 08:26 to 08:52, working time 26 min, 53 replies, new input 8,100, cache written 879,739, cache read 4,917,531, output 95,731. The session's context was summarized once along the way.

- **Built:**
  - `data/products/2022.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 08:51. This build has been replaced. **Review the one under [Added after the report](#added-after-the-report).** The old checksum was:

    `sha256 a9c5ab5f99774c467b95dd085d7f6fe6a926d5beb32e46aed18bc09a1afe7ca3`
  - **Part 1:** all four items, in the page, `notes/known-data-problems.md`, the skill, and the Status lines of `README.md` and `CLAUDE.md`.
  - **One correction on the page that the brief didn't ask for.** Two sentences said that the City covered the COVID-19 shortfall with $300M of capital funding and $95.3M from a reserve. The variance report only recommends this (PDF pp. 2, 4 and 5). Both sentences now say that staff proposed it, and the page lists the change.
  - **`scripts/export_products.py`:** the Rules sheet, for every year. The script stops if a code has no words, if there are words for a code that the year doesn't have, or if a count or amount differs from `output/`. The Changes sheet names a sheet that is new in a revision. A year can also replace the wording of a transfer line. 2022 needs this, because C24 puts a second row in Debt principal.
  - **`scripts/product_notes.py`:** the words for the Rules sheet, for all five years, and the 2022 block. No existing line was changed or removed.

- **Check results:**
  - **Part 1: pass.** A script found each quote and figure from the approved notes on the page cited: Public Health p. 21, the conservation authority p. 10, Transportation Services pp. 11, 13 and 41, and Exhibition Place p. 10. The fifth, Employment and Social Services, is cited only for not mentioning income credits. The page has no link to a staff version of those five. No sentence in the three files still says that 2022 hasn't been reviewed. `normalize_year.py 2022`, run in a scratch copy, left every file in `output/` unchanged.
  - **Figures: pass.** The script matched 19,724 rows and 243 totals with `output/`. A throwaway script, run on the real file, adds up the Rows sheet:

    | | Result | Expected |
    |---|---:|---:|
    | Rows | 19,724 (19,714 + 10) | 19,724 (19,714 + 10) |
    | Revenues | 13,943,526,227.41 | 13,943,526,227.41 |
    | Expenses | 11,935,915,395.71 | 11,935,915,395.71 |
    | Operating surplus | 2,007,610,831.70 | 2,007,610,831.70 |
    | Net internal transfers | 2,007,610,831.82 | 12 cents more than the surplus |

  - **Rules sheet: pass.** The same script added up each code from the Rows sheet and compared it with the Rules sheet. In every year, no code is missing and no figure differs. The 2022 results are the ones expected. The other years are scratch builds:

    | Year | Change codes | Rows | Dollars | Group codes | Rows with no group rule |
    |---|---:|---:|---:|---:|---:|
    | 2022 | 31 | 19,724 | 0.12 | 34 (19,174 rows, −2,007,610,831.70) | 550 (2,007,610,831.82) |
    | 2023 | 29 | 20,137 | −0.03 | 34 | 450 |
    | 2024 | 29 | 18,595 | −0.41 | 34 | 391 |
    | 2025 | 29 | 20,562 | 0.13 | 32 | 420 |
    | 2026 | 26 | 18,044 | −0.24 | 30 | 356 |

  - **Amounts in the notes: pass.** The others are worked out from `output/`. These are typed, because they come from a document. A script found each amount on its page, except for the 44.6% and the last two, which the table explains:

    | Amount | Source |
    |---|---|
    | $850.3M of COVID-19 support received | variance report, PDF pp. 1 and 2 |
    | $867.4M, another table's figure for it | variance report, PDF pp. 17 and 21 |
    | $300M and $95.3M, proposed to cover the shortfall | variance report, PDF p. 4 |
    | $19M secured | Briefing Note 18, PDF p. 3 |
    | $439M of principal, and $291M of the City's own interest | 2022 financial report, PDF pp. 79 and 87 |
    | $375M of interest and $465M of principal, with the agencies | 2022 financial report, PDF pp. 81 and 65 |
    | 44.6% | worked out from the two amounts above |
    | $275.3M, Toronto Community Housing's yearly subsidy | budget book, PDF p. 100 |
    | $6.780M and $26.842M, its one-time payments | agenda item 2022.EX30.2, PDF p. 26 |
    | $76.6M of Public Health costs | approved budget notes, PDF p. 21. It's the sum of the starred lines |
    | 101.1, the restricted reserve draws | reserve forecast, PDF pp. 6, 21 and 23 to 26. Taken from the page's table, which cbrief-021's review covered. I didn't add it up again |

  - **Reasons on the Rules sheet:** I compared the estimates, judgements and inferences with the `reason` column in `mappings/`, for all five years, and found nothing misleading. One difference in where it's said: R14's words add that penalties for late property tax are probably under investment income. The mappings record that inference under R13.
  - **Formulas: pass.** No cell shows an error. The only typed numbers outside Rows are the zero for transfers on the line "The City's detailed budget", as in the other years, and the 101.1, which is in blue and has a note.
  - **Images: pass.** I looked at every sheet, every page of Rules, and the first and last pages of Rows, in a trial build made ten minutes earlier. The real file's contents are identical apart from the time. Only the long labels on the Rows sheet are cut short, as in the other years. The Statement sheet shows nominal figures, the statement base, revision 1, the date and time, and the credit.
  - **Other years: pass.** Built in scratch copies only. 2023 and 2024 needed a made-up list of changes, which isn't in the real script. No row changed its label, group or rule.

    | Trial | Figures on the other sheets | Moved |
    |---|---:|---:|
    | 2023 revision 2 against revision 1 | 308 | 0 |
    | 2024 revision 2 against revision 1 | 302 | 0 |
    | 2025 revision 2 against revision 1 | 294 | 0 |
    | 2026 revision 3 against revision 2 | 283 | 0 |

  - **Published files: pass,** checked again after the real build. All five match `revisions.csv`, and all 329 files in `data/MANIFEST.sha256` match.
  - **Break tests,** in scratch copies. The script stopped all of them:

    | Test | Stopped? |
    |---|---|
    | A filter that matches nothing | Yes |
    | An amount typed into a note | Yes |
    | A published file altered, so its checksum is wrong | Yes |
    | `--published` with a wrong checksum | Yes, and the list is unchanged |
    | A rule code with no line on the Rules sheet (C24, then C25) | Yes |
    | A line for a code that isn't in the year (R31) | Yes |
    | A row named with the wrong label | Yes |
    | One dollar changed in `output/` | Yes |

    My first try at the last test proved nothing, because the change hadn't been made. I checked that it had, and ran it again. I didn't test edited words again. cbrief-020 showed that only the checksum from the review protects those.

- **What the brief got wrong:** nothing that changes the work. It says that C25 is for "agency loan repayments". That the payers are the City's own agencies is our reading of "Abcs", so the sheet calls it an inference.

- **Also found:**
  - **Row 18706** in Non-Program Revenues, $20.4M labelled only `Fees, Service Charges`. The new skill step, run on 2022, finds it: it's 1.1% of user fees and licences, and the page doesn't mention it. 2023 has the same kind of row, at $21.3M (row 5781), and its page doesn't mention it either. The other large corporate rows have a label that explains them or are on the page. See question 1.
  - **Shelter, Support & Housing Administration has more of the "Other Expenses" than the police in 2022.** The note names both, after the TTC.

- **Left out, and why:**
  - **The link on the 2022 page, listing and uploading.** Out of scope.
  - **The `data/products/` line in `CLAUDE.md`,** which still says "2023 to 2026 so far". The brief covers only the Status line. I suggest "2022 to 2026 so far", with the publishing step.

- **Decisions still needed from Henrik:**
  1. **Row 18706.** I recommend a sentence on the page, saying that we count it in user fees and that the label doesn't say what the fees are for. Row 5781 could get the same sentence on the 2023 page. Its treatment wouldn't change. The draft spreadsheet doesn't mention it either. Adding it there means a rebuild and a new checksum, so decide before the review if you want it in revision 1.
  2. **Publishing the 2022 file,** after its review.
  3. **Whether the other years get a new revision** with the Rules sheet. The script is ready. Each year needs a line in its list of changes.

- **What the skill should learn:**
  - A report that recommends something doesn't show that it happened. Say who proposed it, unless a later document confirms it.
  - Before trusting a break test, check that the break was made.

### Added after the report

_(2026-12-20, by the planner session. Henrik agreed to disclose row 18706, the report's question 1.)_

- **A note on the unexplained corporate fees,** on the pages for 2022 to 2026, under "Where the money comes from", with a line in each page's account of its reviews. The rows are 18706 (2022), 5781 (2023), 5227 (2024), 7072 (2025) and 6072 (2026).
- **One new line on the 2022 spreadsheet's Open items sheet,** "Fees in the corporate accounts", from `scripts/product_notes.py`.
- **An entry in `notes/known-data-problems.md`,** with a lead on parking tags that the pages don't mention.
- **The draft was rebuilt,** 2026-12-20 at 09:09. The script matched 19,724 rows and 244 totals with `output/`. Compared cell by cell with the earlier draft, only the new line and the time differ. I didn't look at the rebuilt sheets as images. **Review this exact file, and don't rebuild it:**

  `sha256 959cca855e8dcbd2f37cdf5d9140e584d2320830b8eaa0451ad50aa6273225f6`
- **The other years' spreadsheets** get the note when all the years are updated together.

The review covers these additions too.

## Review

_(fresh session, Claude Opus 5.5, 2026-12-20)_

**Result:** the work is sound, and all three parts and the later additions are done. I found no wrong figure, quote, page number or row count, and nothing near the 1% line of rule 8. The spreadsheet can be published as it is. The follow-ups are wording that this review puts out of date, and a few optional small points. None needs a rebuild. I fixed nothing.

**The file I reviewed:** `data/products/2022.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-20 at 09:09. It was unchanged when I finished:

`sha256 959cca855e8dcbd2f37cdf5d9140e584d2320830b8eaa0451ad50aa6273225f6`

**What I checked,** with my own code, reading the spreadsheet file directly:

- **Dropped rows and double counting: none.** The Rows sheet has each of the 19,714 rows of the City's workbook once, with the same labels and amounts (−1,003,351,699.34 in all), and the 10 added rows, marked "Added". Every row matches `output/2022.normalized-budget.csv`.
- **Totals: pass.**

  | | Spreadsheet, and my own sums |
  |---|---:|
  | Rows | 19,724 |
  | Revenues | 13,943,526,227.41 |
  | Expenses | 11,935,915,395.71 |
  | Operating surplus | 2,007,610,831.70 |
  | Net internal transfers | 2,007,610,831.82 |
  | Surplus without the expected COVID-19 support | $608.5M |

- **Rules sheet: pass.** It has 31 change codes, 34 group codes and the line for transfers (550 rows, 2,007,610,831.82). Every count and amount is a formula, and matches my sums and the approved mappings. I compared the words with the `reason` column and found nothing misleading.
- **Formulas: pass.** No cell shows an error. The only typed numbers outside Rows are the two that the Report names.
- **The notes: pass.** I recomputed the amounts that come from the rows. I read the typed ones on their PDF pages: the variance report, Briefing Note 18, the 2022 financial report, the agenda item, the budget book and the budget notes. I also added up the eight restricted funds from the reserve forecast, which the Report hadn't: $101.1M.
- **The difference from the budget book: explained in full.** The levies ($233.6M) and the Toronto Atmospheric Fund ($9.0M) bring the book's gross and revenue totals to the City file's totals, to the thousand.
- **The page: pass.** The quotes and figures from the five approved budget notes are on the pages cited. The five links work, and each PDF is identical to our copy. No link to a staff version of those five is left. Row 5167 is disclosed as the brief asked, with the inference marked. Links within all five yearly pages work.
- **Status lines and the skill: pass.** The skill has the new step. I ran that step on 2022. The large corporate rows have a label that explains them, or are on the page.
- **The later additions: pass.** The five fee rows have the row numbers, labels and amounts given (18706, 5781, 5227, 7072 and 6072). None of the budget book pages cited has a line with that name or amount, and neither does a search of each whole book. The parking tag lead in `notes/known-data-problems.md` is worked out correctly.
- **Nothing else moved: pass.** `mappings/`, `output/` and `working/` haven't changed since the brief was queued. I rebuilt `output/` for all five years from the City's workbooks, and every row is the same.
- **A scratch rebuild of the 2022 spreadsheet** differs from the draft only in the time.
- **The other years, in scratch copies: pass.** I built 2023 revision 2, 2024 revision 2, 2025 revision 2 and 2026 revision 3. No figure, label, group or rule moved from the revision before. I recomputed every line of their Rules sheets, and all match. The Changes sheet names the Rules sheet as new.
- **Published files: pass.** All five match `revisions.csv`. All 329 files in `data/MANIFEST.sha256` match.
- **Images: pass.** I looked at every page of every sheet in a PDF made from the draft. For Rows, I looked only at the first and last pages. Only long labels on the Rows sheet are cut short. The full label is in the cell.
- **Break tests,** in scratch copies. I confirmed that each break was made. The script stopped all seven, and changed neither the draft nor the list:

  | Test | Message names |
  |---|---|
  | A rule code with no line on the Rules sheet | C25 |
  | A line for a code that isn't in the year | R31 |
  | A note that relies on a row that doesn't exist | row 18706 and the wrong label |
  | An amount typed into a note | the amount and the sentence |
  | A published file altered by one byte | the 2023 file |
  | `--published` with a wrong checksum | both checksums |
  | One dollar changed in `output/` | R12 and both totals |

  `--published` with the checksum above works, and leaves the file unchanged.

**Not checked**

- whether each approved rule is the right judgement. I checked only that it was applied as approved.
- how the file looks in Excel or Google Sheets. I used LibreOffice.
- the `secure.toronto.ca` link for agenda item 2022.EX30.2, which refuses automated checks. I used our copy.
- links that this brief didn't change, such as the download links for the City's detailed budgets

**Problems and follow-ups**

1. **Wording that this review and publishing put out of date.** *Suggested fix:* change all of it in the publishing step.
   - The 2022 page, under "Who has checked it": "haven't been reviewed yet" (line 585) and "It hasn't been reviewed yet" (line 592).
   - The 2023 to 2026 pages: "Not reviewed yet", about the fees note (lines 635, 627, 514 and 458). On the 2025 and 2026 pages the same paragraph lists other, older changes. This review covered only the fees note, so keep those as not reviewed.
   - `CLAUDE.md`: the Status line (the 2022 draft, and "cbrief-001 to cbrief-021"), and the `data/products/` row, which should say "2022 to 2026 so far". `README.md`: the Status line.
2. **"One row for debt charges" isn't quite right for 2022 (optional).** Row 2088, `Debt Charges - Principal` ($137,500), is a second one. The Statement sheet says "the City's single line", rule J04 on the Rules sheet says "The City has one row", and so does the page (line 292). The sheets and the page all disclose row 2088 elsewhere, and no figure is affected. *Suggested fix:* say "one main row" on the page now, and in the spreadsheet with its next revision. It doesn't justify a rebuild.
3. **Two small layout points (optional).** In print, the heading "Judgements about the circle around the City" is left alone at the foot of page 7, on the Open items sheet. The headings of that sheet's two text columns sit slightly left of their text. *Suggested fix:* with the next change to `scripts/export_products.py`.
4. **The Report's two lessons aren't in the skill yet.** *Suggested fix:* add them, with the one below, in the next brief that touches it.

**Questions for Henrik**

1. **Publish the 2022 spreadsheet?** *Recommendation:* yes, this exact file, with follow-up 1 in the same step.
2. **Give the other four years a new revision, with the Rules sheet and the fees note?** *Recommendation:* yes, all together in one brief. The Rules sheet works for each of them. The fees line still has to be written into their notes, and each new file needs its own review.

**What the skill should learn**

- **Before trusting "the rebuild is identical", check that the rebuild ran.** My first one had stopped, because the scratch copy lacked the City's workbooks. The old files were still there, so they compared as identical. Delete the scratch output first, and check that the script finished.

**Usage:** `session_usage.py` at the start: 3 replies, output 1,365. Just before writing this: 19 replies, new input 2,652, cache written 332,839, cache read 1,545,215, output 33,466, working time 9 min. No subagents were used. The session's context was summarized twice along the way.

## After the Review

_(2026-12-20, planner session)_

Henrik approved publishing the file, and adding 2022 to the web site's front page.

- **Published:** the reviewed file, in both formats. The public .ods has the same checksum. All rows of the Google Sheet match it. On two sheets, Google's own downloads round large amounts to 10 digits, as they do for 2023, but the Sheet shows them to the cent. The file is listed in `data/products/revisions.csv`.
- **Follow-up 1:** done. **Follow-up 2:** done on the page. The spreadsheet gets it with its next revision.
- **Follow-ups 3 and 4:** waiting in the [agenda](agenda.md).
