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

_(added by a fresh session, 2026-12-22, overnight; nothing could be asked of Henrik, so the open questions are listed under Problems and follow-ups. Line numbers are for the committed files at 018092b. Another session, apparently cbrief-036, is changing `scripts/export_dashboard.py` and `scripts/check_organization.py` and added `mappings/lenses.csv` and `mappings/lens-levels.csv` while this review ran. Those changes are not reviewed here. No file other than this section was changed.)_

**Totals recomputed from the original files**

- The exporter (`.venv/bin/python scripts/export_dashboard.py`) runs and exits 0. Its check of the program codes reports 62 codes, 469 name-years and 469 placements, all matching `working/`. The files it writes are byte for byte the same as the committed ones in `web/dashboard/public/data/`.
- Separately from the exporter, a script of this session decoded every row of every year's JSON and compared each field with `output/{year}.normalized-budget.csv`. It found no mismatches in any year. Row counts: 2019 19,434; 2020 17,788; 2021 17,133; 2022 19,724; 2023 20,137; 2024 18,595; 2025 20,562; 2026 18,044. Each equals its statement's Balance row count.
- For every statement line in every year, the sum and the row count from the JSON equal `output/{year}.statement.csv` to the cent. So do the operating surplus, the net transfers and the balance. The balances are 0.00, 0.00, 0.00, 0.12, −0.03, −0.41, 0.13 and −0.24, as in the statements. The statements in `common.json` are the same as the CSVs.
- Back to `working/`: the published rows equal `working/{year}.operating-budget.csv` row for row, except in 2021, where `working/` has 20,816 rows and the output has 17,127. The difference is the known filler rows, all of them $0. Journal rows: 6, 9, 6, 10, 10, 10, 10 and 10. From 2022 on, they offset the published imbalance (2022: published −1,003,351,699.34, journal +1,003,351,699.46).
- The Report's 2026 figures, recomputed: expenses $15,696.2M, revenues $16,945.3M and transfers $1,249.1M are right. The 59 programs with expenses add up to $15,696.2M. 2026 has 60 programs, and Non-Program Taxation Tax Levy has no expenses.
- In the browser (the running server at 127.0.0.1:5181, driven by the Chrome already installed, with nothing installed): 2026 expenses by line are direct service costs 9,511.4, outsourcing 3,683.1, grants 2,230.4, debt interest 427.6, offsets −156.1 and internal charges −0.3, from 17,014 rows. Revenues are $16,945.3M (674 rows). Transfers are $1,249.1M (356 rows). Net is −$1,249.1M. Toronto Public Health is $304.0M, with every line and service figure as in the Report, and 560 rows.
- The units are right. 2019 expenses in 2026 dollars are $12,773.5M. 2026 expenses per 100,000 residents are $479.7M. 2019 revenues in 2026 dollars per 100,000 are $504.9M. All three agree with the price index and population in `data/summaries/`, and the estimates (the 2026 price index, 2025 plus 2%, and the 2026 population, which is 2025's) are listed whenever either option is on.
- Rows dialog for Public Health › Direct service costs: 333 rows. Its CSV sums to $236,747,435.37, in dollars, and keeps the City's labels as published (for example "zCommunity…"). The table's CSV is also right.
- The citation names revision 4 for 2026, and the latest published revision for the other years. That is right today: `output/` was last changed by d39c8fc (cbrief-034), and those revisions were published from it in 0faae7e.
- Checks run: oxlint reports 0 errors and 15 warnings. Both TypeScript configs pass (but see follow-up 10). A build into a scratch folder succeeds: 1,116.7 KB of JavaScript, 377 KB compressed. The browser console shows no errors, only Vega warnings ("Dropping fit-y", "conflicting sort properties", "Infinite extent for field value").

**Dropped rows, double counting, unexplained jumps**

- Dropped rows: none. Every row of `output/` is in the JSON once, and the only rows not carried over from `working/` are the 2021 filler rows, which `output/` also leaves out, as documented.
- Double counting: none. Lines add up to the statement once each. The measures keep transfers apart from expenses and revenues, and net leaves transfers out. The 8 display labels (2021: 1, 2025: 2, 2026: 5) merge no two labels within a year. That was checked again after trimming spaces.
- Unexplained jumps on the screen:
  - The trend of internal transfers shows "To capital" rising from $339.2M (2021) to $1,344.0M (2022), while "Contributions to reserves" falls from $1,569.5M to $679.1M. There is no note for 2021 to 2022. The cause is documented: before 2022 the City labelled Toronto Water's and Solid Waste's capital money as contributions to reserves (`docs/2022-budget-restated.md`, lines 294 and 643; `docs/2021-budget-restated.md`, line 60). About $1 billion moves between two lines. That is far over 1% of either line, but it doesn't change the surplus or the net transfers. See follow-up 2.
  - The 2019 to 2020 note on internal charges doesn't match the line it sits on. See follow-up 1.
  - In compare mode, known breaks between years show with no note. For example, 2025 against 2026 for Public Health lists "Transfers From Capital… only in B". That is the capital recoveries that moved from revenues to negative expenses. The Report already lists this under "Not done". See follow-up 8.

**Mappings applied as approved**

- The dashboard adds no mapping. Its lines are the statement's groups for revenues and expenses, and the adjustment categories for transfers, exactly as in `output/`.
- `mappings/display-labels.csv` (approved by Henrik, 2026-12-21) changes only what is shown. The data files and the rows view keep the City's labels. The exporter checks the table against every year.
- The Organization lens and filter mappings are checked by `scripts/check_organization.py` but not used by the dashboard yet, as the Report says. Programs are listed without groups (decision 2).
- All the wording is this session's own (decision 10) and still needs Henrik's approval. No "spending" or "spend" appears in `web/dashboard/src`. The footer says "These are approved budgets, not what was actually spent."

**Problems and follow-ups**

1. **The 2019 to 2020 trend note is wrong for its line** (small; the wording needs Henrik). `scripts/export_dashboard.py`, lines 45 to 47, says internal charges are "much larger in 2019". But the Internal charges line it is attached to is −$0.0M in 2019 and −$1.2M in 2020. What halved is the gross internal charges, $316.1M against $157.3M (`docs/2019-budget-restated.md`, line 367). That matters for single programs, not for this line. Suggested wording: "Programs' internal charges, and the recoveries that offset them, are about twice as large in 2019 as in 2020, because in 2020 the City stopped charging between most of its tax-supported divisions. They net to almost nothing for the City, so the surplus doesn't change." Open question for Henrik.
2. **No trend note for 2021 to 2022 on "To capital" and "Contributions to reserves"** (medium; over the 1% threshold on both lines, but not on the surplus). The screen is Trend, City of Toronto, Internal transfers. Add a note to `TREND_NOTES` (`scripts/export_dashboard.py`, line 44), with years [2021, 2022], citing `docs/2022-budget-restated.md`. Suggested wording: "Before 2022 the City labels the capital money of Toronto Water and Solid Waste as contributions to reserves, and from 2022 as contributions to capital. Add the two lines together before comparing." Open question for Henrik.
3. **Shares and percentage changes make no sense where a total is negative or near zero** (small to medium). Under net, the City by type shows Revenues 1356.6% and Expenses −1256.6%. Transfers by line show −134.2%, 97.2% and 89.7%. Compare mode shows changes in internal charges of −770994.4% and −32809592.6%. The metrics show "Share of the City's total" −8.3% under net. The code is `Panel.tsx:85` (shares), `Metrics.tsx:26` (`(a-b)/|b|`), `Metrics.tsx:31–36`, and `App.tsx:165` (`bd.total / cityTotal`). Suggestion: hide shares under net and transfers, and hide percentage changes when the base is negative or under about $1M. Open question for Henrik: hide them, or explain them?
4. **Metrics show the raw type labels "revenue" and "expense"** (small; wrong labels, so fix it). These are `Metrics.tsx:41`, `45` and `70`, which use `g.value` and not `display()`. Also, under net, revenues are negative, while the footer says "Revenues are shown as positive amounts".
5. **"sub-categorys"** (small; wrong word, so fix it). `Trend.tsx:101` builds the plural as `` `${LEVEL_NAMES[level]}s` ``. That gives "sub-categorys" on the screen (Trend, below a statement line) and would give "City's categorys". Use a table of plurals.
6. **The operating surplus subtitle appears on every trend** (small). The text is "The operating surplus is outside revenues less outside expenses." (`Trend.tsx:43` and `50`). It shows on, for example, "Internal transfers, 2019 to 2026", where no surplus is shown. Show it only on the City summary chart.
7. **The trend has no source for its notes, and no Cite, rows or CSV** (small to medium). The `source` field of each note is exported but not shown. The Brief's "rows behind any figure" is met in Program and Compare, not in Trend. At least show the source with each note, and offer the trend table as a CSV.
8. **Compare mode lacks the notes on years that aren't comparable, and its footer links name only A's year** (medium). The first is in the Report's "Not done". The links are at `App.tsx:250–253`: comparing 2019 with 2026 links only to the 2026 detailed budget and explanation page. Reuse `trend_notes` when the two years fall in a note's range, and give both years' links.
9. **The exporter's row-count check can't fail** (small). At `scripts/export_dashboard.py:135`, `if len(out) != len(rows)` compares two lists built in the same loop. Compare with the `rows` column of the statement's Balance line instead. Also check that `output/` still matches the latest published revision, so the citation can't name the wrong revision after an unpublished rebuild. This session did both checks by hand, and both hold today.
10. **`npx tsc --noEmit -p .` checks no files** (small). `web/dashboard/tsconfig.json` is a solution file with `"files": []`, so the command exits 0 without checking anything (`--listFilesOnly` lists 0 files). Run `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json`, or `npx tsc -b`. Both configs pass today. Correct the command in the Brief, the Report and any later brief.
11. **The built copy in `web/public/dashboard/` is out of date** (note, before deploying). It was built at 20:35 on 2026-12-21, before f7af57a (22:11). Its data files are current, but its code is not. Rebuild before deploying. The front page's tab bar (`web/public/index.html`) also isn't deployed. Change the "Last updated" date when it is.
12. **Clicking a row in the inactive compare panel drills it without making that panel active** (small, usability). `Panel.tsx:82` stops the click from reaching the panel. In the browser, a click on panel B's table drilled B to Offsets, while A stayed active and the outliner still selected for A.
13. **Smaller items** (small each):
    - Saved charts are named `visualization.png` and `.svg` by vega-embed. The table CSV is `budgetpedia-toronto-{year}-table.csv` (`Panel.tsx:105`), with no selection or measure in the name.
    - The CSV's first comment line has commas but no quotes (`Panel.tsx:49`), so a spreadsheet splits it over several cells.
    - In 2019 to 2023, "Financial and employment benefits administration" ends in a non-breaking space, but not from 2024 on. Comparing 2023 with 2024 therefore lists it twice, once "only in A" and once "only in B". Trim non-breaking spaces for matching, and keep the published label.
    - Cite is offered for a selection that isn't in that year's budget ($0).
    - "points" uses an ASCII hyphen for minus (`Metrics.tsx:34`), while the amounts use "−".
    - oxlint gives 15 warnings: `Outliner.tsx:34` and `38` (useMemo changes a cache, and its dependencies), `Chart.tsx:255` and `257` (refs read during render), `App.tsx:138` (`document.title` set during render), `App.tsx:55` and `57` (effect dependencies), and the rest only-export-components. None caused a visible fault.
    - Not confirmed: saving the chart as SVG timed out in the scripted browser, probably because the script's second click closed the menu. PNG saving works. Try SVG once by hand.

Nothing found moves a statement line, the surplus or any figure on the screen away from `output/`. Follow-up 2 is the one item over the 1% threshold: the trend shows about $1 billion moving between two transfer lines without a note, though the move is disclosed on the 2021 and 2022 explanation pages. Follow-ups 1, 4 and 5 are wrong wording or labels, and should be fixed whatever their size. The dashboard can be shown to Henrik as it is. Before it is deployed to readers, it needs follow-ups 1 to 6, 8 and 11, and Henrik's approval of the wording (decision 10).

**Follow-ups done (2026-12-22, overnight, by the session running cbrief-036; all wording still needs Henrik's approval):**
- 1 and 2: the 2019–2020 note is rewritten as the review suggests, with the amounts ($316.1 million, $157.3 million). A 2021–2022 note on "To capital" and "Contributions to reserves" is added ($963.6 million in 2021, from `docs/2021-budget-restated.md`). Both are in `TREND_NOTES` in `scripts/export_dashboard.py`, committed with cbrief-036, because that file also carries cbrief-036's changes.
- 3: not done. Hiding or explaining the percentages is Henrik's decision.
- 4: the measurements use the labels as shown ("Revenues", not "revenue"). The footer now says that net cost counts revenues as negative.
- 5: plurals come from a rule ("sub-categories", "City's categories").
- 6: the surplus sentence shows only where the surplus is charted.
- 7: each trend note links to the explanation page it comes from. A Cite and CSV for trends are not done.
- 8: in compare mode, the footer gives the links for both years. The notes on years that can't be compared are still not done.
- 9: the row count is checked against the statement's Balance row (committed with cbrief-036). The check against the latest published revision is not done: `revisions.csv` holds checksums of the .ods files, not of `output/`.
- 10: noted. Later briefs use `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json`. The Brief isn't changed.
- 12: drilling or stepping back in a compare panel makes it the active one.
- 13: the CSV's comment line is quoted; "points" uses a true minus; Cite is hidden when a selection has no rows; matching in compare mode ignores stray spaces, so the 2023–2024 activity no longer shows twice. The file names come with cbrief-036. The oxlint warnings and SVG saving are not done.
