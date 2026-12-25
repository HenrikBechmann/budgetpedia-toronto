---
title: The year beside its figure, a breadcrumb that works at every level, and staffing that opens into groups and programs
status: waiting (on cbrief-057, which changes the same files; and on a rewrite of part 4, so don't run it yet)
written: 2026-12-25
written_at: 16c0f2e
depends_on: cbrief-057 (to be run and reviewed first)
---

# cbrief-058: The breadcrumb, and the staffing list

## Brief

**Goal:** a reader can see where they are, step up to any level from the breadcrumb, and follow staffing from the whole City down to one program.

**Why:** Henrik's suggestions on 2026-12-25, from using version 1.3.0 on a computer.

**Approval:** Henrik approved parts 1, 2, 3 and 5 in the planner session on 2026-12-25 ("yes, all approved, write cbrief-058"). In the same message Henrik asked for part 4, staffing for a group such as Support services. Henrik approved a rule for it later the same day ("yes, approved"), over splitting a program's positions by pay. Then Henrik pointed out that a breakdown that shows only programs doesn't need the services to block staffing, and approved the home-group rule for the Budgetpedia groupings, with its seven homes ("yes, approved, update cbrief-058 with the home-group rule"). The first rule now applies to the City groupings only. Exact words on the page are the planner's: list them all in the Report.

**Inputs:** in `web/dashboard/src/`: `Panel.tsx`, `Money.tsx`, `Staff.tsx` (each has its own copy of the year and the trail), `App.tsx` (`selectionName`, and the actions `trail`, `drill` and `pick`), `Outliner.tsx`, `model.ts` (`pathName`), `staffing.ts` (`staffCodes`, `wholePrograms`, `staffFor`), `Metrics.tsx`, `PhoneView.tsx`, `about.md` and `index.css`. In `mappings/`: `service-functions.budgetpedia.csv` and `service-functions.city.csv`. Also `scripts/export_dashboard.py` and `output/staffing.csv`.

**New file:** `mappings/staffing-homes.csv` (part 4).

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

### 4. Staffing for a group that holds part of a program (approved, Henrik, 2026-12-25)

> **Being replaced (Henrik, 2026-12-25): "yes, keep each program whole."** In the Budgetpedia groupings, each program will sit whole in one group, for its dollars as well as its staff, and services will show only in the City groupings of By functions. The home-group rule below is then not needed. The planner rewrites this part, and the lines in part 5 and the Checks that depend on it, once Henrik approves the group of each of the seven programs. The rule for the City groupings stays.

**The problem.** By functions › Support services, in 2026, has no staffing. One program causes it. The Housing Secretariat (260.0 operating positions) has two services in Human services and three in Corporate management. The City counts staff by program, so the present rule (cbrief-043, item 8) refuses the whole group.

There are two rules, one for each choice of groupings, because the programs are split much more in the City's.

#### Budgetpedia groupings: each split program has one home group

- **The rule:** a program whose services are in more than one group has one home group, for staffing only. All its positions, pay and support count there. Nothing is left out, so the groups add up to the City's total. The home is the group with most of the program's direct service costs.
- **The dollars don't change.** Amounts stay by service, in the groups where they are now.
- **The homes** go in `mappings/staffing-homes.csv`, never in code. Columns: `program_code`, `program`, `years`, `group_code`, `group`, `reason`, `source`, `status`. The status is "approved (Henrik, 2026-12-25; home-group rule)". The file holds no dollar amounts, but the reason gives the share.

| Program | Years split | Home group | Share of its direct service costs | Its other group |
|---|---|---|---|---|
| P02 Housing Secretariat | 2022–2026 | Human services (HS) | 72% in 2022, 61% in 2023, 66% in 2024, 69% in 2025, 72% in 2026 | Corporate management |
| P13 Facilities, Real Estate, Environment and Energy | 2019 | Internal services (IS) | 67% | Corporate management |
| P17 Economic Development and Culture | 2019–2026 | Public commons (PC) | 59% to 65% | Planning and development |
| P19 Environment, Climate and Forestry | 2026 | Public commons (PC) | 67% | Corporate management |
| P22 Fleet Services | 2026 | Internal services (IS) | 80% | Public commons |
| P40 Policy, Planning, Finance and Administration | 2019 | Planning and development (PD) | 86% | Corporate management |
| P43 Social Development | 2019 | Planning and development (PD) | 96% | Corporate management |

- P02 has no measure in 2022, so its home has no effect that year. P19 also has one row of $0.04 in Internal services in 2026, too small to mention on the page.
- **Use the file only where a program is split.** Everywhere else, a program's home is the group that it's in. The export stops with a message if a split program has no home, if a home isn't one of the program's groups that year, or if a home is given for a year when the program isn't split. It also stops if the home isn't the group with the largest share.
- **In the home group,** a note says: "All of the Housing Secretariat's staff are counted here. Some of its services are in Corporate management." The citation and the download say it too.
- **In the other group,** the program's row has a dash, and a note says where its staff are: "Housing Secretariat: its 260 positions are counted in Human services." The same shows on opening that part of the program.
- Give a note only when the program is split at the level shown. P13, for example, is whole in Administration services, so there is no note there.
- **The weak point, to state on the page and in About:** for these programs, a group's staff and its dollars don't cover quite the same services. The averages aren't affected, because pay, support and positions are all for the whole program. But positions multiplied by the averages won't give the group's direct service costs in Amounts, and contracted services are outside the averages anyway. The planner's figures for the direct service costs of the programs counted in each group, less those of the group's own services, in 2026:

| Group | Difference | Share of the group's own |
|---|---|---|
| Public commons | +$21.7M | +2.4% |
| Internal services | +$16.2M | +3.6% |
| Human services | +$10.4M | +1.7% |
| Planning and development | −$16.7M | −8.6% |
| Corporate management | −$31.5M | −7.5% |

The other groups have none. By domain in 2026, it's +0.3% for Support, +0.5% for Common and −2.6% for Administration. The largest in any year is Corporate management in 2019, at −18.2%.

#### City groupings: whole programs only, and at least half

A home would mislead here. There are 86 cases of a program split in a year, and in 19 of them the largest share is under half.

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

#### Both groupings

- **Compare:** the same rules for A and B. If their notes differ, say so.
- **Trend keeps the present rule,** for both groupings. With homes, two programs would seem to move their staff between groups. The Housing Secretariat is whole in Corporate management to 2021, and its home is Human services from 2022. Environment, Climate and Forestry is whole in Corporate management to 2025, and its home is Public commons in 2026, when Urban Forestry joined it. So a group can have figures in One panel and a gap in Trend. Trend's note has to say why.
- `STAFF_WHERE` and `STAFF_BY_FUNCTIONS` in `staffing.ts` state the present rule. Keep that wording for Trend only.
- By program and By org units don't change, because they hold whole programs.
- Add `staffing-homes.csv` to the `mappings/` row of the table in `CLAUDE.md`.

### 5. A list under the staffing figures

Staffing in One panel has three totals and nothing to click. Add a table below them.

- **One row for each group or program inside the selection,** with operating positions, share of the positions, average pay and average support. The last row is the total, and matches the figures above.
- **Clicking a row goes inside it,** as in the amounts panel, down to a single program. There, one line says why it stops, such as: "The City counts staff by program, so this is as far as staffing goes."
- **The breakdown's lens applies:** By program, By org units and By functions. By inputs is greyed out, with the reason. If it was the one chosen, show By program, and bring By inputs back with Amounts.
- A program or group with no measure shows a dash, with its reason in the notes. Estimates keep their asterisk. Parking tag operations stay on their own line, and out of the totals.
- **By functions, Budgetpedia groupings:** a split program counts in its home group's row, and has a dash in the other group (part 4).
- **By functions, City groupings:** a program that is in two of the groups listed can't be put in either row. List it once below the rows, as "In more than one group", so that the rows add up to the total.
- Dollars and Per 100,000 population apply as they do to the three figures. The share doesn't change with them.
- "Download the table" gives the rows, with the notes on what is left out.
- Table only. "Show: Chart" is greyed out for it, with a reason, if it isn't already.

### 6. The width of the window

At about 980 pixels, the page is slightly wider than the window, and its right edge is cut off (`.app` has `min-width: 1000px`). Lower the minimum as far as the top bar and the two rows of settings still work, and say in the Report how far. The phone layout doesn't change.

### 7. About

Correct the sentences in `about.md` that these parts change: how the trail works, and where staffing is given. Leave the rest.

**Version:** 1.4.0.

**Checks**

- **The breadcrumb:** in each lens, for selections at every depth and with breakdown steps, each link opens the level that it names, with the same figures as choosing it in the Select panel. Include the TTC's repeated name, a filter, both groupings By functions, Compare, a phone, Back and Forward, and links made with 1.3.1.
- **The pulse:** only for the clicks listed, and never with reduced motion. Colour isn't the only sign of anything.
- **Keyboard:** the links and the year menu work in order, and focus isn't lost after a click.
- **The staffing list:** for every year, lens and level, the rows add up to the total, and each program matches `output/staffing.csv`. The City's total is the same in every lens: 61,224.2 positions in 2026.
- **Part 4, both groupings:** compare every group in all eight years with 1.3.1. List how many gain figures. No group that had figures changes.
- **Part 4, Budgetpedia groupings:** every group with staff has figures in every year, and the groups add up to the City's total. Work the homes out again from the data. Each average is the programs' pay or support from `output/staffing.csv`, added up, divided by their positions. Amounts are the same as in 1.3.1. The planner's figures for positions are in the table below.
- **Part 4, City groupings:** each program left out is named, with the right number.
- **Part 4, the file:** try the export with a home missing, a wrong home and an extra year. It has to stop each time.
- **Nothing else moved:** the amounts, the two measures of all the money, trends, downloads, saved charts and PDFs are the same as in 1.3.1.
- **Width:** 900 to 1,440 pixels, with the longest names, in One panel and Compare.
- The type check and the build pass, with no console errors.

Operating positions by Budgetpedia group, with the homes (the planner's figures, 2026-12-25; explain any difference):

| Group | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Corporate management | 1,651.1 | 1,850.9 | 1,927.2 | 2,079.0 | 2,095.8 | 2,128.8 | 2,178.8 | 2,124.9 |
| Emergency and security services | 12,824.1 | 12,931.3 | 12,695.3 | 12,861.3 | 13,092.3 | 13,636.5 | 13,925.8 | 14,417.6 |
| Health services | 4,284.8 | 4,345.4 | 5,057.1 | 5,656.8 | 5,709.8 | 5,484.6 | 5,496.7 | 5,473.8 |
| Human services | 3,866.1 | 3,784.9 | 3,876.4 | 3,915.7 | 4,073.1 | 4,373.6 | 4,813.6 | 4,770.7 |
| Internal services | 2,520.8 | 2,531.0 | 2,531.8 | 2,538.0 | 2,615.1 | 2,654.4 | 2,695.9 | 2,763.6 |
| Mobility | 14,953.6 | 15,167.9 | 15,267.2 | 15,404.0 | 15,509.2 | 16,080.1 | 16,761.7 | 17,104.5 |
| Permits, licensing and standards | 998.5 | 1,015.5 | 1,075.5 | 1,088.5 | 1,181.5 | 1,197.5 | 1,318.0 | 1,344.5 |
| Planning and development | 780.1 | 839.0 | 869.0 | 912.0 | 1,043.0 | 1,055.0 | 1,137.0 | 1,310.4 |
| Public commons | 7,543.1 | 7,701.9 | 7,356.6 | 7,841.0 | 7,957.8 | 8,158.4 | 8,683.9 | 8,934.6 |
| Utilities | 2,801.9 | 2,803.2 | 2,803.0 | 2,839.9 | 2,867.3 | 2,889.6 | 2,918.3 | 2,979.6 |
| **Total** | 52,224.1 | 52,971.0 | 53,459.2 | 55,136.2 | 56,144.9 | 57,658.4 | 59,929.7 | 61,224.2 |

**Workboxes** has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers.

**Out of scope:** splitting a program's staff between services or groups; changing which group a service is in; staffing in Trend; a chart of the staffing list; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, the work is committed, and Henrik can try it. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
