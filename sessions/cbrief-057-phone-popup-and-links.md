---
title: Two points from the phone trial of 1.2.1, the popup over trend charts and links that replace the dashboard
status: waiting
written: 2026-12-24
written_at: ed0450d
depends_on: cbrief-055 (done; it changes the same files, and adds charts that need the same treatment)
---

# cbrief-057: The popup over trend charts, and links that replace the dashboard

## Brief

**Goal:** on a phone, nothing covers a chart while someone reads it, and no link takes them away from the dashboard without their meaning to leave.

**Why:** Henrik tried version 1.2.1 on a phone on 2026-12-24 and found two things. Neither is new in 1.2.1. Everything else was good.
- "The popup over a trend chart can get in the way."
- "I tapped something and got an editor, and got lost." The dashboard has no editor of its own. We think that it was the link to a statement's Google Sheet, or a "Source" link to a file on GitHub. Both open in the same tab, in place of the dashboard.

**Approval:** Henrik approved both fixes below in the planner session on 2026-12-24 ("yes, all approved"). The details of the box, such as its words, are the planner's: list them in the Report, for Henrik to judge on a phone.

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

**Version:** the next small one after cbrief-055's (1.3.1).

**Checks**

- **The popup:** at 320, 360, 390 and 430 pixels upright and 844 sideways, with 2, 5 and 8 or more lines, long names, staffing and "All three". Nothing covers the chart. The box shows the right year and the same amounts as the table, and is whole.
- **Touch:** a tap picks a year, a swipe scrolls, and a second tap changes the year. Turning the phone keeps the box right.
- **Links:** list every link in the dashboard, with its address and how it opens. Every one to another site opens a new tab, and the dashboard's own tab doesn't change.
- **Nothing else moved:** on larger screens the pictures are the same as before. The figures, downloads, saved charts and PDFs are the same at every size.
- The type check and the build pass, with no console errors.

**Workboxes** has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers.

**Out of scope:** other changes to the charts; the front page; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, the work is committed, and Henrik can try it on a phone. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
