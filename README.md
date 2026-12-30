# Budgetpedia Toronto

Budgetpedia Toronto is building a consistent, traceable dataset of the City of Toronto's approved operating budgets, so that journalists, advocates and residents can compare them from year to year.

**Status:** all eight budgets, 2019 to 2026, have been restated. The spreadsheets, the [table of all eight years](output/2019-2026.normalized-budget.zip) and the [dashboard](https://budgetpedia.ca/dashboard/) are public. Separate AI sessions have reviewed them, but no separate person has.

**Start here:** [Toronto's 2026 operating budget, restated](docs/2026-budget-restated.md) explains what was changed, the evidence and the weak points. There are pages like it for [2025](docs/2025-budget-restated.md), [2024](docs/2024-budget-restated.md), [2023](docs/2023-budget-restated.md), [2022](docs/2022-budget-restated.md), [2021](docs/2021-budget-restated.md), [2020](docs/2020-budget-restated.md) and [2019](docs/2019-budget-restated.md).

**Formatted spreadsheets,** with the statement, every change and every row:

- 2026, revision 5: [Google Sheet](https://docs.google.com/spreadsheets/d/15sV9CFWuW2kYc4dHKoT1jWF_Beo4UtvR5ViWx3zxB7A/edit) or [.ods file](https://drive.google.com/file/d/1qbRSEnMC_o9upZVDEibealZFpGQj1NcB/view)
- 2025, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1TMF6MvDOJxeruJ2PQrh4QRogZ3RC6nyWO7Ouyr7i5D8/edit) or [.ods file](https://drive.google.com/file/d/1B-r8p80g24LRpeql__RsjReIFxXDcgly/view)
- 2024, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1iH8bWFCfG20LG1LUbCXbwS19SQvSuS2bNVr4tksoXG8/edit) or [.ods file](https://drive.google.com/file/d/1mx9hMgTGVMahgDwdie0zlwErgge3el4E/view)
- 2023, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1BLWoaquSmKJLWhFlBR67W9VcppQEHHE3IybyJOzpSZk/edit) or [.ods file](https://drive.google.com/file/d/1N8qqOGXhnYtsl2L9rfe5CvD46kMtS-TT/view)
- 2022, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1VVf7XpUA_WZolTBrkp1big_ex02XlDJxsK5ejgovvH0/edit) or [.ods file](https://drive.google.com/file/d/1xsjkbT_lEeO7Cf-VMUchp8dMp-b-bcFk/view)
- 2021, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1Z5ek9o62hkeTaYoXHNveqwk7zcp_3V38tssA09OF4JA/edit) or [.ods file](https://drive.google.com/file/d/1h-Xfbk9OzG7ZH9zvKJJLALQTrQEEijMG/view)
- 2020, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1_RAQBFveyfdEL6mJym0pBpnByhVfL2zBjzsJKyJ8m5k/edit) or [.ods file](https://drive.google.com/file/d/13lR8JZgIVIT0tl5OyOL9HE6pXeJxKscc/view)
- 2019, revision 4: [Google Sheet](https://docs.google.com/spreadsheets/d/1w891CKuG7R3eqilYRY0r3gpYeMK7Wy2ILVKegjY2IHs/edit) or [.ods file](https://drive.google.com/file/d/1LrBNMu6S6nPixirFhnDu0ovYWK-eW7MU/view)

**All eight years in one table,** for your own tools: [download the zip](output/2019-2026.normalized-budget.zip), and read [its guide](docs/2019-2026-all-years-table.md). It has every row from 2019 to 2026, codes and names that stay the same from year to year, Toronto's prices and population, notes on years that can't be compared, and a list of services that moved between programs.

## Why this is needed

The City publishes a detailed operating budget spreadsheet each year, with roughly 17,000 to 20,000 lines. The spreadsheets share a layout, but they can't simply be stacked together:

- Programs are renamed, merged, split and reorganized. Only 32 of 88 program names appear in every year from 2019 to 2026.
- Spending and revenue categories change.
- The totals are not on the same basis before and after 2022.

## Plan

1. **Dataset:** combine the 2019–2026 spreadsheets into one table, with every row traceable to its source file. This is done.
2. **Dashboard:** let people explore the data by program, category and year. It has been [live](https://budgetpedia.ca/dashboard/) since December 23, 2026.
3. **Later:** integrate with the Workboxes project.

The City's original figures are left untouched. Each decision about matching programs across years is recorded in a separate table, with its reason and source.

## What's here

| Path | Contents |
|---|---|
| `data/` | Source files from the City of Toronto, and population and price tables from Statistics Canada |
| `data/summaries/` | Summary tables copied from the City's budget books, in thousands of dollars; staff positions by program; and Toronto's yearly population and price index |
| `data/MANIFEST.sha256` | Checksums for all source files |
| `working/` | One CSV per year, with rows and labels exactly as published and the source row number added |
| `data/products/` | The formatted spreadsheets, with every published revision and its checksum |
| `mappings/` | Every approved change, with its reason and source. [Its guide](mappings/README.md) has a line for each file |
| `output/` | Restated budgets, with the City's original values alongside: one set of files per year, and all eight years in one table (`2019-2026.normalized-budget.zip`) |
| `docs/` | Plain-language explanations of the restated figures, and the guide to the table of all eight years |
| `scripts/` | The scripts that create the CSVs, the restated budgets, the spreadsheets, the table of all eight years, and the figures for the front page and the dashboard. [Its guide](scripts/README.md) says how to run them |
| `web/` | The web site, [budgetpedia.ca](https://budgetpedia.ca/): the front page and the dashboard |
| `notes/` | Project notes and background |
| `sessions/` | Planning and coding briefs, with review notes |
| `ai-scripts/` | Small tools for looking things up and checking work |
| `CHANGELOG.md` | [What has changed](CHANGELOG.md) in the figures, the data files, the front page and the dashboard, by date |
| `CLAUDE.md` | Working rules, file layout and a short list of known data problems |

The spreadsheets are in `data/summary by category/source/`.

The budget books, annual financial reports, council agenda items, budget notes and variance reports are PDFs, about 631 MB in total. They are not stored in git, so a fresh clone won't include them.

**Copies of the source files**, PDFs and spreadsheets, are in a [public folder on Google Drive](https://drive.google.com/drive/folders/1OHfr1esAZWI0ttugJ6hy3Cy3EGcFRRI4), with the same folder names as `data/`. It is updated by hand, so the newest files may not be there yet. To check that a copy is the one we used, compare its checksum with the one in `data/MANIFEST.sha256`.

## Using the figures

These are approved budgets, not actual spending. Before comparing years or quoting totals, read [Known problems in the City's budget files](notes/known-data-problems.md). In particular, the spreadsheet totals don't match the totals in the City's budget books. The reason is known for every year.

If you have used these figures before, or your scripts read these files, see [what has changed](CHANGELOG.md).

## Licences and credit

**The City's data.** Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). This covers the City's detailed budget spreadsheets in `data/`, and the rows copied from them into `working/`, `output/` and `data/products/`. The summary tables in `data/summaries/` are copied from the City's published budget books. This project is independent. The City has not reviewed or endorsed it.

**Statistics Canada's data.** The tables in `data/statscan/` are used under the [Statistics Canada Open Licence](https://www.statcan.gc.ca/en/terms-conditions/open-licence).

- Source: Statistics Canada, [Table 18-10-0005-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501), Consumer Price Index, annual average, released January 19, 2026; [Table 17-10-0155-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710015501), Population estimates, July 1, by census subdivision, released January 14, 2026; and the archived population tables [17-10-0037-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710003701) and [17-10-0033-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710003301). Reproduced and distributed on an "as is" basis with the permission of Statistics Canada.
- `toronto.price-index.csv` and `toronto.population.csv` in `data/summaries/` are adapted from those tables. This does not constitute an endorsement by Statistics Canada of this product.

**Our work.** Copyright 2026 Henrik Bechmann, Budgetpedia.

| What | Licence |
|---|---|
| The code in `scripts/`, `ai-scripts/` and `web/dashboard/`, except the dashboard's data files in `web/dashboard/public/data/` | [MIT](LICENSE) |
| Everything else that we wrote or added, including the mappings, the notes, the explanations, and our changes to the City's figures | [Creative Commons Attribution 4.0 (CC BY 4.0)](LICENSE-CC-BY-4.0.txt) |

You can reuse and adapt our work, including commercially. For the CC BY material, credit "Budgetpedia (Henrik Bechmann)", link to the licence, and say if you made changes. If you reuse the City's data, include the City's notice above too.
