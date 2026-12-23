---
title: Staffing always visible, its averages named, and two small fixes, before the deploy
status: queued (Henrik is still looking through the dashboard; the planner adds what else is found, until the brief starts)
written: 2026-12-23
written_at: af2e3e2
depends_on: cbrief-042 (staffing measures), cbrief-044 part 1
---

# cbrief-045: Make staffing visible, and name its averages

## Brief

**Goal:** a reader can see from any view that the dashboard has staffing figures, and can tell that the dollar figures are averages.

**Why:** on 2026-12-23 Henrik looked for the staffing measures in One panel and couldn't find them. The block was below the table, off the bottom of the window. In Trend, the choice disappears without a word when the selection is below a program.

**Inputs:** `web/dashboard/src/` (App.tsx, Trend.tsx, Staff.tsx, Metrics.tsx, staffing.ts, url.ts, index.css, about.md), `web/dashboard/public/favicon.svg`.

**Approval:** Henrik, 2026-12-23: staffing "should always be visible, but disabled when not available". The planner proposed items 1, 3 and 4, and Henrik answered "got it. make clear that the staff cost numbers are *averages*", which is item 2. The exact words under item 2 are the planner's: show them to Henrik in the Report.

### 1. A "Figures" choice in the top bar

Right after View: **Figures** [ Amounts | Staffing ], in every view, always visible.

- **One panel:** Staffing shows the staffing figures in place of the amounts table. The block below the table goes away.
- **Compare:** with Staffing on, the staffing rows come first in the measurements. With Amounts on, they stay where they are now.
- **Trend:** it replaces the "Chart: Amounts / Staffing" choice there. The choice among the three measures stays in the trend.
- **When it doesn't apply,** Staffing is greyed out, with the reason as the other disabled controls give theirs, and also in words on the page, since a tooltip doesn't show on a phone: "Staffing measures are given for whole programs and groups of programs only." The view shows amounts. Staffing comes back when a whole program, a group or the City is selected again.
- **In Compare,** Staffing needs both sides to be whole programs or groups, as now.
- **A program with no measure,** such as City Council, isn't "doesn't apply": keep the choice on and show the reason that the block gives now.
- **While Staffing is on,** grey out the settings that then have no effect, each with its reason. Work out which from the code, view by view. Per 100,000 population is one in every view. Measure is one in One panel and Trend.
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

**Checks:**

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
