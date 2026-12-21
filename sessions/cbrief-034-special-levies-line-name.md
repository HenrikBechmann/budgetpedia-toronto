---
title: Name the special levies on the property tax line, in all eight years
status: queued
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

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
