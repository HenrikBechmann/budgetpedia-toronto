---
title: Propose codes for the City's activities, 2019 to 2026, so that trends can follow them
status: done 2026-12-25 (approved by Henrik the same day; the trend notes' wording 2026-12-26)
written: 2026-12-25
depends_on: pbrief-013 (service codes, approved 2026-12-22)
---

# pbrief-019: Propose activity codes for 2019 to 2026

## Brief

**Goal:** a code for each activity that a reader can see, approved by Henrik, in a new file `mappings/codes.activities.csv`, so that a trend can follow an activity across years. A later coding brief makes the dashboard use the codes. Until then, trends at the activity level stay as tables.

**Decisions already made**

- **Match activities, but not commitment items** (Henrik, 2026-12-22). Henrik asked for this brief on 2026-12-25.
- **A code follows the name; a note follows the contents.** A pure rename keeps its code. A change of scope is noted.
- **Nothing is guessed.** An activity with no partner in other years gets its own code, and its line starts or stops.
- **Two lists for Henrik:** names that are the same or differ only in spelling, to approve in bulk, and the judgement calls, to read.
- **Taxonomies must be able to change** (Henrik, 2026-12-21). Codes live in mapping files, never in code.

**How big it is** (the planner's count, 2026-12-25, from `output/`, inside each service code; count again, and explain any difference)

- **Which activities:** only those in services with two or more named ones, because the outliner skips the others. There are 75 such services, with 290 activity names. 185 of the names are in all eight years. In 2026 it's 216 activities, with 31% of our statement's expenses. The agenda's earlier figure, 29%, was of gross expenses.
- **Where names change:**

| Change of year | Services | Names that end | Names that start |
|---|---|---|---|
| 2019 to 2020 | 7 | 8 | 9 |
| 2020 to 2021 | 7 | 8 | 7 |
| 2021 to 2022 | 7 | 13 | 16 |
| 2022 to 2023 | 4 | 2 | 8 |
| 2023 to 2024 | 9 | 18 | 10 |
| 2024 to 2025 | 3 | 0 | 6 |
| 2025 to 2026 | 1 | 4 | 0 |

- The table leaves out services that start or end themselves, such as Technology Services' in 2026.
- It's small enough for one brief. The agenda had planned two or three.

**The hard cases to expect**

- **Parks (S104), 2020:** "PR-Parks Access" ($116.4M) gives way to Parkland Maintenance, Infrastructure Maintenance, Horticulture and Winter Operations. "Toronto Island Ferry Operations" becomes "Ferry". In 2026 most of the ferry budget goes to Fleet Services, in a service of its own (S053).
- **Housing Stability Services (S005), 2022 to 2024:** the prefix HS- appears, then AF-, and some names have $0 in some years. In 2024, two names with $68.7M end and two with $109.1M start.
- **311 (S002):** "Not assigned" in 2021, and new names in 2022 and 2024.
- **Prefixes in finance services** (S076, S083): CPF- becomes CM- and IRM-.
- **New names that look like renames,** such as Social Policy & Analysis ($11.4M) to Social Policy ($20.4M) in 2024.
- **Services replaced in 2026,** in Technology Services and Toronto Public Health, and Municipal Licensing and Standards' one- and two-year services in 2022 and 2023. An activity may carry on under a new service code.

**Inputs**

- `output/{year}.normalized-budget.csv` for the rows, and `working/` for the labels as published.
- `mappings/codes.services.csv`, `codes.programs.csv`, `program-scope-changes.csv` and `trend-notes.csv`.
- [pbrief-013](pbrief-013-service-codes-2019-2025.md), the model for this brief: its method, its two lists and its decisions.
- `ai-scripts/check_codes.py`, and `ai-scripts/pdf_text.js` for the budget notes and budget books. Cite them by file name and PDF page.
- Search the session archive before redoing research. pbrief-013 already traced many of the same reorganizations.

**Method**

1. A script drafts the matches and prints summaries. Don't read rows one by one.
2. Sort each proposal into a list:
   - **A. Same or respelled:** the same service code, and the same name after clean-up, or with only a spelling or prefix change.
   - **B. Judgement calls:** different words, splits, merges, moves between services, starts and ends, and the same name with a jump in its amount that the year's other changes don't explain. Give a reason and evidence for each.
3. Compare amounts as well as names. A name that matches while its amount doubles may not be the same activity.
4. Check every year: each row of the services covered has exactly one activity code, and rows and dollars by code add up to the service's. Extend `check_codes.py` for this.

**Questions for Henrik, each with a recommendation**

1. **Which activities get codes?** *Recommended:* all the activities, in every year, of the services that have two or more named ones in any year. The rest are never shown, so they can wait.
2. **What does a code belong to?** *Recommended:* its service code, not its program, so an activity keeps its code when its service moves to another program. Codes look like `AC001`, because A01 is already an area.
3. **An activity that carries on under a different service.** *Recommended:* a new code, with `from_code` pointing to the old one, and a note on the trend. The line stops and starts, as services do.
4. **A split or a merge,** such as Parks in 2020. *Recommended:* the old code ends, the new ones start, and `from_code` links them. Don't join them into one line, because the parts can't be separated in earlier years.
5. **"Not assigned".** *Recommended:* no code across years. Where a whole service is "Not assigned" for a year, such as 311 in 2021, its activities have a gap there.
6. **Should a trend follow a service or an activity that moved to another program?** Under By program, a trend now keeps to one program, so Urban Forestry stops in 2025 under Parks and starts in 2026 under Environment, Climate and Forestry. *Recommended:* yes. From the service down, follow the code wherever it sits, and say on the page which program had it in which years. List every service this would change, with its years.
7. **Should the codes go into the table of all eight years?** *Recommended:* yes, as a new last column but one, `activity_code`, in the coding brief, with a line in the changelog.

**Deliverable** (every new row marked `proposed (pbrief-019)` until Henrik approves it)

- `mappings/codes.activities.csv`, with the columns of `codes.services.csv` and `service_code` in place of `program_code`. No dollar amounts, except in a reason.
- The longer `check_codes.py`, with its output in the Report.
- In the Report: the counts of lists A and B by year; list B in full, with reasons and evidence; what starts and ends, with amounts; and the trend notes to add, with their wording.

**Out of scope:** dashboard code, `output/` and the all-years table (the coding brief does them); commitment items; changing any approved service code. If one looks wrong, say so in the Report.

**Working alongside others:** cbrief-057 is running and owns `sessions/README.md` and `web/dashboard/`. This brief changes only the two files above and itself, and needs no build, server or browser. The planner updates the queue. Stage files by name only.

**Done when:**

- Every row of the services covered has exactly one code, and the check shows rows and dollars adding up in every year.
- Every list B proposal has a reason and a source.
- Henrik's decisions are recorded under Approval, with the date.

**Usage:** a medium-sized session, on Opus. Ask Henrik for a `/usage` reading at the start and end.

## Approval

**Approved by Henrik, 2026-12-25,** in the planner session: "yes, approve the 293 rows and the recommended answers".

- **All 293 rows** of `mappings/codes.activities.csv`, as proposed. Henrik was shown the counts and five of the judgement calls: Habitat, Grants, Festivals & Events, Social Policy, and Parks in 2020.
- **The recommended answers to all seven questions,** with the Report's additions: AC000 for "Not assigned", with a gap in the line; links in words where a service has no activity codes; and, where two programs share a year, the page adds them and names both.
- **Not approved yet: the wording of the trend notes.** It goes to Henrik with the coding brief. The planner proposes to leave out the first nine, because cbrief-058 already covers those moves, and to add one for Social Policy & Analysis, renamed Social Policy in 2024.
- **The wording of the trend notes, approved by Henrik 2026-12-26,** in the planner session: "I agree with all your recommendations. proceed with everything, then deploy". 15 notes are in `mappings/trend-notes.csv`, and cbrief-062 builds them. What changed from the drafts below: the first nine are left out, as proposed above; `social-policy-2024` is added; the note on roads lost a clause that the files don't bear out; and the note `city-planning-2026` now names AC215 too.
- **The planner's checks,** 2026-12-25: a separate script found exactly one code for every row of the 75 services in `output/`, in all eight years, and no code that isn't used. All four levels of `check_codes.py` pass.

## Report

_(written before Henrik's approval, which is above; every row now says `approved (Henrik, 2026-12-25)`)_

**293 rows proposed, for 260 activity codes plus AC000. Every covered row has exactly one code, and rows and dollars add up for every service in every year, in `working/` and `output/`. Waiting for Henrik.**

- **Model and usage:** Claude Opus 5.6, 2026-12-25. `/usage` readings weren't taken.
- **Working assumptions:** Henrik couldn't be asked during the run. The seven questions' recommended answers were used, and nothing here is approved. Every row says `proposed (pbrief-019)`.
- **Produced:** `mappings/codes.activities.csv` and the activity level of `ai-scripts/check_codes.py`. Nothing else changed.
- **Two things differ from the brief:**
  - **AC000 for "Not assigned".** The brief recommends no code. But the check needs one code on every row, so these rows (S002 in 2021, S185 in 2021 to 2023) get AC000, as the 2021 filler rows got S000. It isn't an activity, and no trend should follow it.
  - **Links given in words.** S053, S114, S166 and S170 have no activity codes, because they never have two named activities. Where an activity came from or went to one of them, `change` names the service, and `from_code` is empty.
- **How it was drafted:** a script matched names inside each service code, and the calls below were then made one by one. A code is kept under different words only when one name replaces one name, and the words or the amounts agree. Otherwise there is a new code, with `from_code` where the evidence gives one.
- **Two kinds of evidence:**
  - The share of expense dollars in the same sub-categories before and after. This is weak by itself, because most activities are mainly pay.
  - Amounts that are the same to the cent, in the same sub-category. This is strong when they aren't round.
- **Wording:** "our reading" and "we think" mark what we infer. The rest of each reason is what the files show.

### Counts

The planner's counts hold: 75 services, 290 names, 185 of them in all eight years, and 216 activities in 2026 in services with two or more that year. Two more are in services with only one name in 2026, so 218 codes are used. The table of changes matches too, once "Not assigned" is counted as a name, as the brief did.

List A is 175 rows with the same name and 17 respelled. List B is 99 rows. AC000 has 2. By year:

| Year | A | B | Not assigned | Total |
|---|---|---|---|---|
| 2019 | 175 | 52 | 0 | 227 |
| 2020 | 175 | 54 | 0 | 229 |
| 2021 | 175 | 51 | 2 | 228 |
| 2022 | 177 | 66 | 1 | 244 |
| 2023 | 181 | 64 | 1 | 246 |
| 2024 | 180 | 48 | 0 | 228 |
| 2025 | 184 | 50 | 0 | 234 |
| 2026 | 180 | 38 | 0 | 218 |

A row is counted in every year it covers, so a name with a jump in one year is in B for all its years. In 2021, 2023 and 2025 the totals are higher than the check's "codes used", because two names share a code (such as HS- and AF- in 2023) or AC000 is used twice.

**Two of my interim figures differed from the brief's. The brief's are right.**

- **31%:** in `output/2026`, the covered services have $4,865.7M of our statement's $15,696.2M of expenses, which is 31.0%. My 29.3% was of gross expense rows, which include transfers.
- **PR-Parks Access, $116.4M:** that is its expense in `output/2019`. The $124.2M below is gross, from `working/`. The difference is $5.75M of contributions to reserves, which are transfers, and $2.07M of offsets.

### List B

Amounts are approved gross expenses from `working/`, unless a reason says otherwise.

| Code | Service | Published name | Years | From | Change, and evidence | Source |
|---|---|---|---|---|---|---|
| AC001 | S002 | 311 Business Processing | 2022-2023 | AC228 | moved from S165 (311 Information & Business Processing) in 2022, same name: $0.46M then $0.44M, 97% of expense dollars in the same sub-categories | working/2021 and 2022.operating-budget.csv |
| AC002 | S002 | 311 Information/ Content Management | 2022-2023 | AC229 | moved from S165 (311 Information & Business Processing) in 2022, same name: $0.95M then $0.93M, 98% in the same sub-categories | working/2021 and 2022.operating-budget.csv |
| AC003 | S002 | 311 Performance Reporting | 2022-2023 |  | starts 2022; the files show service S166 (311 Performance Reporting, $0.25M, no activity given) end in 2021 and this start at $0.24M, 97% in the same sub-categories. S166 has no activity codes, so it is named here only | working/2021 and 2022.operating-budget.csv |
| AC004 | S002 | 311 Service Delivery | 2019-2020;2022-2023 |  | same name; gap in 2021, when the City gives no activity for the service (AC000) | working/2019 to 2023.operating-budget.csv |
| AC005 | S005 | AF-Eviction Prevention Services | 2023 | AC154 | starts 2023; we think that it is S111's Emergency Shelter & Related Support as budgeted under the Housing Secretariat in 2022: $16.3M then $19.7M, 84% in the same sub-categories, an insurance contribution of $3,760.84 the same to the cent, and that part of S111 falls to $0. Renamed Habitat in 2024 (our reading) | working/2022 and 2023.operating-budget.csv (2022 rows 3918 to 3920; 2023 rows 4239 to 4267) |
| AC005 | S005 | AF-Housing Stability Services- Habitat | 2024-2026 |  | renamed from AF-Eviction Prevention Services in 2024 (our reading; the names share no words). Expenses fall from $19.7M to $17.8M, 92% in the same sub-categories; the grants ($1,308,180.80) and an insurance contribution ($3,760.84) are the same to the cent | working/2023 and 2024.operating-budget.csv; 2024.Housing Secretariat.backgroundfile-242345.pdf p.19 (describes Habitat Services, not the rename) |
| AC006 | S005 | AF-Housing Stability Policy | 2023 | AC155 | starts 2023; we think that it was split from S111's Housing Stability Policy & Strategic Investments, which falls from $75.6M to $26.0M as this starts at $49.0M: together 91% in the same sub-categories as before. Renamed Grants in 2024 (our reading) | working/2022 and 2023.operating-budget.csv |
| AC006 | S005 | AF-Housing Stability Services- Grants | 2024-2026 |  | renamed from AF-Housing Stability Policy in 2024 (our reading; the names share few words): 15 of its 36 amounts are the same to the cent, such as $174.80, $1,353.96 and $7,953.28. Expenses rise from $49.0M to $91.4M, because grants rise from $44.4M to $83.5M | working/2023 and 2024.operating-budget.csv (2023 rows 4268 to 4312; 2024 rows 4139 to 4175) |
| AC008 | S005 | Manage New Affordable Housing/Other Non Subsidized Programs | 2019-2021 |  | same name; expenses fall from $86.3M (2019) to $39.9M (2020) and $3.0M (2021), almost all in contributions and transfers ($75.7M, $37.3M, $0.2M) and the provincial and reserve money that paid for them. Cause not found | working/2019, 2020 and 2021.operating-budget.csv |
| AC011 | S016 | Corporate Information Production Services | 2020-2026 | AC015 | moved from S017 (Open Government) in 2020, same name: $12.2M then $12.5M, 96% in the same sub-categories | working/2019 and 2020.operating-budget.csv |
| AC015 | S017 | Corporate Information Production Services | 2019 |  | ends 2019; carries on under S016 from 2020 with a new code | working/2019 and 2020.operating-budget.csv |
| AC017 | S023 | Equity, Diversity & Human Rights | 2020-2026 |  | starts 2020 here; its own service, S170, ends in 2019: $2.6M then $3.3M, 84% in the same sub-categories, 14 amounts the same to the cent. S170 has no activity codes, so it is named here only | working/2019 and 2020.operating-budget.csv |
| AC024 | S028 | Environment & Energy Office | 2019;2022-2023;2025-2026 |  | same name; in some years only, and never above $0.1M ($0 in 2022 and 2023) | working/2019, 2022, 2023, 2025 and 2026.operating-budget.csv |
| AC025 | S028 | Facilities Maintenance | 2019-2026 |  | same name; expenses rise from $64.3M to $109.3M in 2020; $30.4M of it is energy, new here as S042 (Environment & Energy) falls. Covered by the trend note environment-energy-2020 | working/2019 and 2020.operating-budget.csv; mappings/trend-notes.csv |
| AC035 | S035 | City-Produced Festivals & Events | 2019-2020 |  | renamed Festivals & Events in 2021 (our reading) | working/2020 and 2021.operating-budget.csv |
| AC035 | S035 | Festivals & Events | 2021-2026 |  | renamed from City-Produced Festivals & Events in 2021 (our reading): 20 amounts are the same to the cent. Uncertain in scope: expenses rise from $7.0M to $14.5M, 48% in the same sub-categories, and grants, transfers and advertising are new | working/2020 and 2021.operating-budget.csv |
| AC037 | S036 | BIA Support & Governance | 2019-2026 |  | same name; expenses rise from $3.9M to $11.0M in 2022, mostly contributions and transfers ($1.6M to $7.6M), with $6.8M of new federal subsidies. Cause not found | working/2021 and 2022.operating-budget.csv |
| AC062 | S044 | Urban Forestry Planning & Development | 2019-2026 |  | same name; expenses fall from $7.7M to $0.1M in 2026, when the service moved to Environment, Climate and Forestry; almost all of it was pay. We found no partner in the service | working/2025 and 2026.operating-budget.csv |
| AC072 | S055 | Fuel Acquisition | 2019-2021 |  | renamed Energy Management - Acquisition in 2022 (our reading) | working/2021 and 2022.operating-budget.csv |
| AC072 | S055 | Energy Management - Acquisition | 2022-2026 |  | renamed from Fuel Acquisition in 2022 (our reading): $15.6M then $17.3M, 89% in the same sub-categories | working/2021 and 2022.operating-budget.csv |
| AC073 | S055 | Fuel Distribution | 2019-2021 |  | renamed Energy Management - Distribution in 2022 (our reading) | working/2021 and 2022.operating-budget.csv |
| AC073 | S055 | Energy Management - Distribution | 2022-2026 |  | renamed from Fuel Distribution in 2022 (our reading): $1.0M then $1.1M, but only 55% in the same sub-categories. It rests on the name and on Acquisition being renamed in the same way | working/2021 and 2022.operating-budget.csv |
| AC076 | S065 | Seniors Information & Navigation | 2020-2023 |  | starts 2020 ($0.5M); no partner found in 2019. Renamed Seniors Services in 2024 (our reading) | working/2019, 2020, 2023 and 2024.operating-budget.csv |
| AC076 | S065 | Seniors Services | 2024-2026 |  | renamed from Seniors Information & Navigation in 2024 (our reading): $1.4M then $1.5M, 95% in the same sub-categories | working/2023 and 2024.operating-budget.csv |
| AC088 | S076 | CPF-Risk Management | 2021 |  | starts 2021 ($0.1M); no partner found in 2020 | working/2020 and 2021.operating-budget.csv |
| AC112 | S094 | PPEB-Payroll Administration | 2019-2026 |  | same name; expenses rise from $7.2M to $14.5M in 2026, mostly pay ($4.6M to $12.1M in permanent salaries). Cause not found | working/2025 and 2026.operating-budget.csv |
| AC119 | S097 | Administrative Penalty System | 2025-2026 |  | starts 2025 ($7.1M, then $1.1M in 2026); no partner found | working/2025 and 2026.operating-budget.csv; 2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf p.111 |
| AC121 | S097 | RS-Municipal Land Transfer Tax | 2019-2023 |  | renamed RS-Nonproperty Tax Collection in 2024 (our reading) | working/2023 and 2024.operating-budget.csv |
| AC121 | S097 | RS-Nonproperty Tax Collection | 2024-2026 |  | renamed from RS-Municipal Land Transfer Tax in 2024 (our reading): $1.7M then $1.6M, 93% in the same sub-categories, 31 of 42 amounts the same to the cent. The new name is wider | working/2023 and 2024.operating-budget.csv |
| AC125 | S097 | RS-Vacant Home Tax Collection | 2023-2026 |  | starts 2023 ($3.2M); a new tax | working/2022 and 2023.operating-budget.csv |
| AC136 | S102 | Recreation & Facilities Planning & Development | 2019-2026 |  | same name; expenses rise from $25.0M to $37.4M in 2025, mostly pay ($19.6M to $27.8M in permanent salaries), and then fall to $28.8M in 2026 | working/2024, 2025 and 2026.operating-budget.csv |
| AC137 | S104 | Beach Access | 2019 |  | ends 2019, when five Parks activities gave way to four; the files don't show what went where | working/2019 and 2020.operating-budget.csv |
| AC138 | S104 | Horticulture | 2020-2026 | AC137;AC142;AC143;AC144;AC147 | starts 2020, when five Parks activities gave way to four. The five activities of 2019 total $135.1M and the four of 2020 $124.6M, 84% in the same sub-categories. The files don't show what went where, so each new one is linked to all five (uncertain) | working/2019 and 2020.operating-budget.csv |
| AC139 | S104 | Infrastructure Maintenance | 2020-2026 | AC137;AC142;AC143;AC144;AC147 | starts 2020, when five Parks activities gave way to four. The five activities of 2019 total $135.1M and the four of 2020 $124.6M, 84% in the same sub-categories. The files don't show what went where, so each new one is linked to all five (uncertain) | working/2019 and 2020.operating-budget.csv |
| AC140 | S104 | Parkland Maintenance | 2020-2026 | AC137;AC142;AC143;AC144;AC147 | starts 2020, when five Parks activities gave way to four. The five activities of 2019 total $135.1M and the four of 2020 $124.6M, 84% in the same sub-categories. The files don't show what went where, so each new one is linked to all five (uncertain) | working/2019 and 2020.operating-budget.csv |
| AC142 | S104 | Plant Production, Greenhouses, Comm Gardens & Conservatories | 2019 |  | ends 2019, when five Parks activities gave way to four; the files don't show what went where | working/2019 and 2020.operating-budget.csv |
| AC143 | S104 | PR-Parks Access | 2019 |  | ends 2019, when five Parks activities gave way to four; the files don't show what went where. A leftover of $0.25M is labelled xPR-Parks Access in 2021 | working/2019 and 2020.operating-budget.csv |
| AC143 | S104 | xPR-Parks Access | 2021 |  | the ended PR-Parks Access with a stray x in front: $0.25M of pay and benefits, in 2021 only | working/2021.operating-budget.csv |
| AC144 | S104 | Ravines & Watercourses | 2019 |  | ends 2019, when five Parks activities gave way to four; the files don't show what went where | working/2019 and 2020.operating-budget.csv |
| AC145 | S104 | Toronto Island Ferry Operations | 2019 |  | renamed Ferry in 2020 (our reading) | working/2019, 2020, 2024, 2025 and 2026.operating-budget.csv; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.132 and p.133 |
| AC145 | S104 | Ferry | 2020-2026 |  | renamed from Toronto Island Ferry Operations in 2020 (our reading): $9.0M then $14.8M, only 54% in the same sub-categories, partly because contributions to reserves of $5.2M are new; 5 amounts are the same to the cent. In 2026 most of it is under S053 (Ferry Management, Fleet Services), which has no activity codes: $20.0M falls to $6.2M here, as S053 starts at $16.7M. The rise from $13.7M in 2025 is mostly pay | working/2019, 2020, 2024, 2025 and 2026.operating-budget.csv; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.132 and p.133 |
| AC146 | S104 | Winter Operations | 2020-2026 | AC137;AC142;AC143;AC144;AC147 | starts 2020, when five Parks activities gave way to four. The five activities of 2019 total $135.1M and the four of 2020 $124.6M, 84% in the same sub-categories. The files don't show what went where, so each new one is linked to all five (uncertain) | working/2019 and 2020.operating-budget.csv |
| AC147 | S104 | Zoo & Farm Attractions | 2019 |  | ends 2019, when five Parks activities gave way to four; the files don't show what went where | working/2019 and 2020.operating-budget.csv |
| AC154 | S111 | Emergency Shelter & Related Support | 2019-2026 |  | same name; expenses rise from $284.0M to $571.6M in 2021, mostly rentals ($8.3M to $110.2M), contributions and transfers ($44.7M to $115.5M) and food ($2.2M to $41.4M). We think that it is the temporary shelter sites of the pandemic, which the 2021 budget note puts at $281.3M | working/2020 and 2021.operating-budget.csv; 2021.Shelter, Support and Housing Administration.971f-2021-Public-Book-SSHA-V1.pdf p.12 |
| AC155 | S111 | Housing Stability Policy & Strategic Investments | 2019-2026 |  | same name; expenses fall from $75.6M to $26.0M in 2023; we think that most of the rest moved to S005 (AF-Housing Stability Policy, $49.0M): together 91% in the same sub-categories as before | working/2022 and 2023.operating-budget.csv |
| AC156 | S112 | Community Engagement | 2019-2023 |  | renamed Community Development in 2024 (our reading) | working/2023 and 2024.operating-budget.csv |
| AC156 | S112 | Community Development | 2024-2026 |  | renamed from Community Engagement in 2024 (our reading): $2.7M then $2.6M, 89% in the same sub-categories, 10 of 28 amounts the same to the cent | working/2023 and 2024.operating-budget.csv |
| AC158 | S112 | Community Safety | 2019-2026 |  | same name; from 2024 almost all of it is under S114 (Community Safety and Wellbeing), which has no activity codes: $28.1M falls to $0.2M as S114 starts at $43.8M (approved split of the service), 8 amounts the same to the cent. Before that it also varies: $8.3M (2019), $2.7M, $4.9M, $18.2M and $28.1M (2023), mostly grants paid out in 2019 and services bought from 2022 on. Cause not found | working/2019 to 2024.operating-budget.csv; mappings/codes.services.csv, S114 |
| AC163 | S117 | Financial Management & Reporting | 2024-2026 | AC164;AC166 | same name; we think that it absorbed Financial Planning & Coordination and Revenue & Cash Management in 2024: the three total $4.7M in 2023 and this is $5.2M in 2024, 80% in the same sub-categories | working/2023 and 2024.operating-budget.csv |
| AC164 | S117 | Financial Planning & Coordination | 2019-2023 |  | ends 2023 ($0.7M); we think that it was merged into Financial Management & Reporting | working/2023 and 2024.operating-budget.csv |
| AC166 | S117 | Revenue & Cash Management | 2019-2023 |  | ends 2023 ($2.0M); we think that it was merged into Financial Management & Reporting | working/2023 and 2024.operating-budget.csv |
| AC167 | S118 | HSI-Application to Service | 2020-2026 |  | same name; expenses rise from $9.2M to $27.8M in 2025 as Social Policy (S119) falls from $20.4M to $5.8M. We think that it is mostly the Fair Pass transit subsidy; no amount is the same to the cent | working/2024 and 2025.operating-budget.csv; 2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf p.132 |
| AC168 | S118 | HSI-Service Information & Novigation | 2023 |  | in 2023 only ($0.2M); no partner found | working/2022 to 2024.operating-budget.csv |
| AC169 | S119 | Social Policy & Analysis | 2019-2023 |  | renamed Social Policy in 2024 (our reading) | working/2023, 2024 and 2025.operating-budget.csv |
| AC169 | S119 | Social Policy | 2024-2026 |  | renamed from Social Policy & Analysis in 2024 (our reading): 17 of 43 amounts are the same to the cent. Expenses rise from $11.4M to $20.4M, 54% in the same sub-categories, mostly in Other Expenses; in 2025 they fall to $5.8M (see HSI-Application to Service, S118) | working/2023, 2024 and 2025.operating-budget.csv |
| AC192 | S125 | Resales of Recyclables (P&T) | 2019-2026 |  | same name; expenses fall from $40.4M to $20.9M in 2024, almost all in contracted services ($22.1M to $1.7M), and miscellaneous revenue falls from $12.3M to $2.3M. Cause not found | working/2023 and 2024.operating-budget.csv |
| AC204 | S134 | Community Healthcare Outreach & Referral | 2019-2026 |  | same name; expenses rise from $2.8M to $10.1M in 2021, mostly pay ($2.0M to $7.0M in permanent salaries), with provincial subsidies up from $1.0M to $3.3M. Cause not found | working/2020 and 2021.operating-budget.csv |
| AC215 | S162 | Development Review Applications | 2019-2026 |  | same name; expenses fall from $8.2M to $0.3M in 2026; we think that the work moved to the Development Review division. The trend note city-planning-2026 covers that move, but not this activity | working/2025 and 2026.operating-budget.csv; mappings/trend-notes.csv |
| AC218 | S163 | Infrastructure Planning, Programming & Budgeting | 2019-2026 |  | same name; expenses are $8.9M (2019), $38.2M (2020), $26.5M (2021) and $37.5M (2022). In 2020 only, the contracted services and salt of S163 are spread over more of its activities, while their totals for the service stay level ($127.0M then $129.9M, and $11.7M then $11.9M). We think that it is a different allocation, not different work. The rise after 2021 is mostly pay. In 2026 they fall from $50.0M to $37.3M, because recoveries from capital became negative expenses (trend note capital-recoveries-2026) | working/2019 to 2022, 2025 and 2026.operating-budget.csv; mappings/trend-notes.csv |
| AC219 | S163 | Patrols & Investigations | 2019-2026 |  | same name; expenses are $9.2M (2019), $33.4M (2020) and $8.4M (2021). In 2020 only, the contracted services and salt of S163 are spread over more of its activities, while their totals for the service stay level ($127.0M then $129.9M, and $11.7M then $11.9M). We think that it is a different allocation, not different work | working/2019, 2020 and 2021.operating-budget.csv |
| AC221 | S163 | Public Realm Improvements & Programs | 2019-2026 |  | same name; expenses are $10.5M (2019), $23.9M (2020) and $49.9M (2021). In 2020 only, the contracted services and salt of S163 are spread over more of its activities, while their totals for the service stay level ($127.0M then $129.9M, and $11.7M then $11.9M). We think that it is a different allocation, not different work. The rise in 2021 is a new contribution to reserves of $29.1M, matched by miscellaneous revenue: the 2021 budget note has a contribution to the Public Realm Reserve Fund paid for by advertising | working/2019, 2020 and 2021.operating-budget.csv; 2021.Transportation Services.9031-TP-2021-Public-Book.pdf p.10 |
| AC222 | S163 | Road & Sidewalk Repairs & Cleaning | 2019-2026 |  | same name; expenses fall from $79.0M (2021) to $49.5M (2022) and $28.5M (2023), mostly contracted services ($47.5M, $29.5M, $9.2M), while Winter Operations rises by $28.5M in 2023. In 2025 and 2026 the changes ($28.2M, $20.2M, $30.6M) are mostly a vacancy adjustment of $8.1M in 2025 only. Uncertain: part of the work may have moved between the two activities | working/2021 to 2026.operating-budget.csv |
| AC223 | S163 | Winter Operations | 2019-2026 |  | same name; expenses are $112.8M (2019), $70.0M (2020) and $112.7M (2021). In 2020 only, the contracted services and salt of S163 are spread over more of its activities, while their totals for the service stay level ($127.0M then $129.9M, and $11.7M then $11.9M). We think that it is a different allocation, not different work | working/2019, 2020 and 2021.operating-budget.csv |
| AC226 | S164 | Transportation Information & Monitoring Systems | 2019-2026 |  | same name; expenses rise from $29.9M to $50.6M in 2020, almost all in contracted services ($12.5M to $36.8M; cause not found), and from $61.7M to $95.9M in 2025, in pay, services and contracts. We think that 2025 includes the expansion of Automated Speed Enforcement ($7.9M in the 2025 budget book) | working/2019, 2020, 2024 and 2025.operating-budget.csv; 2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf p.113 |
| AC228 | S165 | 311 Business Processing | 2019-2021 |  | ends 2021 with its service; carries on under S002 from 2022 with a new code | working/2021 and 2022.operating-budget.csv |
| AC229 | S165 | 311 Information/ Content Management | 2019-2021 |  | ends 2021 with its service; carries on under S002 from 2022 with a new code | working/2021 and 2022.operating-budget.csv |
| AC230 | S172 | Corporate Partnership Initiatives | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv |
| AC231 | S172 | Partnership Development | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv |
| AC232 | S172 | Revenue Generation and Management | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv |
| AC233 | S176 | Authoritative Data Custodianship | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC234 | S176 | IT Common Components | 2019-2020 |  | renamed Technology Services Common Components in 2021, with the division | working/2020 and 2021.operating-budget.csv |
| AC234 | S176 | Technology Services Common Components | 2021-2025 |  | renamed from IT Common Components in 2021, with the division: $3.6M then $4.0M, 88% in the same sub-categories. Ends 2025 with its service | working/2020 and 2021.operating-budget.csv |
| AC235 | S176 | Solution Implementation | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC236 | S176 | Solution Sustainment | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC237 | S177 | Computing Infrastructure | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC238 | S177 | Network & Telecommunications | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC239 | S178 | Client Support, Advice & Consultation | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC240 | S178 | Enterprise Planning & Architecture | 2019-2025 |  | same name; ends 2025 with its service | working/2025 and 2026.operating-budget.csv; the 2026 services give no activity |
| AC241 | S178 | IT Project Management | 2019-2020 |  | renamed Technology Services Project Management in 2021, with the division | working/2020 and 2021.operating-budget.csv |
| AC241 | S178 | Technology Services Project Management | 2021-2025 |  | renamed from IT Project Management in 2021, with the division: $3.7M then $3.5M, 90% in the same sub-categories. Ends 2025 with its service | working/2020 and 2021.operating-budget.csv |
| AC257 | S185 | CPF-Advisory & Negotiation | 2019-2020 |  | ends 2019 ($0 rows in 2020); we think that it was merged into TR-Corporate Financial Strategies & Policy | working/2019 and 2020.operating-budget.csv |
| AC258 | S185 | CPF-Financial & Business Analysis | 2019-2020 |  | ends 2019 ($0 rows in 2020); we think that it was merged into TR-Corporate Financial Strategies & Policy | working/2019 and 2020.operating-budget.csv |
| AC259 | S185 | CPF-Financial Policy Development | 2019-2020 |  | ends 2019 ($0 rows in 2020); we think that it was merged into TR-Corporate Financial Strategies & Policy | working/2019 and 2020.operating-budget.csv |
| AC260 | S185 | TR-Corporate Financial Strategies & Policy | 2020 | AC257;AC258;AC259 | starts 2020; we think that it merges the three activities of 2019: $2.5M then $2.8M, 93% in the same sub-categories. In 2021 to 2023 the City gives no activity for the service (AC000) | working/2019 to 2023.operating-budget.csv |

Another 15 rows are placeholders in Municipal Licensing and Standards, with $0 only. They need codes only so that every row has one:

- S180: AC242 Animal Mobile Response (2022), AC243 Animal Sheltering & Adoption (2022), AC244 Cat & Dog Licensing (2022), AC245 Veterinary Care (2022)
- S181: AC246 Business & Trade Licensing (2022-2023), AC247 Business Permitting (2022-2023), AC248 Licensing Tribunal (2022-2023), AC249 Vehicle for Hire (2022-2023)
- S182: AC250 License & Permit Enforcement (2022), AC251 Parks By-Law Enforcement (2022-2023), AC252 Waste By-Law Enforcement (2022)
- S183: AC253 Exemptions & Permits (2022-2023), AC254 Property Maintenance (2022-2023), AC255 Property Standards, Inspection & Enforcement (2022-2023), AC256 Zoning Investigation & Enforcement (2022-2023)

**The weakest calls:** Fuel Distribution (AC073, 55%, and no other evidence); Festivals & Events (AC035) and Social Policy (AC169), where the rename is well supported but the scope changed; the Parks links; and the two Housing renames of 2024 (AC005, AC006), where the names share few or no words.

### What starts and ends

Gross $M in the last or first year. Respelled names, renames and $0 names keep their code, so they aren't here.

| Change of year | Ends | Starts |
|---|---|---|
| 2019 to 2020 | Corporate Information Production Services in S017 (12.2); Parks: PR-Parks Access (124.2), Plant Production (5.8), Beach Access (3.0), Ravines & Watercourses (1.1), Zoo & Farm Attractions (1.1); three CPF- activities in S185 (2.5) | the same Corporate Information name in S016 (12.5); Parks: Parkland Maintenance (49.0), Infrastructure Maintenance (33.5), Horticulture (21.9), Winter Operations (20.2); Equity, Diversity & Human Rights (3.3); TR-Corporate Financial Strategies (2.8); Seniors Information & Navigation (0.5); HSI-Application to Service (8.8) |
| 2020 to 2021 | 311 Service Delivery, for one year (15.1); TR-Corporate Financial Strategies (2.8) | CPF-Risk Management (0.1); xPR-Parks Access, 2021 only (0.25) |
| 2021 to 2022 | two activities of S165 (1.4) | the same two in S002 (1.4), and 311 Performance Reporting (0.2); 311 Service Delivery returns (15.5) |
| 2022 to 2023 | none | AF-Housing Stability Policy (49.0); AF-Eviction Prevention Services (19.7); RS-Vacant Home Tax Collection (3.2); HSI-Service Information, 2023 only (0.2) |
| 2023 to 2024 | Revenue & Cash Management (2.0); Financial Planning & Coordination (0.7) | none |
| 2024 to 2025 | none | Administrative Penalty System (7.1) |
| 2025 to 2026 | with their services: S176 (77.6), S177 (83.1), S178 (39.1), S172 (1.1) | none. The 2026 services of Technology Services and Toronto Public Health give no activity to follow |

### Large changes under the same name

- `--jumps` lists 86 changes of more than 25% and $1M that also differ from the service's own change by at least 25 points (87 with AC000).
- I examined the 38 of $5M or more, largest first. **The other 48, each under $5M, are unexamined.** They can be listed with `--jumps`.
- Every one keeps its code. The name is the same, and no other name fits better. The reasons are in list B.
- For AC008 (2020 and 2021), AC226 (2020), AC192, AC204, AC112 and AC037, I found the items that changed but not the cause.
- **Road & Sidewalk Management in 2020 is the one to know about.** Its activities aren't comparable with 2019 or 2021. The contracts and salt total about the same for the service, but are spread over more activities.

### What the evidence says on the seven questions

It supports every recommended answer. It changes the detail of three:

1. **Which activities:** no change. Four services outside the list are where covered activities came from or went to, hence the links in words.
2. **What a code belongs to:** no change.
3. **Under a different service, a new code:** stronger. One code in two services would make a service's activities add up to more than the service.
4. **Splits and merges:** no change. The four new Parks activities each match the largest old one by only 15% to 37%, so nothing shows what went where.
5. **"Not assigned":** AC000, as above. Henrik could also choose to fill the gaps. The 2021 rows of S002 look like 311 Service Delivery (99% in the same sub-categories as 2022, and 30 of 48 amounts the same to the cent). S185's rows look like TR-Corporate Financial Strategies (28 of 39 the same as in 2020). I recommend keeping the gaps, because the City's label gives no activity.
6. **Follow a service that moved:** in four services, two programs share a year, so the page can't name just one. It should add them and name both. See the next table.
7. **Codes in the all-years table:** no change. Rows outside the covered services would have an empty `activity_code`, which the guide must say.

**Services that question 6 would change** (gross $M). "Has activities" means that activity codes are affected too.

| Service | Programs and years | Has activities |
|---|---|---|
| S005 Housing Stability Services | P42 2019-2021, 2022 (4.6) and 2023 ($0); P02 2022-2026 | yes |
| S023 People & Equity | P10 every year; P36 2020 (almost $0) | yes |
| S028 Facilities Management | P13 2019; P12 2020-2026 | yes |
| S029 Real Estate | P13 2019; P12 2020-2026 | yes |
| S034 DG Development Review | P40 2024; P16 2025-2026 | no |
| S042 Environment & Energy | P13 2019; P19 2020-2026; P12 2023 ($0) | yes |
| S044 Urban Forestry | P39 2019-2025; P19 2026 | yes |
| S075 Office of Emergency Management | P40 2019; P33 2020-2026 | no |
| S085 PMM-Materials Management | P36 2019-2024; P34 2025-2026 | no |
| S086 PMM-Purchasing | P36 2019-2024; P34 2025-2026 | no |
| S111 Homeless and Housing First Solutions | P42 every year; P02 2022 (16.3), 2023 and 2025 ($0) | yes |
| S172 Strategic Partnership | P43 2019; P10 2020-2025 | yes |
| S185 Financial Strategies | P34 2019; P36 2020-2023 | yes |

The ferry isn't in this table: its two parts have different service codes (S104 and S053), so it needs its note.

### Trend notes to add, for approval

Not written to `mappings/trend-notes.csv`. The first nine say where a service moved, in Henrik's style. The `codes` column would have to accept activity codes, which the coding brief must allow for.

| note_id | Kind | Years | Codes | Text | Source |
|---|---|---|---|---|---|
| forestry-2026 | break | 2025-2026 | S044 | Urban Forestry was moved from Parks and Recreation to Environment, Climate and Forestry in 2026. | program-scope-changes.csv |
| ferry-2026 | break | 2025-2026 | S104, S053, AC145 | Most of the ferry budget was moved from Parks to Fleet Services in 2026. Part of it, mostly contributions to reserves, stays in Parks. | 2026 budget book p.132 and p.133; working/2025 and 2026: $20.0M in Parks, then $6.2M there and $16.7M in Fleet Services |
| facilities-2020 | break | 2019-2020 | S028, S029 | Facilities Management and Real Estate were moved from Facilities, Real Estate, Environment and Energy to Corporate Real Estate Management in 2020. | program-scope-changes.csv |
| emergency-management-2020 | break | 2019-2020 | S075 | Emergency Management was moved from Policy, Planning, Finance and Administration to a division of its own in 2020. | program-scope-changes.csv |
| partnerships-2020 | break | 2019-2020 | S172 | Strategic Partnership was moved from Social Development, Finance and Administration to the City Manager's Office in 2020. | program-scope-changes.csv |
| financial-strategies-2020 | break | 2019-2020 | S185 | This service was moved from the Office of the Chief Financial Officer and Treasurer to the Office of the Controller in 2020. | program-scope-changes.csv |
| social-housing-2022 | break | 2021-2022 | S005 | Social housing was moved from Shelter, Support and Housing Administration to the Housing Secretariat in 2022. $4.6 million of it stays in the first that year. | program-scope-changes.csv; working/2022 |
| development-review-2025 | break | 2024-2025 | S034 | This service was moved from Policy, Planning, Finance and Administration to the new Development Review division in 2025. | program-scope-changes.csv |
| purchasing-2025 | break | 2024-2025 | S085, S086 | Purchasing and materials management were moved from the Office of the Controller to the Office of the Chief Financial Officer and Treasurer in 2025. | program-scope-changes.csv |
| equity-2020 | break | 2019-2020 | AC017, S170 | Equity, Diversity and Human Rights was a service of its own in 2019. It was moved into this service in 2020. | codes.services.csv, S170 |
| corporate-information-2020 | break | 2019-2020 | AC011, AC015 | Corporate Information Production Services was moved from Open Government to Make Government Work, in the same office, in 2020. | working/2019 and 2020 |
| parks-activities-2020 | break | 2019-2020 | AC137 to AC140, AC142 to AC144, AC146, AC147 | In 2020 the City replaced five of the activities in Parks with four new ones. The detailed budget doesn't show what went where, so the old lines end and the new ones start. | working/2019 and 2020 |
| road-activities-2020 | period | 2020 | AC218, AC219, AC221, AC222, AC223 | In 2020 the detailed budget spreads the money for contracts and road salt over more of this service's activities than in 2019 and 2021. The totals for the service hardly change, so compare the service as a whole. | working/2019 to 2021 |
| shelter-sites-2021 | break | 2020-2021 | AC154 | The budget for this activity doubled in 2021, from $284.0 million to $571.6 million. We think that it is mostly the cost of temporary shelter sites in the pandemic: the City's budget note puts them at $281.3 million. | 2021 SSHA budget note p.12 |
| 311-activities-2021 | period | 2021 | S002 | In 2021 the detailed budget doesn't divide this service into activities, so they have a gap that year. | working/2021 |
| 311-services-2022 | break | 2021-2022 | AC001 to AC003, AC228, AC229, S165, S166 | Until 2021, 311's business processing, information and performance reporting were services of their own. In 2022 they were moved into 311 Service Delivery. | codes.services.csv, S165 and S166 |
| financial-strategies-2021 | period | 2021-2023 | S185 | From 2021 to 2023 the detailed budget gives no activity for this service, so its activities end in 2020. | working/2021 to 2023 |
| housing-stability-2023 | break | 2022-2023 | AC005, AC006, AC154, AC155 | In 2023 most of Housing Stability Policy & Strategic Investments, and a smaller part of Emergency Shelter & Related Support, seem to have moved to two new activities in the Housing Secretariat. This is our reading of the amounts. | working/2022 and 2023 |
| housing-stability-2024 | break | 2023-2024 | AC005, AC006 | We think that these two activities were renamed in 2024: Eviction Prevention Services to Habitat, and Housing Stability Policy to Grants. The second also grew, from $49.0 million to $91.3 million. | working/2023 and 2024 |
| festivals-2021 | break | 2020-2021 | AC035 | This activity was called City-Produced Festivals & Events until 2020. In 2021 its budget doubled, and grants and transfers are new, so it may cover more. | working/2020 and 2021 |
| community-safety-2024 | break | 2023-2024 | AC158, S114 | In 2024 almost all of Community Safety was moved to a service of its own, Community Safety and Wellbeing. | codes.services.csv, S114 |
| financial-reporting-2024 | break | 2023-2024 | AC163, AC164, AC166 | We think that three activities were merged into this one in 2024. Add the three together before comparing. | working/2023 and 2024 |
| fair-pass-2025 | break | 2024-2025 | AC167, AC169, S118, S119 | In 2025 Social Policy falls by $14.6 million and HSI-Application to Service rises by $18.6 million. We think that this is mostly the Fair Pass transit discount moving between them. | 2025 budget book p.132, which puts Fair Pass under Human Services Integration in 2025 |

- S042's move in 2020 is already in `environment-energy-2020`. S023 and S111's small amounts under a second program need no note.
- For Development Review Applications (AC215), I suggest adding the code to `city-planning-2026` instead of writing a new note.

### Check output

`check_codes.py --level activity`: "all years ok", exit 0. `output/` gives the same coded rows and dollars as `working/`:

| Year | Services, all adding up | Codes used | Rows, all coded | Net dollars | Rows not checked in `working/` |
|---|---|---|---|---|---|
| 2019 | 70 | 227 | 15,578 | 713,549,052.51 | 3,850 |
| 2020 | 71 | 229 | 14,228 | 818,668,920.89 | 3,551 |
| 2021 | 71 | 227 | 13,662 | 1,100,443,673.13 | 7,154 |
| 2022 | 74 | 244 | 16,057 | 1,192,841,425.41 | 3,657 |
| 2023 | 73 | 242 | 16,441 | 1,219,822,197.84 | 3,686 |
| 2024 | 69 | 228 | 14,999 | 1,292,058,131.24 | 3,586 |
| 2025 | 69 | 230 | 16,448 | 1,256,024,171.52 | 4,104 |
| 2026 | 65 | 218 | 14,212 | 1,245,397,738.51 | 3,822 |

The rows not checked are in services with fewer than two named activities. In 2021 they include the filler rows.

- **The older levels still pass.** Service, category and sub-category print exactly what they printed before the change, and pass with `--approved-only`.
- **Activity with `--approved-only` fails, as it should,** because no row is approved yet. Run it again after approval.
- **It fails when it should.** With broken copies outside the repository, it stopped with exit 1 on each of these: a row deleted, a whole service deleted, a name with two codes, a misspelled name, a year too many, a year too few, a `from_code` that doesn't exist, one code in two services, a service that isn't covered, and AC000 on a real activity. The unbroken copy passed.
- **Jumps:** listed only, and never a failure.

### Not checked, or uncertain

- The 48 smaller changes above.
- The older session archive: one search of it found nothing, and it wasn't repeated.
- The page references were checked for the words or figures relied on. The City's documents don't confirm any of the renames, so those rest on the detailed budgets.
- Placeholder names with $0 have codes but no evidence.

### For the skill and for the coding brief

- **For the skill:** amounts that are the same to the cent, and not round, show a rename better than shares do. Compare them before the names.
- **Code numbers are fixed once approved.** New ones start at AC261.

## Review

_(only if Henrik asks for one)_
