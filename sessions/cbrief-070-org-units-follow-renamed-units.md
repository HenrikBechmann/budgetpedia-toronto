---
title: By org units, a unit's trend keeps the years before and after its name changed
status: running
written: 2026-12-28
written_at: f40d63d
depends_on: cbrief-069
---

# cbrief-070: By org units, a unit's trend keeps the years before and after its name changed

## Brief

**Goal:** in Trend, a unit selected on the left under By org units shows the same years as its line one level up.

**The fault.** It's in the live dashboard, and is older than cbrief-069, which found it. Select City operations › Infrastructure Services in 2024, by org units. The line for Policy, Planning, Finance & Administration has $8.2 million in 2025 and $8.7 million in 2026. Click its name, and 2025 and 2026 are empty, as if the unit had no budget. The City only changed "&" to "and", and shortened "Administration".

**The cause.** Under By org units, a unit that isn't part of an agency has its own name at the agency level as well as at the program level. `trendSelection` in `web/dashboard/src/model.ts` follows the program by its code, but the agency level by its published name. So a year with another spelling matches nothing.

**How far it reaches.** 41 published names lose years, all in City operations, among them Parks, Forestry & Recreation, the Office of the Controller and the City Manager's Office. It happens with By org units only. The same units selected By program are right, and so are the trends in the 2026 structure. No figure that is shown is wrong: years are missing.

**The change.** When the selection reaches a program, don't also match the agency level by a name that is the program's own. Keep matching the group and the area by name, as now: a unit in another area that year stays out, and the trend in the 2026 structure is there for that. Check first whether a selection that stops at the agency level, on such a unit, has the same fault.

**Checks**

- For every unit, area and year under By org units, the opened trend has the line's amounts in every year. `ai-scripts/check_trend.mjs` counts this fault apart in check 9, as "a known fault, to fix". Take that exception out, and the check must pass.
- With `--old`, the only differences are these units' missing years.
- A look in a browser at three of the units, and at the notes on their years.

**Output:** the fix, the check without its exception, and a changelog line under Corrections (the planner writes it).

**Out of scope:** units that moved to another area.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the deploy.

## Report

Run by the planner session on 2026-12-28 (Opus). Code and check: 454af1f. No figure or data file changed. Version 1.8.1, not deployed.

**What was built.** In `trendSelection` (`model.ts`), the levels above a program that only repeat its name are no longer matched by name. The selection is then the program, followed by its code. The group and area above it are still matched by name, so a unit in another area that year stays out.

**The brief's question: a selection that stops at the agency level has the same fault.** It's also the usual case. The outliner shows such a unit as one row, and a click in the page selects that row, which stops at the agency. The first version of the fix covered only the full path, down to the program. The brief's checks passed on it, and the browser showed that nothing had changed for a reader. Now a path that stops at a level repeating the program's name goes on to the program.

**Corrections to the brief**

- "No figure that is shown is wrong" is true of the amounts. But the small print said that a dash means the service "isn't in this selection's budget that year", and for these units that was wrong.
- 41 names lose years with the full path. As clicked, it's 38.

**What a reader also sees**

- The title gives the unit's latest name, as By program already does: "Policy, Planning, Finance and Administration". The breadcrumb and the list keep the name of the year shown.
- The unit's code now counts among the trend's codes, so the notes on that code show, as they do By program.

**Beyond the brief: the phone.** The review of cbrief-069 found that after "Look inside", a phone's chart stayed scrolled to the right, with its new title out of sight (finding 4). A step inside, or back out by the breadcrumb, now returns to the top and left edge of the results, as a selection in the list does (`App.tsx`).

**Checks**

- **Every unit, area and year** (468 selections for each of the three lenses with groups of programs; expenses, revenues and net), as clicked, against the live code: 592 missing amounts are filled in, for 38 units. The other 33,104 are the same. By the full path, every unit has its line's amounts in every year. As clicked, one selection differs by design: in 2021 the Office of the Controller has all of its area's revenue, so the outliner shows the two as one row, and that row is the area.
- **`check_trend.mjs`**, five parts: 987 selections and 9,510 trends. The exception in check 9 is out. Check 9 now also opens each line as a click does (`rowPath`), which it didn't before. Every check passes but check 1.
- **Check 1**, with `--old` set to 1.8.0, lists 814 trends that differ, all By org units, as published. In 238 of them, years are filled in. In the other 576 the amounts are the same, and the name or the codes changed. No amount that 1.8.0 shows has changed or gone. (It also lists 60 where the names that open differ.) Corrected after the reviewer's interim report: this check doesn't test the 2026 structure. There, no amount changes, but titles and codes do in some selections, so notes can too.
- `check_staffing.mjs`, `check_all_money.mjs` and the type check pass. Lint gives the same 31 warnings.
- **In a browser** (headless Chromium): Policy, Planning, Finance & Administration from 2024, Parks, Forestry & Recreation from 2019, and the Office of the Controller from 2023, each by a click on its line. The totals match the line in every year, and the notes on their years show. On a phone's screen, a name in the table and the breadcrumb both return to the left edge. No console errors.

**Not checked:** Safari and Firefox, and a real phone. `check_support.mjs` wasn't run, because the property tax page doesn't use this code.

**For the skill:** nothing. For the checks: open names the way the page does, through `rowPath`.
