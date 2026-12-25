---
title: Two points from the phone trial of 1.2.1, the popup over trend charts and links that replace the dashboard; and four fixes from cbrief-055's review
status: running
written: 2026-12-24
written_at: ed0450d (part 3 added at e9e5fe0)
depends_on: cbrief-055 (done, reviewed and deployed; it changes the same files, and adds charts that need the same treatment)
---

# cbrief-057: The popup over trend charts, and links that replace the dashboard

## Brief

**Goal:** on a phone, nothing covers a chart while someone reads it, and no link takes them away from the dashboard without their meaning to leave. And four small faults that cbrief-055's review found are fixed.

**Why:** Henrik tried version 1.2.1 on a phone on 2026-12-24 and found two things. Neither is new in 1.2.1. Everything else was good.
- "The popup over a trend chart can get in the way."
- "I tapped something and got an editor, and got lost." The dashboard has no editor of its own. We think that it was the link to a statement's Google Sheet, or a "Source" link to a file on GitHub. Both open in the same tab, in place of the dashboard.

**Approval:** Henrik approved both fixes below in the planner session on 2026-12-24 ("yes, all approved"). The details of the box, such as its words, are the planner's: list them in the Report, for Henrik to judge on a phone. Henrik approved part 3 the same day ("yes to all four recommendations, and deploy tonight"). Its exact words are the planner's too, so list those as well.

**Inputs:** in `web/dashboard/src/`: `Chart.tsx` (`Lines`, `tooltipWith`, `Drawn`), `Trend.tsx`, `App.tsx` (the notes at the foot, and "This view"), `Metrics.tsx`, `Staff.tsx`, `Dialogs.tsx`, `About.tsx`, `phone.ts` and `index.css`.

### 1. The popup, on phones only

- No popup floats over a trend chart. Tapping the chart picks the nearest year, marks it with the rule and larger points, as pointing does now, and shows that year's amounts in a box just below the chart.
- The box has what the popup has now: the year, then each line's dot, name and amount. Lines with no amount that year are left out.
- Before the first tap, the box says "Tap the chart to see a year's amounts." It keeps its height, so that the page doesn't jump when the year changes.
- A tap also makes the nearest line heavier now. Keep that, unless the two get in each other's way. If they do, say so in the Report, with a proposal.
- Swiping over the chart still scrolls the page, and doesn't change the year.
- The box isn't in the saved picture of the chart, or in the PDF.
- Look at the popups on the bar charts too, and on the charts that cbrief-055 adds. If one covers what it describes on a phone, give it the same box, or say in the Report why not.
- Computers and tablets keep the popup as it is.

### 2. Links to other sites, at every size

- Every link to another site opens in a new tab, with `rel="noopener"`, as the links in About do already. That includes Google Sheets, GitHub and Bluesky.
- Links within budgetpedia.ca, "This view" and the downloads stay as they are. The `.ods` link is a download if the browser treats it as one. Check what it does on a phone, and if it opens a page, give it a new tab.
- Where a reader can't tell from the words that the link opens another site, add a few words, not only a symbol. "The statement as a Google Sheet" is clear enough.

### 3. Four fixes from cbrief-055's review, at every size

The findings are in the Review of [cbrief-055](cbrief-055-all-the-money-measures.md). Read findings 1, 2 and 6, and the small note on the filter's notice.

- **Costs below zero** (finding 1), in `allmoney.ts`. When a program's costs add up to less than zero, take its kinds of cost off each other first, and count only what is left as money coming in. So Transit Expansion shows nothing in 2020, as in 2021. Make the same change in `ai-scripts/check_all_money.mjs`, where it works the parts out for itself.
- **The budget book sentence** (finding 2), in `Money.tsx`. A program whose remainder is "To general revenue" also says that the amount matches the City's budget book, for the programs and years that `mappings/program-book-net.csv` says do. For example: "We work it out, and it matches the program's net budget in the City's budget book." The mapping doesn't change. Check how the Toronto Community Housing cases read there, if there are any. In `about.md`, "and the panel says so where it does" becomes "and the panel says so wherever it shows an amount". Check that this is true of every program and year.
- **The printed list** (finding 6). Under "Where all the money goes", the list's table no longer breaks a word in the middle when it's printed. Every figure stays whole and on the page.
- **The notice for a selection that a filter leaves out,** in `App.tsx`, under every measure. It now says that the selection isn't in the year's budget, and that the page shows the whole City. Neither is so. Say what happened, such as: "This link asked for “Toronto Water”, which isn't one of the tax-supported programs, so this shows all of those programs." Take the group's name from the filter's values, not from the code. A name that really isn't in that year's budget keeps the present notice, but the end of it has to name what the page shows.

The list's table may scroll sideways inside its own box on a phone (Henrik, 2026-12-24). Leave it.

**Version:** the next small one after cbrief-055's (1.3.1).

**Checks**

- **The popup:** at 320, 360, 390 and 430 pixels upright and 844 sideways, with 2, 5 and 8 or more lines, long names, staffing and "All three". Nothing covers the chart. The box shows the right year and the same amounts as the table, and is whole.
- **Touch:** a tap picks a year, a swipe scrolls, and a second tap changes the year. Turning the phone keeps the box right.
- **Links:** list every link in the dashboard, with its address and how it opens. Every one to another site opens a new tab, and the dashboard's own tab doesn't change.
- **Part 3:** compare every program, group and filter in all eight years, under both new measures, with 1.3.0. List every figure that changed, and say why. List the programs and years that gain the budget book sentence, and check each against the mapping. Try the notice with each filter, each kind of selection and each measure, and with a name that isn't in that year's budget. Print the list from a computer and from a phone.
- **Nothing else moved:** apart from part 3, on larger screens the pictures are the same as before, and the figures, downloads, saved charts and PDFs are the same at every size.
- The type check and the build pass, with no console errors.

**Workboxes** has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers.

**Out of scope:** the review's other findings; other changes to the charts; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, the work is committed, and Henrik can try it on a phone. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
