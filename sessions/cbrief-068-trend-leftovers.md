---
title: Three small fixes to Break down in Trend
status: done
written: 2026-12-27
written_at: 9fb843e
depends_on: none
---

# cbrief-068: Three small fixes to Break down in Trend

## Brief

**Goal:** the three findings that cbrief-065's review left for later (3, 4 and 6) are fixed: a way back from a dead end, a suggestion that always works, and a true sentence in About. No figure changes.

**Approval:** Henrik asked for this brief on 2026-12-27. Henrik approved the wording in parts 2 and 3 the same day, and running it. Deploying needs a separate approval.

**Inputs:** `web/dashboard/src/` (`App.tsx`, `Trend.tsx`, `BreakDown.tsx`, `model.ts`, `about.md`), and the dashboard's data, which doesn't change.

### 1. A way back from the money measures (finding 3)

**Now:** in Trend, with the whole City selected on the left by *By inputs*, and *Measure* on "Where all the money comes from" (or "goes"):

- The page shows the trend by inputs, and Measure is greyed out, because the selection sets it (`trendFixed` in `App.tsx`).
- Choosing another Break down lens ends that. The kept measure comes back on, and `FlowTrend` greys out all four lenses (`PARTS_OF_ITS_OWN`). The reader can't go back to By inputs without changing Measure.

This is read from the code. Repeat it in a browser first.

**Change:** in that one state, leave *By inputs* live in Break down, so that one click goes back. The other lenses stay greyed out, with the same reason as now. No new wording.

**Why not another way:** greying the other lenses before the click would leave the reader stuck too, because Measure is greyed out there. Changing the measure for the reader breaks the rule in About that only the reader changes the settings.

### 2. Suggest only what works (finding 4)

**Now:** where a program can't be split in the Budgetpedia groupings of By functions, the page says (`NO_SERVICES`): "Services aren't shown in these groupings. To see them, break it down By program, or choose the City service groupings." For 7 of the 357 program trends that the review tried, the City service groupings don't split the program either.

**Change:** test both suggestions for the selection before making them, in Trend over all the years, and in One panel and Compare for the year shown.

| What splits the selection | What the page says |
|---|---|
| Both | The sentence as now |
| By program only | "Services aren't shown in these groupings. To see them, break it down By program." |
| The City service groupings only | "Services aren't shown in these groupings. To see them, choose the City service groupings." |
| Neither | "Everything here is in one program, so this lens has nothing to split." (already used elsewhere) |

`breakdown` and `noLines` in `model.ts` each choose this sentence. Use one shared function, so that the two can't differ. Where By program splits a program only into activities, because it has one service, check that "To see them" still reads as true, and bring it to Henrik if not.

### 3. About: when a name can be clicked (finding 6)

**Now,** in "Choose a view", after the sentences on Break down in Trend: "Click a name in the chart or the table to look inside it." Names open only when the lines are by the lens that the selection was made with.

**Proposed:** "With the lens you selected by, click a name in the chart or the table to look inside it, down to the lowest level. With another lens, the names don't open."

Check it against the page in all four lenses, and for staffing and the two money measures, before showing it to Henrik. The hint above the table already shows only where a name opens, so it stays.

**Output:** the changes above, and version 1.7.1. The planner writes the changelog line and the front page date.

**Checks**

- **Part 1:** in a browser, with both money measures: By inputs, then another lens, then back in one click. Reload and the Back button work in each state. In every other state with a money measure, all four lenses are greyed out as before.
- **Part 2:** list every program and year, and every program trend, where the sentence shows, with what it suggests. Test each suggestion by breaking the selection down that way: every one must split it. Give the counts for each row of the table above. The 7 program trends must be among those that changed.
- **No figure changes:** `ai-scripts/check_trend.mjs` (the quick run), old code against new. The only differences are the reasons in part 2.
- `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`, the type check and lint.
- **Looked at in a browser,** wide and at phone width, with no console errors.

Ask the Workboxes planner before any build, browser or full-CPU script.

**Out of scope:** making names open under another lens; any other wording; any figure.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the wording and the deploy.

## Report

Run 2026-12-27, on Claude Opus, in the planner session. All three parts are done, as version 1.7.1. No figure changed.

**1. The way back.** The dead end was repeated in a browser first, on 1.7.0: with both money measures and each of the three other lenses, all four lenses were greyed out, and so was the way back. In 1.7.1, *By inputs* stays live in that state, and one click returns. Reload, Back and Forward give the same page in every state (12 cases). Of 48 addresses with a money measure, old against new, only the 6 intended ones differ.

**2. Suggestions.** `breakdown` and `noLines` now share one function, `noServices`. It makes a suggestion only where that lens leads to the selection's services. In Trend, names open only with the lens you selected by, so another lens has to show the services themselves (corrected after the review: finding 1).

This is stricter than the brief's test ("splits the selection"), because the sentence says "To see them", and "them" is services. For many programs with one service, such as City Council, both lenses "split" the program, but only into commitment items. So the old sentence was misleading far more often than the review's 7 trends. Only the approved sentences are used.

Every program, year and measure (expenses, revenues, net cost, transfers), where the old sentence showed:

| What shows the services | One panel | Trend, expenses only |
|---|---|---|
| Both | 1,034 | 172 |
| By program only | 0 | 136 |
| The City service groupings only | 0 | 0 |
| Neither: "Everything here is in one program…" | 672 | 152 |

- Of the 672, By program goes straight to commitment items in 522, to nothing in 117, and to activities in 33. So the brief's worry about activities is settled: "To see them" is no longer said there.
- In the 136, the City service groupings stop at their sections or categories, whose names don't open there. "The City service groupings only" doesn't occur in this data. The sentence is there in case it does.
- The review didn't name its 7 trends. The program trends that the City service groupings don't split at all are CreateTO (revenues), Non-Program Taxation Tax Levy (revenues and net cost) and Development Review (transfers): 26, counting each starting year. All 26 changed, and no suggestion that's still made fails.

**3. About.** The sentence is in, and was checked in 112 states: each selecting lens, each Break down lens, five measures and staffing, and the two money measures. Names open only with the lens you selected by, and the hint above the table shows in exactly the states where a name opens. Some limits, none of them new: no name opens with the two money measures, in staffing by inputs, or where Break down uses the other grouping of By functions. A name with no money in the year shown doesn't open either, nor do a few others (finding 2).

**Checks:** `check_trend.mjs` old against new, with a new check 8 that tests the suggestions; `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`; type check; lint (no new warnings). All pass. Looked at wide and at phone width, with no console errors.

**For the skill:** nothing. This is about the dashboard only.

## Review

2026-12-27, by a fresh Claude session (Opus). **It passes, with four findings,** none of them high.

- The way back worked in all 12 cases, wide and at phone width, by click, tap and keyboard.
- Its own old-against-new comparison found no unexpected difference: 98,812 comparisons in One panel, 1,416 trends, and about 120 addresses in a browser.
- Its own counts matched the Report's, as the Report stood then.
- It ran 2 of 10 parts of `check_trend.mjs`. The planner ran all of it, before and after the fix.

| Finding | What was done |
|---|---|
| 1. Medium to low: in Trend, the City service groupings were suggested where they stop at sections or categories, whose names don't open there. So the services couldn't be reached (142 of 314 expense trends) | Fixed in `noServices`. Check 8 had the same fault, and now tests Trend by the stricter rule. The planner reran every part of the check and looked at five pages, wide and at phone width. The reviewer didn't see the fix |
| 2. Low: About says that names open "down to the lowest level", and some don't | Fixed, with new wording approved by Henrik (2026-12-27): "With the lens you selected by, you can click most names in the chart or the table to look inside them. With another lens, the names don't open." |
| 3. Low: beside the live *By inputs* button, the page still says "there is nothing else to break it down by" | Left. The brief allows no new wording there |
| 4. Low: the header of `check_trend.mjs` was out of date | Fixed |

**Deployed** 2026-12-27 as 1.7.1, from 4104c69, with Henrik's approval. All 20 live files match the build.
