---
title: The dashboard's first version, core and citable figures
status: done
written: 2026-12-21
written_at: b99db87
depends_on: none (the design is in agenda.md, "Dashboard design", agreed by Henrik 2026-12-21; no new mappings)
---

# cbrief-035: The dashboard's first version, core and citable figures

## Brief

**Goal:** a working dashboard at `/dashboard/` on budgetpedia.ca, built locally and not deployed. It follows "Dashboard design" in `sessions/agenda.md`, first version, in the agreed order: the core, then what makes figures citable. Henrik asked for builds with as few questions as possible (2026-12-21), so this session makes the smaller decisions itself and lists them in the Report.

**Inputs:**
- `output/{year}.normalized-budget.csv`, 2019 to 2026: every row, with its source file, sheet and row, the City's labels, and our classification (`adj_type`, `group`, `adj_category`, `is_offset`, `flag`).
- `output/{year}.statement.csv`: the statement lines, for checking.
- `data/summaries/toronto.price-index.csv` and `toronto.population.csv`.
- `data/products/revisions.csv`: the latest published revision of each year.
- The links per year on the front page, `web/public/index.html`.

**Approval:** the design, Henrik, 2026-12-21 (agenda). The dashboard uses only approved mappings, already applied in `output/`. It adds no new mapping. The grouping of programs (the City's 2026 sections, agencies split at $200M) needs a table Henrik hasn't approved yet, so this version lists programs without groups.

**Output:**
- `scripts/export_dashboard.py`: writes the dashboard's data from `output/` and `data/summaries/` into `web/dashboard/public/data/`. One file per year with every row (dictionary-encoded), and one file with the statement lines for all years, the price index, population and links. It checks that each year's rows add up to its statement's lines, to the cent, and stops if not.
- `web/dashboard/`: the app's source, in React and TypeScript, built with Vite, charts by Vega-Lite. Its build goes to `web/public/dashboard/`.
- `web/public/index.html`: a tab bar, "Overview" and "Dashboard". Nothing else changes on the front page.

**What the first version does** (from the agreed design):
- Left: an outliner with a lens, inputs (type, statement line, the City's category, sub-category) or structure (program, service, activity). Changing the lens starts over.
- Right: the selection broken down by its own lens. Clicking a row drills down. A level with only one value is skipped. Changing the left selection keeps the drill path as far as it exists. Lenses that don't split the selection are greyed out, with the reason.
- The left side drives the right, and the right never changes the left.
- Parameters: year; expenses, revenues, transfers or net cost; nominal or 2026 dollars; per 100,000 population; table or chart.
- Modes: one panel; two panels side by side with a measurements panel below (dollars, difference, % change, share of the City's total, per 100,000); and a trend for the whole City by statement line, 2019 to 2026.
- Every step changes the address, so Back, bookmarks and shared links work.
- A trail and a plain title on every panel. Notes beside the figures where years aren't comparable or figures are estimates.
- Citable: the rows behind any figure, with their source file, sheet and row number; "Cite this view"; charts saved as images with their title and source line; links to the year's explanation page and spreadsheet; export of the table as CSV.
- Movable dividers, within limits. A dev server on a port other than 8080, which Workboxes uses.

**Checks:**
- For every year, the rows in the dashboard's data add up to every line of `output/{year}.statement.csv`, and their count equals the file's row count.
- In the browser, for 2026: the totals shown for revenues, expenses, the operating surplus and the internal transfers equal the statement's. Public Health's expenses are $304.0M, by service and by type.

**Out of scope:** the outputs lens, grouping programs, trends and comparisons across years for programs and services (names aren't matched), pay and support per position, search, "What changed?", example views, glossary popups, the notices on loading, links to the City's budget notes. Deploying.

**Done when:** `scripts/export_dashboard.py` runs and its checks pass; `npm run build` in `web/dashboard/` succeeds; the 2026 checks above hold in the running app; the Report lists the decisions made.

## Report

Run 2026-12-21, in the same session as the design discussion. No `/usage` reading was taken at the start or the end.

**What was built**

- `scripts/export_dashboard.py` writes `web/dashboard/public/data/`: `year-2019.json` to `year-2026.json`, every row of `output/{year}.normalized-budget.csv` with its source file, sheet and row, the City's labels and our classification (labels dictionary-encoded, 7.7 MB in all), and `common.json` (statement lines, price index, population, the estimates, the notes on years that aren't comparable, the latest revision and the links for each year). It stops if any year's rows don't add up to its statement, or if a row is lost.
- `web/dashboard/`: React and TypeScript, Vite 8, charts by Vega-Lite through vega-embed. Dev server on port 5181 (`npm run dev`), preview on 5182. `npm run build` writes to `web/public/dashboard/`, which is ignored by git, so **build before deploying**. Main files: `src/model.ts` (lenses, breakdowns, measures, scaling), `src/url.ts` (the address), `src/App.tsx`, `Outliner.tsx`, `Panel.tsx`, `Metrics.tsx`, `Trend.tsx`, `Chart.tsx`, `Dialogs.tsx`, `Splitter.tsx`.
- `web/public/index.html`: a tab bar, "Overview" and "Dashboard", above the heading. Nothing else changed.

Everything in the Brief's list for the first version is there: the two left lenses, the right lens with drilling and skipped single-value levels, kept drill paths, greyed-out lenses with their reasons, the four measures, 2026 dollars, per 100,000 people, table or chart, the three modes, the address for every step, trails and titles, notes, the rows behind any figure (the 300 largest shown, all in the download, each with file, sheet and row, or our journal entry and its mapping file), "Cite", charts saved as SVG or PNG with title and source line, table download as CSV, the year's explanation page and spreadsheet in the footer, and movable dividers (kept in the browser between visits; a double-click resets them).

**Checks**

- Exporter: every year 2019 to 2026 adds up to every line of its statement, to the cent, and keeps its row count.
- The dashboard's own model, run outside the browser on the exported data: for every year, expenses, revenues, transfers and the operating surplus equal the statement's. 2026: expenses $15,696.2M, revenues $16,945.3M, transfers $1,249.1M. The 59 programs add up to $15,696.2M of expenses.
- In the browser (headless Chrome, driven by script): Toronto Public Health 2026 expenses $304.0M. By statement line: direct service costs 236.7, grants 34.6, outsourcing 20.1, internal charges 14.0, offsets −1.5. By service: Community Health & Well-being 165.4, Infectious Diseases 67.4, Environmental Health 31.1, Foundations 27.0, Substance Use 13.2. Selecting and drilling change the address; Back restores the view before; changing the program keeps the drill; the rows dialog and the citation are right; comparing 2026 with 2019 works. No errors in the console.
- `npm run build` succeeds. The script is 1,110 KB, 374 KB compressed (Vega is most of it).

**Decisions made without asking** (Henrik asked for few questions; each is easy to change)

1. The 2026 population is the 2025 figure, and the 2026 price index is 2025's plus 2%. Both are marked as estimates whenever 2026 dollars or per 100,000 is on.
2. Programs are listed without groups, largest first, since the grouping table isn't approved.
3. Comparisons match items by the City's exact names. A renamed item shows twice, once on each side, and the page says so. Comparing years for one program works when its name is the same in both years; when it isn't, the panel says the name isn't in that year's budget. The Brief put comparisons across years for programs out of scope; this much came free with the compare mode, so it was kept, with that message.
4. Net cost is expenses less revenues for the selection; for the whole City it is minus the operating surplus. Revenues are shown as positive amounts.
5. Under the inputs lens, the type selected fixes the measure (revenues for revenue lines, and so on), and the measure control is disabled.
6. The trend covers the whole City and its statement lines only; under the structure lens with a program selected it explains why and offers "Select by inputs instead".
7. Light mode only, and a minimum width of 1,100 pixels: not for phones yet.
8. The lens of types, lines and categories is called "Inputs" on its buttons (Henrik, 2026-12-21, "we'll see"); it was "Type" at first.
9. Labels with a stray "z" or "x" in front (eight, in 2021, 2025 and 2026) are shown without it, from a lookup table, `mappings/display-labels.csv` (Henrik, 2026-12-21). The exporter checks the table against every year and stops on a new stray prefix or a label the table would merge with another. The data files and the rows view keep the City's labels as published. Comparisons match items by the names shown, so 2026's "zEnvironmental Health" now matches 2025's "Environmental Health".
10. All wording on the dashboard is this session's and needs Henrik's approval, like any page for outside readers.

**Not done:** notes on years that aren't comparable appear in the trend but not yet in compare mode; dark mode; a layout for phones. Not deployed.

**For the skill:** nothing; the dashboard reads `output/` and adds no mapping.

**For the review:** recompute the checks above from `output/` and the JSON files; click through the three modes and both lenses at http://127.0.0.1:5181/dashboard/ (or a fresh `npm run dev`); look for wording that says "spending", unit mistakes and figures that don't match `output/`.

**Changed after this Report** (2026-12-21, while Henrik tried it; each its own commit, from 140fa70 to f7af57a). Review these too:

- The lens toggles are in the same order on both sides, Program then Inputs.
- Chart titles don't repeat a word, include the drill path, and wrap to the chart's width with their subtitle.
- The trend chart has a tooltip listing every line for the hovered year, with colour dots, and a wrapped legend. Clicking a line or its name picks it, with a heavier line; clicking again clears it; several can be picked.
- Below the statement's lines (a category or anything under it), the trend shows a table of what each year's detailed budget labels it, with a dash where a label isn't in that year.
- Both trees go down to the commitment items, with ragged edges: a branch ends where its rows stop splitting.
- `scripts/export_dashboard.py` first runs `scripts/check_organization.py`, which checks the program codes and the Organization lens mappings. Nothing in the dashboard uses them yet.

## Review

_(added by a fresh session)_
