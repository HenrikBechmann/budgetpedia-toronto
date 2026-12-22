---
title: Propose service codes for 2019 to 2025, matched to the 2026 codes, so trends can follow services
status: done
written: 2026-12-22
depends_on: pbrief-012 (the 2026 service codes, approved 2026-12-22); pbrief-010 (program codes); Henrik's decision of 2026-12-22 below
---

# pbrief-013: Propose service codes for 2019 to 2025, matched to the 2026 codes

## Brief

**Goal:** a code for every service in every year from 2019 to 2025, approved by Henrik, in `mappings/codes.services.csv`, so that a service keeps one code across years and the dashboard's trends can follow it. A later coding brief makes the dashboard use the codes. This is one of two planning briefs that Henrik wants finished before the dashboard is deployed. The other, [pbrief-014](pbrief-014-category-codes.md), does categories and sub-categories, and can run at the same time.

**Decisions already made**

- **Match every level except commitment items, before the deploy:** services, categories and sub-categories (Henrik, 2026-12-22). Whether activities are matched later is still open.
- **Codes, not names** (pbrief-010, pbrief-012). A pure rename keeps its code. A change of scope gets a new code, linked to the old one by `from_code`. The program codes in `mappings/codes.programs.csv` work this way.
- **No name is forced into a match.** A service with no partner in other years gets its own code, marked as starting or ending. Its line then starts or stops in the chart.
- **Taxonomies must be able to change** (Henrik, 2026-12-21). Codes and their names live in mapping files, never in code.

**Inputs**

- `mappings/codes.services.csv`: S001–S164 for 2026 (approved). Columns: `code, program_code, published_name, years, display_name, change, from_code, source, status`. Read pbrief-012's Report first for how its codes were made.
- `mappings/codes.programs.csv`: one code per unit for all years, with renames, merges and splits.
- `mappings/program-scope-changes.csv`: 11 services already known to have moved between units (approved 2026-12-21). Its services should keep their codes across the move, unless their scope changed.
- `working/{year}.operating-budget.csv`: the services as published. Counted by the planner on 2026-12-22, within their program, after small clean-ups (case, "&", spaces): 149 to 167 a year, 306 distinct across the eight years, 70 the same in all eight. By name alone, ignoring the program, there are 218, 108 of them in all eight. No row has a blank service.
- Evidence for renames and reorganizations: the budget notes in `data/budget notes/` (program notes for 2020 to 2026 describe their services) and the budget books in `data/budget books/`. Cite by file name and PDF page. `ai-scripts/pdf_text.js` searches their text.
- Search the session archive before redoing research (see the memory note on it): pbrief-010 already traced many program renames.

**Method**

1. Let a script draft the matches and print summaries. Don't read rows one by one.
2. Sort every proposal into one of two lists:
   - **A. Same or respelled:** the same service in the same program code, with the same name after clean-up or a spelling change only ("&" to "and", case, a dropped word with the same meaning). Henrik approves these in bulk.
   - **B. Judgement calls:** renames with different words, splits, merges, moves between units, services that start or end, and same names whose scope may have changed (a jump in the amount of more than, say, 25% that the year's other changes don't explain). Each gets a reason and its evidence. Henrik reads these.
3. Check every year: each row of `working/` gets exactly one service code, and per year, the rows and dollars by code add up to the year's totals. Write the check as a reusable script in `ai-scripts/` (for example `check_codes.py`), so that pbrief-014 and the coding brief can use it.

**Questions for Henrik, each with a recommendation**

1. **One row per code, name and year range.** A code whose published name changes needs a row for each name, as in `codes.programs.csv`. *Recommendation:* one row per code, program code, published name and year range, with `change` saying what happened (first listed, renamed, respelled, moved, split from, merged into). The 2026 rows keep their codes.
2. **A service that moves between units.** *Recommendation:* it keeps its code if its scope is the same, and the row for each year range records the program code. In the trends by org unit, the service is then followed wherever it sits.
3. **The 2021 filler rows** (program P00). *Recommendation:* one code of their own, such as S000, marked "not a service", so the check adds up.
4. **The FIFA World Cup services** (2026 only, under several programs). *Recommendation:* they are new in 2026 and keep their own codes; nothing in earlier years matches them.

**Deliverable** (every new row marked `proposed (pbrief-013)` until Henrik approves it):

- New rows in `mappings/codes.services.csv` for 2019 to 2025. Change none of the approved 2026 rows. If one looks wrong, say so in the Report.
- The check script in `ai-scripts/`, with its output in the Report.
- In the Report: the counts of lists A and B by year; list B in full, each with its reason and evidence; and the services that start or end, with their amounts.

**Out of scope:** dashboard code (the coding brief does it); activities and commitment items; categories and sub-categories (pbrief-014); placing earlier years' services in the "By functions" groupings (a later brief); moving services back between units in trends; deploying.

**Working alongside others:** cbrief-039 is changing the dashboard, and pbrief-014 is running beside this. This brief changes only `mappings/codes.services.csv`, its new script in `ai-scripts/` and its own brief file. Stage files by name only: never `git commit -a` or `git add` on a folder.

**Done when:**

- Every service row from 2019 to 2025 has exactly one code, and the check script shows rows and dollars adding up in every year.
- Every list B proposal has a reason and a source.
- Henrik's decisions are recorded under Approval, with the date.

**Usage:** a medium-sized session. Ask Henrik for a `/usage` reading at the start and end.

## Approval

- **The codes** (Henrik, 2026-12-22: "I agree to your assessments", recorded by the planner): list A in bulk (137 rows), list B as proposed (94 rows), and decisions 1 to 13 as recommended in the Report, with one change:
  - **Decision 8 changed:** Engineering Transit Review & Acceptance keeps code **S040** back to 2019, under both names ("Engineering Review & Acceptance" 2019–2024, renamed in 2025). No new code S175 and no `from_code` on the 2026 row. The 2026 drop gets a trend note instead. This follows the approved rule, "a code follows the name; a note follows the contents", and matches decisions 9 and 13. S175 is left unused.
  - **Decision 10 approved as recommended:** add `from_code` to the approved 2026 rows S145 (from S195 and S193) and S149 (from S193), citing the 2026 budget book's descriptions (p.232). Those two rows' status gains "; from_code added by pbrief-013 (Henrik, 2026-12-22)".
  - Every proposed row is then marked `approved (Henrik, 2026-12-22; proposed by pbrief-013)`.
- **The data problems found:** to `notes/known-data-problems.md` (Technology Services 2026 split, the Engineering Review timing, Housing Development grants), and the two missing moves to `mappings/program-scope-changes.csv` (Emergency Management P40 to P33, Toronto Office of Partnerships P43 to P10, 2020), in the coding brief after cbrief-039.

## Report

- **After approval (2026-12-22):** applied as recorded under Approval.
  - Decision 8 changed: the two S175 rows now carry S040, with no `from_code`, and S175 is left unused. The tables below still show S175 as proposed.
  - Decision 10: `from_code` was added to the approved 2026 rows S145 (S195;S193) and S149 (S193), citing the 2026 book p.232. Their status says so.
  - All 231 rows are now `approved (Henrik, 2026-12-22; proposed by pbrief-013)`. No other approved row changed.
  - `check_codes.py --level service` and `--approved-only` both give "all years ok", for 2019 to 2026 in working/ and output/.
- **Model and usage:** Claude Opus 5.5. At the start, Henrik's `/usage` read 52% of the weekly limit and 77% of the Fable limit (resetting Sunday 27 December), shared with two other Budgetpedia sessions. `ai-scripts/session_usage.py f2ca8107` gives 56 replies, 71,099 output tokens, 5.56 million cache reads and 248,383 cache writes. Those are the figures since the conversation was compacted; the earlier part isn't counted there. At the end, `/usage` read 53% of the weekly limit and 77% of the Fable limit, both resetting Sunday 27 December. These are account-wide figures.
- **Produced:**
  - 231 proposed rows in `mappings/codes.services.csv`, all marked `proposed (pbrief-013, 2026-12-22)`. No approved 2026 row was changed: the diff only adds lines.
    - 188 rows reuse a 2026 code.
    - 42 rows use 36 new codes, S165 to S200, numbered in program-code order.
    - The 2021 filler rows get S000.
    - Each row is one code, program code, published name and year range, as in question 1. The `change` column says what happened. Rows whose change is `same name` or `respelled` are list A; every other row is list B.
  - `ai-scripts/check_codes.py`: checks every year's rows in `working/` and `output/` against a code file, at service, category or sub-category level (pbrief-014 uses the last two). With `--jumps` it lists codes whose amount changes much more than their unit's. With `--by-code` it prints rows and dollars by code and year. Listed in `ai-scripts/README.md`.
- **How the drafts were made:**
  - A script matched names within each program code, after a light clean-up (case, "&", spaces around hyphens, punctuation). With that clean-up there are 242 distinct services across the eight years, and 105 are in all eight. The planner counted 306 and 70 with a lighter clean-up.
  - Every service that didn't match was then looked at by hand, by comparing its activities across the break (an activity that keeps its name in the new service is the main evidence) and reading the budget notes and books.
  - The judgement calls are in a table inside the draft script. The script isn't kept; the evidence for each is in the row's `source`.

### Counts by year

A service is counted once in each year it appears. "B" includes services that start in that year, even when the name doesn't change.

| Year | A | B | Total |
|---|---|---|---|
| 2019 | 108 | 41 | 149 |
| 2020 | 114 | 41 | 155 |
| 2021 | 114 | 43 | 157 |
| 2022 | 125 | 38 | 163 |
| 2023 | 125 | 41 | 166 |
| 2024 | 131 | 28 | 159 |
| 2025 | 135 | 35 | 170 |

The 94 list B rows are below. Amounts are approved gross expenses in millions, from `working/`, in the row's first and last year. The `(2021) …` labels that journal entries add in 2022 to 2025 are in list A: they have the same name as in 2026.

| Code | Unit | Published name | Years | $M gross, first / last year | Change | Source |
|---|---|---|---|---|---|---|
| S000 | P00 | 0 | 2021 | 0.0 | not a service: 2021 filler rows (P00) | working/2021.operating-budget.csv: filler rows with service 0 |
| S001 | P01 | 311 Development | 2019-2023 | 2.5 / 2.2 | renamed with the program (311 to Customer Experience) | working/2023 and 2024: activity 311 PMO renamed TO-CX PMO |
| S002 | P01 | 311 Service Delivery | 2019-2023 | 15.3 / 17.8 | renamed with the program (311 to Customer Experience) | working/2023 and 2024: four activities carry over, 311- renamed TO-CX- |
| S165 | P01 | 311 Information & Business Processing | 2019-2021 | 1.3 / 1.4 | ends 2021; merged into 311 Service Delivery | working/2021 and 2022: its activities are under 311 Service Delivery from 2022 |
| S166 | P01 | 311 Performance Reporting | 2019-2021 | 0.2 / 0.3 | ends 2021; merged into 311 Service Delivery | working/2021 and 2024: its activity reappears under CX Service Delivery |
| S003 | P02 | Housing Improvement Programs | 2019-2023 | 1.3 / 2.0 | renamed in the 2024 restructuring | 2024.Housing Secretariat.backgroundfile-242345.pdf p.3, p.14, p.16 |
| S004 | P02 | New Affordable Housing Development | 2019-2023 | 8.4 / 175.5 | renamed in the 2024 restructuring | 2024.Housing Secretariat.backgroundfile-242345.pdf p.3, p.14, p.16 (2023 restated under the 2024 services) |
| S005 | P02 | Social Housing System Management | 2022-2023;2025 | 558.2 / 0.0 | moved from P42 in 2022 (approved scope change); renamed AF-Social Housing System Management in 2023 | mappings/program-scope-changes.csv; working/2021 and 2022: activities hs- renamed af- |
| S005 | P02 | AF-Social Housing System Management | 2023 | 650.8 | renamed in the 2024 restructuring (Tenant Access & Support split off) | 2024.Housing Secretariat.backgroundfile-242345.pdf p.16: 2023 Housing Stability Services $654.0M |
| S006 | P02 | Housing Policy & Partnerships | 2019-2023 | 1.3 / 5.3 | renamed in the 2024 restructuring | 2024.Housing Secretariat.backgroundfile-242345.pdf p.3, p.14, p.16 |
| S007 | P02 | Tenant Access & Support | 2024-2025 | 17.6 / 19.2 | split from Housing Stability Services in 2024; from S005 | 2024.Housing Secretariat.backgroundfile-242345.pdf p.3, p.14, p.16 (2023 restated: $12.7M) |
| S111 | P02 | Homeless and Housing First Solutions | 2022-2023;2025 | 16.3 / 0.0 | moved from P42 in 2022 (approved scope change), part only; the service stays in P42 in every year | mappings/program-scope-changes.csv; working/2022, 2023, 2025 |
| S167 | P02 | Finance and Business Strategic Support | 2021-2023 | 0.4 / 12.0 | ends 2023 | working/2021-2023 |
| S168 | P02 | Community & Neighbourhood Development | 2025 | 0.0 | placeholder: $0 only | working/2025 |
| S010 | P04 | Strategic Partnership & Resource Development | 2023-2025 | 0.0 / 0.0 | same name | working/2023-2025.operating-budget.csv |
| S169 | P04 | Public Space - Community Access | 2022 | 0.0 | placeholder: $0 only | working/2022 |
| S019 | P10 | Executive Management | 2019-2021 | 3.9 / 6.5 | renamed in 2022; budget rises from $6.5M to $13.5M | working/2021 and 2022 |
| S020 | P10 | FIFA | 2024-2025 | 3.4 / 55.5 | same name | working/2024-2025.operating-budget.csv |
| S023 | P10 | Human Resources | 2019 | 39.4 | renamed People Equity & Human Rights in 2020 (absorbing Equity, Diversity & Human Rights), then People & Equity in 2022 | working/2019 and 2020: all 5 activities of People Equity & Human Rights were under these two services |
| S023 | P10 | People Equity & Human Rights | 2020-2021 | 47.0 / 47.5 | renamed People & Equity in 2022 | working/: activities carry over across the change |
| S025 | P10 | Strategic Communications | 2019-2021 | 7.6 / 9.9 | renamed in 2022 | working/2021 and 2022 |
| S170 | P10 | Equity, Diversity & Human Rights | 2019 | 2.6 | ends 2019; merged into People Equity & Human Rights | working/2019 and 2020 |
| S171 | P10 | Strategic & Corporate Policy | 2019-2025 | 5.3 / 4.2 | ends 2025; no 2026 service matched | working/2019-2025; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.53 gives no lineage |
| S172 | P10 | Strategic Partnership | 2020-2025 | 0.8 / 1.1 | ends 2025; no 2026 service matched | working/2020-2025; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.53 |
| S173 | P10 | Indigenous Affairs | 2021-2025 | 0.9 / 2.8 | ends 2025; no 2026 service matched | working/2021-2025; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.53 |
| S174 | P10 | CM-Allocable Service | 2025 | 0.0 | placeholder: $0 only | working/2025 |
| S042 | P12 | Environment & Energy | 2023 | 0.0 | $0 rows under P12 in 2023 | working/2023 |
| S028 | P13 | Facilities Management | 2019 | 120.4 | moved to P12 in 2020 (approved scope change) | mappings/program-scope-changes.csv |
| S029 | P13 | Real Estate | 2019 | 31.3 | moved to P12 in 2020 (approved scope change) | mappings/program-scope-changes.csv |
| S042 | P13 | Environment & Energy | 2019 | 55.1 | moved to P19 in 2020 (approved scope change); budget falls from $55.1M to $17.1M, mostly in Energy Management & Programs | mappings/program-scope-changes.csv; working/2019 and 2020: the same 4 activities |
| S175 | P18 | Engineering Review & Acceptance | 2019-2024 | 13.9 / 20.2 | renamed Engineering Transit Review & Acceptance in 2025; ends 2025 (the 2026 service of that name is much smaller) | working/2024 and 2025: the same 2 activities; 2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf p.145 (a portion moves to Development Review in 2025); 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.165 ($3.2M, narrower description) |
| S175 | P18 | Engineering Transit Review & Acceptance | 2025 | 21.4 | renamed in 2025; ends 2025 (the 2026 service of this name is much smaller) | 2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf p.145; 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.165 |
| S049 | P21 | FIFA World Cup | 2025 | 0.0 | same name | working/2025.operating-budget.csv |
| S176 | P24 | Business IT Solutions | 2019-2020 | 60.4 / 54.9 | renamed Business Technology Solutions in 2021 | working/2020 and 2021: 3 activities carry over |
| S176 | P24 | Business Technology Solutions | 2021-2025 | 54.4 / 77.6 | ends 2025; 2026 services restructured | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.135 |
| S177 | P24 | Computer & Communications Technology Infrastructure | 2019-2025 | 45.3 / 83.1 | ends 2025; 2026 services restructured | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.135 |
| S178 | P24 | Enterprise IT Planning & Client Services | 2019-2020 | 28.0 / 29.2 | renamed in 2021 | working/2020 and 2021 |
| S178 | P24 | Enterprise Technology Services Planning & Client Services | 2021-2025 | 28.0 / 39.1 | ends 2025; 2026 services restructured | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.135 |
| S065 | P27 | LTCHS - Community Based Programs | 2019 | 13.3 | renamed in 2020 | working/2019 and 2020: 3 activities carry over |
| S179 | P27 | Not assigned | 2023 | 0.0 | placeholder: $0 only | working/2023 |
| S180 | P29 | Animal Care, Control & Sheltering | 2022 | 0.0 | placeholder: $0 only | working/2022 |
| S181 | P29 | Business Licensing, Enforcement, & Permitting | 2022-2023 | 0.0 / 0.0 | placeholder: $0 only | working/2022-2023 |
| S182 | P29 | By-Law Enforcement | 2022-2023 | 0.0 / 0.0 | placeholder: $0 only | working/2022-2023 |
| S183 | P29 | Property Standards, Inspection & Compliance | 2022-2023 | 0.0 / 0.0 | placeholder: $0 only | working/2022-2023 |
| S184 | P31 | CONVID-19 Virus | 2022 | 0.0 | placeholder: $0 only | working/2022 |
| S074 | P33 | FIFA World Cup | 2024-2025 | 0.6 / 2.0 | same name | working/2024-2025.operating-budget.csv |
| S076 | P34 | CPF-Investment & Debt Management | 2019-2021 | 1.6 / 1.6 | renamed in 2022 (prefix CPF- to CM -) | working/2021 and 2022: the same activities |
| S080 | P34 | F&A-Special Initiatives | 2025 | 14.2 | same name | working/2025.operating-budget.csv |
| S083 | P34 | CPF-Risk Management & Insurance | 2019-2021 | 2.1 / 1.8 | renamed in 2022 (prefix CPF- to IRM -) | working/2021 and 2022: the same activities |
| S185 | P34 | CPF-Financial Strategies, Analysis & Policy Development | 2019 | 2.5 | moved to P36 in 2020 (approved scope change), and renamed TR-Corporate Financial Strategies & Policy | mappings/program-scope-changes.csv; working/2019 and 2020: the same 3 activities |
| S186 | P34 | F&A-Allocable Service | 2022 | 0.0 | placeholder: $0 only | working/2022 |
| S187 | P34 | IRM - Allocable Service | 2023 | 0.0 | placeholder: $0 only | working/2023 |
| S087 | P35 | CY-Office of CISO | 2021-2024 | 28.4 / 33.9 | renamed with the program in 2025 | mappings/codes.programs.csv (P35 renamed 2025); working/2024 and 2025 |
| S023 | P36 | People Equity & Human Rights | 2020 | 0.0 | $0 rows under P36 in 2020 | working/2020 |
| S085 | P36 | PMM-Materials Management Stores & Distribution | 2019-2024 | 3.1 / 3.7 | moved to P34 in 2025 (approved scope change) | mappings/program-scope-changes.csv |
| S086 | P36 | PMM-Purchasing | 2019-2024 | 14.8 / 16.7 | moved to P34 in 2025 (approved scope change) | mappings/program-scope-changes.csv |
| S091 | P36 | PPEB-Corporate Leadership | 2025 | 5.2 | same name | working/2025.operating-budget.csv |
| S185 | P36 | CPF-Financial Strategies, Analysis & Policy Development | 2020 | 0.0 | $0 rows under P36 in 2020 | working/2020 |
| S185 | P36 | TR-Corporate Financial Strategies & Policy | 2020-2023 | 2.8 / 0.0 | ends 2023 ($0 in 2023) | working/2020-2023 |
| S188 | P36 | TR-Financial Control & Process Improvement | 2020-2025 | 0.4 / 0.0 | ends 2025 ($0 in 2025) | working/2020-2025 |
| S189 | P36 | TR-Office of the Controller | 2020-2025 | 0.7 / 0.0 | ends 2025 ($0 in 2025) | working/2020-2025 |
| S044 | P39 | Urban Forestry | 2019-2025 | 77.1 / 92.8 | moves to P19 in 2026 (approved scope change) | mappings/program-scope-changes.csv |
| S103 | P39 | FIFA | 2025 | 0.0 | respelled | working/2025.operating-budget.csv |
| S103 | P39 | FIFA World Cup | 2025 | 0.0 | same name | working/2025.operating-budget.csv |
| S190 | P39 | Not assigned | 2023 | 0.0 | placeholder: $0 only | working/2023 |
| S034 | P40 | DG Development Review | 2024 | 0.6 | moved to P16 in 2025 (approved scope change) | mappings/program-scope-changes.csv |
| S075 | P40 | Emergency Management | 2019 | 3.1 | moved to P33 and renamed in 2020 (not in program-scope-changes.csv) | working/2019 and 2020: activity Emergency Management Program Development & Response, then Emergency Mgt Pgm DEV/Resp |
| S106 | P40 | DG – Corporate Leadership | 2024-2025 | 1.1 / 1.8 | same name | working/2024-2025.operating-budget.csv |
| S005 | P42 | Social Housing System Management | 2019-2023 | 682.2 / 0.0 | moved to P02 in 2022 (approved scope change); P42 keeps a remainder in 2022 ($4.6M) and a $0 row in 2023 | mappings/program-scope-changes.csv; working/2019-2023 |
| S114 | P43 | Community Safety and Wellbeing | 2024-2025 | 43.8 / 47.5 | split from Community & Neighbourhood Development in 2024; from S112 | working/2023 and 2024: the Community Safety activity of Community & Neighbourhood Development falls from $28.1M to $0.2M as this service starts at $43.8M |
| S116 | P43 | FIFA World Cup | 2025 | 0.1 | same name | working/2025.operating-budget.csv |
| S118 | P43 | HSI-Human Services Integration | 2020-2021 | 8.8 / 9.2 | respelled (prefix HSI- dropped) | working/2021 and 2022: the same activity |
| S172 | P43 | Toronto Office of Partnerships | 2019 | 0.9 | moved to P10 and renamed Strategic Partnership in 2020 | working/2019 and 2020: the same 3 activities |
| S191 | P43 | CD-Allocable Service | 2023 | 0.0 | placeholder: $0 only | working/2023 |
| S120 | P44 | SW-Program Admin Contribution for Surplus / Deficit | 2019-2021 | 20.0 / 17.1 | published label; from 2022 only the journal entry adds it, with (2021) in front | working/2019-2021; output/2022-2026 (label added by a journal entry) |
| S126 | P45 | Theatrical & Other Cultural Events | 2019 | 37.4 | renamed with the program in 2020 | mappings/codes.programs.csv (P45 Theatres renamed TO Live 2020) |
| S128 | P47 | Toronto Atmospheric Fund | 2020-2025 | 5.6 / 12.2 | same name | working/2020-2025.operating-budget.csv |
| S192 | P49 | SS-Allocable Service | 2025 | 0.0 | placeholder: $0 only | working/2025 |
| S137 | P50 | FIFA World Cup | 2024-2025 | 0.2 / 1.5 | same name | working/2024-2025.operating-budget.csv |
| S138 | P51 | PK-Program Admin Contribution for Surplus / Deficit | 2019-2021 | 66.5 / 0.0 | published label; from 2022 only the journal entry adds it, with (2021) in front | working/2019-2021; output/2022-2026 (label added by a journal entry) |
| S142 | P52 | FIFA World Cup | 2024-2025 | 0.6 / 5.1 | same name | working/2024-2025.operating-budget.csv |
| S147 | P54 | Infectious Diseases | 2019-2025 | 67.7 / 76.6 | renamed in 2026 | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.232 |
| S193 | P54 | Chronic Diseases & Injuries | 2019-2025 | 44.1 / 56.3 | ends 2025; 2026 services restructured | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.232 |
| S194 | P54 | Emergency Preparedness | 2019-2025 | 2.5 / 2.8 | ends 2025; merged into Public Health Foundations | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.232 |
| S195 | P54 | Family Health | 2019-2025 | 96.8 / 106.6 | ends 2025; 2026 services restructured | 2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p.232 |
| S196 | P54 | Covid 19 - School Reopening | 2021-2023 | 6.0 / 6.0 | ends 2023 | working/2021-2023 |
| S150 | P55 | Toronto Public Library | 2021-2025 | 221.6 / 268.9 | merged from the three services of 2019-2020; from S197;S198;S199 | working/2020 and 2021: $215.9M in three services, then $221.6M in one |
| S197 | P55 | Library Collections Access & Borrowing | 2019-2020 | 77.5 / 79.7 | ends 2020; merged into Toronto Public Library | working/2020 and 2021 |
| S198 | P55 | Library In-Branch & Virtual Services | 2019-2020 | 121.9 / 128.4 | ends 2020; merged into Toronto Public Library | working/2020 and 2021 |
| S199 | P55 | Library Partnerships, Outreach & Cust. Engagement | 2019-2020 | 7.5 / 7.8 | ends 2020; merged into Toronto Public Library | working/2020 and 2021 |
| S154 | P58 | TW-Program Admin Contribution for Surplus / Deficit | 2019-2021 | 867.5 / 946.5 | published label; from 2022 only the journal entry adds it, with (2021) in front | working/2019-2021; output/2022-2026 (label added by a journal entry) |
| S200 | P59 | Zoo Fundraising & Strategic Partnerships | 2019;2021-2023 | 2.8 / 0.4 | ends 2023 (not listed in 2020) | working/2019-2023 |
| S160 | P60 | Capital Implementation | 2020-2021 | 6.5 / 6.9 | renamed in 2022 | working/2021 and 2022 |
| S161 | P60 | Policy Governance | 2020-2021 | 2.2 / 2.2 | renamed in 2022 | working/2021 and 2022 |


### Services that end before 2026

36 codes end before 2026. The unit is where the code starts. Amounts are approved gross expenses in the last year, in millions.

- **No money at all:** 14 of them only ever have $0 rows. These are placeholders, some with the "Allocable Service" names.
- **$0 in their last year:** TR-Office of the Controller (S189) and TR-Financial Control & Process Improvement (S188), which had $13.8M and $1.6M in 2024, and TR-Corporate Financial Strategies & Policy (S185), which had $2.2M in 2022.

| Code | Unit | Last published name | Years | $M gross in last year |
|---|---|---|---|---|
| S165 | P01 | 311 Information & Business Processing | 2019-2021 | 1.4 |
| S166 | P01 | 311 Performance Reporting | 2019-2021 | 0.3 |
| S167 | P02 | Finance and Business Strategic Support | 2021-2023 | 12.0 |
| S168 | P02 | Community & Neighbourhood Development | 2025-2025 | 0.0 |
| S169 | P04 | Public Space - Community Access | 2022-2022 | 0.0 |
| S170 | P10 | Equity, Diversity & Human Rights | 2019-2019 | 2.6 |
| S171 | P10 | Strategic & Corporate Policy | 2019-2025 | 4.2 |
| S172 | P43 | Strategic Partnership | 2019-2025 | 1.1 |
| S173 | P10 | Indigenous Affairs | 2021-2025 | 2.8 |
| S174 | P10 | CM-Allocable Service | 2025-2025 | 0.0 |
| S175 | P18 | Engineering Transit Review & Acceptance | 2019-2025 | 21.4 |
| S176 | P24 | Business Technology Solutions | 2019-2025 | 77.6 |
| S177 | P24 | Computer & Communications Technology Infrastructure | 2019-2025 | 83.1 |
| S178 | P24 | Enterprise Technology Services Planning & Client Servic | 2019-2025 | 39.1 |
| S179 | P27 | Not assigned | 2023-2023 | 0.0 |
| S180 | P29 | Animal Care, Control & Sheltering | 2022-2022 | 0.0 |
| S181 | P29 | Business Licensing, Enforcement, & Permitting | 2022-2023 | 0.0 |
| S182 | P29 | By-Law Enforcement | 2022-2023 | 0.0 |
| S183 | P29 | Property Standards, Inspection & Compliance | 2022-2023 | 0.0 |
| S184 | P31 | CONVID-19 Virus | 2022-2022 | 0.0 |
| S185 | P34 | TR-Corporate Financial Strategies & Policy | 2019-2023 | 0.0 |
| S186 | P34 | F&A-Allocable Service | 2022-2022 | 0.0 |
| S187 | P34 | IRM - Allocable Service | 2023-2023 | 0.0 |
| S188 | P36 | TR-Financial Control & Process Improvement | 2020-2025 | 0.0 |
| S189 | P36 | TR-Office of the Controller | 2020-2025 | 0.0 |
| S190 | P39 | Not assigned | 2023-2023 | 0.0 |
| S191 | P43 | CD-Allocable Service | 2023-2023 | 0.0 |
| S192 | P49 | SS-Allocable Service | 2025-2025 | 0.0 |
| S193 | P54 | Chronic Diseases & Injuries | 2019-2025 | 56.3 |
| S194 | P54 | Emergency Preparedness | 2019-2025 | 2.8 |
| S195 | P54 | Family Health | 2019-2025 | 106.6 |
| S196 | P54 | Covid 19 - School Reopening | 2021-2023 | 6.0 |
| S197 | P55 | Library Collections Access & Borrowing | 2019-2020 | 79.7 |
| S198 | P55 | Library In-Branch & Virtual Services | 2019-2020 | 128.4 |
| S199 | P55 | Library Partnerships, Outreach & Cust. Engagement | 2019-2020 | 7.8 |
| S200 | P59 | Zoo Fundraising & Strategic Partnerships | 2019-2023 | 0.4 |


**2026 only:** 12 codes start in 2026 and are pbrief-012's: S021, S022, S024, S040, S043, S053, S058, S059, S060, S145, S149 and S151.

### Services that start after 2019

These start after 2019 and, where shown, run to 2026. Amounts are approved gross expenses in their first year, in millions.

| Code | Unit | Published name | Years | $M gross in first year |
|---|---|---|---|---|
| S007 | P02 | Tenant Access & Support | 2024-2026 | 17.6 |
| S010 | P04 | Strategic Partnership & Resource Development | 2023-2026 | 0.0 |
| S020 | P10 | FIFA | 2024-2026 | 3.4 |
| S034 | P16 | DG Development Review | 2024-2026 | 0.6 |
| S049 | P21 | FIFA World Cup | 2025-2026 | 0.0 |
| S074 | P33 | FIFA World Cup | 2024-2026 | 0.6 |
| S080 | P34 | F&A-Special Initiatives | 2025-2026 | 14.2 |
| S087 | P35 | Toronto Cyber Security | 2021-2026 | 28.4 |
| S091 | P36 | PPEB-Corporate Leadership | 2025-2026 | 5.2 |
| S103 | P39 | FIFA World Cup | 2025-2026 | 0.0 |
| S106 | P40 | DG – Corporate Leadership | 2024-2026 | 1.1 |
| S114 | P43 | Community Safety and Wellbeing | 2024-2026 | 43.8 |
| S116 | P43 | FIFA World Cup | 2025-2026 | 0.1 |
| S118 | P43 | Human Services Integration | 2020-2026 | 8.8 |
| S128 | P47 | Toronto Atmospheric Fund | 2020-2026 | 5.6 |
| S137 | P50 | FIFA World Cup | 2024-2026 | 0.2 |
| S142 | P52 | FIFA World Cup | 2024-2026 | 0.6 |
| S150 | P55 | Toronto Public Library | 2021-2026 | 221.6 |
| S160 | P60 | Capital Implementation Coordination | 2020-2026 | 6.5 |
| S161 | P60 | Program Management and Planning | 2020-2026 | 2.2 |
| S167 | P02 | Finance and Business Strategic Support | 2021-2023 | 0.4 |
| S168 | P02 | Community & Neighbourhood Development | 2025-2025 | 0.0 |
| S169 | P04 | Public Space - Community Access | 2022-2022 | 0.0 |
| S173 | P10 | Indigenous Affairs | 2021-2025 | 0.9 |
| S174 | P10 | CM-Allocable Service | 2025-2025 | 0.0 |
| S179 | P27 | Not assigned | 2023-2023 | 0.0 |
| S180 | P29 | Animal Care, Control & Sheltering | 2022-2022 | 0.0 |
| S181 | P29 | Business Licensing, Enforcement, & Permitting | 2022-2023 | 0.0 |
| S182 | P29 | By-Law Enforcement | 2022-2023 | 0.0 |
| S183 | P29 | Property Standards, Inspection & Compliance | 2022-2023 | 0.0 |
| S184 | P31 | CONVID-19 Virus | 2022-2022 | 0.0 |
| S186 | P34 | F&A-Allocable Service | 2022-2022 | 0.0 |
| S187 | P34 | IRM - Allocable Service | 2023-2023 | 0.0 |
| S188 | P36 | TR-Financial Control & Process Improvement | 2020-2025 | 0.4 |
| S189 | P36 | TR-Office of the Controller | 2020-2025 | 0.7 |
| S190 | P39 | Not assigned | 2023-2023 | 0.0 |
| S191 | P43 | CD-Allocable Service | 2023-2023 | 0.0 |
| S192 | P49 | SS-Allocable Service | 2025-2025 | 0.0 |
| S196 | P54 | Covid 19 - School Reopening | 2021-2023 | 6.0 |

### Jumps in amount (list B, part 2)

`check_codes.py --jumps` finds 80 year-to-year changes larger than 25% and $1 million, that are also 25 points beyond the change in the service's unit. 46 of them are $5 million or more. For each of those 46, I compared the service's activities in the two years.

**An activity moved between services.** The scope changed, though the names didn't:

- **Make Government Work (S016) and Open Government (S017), City Clerk's Office, 2020:** the activity Corporate Information Production Services ($12.2M in 2019, $12.5M in 2020) moved from Open Government to Make Government Work. Make Government Work goes from $21.8M to $33.8M, and Open Government from $23.9M to $11.5M.
- **Community & Neighbourhood Development (S112), 2024:** its Community Safety activity falls from $28.1M to $0.2M, as Community Safety and Wellbeing starts at $43.8M. This is entered as a split: S114's 2024–2025 row has `from_code` S112.
- **Facilities Management (S028) and Environment & Energy (S042), 2020:** Facilities Maintenance rises by $45.0M while Energy Management & Programs falls by $35.3M, in the year both moved from P13. The activity names don't show a move. This is my guess from the amounts.

**A new activity:**

- **RS-Revenue Accounting & Collection (S097), 2025:** Administrative Penalty System, $7.1M, appears. It isn't under any service in 2024.

**The same activities, with a change in amount only.** That is all the others. The jump is in the existing activities, mostly a single "Not assigned" one. Possible reasons, which are guesses and not checked against the notes:

- **The FIFA World Cup in 2026:** P10 S020, P50 S137, P52 S142.
- **Election years 2022 and 2026:** Elect Government, S015.
- **Child care funding in 2023 and 2025:** Child Care System Management, S014.
- **COVID in 2021 to 2023:** Infectious Diseases (S147) and shelters (S111).
- **Green Lane Landfill:** Residual Management, S122.
- **Housing:** the federally funded housing grants in Housing Development and Revitalization (S004) grew until 2024, then left the operating budget in 2025. Its 2024 note and the 2025 book describe the same service. The amount drops from $286.3M to $2.9M.

*Recommendation:* keep the codes for all of these. A code follows a service by its name and its activities. The amount is what the trend is there to show. Record the two activity moves above in the notes for the trends, and again when activities get codes.

The 80 jumps (gross expenses, $ millions; the unit's change in brackets):

```
  S001   2023-2024        2.2 ->       6.0 $M     +172%   (P01 +23%)
  S001   2025-2026        5.6 ->       2.9 $M      -49%   (P01 -4%)
  S004   2020-2021       12.0 ->      40.2 $M     +235%   (P02 +195%)
  S004   2021-2022       40.2 ->      68.0 $M      +69%   (P02 +1421%)
  S004   2022-2023       68.0 ->     175.5 $M     +158%   (P02 +31%)
  S004   2023-2024      175.5 ->     286.3 $M      +63%   (P02 +23%)
  S004   2024-2025      286.3 ->       2.9 $M      -99%   (P02 -19%)
  S004   2025-2026        2.9 ->       5.3 $M      +86%   (P02 +3%)
  S006   2021-2022        1.0 ->       2.3 $M     +135%   (P02 +1421%)
  S006   2022-2023        2.3 ->       5.3 $M     +128%   (P02 +31%)
  S014   2022-2023      203.6 ->     667.3 $M     +228%   (P07 +65%)
  S014   2024-2025      660.7 ->    1224.8 $M      +85%   (P07 +52%)
  S015   2021-2022        6.8 ->      21.7 $M     +219%   (P08 +32%)
  S015   2022-2023       21.7 ->       7.0 $M      -68%   (P08 -22%)
  S015   2025-2026        9.1 ->      24.8 $M     +173%   (P08 +30%)
  S016   2019-2020       21.8 ->      33.8 $M      +55%   (P08 -0%)
  S017   2019-2020       23.9 ->      11.5 $M      -52%   (P08 -0%)
  S019   2020-2021        2.9 ->       6.5 $M     +124%   (P10 +11%)
  S019   2021-2022        6.5 ->      13.5 $M     +106%   (P10 +22%)
  S019   2024-2025       12.7 ->       7.4 $M      -42%   (P10 +57%)
  S019   2025-2026        7.4 ->       1.9 $M      -74%   (P10 +90%)
  S020   2024-2025        3.4 ->      55.5 $M    +1527%   (P10 +57%)
  S020   2025-2026       55.5 ->     190.0 $M     +242%   (P10 +90%)
  S025   2025-2026       12.4 ->      17.1 $M      +37%   (P10 +90%)
  S028   2019-2020      120.4 ->     164.9 $M      +37%   (P12 new)
  S034   2024-2025        0.6 ->       9.7 $M    +1614%   (P16 new)
  S036   2021-2022       17.4 ->      24.0 $M      +37%   (P17 +4%)
  S037   2020-2021        8.0 ->       5.8 $M      -28%   (P17 +3%)
  S042   2019-2020       55.1 ->      17.1 $M      -69%   (P19 new)
  S047   2020-2021        3.3 ->       1.7 $M      -49%   (P20 -23%)
  S047   2021-2022        1.7 ->       2.8 $M      +65%   (P20 +37%)
  S049   2025-2026        0.0 ->       3.7 $M  +368192000%   (P21 +2%)
  S070   2019-2020       10.1 ->      14.7 $M      +46%   (P29 +1%)
  S074   2024-2025        0.6 ->       2.0 $M     +217%   (P33 +29%)
  S080   2025-2026       14.2 ->       0.7 $M      -95%   (P34 -22%)
  S089   2022-2023        4.4 ->       3.1 $M      -31%   (P36 +15%)
  S091   2025-2026        5.2 ->       2.7 $M      -48%   (P36 -7%)
  S092   2025-2026        4.5 ->       1.8 $M      -61%   (P36 -7%)
  S093   2024-2025        2.3 ->       0.8 $M      -66%   (P36 -23%)
  S094   2025-2026       11.0 ->      16.5 $M      +50%   (P36 -7%)
  S095   2023-2024        3.2 ->       4.8 $M      +50%   (P36 +7%)
  S097   2024-2025       14.6 ->      23.3 $M      +59%   (P36 -23%)
  S099   2024-2025        4.1 ->       5.8 $M      +42%   (P36 -23%)
  S105   2024-2025        1.6 ->       6.8 $M     +324%   (P40 +30%)
  S105   2025-2026        6.8 ->       1.5 $M      -78%   (P40 -25%)
  S108   2019-2020        5.0 ->       0.4 $M      -91%   (P40 -33%)
  S111   2020-2021      395.4 ->     663.2 $M      +68%   (P42 +18%)
  S112   2019-2020       28.8 ->      19.1 $M      -34%   (P43 +3%)
  S112   2020-2021       19.1 ->      27.2 $M      +43%   (P43 +11%)
  S112   2023-2024       45.5 ->      16.9 $M      -63%   (P43 +24%)
  S115   2022-2023        1.4 ->       3.7 $M     +174%   (P43 +12%)
  S115   2023-2024        3.7 ->       1.5 $M      -58%   (P43 +24%)
  S115   2025-2026        1.5 ->       6.7 $M     +340%   (P43 +14%)
  S118   2024-2025        9.2 ->      27.8 $M     +203%   (P43 +7%)
  S119   2023-2024       12.2 ->      21.7 $M      +78%   (P43 +24%)
  S119   2024-2025       21.7 ->       7.6 $M      -65%   (P43 +7%)
  S122   2019-2020       78.6 ->      39.6 $M      -50%   (P44 -8%)
  S122   2023-2024       49.4 ->      69.9 $M      +42%   (P44 +3%)
  S124   2020-2021        5.7 ->       3.9 $M      -32%   (P44 +0%)
  S124   2021-2022        3.9 ->       7.1 $M      +83%   (P44 -0%)
  S134   2020-2021        3.8 ->      11.0 $M     +189%   (P50 +12%)
  S137   2024-2025        0.2 ->       1.5 $M     +637%   (P50 +8%)
  S137   2025-2026        1.5 ->       7.9 $M     +418%   (P50 +21%)
  S139   2020-2021        6.4 ->       9.6 $M      +50%   (P51 -44%)
  S139   2023-2024       13.4 ->      20.2 $M      +51%   (P51 +12%)
  S142   2024-2025        0.6 ->       5.1 $M     +746%   (P52 +9%)
  S142   2025-2026        5.1 ->      56.3 $M    +1008%   (P52 +15%)
  S147   2020-2021       68.1 ->     136.4 $M     +100%   (P54 +28%)
  S147   2023-2024      163.7 ->      75.9 $M      -54%   (P54 -24%)
  S155   2020-2021       32.2 ->      43.1 $M      +34%   (P58 +2%)
  S160   2023-2024        7.8 ->       3.8 $M      -51%   (P60 +11%)
  S160   2024-2025        3.8 ->       5.1 $M      +35%   (P60 +5%)
  S161   2023-2024        2.5 ->       7.7 $M     +205%   (P60 +11%)
  S173   2021-2022        0.9 ->       2.5 $M     +166%   (P10 +22%)
  S185   2022-2023        2.2 ->       0.0 $M     -100%   (P36 +15%)
  S188   2024-2025        1.6 ->       0.0 $M     -100%   (P36 -23%)
  S189   2020-2021        0.7 ->       2.8 $M     +297%   (P36 +3%)
  S189   2021-2022        2.8 ->       5.3 $M      +93%   (P36 +7%)
  S189   2022-2023        5.3 ->      14.7 $M     +176%   (P36 +15%)
  S189   2024-2025       13.8 ->       0.0 $M     -100%   (P36 -23%)
```

### Check output

`.venv/bin/python ai-scripts/check_codes.py` (services, 2019 to 2026, proposed rows included). It exits 0:

```
level: service  (codes.services.csv)
2019 working ok   rows 19,428  $            -0.00  coded 19,428  $            -0.00  codes used  149  uncoded 0 rows $0.00
2019 output  ok   rows 19,434  $             0.00  coded 19,434  $             0.00  codes used  149  uncoded 0 rows $0.00
2020 working ok   rows 17,779  $             0.00  coded 17,779  $             0.00  codes used  153  uncoded 0 rows $0.00
2020 output  ok   rows 17,788  $             0.00  coded 17,788  $             0.00  codes used  153  uncoded 0 rows $0.00
2021 working ok   rows 20,816  $            -0.00  coded 20,816  $            -0.00  codes used  157  uncoded 0 rows $0.00
2021 output  ok   rows 17,133  $             0.00  coded 17,133  $             0.00  codes used  156  uncoded 0 rows $0.00
2022 working ok   rows 19,714  $-1,003,351,699.34  coded 19,714  $-1,003,351,699.34  codes used  158  uncoded 0 rows $0.00
2022 output  ok   rows 19,724  $             0.12  coded 19,724  $             0.12  codes used  161  uncoded 0 rows $0.00
2023 working ok   rows 20,127  $-1,036,817,808.94  coded 20,127  $-1,036,817,808.94  codes used  159  uncoded 0 rows $0.00
2023 output  ok   rows 20,137  $            -0.03  coded 20,137  $            -0.03  codes used  162  uncoded 0 rows $0.00
2024 working ok   rows 18,585  $-1,087,830,164.08  coded 18,585  $-1,087,830,164.08  codes used  156  uncoded 0 rows $0.00
2024 output  ok   rows 18,595  $            -0.41  coded 18,595  $            -0.41  codes used  159  uncoded 0 rows $0.00
2025 working ok   rows 20,552  $-1,142,211,259.53  coded 20,552  $-1,142,211,259.53  codes used  164  uncoded 0 rows $0.00
2025 output  ok   rows 20,562  $             0.13  coded 20,562  $             0.13  codes used  167  uncoded 0 rows $0.00
2026 working ok   rows 18,034  $-1,179,002,313.35  coded 18,034  $-1,179,002,313.35  codes used  161  uncoded 0 rows $0.00
2026 output  ok   rows 18,044  $            -0.24  coded 18,044  $            -0.24  codes used  164  uncoded 0 rows $0.00

all years ok
```

Working/ and output/ differ in 2021 by the filler rows (P00, S000), which output/ drops. From 2022 they also differ by the three `(2021) …` labels that only journal entries add. Both are coded. `--approved-only` fails for 2019 to 2025 until Henrik approves.

### Data problems found

- **Technology Services 2026:** the workbook's three services ($33.2M, $137.9M, $10.3M) add up to the book's total of $181.4M. The split differs from the book's ($62.1M, $79.7M, $39.6M), and so do two of the names: the book has "Digital and Enterprise Business Solutions" (`2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf` p.135). The book's split is close to 2025's three services. To add to `notes/known-data-problems.md`.
- **Two moves are missing from `mappings/program-scope-changes.csv`:**
  - Emergency Management, P40 2019 to Office of Emergency Management, P33 2020.
  - Toronto Office of Partnerships, P43 2019 to Strategic Partnership, P10 2020.
  
  Both were renamed as they moved, so the name-only search that built that file missed them.
- **Engineering Transit Review & Acceptance:** the 2025 book says "A portion of the 2025 Operating Budget for Engineering Review and Acceptance will move to the Development Review Division in 2025". The workbook still has $21.4M in it in 2025 and $3.2M in 2026 (`2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf` p.145; `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf` p.165). DG Development Review goes from $9.7M to $58.3M in 2026. So the move shows in 2026, not 2025.
- **Housing Development and Revitalization:** $286.3M in 2024 and $2.9M in 2025. The grants left the operating budget, but the service stayed (`2025.96a6-2025-City-of-Toronto-Budget-Summary.pdf` p.166).

### Decisions still needed from Henrik

1. **One row per code, program code, published name and year range** (brief question 1). *Recommendation:* yes, as drafted.
   - The 2026 rows keep their codes and their own `2026` rows.
   - A name that runs on into 2026 gets a second row, covering 2019 to 2025.
2. **A service that moves between units keeps its code** if its scope is the same (question 2). *Recommendation:* yes. Drafted this way for the 11 approved moves and the 2 above.
   - Two moves are partial: Social Housing System Management (P42 keeps $4.6M in 2022) and Homeless and Housing First Solutions (P02 has $16.3M of it in 2022).
   - For those, the same code sits in two units in the same year. The check allows that.
3. **S000 for the 2021 filler rows**, marked "not a service" (question 3). *Recommendation:* yes.
4. **The FIFA World Cup services** (question 4). They start in 2024 or 2025, not 2026: P10 FIFA from 2024 ($3.4M), and P33, P50 and P52 from 2024. *Recommendation:* each keeps its 2026 code back to its first year. P39's "FIFA" (2025, $0) is respelled as "FIFA World Cup", which appears beside it in the same year.
5. **When a large service absorbs a small one, the large one keeps its code, and the small one ends,** "merged into". Examples: People & Equity (S023) absorbing Equity, Diversity & Human Rights in 2020, 311 Service Delivery absorbing two small 311 services in 2022, and Public Health Foundations absorbing Emergency Preparedness in 2026. *Recommendation:* yes. A new code for every merger would break long lines for a small change.
6. **Placeholders with $0 only get their own codes** (14 codes), unless the same name exists in another unit, as with Environment & Energy in P12 in 2023, People Equity & Human Rights in P36 in 2020, and CPF-Financial Strategies in P36 in 2020. Those take the other unit's code. *Recommendation:* yes. The dashboard can hide codes with no money.
7. **Technology Services in 2026.** *Recommendation:*
   - The three 2019–2025 services end (S176 to S178), and the three 2026 ones stay new.
   - Don't link them by `from_code` until the workbook's split matches the book's. The book's 2026 amounts match 2025's three services almost one for one, but the workbook's don't.
   - The other way: give the 2026 services the 2025 codes, in the order Digital ← Business Technology Solutions, Operations ← Computer & Communications Technology Infrastructure, Strategy ← Planning & Client Services. That needs a change to approved 2026 rows.
8. **Engineering Transit Review & Acceptance.** *Recommendation:* as drafted.
   - 2019 to 2025 (both names) get a new code, S175, which ends in 2025.
   - The 2026 service (S040) is the remainder after part moved to Development Review. It would get `from_code` S175. That is a change to an approved 2026 row, so it's for Henrik.
   - The other way: one code throughout, with the 2026 drop flagged.
9. **Environment & Energy, 2020.** The same 4 activities carry over, but the budget falls from $55.1M to $17.1M. *Recommendation:* keep one code (S042), as drafted, with the drop explained in the trend notes. The service has the same name and activities; it's the amount that changed.
10. **Public Health in 2026.**
    - Public Health Foundations (S148), Environmental Health (S146) and Infectious Diseases (S147, renamed "Infectious Diseases Prevention & Control") keep their codes.
    - Family Health (S195), Chronic Diseases & Injuries (S193) and Emergency Preparedness (S194) end in 2025.
    - The book's descriptions (p.232) suggest these links, a judgement from the descriptions and not from the files' activities: Community Health & Well-being (S145) from S195 and S193 (Healthy Babies Healthy Children, student nutrition, oral health, older adults); Substance Use & Harm Reduction (S149) from S193 (Smoke-Free Ontario Act enforcement).
    - *Recommendation:* add those `from_code` values to the approved 2026 rows S145 and S149.
11. **`from_code` on other approved 2026 rows,** for Henrik to approve or leave:
    - S007 Tenant Access & Support from S005 (the proposed 2024–2025 row already carries it).
    - S114 Community Safety and Wellbeing from S112 (likewise).
    - S150 Toronto Public Library from S197, S198 and S199 (likewise on its 2021–2025 row).
    - S040 and S145, S149 as above.
    
    *Recommendation:* put `from_code` on the earliest row of the code only, as drafted. That leaves the 2026 rows alone.
12. **City Manager's services that end in 2025.** Strategic & Corporate Policy, Strategic Partnership and Indigenous Affairs have no match among the three new 2026 services ($1.4M, $1.7M and $2.6M). The 2026 book (p.53) gives no lineage. *Recommendation:* they end. Don't force a match.
13. **The jumps.** *Recommendation:* keep the codes (see above).

### What the skill should learn

- **Match within the unit first, then follow the activities.** An activity that keeps its name across a break is the best evidence for a rename. Leave "Not assigned" out of the comparison.
- **Look at a unit's budget note in the year of a restructuring.** It often restates the year before under the new services, and gives the amounts to link them by (2024 Housing Secretariat, p.16).
- **The budget book says when part of a service is moving,** sometimes a year before the workbook shows it (Engineering Review, 2025 book p.145). Check the year after, too.
- **Test a jump by its activities.** A new or departed activity means a change of scope. The same activities mean a change in amount only, and the code stays.
- **A move between units can come with a rename.** A search by name alone misses it. Compare activities across units too.
- **Same name in two units in one year** happens during a move. One code can cover both. The check allows it.
- **Never change an approved row to record a link.** Put `from_code` on the first proposed row of the later code, and list wanted changes to approved rows as decisions.
- **Write the draft from a table of judgements, not by hand,** so it can be regenerated when a decision changes, and check it with `check_codes.py` after every change.

## Review

_(only if Henrik asks for one)_
