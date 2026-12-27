---
title: Trend gets the four standard lenses under Break down, and always draws a chart
status: running
written: 2026-12-27
written_at: 8008145
depends_on: none
---

# cbrief-065: Trend gets the four standard lenses under Break down, and always draws a chart

## Brief

**Goal:** in Trend, *Break down* offers the same four lenses as One panel, and a trend with *Show* set to Chart draws a chart even when nothing sits below the selection.

**Why:** Henrik, 2026-12-27, looking at Parks and Recreation in the Budgetpedia groupings (Trend, By functions): "shouldn't the lens choices at the right be standard, and shouldn't the breakdown panel be showing a chart?" Two causes, both read in the code:

- **No chart.** `codeTrend` (`web/dashboard/src/model.ts`) finds no level that splits, so `level` is null and `charted` is false. The page then shows only the table's Total row, and doesn't say why there is no chart. It can happen wherever nothing sits below the selection.
- **Two choices only.** Trend's `BreakDown` (`web/dashboard/src/Trend.tsx`) offers the selection's own parts, or By inputs. That was the scope of cbrief-045, item 8. One panel and Compare offer By program, By inputs, By org units and By functions.
- **So a sentence is wrong in Trend.** `NO_SERVICES` says "To see them, break it down By program", but Trend has no such button.

**Approval:** Henrik, 2026-12-27 ("yes"), for the four lenses in Trend and the *Years* choice. Part 4's question was settled the same day. The dash sentence in part 5 is approved (2026-12-26). Deploying needs a separate approval.

**Inputs:** `web/dashboard/src/` (`Trend.tsx`, `model.ts`, `App.tsx`, `url.ts`, `staffing.ts`), and the dashboard's data, which doesn't change.

### 1. A chart for the total

- Where nothing splits, draw one line for the selection's total. The table below stays as it is.
- Where the lines can't be followed across years, so they aren't charted (`UNMATCHED`, such as commitment items), keep the reason on the page and draw the total's line too.
- The chart can be saved, like any other trend chart.

### 2. The four lenses

- **The rule** (Henrik, 2026-12-27): the Break down choices are always the same, with some disabled as required. So the same four buttons show in One panel, Compare and Trend, for every selection, measure and kind of figure, in the same order and with the same labels, and the Grouping menu beside them. One that can't apply is greyed out, with its reason. "As a whole", "By service", "By part" and the like are no longer buttons: the title already names the level.
- **The lens that the selection was made with** goes on to the levels below the selection, as now. With By functions at Parks and Recreation, that is the total's line, with the `NO_SERVICES` sentence.
- **Another lens** starts at its top, and shows its first level that splits the selection, as One panel does (`breakdown`). Lines follow codes across the years, as now.
- **By inputs** keeps its present rules: one line for each statement line, or for each type under Net cost (`inputsTrend`).
- **When the selection was made by inputs,** the other three lenses now work too. An example is Outsourcing, by program, 2019 to 2026.
- **A lens that can't split the selection in any year** is greyed out, with its reason, as in One panel. Judge it over all the years, not only the year shown.
- **Staffing trends** show the four buttons too. The selection's own lens is on, and the others are greyed out with their reasons ("Staffing isn't given by inputs" exists). What the trend shows doesn't change.
- **The two measures of all the money** show the four buttons, all greyed out, with the reason that One panel gives.

### 3. By org units on the right, and Years

When By org units is chosen on the right, show the same *Years* choice as when it's chosen on the left: as published, or in the 2026 structure. The subtitle and the notes on structure follow the lens that places the programs, on either side.

### 4. The address

- **An old link must open the same view as now.** Trend links already carry `right=`, which Trend ignores, so don't start reading it there: old links would change. Use `by=` instead. `by=inputs` exists already. No `by=` means the selection's own lens.
- **Trend keeps its own Break down choice,** apart from One panel's, and starts with the lens that the selection was made with (Henrik, 2026-12-27: "the lens I selected by"). One panel opens By program broken down By inputs, so carrying it over would show statement lines on a first click on Trend.
- An unknown value of `by=` opens the usual view and says so, as for other settings.

### 5. Smaller items in the same files

- **The sentence about dashes,** in the code since a65b7ec and not deployed. Look at it on Shelter's trend. Where the lens on the right isn't the selection's own, check that each part of the sentence is still true.
- **Environment & Climate, By org units as published:** the citation and download don't mention the 2020 move, because they carry only the notes on moves (cbrief-064's review, finding 1). Where another note on the page takes the place of a move's note, carry that one.
- **Staffing in the City service groupings:** a group with no figures of its own isn't a link, though groups inside it can have figures. Make it a link where something inside it has a figure.

**Output:** the changes above, version 1.7.0, and one sentence in About on Break down in Trend. Put all new wording in the Report for Henrik. The planner writes the changelog line and the front page date.

**Checks**

- **Nothing moves by default:** every trend with no `by=`, and with `by=inputs`, old code against new, in every lens, year and measure. No total or line differs. The only change is the added chart where there was none.
- **Trend against One panel:** for every selection and every lens on the right, with *As published* and the same year and measure, where both split at the same level, Trend's figures for the year shown equal One panel's rows, to the cent. List every case where the levels differ, with the reason.
- **Lines add up to the total,** or the difference is explained (money with no activity, `$0` placeholders).
- **Against `output/`:** Outsourcing by program in 2019 and 2026 equals the sums from the yearly files.
- **Parks and Recreation,** Henrik's view: a one-line chart of 433.6, 420.7, 416.2, 443.1, 448.2, 480.5, 526.0 and 476.5 ($ millions), and By program shows its services.
- **Links:** old trend links with `right=` open as before. New ones survive a reload and the Back button.
- **Notes:** no note on years is lost, and none shows for a program that isn't in the selection.
- **Looked at in a browser,** wide and on an emulated phone, including the saved chart, the table's download, the citation and the printed view. Also the three `.mjs` checks and the type check.

Ask the Workboxes planner before any build, browser or full-CPU script.

**Out of scope:** Compare; drilling inside a trend's right side (a click on a line still moves the selection, and only where it does so now); staffing by other lenses; any figure.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the wording and the deploy.

## Report

**Ready for review (2026-12-27).** The code is written and the checks below have run. It isn't reviewed or deployed.

### Checks

| Check | Result |
|---|---|
| Type check, lint, test build (to a scratch folder) | Passed. Lint gives only the warnings that were there before |
| `ai-scripts/check_trend.mjs`, the quick run, against the code from before this brief | Passed, all five parts, after two corrections to the check itself |
| Browser, wide: Parks and Recreation, Shelter, Outsourcing and the City by several lenses, staffing, all the money, old and mistyped links, the notes, the citation, the download and the printed line | As meant, with no console errors |
| Browser, phone width | The four choices and Years fit |
| Saved charts, as PNG and SVG | Saved for a one-line chart and for one by org units. The one-line PNG looks right |
| A commitment item chart | One line, with its reason, and the items in the table under it |
| A staffing link with City groupings | Stays on By functions, also after a reload. The other lenses are greyed |
| The band behind the second row of settings, at 950, 1024, 1280, 1920 and 2400 wide, and on a phone | One row each, as wide as the bar, with no sideways overflow |
| `ai-scripts/compare_versions/`, 249 pages, version 1.6.2 against this one | In the differences looked at (the first of each kind), the Break down row changed as meant, some charts are new because they now show one line, the sentence about dashes and blank cells is the clearer one from commit a65b7ec (below), and a few old pages were caught still loading. The rest of the differences haven't been read one by one |
| `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs` | Passed |

**One more change goes live with this version.** Commit a65b7ec (2026-12-26, 18:35) was made just after the last deploy. On the page and in the downloads, it says that a dash, or a blank cell, means something "isn't in this selection's budget that year", and not "isn't in that year's budget". The comparison shows it because the live version doesn't have it yet.

**What the corrections to the check were.** It first failed where the lines are short of the total. Each gap that it found is exactly the rows with no activity in the City's file: 311 in 2021, and corporate financial strategies in 2021 and 2022, both of which About already mentions, and 4 cents in Environment and Climate in 2026. It also failed where One panel lists two names in 2020 that share one code (S185), which Trend draws as one line. The live version does the same in both cases. The check now tests that each gap equals those rows to the cent, and each pair of names adds up to its line.

**The quick run doesn't cover everything.** It takes each unit in one of the years that have it, and about one in 40 of the rows below activities. `--years` takes every year, and hasn't been run.

### Added: a band behind the second row of settings

Henrik asked for this on 2026-12-27, for version 1.7.0. Dollars, Per 100,000 population, Programs and Show are now always a row of their own on a computer, on a pale grey band. Before, they wrapped, so a wide window put some of them in the first row. On a phone the same four have the band in the settings panel. No wording changes. Henrik saw the screenshots and approved the shade, `#edeff1`, on 2026-12-27.

### New wording

Henrik approved all of it on 2026-12-27, including the shared sentence for lenses greyed out for the same reason.

In Trend, on the page:

1. Above a chart that shows only the total: "Commitment items aren't matched across years, so the chart shows only their total. The table shows what each year's budget has under each name."
2. Where nothing splits, the reason in One panel's words, such as "Everything here is in one program, so this lens has nothing to split."
3. When the lens on the left and the one on the right both place programs, each is named: "By functions (Budgetpedia groupings): each program is in the same place in every year. By org units, as published: each year's figures under that year's own placement." In the 2026 structure, the second ends "in the 2026 structure: each year's figures under the 2026 placement of their program's code."
4. For lines by another lens's groups: "A dash means that the selection had nothing there in that year's budget." This sentence is already used for By inputs.
5. Staffing, on the lenses greyed out: "In Trend, staffing is broken down only by the lens that the selection was made with." By inputs keeps One panel's reason.
6. Staffing, where there are no figures: "There are no staffing figures here to break down." This is One panel's sentence.
7. An old or mistyped link: "This link asks for a breakdown that the dashboard doesn't have, so it shows the usual one."
8. Printed: "Broken down by inputs." replaces "Broken down by statement line.", and the other lenses are named the same way.

In One panel and Compare: lenses greyed out for the same reason now share one sentence, such as "By inputs and By functions: …".

In About:

9. "In Trend, *Break down* starts with the lens you selected by, and shows your selection's own parts, such as a program's services. Any other lens splits the same selection its own way: *By inputs*, for example, gives our statement's lines, such as Outsourcing."
10. On commitment items: "The chart of their trend shows only the total, and the table shows the items."

## Review

**Verdict (2026-12-27): passes.** A fresh session on Opus reviewed commit a7087f5, then looked at the first fixes in a browser. No figure is wrong, and nothing is of high severity.

**Checked**

- Figures, worked out separately from the all-years table and the mapping files: 2,544 trends from 438 random selections, over all eight years, four measures, the 2026 structure and both funding filters. Every total matches in every year. Another 84 weren't compared, because the reviewer's script couldn't match their paths.
- Old code against new, on random samples: One panel, Compare, By inputs trends, staffing trends and the money-flow measures are the same. 14 of 73 trends by the selection's own lens differ. In the 9 examined, only the new sentence on commitment items does. The other 5 weren't broken down.
- 316 of 320 old links give the same address and messages. The other 4 only drop a `by=inputs` that changes nothing.
- In a browser: 15 old and new views, reload, Back, keyboard, phone width, print view, a saved chart, a download and the citation. No console errors.
- Not checked: page breaks in the PDF, a screen reader, taps on a phone, browsers other than Chromium, and parts 2 to 5 of `check_trend.mjs` by the reviewer. The run before the review passed all five.

**Findings**

| # | Severity | What | Result |
|---|---|---|---|
| 1 | Medium | The Grouping menu in staffing trends could be changed, with no effect on the page | Fixed: it's greyed out |
| A | Medium | Line charts left out years with no figures, and by the code joined a line across a gap. The live version does this too | Fixed: every year is on the axis, and a year with no figure leaves a gap in the line, as in the staffing index |
| 2 | Low to medium | A one-line chart's title and subtitle described the table's rows | Fixed: they describe only the total, and the sentence on dashes is below the chart |
| 5, B | Low | The names of downloaded files didn't say which lens a trend is broken down by | Fixed, except for the money-flow measures, which have no such lens |
| C | Low | An unclear sentence below the one-line chart, from the first fix of 2 | Removed |
| 3 | Low | From By inputs with "Where all the money comes from", another Break down choice leaves all four greyed out until Measure is changed | For later |
| 4 | Low | Where nothing splits a program, By functions suggests the City service groupings, which don't split it either (7 of 357 program trends tried) | For later |
| 6 | Low | About says a click on a name looks inside it. That isn't so for lines by another lens | For later. It needs new wording |

The planner session made the fixes. The reviewer saw 1, 2 and 5 in a browser, but not A, B or C, which came after.

The planner session then looked at A, B and C in a browser. Development Review's transfers show all eight years. Environment & Energy Office, in Facilities Management, has gaps at 2020, 2021 and 2024, both alone and among its service's other activities, and the tooltip gives a dash for 2024. A several-line chart and a staffing chart look right. No console errors. A saved picture wasn't made again after A.
