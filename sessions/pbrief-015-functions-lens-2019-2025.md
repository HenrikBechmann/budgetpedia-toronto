---
title: Place the 2019–2025 services in the "By functions" lens's two groupings, so the lens covers all eight years
status: done 2026-12-22 (placements proposed, waiting for Henrik)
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

**Approval:** Henrik asked for this brief on 2026-12-22 ("yes, write the planning brief for the 36 services"). He approved the brief with its four recommendations the same day ("agreed, pbrief-015 approved"). The placements themselves need his approval again when they're proposed. **Placements approved** (Henrik, 2026-12-22, "agreed to all, approve the placements"): questions A to D as recommended. A: the 21 placements and the widened years, every row now `approved` (the planner changed the `status` column only, and the `--approved-only` check passes for 2019 to 2026). B: S172 in City Government › Accountability. C: S167 stays one row. D: the two renamed toronto.ca categories ("Garbage, Organics & Recycling", "Taxes & Utilities") are fixed in the coding brief for the lens.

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

## Report

- **Model and usage:** Claude Opus 5.5. No `/usage` reading was taken: the session started from the planner's prompt, with Henrik not in it. Token counts from `ai-scripts/session_usage.py this`, before the commit: 2026-12-22 13:30 to 13:37; claude-opus-5-5: 47 replies, new input 94, cache written 126,348, cache read 4,673,376, output 42,253.
- **Changed** (nothing else; `codes.services.csv` untouched; nothing in `web/dashboard/`, `scripts/export_dashboard.py` or `mappings/trend-notes.csv`):
  - `mappings/service-functions.budgetpedia.csv` and `service-functions.city.csv`: 185 rows each (164 + 21). In each, 153 of the 164 approved rows have `years` widened to every year their code has (the other 11 codes exist in 2026 only and are unchanged). Their `reason` is unchanged. Their status is now `proposed (pbrief-015: years widened from 2026; the 2026 placement approved by Henrik 2026-12-22, proposed by pbrief-012)`, so the 2026 approval stays on record. The 21 new rows are `proposed (pbrief-015)`. Columns unchanged. Drafted by a script from the approved codes, the successors named in `change` and `from_code`, and Henrik's 2021 model (sheet Data Table, 17,146 rows, downloaded 2026-12-22).
  - `ai-scripts/check_function_groupings.py`: checks any years given (all of 2019 to 2026 by default) and prints a summary line; `--approved-only`, as in `check_codes.py`; a code with no place and only $0 rows in the year is skipped, counted in the check against the statement but shown in no group, and the number skipped is printed. A code with no place and money still fails. `check_function_groupings.py 2026` prints exactly what it printed before (compared with `diff`).
- **Question 3, the $0 codes:** all 14 `placeholder: $0 only` codes are $0 in every row of every year they have (checked against `output/`), and S000 has no rows in `output/2021` at all. None has money, so none had to be reported. They are skipped: 2021 1 code (0 rows), 2022 7 codes (96 rows), 2023 7 (110), 2025 3 (12).
- **Question 1, splits:** none. Every placed code that existed in 2021 was compared with the 2021 model's group for its 2021 name. They agree, apart from spelling ("&" and "and") and pbrief-012's two approved changes, Arts Services and Museums & Heritage Services, which move to Public commons in every year now, not only 2026. The services whose contents changed most kept their function: Social Housing System Management / Housing Stability Services (S005), Environment & Energy (S042, larger in 2019 with energy management), Engineering Review & Acceptance (S040). The nearest to a split is S167 (below); it stays one row.
- **The check, every year** (`check_function_groupings.py`, all years, default: proposed rows read). Every row of `output/` gets one service code and one place in each grouping, and each grouping's top level equals the statement in rows and dollars, to the cent, for revenues, expenses, internal charges, operating surplus, net internal transfers and the balance:

  | Year | Rows | Revenues | Expenses | Internal charges | Operating surplus | Net internal transfers | Budgetpedia | City |
  |---|---:|---|---|---|---|---|---|---|
  | 2019 | 19,434 | 612 rows, −$12,139.0M | 18,343 rows, $10,447.1M | 2,585 rows, −$0.0M | 18,955 rows, −$1,691.9M | 479 rows, $1,691.9M | ok | ok |
  | 2020 | 17,788 | 633 rows, −$12,410.0M | 16,659 rows, $10,588.8M | 1,135 rows, −$1.2M | 17,292 rows, −$1,821.3M | 496 rows, $1,821.3M | ok | ok |
  | 2021 | 17,133 | 640 rows, −$13,104.5M | 16,027 rows, $11,151.1M | 1,181 rows, −$1.5M | 16,667 rows, −$1,953.5M | 466 rows, $1,953.5M | ok | ok |
  | 2022 | 19,724 | 738 rows, −$13,908.4M | 18,436 rows, $11,900.8M | 1,414 rows, $0.0M | 19,174 rows, −$2,007.6M | 550 rows, $2,007.6M | ok | ok |
  | 2023 | 20,137 | 779 rows, −$14,976.0M | 18,908 rows, $12,852.8M | 1,384 rows, −$0.2M | 19,687 rows, −$2,123.2M | 450 rows, $2,123.2M | ok | ok |
  | 2024 | 18,595 | 694 rows, −$15,392.7M | 17,510 rows, $13,753.8M | 1,318 rows, −$0.7M | 18,204 rows, −$1,638.9M | 391 rows, $1,638.9M | ok | ok |
  | 2025 | 20,562 | 748 rows, −$16,938.8M | 19,394 rows, $15,121.6M | 1,441 rows, −$0.3M | 20,142 rows, −$1,817.2M | 420 rows, $1,817.2M | ok | ok |
  | 2026 | 18,044 | 674 rows, −$16,945.3M | 17,014 rows, $15,696.2M | 1,316 rows, −$0.3M | 17,688 rows, −$1,249.1M | 356 rows, $1,249.1M | ok | ok |

  With `--approved-only`, every year fails until Henrik approves, 2026 included: the 153 widened rows are marked proposed, so only the 11 codes of 2026 alone are read as approved. Once the rows are marked approved, 2026 passes with `--approved-only` as well.
- **Top-level totals** ($ millions; revenues negative; totals are the statement's, so a column of rounded lines may differ from them by 0.1):

  Budgetpedia groupings:

  | Domain | Gross expenses 2019 | 2021 | 2023 | 2025 | 2026 | Revenues 2019 | 2021 | 2023 | 2025 | 2026 | Operating net 2019 | 2021 | 2023 | 2025 | 2026 |
  |---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
  | Support services | 5,118.7 | 5,530.4 | 6,449.6 | 7,771.9 | 7,858.3 | −2,798.4 | −2,785.8 | −3,375.4 | −4,596.7 | −4,146.2 | 2,320.3 | 2,744.5 | 3,074.3 | 3,175.2 | 3,712.1 |
  | Common services | 4,031.6 | 4,089.4 | 4,478.4 | 5,184.8 | 5,566.8 | −3,463.5 | −2,647.9 | −3,356.4 | −3,965.3 | −4,171.4 | 568.2 | 1,441.5 | 1,122.0 | 1,219.5 | 1,395.4 |
  | Administration services | 728.5 | 967.0 | 1,241.8 | 1,297.9 | 1,566.0 | −250.5 | −296.6 | −477.2 | −379.9 | −521.4 | 478.0 | 670.4 | 764.6 | 918.0 | 1,044.7 |
  | Corporate accounts | 568.3 | 564.3 | 683.0 | 866.9 | 705.0 | −5,626.6 | −7,374.3 | −7,767.1 | −7,996.9 | −8,106.3 | −5,058.4 | −6,810.0 | −7,084.1 | −7,129.9 | −7,401.3 |
  | **Total** | **10,447.1** | **11,151.1** | **12,852.8** | **15,121.6** | **15,696.2** | **−12,139.0** | **−13,104.5** | **−14,976.0** | **−16,938.8** | **−16,945.3** | **−1,691.9** | **−1,953.5** | **−2,123.2** | **−1,817.2** | **−1,249.1** |

  City service groupings:

  | Section | Gross expenses 2019 | 2021 | 2023 | 2025 | 2026 | Revenues 2019 | 2021 | 2023 | 2025 | 2026 | Operating net 2019 | 2021 | 2023 | 2025 | 2026 |
  |---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
  | Community & People | 5,150.9 | 5,621.2 | 6,712.0 | 7,893.9 | 7,994.0 | −2,768.0 | −2,763.5 | −3,486.0 | −4,585.0 | −4,122.8 | 2,382.8 | 2,857.7 | 3,226.0 | 3,309.0 | 3,871.1 |
  | Services & Payments | 3,488.5 | 3,552.8 | 3,884.6 | 4,515.6 | 4,816.7 | −3,458.5 | −2,737.2 | −3,394.7 | −3,941.4 | −4,140.3 | 30.0 | 815.6 | 489.8 | 574.2 | 676.4 |
  | Explore & Enjoy | 724.2 | 711.8 | 787.4 | 960.7 | 1,184.9 | −184.5 | −115.4 | −187.8 | −273.7 | −397.3 | 539.7 | 596.4 | 599.6 | 687.0 | 787.6 |
  | City Government | 481.9 | 663.2 | 737.4 | 836.3 | 945.7 | −98.2 | −109.3 | −126.6 | −134.1 | −173.6 | 383.6 | 553.9 | 610.8 | 702.1 | 772.2 |
  | Corporate accounts (not services) | 568.3 | 564.3 | 683.0 | 866.9 | 705.0 | −5,626.6 | −7,374.3 | −7,767.1 | −7,996.9 | −8,106.3 | −5,058.4 | −6,810.0 | −7,084.1 | −7,129.9 | −7,401.3 |
  | Business & Economy | 33.4 | 37.8 | 48.4 | 48.1 | 49.9 | −3.0 | −4.9 | −13.7 | −7.7 | −5.0 | 30.3 | 32.9 | 34.7 | 40.4 | 44.9 |
  | **Total** | **10,447.1** | **11,151.1** | **12,852.8** | **15,121.6** | **15,696.2** | **−12,139.0** | **−13,104.5** | **−14,976.0** | **−16,938.8** | **−16,945.3** | **−1,691.9** | **−1,953.5** | **−2,123.2** | **−1,817.2** | **−1,249.1** |

  The lines do jump, for example Common services' revenue between 2019 and 2021, or Support services' revenue between 2025 and 2026. Those come from the City's budgets, not from the placements (next point). Their causes are outside this brief.
- **Jumps caused by the placements: none above 1% of a top-level line**, with the S172 placement proposed below. Method: since each code keeps one place in all its years, a top-level line can only jump because of a placement when a service starts or ends and its work appears under a service placed in another top-level line. A script listed every service that starts or stops between two years with more than 1% of its top-level line's gross expenses or net (32 cases across the two groupings, 2019 to 2026). Each was matched to where its work went or came from: the Library's three services into one (2021), Technology Services' and Public Health's restructuring (2026), Community Safety and Wellbeing split from Community & Neighbourhood Development (2024), Ferry Management out of Parks (2026), and new offices (Human Services Integration 2020, the Chief Information Security Officer 2021). All stay in the same top-level line in both groupings. S167's growth in 2023 (+1.1% of Administration services' gross) is the City's budget for that service, not a placement. The one exception was S172 Strategic Partnership: placed in Business & Economy › Partnerships, Sponsorships & Donations, it would leave that section in 2026, when the City Manager's Office shows its partnership work in Performance, Partnerships & Public Engagement (S024, City Government). Business & Economy would fall by $1.1 million, 2.2% of its gross expenses, from the placement alone. So it is proposed with S024, in City Government (question B).
- **For Henrik's approval: the 21 placements.** In the Budgetpedia grouping, `ours` is blank where the 2021 model places the service under its own name, and `yes` otherwise. In the City grouping, a service that follows a successor copies the successor's `ours`; the others follow pbrief-012's rule (blank only where the category plainly names the service).

  *Following a successor (7)*, each placed with the service it merged into, as `change` or `from_code` says:

  | Code | Service (years) | Successor | Budgetpedia | City | Note |
  |---|---|---|---|---|---|
  | S165 | 311 Information & Business Processing (2019–2021) | S002 311 / CX Service Delivery | Administration › Internal services | City Government › Accountability, City Administration & Customer Service | The 2021 model places it the same, under its own name |
  | S166 | 311 Performance Reporting (2019–2021) | S002 | Administration › Internal services | City Government › Accountability… | As S165 |
  | S170 | Equity, Diversity & Human Rights (2019) | S023 People Equity & Human Rights | Administration › Corporate management (ours) | City Government › Accountability… (ours) | Not in the 2021 model. City Government › Accessibility & Human Rights, which lists Equity, Diversity & Inclusion, would also fit; same section, about $3 million, 2019 only |
  | S194 | Emergency Preparedness (2019–2025) | S148 Public Health Foundations | Support › Health services | Community & People › Public Health | The 2021 model places it the same |
  | S197 | Library Collections Access & Borrowing (2019–2020) | S150 Toronto Public Library | Common › Public commons (ours) | Explore & Enjoy › History, Art & Culture (ours) | |
  | S198 | Library In-Branch & Virtual Services (2019–2020) | S150 | Common › Public commons (ours) | Explore & Enjoy › History, Art & Culture (ours) | |
  | S199 | Library Partnerships, Outreach & Cust. Engagement (2019–2020) | S150 | Common › Public commons (ours) | Explore & Enjoy › History, Art & Culture (ours) | |

  *Our own judgement (14)*, with no successor in the approved codes. The Budgetpedia place is the 2021 model's, under the service's own 2021 name, in every case. The City place is ours:

  | Code | Service (years) | Budgetpedia (2021 model) | City | City reason |
  |---|---|---|---|---|
  | S167 | Finance and Business Strategic Support, Housing Secretariat (2021–2023) | Administration › Corporate management | Community & People › Housing & Shelter (ours) | The Secretariat's 2026 services are all in Housing & Shelter. See question C |
  | S171 | Strategic & Corporate Policy, City Manager's Office (2019–2025) | Administration › Corporate management | City Government › Accountability… (ours) | As the Office's other services |
  | S172 | Strategic Partnership (2020–2025; Toronto Office of Partnerships in Social Development, Finance & Administration, 2019) | Administration › Corporate management | City Government › Accountability… (ours) | With S024, where its work appears in 2026. See question B |
  | S173 | Indigenous Affairs, City Manager's Office (2021–2025) | Administration › Corporate management | City Government › Accessibility & Human Rights (ours) | toronto.ca lists the Indigenous Affairs Office under this category. A category no 2026 service uses |
  | S176 | Business Technology Solutions (2019–2025) | Administration › Internal services | City Government › Accountability… (ours) | As Technology Services' 2026 services |
  | S177 | Computer & Communications Technology Infrastructure (2019–2025) | Administration › Internal services | City Government › Accountability… (ours) | As S176 |
  | S178 | Enterprise Technology Services Planning & Client Services (2019–2025) | Administration › Internal services | City Government › Accountability… (ours) | As S176 |
  | S185 | TR-Corporate Financial Strategies & Policy (2019–2023; in the Office of the Chief Financial Officer in 2019) | Administration › Corporate management | City Government › Budget & Finances (ours) | The City's finances, as the other finance services |
  | S188 | TR-Financial Control & Process Improvement (2020–2025) | Administration › Corporate management | City Government › Budget & Finances (ours) | As S185 |
  | S189 | TR-Office of the Controller (2020–2025) | Administration › Corporate management | City Government › Budget & Finances (ours) | As S185 |
  | S193 | Chronic Diseases & Injuries (2019–2025) | Support › Health services | Community & People › Public Health | The category names it |
  | S195 | Family Health (2019–2025) | Support › Health services | Community & People › Public Health | The category names it |
  | S196 | Covid 19 - School Reopening (2021–2023) | Support › Health services | Community & People › Public Health | The category names it |
  | S200 | Zoo Fundraising & Strategic Partnerships (2019, 2021–2023) | Common › Public commons | Explore & Enjoy › Tourists & Visitors (ours) | As the Zoo's other services |

  As question 2 says, Technology Services' and Public Health's old services aren't linked to the new ones; their reasons say so, and that the 2026 services of the same program sit in the same group.
- **Split rows (question 1):** none proposed.
- **Question 4:** the City grouping uses toronto.ca's menu as read on 2026-12-22 for every year, and every new row cites it with that date. `lens-groupings.csv` already says "read 2026-12-22", so it isn't changed. The coding brief may want to add to the lens's note that the City's site of earlier years isn't the source.
- **Questions for Henrik** (through the planner), each with a recommendation:
  - **A. The 21 placements and the widened years.** *Recommendation:* approve them as listed. Then mark every row `approved (Henrik, <date>; proposed by pbrief-015)`, keeping the pbrief-012 note on the widened rows, so `--approved-only` passes in all eight years.
  - **B. S172 Strategic Partnership in the City grouping.** City Government › Accountability, with S024 and the City Manager's Office's other services, or Business & Economy › Partnerships, Sponsorships & Donations, which names its work. *Recommendation:* City Government, as proposed. The other choice makes Business & Economy drop 2.2% in 2026 from the placement alone. It's about $1 million to $3 million a year.
  - **C. S167 Finance and Business Strategic Support stays one row.** In 2023 it also carries $7.5 million of other expenditures, funded mostly by provincial and federal subsidies, which may be housing programs rather than support. That is $12.0 million gross, under 0.1% of the year's gross expenses. *Recommendation:* keep one place (Corporate management, as in the 2021 model; Housing & Shelter in the City grouping) and don't split it.
  - **D. Two category names in the approved 2026 rows differ from today's toronto.ca menu** (not changed here: the brief allows only `years` on those rows). The table says "Recycling, Organics & Garbage" (6 services); the menu and the page say "Garbage, Organics & Recycling". It says "Property Taxes & Utilities" (4 services), with the address `/services-payments/property-taxes-utilities/`; the menu and the page say "Taxes & Utilities", and the old address now redirects to `/services-payments/taxes-and-utilities/`. *Recommendation:* use the menu's names and address, in a small follow-up or the coding brief, since wrong labels are always fixed.
- **For the skill and later briefs** (general rules):
  - A placement follows the code through all its years. When a service ends with no linked successor, look at where its work appears the next year, and prefer the place that keeps the top-level lines free of breaks caused by the placement alone. Then test it: list every service that starts or ends with more than 1% of its top-level line, and match each to where its work went.
  - A check that leaves placeholder codes out of the groups must still count their rows against the statement, or the row totals fail for the wrong reason.
  - When widening the years of an approved row, keep its approval on record in the status, so a later reader can tell which year Henrik approved.
