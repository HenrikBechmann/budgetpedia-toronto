---
title: Trends that follow codes (services, categories, sub-categories, and programs in the program view), the activity level hidden where it adds nothing, links that keep working, and the trend notes for codes
status: done 2026-12-22 (approved by Henrik 2026-12-22, with items 9 to 11 added after the cbrief-039 review); Henrik's decisions applied the same day; built from 8b45c58, not deployed; ready for review
written: 2026-12-22
depends_on: cbrief-039 (done) and its Review (a4d717a); pbrief-013 and pbrief-014 (codes approved 2026-12-22); Henrik's decisions of 2026-12-22 in sessions/agenda.md
---

# cbrief-040: Trends that follow codes, before the deploy

## Brief

**Goal:** the last dashboard brief before the deploy. Trends follow the approved codes, so a renamed service, category or sub-category stays one line. The program view gets trends by program code. Links made today keep working after later changes. This brief doesn't deploy. A short fresh review follows, then the deploy when Henrik says so.

**Inputs**

- `mappings/codes.programs.csv`, `codes.services.csv`, `codes.categories.csv`, `codes.sub-categories.csv`: all rows approved. Read their `status`, `change` and `from_code` columns. The rule behind them (approved): **a code follows the name; a note follows the contents.**
- `ai-scripts/check_codes.py`: it already matches every row of `working/` and `output/` to a code, at each level. Use the same matching in the exporter, or import it. Don't write a second matcher that could disagree.
- `sessions/pbrief-013-service-codes-2019-2025.md` and `sessions/pbrief-014-category-codes.md`: their Approval sections, and pbrief-014's "Notes redrafted from output/", which are approved word for word.
- `mappings/trend-notes.csv` and the cbrief-039 Report: how notes work now (`kind` break or period, `lines`, `below_lines`).
- `sessions/agenda.md`: the paragraphs "Matching names across years", "Activities" and "Before the deploy, too".
- `web/dashboard/src/url.ts`: the address state.

**Approval:** Henrik, 2026-12-22 ("agreed to all"), item by item as below, including the filing of notes 3, 4 and 6 and the wording in item 6. Items 9 to 11 were added the same day (Henrik, 2026-12-22: "yes"), after the cbrief-039 review. Wording that still goes to Henrik, in the Report: the service notes in item 5, the Conservation Authority note in item 10, the break label in item 10, and the About sentences in item 11.

**Output**

1. **Trends follow codes.**
   - Under By inputs (categories and sub-categories) and under By org units below programs (services), a trend groups the rows by code, not by name, and charts them as programs and statement lines are charted now (up to 6 lines, or the five largest and Other, with ticks).
   - A line's name is the code's display name in the latest year it has. The table under the chart gives each year's published name where it differs, so a reader can see the rename.
   - Codes the approved files mark as $0 placeholders, or the 2021 filler rows (S000, C00, SC00), never show as lines.
   - Activities and commitment items aren't coded. Their trends keep the table, with the reason in the same words as now, adjusted to the level.
2. **Trends by program code in the program view** (Henrik, 2026-12-22, cbrief-039 decision 5). Below the City's total, each program is one line by its code, as under By org units, so a renamed program stays one line there too.
3. **The activity level** (Henrik, 2026-12-22). In the outliner, show a service's activities only where it has two or more named activities, that is, other than "Not assigned". Otherwise skip the level: the service's children are the next level down. Decide per year shown; in a trend, show the level if any year in the range qualifies. "See the rows" and every download keep the activity column. Say in the Report how many services show the level in 2019 and in 2026.
4. **Links that keep working** (Henrik, 2026-12-22).
   - Put a link version in the address: `v=1`.
   - When a selection in the address no longer exists, open the nearest level above it that does, and say so in one plain line. This covers hand-made addresses too, such as `select=Expenses` (cbrief-039 Report: it shows an empty chart with no message).
   - After the deploy, our own labels (statement lines, lens groups, display labels) are fixed. Add the means to translate a later rename: a small table of old names to new, empty for now, read by `url.ts`.
   - Test, and list in the Report: a link to a missing path at each level, a link without `v`, and a link from today's build with `lines=`.
5. **The trend notes for codes.**
   - Add a `codes` column to `mappings/trend-notes.csv` (codes separated by `|`). A note shows on a trend of any code it names, with the same break or period rule as now.
   - Add pbrief-014's approved notes word for word. Notes 1, 2, 7, 8, 9 and 10 are new rows, with the ids pbrief-014 gave. Note 5 is already the `internal-charges-2020` text: add its codes.
   - Notes 3, 4 and 6 share their subject with a statement note. Keep the statement notes as they are, and give the three code notes rows of their own, with ids ending `-codes`, each shown only on the codes it names (Henrik, 2026-12-22). Note 4 quotes Contribution To Capital as $349.5M in 2021, where the statement's To capital line shows $339.2M, so it mustn't show on the statement's lines.
   - Each note's `kind` and `years`: propose them in the Report from the figures in all eight years, as cbrief-039 did. Mark them `proposed`.
   - Service notes, **wording for Henrik**, drafted from `output/` with every amount checked:
     - Engineering Transit Review & Acceptance (S040), 2026: part of the service moved to Development Review (2025 book p.145).
     - Environment & Energy (S042), 2020: the same activities, a much smaller budget.
     - Technology Services, 2025 to 2026: three services end and three begin, and the detailed budget's 2026 split differs from the budget book's.
     - Public Health, 2026: three services end and others take over their work (the 2026 book p.232).
   - The exporter shows only notes whose `status` starts with `approved`, and reports the others. Before the deploy every note must be approved.
6. **The About text.** Once trends follow codes, "Names change" is out of date. Approved wording (Henrik, 2026-12-22), in place of everything after "Some changes are new spelling, others are reorganizations.":
   > We give each program, service, category and sub-category one code for all years, so a renamed one stays one line in the trends, and we list the services that moved between units. Where a line keeps its name but what goes into it changes, its trend carries a note. We plan to match the activities that carry real detail later, such as winter road maintenance. From 2021 the City leaves most activities "Not assigned". Until activities are matched, their trends show a table instead of a chart. We don't plan to match commitment items, the lowest level, which change too often.

   Also add, under the citations (approved, Henrik, 2026-12-22): "Links show the latest revision. Earlier revisions stay downloadable from each year's page." Update the By program text and the other reasons that say a level "isn't matched yet". List every changed sentence in the Report.
7. **Data files** (Henrik, 2026-12-22, pbrief-013's approval):
   - Add two rows to `mappings/program-scope-changes.csv`: Emergency Management, P40 to P33, 2020; Toronto Office of Partnerships, P43 to P10, 2020. New rows only, with the same columns, and a reason and source for each. Others read this file from GitHub.
   - Add to `notes/known-data-problems.md`: the Technology Services 2026 split; the Engineering Review timing; the Housing Development grants (pbrief-013 Report, "Data problems found"); and the 2026 rise in internal charges, $262.6M without the corporate pair, $74.1M of it in City Manager Services (pbrief-014 Report, note 5). Trace that rise if a page or two of the 2026 budget notes explains it. Otherwise list it as not traced.
8. **Small items from the cbrief-039 Report:** in print, hide "Tick rows in the table to choose others."
9. **A dashboard version** (Henrik, 2026-12-22).
   - Show "Dashboard 1.0 · built {date}" at the foot of the page and in the About drawer. The About drawer also gives the commit the build came from.
   - The number lives in one place, `web/dashboard/package.json`. The build date and commit are added at build time.
   - The first deploy is 1.0. A deploy with new features goes up a minor number (1.1), one with only fixes a patch number (1.0.1). Each year's data keeps its own revision numbers.
   - Cite and the CSV's comment line add "Budgetpedia dashboard {version}".
   - The version stays out of the address. `v=1` (item 4) is the link format, a different thing; say so in a code comment.
10. **The cbrief-039 review's follow-ups** (its Review section, items 1 to 7):
    - 1: wherever a panel quotes the lens, say "By org units", as approved, not "org units". Item 2 rewrites the By program panel anyway.
    - 2: a trend note for the Toronto and Region Conservation Authority, 2019 to 2020 ($46.3M of expenses in 2019, $4.3M in 2020, now visible on the Other agencies chart). Draft it from `docs/2019-budget-restated.md` and `output/`, with its kind. **Wording for Henrik.**
    - 3 to 7: no negative zero ("–$0.0M"); "Other" beside the City's own "All other revenue" made clear (the cbrief-039 Report already uses "All other rows" when a row is named Other); Copy link over plain http; and a break's label "Between 2019 and 2020:" in place of "2019, 2020:" (**wording for Henrik**). Changing the measure keeping the ticks is by design: no change.
11. **The About text's weak points** (Henrik, 2026-12-22; from the cbrief-039 review's comparison with Alex Freeman's `registry/caveats.csv`). **Wording for Henrik**, each sentence with its source page:
    - A new weak point, "**Our estimates and judgements**", naming in a sentence each, with a link to the year pages that explain it: the split of debt charges between interest and principal (our estimate, every year); revenue with no named payer counted as outside revenue; the 2019 and 2020 federal refugee money, requested but not confirmed; and the expected COVID-19 support of 2021 to 2023, against what was received (for 2023, the variance report's figures). Take every amount from `output/` and the pages; give none that they don't.
    - "Two estimates" becomes accurate: it names the price index and population only, so either retitle it or fold it into the new weak point.
    - The special levies: say that they raise the operating surplus by their full amount ($458.8M of $1,249.1M in 2026), and check the figures in `output/2026.statement.csv`.
    - Not here: reserve contributions that work like costs, and the smaller caveats. They go to a planning brief after the deploy.
12. **Rebuild** `web/public/dashboard/`, and say which commit it was built from.

**Checks**

- The year files' figures don't change. If the year files change in shape (codes added), the amounts by year, program, category and statement line equal those of the 4cae0f7 build. Say how this was checked.
- `check_codes.py` gives "all years ok" at all three levels. Every row of every year in the dashboard's data has a code at each coded level, and rows and dollars by code add up to each year's totals.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass. Both tsc runs give 0 errors. oxlint has no new warnings.
- Click through (ask the planner first; one `vite preview` and one headless browser, closed by process id; never port 8080; Henrik's 5182 is his):
  - a service trend across a rename;
  - Salaries And Benefits across 2021;
  - a category trend with a note;
  - a program trend in the program view across a rename;
  - a service with one named activity, and one with two;
  - the link tests in item 4;
  - the About drawer, and the version at the foot of the page;
  - a print preview.
- No "spending" or "spend" on screen. All new wording is listed in the Report.

**Out of scope:**
- deploying, the front page, the licence notices and the credit to Alex Freeman, which are all held for the deploy;
- matching activities;
- the "By functions" lens and the staffing measures, which get their own coding briefs;
- small multiples;
- the combined table of all years.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; and the built copy is current.

**Usage:** large. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push another running session's commits.

## Report

- **Model and usage:** Opus 5.5. Henrik's `/usage` at the start: weekly limit 53%, Fable limit 77%, resetting Sunday, December 27. End reading: Henrik gives it himself (decision 6).
- **Built** (commits 79c2ef7, c8a9a0b and c63caf6, and the closing commit; none pushed by this session):
  1. **Trends follow codes.** The exporter (`scripts/export_dashboard.py`) puts `service_code`, `category_code` and `sub_category_code` on every row, using `ai-scripts/check_codes.py`'s matching, and stops if a row has no code or the codes don't add up to the year's total. `common.json` gets each code's display name and published names by year. Under By inputs (categories, sub-categories), under By org units below programs, and under By program (item 2), a trend's rows are grouped by code, charted as before (up to 6 lines, or the five largest and Other, with ticks), and named by the latest display name. The table gives "Published as {name} ({years})" under a line wherever a year's name differs. S000, C00 and SC00 never show. Activities and commitment items keep the table. A ticked name in a link from before codes still finds its line (by its published names).
  2. **By program:** below the City's total, each program is one line by its program code. The City's total shows the programs as lines, as By org units shows its groups.
  3. **The activity level** shows only where a service has two or more named activities (other than "Not assigned") in a year shown, or in any year of a trend. Otherwise the service's children are its commitment items; the address marks the skipped level with `*` (no label is `*` in 2019 to 2026). Services showing the level: **2019, 69 of 149; 2021, 67 of 156; 2026, 63 of 164.** Services with exactly one named activity, now skipped: 80 in 2019, 7 in 2021, 9 in 2026. "See the rows" and the downloads keep the activity column.
  4. **Links:** every address has `v=1` (`LINK_FORMAT` in `url.ts`, with a comment that it isn't the dashboard version). A link without `v` reads the same. A selection or drill step that isn't in the year opens the nearest level above it that is, corrects the address in place, and says so in one line. `web/dashboard/src/link-renames.json` (empty, `[]`) translates later renames of our own labels, by level, for the path, drill steps and ticked rows. Unknown names in `lines=` are ignored.
  5. **Trend notes for codes:** `mappings/trend-notes.csv` has a `codes` column; a note shows on a trend of any code it names (program codes included), with the same break or period rule. pbrief-014's nine notes are in word for word (status approved, kinds proposed); `internal-charges-2020` has its codes. Five drafts are in with status `proposed (cbrief-040)`, so they aren't shown: see "Wording for Henrik". The exporter checks every code against `codes.*.csv`.
  6. **About:** the approved "Names change" text and the citations line, and By program's activity sentence (wording below).
  7. **Data files:** two rows in `mappings/program-scope-changes.csv` (Emergency Management P40 to P33; Toronto Office of Partnerships P43 to P10; both 2020). In `notes/known-data-problems.md`: the inter-divisional section explains the 2022 rise (the $150.0M corporate pair, $60.0M in 2026; without it 162.5, 169.7, 163.9, 195.7, 262.6), and a new section, "Services whose contents change without a new name" (Technology Services 2026, Engineering Review 2025/2026, Housing Development and Revitalization 2025, Environment & Energy 2020).
     - **The 2026 rise in internal charges is traced: FIFA.** City Manager Services' charges go from $8.7M to $74.1M, all in its FIFA service: Toronto Police Service $56.3M, Paramedic Services $7.9M, Fire Services $3.7M, and $6.3M from four others (`2026.City Manager Services.backgroundfile-261682.pdf`, PDF p.17: up $63,972K to $74,132K; p.15: the $189.9M of FIFA reverses in 2027). Other programs net +$1.5M; Toronto Shelter, for example, falls from $18.4M to $8.3M.
  8. **Print** hides "Tick rows in the table to choose others."
  9. **Version:** "Dashboard 1.0 · built December 22, 2026" at the foot of the page and in About, which adds ", from commit {hash}." The number is in `package.json` (1.0.0, shown as 1.0); the date and commit are added at build time, with "+" if `web/dashboard`, `scripts` or `mappings` have uncommitted changes. Cite and the CSV comment line add "Budgetpedia dashboard 1.0".
  10. **cbrief-039 review follow-ups:** 1, the sentences that said "org units" were in the By program panel, which item 2 replaced, so they're gone (About's "the groupings by org units" is approved wording, not a quote of the lens); 2, the Conservation Authority note (draft, below); 3, no "−$0.0M" (amounts rounded before the sign; this session also did the same for shares, which showed "−0.0%" for Internal charges in 2026), and no "-0.00" in CSVs; 4, when a row is named Other, the rest is "Rows not charted" (in the table, "Other, the rows not charted" as before); 5, Copy link over plain http falls back to the address shown selected in a box; 6, a break's label is "Between 2019 and 2020:".
  11. **About weak points:** the new "Our estimates and judgements", the retitled estimates bullet, and the special levies sentence (wording below).
  12. **Rebuilt** `web/public/dashboard/` from commit **c63caf6**, with nothing uncommitted in what it reads (About says "from commit c63caf6", no "+"). The folder is ignored by git. Not deployed.
- **Wording for Henrik:**
  - **Five trend notes, drafted** (not shown until approved). Every amount is the dashboard's own figure for the codes named (expenses, after the recoveries our statements count against costs, without contributions to reserves), checked from the exported year files:
    - `conservation-authority-2020` (P46), break 2019–2020: "In 2019 the City's detailed budget shows the whole budget of the Toronto and Region Conservation Authority, line by line: $51.4 million of expenses, paid for mostly by the authority's own fees and grants ($42.5 million). From 2020 it shows only the City's grant to the authority, $9.5 million. In both years Toronto Water pays part of the City's share ($5.1 million in 2019, $5.2 million in 2020), and our statements count that money once, as Toronto Water's. So the authority's expenses here are $46.3 million in 2019 and $4.3 million in 2020. The fall is a change in what the detailed budget shows, not in what the City pays."
    - `engineering-review-2026` (S040, S034), break 2025–2026: "The 2025 budget book says that part of Engineering Review & Acceptance's budget would move to Development Review in 2025. The detailed budget shows the move in 2026 instead: the service, renamed Engineering Transit Review & Acceptance in 2025, has $12.2 million of expenses in 2025 and −$0.7 million in 2026, once the recoveries we count against its costs are taken off, and DG Development Review, in Development Review, rises from $9.7 million to $57.0 million. Only part of that rise comes from Engineering." Sources: 2025 book p.145, 2026 book p.165.
    - `environment-energy-2020` (S042, S028), break 2019–2020: "In 2020 Environment & Energy moved from Facilities, Real Estate, Environment & Energy to a new division of its own. It keeps its name and its four activities, but its expenses fall from $42.5 million in 2019 to $16.8 million in 2020, mostly in Energy Management & Programs ($23.8 million less). In the same year Facilities Maintenance, in Facilities Management, which moved to Corporate Real Estate Management, rises by $55.4 million. The files don't show money moving from one to the other; that is our reading of the amounts."
    - `technology-services-2026` (S176–S178, S058–S060), break 2025–2026: "In 2026 Technology Services replaced its three services with three new ones, so the 2019 to 2025 services end in 2025 and the 2026 ones start new lines. The detailed budget's gross expenses for the three ($33.2 million, $137.9 million and $10.3 million; $29.8 million, $126.8 million and $10.2 million here, after recoveries) add up to the budget book's total of $181.4 million, but the book splits it differently ($62.1 million, $79.7 million and $39.6 million), much as the 2025 services were split. Until the two agree, we don't link the old services to the new." Source: 2026 book p.135.
    - `public-health-2026` (S145–S149, S193–S195), break 2025–2026: "In 2026 Toronto Public Health reorganized its services. Family Health, Chronic Diseases & Injuries and Emergency Preparedness end in 2025 ($103.7 million, $56.2 million and $2.8 million of expenses). Community Health & Well-being ($165.4 million in 2026) and Substance Use & Harm Reduction ($13.2 million) are new. From the budget book's descriptions, most of Family Health and Chronic Diseases & Injuries went into Community Health & Well-being, the enforcement of the Smoke-Free Ontario Act into Substance Use & Harm Reduction, and Emergency Preparedness into Public Health Foundations. That is our reading of the descriptions; the files don't show the moves." Source: 2026 book p.232.
  - **The break label:** "Between 2019 and 2020:" (periods keep the list of years, such as "2020, 2021, 2022, 2023:").
  - **About:**
    - By program, added: "Activities are listed only for services that have two or more with names. *See the rows* and the downloads always include them."
    - "Two estimates." retitled: "**The 2026 price index and population are estimates.**" (the rest unchanged).
    - Under the citations (approved): "**Links show the latest revision.** Earlier revisions stay downloadable from each year's page."
    - "Names change" (approved), in full after "…others are reorganizations.": as in item 6 of the Brief, word for word.
    - The special levies, added to "The detailed budgets' totals are higher…": "The special levies also raise our operating surplus by their full amount, because we count them as property tax and the money they raise goes into reserves: $458.8 million of the $1,249.1 million surplus in 2026 ([2026](…/docs/2026-budget-restated.md))." Checked against `output/2026.statement.csv` (operating surplus 1,249,120,858.94) and the 2026 page, lines 17 and 247.
    - New weak point, before the categories one: "**Our estimates and judgements.** Where the City's files leave a question open, we made a choice, and each year's page explains it. The City budgets its debt charges as one amount, so we estimate how much of it is interest, a cost, and how much repays borrowing, which isn't: 42% interest in 2026, from the City's 2025 financial report (each year's page gives its own share and source). Revenue that the detailed budget labels without naming who pays, such as "Sundry Revenue" or "Contrib - Other", counts as money from outside the City ($190.2 million in 2026, [2026]). The 2019 and 2020 budgets count on federal money for refugees in the City's shelters, $45.4 million and $76.9 million, which the City had asked for but which the budget documents don't show as confirmed ([2019], [2020]). The 2021 to 2023 budgets count on COVID-19 support that the City expected from the federal and provincial governments: $1,519.0 million in 2021, when $1,578.3 million came in; $1,399.1 million in 2022, of which $850.3 million had come in by the end of the year; and $932.8 million in 2023, of which $109.9 million had come in, by the City's report on that year ([2021], [2022], [2023])." Sources: 42%, the 2026 page line 466 and the 2025 financial report p.58; $190.2M, the 2026 page's estimates table; $45.4M, the 2019 page line 141 and the 2019 book p.109; $76.9M, the 2020 page and the 2020 book p.199; $1,578.3M, the 2021 page line 48 and the 2021 variance report p.19; $850.3M, the 2022 page lines 51 and 159–163; $109.9M, the 2023 page lines 49 and 146–154. The links go to the year pages on GitHub.
  - **On screen, new:**
    - Trend subtitles: "Each {level} is one line for all years, under its latest name." (coded levels) and "As each year's detailed budget labels it." (activities, commitment items); "Published as {name} ({years})" under a line.
    - Table reasons: "Activities aren't matched across years yet, so this trend is a table, not a chart. It shows what each year's budget has under the same name." and "Commitment items aren't matched across years, so this trend is a table, not a chart. It shows what each year's budget has under the same name."
    - Links: "This link asked for "{name}", which isn't in the {year} budget, so this shows the nearest level above it, {path}." (or "…so this shows the whole City."); "This link asked for a breakdown that isn't in the {year} budget under "{path}", so this shows it without one."
    - The rest added up, when a row is named Other: "Rows not charted".
    - Version: "Dashboard 1.0 · built December 22, 2026"; About adds ", from commit c63caf6."; Cite and CSVs: "Budgetpedia dashboard 1.0".
- **Check results:**
  - **Figures unchanged:** the amounts by year, program, category and statement line equal those of the 4cae0f7 build (compared from the exported year files by script; the year files now carry codes, so they aren't byte-identical). Totals by year as before, such as 2026: revenues $16,945.3M, expenses $15,696.2M, transfers $1,249.1M.
  - `ai-scripts/check_codes.py --level service|category|sub_category --approved-only`: "all years ok" at all three.
  - `scripts/export_dashboard.py`: every year matches the statement; every row has a code at each coded level, and they add up (2026: 164 service codes, 16 category codes, 61 sub-category codes); 14 notes shown (11 breaks, 3 periods); waiting for Henrik: the kinds of the nine pbrief-014 notes, and the five drafts' wording and kinds. `scripts/check_organization.py`: 62 codes, 469 placements, all match.
  - `npx tsc --noEmit` (app and node): 0 errors. `npx oxlint src`: 15 warnings, the same 15 as before. `npm run build` succeeds.
  - **Click-through** (headless Chromium on `vite preview` of the build, port 4319, with the planner's OK; both closed by process id; swap stayed at 1.17 GB; Henrik's 5182 and Workboxes' 8080 untouched). No script errors.
    - A service trend across a rename: Engineering and Construction Services by service; Engineering Transit Review & Acceptance is one line, "Published as Engineering Review & Acceptance (2019 to 2024)". Its activity trend is a table with both activities.
    - Salaries And Benefits across 2021: By inputs › Direct service costs by City's category; Salaries And Benefits ends in 2020, Salaries and Benefits start in 2021, with the salaries-benefits-split note ("Between 2020 and 2021: …").
    - A category trend with notes: Salaries by sub-category shows the 2025–2026, 2020–2021, WSIB breaks and the vacancy and police periods.
    - Programs in By program across a rename: the City's total (TTC Conventional, Housing Secretariat "Published as Affordable Housing Office (2019)", and others); City Manager Services by service (People & Equity "Published as Human Resources (2019); People Equity & Human Rights (2020 to 2021)"); Toronto Emergency Management (2019 a dash: its service was in P40 that year).
    - Activities: City Clerk's Office › Elect Government (one named activity) opens on its commitment items; Engineering Information (two) shows Land Information and Bridge Condition Assessment.
    - Links: a missing program, service and activity each open the nearest level with the line above; `select=Expenses` under By inputs, the whole City with the line; `?select=Toronto Water` (no `v`) opens Toronto Water; `lines=` (empty) opens with nothing ticked.
    - About drawer: the new text and "Dashboard 1.0 · built December 22, 2026, from commit …" (the scratch build said "79c2ef7+", as it should with changes uncommitted). The foot of the page shows the version.
    - Print (print media) of a 12-row chart: no "Tick rows…", dots without checkboxes, "Charted: …" in the citation.
    - "spend" and "spending" never appear; "spent" only in the approved "not what was actually spent".
  - **Found by the click-through, fixed:** "−0.0%" as a share (Internal charges, 2026), now rounded before the sign as money is; and the five drafts quoted the detailed budget's gross expense rows ($21.4M, $55.1M and so on), which a reader wouldn't find on the trend beside them. They now give the dashboard's figures (c8a9a0b); `notes/known-data-problems.md` keeps the published figures and says why the notes differ.
- **What the brief got wrong:**
  - Item 10's Conservation Authority figures: $46.3M (2019) is the dashboard's expenses, net of Toronto Water's $5.1M share; pbrief-014's police note says $51.4M, the expense rows as published. Both are right, on different measures; the draft gives both and says why.
- **Left out, and why:**
  - A service trend under By org units wasn't clicked through separately: it uses the same code grouping as By program, which was.
  - `Metrics.tsx` (Compare) still says "Items are matched by name, so a renamed item shows up twice." Compare's table of differences still matches by name, at every level, so it's still true. Matching it by code would be a later brief; the brief didn't ask for it.
  - A level with one row is passed over: the outliner shows the pair as one row (Toronto Shelter and Support Services › Homeless and Housing First Solutions), and a trend goes to the next level down. Noted so the review knows.
- **Decisions for Henrik:**
  1. **The five draft notes' wording**, above.
  2. **Kinds, proposed** from all eight years' figures: salaries-benefits-split, break 2020–2021; revenue-categories-2021, break 2020–2021; capital-from-current-2024-codes, break 2023–2024; water-waste-capital-2022-codes, break 2021–2022; capital-recoveries-2026-codes, break 2025–2026; vacancy-reductions, period 2020–2023 (gapping almost none in those four years); police-2020, period 2019–2020 (it covers the police in 2020 and the Conservation Authority from 2020: both years have an odd figure for one line or the other); wsib-2021, break 2020–2021; parking-dividend, break 2021–2022; and the five drafts, each a break as listed.
  3. **The break label** "Between 2019 and 2020:", and the new on-screen wording above.
  4. **The About sentences** above (item 11's and the By program sentence).
  5. **The five largest, by the latest year** (cbrief-039's rule). With codes, a line that ends before 2026 is never among them. Direct service costs by City's category charts Salaries, Benefits, Materials, Service And Rent and Equipment, and puts Salaries And Benefits ($5,928.0M in 2019) into "Rows not charted"; City Manager Services charts Performance, Partnerships & Public Engagement ($2.6M, 2026 only) but not Strategic & Corporate Policy ($4–5M, 2019 to 2025). Keep the latest year, or take the largest in any year shown?
  6. **The `/usage` reading at the end**, for this Report.
- **What the skill should learn** (for the dashboard; no skill yet):
  - A note shown beside a chart must quote the chart's own measure. Draft a note's figures from the data the page shows, not from the source rows, and say so where the two differ.
  - Round before choosing a sign, for every format: amounts, shares, points.
  - When trends follow codes, a ranking by the latest year drops every line that has ended. Check a chart across a code's start and end.
  - A link that names something missing should land somewhere and say where. Test a missing name at each level.

### Henrik's decisions, applied (2026-12-22)

Henrik's answers, through the planner: "agreed to all".

1. **The five draft notes:** approved as worded above. Their `status` is now `approved (Henrik, 2026-12-22; cbrief-040)`.
2. **The kinds:** approved as proposed, for the nine pbrief-014 notes and the five drafts. Their `kind_status` is now `approved (Henrik, 2026-12-22; cbrief-040)`. All 19 rows of `mappings/trend-notes.csv` are approved in both columns.
3. **The break label and the new on-screen wording:** approved, unchanged.
4. **The About sentences:** approved, unchanged.
5. **The five largest** are now ranked by each line's largest amount in any year shown, not by the latest year (`largest()` in `web/dashboard/src/model.ts`). The checkboxes and "Rows not charted" are as they were. Checked in the browser:
   - **Direct service costs by City's category** charts Salaries, Salaries And Benefits (2019 to 2020), Benefits, Materials & Supplies and Transfers From Capital (2019 to 2025, shown as −$207.0M to −$308.6M). Service And Rent ($282.0M in 2026), Equipment and Other Expenditures are in "Rows not charted". Before, Salaries And Benefits and Transfers From Capital were left out, and Service And Rent and Equipment were charted.
   - **City Manager Services by service** charts FIFA, People & Equity, Strategic Public & Employee Communications, Executive Administration ($13.5M in 2022) and Strategic & Corporate Policy (2019 to 2025). Performance, Partnerships & Public Engagement ($2.6M, 2026 only) is now in Other, with Indigenous Affairs and the others.
6. **`/usage`:** Henrik gives the end reading himself.

**Commits:** 5ab5598 (the approvals in `mappings/trend-notes.csv`), 8b45c58 (the ranking in `model.ts`, and `common.json` with the five approved notes), and the commit of this Report. None pushed by this session.

**Checks, rerun:**
- `scripts/export_dashboard.py`: every year matches the statement, as before (2026: revenues $16,945.3M, expenses $15,696.2M, transfers $1,249.1M). The codes add up. **19 notes shown (16 breaks, 3 periods)**, and none waiting. Only `common.json` changed among the data files.
- `scripts/check_organization.py`: 62 codes, 469 placements, all match `working/`.
- `npx tsc -b`: 0 errors. `npx oxlint`: 15 warnings, the same 15 as before, and no errors.
- `npm run build`: OK. **`web/public/dashboard/` is rebuilt from commit 8b45c58**, with no "+". Not deployed.
- Browser (port 4319 and one headless browser, both closed by process id; swap 1.14 GB): the two charts above, with no script errors.

**For the review to look at:**
- In City Manager Services, FIFA ($190.0M in 2026) sets the scale, so the names at the ends of the small lines crowd together near zero ("Other", "Strategic & Corporate Policy", "Executive Administration"). They can be read, but only just. This is how the chart already places its names; nothing new was added.
- The on-screen sentence still says "It shows the five largest", without saying in which year. It's the approved wording, so it was left as it is.

## Review

_(added by a fresh session, 2026-12-22, Opus 5.5. Reviewed at c82278c. The commit made since then, aa9e6a5, touches only the agenda. No figure changed, every code is right, the notes are as approved and their figures are right, and the built copy is current. One display problem, older than this brief, hides whole years on some trends, including the Land transfer tax and To capital lines. Fix it before the deploy (follow-up 1). Two sentences in `notes/known-data-problems.md` need fixing (2 and 3). The rest are small.)_

- **Totals recomputed from the original files:**
  - **`working/` against `output/`:** the sums of the published rows match in every year. 2019–2021 sum to zero; 2022 −$1,003,351,699.34, 2023 −$1,036,817,808.94, 2024 −$1,087,830,164.08, 2025 −$1,142,211,259.53, 2026 −$1,179,002,313.35. In 2021, `output/` leaves out 3,689 of the 20,816 rows in `working/`. All of them are the known filler rows.
  - **The dashboard's year files:** totals by type, in millions (revenues, expenses, transfers): 2019 12,139.0, 10,447.1, 1,691.9; 2020 12,410.0, 10,588.8, 1,821.3; 2021 13,104.5, 11,151.1, 1,953.5; 2022 13,908.4, 11,900.8, 2,007.6; 2023 14,976.0, 12,852.8, 2,123.2; 2024 15,392.7, 13,753.8, 1,638.9; 2025 16,938.8, 15,121.6, 1,817.2; 2026 16,945.3, 15,696.2, 1,249.1. These are the same as in the cbrief-039 review. Rows: 19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044, also the same.
  - **No figure changed:** I ran `export_dashboard.py` with `--out` from scratch worktrees of 4cae0f7 (the cbrief-039 review) and c82278c. The c82278c export is byte-identical to the committed `web/dashboard/public/data/` (all ten files). Against 4cae0f7, every year file is row for row identical, except for the three added columns (`service_code`, `category_code`, `sub_category_code`). No column was dropped and the metadata is the same. The worktrees were removed afterwards.
  - **The codes:** I checked them independently against `mappings/codes.services.csv`, `codes.categories.csv` and `codes.sub-categories.csv`, matching on the exact published name and the years. Services, categories and sub-categories have 0 mismatches in all eight years. I joined categories to `output/` by source row, for the City's own Expense/Revenue. No code is blank, and no row carries a hidden code (S000, C00, SC00). Summed by each code column, every year adds up to its total; the differences are rounding, under $0.50. The journal rows carry sensible codes, such as J04 S012/C09/SC45, and J03 in 2026, C99/SC99, "(added) Dividend To City".
  - **The activity level:** the counts of services showing it, and of services with exactly one named activity, match the Report in every year. For example, 2019 has 69 of 149 and 80; 2026 has 63 of 164 and 9.
  - **The five new notes' figures,** recomputed from the year files and `working/`, are all right:
    - Conservation Authority: expenses $46.3M (2019) and $4.3M (2020); revenue $42.5M; gross as published $51.4M; grant $9.5M = $4.3M + $5.2M.
    - Engineering: S040 $12.2M to −$0.7M; S034 $9.7M to $57.0M.
    - Environment & Energy: S042 $42.5M to $16.8M; Energy Management $33.0M to $9.2M (−$23.8M); the Facilities Maintenance activity in S028 $39.9M to $95.3M (+$55.4M).
    - Technology Services: $29.8M, $126.8M and $10.2M on the dashboard; gross in `working/` $33.2M, $137.9M and $10.3M, which add up to $181.4M.
    - Public Health: $103.7M, $56.2M and $2.8M (2025); $165.4M and $13.2M (2026).
  - **The figures in `notes/known-data-problems.md`** are all right, apart from the FIFA amount (follow-up 2):
    - Environment & Energy: $55.1M to $17.1M; Energy Management $44.77M to $9.45M; Facilities Maintenance $64.3M to $109.3M.
    - Engineering: $21.4M and $3.2M; DG Development Review: $9.7M to $58.3M.
    - Technology Services 2025: $77.6M, $83.1M and $39.1M.
    - Housing: $286.3M, of which $255.5M is Other Expenditures, then $2.9M.
    - Internal charges: City Manager Services $8.7M to $74.1M; Police $56.3M, EMS $7.9M, Fire $3.7M, four others $6.3M; the other programs net +$1.5M; Shelter $18.4M to $8.3M.
  - **PDF citations** checked against the pages:
    - CMS budget note p.17 ("Inter-Divisional Charges … 74,132 63,972");
    - 2025 book p.145 (the quote, with $21.4M);
    - 2026 book p.135 ($62.1M, $79.7M, $39.6M, $181.4M);
    - 2026 book p.165 (Engineering Transit Review and Acceptance, $3.2M);
    - 2026 book p.232 (Substance Use & Harm Reduction, $13.2M, with the Smoke-Free Ontario Act enforcement; the Community Health and Well-being description).
- **Dropped rows, double counting, unexplained jumps:** No rows were dropped and nothing was double counted. The counts and sums match at every step, and the new code columns add no rows. Four of the five service changes in the new section of `notes/known-data-problems.md` now have a trend note. **One doesn't:** Housing Development and Revitalization, $286.3M in 2024 and $2.9M in 2025. The trend shows the drop with no explanation. It's below the 1% line for the surplus, but readers will see it (follow-up 9). The display problem in follow-up 1 makes some years look empty. The figures behind it are right.
- **Mappings applied as approved:**
  - `mappings/trend-notes.csv`: all 19 rows are approved, in both `status` and `kind_status`.
    - pbrief-014's nine notes are word for word. `internal-charges-2020` differs only by the sentence Henrik approved: "But a program's costs in 2019 aren't comparable with later years."
    - Each note's codes match pbrief-014's lists. Notes 3, 4 and 6 are filed as `-codes` rows, as the brief said. pbrief-014's approval had put note 4 under `water-waste-capital-2022`, but the later brief, which Henrik approved, files it separately.
    - The existing statement notes are unchanged, apart from the new `codes` column and the codes added to `internal-charges-2020`.
    - A `-codes` note is dropped where its statement note shows (`codeNotes()` in `Trend.tsx`), so note 4's $349.5M never sits on the To capital line beside its statement note.
    - The five new notes are word for word as approved.
  - `mappings/program-scope-changes.csv`: the two new rows (Emergency Management P40 to P33; Strategic Partnership P43 to P10; both 2020) have their reasons and sources.
- **About text:**
  - "Names change" is word for word item 6.
  - The citations line, the retitled estimates bullet, the By program activity sentence and the special levies sentence are as the Report gives them.
  - Every figure was checked against `output/2026.statement.csv` (surplus $1,249,120,858.94) and the year pages:
    - $458.8M and 42% (2026 page);
    - $190.2M;
    - $45.4M (2019 page, book p.109);
    - $76.9M (2020 page, book p.199);
    - $1,519.0M and $1,578.3M (2021);
    - $1,399.1M and $850.3M (2022);
    - $932.8M and $109.9M (2023).
  - The drawer has no "spend". The footer reads "Dashboard 1.0 · built December 22, 2026, from commit 8b45c58."
- **Code and checks:**
  - `npx tsc --noEmit` on both configs: 0 errors. `npx oxlint src`: 15 warnings, as before.
  - A fresh `vite build` into a scratch folder differs from `web/public/dashboard/` only in the commit string (aa9e6a5 against 8b45c58), and so in the asset names. The built copy is current with the source.
- **Click-through** (headless Chromium on `vite preview` of the build, port 4319, with the planner's OK; both closed by process id afterwards; 8080 and 5182 untouched; swap steady at 1.64 GB; no script errors):
  - **Across renames:** Customer Experience by service shows CX Service Delivery "Published as 311 Service Delivery (2019 to 2023)" as one line. So do Engineering Transit Review & Acceptance ("Published as Engineering Review & Acceptance (2019 to 2024)"), Business Technology Solutions and Infectious Diseases Prevention & Control. The City's total by program has one line per program across its renames.
  - **The new notes** show where they belong: Engineering (on the program and the service), the Conservation Authority (on its program, and on the City's total, as the approved rule gives), Technology Services and Public Health.
    - Technology Services' 2019–2025 services end in 2025, and its 2026 services start new lines, as the note says.
    - The Conservation Authority opens straight at its commitment items (one service, no named activity), with $46.29M and then $4.27M.
  - **Salaries across 2021** (By inputs › Expenses › Direct service costs): Salaries And Benefits runs 2019–2020, then Salaries and Benefits from 2021, with the 2020–2021 note giving $6,232.6M together.
  - **Activities:** a service with several named activities (Engineering Transit Review & Acceptance) shows them. Environmental Health has none, so it goes to the commitment items (`*` in the address).
  - **Links:**
    - A missing program opens the City with the line. A missing service opens its program with the line. A missing activity under City Clerk's Office › Make Government Work opens the service and names the activity.
    - Under a service with no named activities, a missing activity misbehaves (follow-up 4).
    - `select=Expenses` under By inputs opens the City with the line (follow-up 5).
    - `?select=Toronto Water` with no `v` opens Toronto Water. `lines=` opens a chart with nothing ticked.
  - **About and print:** the drawer has the new text and the version. A PDF of a trend printed.
- **Problems and follow-ups** (for cbrief-041 or the deploy, as the planner sees fit):
  1. **A trend that passes over single-item levels can end at a commitment item and lose whole years** (older than this brief; fix before the deploy, under rule 8).
     - **Where it comes from:** `children()` in `model.ts` extends a node's path through every level that has one item in the base year (since f7af57a; the Report notes it: "a trend goes to the next level down"). Clicking a statement line in By inputs can therefore open the trend of one commitment item. Commitment items are matched by label, and their labels changed in 2022 and 2023.
     - **What cbrief-040 adds:** `resolvePath()` now writes a link in the outliner's form, so `select=revenue|Land transfer tax` also lands on `…|Other Revenue|Taxation|Mun Land Transfer Ta`.
     - **Land transfer tax:** shows "–" for 2019, 2020, 2022 and 2023. The line itself is $729.5M, $794.0M, $694.0M, $944.0M, $944.0M, $880.1M, $986.1M and $849.9M. 2019–2020 are a different category code; in 2022–2023 the item is labelled "Municipal Land Transfer Tax".
     - **To capital:** shows "–" for 2022 and 2023, which have $1,344.0M and $1,365.8M under "Contribution To Capital". In 2019 it shows $343.5M of the line's $358.3M. Right below the table, the 2021–2022 note says "From 2022 on, it shows here as money to capital".
     - **How the table reads:** with only a Total row, it has no sentence explaining the dashes.
     - **How many:** of the 27 sub-categories with a single commitment item in 2026, 16 lose money in at least one other year. Others include Federal support ($287.6M and $915.5M missing in 2022–2023), payments in lieu of taxes, property assessment services and the Parking Authority dividend.
     - **Suggested fix:** in a trend, chart the node as it was clicked: the highest level with the same rows in the base year (here, the statement line). Or stop the descent at the last coded level. Either way, the outliner can still show the pair as one row.
  2. **The FIFA figure and page** (fix; the rule is to always fix quotes and figures). `notes/known-data-problems.md`, under "The 2026 rise is FIFA", says: "They expect the FIFA recoveries and expenses, $189.9M, to fall away in 2027 (PDF p. 15)."
     - The budget note gives FIFA's 2026 budget as $189,997.3K, which is $190.0M (PDF pp. 10 and 12).
     - Page 15 gives the 2027 outlook's fall in gross expenditures, $188.5M, with the reversal of the FIFA funding as its first reason.
     - Suggested wording: "They expect the FIFA budget, $190.0M (PDF pp. 10 and 12), to fall away in 2027: the 2027 outlook's gross expenditures fall by $188.5M, mainly for that reason (PDF p. 15)."
     - The Report (item 7) repeats $189.9M. It's a record, so leave it.
  3. **Stale wording** in the same file's new section: "All but Housing have a trend note proposed in `mappings/trend-notes.csv`". They are approved now; say "approved".
  4. **A missing activity under a service with no named activities.** `select=Toronto Public Health|Environmental Health|No Such Activity` opens Toronto Public Health and says "Environmental Health" isn't in the 2026 budget. It should open Environmental Health and name "No Such Activity". Only hand-made links do this, because the dashboard writes `*` for that level. Small fix in `resolvePath()`.
  5. **`select=Expenses` under By inputs** says "“Expenses”, which isn't in the 2026 budget", while the outliner shows Expenses. The type level's values are `expense`, `revenue` and `transfer`. The Report expected this result. Accepting the type names would be kinder. Optional.
  6. **"Matching them is still to come"** (`breakdown()` in `model.ts`, shown in Compare). This is now half true: trends match by code, and Compare still matches by name. New wording is for Henrik, for example: "Trend follows it across names; Compare doesn't yet."
  7. **The order of notes.** Under Expenses › Direct service costs, the four notes come in the order 2019–2020, 2025–2026, 2020–2021, 2021–2022: the statement notes first, then the code notes. Sort them by year.
  8. **The build date is in UTC** (`vite.config.ts`, `toISOString()`), so a build after 7 p.m. in Toronto shows the next day. Use the local date.
  9. **A note for Housing Development and Revitalization's 2025 drop** ($286.3M to $2.9M; the grants left the operating budget, and the 2025 book gives the service's gross budget as $5.2M, p.166). The wording goes to Henrik, through the `codes` column like the other five.
  10. **The Report's two points for the review:**
      - The crowded names in City Manager Services are covered by the formatting agreed for cbrief-041 (aa9e6a5).
      - "It shows the five largest" doesn't say in which year. Since decision 5, it means the largest in any year shown. Saying so is new wording, for Henrik.
