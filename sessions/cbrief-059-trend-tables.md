---
title: A table of all the years under every trend chart, in place of the box for one year on phones
status: queued
written: 2026-12-25
written_at: f1cb125
depends_on: cbrief-057 (done, commit b78e899; not reviewed or deployed)
---

# cbrief-059: A table under every trend chart

## Brief

**Goal:** the exact figures for every year are always on the page below a trend chart, on phones and computers. The box that cbrief-057 added is gone.

**Why:** cbrief-057 replaced the popup over a trend chart, on phones, with a box that shows the year tapped. Henrik judged the design from a description on 2026-12-25, before trying it: "I think the table below the trend line should always show all years. Too busy and conditional imo." Most trends have that table already. Dollar trends with six lines or fewer don't: they show it only under Show: Table.

**Approval:** Henrik approved the five points below in the planner session on 2026-12-25 ("yes, approved, write cbrief-059"). The details under them are the planner's. List in the Report whatever a reader would notice.

1. Every trend chart has a table of all the years below it, on phones and computers.
2. On phones, the table scrolls sideways in its own frame, with the names staying put.
3. The tap-for-a-year box is removed.
4. On phones, tapping the chart does nothing, and tapping a line's name highlights that line.
5. Computers keep the popup.

**Inputs:** in `web/dashboard/src/`: `Trend.tsx` (`ManyLines`, and the tables that show only when `!chart` or `!charted`), `Chart.tsx` (`Vega`, `Drawn`, `forTaps`), `Money.tsx` (`Columns`), `YearBox.tsx`, `index.css` and `about.md`.

### 1. The table under every trend chart

- It is the table that Show: Table gives for the same view: the same rows, total, order and amounts. Build it once and use it in both places.
- Where the table names lines that the chart draws, each name has its line's coloured dot, as in the table with ticks.
- Trends that have a table now keep it. That is dollar trends with seven rows or more, staffing, "All three", and the two measures of all the money. No view gets two tables.
- **Words that would now show twice:** the "published as" list under a short chart, because the table's names carry it. Keep one. The sentence about dashes shows once too.
- If a chart can't be drawn, the message now always says "The table below has the figures." for a trend.
- The table prints and goes in the PDF, below the chart. It isn't in the saved picture. The downloads don't change.

### 2. On phones, the table's own frame

- Every trend table scrolls sideways inside a frame as wide as the screen's results area, as the list's table does. All eight years can be reached.
- The names column stays in view, with a solid background, so that amounts don't show through it. In the table with ticks, the tick and dot stay with the name.
- Long names wrap. The names take no more than about 40% of the frame, so that at least one whole year shows beside them at 320 pixels.
- Swiping up or down over the table still scrolls the page.
- The chart keeps its present width. If the frame and the page's own sideways scrolling get in each other's way, say so in the Report, with a proposal.

### 3. The box goes, and what a tap does on phones

- Remove `YearBox.tsx`, its styles, and the code that only it uses: the tapped year, its rule and larger points, and the outlined column in the charts of all the money.
- A tap in the chart does nothing, including on a line, a point or a column. No popup opens.
- A tap on a line's name, at the right of the chart, highlights that line. A second tap on it undoes that. Several lines can be picked, as now. Names need to be easy to hit with a finger, and names that are close together mustn't pick the wrong line.
- Bars that open what's inside them, in views that aren't trends, work as they do now.
- Computers and tablets keep the popup, and picking a line by clicking near it.

**Version:** 1.3.2. Version 1.3.1 was never deployed.

**Checks**, each compared with b78e899 where it applies

- **Every trend has one table:** every lens, every measure, staffing and "All three", with 1, 2, 6, 7 and more rows, as a chart and as a table. Count the tables. Compare every amount with Show: Table, and with the downloaded CSV.
- **The frame:** at 320, 360, 390 and 430 pixels upright and 844 sideways, with short and long names. All eight years can be reached, the names stay in view, and nothing is cut off or shows through.
- **Taps:** taps across the chart, on lines, on points and on columns change nothing. A tap on each name picks that line and no other, and a second tap undoes it. A swipe scrolls.
- **Nothing left of the box:** search the code and the built files for it.
- **Computers:** the popup and picking a line work as before. Apart from the added table, the dots and the words in part 1, the pages are the same.
- **Printing:** from a computer and a phone, the whole table prints, with every year on the page. Say whether words still break in the printed trend table, which cbrief-057 found and left. If the fix is small, make it.
- **Nothing else moved:** downloads and saved charts are the same at every size.
- The type check and the build pass, with no console errors.

**Machine time:** Workboxes has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers. Run one browser at a time. Never use ports 8080 or 9223.

**Out of scope:** the other parts of cbrief-057; charts that aren't trends; the width of the chart on phones; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, and the work is committed. A fresh session then reviews cbrief-057 and cbrief-059 together, leaving out the box that this one removes. It's deployed when Henrik says, and then Henrik tries it on a phone.

## Report

## Review

_(added by a fresh session)_
