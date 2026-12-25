---
title: Propose codes for the City's activities, 2019 to 2026, so that trends can follow them
status: queued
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

_(Henrik's decision on each proposal, with the date)_

## Report

_(added by the session that runs it)_

## Review

_(only if Henrik asks for one)_
