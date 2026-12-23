---
title: Staffing always visible, its averages named, positions per 100,000, a Break down choice in Trend, and small fixes, before the deploy
status: queued, ready to run (Henrik, 2026-12-23: "can we run the current updates?"). What Henrik finds after this goes in a new brief
written: 2026-12-23
written_at: 5a0fef7
depends_on: cbrief-042 (staffing measures), cbrief-044 part 1
---

# cbrief-045: Make staffing visible, and name its averages

## Brief

**Goal:** a reader can see from any view that the dashboard has staffing figures, and can tell that the dollar figures are averages.

**Why:** on 2026-12-23 Henrik looked for the staffing measures in One panel and couldn't find them. The block was below the table, off the bottom of the window. In Trend, the choice disappears without a word when the selection is below a program.

**Inputs:** `web/dashboard/src/` (App.tsx, Trend.tsx, Staff.tsx, Metrics.tsx, staffing.ts, url.ts, index.css, about.md), `web/dashboard/public/favicon.svg`.

**Approval:** Henrik, 2026-12-23: staffing "should always be visible, but disabled when not available". The planner proposed items 1, 3 and 4, and Henrik answered "got it. make clear that the staff cost numbers are *averages*", which is item 2. Item 5: Henrik the same day, "staffing doesn't change per 100,000 population, but should imo"; that it applies to positions and not to the averages is the planner's reading, told to Henrik. Item 6: Henrik the same day, "yes, add 'All three' to cbrief-045", after seeing the City's three lines on one axis with 2019 = 100. Item 7 is a bug that Henrik found the same day ("chart for amount, but not for staffing"). Item 8: Henrik the same day, "yes, add Break down to Trend and the child care note". The exact words under item 2 are the planner's: show them to Henrik in the Report.

### 1. A "Figures" choice in the top bar

Right after View: **Figures** [ Amounts | Staffing ], in every view, always visible.

- **One panel:** Staffing shows the staffing figures in place of the amounts table. The block below the table goes away.
- **Compare:** with Staffing on, the staffing rows come first in the measurements. With Amounts on, they stay where they are now.
- **Trend:** it replaces the "Chart: Amounts / Staffing" choice there. The choice among the three measures stays in the trend.
- **When it doesn't apply,** Staffing is greyed out, with the reason as the other disabled controls give theirs, and also in words on the page, since a tooltip doesn't show on a phone: "Staffing measures are given for whole programs and groups of programs only." The view shows amounts. Staffing comes back when a whole program, a group or the City is selected again.
- **In Compare,** Staffing needs both sides to be whole programs or groups, as now.
- **A program with no measure,** such as City Council, isn't "doesn't apply": keep the choice on and show the reason that the block gives now.
- **While Staffing is on,** grey out the settings that then have no effect, each with its reason. Work out which from the code, view by view. Measure is one in One panel and Trend. For Per 100,000 population, see item 5.
- **The address** carries the choice in every view, so that a copied link opens the same thing. Nothing is deployed, so no public link depends on today's form.

### 2. Say that the figures are averages

Both dollar figures divide a total by the number of positions. A group adds up first and then divides, so a group's figure is the average over all its positions, not an average of its programs' averages.

- Names, everywhere they show (blocks, tables, chart titles and axes, downloads, citations, printed views): "Average pay per position" and "Average support per position". "Dollars per position" on the chart's axis becomes "Average dollars per position".
- Where the terms are explained (`STAFF_TERMS`), start with: "These are averages: the total for pay or support, divided by the operating positions. They aren't what any one person earns."
- About, "Staffing measures": use the new names in the first point, update where the measures are found (item 1), and add after it: "**The dollar figures are averages.** *Average pay per position* is a program's whole budget for pay divided by its operating positions, whatever the mix of jobs. Pay includes benefits. It isn't a salary, and it isn't what any one person earns."
- `output/staffing.csv` keeps its column names (`pay_per_position`, `support_per_position`), because others read the file. No figure changes.

### 3. The tab icon

`favicon.svg` is the one that came with Vite. Replace it with a simple one of our own: a small bar chart in white on the header's blue. Give the front page (`web/public/index.html`) the same icon, since it has none.

### 4. The Select buttons

In a window about 950 pixels wide, "By org units" wraps to three lines. Put the "Select" label above its buttons in the left column, so that they have the full width. No button should need more than two lines at the default column width.

### 5. Positions per 100,000 population

This replaces cbrief-042's rule that the staffing measures are never shown per 100,000 people.

- **Operating positions follow the setting,** as amounts do: positions divided by the City's population that year, times 100,000. The name says so: "Operating positions per 100,000 population". Use one decimal, or two below 10.
- **The averages don't.** They're already divided by positions, so dividing them by population as well would mean nothing. In One panel, where all three show, they stay as they are, with a line saying so: "The averages are per position, so population doesn't change them." In Trend, with an average chosen, the setting is greyed out with that reason.
- **Compare** always has a per 100,000 row for amounts. Add the same row for operating positions.
- The parking tag operations' positions follow the setting too, on their own line.
- Change the notes that now say it doesn't apply (Staff.tsx, Trend.tsx, Metrics.tsx, and the comments in staffing.ts), and About where needed. Where 2026 shows, the existing note that its population is the 2025 figure applies.
- No change to `output/staffing.csv`. The dashboard works it out from the population it already has.

### 6. "All three" on one chart, in Trend

Henrik asked for positions, pay and support in one chart, with left and right axes. Two axes were advised against, because where the lines cross would depend only on the scales chosen. So all three start at 100 and share one axis.

- A fourth choice after the three measures: **All three**. The address carries it too.
- **One selection at a time:** the City, a group or a program, drawn as three lines for that selection as a whole. Its members aren't drawn. The parking tag operations stay out, as they do from the totals.
- **The starting year** is the first year that has all three measures, normally 2019. The axis names it: "2019 = 100". A later year without a measure leaves a gap in the lines, not a joined line. A selection with fewer than two such years shows the reason instead of a chart.
- **The index comes from the figures as the settings give them:** Dollars changes pay and support, and Per 100,000 population changes positions only. The subtitle says which apply.
- **The real figures stay visible:** pointing at a line shows the year, the index and the real figure. The table below has the real figures for the three measures by year, with the estimate marks. The change from the starting year goes in the last column.
- The download has both the real figures and the index. The citation says that it's an index and names the starting year.
- A note under the chart: "Each line starts at 100 in 2019, so the chart compares changes, not sizes."
- The notes on years that can't be compared show with this chart, as with the others. They matter more here: the Housing Secretariat goes from 28 positions in 2021 to 230 in 2023, so its line jumps from 100 to over 800.
- About, "Staffing measures": one sentence on this choice. Show it to Henrik in the Report.

### 7. Charts that don't draw when a name has an apostrophe

In Trend, a line chart is blank when one of its lines has a name with an apostrophe. Henrik saw it with Children's Services: the amounts chart drew, because its lines were the two services, and the staffing chart didn't, because its line is the program.

- **Cause:** in `Lines` (Chart.tsx), the hover layer uses each line's name as a field name, and `fieldName` escapes dots, brackets and backslashes but not quotation marks. Vega-Lite stops with "Access path missing closing quote: Children's Services". The planner reproduced it outside the browser with the installed Vega-Lite: any set of lines that includes such a name fails, so amounts charts are affected too. Names with an apostrophe include Children's Services, the City Manager's, City Clerk's, Mayor's, Auditor General's and Integrity Commissioner's offices, and some commitment items.
- **Fix:** give the lines plain keys (s0, s1, ...) as field names, and use the City's names only as titles and labels. The names on screen, in the legend, the tooltip and the download stay exactly as they are. (Escaping the quotation marks also got past the error in the planner's test, but plain keys don't depend on what a name contains.)
- **When a chart fails for any reason,** show a line in its place, "This chart couldn't be drawn. The table below has the figures.", and log the error. Today `Vega` ignores the failure, and the reader sees an empty space.

### 8. A "Break down" choice in Trend

Trend always splits a selection into the parts below it, so a program shows as its services, and nothing says what the money goes to. Henrik asked why Children's Services' growth wasn't in Outsourcing. It is, but only One panel and By inputs show it.

- **Two options, for amounts:** the selection's own parts, named for the level shown ("By service", "By program" and so on), as now and the default; and **By inputs**, one line for each of our statement's lines (Outsourcing, Direct service costs, ...). Use the same label and style as One panel's Break down.
- **By inputs follows the same rules as One panel's Break down by inputs,** including for Net cost, where the first split is revenues and expenses. Use the statement's lines, not the City's categories. It applies to every selection under By program, By org units and By functions, from the whole City to an activity. The selection is followed by its codes, as Trend does now.
- **Greyed out, with the reason,** where it can't apply: when the selection is already by inputs, and while Staffing is on.
- **Keep the rest of Trend working with it:** Dollars, Per 100,000 population, the Programs filter, ticked rows, the table, download, citation and printed view. The title says "by statement line". The colours of the statement's lines match the other charts of them, if those are fixed.
- **Notes:** those on the selection's own codes stay, and those on the statement lines shown are added, without repeats.
- **The address** carries the choice. A link without it opens as now. One panel's own Break down setting isn't changed by it.
- About, "Trend": one sentence on the choice. Show it to Henrik in the Report.

The child care note that Henrik approved with this item is already in `mappings/trend-notes.csv` (`childcare-agreement-2023`, on P07 and S014), and `common.json` is rebuilt with it. Check that it shows; don't change it.

**Checks:**

- Item 8: Children's Services, Expenses, by inputs, in millions of dollars of each year. Outsourcing: 526.7, 526.3, 543.2, 563.4, 1,004.2, 994.0, 1,560.8, 1,461.9 (2019 to 2026). Direct service costs: 106.4, 103.6, 100.6, 103.8, 101.5, 106.0, 107.9, 116.3. By script, for every program and year and each of the four lenses' groups: the lines add up to the selection's total, and for the whole City they equal `output/{year}.statement.csv`. The figures match One panel's Break down by inputs for the same selection and year. The child care note shows with Children's Services in Trend, in both options and with Staffing on, and in Compare for 2022 against 2023 but not 2023 against 2024.
- Item 7: by script, compile and parse the `Lines` spec with every program, service, activity, category, sub-category and commitment item name in the data, and with one made-up name holding an apostrophe, a double quotation mark, a dot, a bracket and a backslash. None fails. In the browser, Children's Services draws in Amounts (the whole City by program) and in Staffing, and pointing at it shows the right name and figure. Force one failure, and the message shows.

- All three, for the whole City, 2026 against 2019 = 100: positions 117.2; pay 102.9 and support 88.3 in 2026 dollars, or 125.8 and 108.0 in dollars of each year. With Per 100,000 population on, positions are 105.3. Recompute every year by script from `output/staffing.csv`, `price_index` and `population`, for the City, a group and a program.
- A program with a gap (the Housing Secretariat, which has no measure in 2022) and one with no measure at all (City Council) behave as described.
- Positions per 100,000 for the whole City come to 1,776.7 in 2019 and 1,871.3 in 2026 (52,224.1 and 61,224.2 positions; population 2,939,364 and 3,271,830). Recompute every year by script. The averages are the same with the setting on and off.

- In each view, for the City, a group, a program, a service, an activity, an input, and a program with no measure: the Figures choice shows, is on or greyed out as described, and gives its reason. List the results in a table.
- Each staffing figure is the same as before the change, and matches `output/staffing.csv`: every program and year by script, plus the whole City and one group.
- No text that readers can see still says "pay per position" or "support per position" without "average", except sentences that already explain the term. Search the source, a download, a citation and a chart.
- A copied link opens the same view, with Staffing on, in all three views. A link that has Staffing on with a service selected opens with amounts and the reason.
- Amounts views, downloads and `web/dashboard/public/data/` are unchanged.
- Screenshots at about 950 and 1400 pixels wide, and at phone width: the top bar and the Select buttons read well, and the sticky bars don't cover the content.
- The type check and lint pass.

**Out of scope:** a One panel table of all programs' staffing side by side (an idea for after the deploy); any change to `output/` or `mappings/`; deploying.

**Before a build, a preview server or a browser,** tell the planner session. Never use ports 8080 or 5182: Henrik is using 5182.

**Done when:** the checks are in the Report and the change is committed. The build is cbrief-044's part 2, which this session may do as well if the planner says so. The joint review then covers cbrief-042 to cbrief-045.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_
