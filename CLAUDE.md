# Budgetpedia Toronto

Turns the City of Toronto's published budget files (2019–2026) into one consistent, documented dataset.

- **Main objective:** develop reusable skills for processing the City's budget spreadsheets. The first one corrects and extends a single year's spreadsheet.
- **First dataset:** a reproducible pipeline from the 8 yearly operating budget workbooks to a single 2019–2026 dataset, with name mappings and checks.
- **Later:** a dashboard for exploring the data, in this same repository.
- **Audience:** journalists and advocates first. They need figures they can trace, cite and download. Eventually the general public, who will also need plain language and explanations.
- **Status:** the workbooks are exported to yearly CSVs in `working/`. 2026 and 2025 are normalized in `output/`, each with a page in `docs/`. The 2024 mappings are approved (2026-12-19), but its output isn't built yet. Separate Claude sessions, not a separate person, reviewed the work from cbrief-001 to cbrief-009. The spreadsheets published so far are 2026 revisions 1 and 2, and 2025 revision 1. The `prepare-budget-year` skill was written from 2026, then tested on 2025 and corrected.

Background and earlier ideas are in `notes/2026-12-18-claude-chat-handoff.md`. Where that note differs from this file, follow this file.

## Workflow

1. **Plan:** compare the structures of the years in question and propose mappings, each with a reason and source.
2. **Approve:** Henrik approves or corrects the mappings. Don't write mapping or combining code before this. A wrong mapping can still reconcile perfectly.
3. **Code:** write the scripts that clean, map and combine the data.
4. **Review:** in a fresh session, with only the original files, the approved mappings and the output, recompute the totals. Look for dropped rows, double counting and unexplained jumps.

Work runs from numbered briefs in `sessions/`. Read `sessions/README.md` before running, reviewing or writing one; it has the rules and the queue.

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
- Cite PDFs by file name and PDF page number.
- Say "approved budget", not "spending", for the workbook figures. They are budgets, not actuals.
- Separate what the files show from guesses about why.

## Agreed terms

- **Pro forma normalized statement:** the result. "Normalized" means rearranged into an ordinary income statement. "Pro forma" means that it's our version and partly estimated. After the first use, "normalized" alone is fine.
- **Detailed budget:** the City's published operating budget spreadsheet. Use it on pages for outside readers, instead of "workbook" or "spreadsheet".
- **Operating surplus:** outside revenue less outside expenses. The City's "operating budget" also includes transfers to and from reserves and capital, so define the term at first use.
- **Statement base:** the figures a statement starts from. Here it is "City of Toronto budgets", on every line of `output/{year}.statement.csv`. A later skill may use audited statements instead.
- **The circle around the City:** count the money that crosses it. Money moved inside it is a transfer. Debt principal does cross it, but it repays borrowing, so it isn't an expense.

## Notes for outside readers

Each restated year gets a page in `docs/`, such as `docs/2026-budget-restated.md`. Expect skeptical readers. Use plain language, give the evidence for every change, separate estimates from facts, list the weak points, and explain how to check the figures. Update the page whenever the mappings or output change.

## Data layers

| Folder | Contents | Changed by |
|---|---|---|
| `data/` | The City's original files | Nobody |
| `data/summaries/` | Summary tables copied from the budget books (2026 so far): net, expenditures and revenues, in thousands of dollars | `scripts/export_summaries.py` only |
| `data/products/` | Formatted spreadsheets for people to read (2025 and 2026 so far), in OpenDocument format (.ods). Totals are formulas over the rows, checked against `output/`. Each published revision keeps its own file, and `revisions.csv` lists them with their checksums. Never change, move or rename a listed file. The words are in `scripts/product_notes.py`, one block per year | `scripts/export_products.py` only |
| `working/` | One CSV per year: rows and labels exactly as published, plus year, source file, sheet and row number | `scripts/export_working.py` only |
| `mappings/` | Small CSVs of corrections and added attributes, each with a reason and source. `{year}.groups.csv` holds the rules that sort revenues and expenses into the statement's groups. Also `{year}.expected-totals.csv` and `{year}.expected-classification.csv`, the totals that the approved mappings should give: by statement line, and by type, category, offset and flag. `{year}.added-labels.csv` lists approved labels by journal entry, line and column: every `(added)` label, and every service, activity, category, sub-category and commitment item on a balancing line | Henrik, or Claude with Henrik's approval |
| `output/` | Normalized budgets by year, original and adjusted values side by side, with the statement and its reconciliation. `{year}.by-category.csv` shows how each of the City's categories was treated. Later, the combined dataset | Scripts only |

Every file in `output/` ends with a `produced_on` column, the date that version was produced. It changes only when the contents change.

Never hand-edit `working/`; it is overwritten on every export. It keeps the defects listed below, including the 2021 filler rows. Only completely blank rows are skipped (1,096 in 2022, 1,372 in 2024).

Changes to dollar amounts, or added rows, go in a separate adjustments file so they can't be mistaken for the City's figures.

## Source data

| Folder in `data/` | Contents | In git |
|---|---|---|
| `summary by category/source/` | 8 operating budget workbooks, 2019–2026 | Yes |
| `budget books/` | 8 budget summary PDFs, 2019–2026 | No |
| `financial reports/` | 6 annual financial report PDFs, 2020–2025 (no 2019) | No |
| `budget agendas/` | 27 council agenda item PDFs, 2019–2026 | No |
| `budget notes/` | 13 budget notes and related reports: 7 for 2024 (programs, reserve forecast, corporate reserve draws), 1 for 2025 and 5 for 2026. The explanation pages cite them. The number in each file name is the one in its toronto.ca address. | No |
| `operating budget variances/`, `capital budget variances/`, `reserve reports/` | Empty so far | – |

File names start with the year. All the PDFs have extractable text, so they don't need OCR.

`data/MANIFEST.sha256` has a checksum for every workbook and PDF. Run these from the project root:

```sh
# Check the files
shasum -a 256 -c data/MANIFEST.sha256

# Rebuild after adding files
find data -type f \( -name '*.pdf' -o -name '*.xlsx' \) -print0 | sort -z | xargs -0 shasum -a 256 > data/MANIFEST.sha256
```

## Workbook layout

Read only the main sheet: `2019`, `open data` (2020), `2021`, and `Open Data` (2022–2026). The 2019, 2021, 2022 and 2023 files also have hidden sheets. In 2019, some of those carry a Cluster column that the main sheet lacks.

The columns are the same every year: Program, Service, Activity, Expense/Revenue, Category Name, Sub-Category Name, Commitment item, and the amount, whose header is the year.

Amounts are in dollars. Expenses are positive and revenues negative, so a balanced budget sums to zero. Negative expense rows do occur (gapping, for example) and are not errors in themselves.

## Known problems

### Totals are not comparable across 2021/2022

| $ millions | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Expenses | 13,553.6 | 13,672.5 | 14,205.1 | 14,225.1 | 15,431.1 | 16,386.5 | 18,131.3 | 18,143.5 |
| Revenues | 13,553.6 | 13,672.5 | 14,205.1 | 15,228.4 | 16,468.0 | 17,474.3 | 19,273.6 | 19,322.5 |
| Revenues minus expenses | 0.0 | 0.0 | 0.0 | 1,003.4 | 1,036.8 | 1,087.8 | 1,142.2 | 1,179.0 |

From 2022 on, the whole gap sits in three rate-supported programs: Toronto Water (94–97% of it), Solid Waste Management Services and Toronto Parking Authority. All other programs together still balance. Toronto Water's contributions to reserves fall from $957M in 2021 to $12M in 2022, which suggests that those contributions were left out of the later files. The budget books confirm it for 2024 (PDF p. 105), 2025 (PDF p. 103) and 2026 (PDF p. 263): the same three amounts are listed as capital contributions and, for Parking, partly a dividend to the City. The other years haven't been checked.

### Workbook totals don't match the budget books

The books give these tax and rate supported totals, in $ billions: 13.47 (2019), 13.5 (2020), 14.02, 14.99, 16.17, 17.12, 18.8, 18.9 (2026). Workbook revenues are higher every year, by about 0.6% in 2019 and 2–2.5% in 2024–2026. The reason is known for three years: the book's gross total leaves out the special levies. Together they equal the workbook's revenues to the thousand. For 2026 that is 18,863,701 (PDF p. 269) plus 458,754 (p. 263). For 2025 it is 18,849,103 (PDF p. 110) plus 424,456 (p. 103). For 2024 it is 17,119,552 (PDF p. 9) plus 354,795 (p. 105). The other years haven't been checked. Resolve or disclose them before publishing totals.

### Provincial gas tax appears as a reserve fund draw

The workbooks show provincial gas tax as a draw from a reserve fund. The budget books count it as provincial money. 2024 to 2026 have been checked against their books. It is $91.6M in each (2024: PDF p. 109, and p. 112, note 1; 2025: PDF p. 107, and p. 110, note 1; 2026: PDF p. 267, and p. 269, note 1), and entry J05 moves it to revenue. No row shows it separately in any of the three. In 2024 it is inside row 5209, with $878,400 of sick leave reserve draws that stay a transfer.

In 2019–2023, Non-Program Revenues has a separate reserve fund draw of $91.6M to $92.5M, which is probably the gas tax. Those years haven't been checked against their books.

### Development charges appear as a reserve fund draw

The 2026 workbook shows $53.7M of development charges as a draw from a reserve fund (`Cont Frm Dev Chg Rf`, 7 rows). Rule C17 counts them as outside revenue. The budget book counts them as reserve draws, so add them back when comparing with it.

Planning Act money is the same kind of case: $1.3M in 2026 (`Cont Frm Plan Act Rf`, 13 rows), counted as outside revenue by rule C19. Add it back too. These were the last 2026 draws whose label names an outside source. The rest say only "Reserves" or "Res Fund".

In 2025 the amounts are $47.9M of development charges (8 rows) and $0.5M of Planning Act money (19 rows), under the same rules. The 2025 book shows only $0.2M for the second (PDF p. 60), and the files don't say why.

In 2024 they are $73.9M (6 rows) and $2.2M (14 rows). The City's reserve forecast confirms the first. For the second, it shows $1.78M as coming from the Land Acquisition fund instead (PDF p. 26).

The other years haven't been checked for either.

### Corporate rows that the files don't explain

Found while testing 2025. Give each one its own look in any year, instead of letting a general rule catch it.

- **Other Recoveries in Non-Program Revenues:** +$34.0M in 2025 (row 7082) and −$250.3M in 2024 (row 5218), counted as federal shelter money by inference (rule C21). It is −$0.3M in 2022, 2023 and 2026.
- **Revenue inside Non-Program Expenditures:** `Fees, Svc Charges` (7.5M in 2024 and 2025, 3.1M in 2026) and `Sundry Revenue` (10.0M in 2022, 5.9M in 2023 to 2025). Henrik decided that they lower expenses (2026-12-19).

### Categories change

- `Salaries And Benefits` (2019–2020) becomes `Salaries` and `Benefits` from 2021.
- `Licences & Permits Revenue`, `Other Subsidies` and `Sundry and Other Revenues` appear only in 2019–2020. `Other Revenue` starts in 2021.
- 2021 has no `Inter-Divisional Charges` or `Inter-Divisional Recoveries`. Every other year has both.
- `Transfers From Capital` is spelled `xTransfers From Capital` in 2025 ($308.6M, as revenue) and is absent in 2026. In 2026, $337.5M of capital recoveries appear as negative expenses instead (`Contra-Cap` items), so published totals for 2025 and 2026 aren't comparable.
- `Contribution To Capital` falls from about $345M in 2023 to under $2M from 2024. Capital from current is labelled as a contribution to reserve funds instead (confirmed for 2026).

### Names change

Only 32 of the 88 program names appear in all eight years. Some changes are spelling, such as `Fire Services` to `Toronto Fire Services`. Others are reorganizations, such as `Parks, Forestry & Recreation`, then `Parks, Recreation and Forestry` (2025), then `Parks and Recreation` plus `Environment, Climate and Forestry` (2026). Commitment items vary most: 180 of about 1,250 labels appear in every year.

### Row-level defects

- 2022: until 2026-12-19, our workbook was an earlier copy with the same 19,714 rows in a different order. It was replaced that day, so 2022 row numbers in older commits don't match. All eight workbooks are now identical to the City's downloads.
- 2021: 3,689 filler rows with `0` in every column, starting at row 17129.
- 2024: row 19958 is blank except for spaces in column I. 2025 also has stray spaces in column I on row 19958, but that row holds real data.
- 2022–2026: about 1,100–1,300 rows a year repeat another row's seven labels. Sum them; don't deduplicate.
- 2019–2023: about 170 rows a year have leading or trailing spaces in a label.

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

# Apply a year's approved mappings and rebuild its files in output/
.venv/bin/python scripts/normalize_year.py 2026

# Build the next revision of a year's formatted statement in data/products/ (needs LibreOffice).
# When the year's files in output/ change, list the change in scripts/product_notes.py and run it again.
# It never writes over a published revision.
.venv/bin/python scripts/export_products.py 2026

# After the file has been reviewed and shared, list it as published. Don't rebuild in between.
.venv/bin/python scripts/export_products.py 2026 --published
```

## Git

- The main branch is `main`.
- PDFs are ignored, so a fresh clone won't have them. They need their own backup.
- Everything stays in this one repository.
- "Dev update" means commit and push everything waiting. Henrik has given a standing OK to do one when it makes sense (2026-12-18), such as when a piece of work is finished or the day closes. Leave out unfinished work and anything belonging to a session that's still running, and tell Henrik what went out. Mappings still need Henrik's approval first.
