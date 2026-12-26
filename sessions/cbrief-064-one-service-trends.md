---
title: The trend of a program with one service goes straight to its activities
status: running
written: 2026-12-26
written_at: 4f52463
depends_on: none
---

# cbrief-064: The trend of a program with one service goes straight to its activities

## Brief

**Goal:** when a program has only one service in the year shown, its trend has a line for each activity, not one for each service.

**Why:** the dashboard's list shows such a program and its service as one row. So the service's name in the trend isn't a link, and no chart shows all the activities.

**Inputs:** `web/dashboard/src/model.ts` (`codeTrend`), and the dashboard's data, which doesn't change.

**Approval:** Henrik, 2026-12-26: "yes, go straight to the activities". Deploying needs a separate approval.

**Rule:**

- It applies where the program's rows in the year shown have one service, with two or more named activities. All the program's rows count, so the lines are the same for every measure.
- The selection is still the whole program in every year, so its totals don't change. Activities of services that it had in other years are lines too.
- Money that the City gives no activity for stays in the total only, as in every other trend by activity.
- Notes on years that belong to the service still show.

**Output:** the change in `codeTrend`, version 1.6.2, and a changelog line.

**Checks:**

- Every trend at or above a program, in every lens, year and measure, old code against new: no total changes, and only programs that meet the rule change their lines.
- The lines add up to the total, or the difference is money without an activity.
- Each activity that the year shown has is a link to a row in the list.
- No note on years is lost.
- The three `.mjs` checks and the type check pass. The pages are seen in a browser, wide and narrow.

**Out of scope:** staffing trends, which stop at programs, and Compare.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the deploy.

## Report

Built in the planner session, 2026-12-26 (Claude Opus 5.6), as version 1.6.2.

**What changes:** two programs meet the rule. No other program does in any year.

| Program | Years shown | Lines before | Lines now |
|---|---|---|---|
| Toronto Shelter and Support Services | 2024 to 2026 | 2 services | 6 activities: 2 of today's, and 4 of Social Housing System Management, which end in 2022 or 2023 |
| Environment & Climate, under its three names | 2020 to 2025 | 3 services | 8 activities: 4 of Environment & Energy, and 4 of Urban Forestry, which start in 2026 |

- This is *By program*, and *Organization* in the 2026 structure. *Organization* as published already showed the activities, because each year has its own placement there. So the views now agree.
- The chart draws up to six lines. So Environment & Climate shows its five largest activities and "Other", and the reader can tick others.

**One addition:** where a trend passes over the only service, the notes on that service still show. In *Organization* as published they didn't before, so two approved notes now show there too: `environment-energy-2020` for Environment & Climate, and `shelter-federal-support-2025` for Shelter. The Shelter trend also gains the two approved notes on its activities (`shelter-sites-2021` and `housing-stability-2023`). There is no new wording.

**Checks**

| Check | Result |
|---|---|
| Every trend at or above a program, old against new: all lenses, 8 years, 3 measures | 10,527 trends. No total differs. Only the two programs' lines change. No note is lost |
| Lines against the total | Equal, except for 4 cents in 2026 for Environment & Climate: a row of Facilities Management with no activity code |
| Links | Every activity with money in the year shown opens its row |
| Notes on services that moved | The same as before for both programs |
| The three `.mjs` checks and the type check | All pass |
