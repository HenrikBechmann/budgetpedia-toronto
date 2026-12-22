---
title: The dashboard's fix pass before deploying: the review's follow-ups, sticky controls, bold prompts, About changes, and trend charts with many items
status: queued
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

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
