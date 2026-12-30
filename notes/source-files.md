# The source files, in detail

What the PDFs in `data/` are, and what to watch for in each kind. The folders and the rules are in [CLAUDE.md](../CLAUDE.md#source-data). Checksums are in `data/MANIFEST.sha256`. The number in a file name (such as `backgroundfile-289459`) is the one in its toronto.ca address.

## Budget notes

`data/budget notes/` has 261 budget notes and related reports.

| Year | Files | What they are | Version |
|---|---|---|---|
| 2019 | 32 | Programs, staff and committee reports, the reserve forecast, notes to Council | Most show what staff recommended, not what Council approved |
| 2020 | 64 | One for each program, the staff report and its appendices, the reserve forecast, briefing notes | The program notes are the approved versions, except Solid Waste |
| 2021 | 67 | The same kinds as 2020 | The program notes are the approved versions |
| 2022 | 18 | Six programs in both the staff and approved versions, the staff report, the reserve forecast, corporate reserve draws, three briefing notes | Files named `backgroundfile` are the staff versions |
| 2023 | 61 | One for each program, the staff report and three appendices, the reserve forecast, corporate reserve draws, parking tags | – |
| 2024 | 9 | Programs, parking tags, the reserve forecast, corporate reserve draws | – |
| 2025 | 3 | Two on parking tag enforcement, one on the Toronto and Region Conservation Authority | – |
| 2026 | 7 | The staff report on the tax-supported budget, and six programs: City Manager Services, CreateTO, Exhibition Place, Parking Enforcement, the Conservation Authority and Transportation Services | – |

The explanation pages in `docs/` cite the ones for 2022 to 2026.

## Operating variance reports

`data/operating budget variances/` has 11 PDFs: the report for each year from 2019 to 2025, for the year ended December 31.

- **2025** is in four files. The net, gross and revenue tables (appendices A to C) are separate from the report.
- **2024** also has a nine-month report, which is partial. It's kept because the 2024 page quotes it on the $250 million of federal refugee shelter funding.

## Statistics Canada

`data/statscan/` has 4 tables, as downloaded: the yearly price index, the current population table, and two archived population tables for the years before 2001. Each file name has the table's release date and number. New releases come out in January.

`scripts/export_statscan.py` takes Toronto's yearly price index (1971–2025) and population (1976–2025) from them. The price index is for the metropolitan area, because there is none for the City alone. The population is the City's own.

## Articles

`data/articles/` has PDFs of two articles by Henrik Bechmann, from November 2021. They aren't City files.

- `Staff kpi.sha256.pdf`: "A general performance metric for tracking City of Toronto staff operations". It was used in planning the dashboard's staffing measures (`sessions/pbrief-011-staffing-measures.md`).
- `integrated model.sha256.pdf`: "An Integrated Multi-Dimensional Budget Model for Municipalities". `2026-12-18-integrated-budget-model.md` summarizes it.

## Staff position tables

`data/summaries/{year}.staff-positions.csv` has one row for each sentence about positions, with the City's words and PDF page, split into operating and capital where the City gives the split. It's compared with the budget book's table.

- **`total` and `book only` rows** are the only ones to add up.
- **A `budget note` row** gives the operating and capital split from a program's budget note, where the decision gives only a total, or a split from before changes made in the same decision.
- **2023** is staff's recommended figures, not Council's.

`output/staffing.csv` is made from them, with each count's source and the reason for each estimate. Parking tag operations (in Non-Program Expenditures) have a count but no measure, and stay out of every total.

## Net budgets by program

`data/summaries/2019-2026.net-budgets.csv` has every line, subtotal and total of the table of net expenditures in each year's budget book, with that year's own budget in thousands of dollars, the label as published, and the PDF page. The figures are as printed, including two 2019 totals that don't add up (see its `note` column). Check 4 of `ai-scripts/check_all_money.mjs` uses it.
