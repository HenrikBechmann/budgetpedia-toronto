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

**The new words are approved** (Henrik, planner session, 2026-12-25: "yes, all approved, deploy 1.3.2 and start cbrief-058"): the four in the Report, and the breakdown notice that names the filter, from the Review. "The rest" gets a row, and the click fix is made, in cbrief-058. The sideways swipe stays as it is until Henrik has tried it.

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

Reviewed 2026-12-25 (Claude Opus 5.6), together with [cbrief-057](cbrief-057-phone-popup-and-links.md), as one version: 1.3.2 against the live 1.3.0 (e9e5fe0).

**Result: passes. Nothing in the code has to change before the deploy.** Every figure, download, saved chart and address I compared is the same as in 1.3.0, except Transit Expansion in 2020, which was meant to change. **Before deploying,** change "Last updated" on the front page, commit, and build again. It still says "December 24, 2026 (3)".

**How I worked.** I built both versions from exports of the repository, outside the shared folder, and served them on this Mac. Requests to other sites were blocked, so no visits were counted. The scripts are my own.

### Findings, most serious first

None is a wrong figure, and none has to hold up the deploy.

1. **"The rest" has a line in staffing charts, but no figures on a phone.** Trend, Staffing, whole City, as a chart: the grey line is the highest on the chart, and has no row in the table or the download. In 1.3.0 a tap showed its amounts. On a computer the popup still does. This is the Report's question 1. *Fix:* add a row for it at the foot of the table and in the download, as dollar trends have for "Other". It's worth doing next.
2. **On a phone, the index values in "All three" show only in the download.** Trend, Staffing, All three, Toronto Water: the chart is an index from 100, and the table has the real figures. In 1.3.0 a tap showed both. *Fix:* leave it. The table's last column gives the change from the first year, and the real figures matter more.
3. **At the end of the table, one more swipe moves the page.** Confirmed at 390 pixels: with the table at 2026, the next swipe moved the results by 202 pixels. Swiping back moves the table first, then the page. New, because the table's frame is new on phones. This is the Report's question 2. *Fix:* `overscroll-behavior-x: contain` on the frame, if it bothers Henrik on a real phone.
4. **Names copied from a phone's table can hold invisible characters.** Copying "Community Development and Social Services" takes a soft hyphen with it, so a search for the pasted name can fail. The download has clean names. New, on phones only. *Fix:* leave it.
5. **A phone with Safari from before March 2022 (15.4) lays out the tables with ticks badly.** From reading the code, not tried: the names would slide over the ticks, because two rules use `:has()`. *Fix:* put a class on the frame instead. Low priority.
6. **Clicks near a line on a computer are 5 pixels off.** 1.3.0 has it too, and the Report explains it. *Fix:* the one line that the Report gives.

### Words that neither brief records as approved

- About, Settings: "In Trend, the table is always there, below the chart if you choose one."
- About, Codes: "Under its name in the table, "Published as …" gives its earlier names and their years."
- The notice about a breakdown now begins the name with the filter: "This link asked for a breakdown that isn't in the 2026 budget under “Rate-supported programs › Toronto Water”, so this shows it without one." Neither Report lists it. I read this in the code, and didn't bring it up on a page.
- Approved words in a new place: "A dash means no measure that year: the reasons are in the notes." below staffing charts, and "This chart couldn't be drawn. The table below has the figures." for every trend.

"A year in brackets links to that year's explanation page, on GitHub." is in cbrief-057's Report among the approved link words. I count it as approved.

### What I checked

| Check | Result |
|---|---|
| Trends, on a computer | 1,780 views, each as a chart and as a table, in both versions: every lens and grouping, all measures, staffing, by inputs, filters, 2026 dollars and per 100,000. One table on every page. The chart's table is the same as Show: Table. 421,168 cells agree with the downloads |
| Dots and lines | 832 charts: 19,635 points on the lines and 2,918 dots agree with the table's rows, by colour and value. The exception is "The rest" (finding 1), in 32 views. 118 tables with ticks agree with the download's "charted" column |
| Everything else, against 1.3.0 | 937 views on a computer, a tablet and a phone, in One panel, Compare and Trend: 1,100 downloads, 225 saved charts, all citations, titles and addresses. Only Transit Expansion in 2020 differs. The words differ only as the briefs say |
| Costs below zero | 2,144 selections: only Transit Expansion in 2020 changed, from $705,439.85 to $0.37. Both bars are equal everywhere, and no part is negative |
| Budget book sentence | 419 programs and years match in the mapping: 382 had it, 28 gain it, and 9 have no amount to show. I read 12 against the budget books, and they agree. The six Toronto Community Housing cases never reach the new sentence |
| Filter notice | 20 links with a filter or a wrong name, in both versions: the right words, on the right side |
| Links to other sites | 4,659, all in a new tab with `noopener` |
| Phone tables | 18 views as a chart and a table, at 320, 360, 390, 430 and 844 pixels, 180 in all: every year can be reached, and nothing covers the names |
| Taps on phones | 116 on the charts changed nothing. 107 on names picked the right line, and a second tap undid each |
| Popups on a computer and a tablet | 160 places pointed at and 30 clicks: the same as 1.3.0 |
| Printing | 60 PDFs from 1.3.2, against the same 60 from 1.3.0, on Letter and A4: every figure is there, nothing is off the page, and no word is broken. The whole City's trend takes 8 A4 pages, not 20. Some short trends now take two pages, not one, because the table prints too |
| Keyboard, Back, links with chosen rows | The same as 1.3.0. The ticks work with the space bar and keep the focus. Back, Forward and Reload keep the rows |
| A chart that can't be drawn | Drawing made to fail in three trends and one other view, on a computer and a phone: the message shows, with one table under each trend |
| Narrow windows on a computer | 700 to 1,280 pixels: every year can be reached |
| Build, types, console | Pass. No errors in the pages tried |

### Not checked

- A real phone, Safari and Firefox. Phones were simulated in Chromium.
- A screen reader.
- Whether each link's address still opens. Only the address and how it opens were read.
- The amounts themselves against `output/`, apart from Transit Expansion in 2020. The data files are identical to 1.3.0's.
