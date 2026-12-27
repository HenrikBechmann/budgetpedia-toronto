---
title: The budget books' net budgets by program, 2019 to 2026, saved as one table
status: done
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

Run 2026-12-27, in the planner session.

**Written:** `data/summaries/2019-2026.net-budgets.csv`, 866 rows: 718 lines, 84 subtotals and 64 totals, 106 to 114 rows a year. `scripts/export_net_budgets.py` writes it and holds the only copy of the reader. `ai-scripts/book_net_budgets.py` now only shows the reading. Check 4 reads the CSV, so `check_all_money.mjs` no longer needs the PDFs or Python.

**Checks**

| Check | Result |
|---|---|
| Lines add up to the subtotals and totals | 146 of 148, within rounding. The two others are below |
| 2026 equals `2026.net.csv` | All 114 rows: page, order, label, kind and figure |
| Check 4 as before | The whole output of `check_all_money.mjs` is identical, all 143 lines |
| One page a year beside its rows | Done from images of the pages: 2019 pp. 158 and 159, 2020 p. 102, 2021 p. 101, 2022 p. 99, 2023 p. 99, 2024 pp. 104 and 105, 2025 p. 103, 2026 p. 263. They agree |
| The CSV equals the books, read again | All 866 rows (`--check`) |

**The two totals that don't add up** are both on p. 159 of the 2019 book. They stay as printed, with a note.

- "TOTAL LEVY INCLUDING SCARBOROUGH SUBWAY EXTENSION LEVY" is printed as 4,397,556. The total and lines above it add up to 4,259,819. The book added the two special levies to the budget before assessment growth and the tax increase (4,312,970), not to the total after them (4,175,233).
- "TOTAL LEVY AND NON-LEVY OPERATION BUDGET" repeats 4,397,556. Its parts add up to 4,312,970: the printed figure includes the special levies, and the book gives no non-levy figures that year.

**Labels repaired:** one, "31 1 Toronto" to "311 Toronto", in 2022 and 2023. The other lost spaces, such as "Office ofthe Controller", came from the old reader's threshold for a space, not from the books. It's now 1 point instead of 1.5.

**Labels cut off in the book:** five, all in 2019, kept as printed with a note.

**Mistakes in the old reader,** now fixed. None was on a line that check 4 used.

- 2022, "TOTAL LEVY ... BEFORE ...": read as 4. The book has 4,645,212.
- 2023, "TOTAL LEVY INCLUDING ...": read as 200,574. The book has 5,200,574.
- 2026, City Building Fund: 458,754 was missed, because its cell is merged with the next line's. The note says that the figure covers both.
- 2021, two labels lost their last word, "2021", and totals whose label wraps kept only part of it.

**Left out:** headings (13 a year in 2019 to 2023, 14 in 2024 and 2025, 15 in 2026), page footers, a piece of the column headings (2025, both pages: "Plan Plan"), and these footnotes:

- 2021 p. 101: $68 million of COVID-19 recoveries is inside the budgets of Children's Services and of Shelter, Support & Housing Administration, and $38 million of related costs is inside Toronto Community Housing's.
- 2022 p. 99 and 2023 p. 99: the total levy and non-levy figures leave out the special levy for the Scarborough subway and the City Building Fund.
- 2023 p. 99, 2024 p. 105, 2025 p. 103 and 2026 p. 263: the net amounts of Solid Waste and Toronto Water are their capital contributions. From 2024, the Parking Authority's pays a dividend to the City, and the rest goes to its capital program.
- 2024 p. 105: the costs of Concept 2 Keys are in the City Manager's Office, and move to Development & Growth Services during 2024.

`ai-scripts/book_net_budgets.py --left-out` lists every one, page by page.

**For later, if wanted:** the file doesn't say which section a line is in, because the brief's kinds are only line, subtotal and total. The subtotal below a line shows it. A `section` column could be added.

**What the skill should learn:** when a script reads a printed table, add up its lines to every printed total before using any figure. That check would have caught all three of the old reader's mistakes. Check 4 couldn't, because it looks only at program lines.

## Review

2026-12-27, by a fresh Claude session (Opus). **It passes:** no wrong figure, missing line or wrong label.

- It compared all 866 rows, not a sample, with the PDFs, using its own reader. 849 matched by script and 17 by hand. It also read one page a year as an image. The other eight pages were checked only through the PDF's text.
- Its own sums agree: 146 of 148 add up, and the same two in 2019 don't.
- Check 4 failed, as it should, on altered copies of the CSV: a wrong figure, a deleted program, a blanked figure and a missing year. A program that is off by less than $50,000 still passes, because that limit hasn't changed.

| Finding | What was done |
|---|---|
| 1. A misreading of either 2019 total that doesn't add up would have passed, because the script knew only the sum of the parts | Fixed. The script now holds the printed figure too |
| 2. In 2019 to 2025, a lost row without a figure would have passed | Fixed. The script now holds the number of rows, and of rows without a figure, for each year. A changed label shows only in `--check` or in git |
| 3. The Report left out the old reader's label faults | Added |
| 4. The `data/summaries/` row in `CLAUDE.md` still says "2026 so far" and names only `export_summaries.py` | Fixed, with Henrik's approval (2026-12-27): the row now names the three 2026 files |
| 5. Nothing told outside readers what an empty figure means | Added to `CHANGELOG.md` |

After the fixes, both altered 2019 totals and a dropped blank row stop the script. The CSV didn't change.
