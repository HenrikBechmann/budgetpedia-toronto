---
title: Place the 2019–2025 services in the "By functions" lens's two groupings, so the lens covers all eight years
status: queued (approved by Henrik 2026-12-22)
written: 2026-12-22
depends_on: pbrief-012 (2026 groupings, approved 2026-12-22); pbrief-013 (service codes 2019–2025, approved 2026-12-22)
---

# pbrief-015: The "By functions" lens for 2019 to 2025

## Brief

**Goal:** mapping tables, approved by Henrik, that give every service in every year from 2019 to 2025 one place in each of the "By functions" lens's two groupings: Budgetpedia groupings and City service groupings. With them, the coding brief that builds the lens can cover all eight years. This brief writes no dashboard code, so it can run beside cbrief-041.

**Where things stand** (the planner, 2026-12-22, from `mappings/codes.services.csv` and the two `service-functions.*.csv` files):

- The 164 services of 2026 are placed in both groupings. All their rows have `years` = `2026`.
- `codes.services.csv` has 200 codes. 36 codes, in 41 rows, have no place, because they don't exist in 2026:
  - **15 with no money:** 14 `placeholder: $0 only` codes, and S000, the 2021 filler rows.
  - **21 with money:** services that ended, merged or were restructured before 2026. They include the 311 services merged in 2022 (S165, S166), the City Manager's Office services that ended in 2025 (S171, S172, S173), Technology Services' three old services (S176 to S178), Public Health's four (S193 to S196), the Library's three (S197 to S199), Finance's and Controller's services (S185, S188, S189), Housing's S167 and the Zoo's S200.
- `ai-scripts/check_function_groupings.py 2025` fails today, with no rows placed. The tool reads the placements as 2026 only.

**Inputs**

- `mappings/codes.services.csv`: codes, years, published names, `change` and `from_code`.
- `mappings/service-functions.budgetpedia.csv`, `service-functions.city.csv`, `lens-groupings.csv`, `lens-grouping-levels.csv`.
- `sessions/pbrief-012-functions-lens.md`, the Brief and Approval: the rules for placing a service, Henrik's changes (the corporate accounts section, "Common services"), and how `ours`, `reason` and `source` are filled in.
- `notes/2026-12-18-integrated-budget-model.md` and the public spreadsheet it links: Henrik's 2021 assignments. 2021 is in it directly.
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`, 2019 to 2025.
- `ai-scripts/check_function_groupings.py`.

**Approval:** Henrik asked for this brief on 2026-12-22 ("yes, write the planning brief for the 36 services"). He approved the brief with its four recommendations the same day ("agreed, pbrief-015 approved"). The placements themselves need his approval again when they're proposed.

**Questions, with recommendations** (approved by Henrik 2026-12-22):

1. **A service keeps its place through its years.** A placement follows the code, so a service placed in 2026 has the same place in every year it has that code. That includes years when it sat in another program: a service that moved between units does the same work. Set `years` to every year the code has, and keep the 2026 reason. Where a service's contents changed so much that its function changed, give it a row of its own for those years, with a reason. Expect few, and list each in the Report.
2. **Placing the 21 services with money:** each goes where its successor went, if it has one (`change` names it, such as "merged into 311 Service Delivery", or "merged into Public Health Foundations"). If it has none, place it by the 2021 model, or by its program's placement, the way pbrief-012 placed 2026's services. Mark `ours` and give a reason, as pbrief-012 did. Technology Services' and Public Health's old services aren't linked to the new ones (the approved notes say so), but their place in a grouping can still follow what they did. Say so in the reason.
3. **The 15 codes with no money** get no place. They never show as lines, as in trends (cbrief-040). The check tool skips $0 codes, and says how many it skipped. If a $0 code does have rows with money in some year, it isn't a placeholder: stop and report it.
4. **The City service groupings for earlier years** use the toronto.ca menu as read on 2026-12-22, for every year. The City's site of earlier years isn't the source. Say so in `lens-groupings.csv`'s note, if the coding brief needs it, and in the Report.

**Output**

- `mappings/service-functions.budgetpedia.csv` and `service-functions.city.csv`:
  - the 164 rows' `years` widened to every year their code has (question 1);
  - new rows for the 21 services with money, and any split rows from question 1;
  - every new or changed row with the status `proposed (pbrief-015)`, and a reason and source.
  - Keep the columns as they are. Changes to the 164 approved rows touch only `years`, plus `reason` where a split needs it.
- `ai-scripts/check_function_groupings.py`: reads `years`, so it can check any year from 2019 to 2026. Add a `--approved-only` option, as `check_codes.py` has. 2026 must still pass exactly as before.
- In the Report:
  - for each year 2019 to 2026, the check's result for both groupings. Every row of `output/` gets one service code and one place, and each grouping's top level adds up to the statement's totals, rows and dollars;
  - each grouping's top-level gross expenses, revenues and net for 2019, 2021, 2023 and 2025, beside 2026, so Henrik can see whether the lens's lines jump;
  - **for Henrik's approval:** the 21 placements, listed with reasons, in two lists, those that follow a successor and those that are our own judgement; and any split rows from question 1;
  - jumps of more than 1% of a top-level line between two years that the placements cause, rather than the City's budgets, each with its cause.

**Out of scope:** dashboard code (the coding brief builds the lens); MRM; activities; changes to `codes.services.csv` (if a code looks wrong, stop and report it); deploying.

**Done when:**
- Every service with money, in every year 2019 to 2026, has one place in each grouping, with a reason.
- The check passes for all eight years, for both groupings.
- The proposals are in the Report for Henrik.

**Usage:** medium. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Let a script draft and print summaries; don't read rows one by one. Stage files by name, never `git commit -a` or a folder. cbrief-041 is running in `web/dashboard/`: don't touch it, `scripts/export_dashboard.py` or `mappings/trend-notes.csv`. Don't push: the planner pushes. When finished, message the planner (the session named "Budgetpedia agenda for Tuesday December 22 (2)") with the commits and the proposals for Henrik.
