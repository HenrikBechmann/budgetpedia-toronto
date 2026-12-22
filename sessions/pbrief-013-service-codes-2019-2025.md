---
title: Propose service codes for 2019 to 2025, matched to the 2026 codes, so trends can follow services
status: queued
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

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
