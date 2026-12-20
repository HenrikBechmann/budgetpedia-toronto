---
title: Correct what the pages say about the Exhibition Place grant, then build the 2023 spreadsheet
status: done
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

_(2026-12-19)_

Both parts are done, and every check passes except one part of the break tests: the script still can't tell when a draft's *words* were edited. Only the checksum protects those. The draft is ready for its review. It isn't listed as published.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). I took no reading at the start, so these figures are for the whole session, read just before this Report was written. `session_usage.py`: 18:41 to 18:58, working time 18 min, 34 replies, new input 5,140, cache written 611,855, cache read 2,990,413, output 56,277.

- **Built:**
  - `data/products/2023.pro-forma-normalized-statement.revision-1.ods`, made 2026-12-19 at 18:58. **Review this exact file, and don't rebuild it:**

    `sha256 e4dc7e3049ed312322b3a906acf418908147af400bb3dce84da8f8aaf2211d67`
  - **Part 1:** all six items, in the four pages, D01's reason, `notes/known-data-problems.md` and step 4 of the skill.
  - **`scripts/product_notes.py`:** the 2023 block. The other years' text is the same. The figure for vacancy rows moved from the shared list to the three years that use it, because 2023 has no such rows.
  - **`scripts/export_products.py`:**
    - A year can have a revenue line that the others don't, and a line under the operating surplus that leaves one revenue line out. 2023 uses both for the COVID-19 support.
    - The script also stops when *one* label in a list of several matches nothing, when a row count is zero, and when a note is for a line that isn't on that year's statement. The old check missed all three.
    - Rows on the Open items sheet are a little taller, because one note lost its last word in a trial build. This will show in the next revisions of the other years too.

- **Check results:**
  - **Part 1: pass.** A script recomputed the four sums from `working/`: 17,772,458, 18,224,747, 17,150,153 and 33,448,673. All match the notes. `normalize_year.py 2023` left every file in `output/` unchanged. D01's reason is the only change in `mappings/`. No sentence still says that the notes call the grant City funding.
  - **Figures: pass.** The script matched 20,137 rows and 102 totals with `output/`. A throwaway script, which reads the file's XML and the City's workbook and shares no code with ours, gives:

    | | Result | Expected |
    |---|---:|---:|
    | Rows | 20,137 (20,127 + 10) | 20,137 (20,127 + 10) |
    | Revenues | 15,009,835,734.93 | 15,009,835,734.93 |
    | Expenses | 12,886,607,251.91 | 12,886,607,251.91 |
    | Operating surplus | 2,123,228,483.02 | 2,123,228,483.02 |
    | Net internal transfers | 2,123,228,482.99 | 3 cents less than the surplus |

    It compared the row number, program, commitment item and amount of all 20,127 City rows with the workbook: 0 differ and none is missing. Without the expected COVID-19 support, the surplus is $1,190.5M.
  - **Amounts in the notes: pass.** Every other amount is worked out from `output/` when the file is built. These are typed, because they come from a document. I read each page in full:

    | Amount | Source |
    |---|---|
    | $109.9M of COVID-19 support received | variance report for 2023, PDF p. 2 |
    | $495M of debt principal | 2023 financial report, PDF p. 73 |
    | $333M of the City's own interest | 2023 financial report, PDF p. 83 |
    | $0.3M of development charges in row 5754 | Appendix 3 to the staff budget report, PDF p. 1 |
    | $34.9M of casino money | budget book, PDF p. 103 |
    | $272.8M, Toronto Community Housing's yearly subsidy | budget book, PDF p. 100 |
    | $23.027M and $10.754M, its one-time payments | agenda item 2023.MPB4.1, PDF p. 7 |

  - **Formulas: pass.** No cell shows an error. The only typed number outside Rows is the zero for transfers on the line "The City's detailed budget", as in the other years.
  - **Images: pass, with one exception in print.** I looked at pages 1 to 9 and 204, which are every sheet and the first and last pages of Rows. Most were trial builds. Apart from the time, the last trial's contents are identical to the real file's, and I looked at page 1 of the real file. Page 1 shows nominal figures, the statement base, revision 1, the date and time, and the credit. The exception: in print, the longest labels on the Rows sheet are cut short by the next column. The cells hold the full text. This session didn't change that layout, which all the years share, so I left it.
  - **Other years: pass.** Built in scratch copies only, with the final scripts. 2024's trial needed a made-up list of changes, which isn't in the real script.

    | Trial | Rows | Figures on the other sheets | Moved |
    |---|---:|---:|---:|
    | 2024 revision 2 against revision 1 | 18,595 | 302 | 0 |
    | 2025 revision 2 against revision 1 | 20,562 | 294 | 0 |
    | 2026 revision 3 against revision 2 | 18,044 | 283 | 0 |

  - **Published files: pass.** All four match `revisions.csv`, and all 146 files in `data/MANIFEST.sha256` match.
  - **Break tests,** in scratch copies:

    | Test | Stopped? |
    |---|---|
    | A figure's filter matches nothing | Yes |
    | An open item's filter matches nothing | Yes |
    | One label of several matches nothing | Yes |
    | An amount typed into a note | Yes |
    | A typed figure without a PDF page | Yes |
    | A note for a line that doesn't exist | Yes |
    | A row named with the wrong label | Yes |
    | `--published` with a wrong checksum | Yes |
    | Edited words, with the reviewed file's checksum | Yes |
    | An edited amount, with the edited file's own checksum | Yes, by the figure check |
    | **Edited words, with the edited file's own checksum** | **No. It was listed as published** |

    The unedited draft with its own checksum was listed, as it should be. The test that failed is the known limit from cbrief-017. It's why the checksum must come from the review, and never from the file.

- **What the brief got wrong:**
  - **"The City hadn't secured it" is too strong for part of the money.** The Public Health budget notes say of some of that program's COVID-19 costs: "100% funding for eligible expenses has been committed by the Ministry of Health" (PDF p. 18, footnote 1). Public Health is $87.4M of the $932.8M, and received $68.5M. So the spreadsheet says that the support "wasn't certain", not that it "hadn't been committed". The 2023 page and the mappings still say the latter. See question 1.
  - **Development charges are 7 rows, not 6.** One is zero, and the page leaves it out. The amount is right. The sheet "Inside each group" shows 7.

- **Also found:** the 2026 notes for Exhibition Place give the 2025 budget's total revenue as $69,913 thousand. Our 2025 rows give $67,412,517, about $2.5M less. The difference isn't in the sundry line, so part 1 still holds. I didn't look into it further.

- **Left out, and why:**
  - **The link on the 2023 page, listing and uploading.** Out of scope.
  - **`CLAUDE.md`.** Not in this brief's output, but it still says that 2023 "has no spreadsheet yet". I suggest "Its spreadsheet is a draft, not published yet."

- **Decisions still needed from Henrik:**
  1. **The words "had not been committed" on the 2023 page** (two places), and "not committed" in the notes for rule C23 and group rule R22. I recommend "wasn't certain" in all of them, plus a sentence on the page about the Public Health money. Changing C23's note also changes the text in `output/`, but no figure. The spreadsheet doesn't show that note.
  2. **Publishing the 2023 file,** after its review.

- **What the skill should learn:**
  - Before saying that expected money was or wasn't committed, read the budget notes of the programs that would get it. The total can be uncertain while part of it is promised.
  - When a filter lists several labels, check that each one matches something. A total can look reasonable with one label missing. The script now does this.
  - After changing a note, look at the page image again. A row's height is only an estimate, and the last word can disappear.

## After the Report

_(2026-12-19, planner session)_

Henrik approved the wording in question 1. These changes came after the Report, so its statements about `mappings/` and `output/` describe the files before them:

- **The 2023 page** says that the expected COVID-19 support "wasn't certain", in two places. A new paragraph covers the Public Health money that had been promised.
- **Mappings:** the wording of rules C23 and R22, and the matching line in `2023.expected-classification.csv`.
- **`output/2023.normalized-budget.csv`:** the flag on row 5794. No figure changed.
- **`CLAUDE.md`:** the 2023 spreadsheet is a draft, not published yet.

The spreadsheet wasn't rebuilt. Its checksum is still the one in the Report.

## Review

_(fresh session, Claude Opus 5.5, 2026-12-19)_

**Result:** the work is sound, and the draft spreadsheet is safe to publish as it is. No figure, label, rule or quote is wrong, in the spreadsheet or in the changed wording. There are five small follow-ups, and none needs a new build. I fixed nothing.

- **sha256 of the file reviewed:** `e4dc7e3049ed312322b3a906acf418908147af400bb3dce84da8f8aaf2211d67`. It is the one in the Report. The file still had this checksum when I finished.

**What I checked**

- **Part 1, the Exhibition Place wording: pass.**
  - I added up the four sums from the workbooks with my own code: 17,772,458, 18,224,747, 17,150,153 and 33,448,673. I read both tables in the notes as images, and all four match.
  - The grant has an equal expense in every year from 2022 to 2026. The larger row has one from 2022 to 2025, and not in 2026, as the pages say.
  - No sentence still says that the notes call the grant City funding. The mayor's list has the same reserve contributions as the staff list, $298,958,588.
- **The changes after the Report: pass.** "Wasn't certain" is fair. The footnote about the Ministry of Health is quoted correctly (Public Health notes, PDF p. 18), and the items that carry it add up to $50.4M of the $87.4M. In `mappings/`, only wording changed. In `output/`, only the flag on row 5794 changed. `normalize_year.py 2023` gives the same files.
- **Figures in the spreadsheet: pass.** I read the file's XML with my own script.
  - *Against the City's workbook:* all 20,127 City rows are there once, with the same labels and amounts. They add up to −$1,036,817,808.94. The other 10 are the approved added rows.
  - *Against `output/`:* all 20,137 rows agree.
  - *Totals, added up from the rows:* revenues $15,009,835,734.93, expenses $12,886,607,251.91, operating surplus $2,123,228,483.02. Net internal transfers are 3 cents less. Every statement line agrees.
  - *Formulas:* 307, and no cell shows an error.
- **Amounts in the notes: pass.** I worked out again the ones that come from the rows. For the typed ones, I read the whole cited page, and nothing on it contradicts the note. The special levies and the Toronto Atmospheric Fund do explain the difference from the budget book: 16,166.1 + 292.5 + 9.4 = 16,468.0.
- **Images: pass.** I looked at pages 1 to 9 and 204 of the draft itself. Nothing is cut off except the long labels on the Rows sheet, which the Report names. Page 1 has everything that the brief asks for.
- **Rebuilds, in scratch copies: pass.** A rebuild of the 2023 draft has the same contents except the time. The next revisions of 2024, 2025 and 2026 move no figure, label or rule.
- **Published files and sources: pass.** The four published files match `revisions.csv`, and all 146 files in `data/MANIFEST.sha256` match.
- **Break tests, in scratch copies:** I ran my own, including every kind in the Report's table.
  - The script stopped for every wrong filter, typed amount, missing page number, wrong row and wrong checksum, and wrote nothing.
  - With an edited file's *own* checksum, it caught a changed amount and a changed row label. It didn't catch changed words, as the Report says. It also missed a row whose displayed amount was changed while the stored amount stayed the same. The reviewed checksum stops both, so take it from this Review.
- **Links:** every link within the four pages, and to files in the repository, leads somewhere.

**Not checked:** whether links to outside sites open, whether the PDFs online are the same as our copies, pages 10 to 203 of the printed Rows sheet by eye, and parts of the pages that this work didn't change.

**Problems and follow-ups**

**1. "Not reviewed yet" on the four pages needs updating.** This review covered the corrected Exhibition Place wording on all of them. On the 2023 page it also covered the COVID-19 wording, which that paragraph doesn't mention.
- *Suggested fix, 2023 page:* replace the paragraph with "After that check, we corrected what this page says about the two revenues at Exhibition Place and the expected COVID-19 support. Another Claude session checked both corrections, and the spreadsheet with its notes. It found no wrong figure."
- *Suggested fix, other pages:* say that the Exhibition Place correction has been checked. On the 2025 and 2026 pages, the earlier items in that paragraph are still not reviewed.

**2. The City's 2025 file leaves out $2.5M that the notes show on both sides.** This explains the difference that the Report found at Exhibition Place. It doesn't affect 2023.

| Exhibition Place, 2025 budget, $ thousands | 2026 notes (PDF pp. 8 and 17) | The City's file | Difference |
|---|---:|---:|---:|
| User fees and donations | 51,255 | 48,754.9 | 2,500 |
| Contribution to capital | 2,500 | 0 | 2,500 |
| Total revenues | 69,912.5 | 67,412.5 | 2,500.0 |
| Total expenses | 70,362.5 | 67,862.5 | 2,500.0 |

- The net budget is $450,000 in both. The files don't say why they differ. If the $2.5M were added, our 2025 revenue and surplus would each rise by $2.5M, because a contribution to capital is a transfer.
- *Suggested fix:* add this to `notes/known-data-problems.md`, and a sentence to the weak points on the 2025 page. Don't change the 2025 figures, which follow the City's file.

**3. Some mistakes in the COVID-19 settings stop the script with a raw Python error.** If the extra revenue line is left out, misnamed, or placed after a line that doesn't exist, the script ends in `StopIteration` (lines 228 and 398 of `scripts/export_products.py`). Nothing is written, but the message doesn't say what to fix.
- *Suggested fix:* use `stop()` with the name of the line.

**4. "Internal charges" shows "-0.0" on the sheet "Inside each group".** The rows add up to exactly zero. The minus sign comes from how the spreadsheet program adds decimals. No published file shows it.
- *Suggested fix:* round that formula, so that the next revision shows "0.0" or a dash.

**5. The 2023 page gives two strengths for one inference.** It says that the parking enforcement unit's pay "may be" part of row 5725 (in "Where the money goes"), and later that it is "probably" there. The spreadsheet says "probably".
- *Suggested fix:* "probably" in both places, because the page gives the evidence for it.

**Questions for Henrik**

1. **Publish this draft as it is?** *Recommendation:* yes. Follow-up 4 is the only one that touches the spreadsheet, and it's cosmetic. A new build would need another review.
2. **Make follow-ups 1 to 5?** *Recommendation:* yes, as one small job, along with the link to the spreadsheet on the 2023 page. No figure changes.

**What the skill should learn:** when a program's total differs from the budget notes, compare every category on both sides before looking for an error. An equal difference in revenues and expenses means that the two sources cover different things, and the net budget won't show it.

## After the Review

_(2026-12-19, planner session)_

Henrik approved publishing the file and making the five follow-ups.

- **Published:** the reviewed file, in both formats. The public .ods has the same checksum. Every cell of the Google Sheet matches it. It is listed in `data/products/revisions.csv`, and the 2023 page, `README.md` and `CLAUDE.md` have been updated.
- **Follow-ups:** all five are done. The script changes won't show until the next revision of each year.
- **Not reviewed yet:** those script changes, and the 2025 page's new note on Exhibition Place.
