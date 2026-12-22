---
title: The dashboard's About drawer, saving and sharing, compare layout and phone size
status: done 2026-12-22, reviewed 2026-12-22 (fresh session, with cbrief-037) with follow-ups for the fix pass (not deployed)
written: 2026-12-22
written_at: cf7ceca
depends_on: cbrief-037 (done 2026-12-22); Henrik's decisions of 2026-12-22, below
---

# cbrief-038: The dashboard's About drawer, saving and sharing, compare layout and phone size

## Brief

**Goal:** the dashboard has everything Henrik asked for on 2026-12-22 after cbrief-037, and a rebuilt copy ready to deploy when he says so. It is not deployed by this brief. One fresh review then covers cbrief-037 and this brief together.

**Inputs**

- cbrief-037's Report, its questions 1 to 4 (answered below).
- `notes/2026-12-22-dashboard-wording.md`: the approved wording. Anything new goes to Henrik in the Report.
- `docs/{year}-budget-restated.md`, `CLAUDE.md` ("Agreed terms"), `notes/known-data-problems.md`, the front page `web/public/index.html` ("Before you use the figures"): the sources for the About text. Say only what these say.
- cbrief-035's Review, follow-up 7 (Cite and CSV for trends).

**Approval:** Henrik, 2026-12-22, item by item as below.

**Output**

1. **cbrief-037's questions** (approved):
   - Hidden shares: "Not shown: amounts here can be negative, so shares would mislead."
   - Hidden percentage changes: "Not shown: the amount in B is negative or under $1 million."
   - Lens names in sentences: add a column to `mappings/lenses.csv` with the name as used in a sentence ("org units", "inputs", "program"), so the footer reads "Groupings by org units and the filters are ours, from the mapping files, and can change." The trend message follows the same way.
   - The front page, held for the deploy and written into the Report only: "Last updated {the deploy date}." and, under "What's next": "The dashboard is here: each year's approved budget by program, by inputs and by org units, two years side by side, and trends from 2019 to 2026. Next: all eight years in one table to download, for your own analysis."
2. **"Per 100,000 population"**, not "people", everywhere (`App.tsx`, `Metrics.tsx`, `model.ts`).
3. **Compare colours:** panel A has a very pale yellow background, panel B a very pale blue (not green, for colour-blind readers). The outliner takes the colour of the panel it is selecting for. Only the frame and heading are tinted; chart and table areas stay white. One panel: no tint. The active panel is also marked by its border. Check the contrast of text on each tint (at least 4.5:1).
4. **A movable divider** between the two compare panels and the measurements below, dragged up and down. The two panels scroll inside themselves when their contents don't fit. Like the other dividers: within limits, double-click resets, the browser remembers it. `Splitter.tsx` works only side to side today; give it an up-and-down form.
5. **An About drawer:** an "About" button in the header opens a panel from the side, closed by a button or Escape. Draft its text in plain language for journalists and advocates, in short sections:
   - what the dashboard shows and how to use it (select on the left, break down on the right, compare, trends);
   - the terms: approved budget (not spending), pro forma normalized statement, operating surplus, internal transfers, net cost, each lens, the filters;
   - where the figures come from, and the estimates (the 2026 price index, 2% over 2025; the 2026 population, the 2025 figure);
   - how to check and cite a figure (See the rows, Cite, the explanation pages, GitHub);
   - the weak points (names change between years; 2021 and 2022 aren't comparable; the detailed budgets' totals differ from the budget books'; the City's categories change);
   - the credit and draft notice.
   Keep the text in one file, so it can be changed without touching the code. All of it waits for Henrik's approval before deploying: list it in full in the Report.
6. **"Save the chart":** a visible button beside "Download the table" and "Cite", saving PNG or SVG. Keep the chart's own menu.
7. **"Copy link to this view":** a button that copies the address, which already records the view. Say "Copied".
8. **"Save as PDF":** a button that opens the browser's print dialog, with a print layout: title and selection, chart or table, measurements, notes, the citation with a live link back to this view, the year's explanation page and statement links, and the credit and draft notice. No settings bar, outliner or dividers. Charts stay vector. Check that links survive in a PDF saved from Chrome and Safari.
9. **Trend download and Cite** (cbrief-035 follow-up 7): "Download the table" gives the trend table as a CSV, years as columns, with the same comment lines as the other downloads; "Cite" gives the trend's citation.
10. **Phones:** a fixed desktop size of about 1,000 by 700 pixels, so no height depends on the screen. The reader scrolls around and can pinch-zoom. Check at a phone's width in the browser; Henrik checks on his phone.
11. **Rebuild** `web/public/dashboard/`, and say which commit it was built from.

**Checks**

- The year files are byte-identical: no figures change.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass; `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass; oxlint has no new warnings.
- Click through: compare mode (tints, outliner colour, divider, scrolling), the About drawer, each new button, a trend download opened in a spreadsheet, a saved PDF with its links clicked, a phone-width window.
- No "spending" or "spend" on screen.

**Out of scope:** deploying; the "By functions" lens (pbrief-012); the combined table of all years (later, on the agenda).

**Done when:** each item is done or listed in the Report with its reason, every check passes, and the built copy is current.

**Usage:** medium. Ask Henrik for a `/usage` reading at the start and end. Workboxes may be running headless browser tests: ask the Budgetpedia planner before long browser sessions.

## Report

_(added by the session that ran it, 2026-12-22)_

- **Model and usage:** Claude Opus 5.5. `/usage` at the start, from Henrik through the planner: weekly limit 49%, Fable limit 72%. Henrik then reported that the limits were reset and doubled during the run, so the start reading can't be compared with any reading at the end. `ai-scripts/session_usage.py` is the better measure: Opus 87 replies, output 73,863 tokens, cache read 9.3 million, cache written 339,000. The log covers only the time after the context was summarized (from 10:06), so the counts miss the first part of the run.
- **Built** (commits a914c5a, the main work; 79839d7, print and trend CSV fixes; 6dcef81, one About sentence. Some of the first edits went out earlier in a275510: see "What the brief got wrong"):
  - **Item 1, wording:** hidden shares read "Not shown: amounts here can be negative, so shares would mislead." Hidden changes read "Not shown: the amount in B is negative or under $1 million." `mappings/lenses.csv` has a new `in_sentence` column (program, inputs, org units), which `scripts/export_dashboard.py` requires and carries into `lenses.json`. The footer reads "Groupings by org units and the filters are ours, from the mapping files, and can change.", followed as before by the groupings' as-of date. The trend message ends "such as org units."
  - **Item 1, front page, held for the deploy** (`web/public/index.html` unchanged): "Last updated {the deploy date}." and, under "What's next": "The dashboard is here: each year's approved budget by program, by inputs and by org units, two years side by side, and trends from 2019 to 2026. Next: all eight years in one table to download, for your own analysis."
  - **Item 2:** "Per 100,000 population" everywhere.
  - **Item 3, compare colours:**
    - Panel A is a very pale yellow (#fff9e0) and panel B a very pale blue (#eef5fd). Only the frame and heading are tinted; the table and chart area (`.pbody`) stays white. One panel has no tint.
    - The active panel also gets a 2-pixel border in its darker shade (A #b08600, B #2f5f8f).
    - The outliner, its heading and its selected line take the colour of the panel it is selecting for.
  - **Item 4, divider:** `Splitter.tsx` has an `axis` prop; `axis="y"` draws a row-resize bar. In compare mode it sits between the two panels and the measurements. Height 480 px by default, from 240 to 1,200; double-click resets; kept in the browser with the other dividers (`budgetpedia-dashboard-layout`). The panels' table or chart area scrolls inside the panel.
  - **Item 5, About drawer:** an "About" button in the header opens a drawer at the right (`web/dashboard/src/About.tsx`), closed by its ✕ button, Escape or a click outside it. The text is in one file, `web/dashboard/src/about.md`, rendered by a small reader of headings, paragraphs, lists, bold, italics and links. The draft, in full, for approval:

  > ## What this shows
  >
  > The City of Toronto's approved operating budgets for each year from 2019 to 2026, rearranged into ordinary income statements: what comes in from outside the City, what goes out, and what is left. These are budgets that Council approved, not what was actually spent.
  >
  > ## How to use it
  >
  > - **Choose a view.** *One panel* shows one year. *Compare A and B* shows two side by side, with the difference below them. *Trend* shows 2019 to 2026.
  > - **Select on the left.** Click a line in the list to select it. In Compare, the list selects for the panel that is outlined and coloured the same as the list. Click a panel to select for it instead.
  > - **Break it down on the right.** The panel splits your selection another way. Click a row to look inside it, and use the trail above the table to step back.
  > - **Settings.** The measure (expenses, revenues, internal transfers or net cost), dollars of each year or 2026 dollars, per 100,000 population, which programs, and a table or a chart.
  > - **Every view has its own address.** Copy the link to share or come back to exactly what you see.
  >
  > ## The terms
  >
  > - **Approved budget.** The amounts Council approved before the year began. They aren't what was actually spent.
  > - **Pro forma normalized statement.** Our version of each year's budget. "Normalized" means rearranged into an ordinary income statement. "Pro forma" means it is ours and partly estimated.
  > - **Operating surplus.** Revenue from outside the City less expenses paid outside it. The City's own "operating budget" also includes money moved to and from its reserves and its capital budget, so it balances to zero. Ours shows what is left over, which pays for capital costs, debt repayment and money set aside in reserves.
  > - **Internal transfers.** Money moved from one of the City's own accounts to another, such as into a reserve or to the capital budget. We count money only when it crosses the circle around the City, so these are kept apart from revenues and expenses.
  > - **Net cost.** Expenses less revenues. Revenues count as negative in it, so a program that brings in more than it costs has a negative net cost.
  > - **By program.** The City's own structure: program, service and activity, down to the commitment item, the City's most detailed label.
  > - **By inputs.** What the money is for or where it comes from: revenues, expenses or internal transfers, then our statement's lines, then the City's categories and sub-categories.
  > - **By org units.** Who is responsible: the City's groups and areas, such as each Deputy City Manager's, then the agency, program and service. It follows each year's summary table of net expenditures, with a few placements of our own, marked * in the list.
  > - **The Programs filter.** *Rate-supported* means Solid Waste Management Services, the Toronto Parking Authority and Toronto Water, which the City lists apart from the programs that property taxes fund. *Tax-supported* means everything else. The groupings by org units and the filters are ours. They can change, and each download and citation says which version it used.
  >
  > ## Where the figures come from
  >
  > - **The City's detailed budgets:** its published operating budget spreadsheets, 2019 to 2026. Every figure traces back to a row in one of them, or to one of our adjustments, each explained.
  > - **The City's budget books and budget notes,** for checking totals and for how programs are grouped.
  > - **Statistics Canada,** for the price index (the Toronto area: there is none for the City alone) and the City's population.
  > - **Two estimates.** The 2026 price index isn't published yet, so we assume 2% inflation over 2025. The 2026 population isn't published yet, so we use the 2025 figure. They affect only 2026 dollars and per 100,000 population.
  >
  > ## How to check and cite
  >
  > - **See the rows** lists every row of the City's detailed budget behind a figure, with its file, sheet and row number. You can download them all.
  > - **Download the table** gives the figures shown, with a line saying what they are and where they came from.
  > - **Cite** gives a citation with a link back to this exact view.
  > - **Each year's explanation page** gives the evidence for every change we made and lists its weak points. The links are at the foot of the page.
  > - **The data, the code and the reason for every change are [on GitHub](https://github.com/HenrikBechmann/budgetpedia-toronto).**
  >
  > ## Weak points
  >
  > - **Names change.** Only 32 of the 88 program names appear in all eight years. Some changes are new spelling, others are reorganizations. Trends by program name come later, once the names are matched.
  > - **2021 and 2022 aren't comparable as totals.** From 2022, the City's detailed budgets show $1.0 to $1.2 billion more revenue than expenses, all of it in Toronto Water, Solid Waste Management Services and the Toronto Parking Authority.
  > - **The detailed budgets' totals are higher than the budget books' totals.** Most of the difference is the special levies, such as the City Building Fund: property taxes set aside for capital costs. The detailed budgets include them; the budget books' totals leave them out.
  > - **The City's categories change between years,** most of all salaries and benefits, charges between divisions, and transfers to capital. In 2026, money recovered from the capital budget moved from revenues to negative expenses, so the City's own totals for 2025 and 2026 aren't comparable. Our 2025 statement moves it the same way, so our two years match.
  >
  > ## Who made this
  >
  > Made by [Henrik Bechmann](https://bsky.app/profile/henrikbechmann.bsky.social). Budgetpedia isn't part of the City of Toronto.
  >
  > **It's a draft, made with an AI assistant.** Separate AI sessions have checked it, but no separate person has.

  - **Item 6:** "Save the chart" beside "Download the table" and "Cite", when a chart is shown, with PNG and SVG. The chart's own menu stays. Files are named like the table, ending `-chart.png` or `-chart.svg`.
  - **Item 7:** "Copy link to this view" in the header copies the address and reads "Copied" for two seconds.
  - **Item 8, Save as PDF:** a header button calls the browser's print. The print layout:
    - **Included:** a heading with the date, a sentence of the selection (for example "Expenses, in dollars of each year. Programs: all. Selected by program: A, 2026, City of Toronto; B, 2025, City of Toronto. Broken down by program.") and "This view:" with its address as a link; each panel; the measurements; the notes; under each panel, "Cite as:" with the citation and a live link; the years' explanation, Google Sheet and .ods links; the credit and draft notice.
    - **Left out:** the header, settings bar, outliner, dividers, the panel buttons and the chart's menu.
    - **Charts** print as SVG, fitted to the page width.
    - **Henrik's addition (relayed by the planner, 2026-12-22):** "The PDF must print everything, including content hidden by overflow. No inner scrolling and no fixed heights: tables, compare panels A and B, measurements and notes all print at full length, across pages. Compare prints A, then B, then the measurements. Table header rows repeat on each page; avoid breaking inside a row or a chart. Wide tables must fit the page width. Check with a long table and in compare mode." Met: in print every box is block-level with no height limit or overflow, table headers repeat (`thead` as a header group), rows, charts and panel headings don't break, and headings stay with what follows. Wide tables are 100% of the page width and their headings wrap.
  - **Item 9, trend download and Cite:** each trend (by statement line, by a lens's groups, by the City's labels) has "Download the table", "Save the chart" when charted, and "Cite".
    - The CSV has the years as columns, a first column named for what's in it ("Statement line", the lens level, or the label level), and the same kind of comment line as the other downloads: the title, the subtitle, "Source: Budgetpedia Toronto, from City of Toronto budgets.", the groupings line where a lens is used, and the view's address. Missing years are blank cells, and the comment says "A blank cell means…" where the screen says "A dash means…".
    - The citation: "Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, 2019 to 2026, revision 3 (2019 to 2025) and revision 4 (2026). {title}. {subtitle} Statement base: City of Toronto budgets.", the groupings line where used, the address and "(retrieved {date})."
  - **Item 10, phones:** a script in `web/dashboard/index.html` sets the viewport to 1,000 px wide on screens under 1,000 px, and marks the page so that heights use 700 px instead of the screen's height. The reader scrolls and can pinch-zoom.
  - **Item 11, rebuilt:** `web/public/dashboard/` from commit 6dcef81, with no uncommitted changes in what it reads. It isn't in git (`.gitignore`). Not deployed.
- **Check results:**
  - **No figure changes:** the eight `year-*.json` files and `common.json` are byte-identical to the copy taken before the brief. `lenses.json` gains only `in_sentence` for the three lenses; its groupings date now reads December 22, 2026, because `mappings/lenses.csv` was committed today.
  - `scripts/export_dashboard.py` passes. `scripts/check_organization.py`: 62 codes, 469 name-years, 469 placements (8 rows are our own placement, each with a note); all match working/.
  - `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass. oxlint: 15 warnings, the same set as before (one lists two names in a different order). `npm run build` succeeds.
  - **Click-through** (headless Chrome, 1,280 × 800, on a preview server on port 5182, two short runs, then closed):
    - Tints: A rgb(255,249,224), B rgb(238,245,253), the area inside each white. The outliner is yellow while A is active and blue after clicking B. A's active border is rgb(176,134,0).
    - **Contrast:** every text colour is at least 4.54:1 on every tint; the active borders are at least 3:1 against white.
    - Divider: dragged from 480 to 360, stored in the browser and kept after a reload; double-click went back to 480; it stops at 240.
    - Scrolling: with the panels broken down by program, each panel's table area is 2,074 px tall in a 305 px box and scrolls.
    - About: opens; Escape and ✕ close it.
    - Copy link: the button read "Copied" and the clipboard held the page's address.
    - Save the chart: PNG (103 KB) and SVG (18.7 KB) saved; the chart's menu is still there. The panel's table saved as `budgetpedia-toronto-2026-table.csv`.
    - Trend CSVs, opened and read: by statement line, by org units (with the groupings line) and by label (Expenses › Direct service costs › Salaries, sub-categories as rows, blank cells for missing years). The citations read as above.
    - **PDFs, from Chrome:** links are live in the PDF (the view's address in the heading and in each citation, the explanation, Google Sheet and .ods links, the credit). A long table (one panel by program, all programs) runs to page 2 with its header repeated. **Compare by program**, Henrik's check: 7 Letter pages, A's full table (pages 1–3), B's (3–5), then straight on to the measurements and the notes (5–7), headers repeated on every page. A chart prints as vector and fits the page.
    - Phone width (390 × 844, a phone's settings): the page lays out 1,000 px wide, and the outliner is limited by the fixed 700 px height (602 px), not the screen's.
    - **No "spend" or "spending"** on any of the views captured, nor in the About text. The footer's "not what was actually spent" was approved earlier and stays.
    - No script errors.
- **What the brief got wrong:**
  - My first edits were committed by another session: the planner's commit a275510 (made with `git commit -am`) took in my uncommitted work of the time (`lenses.csv`'s new column, the exporter, the brief's status, and early changes to `App.tsx`, `Chart.tsx`, `Metrics.tsx`, `Splitter.tsx`, `data.ts`, `model.ts`). Nothing was lost and history wasn't rewritten, but that commit's message doesn't describe them. The planner has since made it a rule to stage only named files.
  - Item 8's "check in Safari" can't be done here: the headless browser is Chrome. Left to Henrik.
- **Left out, and why:**
  - The Safari PDF check, as above.
  - The phone check on a real phone, which the brief leaves to Henrik.
  - The front page (item 1), held for the deploy as the brief says.
- **Decisions still needed from Henrik:**
  1. **The About text**, above, all of it. One sentence was corrected before this Report: the draft said our statement treats the capital recoveries "the same way in every year", which the explanation pages don't say. It now says only 2025 and 2026.
  2. **The tints:** A #fff9e0 and B #eef5fd, with borders #b08600 and #2f5f8f. Keep, or adjust?
  3. **The divider's default:** the panels are 480 px tall. Keep?
  4. **The trend citation**, as above: is "statements … revision 3 (2019 to 2025) and revision 4 (2026)" the right form?
  5. **The CSV note:** the trend CSV says "A blank cell means…" where the screen says "A dash means…". All right?
- **What the skill should learn:**
  - For print, the screen layout's fixed heights and inner scrolling must be undone for every box, not only the obvious ones. And "avoid breaks inside" on a long block makes a near-blank page: use it only on short blocks, and keep headings with what follows instead.
  - Check a written explanation against the source it claims to follow, sentence by sentence, before listing it for approval.
  - When several sessions share a working folder, commit early, and stage files by name.

## Review

_(added by a fresh session, 2026-12-22, Claude Fable 5.2, with Claude Haiku 5.5 for one web page. One review covers cbrief-037 and cbrief-038. The recomputed totals and the tests of the checks are in cbrief-037's Review. The About text, the layout, saving, printing and the phone size are here. Reviewed at fdb8441. The built copy in `web/public/dashboard/` is from 6dcef81, and is the same, file for file, as a build of fdb8441. The later commit faebb6a changes only the agenda. No `/usage` readings were taken. Scripts and copies are in the scratchpad only. Nothing in the repository was changed except the two Review sections, the two briefs' status lines and the queue.)_

- **Totals recomputed from the original files:**
  - **This brief changes no amounts.** The ten data files are byte for byte what the exporter writes, and no year file has changed since b8be8f7. The recomputation from `output/` and the mapping files is in cbrief-037's Review: no differences.
  - **The trend's download and citation,** in a browser: the CSV's figures equal the dashboard's model, which equals `output/`'s statements. By org units, City operations in 2019 is $6,001.9M as published and $5,867.7M in the 2026 structure. The $134.2M between them is "Not in the 2026 structure", in 2019 only. Citations start "Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statements of the City of Toronto's approved operating budgets, 2019 to 2026, revision 3 (2019 to 2025) and revision 4 (2026)" and end with the date retrieved. The revisions are the latest listed in `data/products/revisions.csv`.
- **Dropped rows, double counting, unexplained jumps:**
  - **None.** Nothing in this brief touches rows or amounts.
  - **The built copy is current:** a build in the scratchpad is the same, file for file, as `web/public/dashboard/` (`index-D7LvND-x.js`, 1,143,355 bytes; `index-XGGw8mGj.css`, 11,284 bytes). `tsc` passes, and `oxlint` gives 15 warnings, as before.
- **Mappings applied as approved:**
  - **`lenses.csv`'s `in_sentence`** (program, inputs, org units) is used in the sentences, as approved for item 1. No other mapping changed for this brief.
  - **Henrik's answers to questions 2 to 5** (37c924a) match what is built: the tints #fff9e0 for A and #eef5fd for B, the divider's default of 480 px, the trend citation's form, and "A blank cell means" in the trend's CSV.
  - **The wording of items 1 and 2:** "Not shown: amounts here can be negative, so shares would mislead." under net and transfers. "Not shown: the amount in B is negative or under $1 million." "Per 100,000 population" everywhere. The footer's "Groupings by org units and the filters are ours, from the mapping files, and can change. Groupings as of December 22, 2026."
  - **The About text against its sources,** sentence by sentence. Confirmed: 88 program names, 32 of them in all eight years (from `working/`, leaving out the 2021 filler rows' "0"). "$1.0 to $1.2 billion" ($1,003.4M to $1,179.0M). The operating surplus's definition, as on the 2026 page and the front page. The estimates, as in `common.json`. The 2025–2026 capital recoveries, as on the 2025 page. The lenses' levels, as in `lens-levels.csv`. Both links open in a new tab. Three sentences need changes: follow-ups 1 to 3.
  - **In a browser** (headless Chrome on a scratch build, two short runs, no script errors, server and browser closed after each):
    - **Tints:** in compare mode the list and the active panel take A's or B's tint, with "Selecting for panel A. Click a panel to select for it." A click on panel B switches the list's tint and puts `selecting=b` in the address. One panel alone has no tint (read in the code).
    - **Divider:** the arrow keys move it (480 to 528 px), a double click resets it, and it's remembered. With long tables each panel scrolls inside itself.
    - **About:** the drawer opens at the right, and closes by Escape, the ✕ and a click outside it.
    - **Copy link:** shows "Copied" for two seconds, and the clipboard holds the address.
    - **Save the chart:** offers PNG and SVG. The SVG file downloads. I read the PNG path in the code and didn't capture a file.
    - **Save as PDF:** the print layout hides the header, list and dividers, and adds the date, the selection sentence, "This view:" with the address, and "Cite as:" for each panel. Chrome's PDFs of three views keep their links (16, 6 and 7) and keep the charts as drawings.
    - **Phone:** at a phone's width the layout stays 1,000 px wide and at least 700 px high.
  - **Contrast,** computed from the style sheet: the lowest for text on any tint is 4.54 to 1 (grey text on B's selected row), as the Report says. White on the A and B tags is 6.38 and 6.66. The active panel's border is 3.36 on white for A and 6.66 for B.
- **Problems and follow-ups:**
  1. **About, wrong: "The amounts Council approved before the year began."** (`about.md` line 15). None of the named sources says it, and the project's own pages say otherwise: Council approved the budget on March 7, 2019, February 19, 2020, February 18, 2021 and February 17, 2022 (the pages for 2019 to 2022; the later pages give no date). **Recommendation:** "The amounts Council approved for the year. They aren't what was actually spent." For Henrik.
  2. **About and the trend, loose: "a few placements of our own, marked * in the list"** (`about.md` line 22; "marked * in the tree" in `Trend.tsx` line 268). The asterisk marks every placement that has a note: 9 to 12 a year. Of those, 3 to 6 are ours. The other 6 or 7 follow the City's table and carry a note for another reason (P08, P10, P26, P32, P46 and P54 every year, and P14 in 2026). The note itself says "Our placement." only for ours. **Recommendation:** "An asterisk in the list marks a placement with a note. A few are placements of our own, and their notes say so." For Henrik.
  3. **About, true but with one exception: "Most of the difference is the special levies"** (line 44). Against the books' tax and rate supported totals it holds every year. In 2021 it doesn't hold against the book's table of expenditures by program (PDF p. 103): the detailed budget is $1,153.5M higher, and $963.6M of that is what Toronto Water and Solid Waste put aside for capital (`notes/known-data-problems.md`). **Recommendation:** Henrik decides whether to add a sentence for 2021. The agenda's planned change to the weak points (faebb6a) rewrites the lines beside this one, so settle them together.
  4. **A citation carries a sentence about the table.** The citation of a By org units trend, as published, includes "A dash means the group wasn't there that year." (`Trend.tsx` line 61 takes the whole subtitle). **Recommendation:** leave that sentence out of citations, in the fix pass. Henrik approved the citation's form (question 4), so tell him.
  5. **Dashes with no explanation.** The statement-line trend (for example Expected COVID-19 support, blank in 2019, 2020 and 2024 to 2026) and the trend in the 2026 structure show dashes, and blank cells in the CSV, with no sentence saying what they mean. The other two trends have one. **Recommendation:** add one line to each. New wording, for Henrik.
  6. **"Groupings as of December 22, 2026" on a trend that uses no grouping.** Switching to Trend while "Break down" is By org units leaves `right=organization` in the address, and the statement-line trend then carries the groupings line in its footer, CSV and citation. **Recommendation:** show the line only when the trend uses a grouping of ours, in the fix pass.
  7. **Copy link says nothing if copying fails** (no handler for a refused clipboard, `App.tsx` lines 404 to 409). **Recommendation:** show "Couldn't copy" and leave the address selected, in the fix pass.
  8. **Notes only.** With "Per 100,000 population" on, the measurements' "Per 100,000 population" row repeats the amount row. The "not yet committed" strings are still in the bundle, but a built copy can't show them.
  9. **Still Henrik's, as the Report says:** the About text, links in a PDF saved from Safari, a look on a real phone, and the deploy.

  By rule 8: nothing here moves a statement line or the surplus. Follow-up 1 is a wrong statement, to correct before the deploy. Follow-ups 2 and 3 are loose wording in the same text. The rest are small.
