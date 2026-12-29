# Budgetpedia Toronto

Turns the City of Toronto's published budget files (2019–2026) into one consistent, documented dataset.

- **Main objective:** develop reusable skills for processing the City's budget spreadsheets. The first one corrects and extends a single year's spreadsheet.
- **First dataset:** a reproducible pipeline from the 8 yearly operating budget workbooks to a single 2019–2026 dataset, with name mappings and checks.
- **Dashboard:** for exploring the data, live at https://budgetpedia.ca/dashboard/ since 2026-12-23. Its code is in `web/dashboard/`, and it builds to `web/public/dashboard/` (not in git). Commit before building, so that the version it shows is exact. A second update on the same day has a number beside its date, such as "(2)" (Henrik, 2026-12-23): put it in the front page's "Last updated" line first, because the dashboard's build takes it from there.
- **Web site:** a first page, with a chart and links to the published statements, and the dashboard, are in `web/`, on Firebase Hosting (project `budgetpedia-ca`). Deploy from `web/` with `firebase deploy --only hosting --project budgetpedia-ca`, after Henrik has approved the change.
- **Visits:** `web/public/visits.js` counts visits to the front page and the dashboard with GoatCounter, without cookies. What is collected is set in Henrik's GoatCounter account. The notice "Visits to this site", on the front page and in the dashboard's About, says what is counted: change it whenever either changes. To leave out your own browser, open `https://budgetpedia.ca/#dont-count` once.
- **Audience:** journalists and advocates first. They need figures they can trace, cite and download. Eventually the general public, who will also need plain language and explanations.
- **Status:** the workbooks are exported to yearly CSVs in `working/`. 2019 to 2026 are normalized in `output/`, each with a page in `docs/`. 2024 was built by cbrief-011 and reviewed (2026-12-19). Its spreadsheet is published. 2023 was built by cbrief-018 and reviewed (2026-12-19). Its spreadsheet is published. 2022 was built by cbrief-021 and reviewed (2026-12-20). Its spreadsheet is published. 2021 was built by cbrief-024 and reviewed (2026-12-20). Its spreadsheet is published. 2020 was built by cbrief-026 and reviewed (2026-12-20). Its spreadsheet is published. 2019 was built by cbrief-028 and reviewed (2026-12-20). Its spreadsheet is published. All eight years were updated together by cbrief-031 to cbrief-033, and reviewed (2026-12-20). cbrief-034 then renamed the property tax line "Property tax and special levies" in all eight, and was reviewed (2026-12-21). cbrief-072 then made the fixes from an audit in all eight, and was reviewed (2026-12-29). Separate Claude sessions, not a separate person, reviewed the work from cbrief-001 to cbrief-034, and cbrief-072. The latest published spreadsheets are 2026 revision 5, and revision 4 of every year from 2019 to 2025. The earlier revisions stay public too. The `prepare-budget-year` skill was written from 2026, then used on 2025, 2024, 2023, 2022, 2021, 2020 and 2019, and corrected after each.

Background and earlier ideas are in `notes/2026-12-18-claude-chat-handoff.md`. Where that note differs from this file, follow this file.

## Workflow

1. **Plan:** compare the structures of the years in question and propose mappings, each with a reason and source.
2. **Approve:** Henrik approves or corrects the mappings. Don't write mapping or combining code before this. A wrong mapping can still reconcile perfectly.
3. **Code:** write the scripts that clean, map and combine the data.
4. **Review:** in a fresh session, with only the original files, the approved mappings and the output, recompute the totals. Look for dropped rows, double counting and unexplained jumps.

Work runs from numbered briefs in `sessions/`. Read `sessions/README.md` before running, reviewing or writing one; it has the rules and the queue.

**Opus only** (Henrik, 2026-12-25). Every session here runs on Claude Opus: agendas, runs, reviews and subagents. If you are running on Fable, stop before any work, say so, and ask Henrik to switch with `/model opus`. Go on with Fable only if Henrik says so for that session.

Don't use mappings from the original Budgetpedia site for now. Work from the City's files.

## Skills

Skills live in `.claude/skills/<name>/SKILL.md`. Each kind of knowledge has one place:

- **Skill:** the method. Steps, how to make each judgement, when to stop and ask, what to check.
- **`scripts/`:** arithmetic and repeatable processing, which the skill says when to run.
- **`mappings/`:** approved decisions for specific years.
- **This file:** project facts and rules that apply to all work.

Skills start from Henrik's own method. When Henrik corrects a result, add the general rule to the skill, not just the fix for that year. Test a skill by running it in a fresh session on a year it hasn't seen.

## Rules for working with the data

- Never edit, rename or re-save anything under `data/`, except `data/summaries/` and `data/products/`, which scripts write. Corrections belong in code or mapping files.
- Every output row must trace back to its source file, sheet and row number.
- Keep the City's original labels next to any standardized ones.
- Never drop, merge or adjust rows silently. Report counts and dollar totals before and after each step.
- A name mapping is a judgement. Keep mappings in their own table, not in code. Record the reason and source for each, and separate pure renames ("&" to "and") from reorganizations, where the program's scope may have changed. Ask when unsure.
- Cite PDFs by file name and PDF page number. When a script writes a quote from a PDF, have it check that the words are on the page it cites.
- When a document for one year is evidence about another, say which years it covers, and that the rest is our reading.
- Say "approved budget", not "spending", for the workbook figures. They are budgets, not actuals.
- Separate what the files show from guesses about why.
- Taxonomies must be able to change (Henrik, 2026-12-21). A lens's groups live in mapping files keyed by code and year, never in code, so changing one touches nothing else. The codes for the City's units are the stable layer. Groupings on top of them, ours or the City's, can be revised or added to.

## Agreed terms

- **Pro forma normalized statement:** the result. "Normalized" means rearranged into an ordinary income statement. "Pro forma" means that it's our version and partly estimated. After the first use, "normalized" alone is fine.
- **Detailed budget:** the City's published operating budget spreadsheet. Use it on pages for outside readers, instead of "workbook" or "spreadsheet".
- **Operating surplus:** outside revenue less outside expenses. The City's "operating budget" also includes transfers to and from reserves and capital, so define the term at first use.
- **Net operating:** revenues less expenses for a program or any other part of the City. For the whole City, it's the operating surplus.
- **Investments:** money that buys a share of a company, such as the $25.0 million a year in 2025 and 2026, which is probably for Toronto Hydro. It's a kind of internal transfer, not an expense.
- **Statement base:** the figures a statement starts from. Here it is "City of Toronto budgets", on every line of `output/{year}.statement.csv`. A later skill may use audited statements instead.
- **Contribution from current** (also capital from current, CFC): money that Council directs from the operating surplus to capital costs. It's an internal transfer.
- **The circle around the City:** count the money that crosses it. Money moved inside it is a transfer. Debt principal does cross it, but it repays borrowing, so it isn't an expense.
- **Other terms** (Henrik, 2026-12-24; the full list is in `notes/2026-12-18-terminology-draft.md`):
  - A **row** is in the City's file, and a **line** is in our statement. A **category** is the City's heading, and a **group** is ours.
  - An **offset** is an amount taken off a related cost or revenue, so the surplus doesn't change. An **internal transfer** is money that stays with the City, such as reserves and capital. Debt principal is listed with the transfers too, for the reason above.
  - An **added row** is one we add. The files mark it `journal`.
  - A year is **restated**, and the result is the normalized statement. Say **budget book**, not "book tables".
  - In public, say "adds up to the City's figures" and "adds up to zero". Keep "reconciles" and "balances" for our own notes.

## Notes for outside readers

Each restated year gets a page in `docs/`, such as `docs/2026-budget-restated.md`. Expect skeptical readers. Use plain language, give the evidence for every change, separate estimates from facts, list the weak points, and explain how to check the figures. Update the page whenever the mappings or output change.

## Data layers

| Folder | Contents | Changed by |
|---|---|---|
| `data/` | The City's original files | Nobody |
| `data/summaries/2026.net.csv`, `2026.expenditures.csv`, `2026.revenues.csv` | The three summary tables of the 2026 budget book, copied in full with all their columns, in thousands of dollars. Only 2026 has these. The folder's other files have their own rows below | `scripts/export_summaries.py` only |
| `data/products/` | Formatted spreadsheets for people to read (2019 to 2026), in OpenDocument format (.ods). Totals are formulas over the rows, checked against `output/`. Each published revision keeps its own file, and `revisions.csv` lists them with their checksums. Never change, move or rename a listed file. The words are in `scripts/product_notes.py`, one block per year | `scripts/export_products.py` only |
| `data/summaries/{year}.staff-positions.csv` | Staff positions by program, 2019–2026, split into operating and capital where the City gives the split. One row for each sentence about positions, with the City's words and PDF page, compared with the budget book's table. A `budget note` row gives the operating and capital split from a program's budget note where the decision gives only a total, or a split from before changes made in the same decision. Add up only the `total` and `book only` rows. 2023 is staff's recommended figures, not Council's. `scripts/export_staffing.py` uses them | `scripts/export_staff_positions.py` only |
| `data/summaries/2019-2026.net-budgets.csv` | Every line, subtotal and total of the table of net expenditures in each year's budget book, 2019 to 2026, with that year's own budget in thousands of dollars, the label as published, and the PDF page. The figures are as printed, including two 2019 totals that don't add up (see `note`). Check 4 of `ai-scripts/check_all_money.mjs` uses it | `scripts/export_net_budgets.py` only |
| `data/summaries/toronto.*.csv` | Toronto's yearly price index (1971–2025) and population (1976–2025), taken from Statistics Canada's tables in `data/statscan/`. The price index is for the metropolitan area, because there is none for the City alone. The population is the City's own | `scripts/export_statscan.py` only |
| `working/` | One CSV per year: rows and labels exactly as published, plus year, source file, sheet and row number | `scripts/export_working.py` only |
| `mappings/` | Small CSVs of corrections and added attributes, each with a reason and source. `{year}.groups.csv` holds the rules that sort revenues and expenses into the statement's groups. Also `{year}.expected-totals.csv` and `{year}.expected-classification.csv`, the totals that the approved mappings should give: by statement line, and by type, category, offset and flag. `{year}.added-labels.csv` lists approved labels by journal entry, line and column: every `(added)` label, and every service, activity, category, sub-category and commitment item on a balancing line. `category-names.2019-2026.csv` lists the City's category names and the years that use each. It's for planning, and no script reads it. `label-pairs.2022-2023.csv` matches the commitment item labels of 2022 and 2023 to the ones used in other years. `staff-positions.names.csv` holds judgements about program names in the staff tables: other names for the same program, sentences that don't name theirs, and possible explanations of differences. `staffing-categories.csv` says, by year, which of the City's categories are pay, recoveries from capital, or support. `display-labels.csv` says how the dashboard shows a few of the City's labels, such as names with a stray "z" or "x" in front. `codes.programs.csv` gives each unit (division, agency or office) one program code for all years, with its published names; renames keep the code. `codes.activities.csv` gives each activity one code, within its service, for the services that have two or more named activities in any year. AC000 marks rows where the City gives no activity. The dashboard's trends and the all-years table use them. `codes.org-areas.csv` codes the areas above them, such as each Deputy City Manager's. `program-organization.csv` places each program code, by year range, in the Organization lens: group, area and agency, following each year's summary table of net expenditures (listed in `organization-sources.csv`), with our own placements marked and explained. `program-functions.budgetpedia.csv` places each program code, whole, in one of the Budgetpedia groups of the By functions lens, the same in every year. It replaced `service-functions.budgetpedia.csv`, which is kept only for outside readers. `lens-notes.csv` holds notes shown with a lens. `trend-notes.csv` holds the notes on years that can't be compared, each a break (shown when the two years fall on either side) or a period (shown when either year is in it). `filters.csv` defines filters, such as tax- or rate-supported, that apply on top of any lens, and `program-filters.csv` gives program codes their values by year range. `program-scope-changes.csv` lists services that moved between units. `program-book-net.csv` lists the programs and years where "Taxes and general revenue" matches the net budget in the City's budget book, or differs only by the Toronto Community Housing subsidy; the dashboard says so only for those. In `trend-notes.csv`, the `measures` column names the one measure that a note belongs to, and empty means all of them. None of these hold amounts. `support-parts.csv` sorts the rows of the corporate accounts into the 12 parts of the dashboard's property tax page, and every other program's rows into its three figures. Every label is named, so that a new one stops the build. `support-successors.csv` gives a program found only in earlier years the group of the one that replaced it, for comparing two years. `support-notes.csv` holds that page's notes on particular years. Some quote an amount in their text, as `trend-notes.csv` does. The data files keep the labels as published | Henrik, or Claude with Henrik's approval |
| `output/staffing.csv` | Staffing measures by program code and year, 2019–2026: operating positions, pay and support, with each count's source and the reason for each estimate. Parking tag operations (in Non-Program Expenditures) have a count but no measure, and stay out of every total | `scripts/export_staffing.py` only, from the staff tables, `mappings/staff-positions.estimates.csv` and `output/` |
| `output/` | Normalized budgets by year, original and adjusted values side by side, with the statement and its reconciliation. `{year}.by-category.csv` shows how each of the City's categories was treated. `2019-2026.normalized-budget.zip` has all eight years in one table, with our codes and names and each row's statement line, plus prices and population, the notes on years that can't be compared, the services that moved between programs, and the guide in `docs/2019-2026-all-years-table.md`. Only `scripts/export_all_years.py` writes it. Rerun it whenever a yearly file, a code or name table, `trend-notes.csv`, `program-scope-changes.csv`, a price or population table, a published revision or the guide changes | Scripts only |

Every CSV in `output/`, and in its zip, ends with a `produced_on` column, the date that version was produced. It changes only when the contents change.

Never hand-edit `working/`; it is overwritten on every export. It keeps the City's defects (see Known problems), including the 2021 filler rows. Only completely blank rows are skipped (1,096 in 2022, 1,372 in 2024).

Changes to dollar amounts, or added rows, go in a separate adjustments file so they can't be mistaken for the City's figures.

## Source data

| Folder in `data/` | Contents | In git |
|---|---|---|
| `summary by category/source/` | 8 operating budget workbooks, 2019–2026 | Yes |
| `budget books/` | 8 budget summary PDFs, 2019–2026 | No |
| `financial reports/` | 8 annual financial report PDFs, 2018–2025 | No |
| `budget agendas/` | 27 council agenda item PDFs, 2019–2026 | No |
| `budget notes/` | 261 budget notes and related reports: 32 for 2019 (programs, staff and committee reports, reserve forecast, notes to Council), 64 for 2020 and 67 for 2021 (one for each program, the staff report and its appendices, the reserve forecast, briefing notes), 18 for 2022 (six programs in both the staff and approved versions, staff report, reserve forecast, corporate reserve draws, three briefing notes), 61 for 2023 (one for each program, the staff report and three appendices, the reserve forecast, corporate reserve draws, parking tags), 9 for 2024 (programs, parking tags, reserve forecast, corporate reserve draws), 3 for 2025 and 7 for 2026. Most of the 2019 ones show what staff recommended, not what Council approved. The program notes for 2020 and 2021 are the approved versions, except Solid Waste for 2020. In 2022, files named `backgroundfile` are the staff versions. The explanation pages cite the ones for 2022 to 2026. The number in each file name is the one in its toronto.ca address. | No |
| `operating budget variances/` | 11 PDFs: the operating variance report for each year from 2019 to 2025, for the year ended December 31. For 2025, the net, gross and revenue tables (appendices A to C) are separate files. Also a nine-month report for 2024, which is partial. It's kept because the 2024 page quotes it on the $250 million of federal refugee shelter funding. The number in the file name is the one in its toronto.ca address. | No |
| `statscan/` | 4 Statistics Canada tables, as downloaded: the yearly price index, the current population table, and two archived population tables for the years before 2001. Each file name has the table's release date and number. New releases come out in January | Yes |
| `capital budget variances/`, `reserve reports/` | Empty so far | – |

When the City publishes more than one version of a report for a year, get the year-end one (to December 31). Keep a part-year report only if it says something needed that the year-end one doesn't (Henrik, 2026-12-20).

File names start with the year. All the PDFs have extractable text, so they don't need OCR.

`data/MANIFEST.sha256` has a checksum for every workbook, PDF and Statistics Canada table. Run these from the project root:

```sh
# Check the files
shasum -a 256 -c data/MANIFEST.sha256

# Rebuild after adding files
find data -type f \( -name '*.pdf' -o -name '*.xlsx' -o -path 'data/statscan/*.zip' \) -print0 | sort -z | xargs -0 shasum -a 256 > data/MANIFEST.sha256
```

## Workbook layout

Read only the main sheet: `2019`, `open data` (2020), `2021`, and `Open Data` (2022–2026). The 2019, 2021, 2022 and 2023 files also have hidden sheets. In 2019, some of those carry a Cluster column that the main sheet lacks.

The columns are the same every year: Program, Service, Activity, Expense/Revenue, Category Name, Sub-Category Name, Commitment item, and the amount, whose header is the year.

Amounts are in dollars. Expenses are positive and revenues negative, so a balanced budget sums to zero. Negative expense rows do occur (gapping, for example) and are not errors in themselves.

## Known problems

These are warnings only. The amounts, row numbers, page references and years checked are in `notes/known-data-problems.md`. Read it before working on a year, comparing years or quoting a total. Add new findings there, and change this list only when there is a new kind of problem.

- **Totals aren't comparable across 2021/2022.** From 2022 on, revenues exceed expenses by $1.0 to $1.2 billion, all of it in Toronto Water, Solid Waste Management Services and Toronto Parking Authority.
- **Workbook totals are higher than the budget books' totals.** For 2024 to 2026 the special levies explain the difference. For 2020, 2022 and 2023 the levies and the Toronto Atmospheric Fund do. For 2021 it takes those two, the money that Toronto Water and Solid Waste put aside for capital, and the Parking Authority's deficit. For 2019 the special levies alone do. Resolve or disclose this before publishing totals.
- **Some outside money is labelled as a reserve fund draw:** provincial gas tax, development charges and Planning Act money. We count only the gas tax as revenue, as our correction to the City's record. The rest are transfers.
- **Toronto Community Housing's yearly subsidy has no row of its own.** It is inside other housing programs.
- **Some corporate rows are unexplained,** such as `Other Recoveries` in Non-Program Revenues and the revenue inside Non-Program Expenditures. Look at each one by itself, in every year.
- **Categories change between years,** most of all salaries and benefits, inter-divisional charges and capital transfers. Published totals for 2025 and 2026 aren't comparable, because capital recoveries moved from revenues to negative expenses.
- **Names change.** Only 32 of the 88 program names appear in all eight years. Some changes are spelling and others are reorganizations.
- **Staff counts are incomplete.** Many are totals without an operating and capital split, or from before later changes; a large share from 2020 on are our estimates.
- **Rows have defects:** filler rows (2021), a blank row (2024), and stray spaces. From 2022 on, over 1,000 rows a year repeat another row's labels. Sum them; don't deduplicate.

## Tools

- **Python 3.14 or later** for the data pipeline. Use the virtual environment in `.venv/`. Packages are listed in `requirements.txt`.
- **TypeScript** for anything on the web, later.
- Reading PDF pages needs poppler (`brew install poppler`). To get or search their text without it, use `ai-scripts/pdf_text.js`.
- **`ai-scripts/`** holds small reusable lookup and checking tools. Look there before writing a new one.

```sh
# Set up
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt

# Rebuild working/ from the workbooks
.venv/bin/python scripts/export_working.py

# Copy a year's summary tables from its budget book into data/summaries/
.venv/bin/python scripts/export_summaries.py 2026

# Copy the net budgets by program from all eight budget books into data/summaries/. --check compares the file with the books
.venv/bin/python scripts/export_net_budgets.py

# Copy a year's staff positions from its council agenda items (2023: budget notes) and budget book into data/summaries/
.venv/bin/python scripts/export_staff_positions.py 2026

# Copy Toronto's price index and population from the Statistics Canada tables into data/summaries/
.venv/bin/python scripts/export_statscan.py

# Apply a year's approved mappings and rebuild its files in output/
.venv/bin/python scripts/normalize_year.py 2026

# Build the next revision of a year's formatted statement in data/products/ (needs LibreOffice).
# When the year's files in output/ change, list the change in scripts/product_notes.py and run it again.
# It never writes over a published revision.
.venv/bin/python scripts/export_products.py 2026

# Put all eight years in one table, in output/2019-2026.normalized-budget.zip. It checks the table and every figure
# in the guide first, and writes nothing if a check fails. --check checks the zip that's there.
.venv/bin/python scripts/export_all_years.py

# Check the program codes and the Organization lens mappings against working/ (export_dashboard.py also runs it)
.venv/bin/python scripts/check_organization.py

# Check the amounts in the dashboard's About (export_dashboard.py also runs it)
.venv/bin/python scripts/check_about.py

# Work out the property tax page's figures and check them (export_dashboard.py also runs it). It writes nothing if a check fails
.venv/bin/python scripts/export_support.py

# Redraw the front page's chart, and write its figures, in web/public/. It doesn't deploy the page.
.venv/bin/python scripts/export_chart.py

# Collect the licences of the dashboard's libraries into web/dashboard/public/third-party-licences.txt.
# Run it before building whenever package-lock.json changes.
.venv/bin/python scripts/export_licences.py

# After the file has been reviewed and shared, list it as published. Don't rebuild in between.
# Take the sha256 from the review. Any other file is refused.
.venv/bin/python scripts/export_products.py 2026 --published SHA256
```

## Git

- The main branch is `main`.
- PDFs are ignored, so a fresh clone won't have them. They need their own backup.
- Everything stays in this one repository.
- `CHANGELOG.md` tells outside readers what changed. Any change that a reader or their script would notice gets a line there, when it's pushed or deployed: a figure, a file, a column, a code, a name, or something on the front page or the dashboard. The planner session writes it, so that sessions running side by side don't edit the same file. Leave out briefs, reviews and internal checks.
- Others read `output/` and `mappings/` from GitHub (Henrik, 2026-12-22), such as Alex Freeman's analysis page, which rebuilds from `main` every day. Keep file names, columns and the `approved` status wording stable, and note any change in the brief that makes it.
- "Dev update" means commit and push everything waiting. Henrik has given a standing OK to do one when it makes sense (2026-12-18), such as when a piece of work is finished or the day closes. Leave out unfinished work and anything belonging to a session that's still running, and tell Henrik what went out. Mappings still need Henrik's approval first.
