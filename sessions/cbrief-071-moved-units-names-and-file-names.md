---
title: A trend says when its unit moved and which names it was published under, and long file names stay different
status: running
written: 2026-12-28
written_at: 30f5cf6
depends_on: cbrief-070
---

# cbrief-071: A trend says when its unit moved and which names it was published under, and long file names stay different

## Brief

**Goal:** dashboard 1.8.2. It settles what the reviews of cbrief-069 and cbrief-070 left open. No amount changes.

**Approval:** Henrik asked for this brief and its run (2026-12-28). Henrik sees the new sentences before the deploy, which needs a separate yes.

**1. Units that moved to another area.** By org units, as published, a trend keeps to the group and area selected, so a year in which the unit was elsewhere is empty. For Parks, Forestry & Recreation, opened from its 2019 area, 2026 is a dash. The page says "Another program may have had it", and staffing says "No staff are budgeted here". Neither is right: the same program is in another area that year.

- Find those years from the data: the program has money there, outside the area selected.
- Say which years the trend leaves out, and where the unit is in them. The sentence goes under the title, in the saved chart, the citation and the downloaded table.
- On the page only, point to "In the 2026 structure", which shows all the years in one trend.
- "Another program may have had it" stays only for a dash in some other year.
- Staffing gives the same reason for those years. The two measures of all the money ("comes from" and "goes") say it too.

**2. The names of the unit selected.** A title gives a unit its latest name, which it may never have had in the area shown: Environment, Climate & Forestry left Internal Corporate Services before it got that name. One level up, its line says "Published as …", with the years. The selection's own trend should say the same, in the same places as the sentence above. Only for the innermost item selected, not the levels above it. Staffing titles should use the same names as the titles for amounts.

**3. `ai-scripts/check_trend.mjs`.** It doesn't try the 2026 structure, and it can miss a name that should open but doesn't, a wrong name on a step, lost notes, and lenses greyed out without regard to the steps (cbrief-069's review, finding 2). Add:

- the 2026 structure, on either side
- a list of names that must open, with the level inside each
- a rule for the lines that must open as steps
- the name and the notes of each line opened
- a check of parts 1 and 2 against `output/` and `mappings/`, read without the dashboard's own selection code
- a check of part 4

**4. File names.** The selection's part of a saved file's name is cut at 60 characters, so two tables can get the same name. Two different selections in the same view should always get different names.

**5. "City category".** The name was approved and changed in `mappings/lens-levels.csv` on 2026-12-28. Run `scripts/export_dashboard.py`, so that the site has it. In its output, only that name should change.

**Checks**

- With `--old` (1.8.1): every amount, line, name and total the same.
- `check_trend.mjs` in full, `check_staffing.mjs`, `check_all_money.mjs`, the type check and lint (31 warnings before).
- Put faults into a copy of the code, and see that the new checks notice them.
- A browser, on a desktop and as an emulated phone: a unit that moved, a unit that was renamed, one that did both, a unit that did neither, staffing, both money measures, a saved chart and the citation.

**Output:** the code, version 1.8.2, the check, and the list of new sentences in the Report, for Henrik. The planner writes the changelog line.

**Out of scope:** following a unit to its other areas under "As published"; an area or agency whose own members changed; the outliner and the breadcrumb, which keep the names of the year shown.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the words and the deploy.

## Report

_(to come)_

## Review

_(added by a fresh session)_
