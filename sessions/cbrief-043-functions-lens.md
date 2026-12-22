---
title: The "By functions" lens in the dashboard, with its two groupings, 2019 to 2026, before the deploy
status: queued (approved by Henrik 2026-12-22; runs after cbrief-042)
written: 2026-12-22
depends_on: pbrief-012 (approved 2026-12-22); pbrief-015 (placements approved 2026-12-22); cbrief-042 (runs first, in the same files)
---

# cbrief-043: The "By functions" lens

## Brief

**Goal:** a fourth lens in the dashboard, "By functions", with a choice of two groupings: Budgetpedia groupings and City service groupings. It covers every year from 2019 to 2026. The mapping work is done and approved. This brief builds it, before the deploy (Henrik, 2026-12-22). It runs after cbrief-042, which changes the same files. One fresh review then covers both briefs. This brief doesn't deploy.

**Inputs**

- `sessions/pbrief-012-functions-lens.md`, the Brief, the Approval and the Report: questions 1 to 6 and decisions 1 to 8 as approved, including the section of its own for the corporate accounts ("Corporate accounts (not services)") and the domain "Common services". Follow them. Don't re-decide them.
- `sessions/pbrief-015-functions-lens-2019-2025.md`: the Approval (questions A to D) and the Report.
- `mappings/lens-groupings.csv`, `lens-grouping-levels.csv`, `service-functions.budgetpedia.csv`, `service-functions.city.csv` and `codes.services.csv`. All are approved.
- `mappings/lenses.csv`, `lens-levels.csv` and `lens-notes.csv`: how the three lenses are defined now.
- `ai-scripts/check_function_groupings.py`, with `--approved-only`.
- `scripts/export_dashboard.py` and `web/dashboard/src/` (`App.tsx`, `model.ts`, `url.ts`, `Outliner.tsx`, `Panel.tsx`, `Trend.tsx`, `Metrics.tsx`, `about.md` and the rest), as cbrief-042 leaves them. Read cbrief-042's Report first.
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`, 2019 to 2026.

**Approval:** Henrik asked for this brief on 2026-12-22 ("agreed, write the By functions coding brief"), to run before the deploy, after cbrief-042. Approved by Henrik on 2026-12-22 ("agreed, cbrief-043 approved"). New wording shown to readers goes to Henrik in the Report.

**Output**

1. **The lens in `lenses.csv`:** a new row for `functions`, labelled "By functions", with `in_sentence` "functions" and order 4. This is a new row only, and the other rows and the columns stay as they are. Its levels come from `lens-grouping-levels.csv` for each grouping, keyed by service code and year. If `lenses.csv` needs a new column to point at the groupings, propose it in the Report before adding it, because others read `mappings/`.
2. **The two renamed City categories** (pbrief-015, question D, approved): in `service-functions.city.csv`, "Recycling, Organics & Garbage" becomes "Garbage, Organics & Recycling" (6 services), and "Property Taxes & Utilities" becomes "Taxes & Utilities" (4 services). Each source becomes the current address (`/services-payments/taxes-and-utilities/` for the second), read on the day. Change only those cells. Each changed row's status says so, such as `approved (Henrik, 2026-12-22; proposed by pbrief-012; category renamed to toronto.ca's current name, pbrief-015 question D)`.
3. **`export_dashboard.py`** reads the groupings by service code and year. It refuses any row that isn't approved, and any output row with no service code or with no place, as it does for the Organization lens. No amount in the files of each year changes, apart from the added placements.
4. **Choosing a grouping** (pbrief-012, question 2):
   - A second select, "Grouping", appears beside the lens only when the lens has more than one grouping. Budgetpedia groupings is the default.
   - The address carries the choice (for example `grouping=city`), for each side wherever the lens can be chosen. That means Select, and Break down in Compare.
   - Existing addresses keep working unchanged.
   - Adding a grouping to `lens-groupings.csv` must need no code.
5. **The levels:**
   - Budgetpedia: domain › group › program › service › activity › commitment item.
   - City: City section › City category › service › activity › commitment item.
   - The outliner's existing rules apply: a level with a single item is skipped, and so is activity where a service has none named.
   - Under Budgetpedia, a program shows only its services in that group.
6. **Our own placements** (`ours` = yes) are marked as in the Organization lens, with the reason on hover or in the notes. Approved trend notes for service codes show as they do now.
7. **Trends:**
   - Lines follow the codes. A grouping places each code the same way in every year, so "As published" and "In the 2026 structure" would give the same lines. Hide that choice under this lens, or say once why it makes no difference.
   - Services that ended before 2026 sit in their approved places, so a group's line runs through all eight years.
8. **Staffing measures (cbrief-042):**
   - Under this lens they show at the root.
   - Below the root, they show only where a node holds whole programs, meaning every service of each program in that year.
   - Elsewhere, the one line that cbrief-042 shows says why.
   - Report how often a node holds whole programs, by grouping.
9. **Internal charges** (pbrief-012, question 5, approved: show inter-divisional charges so readers can see the double count):
   - Count rows exactly as the other lenses do, so that every total matches.
   - Where the dashboard already shows internal charges as their own figure, do the same under this lens.
   - Where it doesn't, propose in the Report how to show them, for Henrik. Don't build a new display without his approval.
10. **About:** a short section, "By functions", for Henrik's approval in the Report. It covers:
    - the two groupings and their sources: Henrik's 2021 model, and toronto.ca's main menu as read on 2026-12-22, used for every year;
    - that the corporate accounts are a section of their own, not services;
    - that the placements are by service, and that our own judgements are marked;
    - that the services of earlier years take the place of their successor, or our own place with a reason.
    
    Also propose a lens note for `lens-notes.csv`, marked `proposed`, if the lens needs one. The weak points get one line on the City grouping using today's menu for past years.
11. **Rebuild without deploying:** `export_dashboard.py`, then the dashboard build.

**Checks**

- `check_function_groupings.py --approved-only` passes for 2019 to 2026, for both groupings.
- At the top level of each grouping, the dashboard's figures match the check's totals for 2019, 2022 and 2026: gross expenses, revenues and net, in dollars of each year and in 2026 dollars.
- Every lens's root total is unchanged in every year, and no amount in the year files changed.
- `lenses.csv` and `service-functions.city.csv` changed only as items 1 and 2 say. Check this by parsing the files before and after.
- `check_organization.py` and `export_dashboard.py` pass. `tsc` gives no errors on both configs, and oxlint stays at its baseline.
- Addresses: every link the build writes under this lens goes there and back unchanged, and old links open as before.
- Click through with the planner's OK first, one page at a time. Never use ports 8080 or 5182, and close what you start by its process id. Check:
  - both groupings in One panel, Compare and Trend;
  - the Grouping select appearing and disappearing;
  - the corporate accounts' section;
  - a service that ended before 2026, such as S165 under 311;
  - staffing measures at the root and below it;
  - the narrowest layout.

**Out of scope:**
- MRM and the financial statements' functions (pbrief-012, question 6);
- activities across years;
- changes to placements (stop and report any that look wrong);
- the front page;
- deploying.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; the built copy is current; and the new wording is in the Report for Henrik.

**Usage:** medium to large. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Let scripts do the arithmetic and print summaries. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push: the planner pushes. When finished, message the planner (the session named "Budgetpedia agenda for Tuesday December 22 (2)") with the commits, the wording for Henrik and any questions.

## Report

## Review
