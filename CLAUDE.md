# Budgetpedia Toronto

Turns the City of Toronto's published budget files (2019–2026) into one consistent, documented dataset.

- **Main objective:** develop reusable skills for processing the City's budget spreadsheets. The first one corrects and extends a single year's spreadsheet.
- **First dataset:** a reproducible pipeline from the 8 yearly operating budget workbooks to a single 2019–2026 dataset, with name mappings and checks.
- **Dashboard:** for exploring the data, live at https://budgetpedia.ca/dashboard/ since 2026-12-23. Its code is in `web/dashboard/`, and it builds to `web/public/dashboard/` (not in git). Commit before building, so that the version it shows is exact. A second update on the same day has a number beside its date, such as "(2)" (Henrik, 2026-12-23): put it in the front page's "Last updated" line first, because the dashboard's build takes it from there.
- **Web site:** a first page, with a chart and links to the published statements, and the dashboard, are in `web/`, on Firebase Hosting (project `budgetpedia-ca`). Deploy from `web/` with `firebase deploy --only hosting --project budgetpedia-ca`, after Henrik has approved the change.
- **Visits:** `web/public/visits.js` counts visits to the front page and the dashboard with GoatCounter, without cookies. What is collected is set in Henrik's GoatCounter account. The notice "Visits to this site", on the front page and in the dashboard's About, says what is counted: change it whenever either changes. To leave out your own browser, open `https://budgetpedia.ca/#dont-count` once.
- **Audience:** journalists and advocates first. They need figures they can trace, cite and download. Eventually the general public, who will also need plain language and explanations.
- **Status:** all eight years, 2019 to 2026, are restated, reviewed and published. Each has its files in `output/`, a page in `docs/` and a spreadsheet in `data/products/`. The latest published spreadsheets are 2026 revision 5, and revision 4 of every year from 2019 to 2025. The earlier revisions stay public too. Separate Claude sessions, not a separate person, did the reviews. Which brief did what is in `sessions/history.md`. The `prepare-budget-year` skill was written from 2026, then used on each earlier year, and corrected after each.

Henrik's own method for normalizing a budget is in `notes/2026-12-18-normalization-method.md`. Background and earlier ideas are in `notes/2026-12-18-claude-chat-handoff.md`. Where that second note differs from this file, follow this file.

## Workflow

1. **Plan:** compare the structures of the years in question and propose mappings, each with a reason and source.
2. **Approve:** Henrik approves or corrects the mappings. Don't write mapping or combining code before this. A wrong mapping can still reconcile perfectly.
3. **Code:** write the scripts that clean, map and combine the data.
4. **Review:** in a fresh session, with only the original files, the approved mappings and the output, recompute the totals. Look for dropped rows, double counting and unexplained jumps.

Work runs from numbered briefs in `sessions/`. Read `sessions/README.md` before running, reviewing or writing one; it has the rules and the open queue. Finished briefs are listed in `sessions/history.md`, and findings in `sessions/findings.md`.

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
- **Other terms** (Henrik, 2026-12-24; `notes/2026-12-18-terminology-draft.md` has more, with the words that each one replaces):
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
| `data/summaries/2026.net.csv`, `2026.expenditures.csv`, `2026.revenues.csv` | The three summary tables of the 2026 budget book, copied in full, in thousands of dollars. Only 2026 has these. Scripts compare figures with the first. No script reads the other two: they're kept for readers | `scripts/export_summaries.py` only |
| `data/products/` | Formatted spreadsheets for people to read (2019 to 2026), in OpenDocument format (.ods). Totals are formulas over the rows, checked against `output/`. Each published revision keeps its own file, and `revisions.csv` lists them with their checksums. Never change, move or rename a listed file. The words are in `scripts/product_notes.py`, one block per year | `scripts/export_products.py` only |
| `data/summaries/{year}.staff-positions.csv` | Staff positions by program, 2019–2026, one row for each sentence about positions. Add up only the `total` and `book only` rows. 2023 is staff's recommended figures, not Council's. More in `notes/source-files.md` | `scripts/export_staff_positions.py` only |
| `data/summaries/2019-2026.net-budgets.csv` | The table of net expenditures in each year's budget book, as printed, in thousands of dollars, including two 2019 totals that don't add up (see `note`) | `scripts/export_net_budgets.py` only |
| `data/summaries/toronto.*.csv` | Toronto's yearly price index (for the metropolitan area) and population (the City's own), from Statistics Canada's tables | `scripts/export_statscan.py` only |
| `working/` | One CSV per year: rows and labels exactly as published, plus year, source file, sheet and row number | `scripts/export_working.py` only |
| `mappings/` | Our judgements, in small CSVs, with the reason or source and the approval: treatments, groups, codes, lenses, notes and staff. `mappings/README.md` says what each file holds. Only the journal entries hold amounts that go into the output | Henrik, or Claude with Henrik's approval |
| `output/staffing.csv` | Staffing measures by program code and year, 2019–2026: operating positions, pay and support, with each count's source and the reason for each estimate | `scripts/export_staffing.py` only |
| `output/` | Normalized budgets by year, original and adjusted values side by side, with the statement and its reconciliation. `{year}.by-category.csv` shows how each of the City's categories was treated. `2019-2026.normalized-budget.zip` has all eight years in one table; its guide is `docs/2019-2026-all-years-table.md`. Only `scripts/export_all_years.py` writes the zip. Rerun it whenever a yearly file, a code or name table, `trend-notes.csv`, `program-scope-changes.csv`, a price or population table, a published revision or the guide changes | Scripts only |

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
| `budget notes/` | 261 budget notes and related reports, 2019–2026. Most of the 2019 ones show what staff recommended, not what Council approved. In 2022, files named `backgroundfile` are the staff versions. `notes/source-files.md` lists what there is for each year | No |
| `operating budget variances/` | 11 PDFs: the year-end operating variance report for each year from 2019 to 2025 (four files for 2025), and a nine-month report for 2024 | No |
| `statscan/` | 4 Statistics Canada tables, as downloaded: the price index and population. New releases come out in January | Yes |
| `articles/` | 2 PDFs of articles by Henrik, from 2021. They aren't City files | No |
| `capital budget variances/`, `reserve reports/` | Empty so far | – |

When the City publishes more than one version of a report for a year, get the year-end one (to December 31). Keep a part-year report only if it says something needed that the year-end one doesn't (Henrik, 2026-12-20).

The City's file names start with the year. All of its PDFs have extractable text, so they don't need OCR. `notes/source-files.md` has more about each kind of file.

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
- **TypeScript** for the dashboard, in `web/dashboard/`.
- Reading PDF pages needs poppler (`brew install poppler`). To get or search their text without it, use `ai-scripts/pdf_text.js`.
- **`ai-scripts/`** holds small reusable lookup and checking tools. Look there before writing a new one.

```sh
# Set up
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt

# Apply a year's approved mappings and rebuild its files in output/
.venv/bin/python scripts/normalize_year.py 2026
```

`scripts/README.md` has every script, the order to run them in, the checks before publishing, and the lists of years to change when a year is added. Three rules for the published spreadsheets:

- `export_products.py` builds the next revision, and never writes over a published one. When a year's files in `output/` change, list the change in `scripts/product_notes.py` first.
- Don't rebuild between the review and `--published`.
- `--published` takes the sha256 from the review. Any other file is refused.

## Git

- The main branch is `main`.
- PDFs are ignored, so a fresh clone won't have them. They need their own backup.
- Everything stays in this one repository.
- The two mock-ups in `notes/` (`2026-12-24-where-the-money-comes-from-mockup.html` and `2026-12-25-support-table-mockup.html`) are kept because finished briefs link to them.
- `CHANGELOG.md` tells outside readers what changed. Any change that a reader or their script would notice gets a line there, when it's pushed or deployed: a figure, a file, a column, a code, a name, or something on the front page or the dashboard. The planner session writes it, so that sessions running side by side don't edit the same file. Leave out briefs, reviews and internal checks.
- Others read `output/` and `mappings/` from GitHub (Henrik, 2026-12-22), such as Alex Freeman's analysis page, which rebuilds from `main` every day. Keep file names, columns and the `approved` status wording stable, and note any change in the brief that makes it.
- "Dev update" means commit and push everything waiting. Henrik has given a standing OK to do one when it makes sense (2026-12-18), such as when a piece of work is finished or the day closes. Leave out unfinished work and anything belonging to a session that's still running, and tell Henrik what went out. Mappings still need Henrik's approval first.
