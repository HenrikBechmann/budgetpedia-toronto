---
title: The year beside its figure, a breadcrumb that works at every level, and staffing that opens into groups and programs
status: waiting (on cbrief-057, which changes the same files; and on Henrik's answer to part 4's rule)
written: 2026-12-25
written_at: 16c0f2e
depends_on: cbrief-057 (to be run and reviewed first)
---

# cbrief-058: The breadcrumb, and the staffing list

## Brief

**Goal:** a reader can see where they are, step up to any level from the breadcrumb, and follow staffing from the whole City down to one program.

**Why:** Henrik's suggestions on 2026-12-25, from using version 1.3.0 on a computer.

**Approval:** Henrik approved parts 1, 2, 3 and 5 in the planner session on 2026-12-25 ("yes, all approved, write cbrief-058"). In the same message Henrik asked for part 4, staffing for a group such as Support services. **Part 4's rule is Claude's proposal and still needs Henrik's OK.** The rest can be built without it. Exact words on the page are the planner's: list them all in the Report.

**Inputs:** in `web/dashboard/src/`: `Panel.tsx`, `Money.tsx`, `Staff.tsx` (each has its own copy of the year and the trail), `App.tsx` (`selectionName`, and the actions `trail`, `drill` and `pick`), `Outliner.tsx`, `model.ts` (`pathName`), `staffing.ts` (`staffCodes`, `wholePrograms`, `staffFor`), `Metrics.tsx`, `PhoneView.tsx`, `about.md` and `index.css`.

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

### 4. Staffing for a group that holds part of a program (the rule needs Henrik's OK)

**The problem.** By functions › Support services, in 2026, has no staffing. One program causes it. The Housing Secretariat (260.0 operating positions) has two services in Human services and three in Corporate management. The City counts staff by program, so the present rule (cbrief-043, item 8) refuses the whole group. The other ten programs in it with a measure are whole, and have 24,402.1 positions.

**The proposed rule**
- A group shows the staffing of the programs that it holds whole. It leaves out each program that it holds only in part, and doesn't split it.
- The page names each one left out beside the figures, with its positions. For example: "Left out: Housing Secretariat (260 positions). Part of it is in another group, and the City counts staff by program." The citation and the download say it too.
- A group shows figures only if its whole programs have at least half of the positions, counting each program left out at its full number. Otherwise Staffing stays greyed out, with a reason that fits.
- Programs that have no measure (the ones in `left` now) don't count towards the half, and are listed as they are now.

**What it would do,** worked out by the planner on 2026-12-25 from the all-years table, `output/staffing.csv` and the two service mappings. Work it out again from the dashboard's own data, and explain any difference:

| Grouping | Level | Groups, over 8 years | Every program whole | At least half | Under half |
|---|---|---|---|---|---|
| Budgetpedia | domains | 24 | 4 | 20 | 0 |
| Budgetpedia | groups | 80 | 53 | 26 | 1 (Planning and development, 2019) |
| City | sections | 40 | 0 | 20 | 20 |
| City | categories | 233 | 75 | 21 | 137 |

Groups with no program that has a measure aren't in the table. In 2026, the three domains hold 99% (Support), 96% (Common) and 83% (Administration) of the positions in whole programs. The half keeps out figures that would mislead: the City's "Public & Community Safety" would show 10.5 positions, because small parts of Police, Fire and Paramedics are under FIFA.

- **Compare:** the same rule for A and B. If they leave out different programs, say so by the difference.
- **Trend keeps the present rule.** A program that joins or leaves a group between years would look like a change in staff. Its note is still true for Trend, so check that nothing else on the page contradicts it.
- By program and By org units don't change, because they hold whole programs.

### 5. A list under the staffing figures

Staffing in One panel has three totals and nothing to click. Add a table below them.

- **One row for each group or program inside the selection,** with operating positions, share of the positions, average pay and average support. The last row is the total, and matches the figures above.
- **Clicking a row goes inside it,** as in the amounts panel, down to a single program. There, one line says why it stops, such as: "The City counts staff by program, so this is as far as staffing goes."
- **The breakdown's lens applies:** By program, By org units and By functions. By inputs is greyed out, with the reason. If it was the one chosen, show By program, and bring By inputs back with Amounts.
- A program or group with no measure shows a dash, with its reason in the notes. Estimates keep their asterisk. Parking tag operations stay on their own line, and out of the totals.
- **By functions, a program that is in two groups** can't be put in either row. List it once below the rows, as "In more than one group", so that the rows add up to the total.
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
- **Part 4:** compare every group in both groupings and all eight years with 1.3.1. List how many gain figures. Check that each program left out is named, with the right number. No group that had figures changes.
- **Nothing else moved:** the amounts, the two measures of all the money, trends, downloads, saved charts and PDFs are the same as in 1.3.1.
- **Width:** 900 to 1,440 pixels, with the longest names, in One panel and Compare.
- The type check and the build pass, with no console errors.

**Workboxes** has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers.

**Out of scope:** splitting a program's staff between services or groups; changing which group a service is in; staffing in Trend; a chart of the staffing list; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, the work is committed, and Henrik can try it. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
