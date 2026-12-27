---
title: The budget books' net budgets by program, 2019 to 2026, saved as one table
status: queued
written: 2026-12-27
written_at: 8008145
depends_on: none
---

# cbrief-066: The budget books' net budgets by program, 2019 to 2026, saved as one table

## Brief

**Goal:** one CSV with every line of the table of net expenditures in each year's budget book, with that year's own budget. Anyone can then compare our program figures with the City's printed ones without the PDFs, which aren't in git.

**What exists already,** found while writing this brief:

- `ai-scripts/book_net_budgets.py` reads the table for all eight years. It writes nothing.
- `ai-scripts/check_all_money.mjs`, check 4, compares every program and year with it, using `mappings/program-book-net.csv`. So the comparison isn't new work. It needs the PDFs, though, and it runs only when someone runs it.
- `data/summaries/2026.net.csv` has the fuller 2026 table, with the other columns. 107 labels match between it and the reader, and all 107 figures are the same (checked 2026-12-27).

**Approval:** Henrik, 2026-12-27, for the net tables. This version is smaller than the one that Henrik was told about.

**Inputs:** `mappings/organization-sources.csv` (each year's file and pages), and the budget books.

**Output**

- `data/summaries/2019-2026.net-budgets.csv`. Columns: year, pdf_page, row, label as published, kind (line, subtotal, total), net budget in thousands of dollars (blank where the book has none), note, source_file.
- `scripts/export_net_budgets.py`, the only script that writes it. Move the reader there, and have the tool in `ai-scripts/` use it, so there is one copy of the reading code.
- Check 4 reads the CSV. The script itself checks the CSV against the PDFs.
- A line for `CLAUDE.md`'s data layers and one for its commands, for the planner to add.

**Rules**

- Labels as published. The reader loses a space in some labels ("Office ofthe Controller"), so compare them with the page. Where a space is lost because the PDF's letters touch, repair it only from a list of the labels repaired, which the Report gives.
- Leave out page footers and footnotes. List what was left out.
- Leave `export_summaries.py` and its three 2026 files alone. Making it read 2019 to 2025 in full isn't needed for this.

**Checks**

- The lines add up to each printed subtotal and total, in every year, within rounding. List every one that doesn't, with the book's figures. Don't adjust any: a difference may be the book's own.
- 2026 equals `2026.net.csv` on every line.
- Check 4 gives the same result as before, count for count.
- For each year, look at one page beside its rows.

**Out of scope:** gross expenditures and revenues; the books' other columns; any change to the dashboard or to `output/`.

**Done when:** the file is written, the checks pass, and a fresh session has compared a sample with the PDFs.

## Report

## Review
