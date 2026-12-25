---
title: A table of all the years under every trend chart, in place of the box for one year on phones
status: done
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

Run 2026-12-25 (Claude Opus 5.6), commit 6e1b014, version 1.3.2. All the checks pass, on a computer and in a simulated phone. **Not tried on a real phone, or in Safari.** Built, not deployed. The build takes "Last updated" from the front page, which still says December 24, so change that line and build again before deploying.

### For Henrik to judge

**New words, both in About**
- Settings: "In Trend, the table is always there, below the chart if you choose one."
- Codes: "Under its name in the table, “Published as …” gives its earlier names and their years." It said "Under the line, …".

**Words you know, in a new place**
- "A dash means no measure that year: the reasons are in the notes." now shows below the staffing charts too, because they now have dashes in view.
- "This chart couldn't be drawn. The table below has the figures." is now the message for every trend. Some said "Choose Show: Table to see the figures."

**What else a reader would notice**
- A trend chart with six lines or fewer now has its table below it. So do its earlier names ("Published as …"), under each name in the table, and the separate list of them is gone.
- Each name that the chart draws has its line's coloured dot. The dots print in colour.
- On phones, the names at the right of a chart stand further apart, at least 30 pixels for each. Saved and printed charts keep the old spacing.
- On phones, the names column has a faint shadow at its edge, so that an amount partly under it doesn't pass for a smaller one.
- On phones, long words in the names divide with a hyphen ("Administra-tion") when they don't fit.

**Two questions**
1. **"The rest" in staffing charts has no row in the table or the download.** The box used to show its amounts on phones. Now only the computer's popup has them. Proposal: add a row for it, as dollar trends have for "Other".
2. **At the end of the table, a second sideways swipe can move the page.** On a phone, once the table is at 2026, swiping further sometimes moves the whole results area by 105 to 173 pixels, and sometimes not. That's how phones usually behave, and swiping back undoes it. Proposal: leave it until you've tried it. One line of CSS would stop it.

### Checks

All were run on the committed build, against b78e899 where the last column says so.

| Check | Result |
|---|---|
| One table, computer | 351 views, each as a chart and as a table: 702 pages, exactly one table on each. 20,824 amounts agree with the downloaded CSV. All 351 tables are the same as b78e899's Show: Table |
| One table, phone | 232 views, 464 pages, one table on each. 14,552 amounts agree with the CSV, and all 232 tables are the same as b78e899's |
| What those cover | Six lenses and groupings, all six measures, by statement line, the four staffing choices, a filter, 2026 dollars, per 100,000, percents and chosen lines. Tables of 1 to 115 rows, including 1, 2, 6 and 7. The dash sentence never shows twice |
| The frame | 80 views at 320, 360, 390, 430 and 844 px. All 645 year columns can be reached. 266,340 points on the names, at 3,038 scroll positions: none covered. The names take at most 40% of the frame, and at least one whole year shows beside them. No word breaks without a hyphen, and nothing is cut off |
| Taps in the chart | 33 views at 320, 390 and 844 px, 3,061 taps on lines, points, columns and between them: nothing changed, no popup |
| Taps on names | 102 names, 714 taps, seven places on and around each: the right line every time, and a second tap undid it. Two can be picked together, 24 of 24 |
| Swipes on phones | Swiping up over the names and over the amounts scrolls the page, 66 of 66. Swiping left scrolls the table wherever it's wider than the frame. At 844 px two tables fit whole, and a third has 55 px to scroll |
| Computers | 22 views, on a computer and a tablet: 220 places pointed at and 98 clicks give the same popups and pick the same lines as b78e899 |
| Printing | 10 views, from a computer and a phone, at Letter and A4 widths: every year on the page, nothing cut off, **no broken words**. b78e899 broke 67 on Letter and 156 on A4 |
| Nothing else moved | 16 views at three sizes: 93 downloads and saved charts are the same. The words are the same apart from those above and the box's |
| Pictures of views that aren't trends | 20 on a computer and 20 on a tablet are the same. One on each differed once, and three more tries of each gave 0 pixels |
| A chart that can't be drawn | Drawing was made to fail on purpose: nine trends, on a computer and a phone, show the message and one table |
| Nothing left of the box | None of its names or words in the code or the built files |
| Type check, build, console | Pass, no errors |

### Choices of mine

- **Broken words in the printed trend table are fixed,** which cbrief-057 had left. Words no longer break inside, and the columns stand a little closer.
- **`breakable` moved** from `Metrics.tsx` to its own file, `breakable.ts`, so that the names in the table can use it. The measurements panel's headings don't change.

### Found and fixed

- **Taps landed 5 pixels off.** The chart library's origin leaves out the space around the chart, so near the edge of a name a tap could pick its neighbour. The tap check found it.

### Found, not changed

- **The same 5 pixels are off when you click near a line on a computer.** It's live now, and was before 1.3.1. A click just below or to the right of a line can miss it, or pick one that's a little further. I left it, because the Brief says computers work as before. The fix is one line in `nearestLine` in `Chart.tsx`, as in `tappedName` beside it.
- **Index values in "All three" staffing charts** show only in the computer's popup and in the download. The table has the real figures, as Show: Table does.

### What the skill should learn

- When a tap check fails at the edges only, suspect an offset. Testing the middle of each name would have passed.
- A style rule can do nothing and still look right. Two of mine were overridden by older, more specific rules. Read the size the browser gives, not the one you wrote.
- When many pages load at once on a busy machine, they time out. The one-table check failed twice that way, and passed when run alone.

### Not checked

- A real phone, and Safari.
- A screen reader reading the table, or a name divided by a soft hyphen.
- Usage: no `/usage` reading was taken.

## Review

_(added by a fresh session)_
