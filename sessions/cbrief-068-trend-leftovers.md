---
title: Three small fixes to Break down in Trend
status: queued
written: 2026-12-27
written_at: 9fb843e
depends_on: none
---

# cbrief-068: Three small fixes to Break down in Trend

## Brief

**Goal:** the three findings that cbrief-065's review left for later (3, 4 and 6) are fixed: a way back from a dead end, a suggestion that always works, and a true sentence in About. No figure changes.

**Approval:** Henrik asked for this brief on 2026-12-27. The wording in parts 2 and 3 isn't approved yet. Deploying needs a separate approval.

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

## Review
