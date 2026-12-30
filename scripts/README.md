# Scripts

These scripts turn the City's files into everything else in this repository. Run them from the project root with `.venv/bin/python`. Setup is in [CLAUDE.md](../CLAUDE.md#tools). What each one reads and writes is at the top of its file.

Most stop and write nothing if a check fails. They need the source files in `data/`. The PDFs aren't in git, so `export_summaries.py`, `export_net_budgets.py` and `export_staff_positions.py` don't work in a fresh clone. Neither do the parts of `ai-scripts/check_page.py` that read PDFs.

## The order, for a new or changed year

"Per year" means that the script takes one year and is run once for each.

| Step | Command | Per year | Notes |
|---|---|---|---|
| 1 | `scripts/export_working.py` | No | Copies the workbooks into `working/`, all years at once |
| 2 | `scripts/normalize_year.py 2026` | Yes | Applies the year's approved mappings and writes its files in `output/`. The rules must be approved first |
| 3 | `scripts/export_staff_positions.py 2026` | Yes | Copies the staff positions from the council agenda items (2023: budget notes) and the budget book. Only when those files, or the judgements about names, change |
| 4 | `scripts/export_staffing.py` | No | Writes `output/staffing.csv`. Needs steps 2 and 3 |
| 5 | `scripts/export_net_budgets.py` | No | Copies the net budgets by program from all the budget books. Only for a new book. `--check` compares the file with the books |
| 6 | `scripts/export_statscan.py` | No | Copies Toronto's price index and population. Only for a new release |
| 7 | `scripts/check_organization.py`, and `ai-scripts/check_codes.py` for each level | No | After the code tables, the placements and the trend notes are updated |
| 8 | `scripts/export_products.py 2026` | Yes | Builds the next revision of the year's spreadsheet. Needs LibreOffice. First list what changed in `scripts/product_notes.py` |
| 9 | A review of the file, by a session that didn't build it | Yes | It gives the file's sha256 |
| 10 | `scripts/export_products.py 2026 --published SHA256` | Yes | Lists the file as published, after it has been shared. **Don't rebuild between steps 8 and 10** |
| 11 | `scripts/export_all_years.py` | No | Puts all the years in one zip, after checking the table and every figure in its guide. It lists the published revisions, so it comes after step 10. `--check` checks the zip that's there |
| 12 | `scripts/export_chart.py` | No | Redraws the front page's chart, and writes its figures |
| 13 | The front page's date and links, then a commit | – | The dashboard takes both from the front page, and names the last commit |
| 14 | `scripts/export_licences.py` | No | Only when `web/dashboard/package-lock.json` changes. Run `npm ci` in `web/dashboard/` first |
| 15 | `scripts/export_dashboard.py` | No | Writes the dashboard's data files. It also runs `check_organization.py`, `check_about.py` (the amounts in the About) and `export_support.py` (the property tax page) |
| 16 | `npm ci` (in a fresh copy), then `npm run build`, in `web/dashboard/` | No | Builds the dashboard into `web/public/dashboard/` |
| 17 | The checks below, then Henrik's approval, then the deploy | No | The deploy command is in [CLAUDE.md](../CLAUDE.md) |

`scripts/export_summaries.py 2026` copies the three summary tables of a budget book, for people to read. Of the three, scripts use only `2026.net.csv`: `export_net_budgets.py` compares it with the book, and `export_all_years.py` checks a figure in its guide with it. It works for 2026 only: it can't read the 2021 book's headings, and it stops on 2025.

`scripts/product_notes.py` isn't run. It holds the words in the spreadsheets.

## Before publishing

Run all of these after step 15, except the first, which comes before step 10. The Python ones exit with 1 when something fails.

| Check | What it covers |
|---|---|
| `ai-scripts/check_approvals.py` | Lists every mapping row changed since the last publishing, and says which have the same approval as before. It can't know whether a change was approved, so answer each one it lists, and read the list of new approvals too. Run it before step 10, because it compares with the last commit that listed a published file |
| `ai-scripts/check_rows.py` | Every row in `working/` and `output/`, against the workbooks |
| `scripts/export_net_budgets.py --check`, `scripts/export_statscan.py --check`, `scripts/export_staff_positions.py --check` | The files in `data/summaries/`, against the documents they were copied from. The last takes about two minutes for all the years. Give it a year to check only that one |
| `ai-scripts/check_codes.py` (with `--level service`, `activity`, `category` and `sub_category`), `ai-scripts/check_function_groupings.py` | Every row has one code, and one place in each grouping |
| `ai-scripts/check_page.py 2026` | A year's page in `docs/`: figures, quotes, row numbers and links. Run it for each year. Read the "not checked" list too. It can miss a wrong amount in a sentence |
| `scripts/export_all_years.py --check` | The zip, and every figure in its guide |
| `ai-scripts/check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`, `check_trend.mjs` | The dashboard's own arithmetic on its data files. They run with `node`. The whole trend check is long: the top of the file says how to run it in parts |
| `ai-scripts/check_front_page_links.py` | Each spreadsheet link on the front page and in `README.md` leads to the newest revision of its year. Run it after the links are changed. It needs the internet |
| `ai-scripts/check_drive_sources.py` | Source files that aren't in the public Drive folder yet. It needs the internet |

A script can only repeat what it was written to look for. A review by a session that didn't do the work comes on top of these.

## Adding a year

Start with `YEARS` in `scripts/export_dashboard.py`. It's the one list, and the other scripts take it from there. Once `output/` has a year that isn't in it, they stop and say so.

Then these, which hold something about each year:

- **`SHEETS` in `scripts/export_working.py`:** the name of the workbook's main sheet. The script stops if its years aren't the same as `YEARS`.
- **`mappings/organization-sources.csv`:** the new budget book, with the pages of its table. `export_net_budgets.py` stops without it.
- **`scripts/export_staff_positions.py`:** the lists that the `prepare-staff-positions` skill describes.
- **`scripts/product_notes.py`:** the words for the year's spreadsheet. `export_products.py` refuses a year without them.
- **The 2% inflation assumed for 2026,** and the 2025 population used for it: `GROWTH_2026` in `export_chart.py` and `export_dashboard.py`. Both scripts stop once `data/summaries/` has the real 2026 index, and the second one once it has the population. Then take out the estimate there, in the About, and in two sentences of `web/dashboard/src/support.ts`. If the new year's index isn't out yet, it needs an estimate of its own. `check_about.py` and `export_all_years.py` take theirs from `export_dashboard.py`.

Some years are fixed in the code, and nothing may stop if they are forgotten. Search for `2026` and `2027` in these:

- **The base year for prices:** `BASE_YEAR` in `web/dashboard/src/url.ts`, and `"base_year"` in `export_dashboard.py`.
- **Capital recoveries for staff,** in `export_staffing.py`. The City books them inside salaries in 2026 only, and the 2026 shares are used to estimate the earlier years. Look at how the new year's file does it first.
- **The ranges and phrases** in `export_chart.py`, `check_about.py` and `export_all_years.py`, such as the years from 2022 whose totals leave out a surplus.
- **File names with `2019-2026` in them,** in `export_net_budgets.py` and `export_all_years.py`. Others link to those files, so decide on the names first.

## Building a published spreadsheet again, to compare it

`export_products.py` never writes over a published revision, and gives the next build the next number. To rebuild one that is published:

1. Work in a copy of the project, never in the project itself.
2. In the copy, take the year's newest line out of `data/products/revisions.csv`, and move its `.ods` file out of `data/products/`.
3. Run `scripts/export_products.py` for the year. It builds the same revision number.
4. Compare the cells of the two files, not their checksums. LibreOffice doesn't write the same bytes each time.
