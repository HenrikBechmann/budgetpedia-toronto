---
title: By org units, a unit's trend keeps the years before and after its name changed
status: waiting (on Henrik's OK to run it)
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
