# Budgetpedia Toronto

Budgetpedia Toronto is building a consistent, traceable dataset of the City of Toronto's approved operating budgets, so that journalists, advocates and residents can compare them from year to year.

**Status:** early. The City's spreadsheets have been exported to one CSV per year, and the 2026 budget has been restated as a first trial. There is no combined dataset yet.

**Start here:** [Toronto's 2026 operating budget, restated](docs/2026-budget-restated.md) explains what was changed, the evidence and the weak points.

## Why this is needed

The City publishes a detailed operating budget spreadsheet each year, with roughly 17,000 to 20,000 lines. The spreadsheets share a layout, but they can't simply be stacked together:

- Programs are renamed, merged, split and reorganized. Only 32 of 88 program names appear in every year from 2019 to 2026.
- Spending and revenue categories change.
- The totals are not on the same basis before and after 2022.

## Plan

1. **Dataset:** combine the 2019–2026 spreadsheets into one table, with every row traceable to its source file.
2. **Dashboard:** let people explore the data by program, category and year.
3. **Later:** integrate with the Workboxes project.

The proposed approach is to leave the City's original figures untouched and record each decision about matching programs across years in a separate table, with its reason and source. The data could then be viewed as published or adjusted for comparison.

## What's here

| Path | Contents |
|---|---|
| `data/` | Source files from the City of Toronto |
| `data/summaries/` | Summary tables copied from the City's budget books, in thousands of dollars |
| `data/MANIFEST.sha256` | Checksums for all source files |
| `working/` | One CSV per year, with rows and labels exactly as published and the source row number added |
| `mappings/` | Every approved change, with its reason and source |
| `output/` | Restated budgets, with the City's original values alongside |
| `docs/` | Plain-language explanations of the restated figures |
| `scripts/` | The scripts that create the CSVs and the restated budgets |
| `notes/` | Project notes and background |
| `sessions/` | Planning and coding briefs, with review notes |
| `ai-scripts/` | Small tools for looking things up and checking work |
| `CLAUDE.md` | Working rules, file layout and the full list of known data problems |

The spreadsheets are in `data/summary by category/source/`.

The budget books, annual financial reports and council agenda items are PDFs, about 245 MB in total. They are not stored in git, so a fresh clone won't include them.

## Using the figures

These are approved budgets, not actual spending. Before comparing years or quoting totals, read "Known problems" in [CLAUDE.md](CLAUDE.md). In particular, the spreadsheet totals don't match the totals in the City's budget books. The reason is known for 2026, but the other years haven't been checked.
