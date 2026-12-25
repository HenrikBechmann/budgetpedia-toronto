---
title: The year beside its figure, a breadcrumb that works at every level, whole programs in the Budgetpedia groupings, and a staffing list
status: done
written: 2026-12-25
written_at: 16c0f2e
depends_on: cbrief-057 and cbrief-059 (to be reviewed and deployed first)
---

# cbrief-058: The breadcrumb, whole programs, and the staffing list

## Brief

**Goal:** a reader can see where they are, step up to any level from the breadcrumb, and follow staffing from the whole City down to one program. In the Budgetpedia groupings, every program is whole in one group.

**Why:** Henrik's suggestions on 2026-12-25, from using version 1.3.0 on a computer.

**Approval:** Henrik approved parts 1, 2, 3 and 5 in the planner session on 2026-12-25 ("yes, all approved, write cbrief-058"), and asked for part 4, staffing for a group such as Support services, in the same message. Part 4 has two rules, both approved the same day:

- **Budgetpedia groupings:** "yes, keep each program whole. Services should only show up in the City Service Groupings." Then, for the seven programs that change, with Environment, Climate and Forestry in Public commons for every year: "yes, approved, rewrite part 4 of cbrief-058". This replaces "Assign services, not whole programs" (Henrik, 2026-12-20) for these groupings. It also replaces the home-group rule for staff that Henrik approved earlier on 2026-12-25, which was never built.
- **City groupings:** whole programs only, and at least half of the positions.

Parts 8 and 9 are Henrik's own requests, later the same day. Parts 10 and 11 come from cbrief-059's Report and its review, and Henrik approved them on 2026-12-25 ("yes, all approved, deploy 1.3.2 and start cbrief-058"). Where the Checks say 1.3.1, compare with 1.3.2, the version that is live. Exact words on the page are the planner's: list them all in the Report. The exception is the new note on the groupings in part 4, whose wording Henrik approved on 2026-12-25 ("yes, wording approved").

**Inputs:** in `web/dashboard/src/`: `Panel.tsx`, `Money.tsx`, `Staff.tsx` (each has its own copy of the year and the trail), `App.tsx` (`selectionName`, and the actions `trail`, `drill` and `pick`), `Outliner.tsx`, `model.ts` (`pathName`), `staffing.ts` (`staffCodes`, `wholePrograms`, `staffFor`), `Metrics.tsx`, `PhoneView.tsx`, `about.md` and `index.css`. In `mappings/`: `lens-groupings.csv`, `lens-grouping-levels.csv`, `lens-notes.csv`, `service-functions.budgetpedia.csv`, `service-functions.city.csv` and `codes.programs.csv`. Also `scripts/export_dashboard.py`, `ai-scripts/check_function_groupings.py` and `output/staffing.csv`.

**New file:** `mappings/program-functions.budgetpedia.csv` (part 4).

### 1. The year, beside its figure

- The year menu moves from the breadcrumb's line to the heading below: **[2026 ▾] Expenses: $2,807.7M**. The breadcrumb has its line to itself.
- The same in all three panels: amounts, the two measures of all the money, and staffing.
- In Compare, the A and B tags stay with the breadcrumb.
- A breadcrumb that wraps is aligned left. Its second line is centred now, because each name is a button.
- Build the year, the trail and the heading once, and use them in all three panels.

### 2. The breadcrumb

Today the whole selection is one button, so "Toronto Transit Commission - Conventional › Toronto Transit Commission - Conventional Service" can't be used to step up to the program. It has been so since the first version.

- **Every level is its own link.** The trail starts with "City of Toronto", or with the filter's name when a filter is on, as `pathName` gives it. The last level is where the reader is, so it isn't a link.
- **Clicking a level drops everything after it.** The action `pick` already does this for a selection: it sets the path and clears the breakdown steps.
- **Levels that `pathName` leaves out** (repeated names, "Not assigned", and levels passed over) stay out. A link goes to the level whose name it shows. Where one name stands for two levels, it goes to the upper one, unless that makes a click do nothing. Say in the Report what you chose.
- **The selection is bold, and the breakdown steps are in regular weight,** so a reader sees where the breakdown starts. Now the last step is the bold one. Links stay underlined, and the current level has `aria-current`.
- **A light border around the trail, always there.** It pulses once, briefly, when a click in the breakdown panel changes the trail. It doesn't pulse when the page opens, when the Select panel changes the selection, or for a reader whose computer is set to reduce motion. In Compare, only the panel that changed pulses, in its own colour.
- The border doesn't print. The bold does.

### 3. The Select panel follows the selection's part of the breadcrumb

- Clicking a level in the bold part changes the selection, so the Select panel shows it. Its branch stays open, and the item scrolls into view inside the panel, without moving the page.
- Breakdown steps still don't move the Select panel.
- In Compare, a click in a panel's trail makes that panel the active one, as now.
- This narrows the design's main rule of 2026-12-21, "the left side drives the right, and the right never changes the left". The comment at the top of `Outliner.tsx` says the old rule, so change it.
- On a phone, a click in the trail stays with the results. It doesn't jump to the list.
- Back and Forward undo and redo each click, and a copied link opens the same view.

### 4. Whole programs in the Budgetpedia groupings, and staffing by function (approved, Henrik, 2026-12-25)

**The problem.** By functions › Support services, in 2026, has no staffing. One program causes it. The Housing Secretariat (260.0 operating positions) has two services in Human services and three in Corporate management. The City counts staff by program, so the present rule (cbrief-043, item 8) refuses the whole group.

There are two rules, one for each choice of groupings.

#### Budgetpedia groupings: each program is whole in one group

- **The rule:** each program sits in one group, for its dollars and its staff, and in the same group every year. The levels are domain › group › program, and stop there.
- **Services show only in the City groupings** of By functions. By program and By org units keep theirs. From a program under By functions, a reader gets to its services by breaking it down By program.
- **54 of the 61 programs don't change.** All their services are already in one group. These seven change:

| Program | Its group, every year | What moves in | Expenses that move, $ millions |
|---|---|---|---|
| P02 Housing Secretariat | Human services | the services in Corporate management: all of the program to 2021, part of it from 2022 | 10.9, 14.3, 42.4, 71.5, 194.0, 287.9, 11.7, 13.7 (2019–2026) |
| P13 Facilities, Real Estate, Environment and Energy | Internal services | Environment & Energy, from Corporate management | 42.5 (2019, its only year) |
| P17 Economic Development and Culture | Public commons | Business Services and Entertainment Industries Services, from Planning and development | 19.8, 26.2, 22.5, 29.7, 33.7, 28.8, 31.3, 30.2 (2019–2026) |
| P19 Environment, Climate and Forestry | Public commons | Environment & Energy, from Corporate management: all of the program to 2025 | 16.8, 15.8, 16.9, 17.9, 21.2, 23.3, 27.5 (2020–2026) |
| P22 Fleet Services | Internal services | Ferry Management, from Public commons | 16.5 (2026) |
| P40 Policy, Planning, Finance and Administration | Planning and development | Emergency Management, from Corporate management | 3.1 (2019) |
| P43 Social Development | Planning and development | the partnerships office, from Corporate management | 0.9 (2019) |

P19 also has one row of $0.04 in Internal services in 2026, which moves with it.

**The mapping files**

- **New: `mappings/program-functions.budgetpedia.csv`,** one row for each of the 61 programs. Columns: `program_code`, `years`, `program`, `domain_code`, `domain`, `group_code`, `group`, `ours`, `reason`, `source`, `status`. `years` is the years when the program exists. Status: "approved (Henrik, 2026-12-25; whole programs, cbrief-058)". No dollar amounts.
- It has to be keyed by program. The present file can't make every program whole, because a service keeps its code when it moves. Environment & Energy (S042) is in P13 in 2019 and P19 from 2020, and those two are now in different groups.
- For the 54, take the group from the present file. `ours` is "yes" for the seven, and for a program that Henrik's 2021 model doesn't have, with the reason. For the seven, the reason says that the program is in the group where most of its work is in its latest year, and which services it brings along.
- **`lens-groupings.csv`:** the `budgetpedia` row takes the new file, with the key `program_code`. **`lens-grouping-levels.csv`:** remove its levels 4 to 6 (service, activity, commitment item). `export_dashboard.py` already accepts a grouping keyed by program, so check it before changing it.
- **Keep `service-functions.budgetpedia.csv`,** because outside readers may use it, and `CHANGELOG.md` names it. Change only its status, on every row, to "replaced (Henrik, 2026-12-25; see program-functions.budgetpedia.csv)", so that nobody takes it as current. No script may read it any more.
- **`check_function_groupings.py`** assumes that every key is a service code. Make it work with either key.
- Add the new file to the `mappings/` row of the table in `CLAUDE.md`.

**In the dashboard**

- **Older links and bookmarks still open.** One that goes to a service, an activity or a commitment item under these groupings opens at its program, and one for the seven programs opens the program in its new group. Say so on the page, as for other links that can't be followed exactly. In 1.3.1, `select` in `model.ts` looks a level up by its place in the path, so a path longer than the lens would stop the page with an error. Breakdown steps in old links may also name the column `service@functions`, which these groupings no longer have.
- **At a program,** where By functions has nothing below, say where the services are: "Services aren't shown in these groupings. Break it down By program to see them."
- **Staffing** then works for every group in One panel, Compare and Trend, with the rule for whole programs as it is. No left-out list or special note is needed.
- **The two measures of all the money** become available for these groups too, because cbrief-055 left them out only for holding services. Check them as it did: the two bars are equal, and money between a group's own programs is taken out. They stay unavailable in the City groupings.
- **Trend** says "Each service is in the same place in every year, so there is no choice of structure here." For these groupings, say "program" in place of "service".

**The weak points, to state in About (the note has only the main one)**

- Two programs are placed in earlier years by what they became later: the Housing Secretariat to 2021, and Environment, Climate and Forestry to 2025, before Urban Forestry joined it.
- Some services sit in a group that doesn't suit them alone, such as the ferries in Internal services, or Business Services in Public commons.
- **When a service moves to another program, its budget can change group.** It happens in two years. In 2020, Environment & Energy went from Internal services to Public commons ($42.5M in 2019, $16.8M in 2020), and Emergency Management and the partnerships office from Planning and development to Corporate management ($3.1M and $0.9M in 2019). In 2026, most of the ferry budget went from Public commons to Internal services ($16.5M in 2026).

**The note on the groupings** (`two-groupings` in `lens-notes.csv`), **wording approved (Henrik, 2026-12-25).** Replace the sentence "Each service is placed by its code, the same way in every year." with:

> In the Budgetpedia groupings, each program is whole, in the group where most of its work is in its latest year, and in that same group every year. In the City service groupings, each service is placed on its own, so one program's services can be in different groups. When a service moves to another program, its budget can change group in the Budgetpedia groupings: Environment & Energy, Emergency Management and the partnerships office did in 2020, and most of the ferry budget did in 2026.

Update the note's source as well.

#### City groupings: whole programs only, and at least half

Services stay here, so many programs are in more than one group. There are 86 cases of a program split in a year, and in 19 of them the largest share of its direct service costs is under half. So a program can't be given one group here.

- A group shows the staffing of the programs that it holds whole. It leaves out each program that it holds only in part, and doesn't split it.
- The page names each one left out beside the figures, with its positions. For example, in Water, Environment & Trees in 2026, which has 1,883.5 positions in whole programs: "Left out: Environment, Climate and Forestry (524.6 positions). Part of it is in another group, and the City counts staff by program." The citation and the download say it too.
- A group shows figures only if its whole programs have at least half of the positions, counting each program left out at its full number. Otherwise Staffing stays greyed out, with a reason that fits.
- Programs that have no measure (the ones in `left` now) don't count towards the half, and are listed as they are now.

What it would do, worked out by the planner on 2026-12-25 from the all-years table, `output/staffing.csv` and the City's service mapping. Work it out again from the dashboard's own data, and explain any difference:

| Level | Groups, over 8 years | Every program whole | At least half | Under half |
|---|---|---|---|---|
| Sections | 40 | 0 | 20 | 20 |
| Categories | 233 | 75 | 21 | 137 |

Groups with no program that has a measure aren't in the table. The half keeps out figures that would mislead: "Public & Community Safety" would show 10.5 positions, because small parts of Police, Fire and Paramedics are under FIFA.

- **Compare:** the same rule for A and B. If their notes differ, say so.
- **Trend keeps the present rule here:** a group has staffing only in the years when it holds every program whole. So a group can have figures in One panel and a gap in Trend, and Trend's note has to say why. Keep the present wording of `STAFF_WHERE` and `STAFF_BY_FUNCTIONS` in `staffing.ts` for that.

By program and By org units don't change, because they hold whole programs.

### 5. A list under the staffing figures

Staffing in One panel has three totals and nothing to click. Add a table below them.

- **One row for each group or program inside the selection,** with operating positions, share of the positions, average pay and average support. The last row is the total, and matches the figures above.
- **Clicking a row goes inside it,** as in the amounts panel, down to a single program. There, one line says why it stops, such as: "The City counts staff by program, so this is as far as staffing goes."
- **The breakdown's lens applies:** By program, By org units and By functions. By inputs is greyed out, with the reason. If it was the one chosen, show By program, and bring By inputs back with Amounts.
- A program or group with no measure shows a dash, with its reason in the notes. Estimates keep their asterisk. Parking tag operations stay on their own line, and out of the totals.
- **By functions, City groupings:** a program that is in two of the groups listed can't be put in either row. List it once below the rows, as "In more than one group", so that the rows add up to the total.
- Dollars and Per 100,000 population apply as they do to the three figures. The share doesn't change with them.
- "Download the table" gives the rows, with the notes on what is left out.
- Table only. "Show: Chart" is greyed out for it, with a reason, if it isn't already.

### 6. The width of the window

At about 980 pixels, the page is slightly wider than the window, and its right edge is cut off (`.app` has `min-width: 1000px`). Lower the minimum as far as the top bar and the two rows of settings still work, and say in the Report how far. The phone layout doesn't change.

### 7. About

Correct the sentences in `about.md` that these parts change, and leave the rest:

- how the trail works, and where staffing is given
- **By functions:** the two groupings now work differently, so use the rule and the weak points in part 4. Link to `program-functions.budgetpedia.csv` in place of the old file. "Each service is placed by its code" and what follows it apply to the City groupings only.
- **"Why they stop at whole programs":** under *By functions*, only the City groupings now show Revenues or Expenses instead.

The planner writes the `CHANGELOG.md` entry when this is deployed, because these are changed figures. Give the totals for it in the Report: by group and year, the expenses before and after.

### 8. A note where a service moved between programs (asked for by Henrik, 2026-12-25)

Henrik: "Could there be a note where appropriate like 'Forestry was moved to <program> in <year>'?" Today the moves are only in a list under the trends By org units. A reader who sees Parks fall and Environment rise in 2026 isn't told why.

- **The words,** built from `mappings/program-scope-changes.csv`, with the amounts worked out from `output/` by the export: "Urban Forestry moved from Parks, Recreation and Forestry to Environment, Climate and Forestry in 2026. Its expenses were $83.0 million in 2025 and $81.5 million in 2026."
- **Names:** the old program has the name it had the year before the move, and the new one the name it had in the year of the move. The file's own names are the latest ones, so take them from `codes.programs.csv` by code and year. A service that was renamed as it moved gives both names.
- **For either program, or the service itself:** where it's the selection, or a line or row that is shown.
- **Trend:** when both years are in the chart. **Compare:** when the two years fall on either side of the move. **One panel:** in the year of the move only.
- **Staffing too.** The City doesn't count staff by service, so give no number: "Its staff moved with it, so the two programs' counts can't be compared across the change."
- **Not for a group or a total that holds both programs,** because the move changes nothing there. It still shows if the two programs are its lines.
- **One note, not two.** Where a note in `trend-notes.csv` already describes the same move on the same screen, show only that one.
- Include the notes in the citation and the downloads, as the other notes are.
- `program-scope-changes.csv` has 12 moves, from 2020 to 2026. The ferries aren't one of them, because they were an activity in Parks, not a service.
- **The ferries get a note of their own,** in `trend-notes.csv`: a break, 2025-2026, for P39, P22, S104 and S053 (approved, Henrik, 2026-12-25: "ok"). "In 2026 most of the ferry budget moved from Parks, Recreation and Forestry to Fleet Services. Ferry expenses were $13.2 million in 2025, all in Parks. In 2026 they are $16.5 million in Fleet Services and $0.7 million in Parks and Recreation." Rebuild the all-years zip afterwards, because it holds the trend notes and its guide may count them.

### 9. The full version number (asked for by Henrik, 2026-12-25)

Henrik: "I think the version designation on the dashboard could have the three point version." Today it shows only the first number, "1 (beta)", so a reader can't tell one update from the next.

- **Show all three numbers and the label:** "1.4.0 (beta)". The number still comes from `package.json` only.
- **Everywhere the version shows,** because all of it comes from `web/dashboard/src/version.ts`: the header, the foot of the page, About, citations, downloads and saved charts. Correct the comments there and in `vite.config.ts`, which describe the short form.
- The number in links (`v=1`) is the link format, not the version. Leave it.

### 10. A row for "The rest" in staffing trends (approved, Henrik, 2026-12-25)

A staffing chart in Trend draws a line called "The rest", but it has no row in the table below the chart or in the download. On a phone, its amounts show nowhere. Add the row to both, as dollar trends have for "Other", so that the rows account for every line in the chart. The amounts equal the ones in the popup on a computer.

### 11. Clicking near a line in a trend chart (approved, Henrik, 2026-12-25)

On a computer, clicking near a line to pick it is about 5 pixels off. Fix `nearestLine` in `Chart.tsx`, as cbrief-059's Report describes.

**Version:** 1.4.0.

**Checks**

- **The breadcrumb:** in each lens, for selections at every depth and with breakdown steps, each link opens the level that it names, with the same figures as choosing it in the Select panel. Include the TTC's repeated name, a filter, both groupings By functions, Compare, a phone, Back and Forward, and links made with 1.3.1.
- **The pulse:** only for the clicks listed, and never with reduced motion. Colour isn't the only sign of anything.
- **Keyboard:** the links and the year menu work in order, and focus isn't lost after a click.
- **The staffing list:** for every year, lens and level, the rows add up to the total, and each program matches `output/staffing.csv`. The City's total is the same in every lens: 61,224.2 positions in 2026.
- **Part 4, Budgetpedia groupings, the mapping:** 61 programs, each in one group, the same every year. By group: Corporate management 14, Public commons 12, Internal services 8, Emergency and security 5, Human services 4, Planning and development 4, Mobility 4, Corporate accounts 4, Health 2, Permits, licensing and standards 2, Utilities 2. Only the seven programs above differ from the present file. `check_function_groupings.py` passes for all eight years, in both groupings.
- **Part 4, Budgetpedia groupings, the amounts:** revenues, expenses and transfers by group add up to the statement in every year. Compare each group with 1.3.1: the only differences are the services in the table above. The planner's figures are below.
- **Part 4, Budgetpedia groupings, staffing:** every group with staff has figures in every year, in One panel, Compare and Trend, and the groups add up to the City's total. Each average is the programs' pay or support from `output/staffing.csv`, added up, divided by their positions.
- **Part 4, the two measures of all the money:** for every Budgetpedia group and year, the two bars are equal.
- **Part 4, older links:** links made with 1.3.1 to a service, an activity and a commitment item under the Budgetpedia groupings, to a group and to each of the seven programs, with and without breakdown steps, in One panel, Compare and Trend. None gives an error or an empty page.
- **Part 4, City groupings:** compare every group in all eight years with 1.3.1. List how many gain figures. No group that had figures changes. Each program left out is named, with the right number.
- **Nothing else moved:** outside the Budgetpedia groupings, the amounts, the two measures of all the money, trends, downloads, saved charts and PDFs are the same as in 1.3.1, except for the version number (part 9).
- **Part 8:** all 12 moves show the right names, years and amounts for both programs, in One panel, Compare and Trend. None shows for a year or a group that the move doesn't affect, and none shows twice.
- **Part 9:** "1.4.0 (beta)" in each of the places listed, and the header still fits on a phone.
- **Part 10:** in every staffing trend that draws "The rest", its row, the download and the popup agree in every year. No trend without that line gains a row.
- **Part 11:** clicks just above and just below a line pick the nearest line.
- **Width:** 900 to 1,440 pixels, with the longest names, in One panel and Compare.
- The type check and the build pass, with no console errors.

The planner's figures for the Budgetpedia groupings, with every program whole (2026-12-25; work them out again, and explain any difference).

Expenses, in $ millions:

| Group | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Corporate accounts | 568.3 | 555.8 | 564.3 | 773.0 | 683.0 | 845.8 | 866.9 | 705.0 |
| Corporate management | 188.3 | 225.4 | 261.5 | 319.0 | 300.8 | 323.5 | 385.0 | 555.2 |
| Emergency and security services | 1,849.6 | 1,909.7 | 1,950.6 | 2,041.4 | 2,142.8 | 2,243.7 | 2,407.9 | 2,649.2 |
| Health services | 514.4 | 531.6 | 628.7 | 673.3 | 726.7 | 656.6 | 691.0 | 753.5 |
| Human services | 2,765.7 | 2,632.0 | 2,993.5 | 3,114.5 | 3,774.1 | 4,092.6 | 4,684.7 | 4,469.3 |
| Internal services | 267.8 | 359.0 | 373.8 | 389.5 | 394.9 | 433.3 | 456.6 | 501.5 |
| Mobility | 2,420.8 | 2,513.7 | 2,542.0 | 2,642.2 | 2,826.8 | 3,059.3 | 3,368.6 | 3,572.3 |
| Permits, licensing and standards | 113.8 | 111.5 | 115.6 | 125.3 | 132.4 | 149.2 | 166.7 | 186.1 |
| Planning and development | 127.8 | 128.2 | 135.4 | 147.8 | 168.2 | 205.0 | 223.2 | 268.3 |
| Public commons | 912.0 | 890.8 | 861.6 | 939.8 | 968.0 | 1,028.9 | 1,115.7 | 1,204.9 |
| Utilities | 718.6 | 730.9 | 724.1 | 735.1 | 735.2 | 715.5 | 755.1 | 830.9 |
| **Total** | 10,447.1 | 10,588.8 | 11,151.1 | 11,900.8 | 12,852.8 | 13,753.8 | 15,121.6 | 15,696.2 |

Operating positions. Corporate accounts have none:

| Group | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Corporate management | 1,623.1 | 1,723.3 | 1,799.6 | 1,977.4 | 1,997.2 | 2,020.2 | 2,053.2 | 2,124.9 |
| Emergency and security services | 12,824.1 | 12,931.3 | 12,695.3 | 12,861.3 | 13,092.3 | 13,636.5 | 13,925.8 | 14,417.6 |
| Health services | 4,284.8 | 4,345.4 | 5,057.1 | 5,656.8 | 5,709.8 | 5,484.6 | 5,496.7 | 5,473.8 |
| Human services | 3,894.1 | 3,812.9 | 3,904.4 | 3,915.7 | 4,073.1 | 4,373.6 | 4,813.6 | 4,770.7 |
| Internal services | 2,520.8 | 2,531.0 | 2,531.8 | 2,538.0 | 2,615.1 | 2,654.4 | 2,695.9 | 2,763.6 |
| Mobility | 14,953.6 | 15,167.9 | 15,267.2 | 15,404.0 | 15,509.2 | 16,080.1 | 16,761.7 | 17,104.5 |
| Permits, licensing and standards | 998.5 | 1,015.5 | 1,075.5 | 1,088.5 | 1,181.5 | 1,197.5 | 1,318.0 | 1,344.5 |
| Planning and development | 780.1 | 839.0 | 869.0 | 912.0 | 1,043.0 | 1,055.0 | 1,137.0 | 1,310.4 |
| Public commons | 7,543.1 | 7,801.5 | 7,456.2 | 7,942.6 | 8,056.4 | 8,267.0 | 8,809.5 | 8,934.6 |
| Utilities | 2,801.9 | 2,803.2 | 2,803.0 | 2,839.9 | 2,867.3 | 2,889.6 | 2,918.3 | 2,979.6 |
| **Total** | 52,224.1 | 52,971.0 | 53,459.2 | 55,136.2 | 56,144.9 | 57,658.4 | 59,929.7 | 61,224.2 |

**Workboxes** has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers.

**Out of scope:** splitting a program's staff between services or groups; the sideways swipe at the end of a trend table on phones, which waits until Henrik has tried it; changing the City groupings, or any Budgetpedia group other than the seven programs' in part 4; a new rule for staffing in Trend; a chart of the staffing list; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, the work is committed, and Henrik can try it. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

### Where this stands (2026-12-25)

**All eleven parts are done and checked in a browser.** Not pushed and not deployed. Two agents did the work: the first wrote the code and stopped for a restart of the Mac, and the second tested it as if it were someone else's, and finished it.

**One bug found in the browser, and fixed (c671fd3).** With whole programs in the Budgetpedia groupings, the By functions button was greyed out at every single program, and its Grouping menu with it. So a reader could no longer get from a program to the City service groupings, as they can in 1.3.2. Now By functions can be chosen wherever either of its groupings has something to split.

**To set up the comparison again,** in a scratch folder outside the project:

- The old version: `mkdir base`, then `git archive f2996e5 | tar -x -C base` from the project, copy `web/dashboard/node_modules` into `base/web/dashboard/`, and run `npm run build` there.
- Playwright: `npm install playwright@1.63.0` in the scratch folder, not in the project. That version uses the Chromium 1243 in this Mac's cache.
- Serve both with `python3 ai-scripts/compare_versions/serve.py`, giving the full paths of `base/web/public` and `web/public` (ports 5291 and 5292).
- Run `views.mjs` by its full path, in the background, because it takes more than two minutes. Then `gen.cjs LENS N`, one lens at a time, and `cmp.cjs`.
- With this many expected differences, sort them by kind first and read one of each kind. The list of kinds is under Checks.

Run 2026-12-25 (Claude Opus 5.6), version 1.4.0, compared with 1.3.2 (f2996e5).

### New and changed words (approved, Henrik, 2026-12-25)

Henrik approved every wording in this section on 2026-12-25, as it stood at commit 2483b33, through the planner session. Any wording changed or added after that commit is listed separately, under "Wording changed after the approval".

**Panel top (breadcrumb, year, headings)**
- Staffing and the two measures of all the money now have the same top as the amounts. For a screen reader, the breadcrumb is called "Where you are".

**Older links that can't be followed exactly** (the line above the figures)
- "This link asked for “X”, inside a program. The Budgetpedia groupings now show whole programs only, so this shows P."
- "P is now whole in one group, Domain › Group." After the sentence above, "It is now whole in one group, …".
- "This link asks for a breakdown by service in the Budgetpedia groupings, which show whole programs only, so it stops above “X”."
- "This link asks for a breakdown that the dashboard doesn't have, so it stops above it."

**Budgetpedia groupings**
- At a program: "Services aren't shown in these groupings. Break it down By program to see them." (the brief's words)
- Trend, where there is no choice of structure: "Each program is in the same place in every year, so there is no choice of structure here."
- Trend's note on the grouping: "Budgetpedia groupings: each program is whole, in one group, the same one in every year. An asterisk in the list marks a placement of our own, and its note gives the reason."
- The two measures of all the money, in the City groupings: "This measure covers whole programs, and the City service groupings hold services."

- The note under the list on the left, in By functions, one sentence changed: "In the City service groupings, a service of an earlier year sits with the service that took its place, or in a place of our own." It began "A service of an earlier year sits …", which no longer fits the Budgetpedia groupings.

**Staffing in the City groupings**
- Beside the figures, and in the citation, the download and Compare: "Left out: Environment, Climate and Forestry (524.6 positions). Part of it is in another group, and the City counts staff by program." With two or more, "Part of each is in another group". An estimated count says "positions, estimated".
- Why Staffing is greyed out:
  - "The City counts staff by program, and no program is whole here: part of each is in another group."
  - "The City counts staff by program, and the programs that are whole here have less than half of the positions."
  - "The City counts staff by program, and no program that is whole here has a staffing measure."
  - In Compare, the reason follows "A:" or "B:", and ends "Both A and B need to have staffing."
- Compare, when the two notes differ: "A and B don't leave out the same programs, so their staffing figures don't cover the same ones."
- Trend, after the present sentence: "One panel and Compare also give figures where the whole programs have at least half of the positions, and name each program left out."

**The staffing list** (One panel, below the three figures)
- "By program; click a row to look inside it." Columns: Program (or the level's name), Positions, Share, Average pay, Average support. Per 100,000: "Positions per 100,000".
- At a program: "The City counts staff by program, so this is as far as staffing goes."
- By inputs, greyed out: "The City counts staff by program, not by kind of cost, so staffing can't be broken down By inputs".
- Rows below the list, in the City groupings: "In more than one group" and "Whole programs in the groups with a dash".
- Their note: "In more than one group: P (n positions). Part of it is in each of two or more of the groups listed, and the City counts staff by program."
- A City category, where only services are below: "These groupings have only services below this, and the City counts staff by program. Break it down By program to see the programs."

**Services that moved between programs** (One panel, Compare, Trend)
- "Urban Forestry moved from Parks, Recreation and Forestry to Environment, Climate and Forestry in 2026. Its expenses were $83.0 million in 2025 and $81.5 million in 2026."
- Renamed as it moved: "… in 2020, where it is called Z." If the service takes its new program's own name, the note leaves that out: "Emergency Management moved from … to Office of Emergency Management in 2020."
- Only part of it moved (two cases, both in 2022): "Part of S moved from X to Y in 2022. The service's expenses were $655.8 million in 2021. In 2022 they are $16.3 million in Y and $665.7 million in X." It says "Most of S" where more than half moved.
- With staffing, in every case: "The City doesn't count staff by service, so the two programs' staffing figures can't be compared across the change." (changed after the approval; see below)
- More than three are folded under one line: "5 services moved between programs in 2020", or "… between 2019 and 2026".

**Trend:** the new row in staffing trends is "The rest, the rows not charted".

**About**
- *Break it down on the right:* "The links at the top of the panel say where you are: click one to go back to that level. If the level is part of your selection, the list on the left follows. The year, below them, is a menu."
- *By functions,* Budgetpedia groupings: "Each program is whole, in the group where most of its work is in its latest year, and in that same group every year. They stop at the program: to see its services, break it down *By program*." City groupings: "Here each service is placed by its code, …". The link goes to `program-functions.budgetpedia.csv`.
- *Why they stop at whole programs:* "… under *By inputs* and the City service groupings of *By functions* …".
- *Staffing measures,* two new points:
  - "**A list of the programs.** In One panel, a table under the three figures gives them for each program or group in your selection, with its share of the positions. Click a row to look inside it, down to a single program."
  - "**In the City service groupings, some programs are left out.** A group there can hold only part of a program, and we don't split a program's staff. So One panel and Compare count the programs that are whole in the group, and name each one left out, with its positions. If the whole programs have less than half of the positions, the group has no staffing figures. Trend shows such a group only in the years when all its programs are whole."
- *Weak points,* one new point: "**The Budgetpedia groupings keep each program whole.** So some services sit in a group that doesn't suit them alone, such as the ferries in Internal services, or Business Services in Public commons. Two programs are placed in earlier years by what they became later: the Housing Secretariat to 2021, and Environment, Climate and Forestry to 2025, before Urban Forestry joined it. And when a service moves to another program, its budget can change group. In 2020, Environment & Energy went from Internal services to Public commons ($42.5 million in 2019, $16.8 million in 2020), and Emergency Management and the partnerships office from Planning and development to Corporate management ($3.1 million and $0.9 million in 2019). In 2026, most of the ferry budget went from Public commons to Internal services ($16.5 million in 2026)."

### Wording changed after the approval

Henrik approved each of these on 2026-12-25, through the planner session. His words were "yes, approve the two sentences and the three reasons", then "yes, approve the About sentence and the eight reasons", then "yes, approve "staffing figures" in the three sentences".

1. **Notes on services that moved, with staffing** (One panel, Compare and Trend, with their citations and downloads; the same for all 12 moves).
   - Old: "Its staff moved with it, so the two programs' counts can't be compared across the change." Where part moved: "The staff of that part moved with it, …".
   - New: "The City doesn't count staff by service, so the two programs' staffing figures can't be compared across the change."
   - Why: the files don't show where the staff went. In four of the 12 moves, the count of the program that lost the service goes up. It says "staffing figures", not "counts", because a move changes the averages too.
2. **Trend, the notes under staffing.**
   - Old: "Staff counts follow each program's code. Where a note above says that services moved between units, their positions moved with them."
   - New: "Staff counts follow each program's code. Where a note above says that services moved between units, those units' staffing figures can't be compared across the move."
3. **About, "Better over time than between programs".**
   - Old: "When services move between programs, their positions move too; the trend notes say where."
   - New: "When a service moves from one program to another, the two programs' staffing figures can't be compared across the change; the notes say where."
4. **Reasons in `mappings/program-functions.budgetpedia.csv`.** The dashboard shows those of P02 and P19 in its notes on placements.
   - P02 now ends "The 2021 model placed the program in Corporate management."
   - P19 now ends "The 2021 model placed Environment & Energy in Corporate management."
   - P04, P10, P12, P27, P29, P31, P34, P39 and P49. Old: "All its services were already in this group, …". New: "All its services with money were already in this group, where the 2021 model places the program." P12 has two $0 rows of Environment & Energy in 2023 (source rows 1776 and 1777). The other eight have $0 services that the old file placed in no group.

**No new words, but one approved sentence shows in more places:** "Services aren't shown in these groupings. Break it down By program to see them." It now shows at every program when By functions is chosen, because of the bug fixed above. It also shows at a level above the program that holds only that program, such as an agency by org units. That said "Everything here is in one domain, so this lens has nothing to split."

The note `city-planning-2026` in `trend-notes.csv` still says "The staff moved too." The counts support it: from 2025 to 2026, 547.9 to 340.9, 159.1 to 81.7, and 50.0 to 392.9.

### Questions, each with a recommendation

1. **Should a group that holds just one of the two programs in a move have the note too?** The brief rules it out for a group that holds both, and doesn't cover this case. As built, the note shows only for the two programs and the service. Example: in the Budgetpedia groupings, Environment & Energy leaves Internal services for Public commons in 2020 ($42.5 million in 2019, $16.8 million in 2020), and neither group's own total says so. The program's row in the group does have the note. Recommendation: leave it. A group can have several moves in one year, and the note on the groupings, beside the list, already names these moves, as About does with their amounts. **Decided (Henrik, 2026-12-25): leave it, as built. The note stays off groups.**

### Choices of mine

- **Notes on moves show for programs and services only,** where one is the selection, a row or a line. The brief asks for "either program, or the service itself". See question 1 for a group.
- **The amounts in those notes are always dollars of each year,** whatever the setting, like the other notes on years.
- **A citation gives the moves of its own selection only.** A download gives every one shown.
- **One note, not two:** `environment-energy-2020` already describes the moves of S042 (Environment & Energy) and S028 in 2020, so where it shows, the new notes for those two don't.
- **A City group with a dash in the staffing list can't be opened,** the same as when it's selected. Its whole programs' positions are on a line of their own, so that the rows add up to the total.
- **Pulse:** also for clicks on the breadcrumb itself. After a click, the keyboard's focus goes to the level shown, and after a year is changed, back to the year's menu.
- **A name that repeats in the breadcrumb** shows once, and stands for the upper level.
- **A level that the list on the left passes over** because it's the only one there, such as "Corporate Accounts" in the property tax levy, is still in the breadcrumb. Its link opens the level above, with the same figures, so the trail ends one name earlier. The list on the left has worked that way since cbrief-041.
- **By functions at a program** opens in the Budgetpedia groupings, which say that services aren't shown there. The Grouping menu beside it leads to the City service groupings.
- **The narrowest window is now 950 pixels,** down from 1,000. At 950 the settings keep to two rows and every table column shows. At 940 the settings take a third row, and Compare's tables lose part of the Share column. At 900 the header's buttons don't fit either. Below 950 the page scrolls sideways, as it did below 1,000.
- **Saved charts carry no version number,** in 1.3.2 or now. The brief lists them, but no chart has ever had one, so I added nothing.
- **More than three notes on moves are folded in print too,** unless the reader opens them first, like the other folded lines.
- **P16 is marked as our placement,** because Henrik's 2021 model doesn't have it.

### Checks

| Check | Result |
|---|---|
| The mapping: 61 programs, each in one group, the same every year | Pass. Corporate management 14, Public commons 12, Internal services 8, Emergency and security 5, Human services 4, Planning and development 4, Mobility 4, Corporate accounts 4, Health 2, Permits 2, Utilities 2 |
| `check_function_groupings.py` | Pass, eight years, both groupings, with and without `--approved-only` |
| Expenses and positions by group and year | No difference from the planner's tables: 88 amounts of expenses and 80 counts, and the totals |
| The expenses that move | The same as the brief's table, for all seven programs |
| The dashboard's data, exported again | Every year adds up to its statement, and the yearly files are the same as 1.3.2's |
| All-years zip | Every check in the script passes: 151,417 rows, 27 notes on years, 12 moves |
| Type check, build, lint | Pass. The lint gives no errors, and only warnings of kinds that were there before |
| Budgetpedia groupings, staffing (`check_staffing.mjs`) | Pass. 80 groups with staff over the eight years, each equal to its programs' figures in `output/staffing.csv`. The groups add up to the City's total in every year (61,224.2 in 2026) |
| City groupings, staffing (`check_staffing.mjs`) | Pass. 40 sections: none whole, 20 with at least half, 20 under half, the same as the planner's. 233 categories: 75 whole, 20 with at least half, 138 under half; 8 more groups at each level have no staff. 40 groups gain figures (20 sections and 20 categories), and no group that had figures changed. Every program left out is named, with the right number |
| The staffing list (`check_staffing.mjs`) | Pass. 5,573 lists with 27,182 rows, 18,449 of them programs. All add up, and the City's total is the same in every lens in every year |
| The 12 moves (`check_staffing.mjs`) | Pass: names, years and amounts, in the dashboard's data and words. For the page, see below |
| The two measures of all the money (`check_all_money.mjs`) | Pass, now with the Budgetpedia groupings: 4,544 selections, 792 lists with 4,400 bars, equal bars, no negative part |
| **In a browser** (Chromium 1243, 1.4.0 beside 1.3.2) | |
| Staffing in One panel, every group in eight years, against a separate calculation | Pass. Budgetpedia: 120 views, 104 with a list and a download, 16 with no measure. City: 289 views, of which 131 have figures (75 as in 1.3.2, 40 new, 16 with no measure) and 158 are greyed out with the right reason. The 40 new ones have "Left out" on the page, in the citation and in the download |
| Staffing in Compare and Trend | Pass. 119 comparisons, 47 with figures; 53 trends, 24 with figures. All 38 City totals are the same as in 1.3.2 |
| The 12 moves: right place, once each, in citations and downloads | Pass, run again with the final words. 200 amount and 104 staffing views in One panel, 99 and 83 in Compare, and the trends. Of the groups: 444 City and 270 Budgetpedia views, and 55 trends |
| The breadcrumb, five lenses, every depth, a filter, a second measure, and a phone | Pass. 177 selections, 676 links and 350 uses of Back and Forward. Each link opens the level it names, with the same figures as its address opened afresh and as the Select panel |
| The breadcrumb in Compare | Pass, 33 clicks. Only the panel clicked changes, pulses in its own colour, and becomes the active one. Back undoes it |
| The pulse, the keyboard, the Select panel, print | Pass. No pulse on opening (63 views), from the Select panel, or with reduced motion. Tab goes through the links in order, then to the year. Focus lands on the level shown, or stays on the year. The list scrolls inside itself. In print there is no border, and the bold stays. The TTC's repeated name steps up to the program |
| Links made with 1.3.2 | Pass, 740 links: 407 in One panel, 147 in Compare, 186 in Trend, 280 of them with breakdown steps. No error or empty page, and a message wherever one is due |
| Nothing else moved, against 1.3.2 | Pass, 957 views (text, tables, downloads, charts, titles). Outside the Budgetpedia groupings, no amount and no chart differs. In them, 119 views: 667 rows are the same, and the others are the seven programs or totals that hold them |
| PDFs | Pass. 20 views printed in both versions, with the same number of pages. Only expected words differ |
| Width | Pass. The 32 longest views at 950, 965, 980, 1,040, 1,200, 1,360 and 1,440 pixels: nothing runs over |
| Part 9, the version | Pass. "1.4.0 (beta)" in the header, the foot, About, citations and downloads, and in Settings on a phone. Nothing runs over at 390, 360 or 320 pixels |
| Part 10, "The rest" | Pass. 198 staffing trends, 97 with a chart, 22 with that line. The row is there only with the line. Its 176 figures agree with the download, and the 168 compared with the popup agree too, with the same marks for estimates. On a phone (390 pixels), the row shows in the table |
| Part 11, clicks near a line | Pass. 422 clicks 4 to 9 pixels from a line all pick the nearest (1.3.2: 291 of 422). 146 clicks further off pick nothing (1.3.2 picked a line in 74) |
| Console | No errors. The chart library's warnings are of the same kinds as in 1.3.2 |

**The kinds of difference from 1.3.2, all expected:** the panel's top; notes on moves and on the ferries; the staffing list and its download; City groups that gain staffing; reasons for a greyed-out button; the sentence on services at a program; the note on the groupings; Trend's staffing sentences; the version, and the date of the groupings.

**One difference from the planner's figures:** the planner has 21 City categories with at least half and 137 under half. I get 20 and 138, both from the dashboard's code and from a separate script on the all-years table. The nearest to the line is City Government › Accountability, City Administration & Customer Service. In 2021 it has figures (2,293.8 positions in whole programs, 2,247.2 left out). In 2022 to 2025 it doesn't (in 2022, 2,335.4 and 2,409.0). I don't know which category the planner counted.

### Expenses by Budgetpedia group, before and after ($ millions)

Six groups don't change. After is the table in the brief. Before, in 1.3.2:

| Group | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Corporate management | 245.7 | 256.5 | 319.7 | 407.3 | 512.7 | 632.6 | 420.0 | 596.4 |
| Human services | 2,754.8 | 2,617.7 | 2,951.1 | 3,043.0 | 3,580.1 | 3,804.7 | 4,673.0 | 4,455.6 |
| Internal services | 225.3 | 359.0 | 373.8 | 389.5 | 394.9 | 433.3 | 456.6 | 485.0 |
| Planning and development | 143.7 | 154.4 | 157.9 | 177.5 | 201.9 | 233.9 | 254.5 | 298.6 |
| Public commons | 892.2 | 847.9 | 823.3 | 893.3 | 916.4 | 978.9 | 1,061.0 | 1,163.7 |

After:

| Group | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Corporate management | 188.3 | 225.4 | 261.5 | 319.0 | 300.8 | 323.5 | 385.0 | 555.2 |
| Human services | 2,765.7 | 2,632.0 | 2,993.5 | 3,114.5 | 3,774.1 | 4,092.6 | 4,684.7 | 4,469.3 |
| Internal services | 267.8 | 359.0 | 373.8 | 389.5 | 394.9 | 433.3 | 456.6 | 501.5 |
| Planning and development | 127.8 | 128.2 | 135.4 | 147.8 | 168.2 | 205.0 | 223.2 | 268.3 |
| Public commons | 912.0 | 890.8 | 861.6 | 939.8 | 968.0 | 1,028.9 | 1,115.7 | 1,204.9 |

### Suggested lines for the changelog

- **Budgetpedia groupings, under By functions: each program is now whole, in one group, the same one every year.** Seven programs change: Housing Secretariat; Facilities, Real Estate, Environment and Energy; Economic Development and Culture; Environment, Climate and Forestry; Fleet Services; Policy, Planning, Finance and Administration; and Social Development. Five of the eleven groups have new totals (the tables above). `mappings/program-functions.budgetpedia.csv` replaces `service-functions.budgetpedia.csv`, which stays, marked as replaced. Services show only in the City service groupings.
- Staffing: a list of the programs under the three figures, and figures for every Budgetpedia group. A City group has them where its whole programs have at least half of the positions, and each program left out is named.
- Notes where a service moved from one program to another, and a note on the ferries in 2026. The all-years table has that note too.
- The breadcrumb is made of links, and the year is beside its figure.
- The dashboard fits windows down to 950 pixels wide, from 1,000.
- The full version number shows. Staffing trends have a row for "The rest". Clicks near a line in a trend chart pick the nearest one.

### What the skill should learn

- When a rule takes a choice away in one place, check what else was reached through it. Making programs whole also closed the only way from a program to the City service groupings.
- Don't say why a figure moved unless the files show it. "Its staff moved with it" sounded safe, and in four of the 12 moves the counts went the other way.
- A check that compares two versions needs its list of expected differences before it runs, sorted by kind. Otherwise a real one is lost among hundreds.
- When a check fails, test the check first. Most failures here were the test script's: a click too soon after another, or $0.0K against $0.00M.

### Not checked

- A real phone, Safari and Firefox. Phones were simulated in Chromium.
- A screen reader. The breadcrumb's name and `aria-current` were read in the page's code only.
- Usage: no `/usage` reading was taken. The planner session's log, which includes both agents, the review and its own work, has 557 replies and 627,000 tokens written by 16:07.

## Review

Reviewed 2026-12-25 (Claude Opus 5.6), in a fresh session, in two halves: the data, mappings and code without a browser, on 54f4efa; then the dashboard in a browser, on 89df575 and the build made from it, beside 1.3.2 (f2996e5). **It passes, and nothing has to change in the code or the data before the deploy.**

| Test | Result |
|---|---|
| No wrong figure | Pass |
| Nothing broken | Pass, with one small fault (S1) |
| No wording that Henrik hasn't approved | Pass for everything on the page. Two column names in a download aren't in the approved list (W1) |

### To settle before or at the deploy

- **W1. Two column names to approve.** The staffing list's "Download the table" file has the columns "Share of positions" and "Estimated count". I can't find either in the brief, the Report's lists or the agenda. The other columns use approved names. A third text, "positions in parking tag operations" inside a "Left out" sentence, is in the code, but no selection I found reaches it.
- **The front page's date.** `web/public/index.html` still says "Last updated December 25, 2026." without "(2)", and the dashboard's build takes its date from there. So the deploy needs that line changed, committed, and a new build. That build won't be the exact files I looked at: only the date line, the update number and the commit should differ.
- **For the changelog.** Links to a Budgetpedia group whose total changed open with the new figure and no notice, as designed (Support services in 2021: $5,530.4M in 1.3.2, $5,572.8M now). The changelog should say so. Its line 74 also names the mapping file that this brief replaced.

### Findings, none of which holds up the deploy

- **S1 (small, new in 1.4.0). A paragraph shows twice.** Open `?v=1&left=organization&select=Corporate+accounts&figures=staffing`. The explanation of the parking tag positions shows once by itself and once after "Non-Program Expenditures:". 1.3.2 showed it once. The Break down buttons can also be clicked there, though there is no list for them to change. The figures are right.
- **S2 (small, the same in 1.3.2). A notice says more than it should.** Open `?v=1&select=Toronto+Water&right=inputs&drill=line:Direct+service+costs|category:Nonsense`. The notice says that the view is shown without a breakdown, though it keeps "Direct service costs", the part it could follow.
- **S3 (a remark on approved words).** At a program, By functions says "Services aren't shown in these groupings. Break it down By program to see them." It doesn't mention that the City service groupings, in the menu beside it, do show them. And a program with a single service opens By program into its kinds of cost, not into services.
- **S4 (a remark on the approved rule).** Streets, Parking & Transportation has no staffing figures in 2026 because of one FIFA item of −$2.5M, against $2,807.7M in all. The rule is applied correctly.

The three findings of the first half are fixed: the notes no longer say that staff moved with a service, and the reasons for P02, P19 and P12 are now supported. The text in the code and the mapping file is the text that Henrik approved.

### What was checked

**Figures and mappings**
- `program-functions.budgetpedia.csv` has 61 programs, each once, in one group, all approved. I tested every reason against `output/` and the old mapping, and each is true. The nine that say "All its services with money" do have rows of $0 elsewhere, and no money there.
- Expenses, revenues and transfers by the 11 groups add up to the City's totals to the cent in all 8 years, and positions do too (52,224.1 in 2019 to 61,224.2 in 2026). Only the brief's seven programs change group, plus $0.04 of P19 and rows of $0.
- 1,812 staffing lists (546 of them with a filter) add up to the figures above them. In the staffing trend, the lines and "The rest" add up to the total, and the row, the popup and the download agree.
- In the City groupings, the count of categories by whether staffing shows is 75 whole, 20 at least half, 138 under half and 8 with none. That agrees with the Report. The planner's 21 and 137 don't, and I couldn't explain them.
- **A correction to my first half.** I said that City Government in 2023 passes narrowly, 2,974.7 positions against 2,973.4. That came from my own script, which counted rows of $0. By the rule in the code it is 3,915.6 against 2,032.5, and the page shows that.
- The 12 moved services and the ferries note have the right amounts, names and years, and none is missing. Each shows once, only in the year of the move or between its two years, on the page and in the downloads and citations. More than three are folded.
- The yearly data files are the same, byte for byte, as in 1.3.2.

**Beside 1.3.2**
- 591 views in both versions (One panel, Compare, Trend, staffing and staffing trend, with filters, 2026 dollars, per 100,000 and charts): every difference is one that the brief asks for. No errors.
- 100 old links made by clicking in 1.3.2 all open, with a notice wherever one is due. About 3,000 old addresses lead to the right program.

**By functions at a program (c671fd3).** It is offered or greyed out as in 1.3.2 for all selections down to four levels in 2019, 2022 and 2026. In the browser, 130 selections in One panel (with and without filters), 60 views in Compare and 160 in staffing showed no option that leads to nothing, and none greyed out by mistake, except S1. By inputs is greyed out in staffing, and comes back with Amounts.

**Breadcrumb and year.** In 97 views, all 375 links went to the right level with the right figures, as did Back after each. The outline shows only on the panel clicked, and not for people who turn motion off. The keyboard works through the links, the year and the rows.

**Layout.** Nothing is cut off or overlaps at 950, 1,000, 1,180 and 1,440 pixels, or at 390 and 320 on a simulated phone. Wide tables scroll in their own box. A click 4 pixels from a trend line now picks the right line in a case where 1.3.2 picked its neighbour.

**Version.** "1.4.0 (beta)" is in the header, the foot, About, the citations, the downloads, and Settings on a phone.

### Not checked

- A real phone, Safari, Firefox, and a real screen reader.
- The live site, and the final build with "(2)".
- `sessions/pbrief-020` and the queue and agenda lines, which are the planner's.

One slip of mine: for about two minutes from 16:35, two of my own browsers without windows ran at the same time, against the machine rules. It didn't affect the results. Nothing outside this section was changed.
