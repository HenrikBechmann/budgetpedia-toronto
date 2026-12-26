---
title: One staffing average for the Housing Secretariat and Shelter in 2022, and small wording fixes
status: done, reviewed and deployed 2026-12-26 (version 1.5.1, built from ce8b831)
written: 2026-12-25
written_at: 80ca6cf
depends_on: pbrief-020 (done and approved), cbrief-060 (deployed as 1.5.0)
---

# cbrief-061: Staffing in 2022, and small wording fixes (version 1.5.1)

## Brief

**Goal:** the 2022 staffing figures for the Housing Secretariat (P02) and Shelter, Support and Housing Administration (P42) are right, alone and in every group that holds them, and the notes say why the two share an average.

**Why:** Council's 2022 staff counts are from before services moved between the two programs, and the detailed budget's pay is from after most of the move. So the dashboard shows Shelter's average pay as $107,322, which is wrong, and nothing for the Housing Secretariat. The groups count all of Shelter's staff and leave out $17.8 million of the pay. [pbrief-020](pbrief-020-staff-counts-after-moves.md) has the evidence.

**Approval** (Henrik, 2026-12-25: "yes, all approved, write the brief for 1.5.1"): everything in parts 1 to 3, as proposed in pbrief-020's Report. That is question A option 3, both rows, the four pieces of wording, question B and question C.

**Also approved** (Henrik, 2026-12-26: "yes, wording approved, start building 1.5.1 locally"): the words in part 4, and the new sentence in part 5, item 3. The planner's session builds this brief itself, beside Henrik's live review on the local copy (`http://localhost:5181/dashboard/`), so that small findings can go straight in. A fresh session reviews it. The deploy still needs a new approval from Henrik.

**Inputs:** pbrief-020's Report ("Proposed rows", "Proposed wording", question C, and "Before and after, for 2022"); `scripts/export_staffing.py`, `scripts/export_dashboard.py`, `scripts/export_support.py`, `scripts/export_all_years.py`; in `mappings/`, `staff-positions.estimates.csv`, `trend-notes.csv`, `support-notes.csv` and `program-scope-changes.csv`; in `web/dashboard/src/`, `staffing.ts`, `Staff.tsx`, `moves.ts`, `Trend.tsx`, `App.tsx`, `model.ts` and `about.md`; `.claude/skills/prepare-staff-positions/SKILL.md`.

### 1. The figures (approved)

- **`mappings/staff-positions.estimates.csv`:** replace the 2022 row for P02 and add the one for P42, both word for word from pbrief-020. The status becomes `approved (Henrik, 2026-12-25; proposed by pbrief-020)`.
- **`scripts/export_staffing.py`:** `measured together` is a new method.
  - The counts are the City's, so `count_source` is `city`. No asterisk, and not in the "estimated" totals. Today every filled row in the estimates file becomes `estimate`.
  - Both rows get the pair's average for pay **and** for support. `pair_pay` does this for the TTC's pay only.
  - Take the programs in the pair from the data, not from codes written in the script. Stop with a clear message unless a year has exactly two such rows.
  - `measure_note` is wording 1.
- **A selection with only one of the two.** Its own pay divided by its own positions would be wrong: $17.8 million over 50 positions for Housing. Wherever the dashboard divides, for one program, a group, a filter, a list or a trend, one of the two alone must show the pair's average or no average, never its own quotient. In 2022 both are in the same area and the same Budgetpedia group, but check the City service groupings and the filters. See how the TTC's pair is handled. Say in the Report what each case does.
- **New groups may qualify.** The Housing Secretariat now has a count in 2022, which can change which City service groupings show staffing under the 50% rule. List every group whose 2022 figures appear, disappear or change.

### 2. The wording (approved, word for word from pbrief-020's "Proposed wording")

1. The note beside the 2022 figure, for either program.
2. The last sentence of the two 2022 moves, in the staffing and combined views (`moveText`). The other ten moves keep theirs. Choose it from the `measured together` counts in the data rather than from a year or code in the code, if that's simple.
3. The new note on years, 2022 to 2023, for the staffing of these two programs only, as a row in `trend-notes.csv`: a break, with the codes P02 and P42. It must not show with dollar amounts. The `measures` column has no value for staffing yet, so add `staffing` to the ones that `export_dashboard.py` accepts, and make sure that every place that filters notes by measure respects it. It has to show in Compare and in Trend.
4. About: take out the sentence on the Housing Secretariat in 2022, and add the new one to "Where the counts come from".

Search `docs/`, `notes/known-data-problems.md`, the front page and About for anything else that quotes a 2022 staffing figure or says that the Housing Secretariat has no measure. Correct our own notes (`known-data-problems.md`, the line on counts that don't fit the pay). List anything that outside readers see in the Report, with proposed words.

### 3. The skill (approved)

Add the rule under pbrief-020's question C to step 5 of `prepare-staff-positions`, word for word. In step 6's table, add a row for the method: "The count and the dollars cover different services, and only two programs together fit", `measured together`, "Council's counts, with one average for both". That row only applies the approved rule; list it in the Report.

### 4. Two notes left from 1.5.0 (words approved, Henrik, 2026-12-26)

1. **Property tax page, 2021 alone,** a new row in `support-notes.csv`: "In 2021 the Parking Authority budgeted a shortfall of $2.2 million. We show it as covered from what it earned in earlier years, under “Drawn from reserves”."
2. **The dashboard's COVID-19 note** (`trend-notes.csv`, `covid-support-2021-2023-from`). Its second sentence, "It is all in the City's corporate accounts, not divided among the programs.", could be read to mean that no program had any COVID-19 money. Toronto Public Health has about $6.0 million of it in each of the three years, and the shelter division had some in 2021. Replace that sentence with: "That money is in the City's corporate accounts, not divided among the programs. Some programs also had smaller amounts of COVID-19 money in their own budgets, such as Toronto Public Health." The rest of the note doesn't change. Check the sentence against `output/` for all three years.

### 5. Small leftovers from the reviews

1. **Corporate accounts under By org units, with Staffing:** the parking tag explanation shows twice, and the Break down buttons have no list to change. Show the explanation once, and leave out buttons that do nothing.
2. **An old link whose breakdown can be followed only partway:** the notice says that there's no breakdown, though part of it shows. Say what did happen, with words already in use on the page if they fit. List any new words in the Report.
3. **"Services aren't shown in these groupings. Break it down By program to see them."** (`NO_SERVICES`) doesn't say that the City service groupings show them. Approved (Henrik, 2026-12-26): "Services aren't shown in these groupings. To see them, break it down By program, or choose the City service groupings."
4. **A "²" in a limit in `support-notes.csv`** stops the build with Python's own error. Give a clear message.

**Leave alone:** Streets, Parking & Transportation has no staffing in 2026 under the approved rule. Henrik hasn't asked to change it.

### 6. From Henrik's live review

The planner adds small findings here, each with Henrik's words.

1. "can you put 'Break down' and the lens buttons on separate lines to mirror the 'Select' side?" (2026-12-26). The label is now above its buttons, level with Select, in One panel, Compare and Trend.
2. "Can you make the lens selected buttons a different colour from the Settings buttons?" (2026-12-26). The chosen lens in Select and in Break down was first dark green (`#1f6f5c`). Then, with a screenshot: "so here the by program and by inputs colors should be different from the Settings area buttons". The green was as dark as the blue and looked much like it, so it's now burnt orange (`#a8480a`; white text on it has a contrast of 5.8 to 1). The settings stay blue. Yellow and blue already mark panels A and B in Compare, so neither was used.
3. "Can you title the settings buttons area with 'Settings'?" (2026-12-26). The title is on a line of its own above the settings, as Select and Break down are above their buttons. On a phone, the Settings panel already has it.
4. "Next the settings and lens buttons should only ever be changed by the user. The system can disable certain button selections. This to minimize inference required of the user" (2026-12-26). This replaces two earlier choices: that amounts show where staffing isn't available (cbrief-045), and that By inputs gives way to By program under Staffing (cbrief-058, part 5). It also replaces part of this brief: the Break down row is greyed out, not left out, where staffing has no figure. What changed:
   - **Figures:** Staffing stays on when a selection has none. One panel and Trend then give the reason in place of the figures. Compare still shows its amounts panels, with the reason above them.
   - **Break down:** By inputs stays on under Staffing. The three figures show, and a sentence takes the place of the list.
   - **Select:** choosing the lens that Break down already has no longer changes Break down.
   - **Show:** Chart stays on, greyed out, where there is no chart.
   - **Trend:** By inputs stays on, greyed out, where it has no effect. The Years setting stays as it was when the lens changes.
   - **Grouping:** coming back to a lens finds the grouping last chosen, on each side, until the page is reloaded.
5. **The Measure setting**, as part of the same rule: "yes, approve the new words and both Measure changes" (2026-12-26). What changed:
   - **All the money:** where a selection can't have *Where all the money comes from* or *Where all the money goes*, the page gives the reason and no figures. Before, it showed Revenues or Expenses instead. In Compare, each panel decides for itself. If one side can't have the measure, the measurements leave out the amounts, and show staffing if both sides have it.
   - **Compare with Staffing on:** the panels show the measure chosen, all the money included. Before, they showed Revenues or Expenses without saying so.
   - **Selection sets the measure:** with a type selected under By inputs, or in any trend under By inputs, Measure is greyed out and says "Set by your selection". The reader's own choice comes back afterwards. In Compare, this needs a type selected in both A and B.
   - **Whole City:** with nothing selected, all the money now shows under every lens. Before, By inputs and the City service groupings refused it, although the selection was the whole City. This was the planner's addition, and Henrik approved it: "yes, approve the new wording and the whole City change" (2026-12-26).

   "The new words" are those of item 4: "To see amounts instead, choose “Amounts” in Settings."; the sentence in place of the list under By inputs; "There are no staffing figures here to break down."; and the About bullet "Only you change the settings and the lenses." Henrik also approved "Set by your selection".

   Approved with the whole City change: "To see other amounts, choose another measure in Settings.", and the new end of the About bullet *Why they stop at whole programs*.

6. "Add an 'Average total per position' line." (2026-12-26). It is average pay and average support added together, from the unrounded averages. Henrik asked for it with a screenshot of One panel. The planner also added it to the list below the figures (column "Average total"), that list's download, the citation, and Compare's measurements with their download. Approved: "yes, approve the new words, build the chart and Trend button" (2026-12-26). The words:
   - after the sentences on pay and support, wherever the total shows: "The average total is average pay and average support added together, so it leaves out the same costs that they do.";
   - in About, under *The dollar figures are averages*: "The *average total per position* is average pay and average support added together. It isn't everything a program costs, because it leaves out the same costs that they do. It can differ by a dollar from the two as shown, because of rounding." It was first approved as "One panel and Compare also give the …", before Trend had it. The change is approved too: "yes, approve the new words and the changed sentence" (2026-12-26).
7. "why is Chart disabled for that?" (2026-12-26), about Staffing in One panel. It had no chart. Approved in the same message as item 6:
   - **One panel:** *Chart* draws the list by program or group as bars, largest first, with the figures staying above it. A choice named "Staffing", beside Break down, gives the measure: positions, or average pay, support or total per position. A click on a bar looks inside it. A program with no staffing measure has no bar and is named under the chart. Where there is no list, *Show* is greyed out.
   - **Trend:** a button for the average total. "All three" is still positions, pay and support.
   - **Links:** `staff=` can be `total`, and it now also counts in One panel with `show=chart`.
   - New words, approved in that same message: "Not in the chart, because they have no staffing measure: …"; "There is no list of staffing figures here to chart" (why *Show* is greyed out); "* Count partly estimated." under the chart's title; and in About, "To see the list as bars, one measure at a time, choose *Chart* under *Show*." and "All three views also have the *average total per position*."

8. "I think there should be horizontal bars beside the average staffing costs as well, and a stacked bar beside the total" (2026-12-26). In One panel's figures, average pay and average support each have a bar, and the total has the two end to end, all on one scale. The colours are the ones that pay and support have in Trend's "All three". The bars show with *Table* as well as with *Chart*, because a single program has no list to chart. No new words.

9. "can we have the same choices in this chart? Staffing, Average pay, average support, average total?", about Trend, then "Yeah, I didn't see it there. Would the logic flow better if those choices were under the lens choices row?" (2026-12-26). Trend already had the choices, on the line above the lens buttons. They are now on a line of their own under the lens buttons, in One panel and Trend: first how to break it down, then which measure to draw. The *Bars* choice (Dollars, or Percent of each bar) moved the same way in all three views, so that both are in one place. No new words.

10. "I'm thinking that rather than highlighting a line (which can be done by clicking on the line) clicking on the line name could cause drilldown. Clicking on the table group could cause drilldown as well, true?" (2026-12-26), about Trend. A click on a line's name in the chart, or on a row's name in the table, now looks inside it: the selection moves there, the list on the left follows, and the browser's Back button goes back. A click on the line itself still highlights it.
   - Only the name in the table is a button, not the whole row, because the row has tick boxes and figures to copy.
   - On a phone, a tap on a name in the chart still highlights its line, because the lines there can't be tapped. The names in the table look inside.
   - These don't open: Other, The rest, Total and the operating surplus; the lines of *By inputs* under another lens; "All three"; the parts of all the money; a line that isn't in the year shown, because opening it would mean changing the year, which only the reader does (item 4); and a line that the list on the left has no row for in that year, because a click would change nothing. That last case is a line that holds the whole selection that year, such as Toronto Transit Commission - Conventional Service in 2024, or one that comes to exactly $0.
   - A line that covers two of the City's labels in a year opens the one with the most money.
   - The screenshot also showed a tooltip saying "null" beside a name. That was a bug, now fixed.
   - New words: "Click a name, in the chart or the table, to look inside it."; without a chart, "Click a name to look inside it."; on a phone, "Tap a name in the table to look inside it."; and in About, under *Choose a view*, "Click a name in the chart or the table to look inside it." The planner told Henrik these words, and that they would go live, after Henrik said to deploy. Henrik hasn't approved them separately.

11. "I'm wondering if 'Result' on mobile should be 'Break down' for consistent terminiology.", then "yes, change it to "Break down" in 1.5.1" (2026-12-26). On a phone, the second button at the top said "Results". It now says "Break down", like the heading of the area it leads to.

"I think this is starting to look really good!", "Let's deploy this (after you're done what you're doing)" and "go ahead and deploy in my absence" (Henrik, 2026-12-26): the approval to deploy 1.5.1, once the checks and the review pass. If the review finds something that needs Henrik's decision, the deploy waits.

Henrik approved the two sentences written during the build (2026-12-26): the notice for an old link followed partway, and the guide's sentence on `staffing`.

### 7. Rebuild

- Version 1.5.1 in `package.json` and `package-lock.json`. Don't change the front page's date or `CHANGELOG.md`: the planner does both.
- Run `export_staffing.py`, `check_organization.py`, `export_support.py` and `export_dashboard.py`. Commit the mappings before the last two, because the data records each mapping file's commit.
- The table of all eight years carries `trend-notes.csv`. Its guide says "The 27 notes", so that becomes 28. Then run `export_all_years.py`.
- Commit named files only. Don't push or deploy.

### Checks

- **`output/staffing.csv`:** compare it with the version before. Only the 2022 rows for P02 and P42 change, apart from `produced_on`. The columns are the same.
- **The 2022 totals** match pbrief-020's table, option 3, worked out from `output/staffing.csv` and again from what the dashboard shows:

| 2022 | Positions | Pay per position | Support per position |
|---|---:|---:|---:|
| Housing Secretariat | 50 | $118,259 | $21,481 |
| Shelter, Support and Housing Administration | 1,090 | $118,259 | $21,481 |
| Community and Social Services | 14,250.2 | $93,003 | $11,581 |
| City operations | 27,754.4 | $104,473 | $18,121 |
| Human services (Budgetpedia groupings) | 3,965.7 | $101,456 | $14,126 |
| Whole City | 55,186.2 | $111,812 | $19,070 |

- **Other years** don't change, 2021 and 2023 included. No dollar amount changes anywhere.
- **The all-years zip:** only the notes, the guide and dates change. `--check` passes.
- **The property tax page:** `ai-scripts/check_support.mjs` passes, and no figure changes. The new 2021 note shows for 2021 alone, in no other year or pair, and the page still prints on one sheet.
- **In a browser,** on a computer's width and a phone's: both programs in 2022, the two together in Compare, 2021 against 2022, 2022 against 2023, and Trend for each of the staffing measures and "All three". Check that the new notes show there, and don't show with dollar amounts. Check the staffing list, the copied citation and the download. Check each item in part 5.
- Ask the planner before any build, browser or full-CPU script. One browser at a time, and never ports 8080 or 9223.

**Report:** the model used; before and after for every 2022 group that changed; what a selection with one of the two shows; every new or changed word that a reader would see, as a list for Henrik; and what you didn't check.

## Report

Built by the planner's session, on Claude Opus 5.6, 2026-12-26. Version 1.5.1. Every part is done.

### The figures

`output/staffing.csv` has the same 468 rows and columns. Only the 2022 rows for P02 and P42 changed, apart from `produced_on`. 2022 before and after, over 320 selections in every lens. These are all the ones that changed:

| 2022 selection | Positions | Average pay | Average support |
|---|---|---|---|
| Whole City | 55,136.2 → 55,186.2 | $111,590 → $111,812 | $19,075 → $19,070 |
| City operations | 27,704.4 → 27,754.4 | $104,018 → $104,473 | $18,130 → $18,121 |
| Community and Social Services | 14,200.2 → 14,250.2 | $92,074 → $93,003 | $11,576 → $11,581 |
| Housing Secretariat | none → 50 | none → $118,259 | none → $21,481 |
| Shelter, Support and Housing Administration | 1,090 | $107,322 → $118,259 | $21,872 → $21,481 |
| Support services (Budgetpedia groupings) | 22,433.8 → 22,483.8 | $125,603 → $126,116 | $7,600 → $7,612 |
| Human services (Budgetpedia groupings) | 3,915.7 → 3,965.7 | $98,197 → $101,456 | $14,141 → $14,126 |
| Community & People (City groupings) | 22,203.6 → 22,253.6 | $126,110 → $126,628 | $7,623 → $7,635 |
| Housing & Shelter (City groupings) | 1,090 → 1,140 | $107,322 → $118,259 | $21,872 → $21,481 |
| Community and Emergency Services (2026's structure) | 11,009.6 | $110,763 → $111,846 | $9,894 → $9,856 |
| Development and Growth Services (2026's structure) | 982.9 → 1,032.9 | $113,746 → $113,965 | $3,804 → $4,660 |

No group's staffing disappears, and only the Housing Secretariat's own appears.

**Only one of the two selected.** Each program alone shows the pair's averages, with the note. In a group that has only one of them, that program counts at the pair's averages, never at its own quotient. That happens only under By org units with 2026's structure (the last two rows above). The filters put both programs on the same side, so none splits them.

### What else changed

- `trend-notes.csv` has 28 notes. Its `measures` column can say `staffing`. These notes show in One panel, Compare and Trend with staffing figures. Compare also shows them with Amounts, because its measurements include staffing.
- `support-notes.csv` has a new kind, `alone`: a note for one year shown by itself.
- `count_method` in `output/staffing.csv` has a new value, `measured together`.
- `prepare-staff-positions`, step 6: the table row for that method, which applies the approved rule.
- `ai-scripts/check_staffing.mjs` checks the average total. Its fourth check called `moveText` with the old arguments and still passed; it now fails if a note has a gap in it.

### Words that a reader sees

All approved by Henrik, except where it says otherwise:

- **Parts 2 and 4:** the note beside the 2022 figures, the last sentence of the two 2022 moves, the note on 2022 to 2023, two changes in About, the note on the Parking Authority in 2021, and the COVID-19 note.
- **Part 5:** the reason that services aren't shown, the notice for an old link followed partway, and the sentence on `staffing` in the guide.
- **Part 6:** the words listed under items 3 to 7, and "Break down" on the phone (item 11).
- **Not approved separately:** the four sentences in item 10. Henrik was told about them, and said to deploy.
- `docs/` and the front page quote no 2022 staffing figure, so nothing there changed.

### Checks

| Check | Result |
|---|---|
| `check_staffing.mjs`, `check_support.mjs`, `check_all_money.mjs` | every check passes, run again after the last change |
| `export_all_years.py --check` | passes: 151,417 rows, 28 notes, 12 moves |
| Names in Trend | A sample of selections in every lens, for all eight years, with each measure used in at least one. What opens has the line's own amount or positions. No name leaves the selection unchanged. (Corrected after the review: with staffing under the City service groupings, a few names open to a page that says staffing isn't available. See finding 1.) |
| Browser, at 1280, 950 and 390 pixels | the notes, bars, settings, charts, clicks, Back, citations, downloads and the property tax page's print. No page errors, and nothing wider than the page |
| Phone buttons, at 390, 360 and 320 pixels | "Break down" fits, in all three views |

### Small things left

- The citation for the Housing Secretariat in 2022 gives the same explanation twice.
- In Compare with Staffing on, *Show* isn't greyed out. It applies to the amounts panels.

**Not checked:** Safari, a real phone, a real screen reader, and the orange of the chosen lens beside panel A's yellow in Compare.

## Review

Reviewed 2026-12-26 (Claude Opus 5.6), in a fresh session, on ce8b831 and the release candidate built from it, beside 1.5.0 (74ca345). The figures were recomputed with scripts of the review's own. Nothing was fixed, committed or deployed.

**It passes. It's safe to publish tonight.** No wrong figure, no broken view and no page error was found. All the findings below can wait.

### Findings

1. **In Trend, some names lead to an empty page. Can wait.** With Staffing on and the City's service groupings, every cell of the table is a dash, but the names are still buttons. The two that were clicked ("Community & People" and "Services & Payments") open to "Staffing isn't available here." One panel does have staffing figures for these groups. To see it, open `?v=1&mode=trend&left=functions&grouping=city&figures=staffing&year=2022` and click "Community & People". So "No name leads nowhere", in the Report, isn't quite right. Either leave names with no figure in any year as plain text, or show the group's figures. (`web/dashboard/src/Trend.tsx`, about 255–275)
2. **One line of the changelog is a little too broad. Can wait, or change the words before the deploy.** It says that all the money shows "for the whole City under every lens". In Trend, with *By inputs* on the left and nothing selected, it doesn't: *Measure* is greyed out as "Set by your selection", and the page shows revenues, expenses and the operating surplus. The brief does say this (part 6, item 5). Adding "except *By inputs* in Trend" would make the line exact. (`CHANGELOG.md`, 2026-12-26, "Dashboard and front page"; `web/dashboard/src/App.tsx:573`)
3. **A link can keep a step that the new measure doesn't have. Can wait; 1.5.0 does the same.** Open `?v=1&left=inputs&right=inputs&year=2020&drill=line:Internal charges` and change *Measure* to Revenues. The address keeps the step. Opened again, it shows the right view, with a notice about the step. (`web/dashboard/src/App.tsx`, near 573)
4. **A link can keep a selection that isn't in the chosen year. Can wait; 1.5.0 does the same.** After a change of year, the page explains that the selection isn't there and shows $0. The same address, opened again, shows the level above, with a notice. The figures are right both times.
5. **In Compare, expenses against revenues are labelled with A's measure only. Can wait; 1.5.0 does the same.** With `?v=1&mode=compare&left=inputs&select=expense&year2=2025&select2=revenue`, the first row of the measurements is called "Expenses", though B's figure is revenues. The column heads and both panels say which is which.
6. **For Henrik to know, not a reason to wait.** The sentences that tell readers to click a name (item 10) were described to them, but not approved word for word. They're accurate.

The Report already says that the Housing Secretariat's 2022 citation repeats an explanation, and that *Show* isn't greyed out in Compare with Staffing on. Both were confirmed, and both can wait. The Housing Secretariat's and Shelter's 2022 staffing views now print on two pages instead of one, because they have more notes, and the Housing Secretariat now has figures.

### Checks

| Check | Result |
|---|---|
| The candidate is what was committed | Passes. It says 1.5.1 and ce8b831, with nothing uncommitted. Its 11 data files are the same as the ones in git, and a separate build differs only in shortened variable names |
| 2022 staffing, recomputed from the yearly file and the staff table | Passes. The two programs: 1,140 positions, $118,259 and $21,481. The City: 55,186.2 positions, $111,812, $19,070 and $130,881. The affected groups under By org units and the Budgetpedia functions also match. For the City's own function groups, only the positions were recomputed |
| Everything else is unchanged | Passes. `output/staffing.csv` has the same 468 rows, and only the two 2022 rows differ, apart from the date. All eight yearly data files and the lenses are identical to 1.5.0's |
| The zip of all years | Passes its own check (151,417 rows). Only the notes and the guide changed |
| Notes and their sources | Pass. The counts, 50 and 1,090, then 230 and 946.1, are on the PDF pages cited. The COVID-19 and Parking Authority amounts match the yearly files |
| Changelog, front page date and About | Pass, except for the words in finding 2. "Last updated December 26, 2026" is right |
| Only the reader changes settings and lenses | Passes. 768 random clicks at 1280 and 390 wide, with Back and about 280 links opened again. No setting or lens changed by itself |
| Links give the same view | Passes, except for findings 3 and 4 |
| All the money, under every lens | Passes. 12 selections, both measures, in One panel and Trend, and seven pairs in Compare. The whole City is $18,621.8M under each lens |
| Names in Trend | 137 names clicked in 19 views. Each opened to the line's own amount and changed no setting. Finding 1 is the exception. A click on a line still highlights it |
| Staffing averages, bars and charts | Pass, for all four measures. The programs left out of the chart are listed, with reasons |
| Phone, 390 wide | Passes. "Select", "Break down" and "Settings" work, a tap on a name in the table opens it, and no page is wider than the screen |
| Citations, downloads and printing | Pass (6 citations, 5 downloads, 7 printed views) |
| Property tax page | Passes. The 2021 note shows for 2021 alone. It prints on one page |
| The code, read in full | No bug found beyond the findings above |
| The project's own checks for staffing, the property tax page and all the money | All pass |
| Page errors | None. The browser's console has two chart warnings that 1.5.0 has too |

**Not checked:** Safari, a real phone, a screen reader, widths between 390 and 1280, and the live site, which has to be looked at after the deploy.
