---
title: Name the special levies on the property tax line, in all eight years
status: done
written: 2026-12-21
written_at: 9186b76
depends_on: none (Henrik approved the name and the note on 2026-12-21, below)
---

# cbrief-034: Name the special levies on the property tax line, in all eight years

## Brief

**Goal:** the statement line "Property tax" is called **"Property tax and special levies"** in all eight years, with a note that gives the amount of the levies. The change is in the mappings, `output/`, the explanation pages, and draft spreadsheets: 2026 revision 4, and revision 3 of 2019 to 2025. **No dollar amount changes anywhere.**

**Why:** most people don't think of the special levies as property tax, so a line called "Property tax" hides them. The City puts them in its one large `Tax Levy` row, then sends the same amount to reserves in another row. Today only the note on "Contributions to reserves" mentions them.

**Approval:** Henrik, 2026-12-21, in the session "Special levies in normalized 2026 statement":
- The name "Property tax and special levies", for all eight years.
- One line, not two. The City publishes the levy as one figure, and splitting it would divide a City row.
- The note, with each year's amount. For 2026: "The property tax levy and supplementary taxes, less tax that isn't expected to be collected. Includes $458.8M from special levies for transit and housing, which goes into reserves (see Contributions to reserves)."

*Not approved:* publishing or uploading the new revisions, or deploying the web page. The planner does those after the review, with Henrik's OK.

**The evidence.** In every year, the `Tax Levy` row less the reserve row equals the budget book's levy without the special levies, to the nearest thousand dollars. Checked on 2026-12-21 against `output/` and the books:

| Year | `Tax Levy` row | Reserve row | Special levies, $ | Difference, $ thousands | Budget book, PDF page | Line total, $M (unchanged) |
|---|---:|---:|---:|---:|---:|---:|
| 2019 | 15968 | 15967 | 84,586,103.60 | 4,312,970 | 159 | 4,351.2 |
| 2020 | 5135 | 5134 | 132,159,865.00 | 4,424,468 | 102 | 4,522.5 |
| 2021 | 4992 | 4991 | 181,988,829.00 | 4,489,183 | 101 | 4,652.6 |
| 2022 | 18728 | 5200 | 233,587,843.00 | 4,645,212 | 99 | 4,873.8 |
| 2023 | 5803 | 5802 | 292,482,479.27 | 4,908,091 | 99 | 5,207.7 |
| 2024 | 5230 | 5229 | 354,795,345.27 | 5,303,919 | 105 | 5,678.5 |
| 2025 | 7091 | 7090 | 424,456,346.27 | 5,638,632 | 103 | 6,088.3 |
| 2026 | 6091 | 6090 | 458,753,609.27 | 5,790,534 | 263 | 6,280.7 |

The 2021 and 2022 book figures are taken from our pages, which cite those PDF pages. The others were looked up in the books.

**Inputs**
- `mappings/{2019..2026}.groups.csv` and `mappings/{2019..2026}.expected-totals.csv`
- `scripts/normalize_year.py`, `scripts/export_products.py`, `scripts/product_notes.py`
- `docs/{2019..2026}-budget-restated.md`
- `data/products/revisions.csv` and the published files it lists
- The Report of [cbrief-032](cbrief-032-update-spreadsheets.md) and the Review in [cbrief-033](cbrief-033-update-pages.md), for how the last update was built and checked

### Part 1: mappings and output

1. In each `groups.csv`, change the group of rules R05 and R06 to the new name. In R05's reason, add that the `Tax Levy` row includes the special levies, with the year's amount and the reserve row. Record Henrik's approval and its date in the form that `normalize_year.py` accepts, and keep the earlier approval visible.
2. In each `expected-totals.csv`, rename the line. The amount and the row count (5) stay the same.
3. Rebuild `output/` for all eight years. Only the group name and `produced_on` should change, on 5 rows of each `normalized-budget.csv` and 1 line of each `statement.csv`.

### Part 2: scripts and spreadsheets

1. **Shared words in `product_notes.py`:** the line's name and note in `REVENUE`, using the existing `{levies}` figure. Also R05's plain name, now "Property tax levy and supplementary taxes": make it "Property tax levy, with the special levies, and supplementary taxes".
2. **2019 has its own note** for this line, which mentions a smaller tax levy (row 15919). Keep that, and add the special levies sentence. The script stops if a year's note has a line name that isn't on the statement.
3. **The note on "Contributions to reserves" stays as it is.** It says "special property tax levies", which is accurate and explains what they are.
4. **A renamed line must not be reported as moved figures.** `compare()` in `export_products.py` matches figures by their labels, so the old name would show as gone and the new one as new, each "not listed" in the other revision. Give it a list of renamed lines, kept in `product_notes.py` by year and revision. Then the Changes sheet can say "No figure moved", with 5 rows that have a different group. It must still catch a real change on a renamed line: show this with a break test on a copy.
5. **The "reviewed" text of each year** will be out of date. For 2025 and 2026 it says that the latest review covered revision 1 and revision 2. For every year, `UPDATE_REVIEW` describes the last update. Say what is true: the joint review of 2026-12-20 covered the last published revision, and this revision changes a name and notes only. Don't say that this revision has been reviewed. "It is published only after a separate AI review" is fine.
6. **Changes sheet:** one item for each year, such as: "The line Property tax is now called Property tax and special levies, and its note gives the amount of the levies. They were always in this line. No figure changed."
7. **Layout:** the longer name and note must fit on the Statement, Inside each group, and any other sheet that shows them. Look at the sheets as images for 2019 (the longest note) and 2026.
8. **Build the eight drafts,** one year at a time, so that only one copy of LibreOffice runs. Don't touch the published files. Don't rebuild a year after the Report gives its checksum.

### Part 3: the pages

On each page in `docs/`:
1. The statement table: the new name, and the amount of the special levies in the note, in the page's own style.
2. The sentence or bullet on the levies under internal transfers: add that the same money is in the revenue line.
3. Anywhere else that names the **line**, such as the "Property tax" column entry in the 2021 (line 402) and 2022 (line 386) tables, and "Property tax includes …" on the 2019 to 2022 pages. Leave the words "property tax" where they mean the tax itself, such as "Property tax the City pays".
4. A "Changes since revision 2" entry (2026: revision 3), matching the Changes sheet. Keep the earlier list below it.
5. "Who has checked it" stays true: this change hasn't been reviewed yet.
6. Leave the spreadsheet links on the published revisions, and say that the new revision is coming.

`web/public/index.html` doesn't name the line, and already says that the levies are included. Its links, and the ones in `README.md`, change only at publishing.

**Checks**
- **Output:** a separate throwaway script compares old and new `output/` for every year, from git. Every row and every dollar is the same, and only the group name and `produced_on` differ, on the rows named in Part 1. Fails if any amount, row count or other column differs.
- **Levies:** the same script recomputes the evidence table above from `output/`. Fails if the note's amount differs from the reserve row, or if that row isn't in "Contributions to reserves".
- **Drafts:** `export_products.py`'s own comparison passes, and a separate reading of each .ods finds the new name, the right amount in the note, and the same figures as the published revision, cell by cell. Explain every difference in text.
- **Leftovers:** search `mappings/`, `output/`, `scripts/`, `docs/`, `ai-scripts/`, `web/` and the skill for "Property tax". Every use left means the tax, not the line.
- **Pages:** `check_page.py YEAR --web` on all eight, with no failures. Give the counts before and after.
- **Published files:** every file listed in `revisions.csv` still matches its checksum.
- One table in the Report, one row per year: rows, line total, levies in the note, operating surplus, draft's file name, sha256.

**Output:** the 16 mapping files, `output/`, the two scripts, eight new `.ods` files in `data/products/`, the eight pages, and this brief's Report.

**Out of scope:** `data/` other than the drafts, `working/`, `revisions.csv`, Drive, `web/`, `README.md`, `CLAUDE.md`, `sessions/agenda.md`, and the small follow-ups listed in the agenda. Don't split the line, and don't change how the levies are treated.

**Done when:** the checks pass, the Report has the table, and the session has committed and pushed the files it changed, by name. Use `git -c http.postBuffer=20971520 push` for the .ods files. Then a fresh session reviews it before anything is published. Tell the planner when you finish, or Henrik if no planner session is open.

**At publishing** (the planner, after the review and Henrik's OK): upload the eight files, list them with `--published`, and update the links on the pages, the front page and `README.md`, the "Who has checked it" sections, and the revision numbers in `CLAUDE.md`. Then deploy.

## Report

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). `ai-scripts/session_usage.py this`, just before the commit: 2026-12-21 05:45 to 2026-12-21 06:03, working time 18 min 23 replies, new input 48, cache written 260,253, cache read 2,146,327, output 35,704. The session's context was summarized once, so this may leave out the first part. No `/usage` reading was taken.
- **Built:**
  - **Mappings:** in `mappings/{2019..2026}.groups.csv`, the group of R05 and R06 is now "Property tax and special levies", and R05's reason gives the Tax Levy row, the special levies and their reserve row. The line has the new name in `{year}.expected-totals.csv`. The status of these rows keeps its earlier approval and adds "and 2026-12-21".
  - **`output/`:** rebuilt by `scripts/normalize_year.py`, all eight years.
  - **`scripts/product_notes.py`:** the line's name and note, R05's plain name, the 2019 note, the review text, one list of changes for all years, and `"renamed"` in each year's block.
  - **`scripts/export_products.py`:** `compare()` takes the renamed names for a revision. It puts the older figures under the new names, on the Statement and Inside each group sheets only, before it compares. It stops if the old name isn't in the older file, if the new name was already used there, or if the newer file still has the old name. Two columns are wider: the group on Inside each group (26 to 36) and the statement line on Rows (27 to 31).
  - **Drafts:** revision 4 of 2026 and revision 3 of 2019 to 2025, built one at a time. Not published or uploaded.
  - **Pages:** the statement line and its note, the sentence on the levies under internal transfers, the other places that name the line (2019 to 2022), a "Changes since" section above the earlier one, a note by the spreadsheet links that the next revision is coming, and a paragraph in "Who has checked it" saying that nobody has reviewed this change yet.

  | Year | Rows | Line total, $ | Levies in the note (exact, $) | Operating surplus, $ | Draft | sha256 |
  |---|---:|---:|---:|---:|---|---|
  | 2019 | 19,434 | 4,351,174,028.65 | $84.6M (84,586,103.60) | 1,691,886,611.49 | `2019.pro-forma-normalized-statement.revision-3.ods` | `5dc3264781e4fa8ced10a4ffa12b3fcd26caf7cb44eca6c44e5af430c93539d3` |
  | 2020 | 17,788 | 4,522,459,902.05 | $132.2M (132,159,865.00) | 1,821,276,042.69 | `2020.pro-forma-normalized-statement.revision-3.ods` | `b5cf7577a42aa7cc03b6e2e33ae5fa64d0856e47441caec953139520c7169f70` |
  | 2021 | 17,133 | 4,652,601,218.05 | $182.0M (181,988,829.00) | 1,953,456,641.56 | `2021.pro-forma-normalized-statement.revision-3.ods` | `0f6d6d29480067ffe4022e60cfba7dad919f41ab82659f13feca1e1208afbd2b` |
  | 2022 | 19,724 | 4,873,791,334.05 | $233.6M (233,587,843.00) | 2,007,610,831.70 | `2022.pro-forma-normalized-statement.revision-3.ods` | `7f7f1779f319d34c5618cf6734e8d7ab3f6a3f33c3395dc5eb7da4034f01ae23` |
  | 2023 | 20,137 | 5,207,658,876.83 | $292.5M (292,482,479.27) | 2,123,228,483.02 | `2023.pro-forma-normalized-statement.revision-3.ods` | `469ad423db6ea412939eed5e8263cda1443bde2c7e3a7564d77cb634b81d1be7` |
  | 2024 | 18,595 | 5,678,521,620.13 | $354.8M (354,795,345.27) | 1,638,901,426.54 | `2024.pro-forma-normalized-statement.revision-3.ods` | `0907a898a76b64d721cf6f5d9e02f07b238dab30be66d4d5fb3ba370bea4291d` |
  | 2025 | 20,562 | 6,088,347,041.58 | $424.5M (424,456,346.27) | 1,817,218,349.76 | `2025.pro-forma-normalized-statement.revision-3.ods` | `0feafb8999c26c39764d0f17c0525c127a9b3611fa9defdc38bd487902f8845d` |
  | 2026 | 18,044 | 6,280,741,668.83 | $458.8M (458,753,609.27) | 1,249,120,858.94 | `2026.pro-forma-normalized-statement.revision-4.ods` | `060920968c5bc43ce28e63a3786ce02d333c108bfe373605d7f1d0edf438e69d` |

- **Check results:**
  - **Output:** in all eight years only `group` (5 budget rows and 1 statement line) and `produced_on` differ from commit b6a942c. Every amount and row count is the same.
  - **Levies:** in every year the special levies equal the reserve row they go into, and that row is a transfer in Contributions to reserves. The Tax Levy row less the levies equals the brief's figures in thousands of dollars. I took those figures from the brief, and didn't look them up in the budget books again.
  - **Drafts, by the script:** "No figure moved" in all eight, with 5 rows that have a different label, group or rule.
  - **Drafts, read separately:** a throwaway script read each .ods file directly, without LibreOffice or our scripts, and compared it cell by cell with the published revision. All 306,538 numbers in the eight files are the same, and so is every formula. The text differs only in the line's name, its note, R05's plain name (on Inside each group and Rules), the statement line of 5 rows on Rows, the date of the grouping rules, and the paragraph on the revision and its review at the top of the Statement sheet. The Changes sheet has a new section, and wasn't part of this comparison.
  - **Break test,** on copies of the 2019 figures in memory: with the rename list, 0 figures moved. Without it, 16 did. A change of $0.0101 or $100 to the renamed line, of $1 million to R05, or of $1 to one of its rows was each reported as 1 moved figure. A wrong old name, a newer file that still has the old name, and a new name already in use each stopped the script.
  - **Layout:** I looked at the 2019 and 2026 sheets as images: Statement, Inside each group, Rules and Changes. The new name and the longer notes fit.
  - **Leftovers:** every "Property tax" left in `mappings/`, `output/`, `scripts/`, `docs/`, `ai-scripts/`, `web/` and the skill means the tax, or is the old name in a list of changes or in the rename list. The Changes sheets still use the old name in the figures listed for earlier revisions, which is what those revisions called it.
  - **Pages:** `check_page.py YEAR --web`, passed / failed / not checked:

  | Year | Before | After |
  |---|---|---|
  | 2019 | 526 / 0 / 421 | 528 / 0 / 425 |
  | 2020 | 471 / 0 / 422 | 473 / 0 / 426 |
  | 2021 | 617 / 0 / 492 | 619 / 0 / 496 |
  | 2022 | 643 / 0 / 482 | 645 / 0 / 486 |
  | 2023 | 641 / 0 / 472 | 643 / 0 / 476 |
  | 2024 | 610 / 0 / 492 | 612 / 0 / 496 |
  | 2025 | 484 / 0 / 406 | 486 / 0 / 410 |
  | 2026 | 438 / 0 / 373 | 440 / 0 / 377 |

  - **Published files:** all 17 files in `revisions.csv` still match their checksums.
- **What the brief got wrong:** nothing that changed a figure. It doesn't mention two things that the new name needed: R05's plain name is also a label that the comparison uses, so it had to be in the rename list, and two columns had to be wider.
- **Left out, and why:**
  - **Publishing, uploading and deploying:** not approved. The pages link to the published revisions.
  - **The pages after the review:** the paragraph "Nobody has reviewed the change since revision 2 yet" (2026: revision 3), the notes that a new revision is coming, and the links must change when the drafts are reviewed and published.
- **Decisions still needed from Henrik:** none. One was settled after the report:
  1. **The 2019 note names the City Building Fund and the Scarborough subway,** where the other years say "transit and housing". I matched the 2019 note on Contributions to reserves, which already names them. **Henrik decided on 2026-12-21 to keep it as it is.**
- **What the skill should learn:**
  - **A renamed line is a label change, not a moved figure.** List it as a rename, so that the comparison matches old and new figures by name, and test that a real change on that line is still caught.
  - **When a name changes, check every place that uses it as a label,** including plain rule names and column widths, not only the statement.

## Review

_(fresh session "Cbrief (budgetpedia)", Claude Opus 5.5, 2026-12-21)_

**Result:** the brief is done. Only the line's name, its note and the wording around them changed. No dollar amount, row count or share moved in any year. I found no wrong figure, and nothing near the 1% line of rule 8, so this review ends the work.

- **The eight drafts can be published as they are.** Their checksums are below.
- **The pages can go out with them,** once the sentences that say the change isn't reviewed or published yet are updated (follow-up 1).

I changed no page, spreadsheet, script or mapping.

- **Totals recomputed from the original files:** pass. I used my own code on the City's workbooks and the approved mappings. Every City row matches `output/` in amount and program. The new line has 5 rows each year, and equals the statement and the expected totals to the cent. So do the other operating groups.

  | Year | City rows used | Rows with added ones | Property tax and special levies | Share of revenue | Operating surplus |
  |---|---:|---:|---:|---:|---:|
  | 2019 | 19,428 | 19,434 | 4,351,174,028.65 | 35.8% | 1,691,886,611.49 |
  | 2020 | 17,779 | 17,788 | 4,522,459,902.05 | 36.4% | 1,821,276,042.69 |
  | 2021 | 17,127 | 17,133 | 4,652,601,218.05 | 35.5% | 1,953,456,641.56 |
  | 2022 | 19,714 | 19,724 | 4,873,791,334.05 | 35.0% | 2,007,610,831.70 |
  | 2023 | 20,127 | 20,137 | 5,207,658,876.83 | 34.8% | 2,123,228,483.02 |
  | 2024 | 18,585 | 18,595 | 5,678,521,620.13 | 36.9% | 1,638,901,426.54 |
  | 2025 | 20,552 | 20,562 | 6,088,347,041.58 | 35.9% | 1,817,218,349.76 |
  | 2026 | 18,034 | 18,044 | 6,280,741,668.83 | 37.1% | 1,249,120,858.94 |

- **Dropped rows, double counting, unexplained jumps:** none.
  - **Old `output/` against new:** only the group's name (5 budget rows and 1 statement line a year) and `produced_on` differ. A fresh rebuild gives the same 32 files.
  - **The levies aren't counted twice.** Each year's row that puts the levies into reserves is a transfer, not an expense, and equals the amount in the note.
  - **Drafts against the published revisions:** I read the files directly. All 306,538 numbers and every formula are the same. Outside the Changes sheet, 12 text cells differ in each file, all of them expected. No cell shows an error.
- **Mappings applied as approved:** pass. The changes are the name in rules R05 and R06, R05's reason, the status dates, and the line's name in the expected totals. The rows and amounts quoted in the reasons are right.
- **The brief's evidence table, looked up again in all eight budget books:** pass. The planner supplied the brief's figures, and asked for this check because the running session had used them as given. In thousands of dollars:

  | Year | PDF page | Levy before the special levies | City Building Fund | Scarborough transit | Special levies |
  |---|---:|---:|---:|---:|---:|
  | 2019 | 159 | 4,312,970 | 43,887 | 40,699 | 84,586 |
  | 2020 | 102 | 4,424,468 | 91,461 | 40,699 | 132,160 |
  | 2021 | 101 | 4,489,183 | 141,290 | 40,699 | 181,989 |
  | 2022 | 99 | 4,645,212 | 192,889 | 40,699 | 233,588 |
  | 2023 | 99 | 4,908,091 | 251,784 | 40,699 | 292,483 |
  | 2024 | 105 | 5,303,919 | 314,096 | 40,699 | 354,795 |
  | 2025 | 103 | 5,638,632 | 383,757 | 40,699 | 424,456 |
  | 2026 | 263 | 5,790,534 | one figure for both | – | 458,754 |

  For 2019 to 2025, the book's own total with the levies matches the detailed budget's "Tax Levy" row, within $1 thousand of rounding. For 2026 the book's total can't be used (follow-up 3).
- **The scripts:** pass. I read the changes to `export_products.py` and `product_notes.py`. On 2023, in memory, a change of $1,000 or of 0.001 in a share on the renamed line, the two rules or the total was reported each time, and so was a missing figure. A wrong old name stopped the script.
- **The pages:** `check_page.py --web` has no failures on any page, with the same counts as the Report. I read the changed lines on all eight. Where "Property tax" alone remains, it means the tax itself, or the old name in a list of changes.
- **Other files:** every file in `data/MANIFEST.sha256`, and all 17 published spreadsheets, match their checksums. Nothing outside the brief's scope changed.

  The drafts I reviewed:

  | Year | Revision | sha256 |
  |---|---:|---|
  | 2019 | 3 | `5dc3264781e4fa8ced10a4ffa12b3fcd26caf7cb44eca6c44e5af430c93539d3` |
  | 2020 | 3 | `b5cf7577a42aa7cc03b6e2e33ae5fa64d0856e47441caec953139520c7169f70` |
  | 2021 | 3 | `0f6d6d29480067ffe4022e60cfba7dad919f41ab82659f13feca1e1208afbd2b` |
  | 2022 | 3 | `7f7f1779f319d34c5618cf6734e8d7ab3f6a3f33c3395dc5eb7da4034f01ae23` |
  | 2023 | 3 | `469ad423db6ea412939eed5e8263cda1443bde2c7e3a7564d77cb634b81d1be7` |
  | 2024 | 3 | `0907a898a76b64d721cf6f5d9e02f07b238dab30be66d4d5fb3ba370bea4291d` |
  | 2025 | 3 | `0feafb8999c26c39764d0f17c0525c127a9b3611fa9defdc38bd487902f8845d` |
  | 2026 | 4 | `060920968c5bc43ce28e63a3786ce02d333c108bfe373605d7f1d0edf438e69d` |

- **Problems and follow-ups:**
  1. **When the drafts are published,** update the sentences on each page that say nobody has reviewed the change, that a revision is coming, or that it isn't published yet, along with the spreadsheet links. The Report says this too.
  2. **The parts in the 2025 page's note don't add up to the line** (`docs/2025-budget-restated.md`, line 90). It leaves out the smaller levy of $6.3 million (row 7048), which the pages for 2019 to 2024 list. This is older than this brief, and the line's total is right. Suggested: "The levy (6,063.1, including 424.5 from special levies), supplementary taxes (52.5) and a smaller levy (6.3), less tax that isn't expected to be collected (33.5)." The 2026 note gives no parts, but doesn't mention its smaller levy either (row 6054, $6.3 million).
  3. **The 2026 budget book has a total that looks like a slip.** On PDF p. 263, "TOTAL LEVY OPERATING BUDGET, INCL. CBF" shows 458,754 for 2026, which is the special levies alone. With the levy of 5,790,534 it would be 6,249,288. The line above it, "TOTAL LEVY OPERATING BUDGET", shows (0), because the 2026 column subtracts the tax itself first. Our figures don't use this total. It's worth a line in `notes/known-data-problems.md`, so that nobody quotes it.

  **Not checked:** whether the new name is the right judgement; the drafts for 2020, 2021, 2023, 2024 and 2025 as images (I looked at the Statement sheet for 2019, 2022 and 2026, and a few other sheets for 2019); any draft in Excel or Google Sheets; a fresh rebuild of the drafts; and the figures that `check_page.py` lists as "not checked".
