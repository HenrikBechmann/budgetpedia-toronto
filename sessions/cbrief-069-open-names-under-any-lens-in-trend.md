---
title: Names open under any lens in Trend
status: done (review next)
written: 2026-12-28
written_at: ecb08ec
depends_on: none
---

# cbrief-069: Names open under any lens in Trend

## Brief

**Goal:** in Trend, a click on a name looks inside it whatever the breakdown lens, as it does in One panel and Compare. Now a name opens only when the breakdown uses the lens that the selection was made with.

**Approval:** Henrik asked whether that limit is necessary (2026-12-28). It isn't, and Henrik asked for this brief, then for the run, the review and the deploy, "unless a problem is found". Henrik hasn't seen the design below. The planner settled it, so the final report lists each choice, and any of them can be changed.

**Inputs:** `web/dashboard/src/`, on top of the five interface changes made earlier the same day (1.7.3, not deployed), and the dashboard's data, which doesn't change.

### The design

1. **What a click does.** Under the lens of the selection, with no steps yet, it moves the selection on the left, as now. Under another lens, or once there are steps, it adds a step and leaves the left-hand list alone, for example Toronto Police Service › Outsourcing. The breadcrumb shows the steps, and each part of it goes back.
2. **Steps only narrow.** They filter the rows that the trend's selection has, and never bring in others. So the trend that opens has the same total as the line that was clicked, to the cent, in every year. A coded level (program, service, activity, category, sub-category) is followed by the codes that the label has in the year shown. Any other level is followed by name.
3. **Which names open.** A line that has rows in the year shown, and whose label there leads to that line's code and no other. Never: commitment items (they aren't matched across years), Other, the rows not charted, Total, the operating surplus, and the parts of the two money measures. This matters because a step holds a label, and a trend follows codes.
4. **Under By inputs,** a statement line opens into the City's categories, then sub-categories.
5. **Below a step,** the breakdown starts under the last step in the same lens, as in One panel.
6. **Changing** the breakdown lens, the measure, the year or the view keeps the steps that still have rows, as One panel does. Choosing another selection on the left does too.
7. **Addresses.** A trend's steps go in a new parameter, `inside=`. Trends made before this may carry One panel's `drill=`, which had no effect there, and it stays without effect in Trend. So every old link opens the view that it opens now.
8. **Staffing and the two money measures** in Trend take the steps too. Where the steps aren't whole programs, the page gives the reasons it already has.
9. **Titles, file names, citations, the print line and notes** follow the steps.

**Output:** the change above, an updated `ai-scripts/check_trend.mjs`, one corrected passage in About, and version 1.8.0, which carries the 1.7.3 changes too. The planner writes the changelog line and the front page date.

**Checks**

- **Without steps, nothing changes:** `check_trend.mjs`, old code against new. The only differences are which names open, and suggestions that depend on that.
- **Opened totals:** for every line that opens, in the sample that `check_trend.mjs` takes, the opened trend's total equals the line in all eight years, to the cent. Also two steps deep, and across renamed codes.
- **Trend against One panel** with the same steps, for the year shown. List every kind of difference.
- **Against `output/`,** without the dashboard's code: Toronto Police Service's outsourcing in 2019 and 2026.
- **Lines add up** to the total, or the difference is explained.
- **Addresses:** old links with `drill=` open as before; `inside=` survives a reload, Back and Forward; a step that doesn't exist is reported to the reader and dropped.
- `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`, the type check and lint.
- **Looked at in a browser,** wide and at phone width: the breadcrumb, a click in the chart and in the table, the phone's "Look inside" button, the saved chart, the download, the citation and print. No console errors. The five changes of 1.7.3 too.

Wait for the Workboxes planner's message before any build, browser or full-CPU script.

**Out of scope:** any figure; One panel and Compare, except the titles already changed in 1.7.3; matching commitment items across years.

**Done when:** the checks pass, a fresh session has reviewed it, and it's deployed, or a problem has stopped it.

## Report

Run by the planner session on 2026-12-28 (Opus). Code: a2a1c78. Check: f40d63d and the commit of this Report. No figure or data file changed.

**What was built.** The design's nine points, as written. In the code, a line now carries what a click on it does: a path selects on the left, and a step goes inside (`Open` in `model.ts`). Point 3's rule, that a label must lead to its line's code and no other, is in `openSteps`.

**Beyond the brief**

- Suggestions of another lens now count names that open, so some appear in Trend that didn't before (307 of the sentences checked, all in Trend, under the Budgetpedia groupings). Each leads to a lens that shows the services.
- One panel's staffing links could lose a step made under By inputs' "all" measure when checked. They keep it now.
- Left as it was: in One panel, a step made in a lens's groups doesn't count towards the credit line for the groupings once the breakdown lens changes. In Trend it does.
- About now says: "You can click most names in the chart or the table to look inside them, with any lens."

**Checks**

- `check_trend.mjs`, all five parts, with `--old` (the source at d7f59a2): every check passes. 987 selections and 9,510 trends. A part takes about two minutes, and all five about nine.
- **Without steps** (check 1): the same lines, amounts, names and totals. The only difference is in which names open: 1,635 trends by inputs had none, and now have some.
- **Opened totals** (check 9): 4,681 lines opened. Every step has its line's total in all eight years, one and two steps in. Two kinds of name that select on the left, as before this brief, differ from their line. 353 opened years are of a service that is followed to every program that has it, which is as designed. Nine are the fault below.
- **Trend against One panel** with the same steps: 2,418 splits at the same level with the same amounts, and no total that differs. The levels that differ are listed by the check. They come from Trend skipping a level that has one line in all the years, where One panel looks at one year.
- **Against `output/`** (check 10): Toronto Police Service's outsourcing is $51,583,024.26 in 2019 and $97,684,375.26 in 2026, in both, and by sub-category too.
- `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs` and the type check pass. Lint gives the same 31 warnings as before.
- **In a browser** (headless Chromium, 1280 wide and as a phone): clicks in the chart and the table, the breadcrumb, reload, Back and Forward, the phone's "Look inside" button, the saved chart (PNG and SVG), the download, the citation and print. Also a missing step and an unknown level, changing the view, lens, measure, dollars, selection and Programs setting with a step on, and four old `drill=` links beside the live build. No console errors in Trend. The bar charts give the same Vega warnings as the live build. A window between phone width and 950 pixels scrolls sideways, as the live one does.

**Corrected in the check itself.** Its first run failed 14 times. Ten were its own faults: it compared Revenues with the wrong sign after a click changes the measure from net (8), and it expected the Police's outsourcing by category, where Trend goes on to the sub-category (2). The other four are the fault below. It also took over half an hour a part, so it now opens fewer lines.

**An older fault, found on the way, and not fixed.** By org units, a unit's trend loses the years when its name was spelled differently, such as "&" for "and". 41 names. The live version has it, and the old and new code give the same list. The check counts it apart, so that it doesn't hide. The fix is in [cbrief-070](cbrief-070-org-units-follow-renamed-units.md), waiting for Henrik.

**Not checked:** Safari and Firefox, and a real phone.

**For the skill:** nothing. This is about the dashboard only.
