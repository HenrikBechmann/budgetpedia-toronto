---
title: All eight years in one table, to download, with its guide
status: done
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

Run 2026-12-24 (Claude Opus 5.6), commit 89d7dde. All eleven checks pass, with one condition on check 10.

**What was made**

- `scripts/export_all_years.py` builds the zip in memory, checks it, and writes it only if every check passes. `--check` checks the zip that's there.
- `output/2019-2026.normalized-budget.zip` (3.33 MB): the table (151,417 rows, 32 columns, 62 MB unzipped), prices and population (8 years), the notes on years (23), and the guide.
- `docs/2019-2026-all-years-table.md`, the guide.
- `README.md` and `CLAUDE.md` name the new file, script and guide.

**Checks**

Checks 1 to 7 and 9 were run on the finished zip twice: by the script, and by a separate one that shares no code with it.

| Check | Result |
|---|---|
| 1. Rows | The eight counts in the Brief; 151,417 in all, 71 of them `journal` |
| 2. Kept columns | All 22 are the same as the yearly files, as text and in order |
| 3. Zero | 0.00, 0.00, 0.00, 0.12, −0.03, −0.41, 0.13 and −0.24 dollars, 2019 to 2026 |
| 4. The City's rows | Same labels as `working/`. Only 3,689 filler rows of 2021 are missing, holding $0. Four amounts differ, because the yearly files round them to the cent (at most $0.00003) |
| 5. Codes and names | Every row has all four, with one name per code |
| 6. Statement lines | Every line of all eight statements, to the cent, with none left over |
| 7. Repeated keys | None |
| 8. Built twice | Identical, with the zip deleted in between |
| 9. The guide's figures | All worked out again. The script also refuses any other number in the guide. It caught two wrong totals in the first draft |
| 10. LibreOffice | In LibreOffice 7.0.3, with UTF-8 chosen: all 151,417 rows and 32 columns, no cell different, and the dashes right (S093 and S106). **Without a character set chosen, an automated run read the file as Western European text and garbled the dashes,** although the file starts with the UTF-8 mark. The guide now tells readers to choose UTF-8. The window that a person sees when opening the file wasn't tried |
| 11. Rest of `output/` | Nothing else changed |

**Tests that the checks can fail:** eight damaged copies (a row dropped, a row repeated, a label trimmed, an amount changed, a code blanked, a second name for a code, a wrong statement line, a wrong figure in the guide). Both scripts caught all eight. Checks 8, 10 and 11 weren't tested that way.

**Different from the Brief**

- **199 services share 187 names,** not 200 and 188. The Brief's count includes the code for the 2021 filler rows, which aren't in the table.

**Choices of mine**

- The prices and the notes files have a `produced_on` of their own, following the rule for `output/`.
- The dashboard's notes on years keep two lists of lines, `lines` and `below_lines`. The notes file joins them in one column, `statement_lines`.
- The guide sends problems to the repository's GitHub issues (they are turned on) or to Henrik's Bluesky profile, which is already on the front page.
- The guide says that no separate person has reviewed the figures.

**Fixed after the first commit (2026-12-24)**

- **One link in the zip's guide was broken:** the one to the City's files, which was still relative to the repository. The planner session found it. The script had skipped it because it was in angle brackets, with spaces. My test of the links had looked only at the ones that were already absolute.
- **The script now stops** if any link in the zip's guide works only in the repository. It fails on the old zip and passes on the new one.
- **The zip was rebuilt once.** Only that link changed in the guide. The table, the prices and the notes are identical.
- Every link in the new guide opens, except that Statistics Canada's two table pages refuse automated requests, so those weren't confirmed. They are the same addresses as in `README.md`.
- Henrik approved both routes for reporting problems, GitHub issues and Bluesky (2026-12-24, through the planner session).

**When to run it again:** after any change to a yearly file, the codes, `trend-notes.csv`, the prices or population, a published revision or the guide. cbrief-055 adds three notes, so it must rerun the script, and change "23 notes" in the guide. The script stops until the guide is right.

**What the skill should learn:** a guide's worked answers should be recomputed by the script that builds the data, and any number that the script doesn't know should stop the build. Figures typed by hand look right and can be wrong.

**Not checked**

- Excel and Google Sheets.
- Whether an outside reader finds the guide clear.

### Fixes after the review (2026-12-24)

Made by the session that wrote the Review (Claude Opus 5.6), so nobody else has reviewed these fixes yet. The planner session asked for them, and passed on Henrik's approval to fix all six findings.

1. **Services that moved.** The zip has a fifth file, `2019-2026.services-that-moved.csv`: the 13 approved moves in `mappings/program-scope-changes.csv`, with the same columns and rows, plus `produced_on`. The mapping file is unchanged. The guide has a new part on these moves, and its sentence on the 23 notes no longer promises that they cover them. **Twelve of the 13 services keep their `service_code`, and one doesn't.** The guide explains two entries:
   - **Facilities Management, 2026, isn't a move.** `S028` stays in Corporate Real Estate Management. The same name appears under Environment, Climate and Forestry on one row, for $0.04, with its own code, `S043`.
   - **Homeless and Housing First Solutions, 2022, is a small part of a service.** $16.3 million of expenses are under Housing Secretariat, and $665.7 million stayed in Toronto Shelter and Support Services.
2. **`README.md`** says that a separate AI session has reviewed the table, but no separate person has. It also mentions the new list.
3. **The guide** explains the `Offsets` and `Internal charges` lines, and how `Offsets` differs from `is_offset`.
4. **The guide** says that one activity name ends in a non-breaking space from 2019 to 2023 (847 rows).
5. **The guide** tells people who use Python's `csv` module to open the file as `utf-8-sig`.
6. **The guide** says that a steady name is based on the latest one, and that some are tidied.

The guide also now says that separate AI sessions reviewed this table, as well as the yearly figures.

**Checks**

- **The script** checks the new file against the mapping file, and each move against the table (check 10). The one exception is named in `ANOTHER_CODE`. The guide's new figures are worked out again like the others.
- **The build and `--check` pass.** The zip was built twice, because two sentences were reworded after the first build.
- **The table is byte for byte the one in eb4b095.** So are the prices and the notes. Only the guide changed, and the new file was added.
- **Eleven planted faults were all caught:** five in the list of moves, and six in the guide's figures.

**For later**

- **Rerun the script when `mappings/program-scope-changes.csv` changes.** `CLAUDE.md` doesn't say this yet, and its `output/` row doesn't mention the new file. This session didn't edit `CLAUDE.md`, because the request came from another session. That is for Henrik to decide.
- **The list may not be complete,** and the guide says so. Two services have a few rows under a second program for one year, and aren't listed: People & Equity (`S023`) in Office of the Controller in 2020 (6 rows, $1.48 of expenses), and Environment & Energy (`S042`) in Corporate Real Estate Management in 2023 (2 rows, $0).

## Review

**Result: passes. Every figure in the table is right.** One sentence in the guide promises more than the zip gives, and should be fixed before the front page sends readers there. Reviewed 2026-12-24 by a fresh session (Claude Opus 5.6), on the committed zip (sha256 `1c2f4216…`), which is also the copy that GitHub serves.

**What I checked**

I used my own scripts for everything except the last two items. They don't use the project's code.

- **Against the City's workbooks.** I read the eight workbooks directly, without `working/`. All 151,346 published rows are there, with the same row numbers and labels, and amounts the same to the cent. The only rows left out are 3,689 from 2021, with 0 in every column.
- **Against the yearly files.** 151,417 rows in the same order, and no difference in the 22 kept columns.
- **Totals.** Each year adds up to between −$0.41 and $0.13. Every line of all eight statements matches to the cent, with none left over. The 71 added rows are 6, 9, 6 and then 10 a year. From 2022 on, they fill the gaps in Toronto Water, Solid Waste and the Parking Authority exactly.
- **Codes, names and keys.** No blanks, one name for each code, and no two rows with the same key. Every `rule_id` and `group_rule_id` is in its year's file.
- **The guide.** Its answers for the common figures come out the same in SQLite, following its steps. I also worked out the counts, the debt example, the Fire Services figures and the inflation and per-resident examples again. All are right. The copy in the zip differs from the one in `docs/` only in its links.
- **Links.** All open, except the two Statistics Canada pages that refuse automated requests.
- **Prices and population.** 2019 to 2025 match Statistics Canada's own tables. The two 2026 estimates are marked.
- **LibreOffice,** with UTF-8 chosen: all rows and 32 columns, no cell different, and the dashes right.
- **The rest of `output/`** hasn't changed since the Brief was written.
- **The script.** A rebuild gives the same bytes. I put eight faults of my own in one copy of the zip: two rows swapped, two changes that cancel out, a repeated row number, a wrong code with its own correct name, a wrong statement line, a changed population, a changed note, and a changed guide. It caught all eight.

**Findings, by importance**

1. **The guide says that the 23 notes "say where we know of a change that affects a comparison". They don't cover most of the services that moved between programs.** `mappings/program-scope-changes.csv` lists 13 approved moves, and the notes describe only two of them (Environment & Energy and Facilities Management, both in 2020). The guide doesn't mention the file. It matters most because the guide tells readers to follow a program by its code:
   - **2022:** Housing Secretariat's expenses go from $42.4 million to $644.2 million, and Toronto Shelter and Support Services' from $1,176.1 million to $670.3 million. Most of that is Social Housing System Management, which moved from one to the other ($520.3 million in 2021, $556.4 million in 2022).
   - **2026:** Urban Forestry (about $82 million) moved from Parks and Recreation to Environment, Climate and Forestry, which goes from $23.3 million to $109.0 million.

   The dashboard has these moves in its Organization lens, so only the zip lacks them. The Brief didn't ask for them either. **Suggested fix:** correct the sentence, link to the file, and say that a service which moved keeps its `service_code` under a new `program_code`. Adding the list to the zip as a fifth file would be better still.
2. **`README.md` says "No separate session has reviewed it yet"** about the table. That is now out of date.
3. **Two statement lines need a few words in the guide,** `Offsets` and `Internal charges`. `Offsets` is easy to confuse with `is_offset`: only 1,273 of the 5,278 rows marked `yes` are on that line. The rest are on the line they lower.
4. **Stray spaces aren't mentioned.** One activity, "Financial and employment benefits administration", ends in an invisible non-breaking space in 2019 to 2023 (847 rows), as in the City's files. Someone who types the name to filter by it finds nothing. One sentence would do.
5. **For people using code,** the table starts with the UTF-8 mark, which the yearly files don't have. Python's plain `utf-8` setting then reads the first column's name as `\ufeffyear`, not `year`. Suggest `utf-8-sig` in step 1. SQLite had no trouble.
6. **"One steady name, which is the latest one" isn't quite right.** 19 names are tidied versions of the City's latest label, such as "Computers" for "Computes". Say "based on the latest one".

Findings 1 and 3 to 6 are changes to the guide, so they need one rebuild of the zip. cbrief-055 has to rebuild it anyway, but finding 1 shouldn't wait for that if the front page goes out first.

**Not checked**

- Excel, Google Sheets, and the window a person sees when opening the file in LibreOffice.
- Whether the approved codes and mappings are good choices. I took them as approved.
- The figures inside the 23 notes, which are the dashboard's, approved earlier.

**Question for Henrik**

- **How should finding 1 be fixed?** I recommend correcting the sentence and adding the list of moves to the zip, before the front page is deployed.
