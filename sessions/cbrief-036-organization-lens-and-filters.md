---
title: The dashboard's Organization lens, lenses and filters from data, and trends by organization
status: done 2026-12-22, reviewed 2026-12-22 (fresh session) with follow-ups for cbrief-037 (not deployed)
written: 2026-12-21
written_at: f7af57a
depends_on: pbrief-010 (the Organization lens, approved by Henrik 2026-12-21); cbrief-035 (the dashboard's first version)
---

# cbrief-036: The dashboard's Organization lens, lenses and filters from data, and trends by organization

## Brief

**Goal:** the dashboard gets a third lens, "Organization", and a first filter, "Funding" (tax-supported or rate-supported). Both are built from the mapping files, not written into the code, so that a lens or filter can be changed or added by editing a mapping file (Henrik, 2026-12-21: "As a design principle, taxonomies need to be able to change"). The trend view can follow the Organization lens, both as each year published it and regrouped into the 2026 structure.

**Inputs:**
- The approved Organization lens (pbrief-010):
  - `mappings/codes.programs.csv`: one code per unit, all years; renames keep the code.
  - `mappings/codes.org-areas.csv`: the areas, with their names by year; withdrawn codes are kept, so they aren't reused.
  - `mappings/program-organization.csv`: group, area and agency for each program code, by year range. Rows with `our_placement = yes` are our own placement, not the City's, and each has a note.
  - `mappings/lens-notes.csv`: the note on the mayor's powers, shown with the lens and on P10 (City Manager).
  - `mappings/organization-sources.csv`: each year's summary table, by file and PDF page.
- The Funding filter (approved by Henrik, 2026-12-21):
  - `mappings/filters.csv` defines filters and their values, one of them the default.
  - `mappings/program-filters.csv` gives program codes their values by year range.
  - `scripts/check_organization.py` checks all of these files against `working/`. It reports a filter that is still proposed, and the dashboard must leave such a filter out.
- The dashboard as cbrief-035 and the changes after it left it: `scripts/export_dashboard.py` and `web/dashboard/src/`. The lenses are currently a fixed pair, `type Lens = 'inputs' | 'structure'` in `model.ts`, and `url.ts` and `App.tsx` treat "the other lens" as whichever one isn't the current one.

**Approval:** the lens, its placements and its note, Henrik, 2026-12-21 (pbrief-010, Approval and "Regrouped by the City's summary tables"). Filters as a general mechanism, with tax- or rate-supported as the first one, Henrik, 2026-12-21 ("filters as a general mechanism is good imo"). The Funding filter itself (`filters.csv` and `program-filters.csv`), Henrik, 2026-12-21.

**Output:**

1. **The exporter** (`scripts/export_dashboard.py`):
   - Every row carries its program code, looked up by year and published name. It stops if a row has none (the check script already guarantees there is one).
   - It writes a lens file: for each lens other than the City's own two, the levels, their names, the tree for each year (group, area, agency, program code), the notes, and the asterisks for our own placements, with their notes. It also writes the approved filters and their values by code and year. Lenses and filters come from the mapping files, and nothing about them is written in the code.
   - The lens file records which version of the mapping files it was built from: the date of the last commit that changed each file, as "Groupings as of …". The citation and the downloads show it.
2. **Lenses from data** (`web/dashboard/src/`):
   - A list of lenses replaces the fixed pair. Each lens is either a list of columns (Inputs, Program) or a lookup by program code (Organization) followed by columns (service, activity, commitment item).
   - The toggles on both sides are built from the list. On the right, the default is the first lens that isn't the left one.
   - Addresses already shared (`left=`, `right=`) must still open the same view.
   - Each lens is a strict tree within one year: every row has one place.
3. **The Organization lens:**
   - Its levels are group, area, agency, program, service, activity and commitment item. Ragged edges, as the other lenses already have: a level with only one item is skipped, so an agency with one program doesn't add a step.
   - An asterisk marks a program placed by us (`our_placement = yes`). Its note shows on hover and in the panel.
   - The note on the mayor's powers shows below the lens's tree, and on the City Manager's panel.
   - It works on both sides, in compare mode, and in the citation and downloads.
4. **Filters:**
   - One at a time, chosen above both panels: "All", or one of a filter's values. A filter applies to the rows before anything else, on both sides and in every mode.
   - The filter's name shows in the panel title, at the root of the tree, in the trail, the address, the download file names and the citation. For example: "Rate-supported programs, 2026: expenses by type".
   - Branches the filter empties are hidden, not shown at $0.
   - The filter's note (from `filters.csv`) shows beside the figures when the filter is on.
5. **Trends by organization:**
   - With the Organization lens on the left, the trend shows the selected node's children year by year, from 2019 to 2026. Charts go down to the areas. Below them, a table, as the Inputs lens has now.
   - Two choices:
     - **As published:** each year's figures under that year's own placement. An area that didn't exist yet is blank in those years.
     - **In the 2026 structure:** each year's figures under the 2026 placement of their program code (back-classified by code). A code with no 2026 placement (P13 in 2019, later split into P12 and P19) goes under its own line, "Not in the 2026 structure", named in the note.
   - The note under the chart says which choice is on, and that back-classifying works by unit: services that moved between units (`mappings/program-scope-changes.csv`) are not moved back.

**Checks:**
- **Exporter:** for every year, the rows under each lens add up to the statement's lines, to the cent, and the row counts are unchanged. For every year and filter, the rows under its values add up to the year's total, with none counted twice and none left out. The rate-supported rows of each year equal the rows of P44, P51 and P58 in `output/{year}.normalized-budget.csv`. Each check stops the export if it fails.
- **In the browser:**
  - Each lens's tree adds up, on both sides, for 2019 and for 2026.
  - The address keeps the lens and the filter. Back restores them, and an address from cbrief-035 still opens.
  - With the filter on, the title, the trail, the CSV file name and the citation all name it.
  - The trend in the 2026 structure gives the same total each year as the trend as published.
- **Flexibility, tested on copies, never on the files in `mappings/`:**
  - Move one program to another area in a copy of `program-organization.csv` and rebuild. The dashboard follows, with no change to the code.
  - Add a made-up 2027 area to a copy of `codes.org-areas.csv`. `check_organization.py` refuses it, because there is no 2027 data.
  - Report both results. The 2027 reorganization is the first real test.

**Out of scope:**
- Moving services back between units in trends (a later brief; each move in `program-scope-changes.csv` is a judgement).
- More than one filter at a time.
- Lenses made by users.
- Sub-totals of picked lines, the search for where a label appears, and the function lens. These are on the agenda.
- Codes below the program level.
- Dark mode and phones.
- Deploying.

**Done when:**
- `scripts/export_dashboard.py` runs with every check passing.
- `npm run build`, `npx tsc --noEmit -p .` and `npx oxlint src` succeed with no new warnings.
- The browser checks above hold.
- The Report lists the decisions made without asking, every wording shown to readers (all of it needs Henrik's approval), and the results of the flexibility tests.

## Report

_(added by the session that ran it, 2026-12-22, overnight, as Henrik approved: "sounds good. go")_

- **Model and usage:** Claude Opus 5.5, in the same session that built cbrief-035 and had its review run by a fresh subagent. No `/usage` readings: Henrik was asleep.
- **Built:**
  - **Lens files**, new in `mappings/` (committed in 9c5fee5): `lenses.csv` (id, label, order, lookup file, the "ours" and note columns, restate) and `lens-levels.csv` (each lens's levels, in order, with the lookup column for those that come from a lookup). They only restate decisions Henrik made on 2026-12-21: the names Program and Inputs, their order, and the Organization lens of pbrief-010. Their status says approved for that reason; Henrik should confirm it.
  - **`scripts/export_dashboard.py`:** every row carries `program_code`. It writes `web/dashboard/public/data/lenses.json`: the lenses, each lookup by code and year, the notes by code, our placements, the 2026 restatement (lookup, names, codes with no 2026 place, the 11 moves from `program-scope-changes.csv`), the approved filters with their values by year, and `groupings_as_of`, the date of the last commit to each mapping file. A file with uncommitted changes is marked, and the dashboard says so. New options `--mappings DIR` and `--out DIR`, for testing on copies. The exporter has no `--help`: it runs the export.
  - **`scripts/check_organization.py`:** `--mappings DIR`; refuses an area whose years have no data in `working/`.
  - **The dashboard** (`web/dashboard/src/`): lenses come from `lenses.json` (`registerLenses` in `model.ts`). Nothing about Organization or Funding is in the code. A restated variant of each lens with `restate` set is made from the same file. The toggles on both sides list every lens. The right lens defaults to the first lens other than the left one, and a right lens that would split nothing in the shown panels is greyed out, with the reason on hover. A "Programs" select above the panels (All, or a filter's values) filters the rows before anything else. In trend mode with the Organization lens, a "Years" toggle switches between As published and In the 2026 structure.
  - A looked-up level that only repeats the next level's labels (the agency level under an area with no agencies) is passed over, so panels and trends say "by program", not "by agency".
- **Check results** (all pass):
  - **Exporter, every year:** each lens, its 2026 restatement and the filter add up to every line of the statement, to the cent; every row has one program code and one filter value; row counts unchanged. Rate-supported rows and expenses: 2019 3,464, $819.2M; 2020 3,328, $832.7M; 2021 3,149, $819.8M; 2022 4,760, $841.0M; 2023 5,056, $851.9M; 2024 4,928, $846.1M; 2025 5,334, $899.3M; 2026 4,864, $952.7M. Counted again by program name from `output/{year}.normalized-budget.csv` (P44, P51 and P58): the same row counts in every year. `check_organization.py`: 62 codes, 469 name-years, 469 placements, 8 of them ours, each with a note.
  - **Browser** (headless Chrome, scripted): the Organization tree's root is $15,696.2M in 2026 and $10,447.1M in 2019, as under Program. In compare mode, revenues, expenses and net add up in both panels for 2026 and 2019, with the right lens set to each of the three. Asterisks on Toronto Water, Solid Waste, City Manager, City Clerk's, Legal, Court, Toronto Public Health, the Parking Authority, the ACCs, the Arena Boards and the TRCA; the notes show on hover and in the panel; the City Manager's panel shows its note and the mayor's. With the filter on, the root reads "Rate-supported programs", $952.7M, and the trail, the page title, the rows dialog, the citation and the downloads (`budgetpedia-toronto-2026-rate-supported-…-table.csv` and `-rows.csv`) name it. The address keeps `filter=funding:rate-supported`, and Back restores it. Addresses from cbrief-035 open: `?left=inputs&right=structure` becomes `?left=inputs`, and a compare with `drill=line:…` opens. In trends, the 2026 structure gives the same total as published in every year, $10,447.1M to $15,696.2M. The footer reads "Groupings as of December 22, 2026". No script errors.
  - **Flexibility, on copies in the scratchpad, never on `mappings/`:**
    1. P26 Legal Services moved to the City Manager's area in a copy of `program-organization.csv`. The exporter passed, and the scratch dashboard showed "City operations › City Manager: City Manager Services $269.7M, Legal Services $63.3M", with no change to the code.
    2. A made-up area A30 for 2027 added to a copy of `codes.org-areas.csv`: `check_organization.py` exits 1 ("A30 names 2027, which has no data in working/"), and `export_dashboard.py` exits 1 and writes nothing.
  - **Build:** `npx tsc --noEmit` with `-p tsconfig.app.json` and `-p tsconfig.node.json` pass. `npx oxlint src`: 15 warnings, the same as before this brief. `npm run build` succeeds.
- **What the brief got wrong:**
  - `npx tsc --noEmit -p .` checks nothing in this project (the root tsconfig only references the two others). The checks above use both.
  - "The filter's name shows in the panel title": the panel's heading is the measure and amount, so the name goes in the trail above it, the tree's root, the page title, the rows dialog and the citation instead.
  - "Charts go down to the areas": City operations has more than 8 areas, more than the 8 colours, so it shows a table, with the reason. Agencies (2 lines) charts.
  - "An area that didn't exist yet is blank": it shows a dash, explained in the subtitle.
  - The codes with no 2026 place are P13 (2019) and also P00, the 2021 filler rows the City labelled "0". They go under "Not in the 2026 structure", named in a note.
- **Left out, and why:** Cite and CSV for the trend table (the panels have them; the trend's figures are already in each year's panel). Nothing else in the brief was left out.
- **Not from this brief:** the exporter's trend notes for 2019–2020 (rewritten with amounts) and 2021–2022 (new) came from the cbrief-035 review, follow-ups 1 and 2. Their wording waits for Henrik with the rest.
- **Decisions still needed from Henrik:**
  1. **The lens files' status** (`lenses.csv`, `lens-levels.csv`): approved, from your 2026-12-21 decisions. Confirm, or say what to change.
  2. **The asterisk** marks every program with a note, not only our own placements: Toronto Public Health (the City's placement, with your asterisk) gets one too. The note says "Our placement." only where it is ours.
  3. **Shares under a filter:** a program's share is of the filtered total (Toronto Water is 62.5% of rate-supported programs' 2026 expenses under Infrastructure Services), and the comparison's measurements say "Share of all rate-supported programs" instead of "Share of the City's total" (fixed during the Report, when the old label turned out to be wrong under a filter). Per 100,000 people divides the filtered amount by the whole population.
  4. **One old address changes meaning:** in cbrief-035 the right side defaulted to Inputs, so `?left=inputs` with no `right=` showed Inputs on both sides. Now the right side defaults to the first lens other than the left one, so the same address shows Program on the right. Every other cbrief-035 address opens as before. Probably no one has this address, since nothing is deployed.
  5. **Renamed programs split as published:** in the trend "as published", a program renamed between years (e.g. "Municipal Licensing & Standards" to "and") is two lines. The 2026 structure joins them. Leave it, or always show programs by their 2026 name?
  6. **"0" in 2021:** the filler rows' program name shows as "0" in the list of units not in the 2026 structure. Hide it, or name it ("2021 filler rows, $0")?
  7. **Wording, all of it new:** the "Programs" select and its "All" option; "Rate-supported programs" (filter name: "{value} programs"); the "Years" toggle, "As published" and "In the 2026 structure"; the trend title "{name}: {measure}, by {level}, {span}"; the two subtitles ("As published: each year's figures under that year's own placement. A dash means the {level} wasn't there that year." and "In the 2026 structure: each year's figures under the 2026 placement of their program's code."); the notes under the trend ("Back-classifying works by unit…", "The {n} moves between units recorded so far", "These units have no place in the 2026 structure.", "Each year is grouped as that year's summary tables of net expenditures group it, with a few placements of our own, marked * in the tree."); the table reasons ("Charts go down to the areas. Here is a table." and "There are more than 8 lines, too many to tell apart by colour. Here is a table."); the Program-lens message in trends and its buttons "Select by inputs instead", "Select by organization instead"; "Our placement." before a note; the footer and citation line "Groupings as of {date}: the Organization lens and the filters are our groupings, from the mapping files, and can change."; the rows dialog's "The download adds our code for each program (mappings/codes.programs.csv), which stays the same when a program is renamed."; the greyed right lens's hover reason; "Share of all {filter name}" in the measurements; and the filter's note as written in `filters.csv`.
- **What the skill should learn:** nothing for `prepare-budget-year`. For the dashboard's later briefs: a grouping that must be able to change needs a test on a copy of its mapping files, both a change that should pass and one that should be refused, before it counts as done.

## Review

_(added by a fresh session, 2026-12-22, Claude Opus 5.5, at be1068f plus the later commits up to 2111950, which change no figures. No `/usage` readings were taken. Scripts and copies are in the scratchpad only. Nothing in the repository was changed except this section and the queue.)_

- **Totals recomputed from the original files:**
  - **The exporter, run again** into a scratch folder: every check passes, and all ten files (`common.json`, `lenses.json`, the eight year files) are byte for byte the same as the committed ones.
  - **From `working/` by my own script** (program name, then code from `codes.programs.csv`, then placement from `program-organization.csv`): every row of every year has a code. The dashboard's `program_code` matches my lookup on every row. By code, the dashboard's amounts equal `output/`'s in every year. `output/`'s published rows equal `working/`'s, by code, in every year. The only differences are float noise below a cent in 4 rows (2019 row 9107, 2020 row 5066, 2021 rows 1537 and 4941) and the 2021 filler rows (see below).
  - **Rate-supported**, recomputed: the same row counts and expenses as the Report, every year (2019 3,464 rows, $819.2M … 2026 4,864 rows, $952.7M). `working/` has 3 or 4 fewer rows per year, which are our journal rows on P44, P51 and P58. In 2022–2026 they are the capital contributions moved out of expenses (2026: P44 $6.15M, P51 $61.13M, P58 $1,111.72M), which is why the dashboard's rate-supported expenses are lower than the `working/` expense rows ($952.7M against $1,070.7M in 2026). Rate-supported and tax-supported rows partition every year: 2019 3,464 + 15,970 = 19,434, 2021 3,149 + 13,984 = 17,133, 2026 4,864 + 13,180 = 18,044.
  - **Against the City's summary table, 2026** (`data/summaries/2026.net.csv`, budget book pp. 262–263): the net by area from `working/` equals the book's subtotal, to the thousand, for all 9 City operations areas except Infrastructure Services. That one is $773.1M lower ($−773,069K against $344,807K). The difference, $1,117.9M, is the net of Toronto Water and Solid Waste ($−1,117,875K), which the book lists under Non Levy Operation and we place in the area (our placement, marked). Corporate accounts differ by the known special levies and property tax gap (see `notes/known-data-problems.md`).
  - **The dashboard's own code, run in Node on the committed data** (`data.ts`, `model.ts`, `url.ts` bundled with Vite): under Program and Organization, the root, the top level and a walk of every branch to the leaves agree, with no mismatch. That holds for expenses, revenues, net and transfers, for 2019, 2021 and 2026, with no filter, with Rate-supported and with Tax-supported. In 2026, Organization gives $15,696.2M of expenses, Rate-supported $952.7M and Tax-supported $14,743.4M. Trends: the 2026 structure and the published placement give the same totals each year, from $10,447.1M to $15,696.2M for expenses and from $−1,691.9M to $−1,249.1M for net. City operations' areas add up to the group in both, every year. The filtered trend's statement lines (`rowTrendSeries`) equal the unfiltered statement lines (`trendSeries`) for revenues, expenses, transfers and the surplus, line by line, when given all rows.
  - **In headless Chrome** (a scratch build, served locally): the rate-supported filter shows "Rate-supported programs $952.7M" at the root, Infrastructure Services $830.9M, Toronto Parking Authority * $121.9M, and the page title names it. The trend shows "Not in the 2026 structure $134.2M" in 2019 only, and the as-published trend shows City operations $6,001.9M in 2019 instead of $5,867.7M. The difference is P13's $134.2M. The mayor's note shows below the tree.
  - **Addresses:** `?left=inputs&right=structure` and `?left=structure` open as in cbrief-035, and `?left=inputs` opens with Program on the right (decision 4). An unknown filter, and the internal id `organization@2026` given as a lens, fall back to the defaults. A drill from cbrief-035 opens.
  - **Build:** `tsc --noEmit` passes for both tsconfigs. `oxlint src` gives 15 warnings, as before. `vite build` succeeds (built into the scratchpad, so `web/public/dashboard/` is untouched).
  - **Flexibility, repeated on copies:** moving P26 to A13 in a copy changed exactly 8 lookups (P26, 2019–2026), and the export passed, with "Groupings" marked as a test copy. A30 for 2027 was refused by `check_organization.py`, the export exited 1, and its output folder was never created.
- **Dropped rows, double counting, unexplained jumps:** none in the dashboard's data. Every row of `output/` is in the year files once, with one program code, one place under each lens, and one filter value. The 3,689 filler rows of 2021 aren't in `output/` (left out by `normalize_year.py`, as the 2021 page says), so they aren't in the dashboard either. Nothing jumps that the trend notes and known problems don't already cover. The 2021/2022 jump in rate-supported revenues is the known one.
- **Mappings applied as approved:** `lenses.json` has the same 469 placements as `program-organization.csv`, with no difference in group, area, agency or "ours" (P03, P04, P44, P47, P51, P58). It has the 11 moves of `program-scope-changes.csv`, and the Funding filter's three codes for 2019–2026. The lens files' status was confirmed by Henrik on 2026-12-22 (decision 1).
- **Problems and follow-ups** (for cbrief-037, which waits on this review):
  1. **The 2021 filler rows aren't in the dashboard, but the note names them.** P00 has no rows in any year file, because `output/2021` leaves the filler rows out. `restated.gone` still lists it, because it is built from `codes.programs.csv`, not from the rows. So the 2026-structure trend's note reads "“0” (2021); “Facilities, Real Estate, Environment & Energy” (2019) … These units have no place in the 2026 structure", although only P13 has anything under "Not in the 2026 structure". The Report's "P00 … go under 'Not in the 2026 structure'" is wrong for the same reason. Decision 6 ("label them '2021 filler rows ($0)'") and cbrief-037's output 3 and its check "2021 in the Organization lens (the filler rows' label)" assume the rows are shown, so there is nothing to label in the tree, the rows or the downloads. **Recommendation:** the exporter lists in `gone` only codes that have rows in the year files, so P00 drops out of the note, and cbrief-037's output 3 is dropped. This changes the basis of Henrik's decision 6, so it goes to Henrik first.
  2. **Wording that names "Organization" is written in the code:** the footer (`web/dashboard/src/App.tsx:318`, "the Organization lens and the filters are our groupings…", item 7 of the wording list) and the trend message (`web/dashboard/src/Trend.tsx:52`, "…such as Organization"). cbrief-037 renames the lens "By org units" in `lenses.csv`, so both would name a lens the page no longer shows. **Recommendation:** take the names from `lenses.json` (the lenses with a lookup), or reword both to fit the new labels. Either way the wording goes to Henrik.
  3. **One exporter check can't fail** (minor, no figure affected): "each lens adds up to every line of the statement" adds each row once under its own place, so the sum under a lens always equals the total. What actually guarantees the tree is the earlier stop when a code has no place, or is placed twice. The trees' sums, checked by the dashboard's own code above, are the real test. **Recommendation:** either reword the docstring and Report line, or replace the check with one that compares each place's total with a sum found another way, such as by published program name, as the filter check already does.
  - Nothing above moves a line of a statement or the surplus. Under rule 8, items 1 and 2 are wording to correct. Item 3 is a note.
