---
title: The dashboard's fix pass before deploying: the review's follow-ups, sticky controls, bold prompts, About changes, and trend charts with many items
status: done
written: 2026-12-22
written_at: c64c9fd
depends_on: cbrief-037 and cbrief-038 (done), their Review (c64c9fd); Henrik's decisions of 2026-12-22, below
---

# cbrief-039: The dashboard's fix pass before deploying

## Brief

**Goal:** the dashboard ready to deploy. Make the fixes from the review of cbrief-037 and cbrief-038, and the changes Henrik asked for while trying it, then rebuild. This brief doesn't deploy. A short fresh review follows, then the deploy when Henrik says so.

**Inputs**

- The Review sections of `sessions/cbrief-037-dashboard-before-deploying.md` and `sessions/cbrief-038-dashboard-about-save-and-layout.md`. Their follow-ups are referred to below as 037-n and 038-n.
- `sessions/agenda.md`, the paragraph "Sticky controls", which has the approved About text in full.
- `notes/2026-12-22-dashboard-wording.md`: the approved wording. Any new wording goes to Henrik in the Report.
- `docs/{year}-budget-restated.md` and `notes/known-data-problems.md`, the sources for anything the About text says.

**Approval:** Henrik, 2026-12-22 ("agreed to all"), item by item as below. Henrik is still reading the About text. The planner will pass on any further changes he makes while this runs. They count as part of this brief.

**Output**

1. **The About text** (`web/dashboard/src/about.md`), approved word for word:
   - **Take "2021 and 2022 aren't comparable as totals" out of Weak points.** Add under "Where the figures come from": "**What our statements fix.** From 2022, the City's detailed budgets show $1.0 to $1.2 billion more revenue than expenses, all of it in Toronto Water, Solid Waste Management Services and the Toronto Parking Authority. They show these programs' surpluses, but not where the money goes. We add it as money moved inside the City, so every year balances and 2021 and 2022 can be compared. One difference remains: before 2022, the City called the money Toronto Water and Solid Waste set aside for capital contributions to reserves, so in those years it sits on a different line."
   - **038-1:** "The amounts Council approved before the year began" becomes "The amounts Council approved for the year." Keep the sentence after it, about what was actually spent.
   - **038-2:** "An asterisk in the list marks a placement with a note. A few are placements of our own, and their notes say so." Make the same change to the trend's footer ("marked * in the tree").
   - **038-3:** after "Most of the difference is the special levies…", add "In 2021, it also includes the money Toronto Water and Solid Waste set aside for capital."
2. **Compare mode's notes** (037-1). Mark each trend note as either a **lasting break**, shown when the two years compared fall on either side of it, or a **period**, shown when either year falls within it. The 2021–2022 note is a break, by its own words ("Before 2022"). Propose in the Report which of the others are breaks and which are periods, with a reason for each. Draft a 2025–2026 note on capital recoveries, from the About text's weak point. Its wording goes to Henrik. Build it so that marking a note one way or the other is a change of data, not of code.
3. **Sticky controls.** While the page scrolls, these stay in view:
   - the header;
   - the settings bar (View, Measure, Dollars, Per 100,000 population, Programs, Show);
   - the "Break down" row.
   The outliner's sticky offset follows the new height. Nothing sticky in print, or at the fixed phone size if it gets in the way; say which.
4. **Bold prompts.** The prompt of every control group is semibold (600) in the ink colour, not the soft grey: View, Measure, Dollars, Programs, Show, Select, Years, Break down, and the compare panels' own prompts. "Per 100,000 population" is the label of a checkbox, so it stays plain.
5. **Trend charts with many items.**
   - **Where trends now give a table** because there are more lines than colours, or because the level is below the areas, chart instead. This applies wherever the rows are matched across the years by a code: groups, areas, agencies, programs and statement lines.
   - **Up to 6 items:** one line each, labelled at the end of the line.
   - **7 or more:** the five largest, by the latest year's amount, plus "Other" for the rest added up. Put a checkbox on each row of the table below the chart. Ticked rows are charted, up to 6 of them, and the rest go into "Other". The choice goes in the address, so a shared link opens the same chart. Include the ticked items in Cite and the CSV.
   - **The note:** "Too many items to read in one chart. It shows the five largest, and adds up the rest as Other. Tick rows in the table to choose others." When rows are ticked: "Other adds up the rows not ticked."
   - **Rows not matched by a code** (services, and the City's categories below the statement lines) keep the table. Use the wording that already says why, made clear without our level names. In place of "Charts go down to the areas", say why in plain words.
   - **Print and the PDF** show the chart as it is on screen.
6. **Small fixes from the review:**
   - **038-4:** citations leave out the subtitle's sentence about dashes.
   - **038-5:** add one line explaining dashes to the statement-line trend and to the trend in the 2026 structure. This is new wording, for Henrik.
   - **038-6:** "Groupings as of…" shows only on a trend that uses a grouping of ours.
   - **038-7:** if copying fails, Copy link says "Couldn't copy" and leaves the address selected.
   - **037-4:** "These units have no place in the 2026 structure." is worded for one unit or several.
   - **037-2:** the exporter's second count checks every looked-up level, not only the top one. Test it on a broken copy, as the review did, with a program counted in another area of the same group.
   - **037-5:** read Mayoral Decision 11-2027 on toronto.ca. Change the lens note only if it's no longer right, and put any new wording to Henrik. Cite it by number and page.
   - **037-3:** correct the sentence in cbrief-037's Report about the $1 million test. Add a line saying so; don't rewrite the Report.
7. **Rebuild** `web/public/dashboard/`, and say which commit it was built from.

**Checks**

- The year files are byte-identical to the ones built from 6dcef81: no figures change.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass. `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass. oxlint has no new warnings.
- Click through:
  - a trend with 12 items (By org units › Agencies › Other agencies), first with the default and then with rows ticked;
  - a shared link with ticked rows;
  - a compare of 2019 with 2026 and of 2025 with 2026, checking the notes;
  - the sticky controls while scrolling a long table;
  - the bold prompts;
  - the About drawer;
  - a print preview of a trend.
- No "spending" or "spend" on screen. All new wording is listed in the Report.

**Out of scope:**
- deploying, and the front page's text, which is held for the deploy;
- small multiples, a later option;
- the "By functions" lens and the staffing measures, which get their own coding briefs after this one;
- the combined table of all years.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; and the built copy is current.

**Usage:** medium. Ask Henrik for a `/usage` reading at the start and end. Workboxes may run headless browser tests during its long cbrief-559 run. Ask the Budgetpedia planner before long browser sessions. Stage files by name, never `git commit -a`. Other sessions share the working folder.

## Report

- **Model and usage:** started on Fable by mistake, switched to Opus partway through (Henrik, 2026-12-22). Henrik's `/usage` just after the switch: weekly limit 52%, Fable limit 77%. Earlier the same day: 49% and 72%. The Fable rise also includes a Workboxes Fable run, so it isn't all this brief's. End reading (relayed by the planner): weekly limit 53%, Fable limit 77%, both resetting Sunday, December 27. These are for the whole account, shared with the other Budgetpedia sessions and Workboxes.
- **Built** (commits 279b76b, 8adabdc and 640fff1; not pushed when this was written, see the closing commit):
  1. **About text** (`web/dashboard/src/about.md`): the four approved changes, word for word. "What our statements fix" is the second bullet under "Where the figures come from" (my placement). Henrik's further changes, passed on by the planner while this ran, are his wording and are in as given:
     - "**Cite**, at the foot of each panel, gives a citation to paste, with a link back to this exact view." and "**Copy link to this view**, at the top, copies just the address."
     - The categories weak point now begins "**The City's categories, and what goes into them, change between years,**" and ends "Our statements take it off expenses in every year from 2019, as the City does from 2026, so all eight years match. Each year's explanation page shows how, under "Costs charged to capital projects.""
     - "**Names change.**" now reads, in full: "Only 32 of the 88 program names appear in all eight years. Some changes are new spelling, others are reorganizations. We give each unit one code for all years, so a renamed program stays one line in the trends, and we list the services that moved between units. We plan to match services, categories and sub-categories the same way, and later the activities that carry real detail, such as winter road maintenance. From 2021 the City leaves most activities "Not assigned". Until a level is matched, its trends show a table instead of a chart. We don't plan to match commitment items, the lowest level, which change too often." (See decision 5.)
  2. **Compare mode's notes** are now data: `mappings/trend-notes.csv` (new; listed in CLAUDE.md's Data layers). Columns `note_id, kind, years, lines, below_lines, text, source, status, kind_status`. `kind` is `break` or `period`; changing it changes nothing else. The exporter checks the file (unique ids, kind, years within 2019–2026, a break names two years, text and source present, each status starts `approved`, `proposed` or `draft`, every named line is a statement line in one of the note's years) and leaves out rows marked `withdrawn`. Compare mode shows a break when the two years fall on either side of it, and a period when either year is in it (`App.tsx`). The three notes that were in `export_dashboard.py` moved to the file unchanged, with item numbers in their status. Proposals in decision 1, the new note in decision 3.
  3. **Sticky controls:** the header and the settings bar sit in one sticky block; the "Break down" row sticks below it; the outliner's offset follows the block's measured height. Also: whatever is scrolled into view (a focused checkbox, a link within the page) lands below the bars (`scroll-padding-top`). **Nothing is sticky in print, nor at the fixed phone size**: that size is a zoomed desktop layout, and the bars would take up much of a small screen.
  4. **Bold prompts:** View, Measure, Dollars, Programs, Show, Select, Years and Break down are semibold, in ink. "Per 100,000 population" stays plain. The compare panels have no visible prompt of their own: the year menu's "Year" label is for screen readers only, and the menu itself was already semibold. Left as it is.
  5. **Trend charts with many items:** wherever the rows are matched by a code (statement lines; under By org units: groups, areas, agencies and programs, as published and in the 2026 structure). Up to 6 lines: one each, named at the line's end (dot in the line's colour, name in ink), no legend; names that would overlap are moved apart. 7 or more: the five largest by the latest year, plus Other (grey), with a checkbox on each row of the table. Up to 6 rows can be ticked; the rest go into Other. A line keeps its colour while others are ticked or unticked. The choice is in the address (`lines=`, with an empty place for a freed colour), in Cite ("Charted: …") and in the CSV (a comment line and a `charted` column). It resets when the selection, lens, filter, structure or view changes. Rows not matched by a code keep the table, with a plain reason (wording below). Print and the PDF show the chart as on screen; the checkboxes are hidden in print and the coloured dots stay.
  6. **Small fixes:** 038-4 (citations without the dash sentence; the CSV keeps it as a comment), 038-5 (dash lines, wording below), 038-6 ("Groupings as of…" only on a trend that uses a grouping of ours: a filter, a lens with lookups, or, outside trends, a right-hand lens with lookups), 038-7 ("Couldn't copy", and the address shown selected in a box beside the button), 037-4 (one unit or several), 037-2 (below), 037-5 (below), 037-3 (one line added under Follow-up 3 in cbrief-037's Report).
     - **037-2:** the exporter now finds every looked-up level again, and each code, from the published names, and the two must agree for every place, type and statement line, in each year and in the 2026 structure. On broken copies (scratch copies, nothing in the project touched): Exhibition Place (P20) rows placed under P52's place in 2019: the exporter before this brief exits 0; the new one exits 1, "48 places differ". A program counted in another area of the same group (P54 under P55's area): exit 1, 40 places. P53 counted as P52: exit 1, 10 places. Only the 2026 structure wrong (P20 under P15): exit 1, "organization@2026 … 24 places differ". Unbroken: exit 0.
     - **037-5:** Mayoral Decision 11-2027, December 18, 2026 (scanned PDF, read as page images). Page 1: Corporate Finance becomes a division under the Deputy City Manager and Chief Financial Officer, Revenue Services reports to it, Internal Audit reports to the City Manager's Office, and Fleet Services to the Deputy City Manager, Infrastructure and Environment Services (section A). Section C adds to 5-2027's D2(c) "except for the transfer of organizational units from one division to another", so those moves go back to the City Manager. Page 2: in effect January 11, 2027, except one appointment (December 18). Also read: 5-2027, pages 1 and 2 (C1 to C3, D1 and D2), and 7-2027, pages 1 and 2 (C1 adds the Chief Corporate Officer to 5-2027's C3; in effect November 27). **The lens note is still right**, so it's unchanged. An optional sentence is in decision 6.
  7. **Rebuilt** `web/public/dashboard/` from commit 640fff1, with no uncommitted changes in what it reads, and again from the closing commit after Henrik's answers (below). Not in git; not deployed.
- **New wording** (all for Henrik; the brief's own sentences are not repeated):
  - Reason for a table under By inputs: "The City's categories and sub-categories aren't matched across years yet, so this trend is a table, not a chart. It shows what each year's budget has under the same name."
  - Reason for a table under By org units, below programs: "Services and activities aren't matched across years yet, so this trend is a table, not a chart. It shows what each year's budget has under the same name."
  - By program, where there are no trends: "Trends follow the statement's lines, or the groups of a lens that places each program by its code, such as "By org units". This list follows the names in each year's budget, which change, so it has no trends below the City's total: to follow a program over the years, select it by "By org units". Services, categories and sub-categories aren't matched across years yet, and activities will come later."
  - Dashes (038-5): statement lines, "A dash means the line isn't in that year's statement."; 2026 structure, "A dash means that no program placed there in the 2026 structure had a budget that year." Moved out of subtitles, otherwise as before: "A dash means the {agency, program…} wasn't there that year." and "A dash means the label isn't in that year's budget."
  - Many items: the table's last row "Other, the rows not charted"; a full box's tip "Up to 6 rows can be charted. Untick one first."; Cite "Charted: A, B and C, and Other, the rest added up." (or "Charted: Other, all the rows added up."); if a row is itself named Other, the sum is called "All other rows".
  - 037-4: "This unit has no place in the 2026 structure." / "These units have no place in the 2026 structure."
  - Copy link: "Copied" (as before) and "Couldn't copy".
- **Check results:**
  - `scripts/export_dashboard.py` passes: every year adds up again by published name at every looked-up level and for each code (2019: 19,434 rows, revenues $12,139.0M, expenses $10,447.1M, transfers $1,691.9M … 2026: 18,044 rows, $16,945.3M, $15,696.2M, $1,249.1M). It reports "5 notes on years that can't be compared (3 breaks, 2 periods); waiting for Henrik: …" (decisions 1 to 3). `scripts/check_organization.py`: 62 codes, 469 name-years, 469 placements (8 ours, each with a note).
  - **No figure changes:** the eight `year-*.json` files and `lenses.json` are byte-identical to the 6dcef81 build. `common.json` differs, by design (the notes' new fields and the new note).
  - `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json`: 0 errors. `npx oxlint src`: 15 warnings, the same 15 as before. `npm run build` succeeds.
  - **Click-through** (headless Chromium on `vite preview` of the build, port 4319, one session with the planner's OK; both closed afterwards; Henrik's dev server untouched). All with Show: Chart.
    - Agencies › Other agencies (11 agencies; 12 rows with Other): five largest and Other, names apart; then Toronto Parking Authority unticked, Toronto Atmospheric Fund and the Conservation Authority ticked: the address took `lines=`, the freed colour was reused, a seventh tick was refused, Cite and Copy link carried the choice. The same in the 2026 structure.
    - A shared link with a gap (`lines=Toronto Zoo|Exhibition Place||TO Live`) opens with the same three ticked, in their colours.
    - Statement lines: expenses (6, all named), revenues (7: five and Other), the City's total (3).
    - Compare: 2019 with 2026 shows the 2019–2020, 2021–2022, 2023–2024 and 2025–2026 notes, not COVID-19; 2025 with 2026 only the capital recoveries note; 2021 with 2022 the 2021–2022 break and the COVID-19 period.
    - Sticky: after scrolling 1,614 px of the By inputs table, the bars (132 px) and the Break down row stay in place, and the outliner sits under them. A checkbox scrolled into view lands at 185 px, clear of the bars, and takes the click.
    - Prompts: computed weight 600 in ink for the eight prompts; 400 for "Per 100,000 population".
    - About drawer: opens; Henrik's changes are there.
    - Print (to PDF) of the 12-row trend: chart as on screen, dots without checkboxes, the Other row, and "Charted: …" in the citation.
    - No script errors. "spend" never appears; "spent" appears only in the approved "not what was actually spent" (footer and About).
  - **The click-through found three faults of mine, fixed and rechecked:** the end names had taken the y-axis away (a layer with no axis removes the shared one); items scrolled into view went under the sticky bars; a missing space in "(2019).This unit has…". The last was checked in the code and the build, not on screen.
- **What the brief got wrong:**
  - "The compare panels' own prompts": they have none on screen (see item 4).
  - "A trend with 12 items": Other agencies has 11 agencies; 12 rows with Other.
  - The approved internal charges note (item 54) fits neither kind: its years, 2019–2020, are the edge of a dip that lasts 2020–2021 (decision 2).
- **Left out, and why:**
  - Hiding the activity level where a service has only "Not assigned" or one activity: the planner said it goes in the next brief.
  - The fixed phone size wasn't clicked through. Its CSS turns the sticky bars off.
  - On print, the many-items note still says "Tick rows in the table to choose others." Harmless; could be hidden in print.
  - An address naming a selection that doesn't exist (for example `select=Expenses` for `expense`) shows an empty chart with no message. It's not new, and only a hand-made address does it.
- **Decisions still needed from Henrik:**
  1. **Kinds of the notes** (2021–2022 is a break, approved):
     - Capital from current, 2023–2024: **break**. The label is contribution to capital in every year 2019–2023 ($339.0M, $339.2M, $346.3M, $341.9M, $343.7M on To capital) and contribution to reserve funds in 2024–2026 ($308.3M, $302.3M, $178.2M on Contributions to reserves).
     - COVID-19 support, 2021–2023: **period**. The line exists in those three years only.
     - Capital recoveries, 2025–2026: **break**. The City's own change, from 2026 on.
     - Internal charges: **period**, but see 2.
  2. **Internal charges note, years and wording.** Inter-divisional charges, 2019 to 2026: $316.1M, $157.0M, none labelled (charges $163.6M on the 2021 page), $312.5M, $319.7M, $313.9M, $345.7M, $322.6M. So the dip is 2020 and 2021, and 2019 compares well with 2022 on. As it stands (period 2019–2020) the note shows for 2019 with 2026, where it isn't needed, and not for 2021 with 2022, where it is. Proposed: period 2020–2021, with "In 2020 and 2021, programs' internal charges, and the recoveries that offset them, are about half as large as in the other years ($157.3 million in 2020 and $163.6 million in 2021, against $316.1 million in 2019 and $312.5 million in 2022). For the City as a whole they net to almost nothing, so this line and the surplus barely change, but a program's costs in 2020 and 2021 aren't comparable with the other years." (2020 budget book, PDF p. 136, on charges removed.) Approve, change, or keep the current one?
  3. **The new 2025–2026 note** (draft, shown with expenses below Direct service costs and Outsourcing): "Before 2026 the City lists the money its programs recover from the capital budget as revenue, in its category Transfers From Capital ($308.6 million in 2025). In 2026 it lists it as negative expenses instead ($337.5 million), inside Salaries and Service And Rent. Our statements take it off expenses in every year, so expenses as a whole can be compared. The City's own totals, and its categories, can't. Between our lines there is one small difference: in 2026, $10.4 million of it comes off outsourcing, and before 2026 it all comes off direct service costs." Sources: 2025: 175 rows, −$308.6M in xTransfers From Capital; 2026: 142 Salaries rows (−$327.1M) and 25 Service And Rent rows (−$10.4M), 167 rows, $337.5M; Exhibition Place 2026 budget notes, PDF p. 10. One catch: in 2020, $78.1 million goes to Grants and transfers, so "it all" should perhaps be "almost all". Approve, or change?
  4. **The new wording** listed above.
  5. **About, "Names change":** two of its sentences aren't yet true everywhere. "A renamed program stays one line in the trends" holds in the 2026 structure; as published, a renamed program shows under each name (your decision 5). "Until a level is matched, its trends show a table" holds under By inputs and below programs under By org units; By program shows no trends below the City's total. Keep, or adjust? A program trend by code in the By program lens would make both true; it could go in a later brief.
  6. **Lens note, optional:** it stays right after 11-2027. If wanted, add at the end: "On December 18, 2026, the mayor made Corporate Finance a division and moved Revenue Services, Internal Audit and Fleet Services, from January 11, 2027, and left moves of units between divisions to the City Manager (Mayoral Decision 11-2027)." Add, or leave?
  7. **The `/usage` reading at the end**, for this Report. Received; see "Model and usage".
- **Henrik's answers** (2026-12-22, "I agree to your assessments", relayed by the planner), applied in commit 3c07fd5 (1 and 3) and the closing commit (2):
  1. Kinds approved as proposed: capital from current 2023–2024 a break, COVID-19 support 2021–2023 a period, capital recoveries 2025–2026 a break. Their `kind_status` is now `approved (Henrik, 2026-12-22: cbrief-039, decision 1)`.
  2. The internal charges note, first held, then settled ("agreed to all", relayed by the planner). pbrief-014 found that the 2022–2025 totals include a $150.0 million charge and recovery pair between two corporate accounts ($60.0 million in 2026). Without it, the later years are close to 2020, so the 2019–2020 drop lasts: a **break** between 2019 and 2020, not the 2020–2021 dip of my decision 2, which didn't allow for that pair. My proposal also called $157.3 million the 2020 charges; it is the recoveries. The note is now pbrief-014's note 5, word for word, with its sources; status and kind approved (decision 2; it replaces item 54's text). Its figures checked in `output/{year}.normalized-budget.csv` (statement group Internal charges): Inter-Divisional Charges and Recoveries $316.1 million each in 2019; $157.0 million and $157.3 million in 2020; in 2021, sub-categories Inter-Divisional Charges $162.4 million (under Other Expenditures) and Inter-Divisional Recoveries $163.6 million (under Other Revenue); charges $312.5 million in 2022 and $345.7 million in 2025, which less $150.0 million gives $162.5 million and $195.7 million; Non-Program Revenues' charge $150.0 million (2022), $150.1 million (2023–2025) and $60.1 million (2026), against Capital & Corporate Financing's recovery of $151.5 million (2022), $150.0 million (2023–2025) and $60.0 million (2026), all rounded. The next coding brief adds the category codes to this note.
  3. The capital recoveries note: its last clause is now "and before 2026 it comes off direct service costs, apart from $78.1 million in 2020 that comes off grants and transfers." Checked in `output/{year}.normalized-budget.csv` (rows whose adjusted category is Recoveries from capital, by statement group): 2020, −$200.7 million direct service costs and −$78.1 million grants and transfers (together the −$278.8 million in Transfers From Capital); 2019 and 2021 to 2025, all direct service costs. `docs/2020-budget-restated.md` added to its sources, where "A judgement: $78.1 million set against shelter grants" explains it. Status approved (decision 3).
  4. The new wording: approved as written. No change.
  5. About, "Names change": both sentences kept. The coding brief after this one adds trends by program code to the By program lens, which makes them true before the deploy.
  6. Lens note: unchanged.
  - **Rechecked after each change** (3c07fd5 for 1 and 3, the closing commit for 2): `export_dashboard.py` passes as before, at the end "5 notes on years that can't be compared (4 breaks, 1 periods)", with none waiting for Henrik; `check_organization.py` as before; the year files and `lenses.json` unchanged, and `common.json` differs only in the two notes; the internal charges text in `common.json` is word for word the one Henrik approved; both `tsc` runs 0 errors; oxlint the same 15 warnings; `web/public/dashboard/` rebuilt from the closing commit (not deployed). Data only, so no new click-through. By the break rule, Compare shows the internal charges note for 2019 with 2026 and no longer for 2021 with 2022 (from the rule, not clicked).
- **What the skill should learn** (for the dashboard; no skill yet):
  - Look at a chart after any change to its spec. Type checks and lint passed while the y-axis was missing. In Vega-Lite, a layer that sets `axis: null` removes the shared axis.
  - A sticky header needs `scroll-padding-top` too, or focus and links scroll under it.
  - In JSX, a line that starts with `{…}` loses the space before it. Add `{' '}`.
  - Notes on years that can't be compared need a kind: a break or a period. Check the kind against all eight years' figures, not only the two in the note's words.
  - Full-page screenshots draw sticky bars in the middle of the page. Use viewport shots, or shots of one element.

## Review

_(added by a fresh session, 2026-12-22, Opus. Reviewed at 4cae0f7. The commits made since then, up to 0a9322b, touch only the sessions folder. No figure changes, every check passes, and the built copy is current. Seven small follow-ups, none of them blocking the deploy except the wording in 1.)_

- **Totals recomputed from the original files:**
  - **`working/` against `output/`:** each year's published rows in `output/{year}.normalized-budget.csv` are the rows in `working/`, row for row by source row, with the same sum. 2019–2021 sum to zero; 2022 −$1,003,351,699.34, 2023 −$1,036,817,808.94, 2024 −$1,087,830,164.08, 2025 −$1,142,211,259.53, 2026 −$1,179,002,313.35, all matching `working/`. The only exception is 2021, where `output/` leaves out 3,689 rows. All of them are the known filler rows (`0` in every column, so a sum of 0), as in `notes/known-data-problems.md`.
  - **`output/` against the dashboard's year files:** the totals by type, from all rows of `output/` (published and added) and from the `year-*.json` files, agree in every year. Revenues, expenses and transfers in millions: 2019 12,139.0, 10,447.1, 1,691.9; 2020 12,410.0, 10,588.8, 1,821.3; 2021 13,104.5, 11,151.1, 1,953.5; 2022 13,908.4, 11,900.8, 2,007.6; 2023 14,976.0, 12,852.8, 2,123.2; 2024 15,392.7, 13,753.8, 1,638.9; 2025 16,938.8, 15,121.6, 1,817.2; 2026 16,945.3, 15,696.2, 1,249.1. The rows in the year files are 19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044. In each year, revenues less expenses equal transfers.
  - **No figure changes:** I ran `export_dashboard.py` from a scratch worktree of 6dcef81 and from 4cae0f7, both with `--out` to scratch folders. The eight year files and `lenses.json` are byte-identical. `common.json` differs only in the notes' new fields (`id`, `kind`, `below`), the internal charges note's new text and source, and the new capital recoveries note. The files committed in `web/dashboard/public/data/` are byte-identical to the 4cae0f7 export. The worktree was removed afterwards.
  - **The figures in the trend notes,** recomputed from `output/{year}.normalized-budget.csv`:
    - Internal charges: Inter-Divisional Charges and Recoveries $316.1M in 2019; $157.0M and $157.3M in 2020. In 2021 the sub-categories are $162.4M (Other Expenditures) and $163.6M (Other Revenue). Charges are $312.5M in 2022 and $345.7M in 2025. Non-Program Revenues' charge is $150.0M (2022), $150.1M (2023–2025) and $60.1M (2026), against Capital & Corporate Financing's recovery of $151.5M, $150.0M and $60.0M. Less $150.0M, the 2022 and 2025 charges are $162.5M and $195.7M.
    - Capital recoveries: Transfers From Capital is −$308.6M in 2025, all of it off direct service costs. In 2020 it is −$200.7M off direct service costs and −$78.1M off grants and transfers. In 2019 and 2021–2024 it all comes off direct service costs. In 2026, the `Contra-Cap` rows are 142 Salaries rows (−$327.1M, direct service costs) and 25 Service And Rent rows (−$10.4M, outsourcing): 167 rows, $337.5M.
    - Every figure in both notes is right.
- **Dropped rows, double counting, unexplained jumps:** No rows were dropped and nothing was double counted. The counts and sums above match at every step. **One unexplained jump is now visible on a chart:** Toronto and Region Conservation Authority, $46.3M of expenses in 2019 and $4.3M in 2020. It appears in By org units › Agencies › Other agencies, once that agency is ticked. The cause is known: the 2019 page says the 2019 detailed budget shows the authority's whole budget (`docs/2019-budget-restated.md`, "shown with its whole budget"). The trend gives no note for it, though. It is below the 1% line, but readers see it. See follow-up 2.
- **Mappings applied as approved:** the only mapping file this brief added is `mappings/trend-notes.csv`. Its five rows match Henrik's decisions word for word: kinds as in decision 1; the internal charges text is pbrief-014's note 5, a break between 2019 and 2020 (decision 2); the capital recoveries text includes the 2020 exception (decision 3). No other mapping changed.
- **About text:** `web/dashboard/src/about.md` is word for word the brief's four changes (the agenda's "Sticky controls" paragraph, 038-1, 038-2, 038-3) plus Henrik's further changes as the Report quotes them. "2021 and 2022 aren't comparable as totals" is gone from Weak points. "Our statements take it off expenses in every year from 2019" is borne out by `output/` (above). No "spend" in the drawer.
- **Code and checks:**
  - `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json`: 0 errors. `npx oxlint src`: 15 warnings, as before.
  - A fresh `vite build` into a scratch folder is identical, file for file, to `web/public/dashboard/`, so the built copy matches the source at 4cae0f7 (the dashboard source is unchanged since).
  - Read the diff of `App.tsx`, `Trend.tsx`, `Chart.tsx`, `model.ts`, `url.ts`, `data.ts` and `index.css` since 6dcef81. The break and period rule in Compare (`y0 <= first && y1 >= last` for a break; either year within for a period) is right. The ticks keep their places, an empty `lines=` means nothing ticked, and unknown or repeated names are dropped. I found no bugs that change a figure.
- **Click-through** (headless Chromium on `vite preview` of the build, port 4319, with the planner's OK; both closed by pid afterwards; 5182 untouched; no script errors):
  - **Other agencies** (11 agencies): the five largest and Other, with names apart at the line ends.
    - After unticking the Parking Authority and ticking the Atmospheric Fund and the Conservation Authority, the address became `lines=Toronto Atmospheric Fund|…|Toronto and Region Conservation Authority`. The freed blue was reused, and the other five boxes were disabled.
    - Cite and the CSV name the six charted rows. The CSV has the `charted` column.
  - **Shared link with a gap:** the three rows came back in their colours. `lines=` with nothing after it opens with nothing ticked.
  - **Revenues statement lines** (8 lines): five and Other. **Expenses** (6 lines): all named. **City total:** three lines.
  - **Compare** shows these notes:
    - 2019 with 2026: the 2019–2020, 2021–2022, 2023–2024 and 2025–2026 notes, not COVID-19;
    - 2025 with 2026: only capital recoveries;
    - 2021 with 2022: the 2021–2022 break and the COVID-19 period;
    - 2019 with 2020: only internal charges;
    - 2023 with 2024: capital from current and COVID-19.
    
    All follow the rule.
  - **Sticky:** after scrolling 1,500 px of a long table, the bars (132 px) stay at the top, and the Break down row and the outliner sit just below them.
  - **Prompts:** View, Measure, Dollars, Programs, Show, Select and Break down are 600 in ink. "Per 100,000 population" is 400.
  - **2026 structure:** the dash sentence is right, and so is "This unit has no place in the 2026 structure." (one unit).
  - **Below the lines and below programs:** the plain reasons show. Below an agency, the programs are charted.
  - **Copy link,** with copying made to fail: "Couldn't copy", and the address box focused and fully selected.
  - **Print** (print media and PDF) of a ticked trend: the chart as on screen, dots without boxes, the Other row, and "Charted: …" in the citation. "spent" appears only in the approved footer sentence.
- **Problems and follow-ups** (for cbrief-040 or the deploy, as the planner sees fit):
  1. **On-screen wording differs from the approved wording** (fix; the rule is to always fix quotes). The By program trend shows "…by its code, such as org units." and "…select it by org units." The Report's wording, which Henrik approved, is "such as "By org units"" and "select it by "By org units"". `lookupLensNames()` returns the lens's `sentence` ("org units"), not its label. cbrief-040 item 2 rewrites this panel, so fix it there, using the lens label in quotes.
  2. **A note for the Conservation Authority's 2019 jump.** Use cbrief-040's new `codes` column in `trend-notes.csv`: a break between 2019 and 2020 on its program code, citing `docs/2019-budget-restated.md`. The wording goes to Henrik.
  3. **Changing the measure keeps the ticked rows.** The Report's list of resets doesn't include it, so this is by design. The rows stay the same agencies, so it's harmless. A ticked row with no amount under the new measure leaves its colour unused. No change recommended.
  4. **"Other" beside "All other revenue".** On the revenues chart, the grey Other (land transfer tax, all other revenue and COVID-19 support added up) sits next to a statement line called "All other revenue", which is inside it. The table's "Other, the rows not charted" makes it clear. The chart's own label could say the same, but the label is approved wording, so this is for Henrik only if he wants it.
  5. **Negative zero** (older than this brief): CreateTO 2025 shows "–$0.0M" in the table and "-0.00" in the CSV. Round before formatting.
  6. **Copy link over plain http:** if `navigator.clipboard` is missing, as on a non-secure page, `writeText` throws before the promise, and "Couldn't copy" never shows. budgetpedia.ca is https, so this doesn't happen there. Optional fix: `navigator.clipboard?.writeText(…) ?? Promise.reject()`.
  7. **How a break's years are labelled** (older than this brief): Compare and trends label a break "2019, 2020:", like a list of years. "Between 2019 and 2020:" would say what a break is. This is new wording, for Henrik.
- **The About text and the independent caveats** (Henrik's request; the full list is in the review message to Henrik and the planner). Of the 20 caveats in Alex Freeman's `registry/caveats.csv`, the About text covers K01, K02, K10 and K12. It covers K13 and K14 in part. It doesn't mention the rest: K05, K06, K07, K08, K09, K11, K15, K16, K17, K18, K19 and K20. Five of those can move the operating surplus by 1% or more: the debt interest/principal split (K16), reserve contributions that work like costs (K19), revenue with no named payer (K17), federal refugee money that was requested but not confirmed (K18), and expected COVID-19 support against what was received (K05). The About text's "Two estimates" names only the price index and population. Weak points are a judgement for Henrik; no change made.
