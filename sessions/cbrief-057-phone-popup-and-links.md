---
title: Two points from the phone trial of 1.2.1, the popup over trend charts and links that replace the dashboard; and four fixes from cbrief-055's review
status: done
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

**The words in the Report are approved** (Henrik, planner session, 2026-12-25: "agreed"): the link words "on GitHub", "on Google Drive" and "on Bluesky", the filter notice and the budget book sentence. The box's words don't matter any more, because cbrief-059 removes the box.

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

Run 2026-12-25 (Claude Opus 5.6), commit b78e899, version 1.3.1. All the checks pass, on a computer and in a simulated phone. **Not tried on a real phone, or in Safari.** Built, not deployed. The build takes "Last updated" from the front page, which still says December 24, so change that line and build again before deploying.

### For Henrik to judge

**The box, on phones only**
- Before the first tap: "Tap the chart to see a year's amounts."
- After a tap: the year, then each line's dot, name and amount. A line with no amount that year is left out. A note such as "(count partly estimated)" goes on its own line under the amount.
- The charts of where the money comes from and goes have the same box, with each part's percent and a Total row. There the tapped year's column is outlined.
- **The box is always as tall as its tallest year,** so the page never jumps. Before the first tap that leaves empty tinted space: usually 145 to 325 px, and 360 px at worst (staffing on a 320 px screen).
- **A tap still makes the nearest line heavier and fades the others, and that does get in the way.** After two or three taps for years, several lines are faded for no clear reason. I kept it, as the Brief says. Proposal: on a phone, pick a line only by tapping its name at the right, so that a tap in the chart only changes the year.

**Links:** words added where a link didn't say that it leaves the site
- "how the figures were made, on GitHub"
- "as an .ods file, on Google Drive"
- "the 2026 explanation page, on GitHub"
- "output/staffing.csv, on GitHub", in the staffing notes. In About, "on GitHub" follows the link.
- "Henrik Bechmann, on Bluesky"
- In About: "A year in brackets links to that year's explanation page, on GitHub."

**The budget book sentence,** now also under "To general revenue": "We work it out, and it matches the program's net budget in the City's budget book." About now says "and the panel says so wherever it shows an amount".

**The notice for a selection that a filter leaves out**

| Case | Words |
|---|---|
| A program | This link asked for “Toronto Water”, which isn't one of the tax-supported programs, so this shows all of those programs. |
| A group or an input | This link asked for “Support services”, which has nothing in the 2026 budget of the rate-supported programs, so this shows all of those programs. |
| Not in that year's budget, with a filter | This link asked for “Made-up name”, which isn't in the 2026 budget, so this shows all of the tax-supported programs. |
| Not in that year's budget, no filter | This link asked for “Made-up name”, which isn't in the 2026 budget, so this shows the whole City. |
| Part of the selection exists | … so this shows the nearest level above it, Rate-supported programs › Toronto Water. |

### Checks

"Final" means run on the build of b78e899. "Before" means run on the same source just before the commit.

| Check | Run on | Result |
|---|---|---|
| Box | Final | 13 views at 320, 360, 390, 430 and 844 px, 520 taps: the right year every time, 2,520 amounts the same as the table, the same height before and after, nothing cut off, no popup |
| Touch | Final | At 390 and 320 px, lines and columns: a swipe scrolls and never changes the year, a tap picks one, a second tap changes it, and turning the phone and back keeps it |
| Links | Final | Seven views, on a computer and a phone. All 35 links to other sites have `_blank` and `noopener`. Each was clicked: a new tab opened, and the dashboard's tab didn't change |
| Notice | Final | 3 filters (with none), 10 selections, 8 measures and views: 240 pages, the same right words under all 8. Two pages timed out while the machine was busy, and were right when tried again |
| Costs below zero | Before | 4,288 selections and 544 lists compared with 1.3.0, 273,880 figures. 66 differ, all of them Transit Expansion in 2020 |
| `check_all_money.mjs` | Final | Every check passes. Its known cases now name `P15` in 2025, `P60` in 2020, and the selections that hold only cents |
| Budget book sentence | Before | Of 419 programs and years that match in the mapping, 382 had it, 28 gain it, and 9 have no amount to show |
| Printed list | Final | From a computer and a phone, five views: no figure cut off or off the page. No word broken, except "Long-Term" at its own hyphen. A4 passed before the commit |
| Nothing else moved | Final | 16 views at three sizes: 93 downloads and saved charts are the same as 1.3.0. The words on the page are the same, apart from the added link words, and the box on phones |
| Pictures, computer and tablet | Before | With the added link words taken out, 52 of 72 panel pictures are identical to 1.3.0. The other 20 differ by 2 to 262 pixels each. I traced four of them: every differing pixel was in or beside the letters of a changed link |
| PDFs | Before | Same words as 1.3.0, apart from the link words, the build line and the list's table |
| Type check, build, console | Final | Pass, no errors. Lint gives warnings only |

- **What changed in Transit Expansion, 2020:** its bars go from $705,439.85 to $0.37, which shows as "There is nothing to show". No group's bars changed.
- **The 28 that gain the sentence:** `P03` in 2019, 2020 and 2023; `P14` from 2019 to 2024; `P20` in 2019, 2020 and 2026; `P31` and `P48` in all eight years.
- **The 9 with no amount to show:** `P15` from 2019 to 2023, `P41` in 2019 and 2020, `P60` in 2020, and `P16` in 2025.

### Every link in the dashboard

Links to other sites, all in a new tab with `rel="noopener"`. GitHub paths are in `HenrikBechmann/budgetpedia-toronto`.

| Words | Address |
|---|---|
| how the figures were made, on GitHub; the {year} explanation page, on GitHub; a year in brackets (About) | GitHub, `docs/{year}-budget-restated.md` |
| the statement as a Google Sheet | docs.google.com, one for each year |
| as an .ods file, on Google Drive | drive.google.com, one for each year |
| output/staffing.csv, on GitHub | GitHub, `output/staffing.csv` |
| `codes.programs.csv`, `codes.services.csv`, `codes.categories.csv`, `codes.sub-categories.csv`, `program-scope-changes.csv`, `service-functions.budgetpedia.csv`, `service-functions.city.csv`, `trend-notes.csv` (About) | GitHub, `mappings/` |
| on GitHub (two in About) | the project on GitHub; `Freems88/budgetpedia-toronto-analysis` |
| Alex Freeman's independent analysis | freems88.github.io/budgetpedia-toronto-analysis |
| Henrik Bechmann, on Bluesky | bsky.app/profile/henrikbechmann.bsky.social |
| CC BY 4.0 | creativecommons.org/licenses/by/4.0 |
| Open Government Licence – Toronto | open.toronto.ca/open-data-licence |
| GoatCounter | goatcounter.com/help/privacy |
| Table 18-10-0005-01, Table 17-10-0155-01 | www150.statcan.gc.ca |

Links that stay on the site: "Overview", "Budgetpedia Toronto" and "Dashboard" open in the same tab. "their licences" opens a new one, as before. "This view", at the top of a printout, wasn't changed, and wasn't clicked.

### Choices of mine

- **No box for the single bars across the page** (where the money comes from and goes, one year). Their popup sits above the bar, over part of the heading or the row above. It doesn't cover the part it describes, the table below has every amount, and a tap elsewhere closes it.
- **No box for the ordinary bar charts.** A tap on a bar looks inside it, and no popup stays open.
- **The box covers no more than 7 lines,** because a trend chart shows at most six lines and "Other". So the Brief's "8 or more" can't happen, and 7 was tested.
- **The printed list's table is in smaller type** (12 px), which is what lets the words stay whole. It also prints on fewer pages than 1.3.0, or the same number: 6 instead of 13 for the percents, from a computer.

### Found, not changed

- **The printed trend table still breaks words,** such as "Conventi-onal", when printed from a phone. 1.3.0 does the same. The Brief covered only the list's table.
- **Nothing here makes cbrief-058's brief wrong.** It changes `App.tsx`, `Staff.tsx`, `Trend.tsx` and `index.css`, as this did, so start it from this commit.

### What the skill should learn

- When a check compares two versions, compare the old one with itself first. I took small picture differences for noise, and that comparison showed that they were real, though harmless.
- When a tap or click test fails, check where it landed before blaming the page. A fixed position had slipped off the chart after a scroll.
- Don't run many browsers at once to save time. They made pages time out that were fine alone.

### Not checked

- A real phone, and Safari.
- A screen reader reading the box.
- "The rest" in staffing charts, whose amounts in the box have no table row to compare with.
- The popup in the stacked lists wasn't photographed.
- Usage: no `/usage` reading was taken.

## Review

Reviewed 2026-12-25 (Claude Opus 5.6), with cbrief-059, as one version: **passes, and nothing in the code has to change before the deploy.** The findings and the checks are in the Review of [cbrief-059](cbrief-059-trend-tables.md). The box in part 1 was left out, because cbrief-059 removed it.
