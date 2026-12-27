---
title: Trend gets the four standard lenses under Break down, and always draws a chart
status: queued (one question open, in part 4)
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

**Approval:** Henrik, 2026-12-27 ("yes"), for the four lenses in Trend and the *Years* choice. The first question in part 4 is still open. The dash sentence in part 5 is approved (2026-12-26). Deploying needs a separate approval.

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
- **Open, ask the planner for Henrik's answer before building this point:** does Trend keep its own Break down choice, or does One panel's carry over? Henrik approved a description in which it carries over. The planner then found that One panel opens By program broken down By inputs, so a first click on Trend would show statement lines, where it shows programs today. The planner recommends that Trend keep its own choice, starting with the selection's own lens.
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

## Review
