---
title: All eight years in one table, to download, with its guide
status: queued
written: 2026-12-24
written_at: 948243a
depends_on: none (the eight points on terms and the table, approved by Henrik 2026-12-24, are below)
---

# cbrief-056: All eight years in one table

## Brief

**Goal:** one file with every row of all eight years, 2019 to 2026, that people can open in their own tools. Each row keeps the City's labels and our treatment, and gains steady codes and names, so programs, services, categories and sub-categories can be followed across years. A guide for outside readers goes with it. The front page has promised this table as "Next".

**Approval:** Henrik agreed to all eight points on December 24, 2026 ("yes, I agree with all eight"):

1. Say "budget book", not "book tables".
2. Keep "restated": a year is restated, and the result is the normalized statement.
3. "Added row" is our word for a row we add. The files keep the mark `journal`, and the guide explains it.
4. In public, say "adds up to the City's figures" and "adds up to zero". "Reconciles" and "balances" are for our own notes.
5. The table is called "All eight years in one table", and its file is `2019-2026.normalized-budget.csv`.
6. Signs as in the City's files: expenses positive, revenues negative. Each year adds up to zero within a dollar. No second column with the signs turned around.
7. Add our codes, and one steady name each, for programs, services, categories and sub-categories.
8. Each year's own dollars only. Prices and population go in a small separate table.

The codes and names are already approved, in the mapping files. This brief makes no new mapping.

**Inputs:**

- `output/{year}.normalized-budget.csv` for the eight years: 23 columns, 151,417 rows
- `output/{year}.statement.csv` and `working/{year}.operating-budget.csv`, for the checks
- `mappings/codes.programs.csv`, `codes.services.csv`, `codes.categories.csv`, `codes.sub-categories.csv`
- `mappings/trend-notes.csv`
- `data/summaries/toronto.price-index.csv` and `toronto.population.csv`
- `data/products/revisions.csv`, for each year's latest published revision

**Reuse the code lookups, don't write new ones.** `ai-scripts/check_codes.py` has `codes_for(level, year, True)` and `key_of()`. `scripts/export_dashboard.py` has `program_codes()`, `level_codes()`, `trend_notes()` and `line_of()`. A code's steady name is its `display_name` in the latest year it has. Import from these files and don't edit them, because cbrief-055 changes `export_dashboard.py`.

**Output:**

1. **`scripts/export_all_years.py`,** which writes everything below except the guide.

2. **`output/2019-2026.normalized-budget.zip`,** holding:

   | File in the zip | What it is |
   |---|---|
   | `2019-2026.normalized-budget.csv` | The table |
   | `2019-2026.prices-and-population.csv` | For each year: the price index, the population, the area each covers, whether it is an estimate, and the source file |
   | `2019-2026.notes-on-years.csv` | The approved notes on years that can't be compared: id, kind, years, statement lines, codes, text, source |
   | `guide.md` | A copy of the guide, with its links made absolute |

   - **Why a zip:** a trial on December 24 made a CSV of 59 MB, and 3.2 MB zipped. GitHub warns above 50 MB. Commit only the zip.
   - The zip must be the same, byte for byte, when nothing has changed: fixed file order and fixed timestamps. Otherwise every run adds 3 MB to git.
   - Write the CSVs as UTF-8 with a byte order mark, so that Excel shows the dash in some service names correctly.

3. **The table's columns.** Keep all 23 of the yearly files' columns, with their names and values unchanged except `produced_on`. Add nine:
   - `program_code`, `program_name`, `service_code`, `service_name`, `category_code`, `category_name`, `sub_category_code`, `sub_category_name`
   - `statement_line`: the line of the statement that the row belongs to, from `line_of()`. It's `group` for revenues and expenses, and `adj_category` for transfers, so one column is enough to add up any line. It isn't in the eight points: the planner proposed it, and Henrik approved it (2026-12-24: "keep the statement_line column").

   Put the year, the codes and names, the City's labels and the amount first, then our treatment, then the source columns, and `produced_on` last. Keep the rows in the order of the yearly files, year by year. `produced_on` is the table's own date, and changes only when the contents change.

4. **`docs/2019-2026-all-years-table.md`,** the guide, for outside readers. Start with what to do, and keep it short. It covers:
   - What the table is: approved budgets, not spending; our version, not the City's; partly estimated; a draft prepared with an AI assistant. Credit Budgetpedia and Henrik Bechmann.
   - What one row is, and what every column means.
   - The signs, with an example. Adding up a whole year gives zero within a dollar.
   - **Published and added rows.** 151,346 rows are the City's, and 71 are ours, marked `journal`. The City's own figures are the rows where `row_kind` is `published`. For 2022 to 2026 those alone don't add up to zero, because the City's files leave amounts out. Say why there are added rows, and that a row we split appears once as published, once taken back out, and then in its parts.
   - How to get common figures, each worked out with its answer for 2026: the operating surplus, one statement line, one program's expenses, and the City's own total. Say when to leave out `transfer` rows.
   - **Repeated labels aren't duplicates.** Add them up. Never remove them. `year` with `source_row`, `entry_id` and `entry_line` tells every row apart.
   - Codes and names: use the code to follow a program, because two different services can have the same name (188 names for 200 service codes). Activities and commitment items have no codes, so their names may change between years.
   - A code stays the same through a rename. It doesn't prove that the scope stayed the same. Point to the notes on years.
   - Prices and population: how to adjust an amount, which figures for 2026 are estimates and how, and that the price index measures household costs in the Toronto area, not the City's own costs.
   - Which revision of each year's statement it matches, and links to the eight yearly pages for the evidence behind each change.
   - The licences: the City's notice, CC BY 4.0 for our work, and Statistics Canada's for prices and population. Copy the wording from `README.md`.
   - How to check it, and how to report a problem.

5. **`README.md` and `CLAUDE.md`:** the new file, script and guide, and the sentence in `README.md` that says there's no single table yet.

**Don't change the front page.** Its new wording is approved (Henrik, 2026-12-24: "yes, wording approved"). The planner puts it in once the table is finished, and it goes live when Henrik says to deploy:

> **All eight years in one table:** every row of the City's budgets for 2019 to 2026, with our treatment beside it. [Read the guide] first, then [download the table] (.zip, about 3 MB).

It goes under the table of yearly statements, and the sentence beginning "Next: all eight years in one table" comes out. Both links go to GitHub, so there's only one copy to keep current.

**Checks,** each written to fail, and run on the CSV read back from inside the finished zip:

1. **Rows by year** equal the yearly files: 19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044. Total 151,417, of which 71 are `journal`.
2. **Every value** in the 22 columns kept unchanged equals the yearly file's, row by row, in order. Compare text, not numbers.
3. **Each year adds up to zero** within a dollar, in exact decimals.
4. **Published rows equal the City's rows,** in count and in dollars by year, against `working/`. The only rows missing are the 2021 filler rows. Report how many, and that they hold $0.
5. **Every row has all four codes and names,** and each code has one name throughout.
6. **By statement line:** adding up `statement_line` gives every line of every year's `statement.csv`, to the cent, with none left over on either side.
7. **No two rows** have the same `year`, `source_row`, `entry_id` and `entry_line`.
8. **The script run twice** gives the same zip, byte for byte.
9. **Every figure in the guide** is recomputed from the CSV in the zip, using the steps that the guide gives.
10. **It opens as a reader would open it:** in LibreOffice, with all its rows and the dash in the service names correct.
11. **Nothing else in `output/` changes.** Others read those files from GitHub every day.

**Working alongside others:**

- It can run beside cbrief-055, because it doesn't touch the dashboard. That brief adds three notes to `trend-notes.csv`. Whichever finishes second runs `export_all_years.py` again, so that the zip has them.
- Check with the Budgetpedia planner for a Workboxes hold before opening LibreOffice or running anything heavy.

**Out of scope:** the front page and the dashboard; inflation-adjusted or per-resident columns; codes for activities or commitment items; the Organization and function groupings; an .ods or Google Sheets version; any change to the yearly files.

**Done when:** the zip, guide and script are committed, and all eleven checks pass on the committed zip.

## Report

## Review
