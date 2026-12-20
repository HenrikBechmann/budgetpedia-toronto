---
title: Apply the 2022 review's follow-ups, then build the 2022 spreadsheet with a Rules sheet
status: queued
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

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
