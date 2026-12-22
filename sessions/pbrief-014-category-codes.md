---
title: Propose codes for the City's categories and sub-categories, 2019 to 2026, so trends can follow them
status: queued
written: 2026-12-22
depends_on: Henrik's decision of 2026-12-22 below; each year's approved mappings in mappings/{year}.groups.csv
---

# pbrief-014: Propose codes for the City's categories and sub-categories, 2019 to 2026

## Brief

**Goal:** a code for every category and sub-category in every year from 2019 to 2026, approved by Henrik, so that the dashboard's trends can follow them. This makes the "By inputs" lens chartable below our statement's lines. A later coding brief makes the dashboard use the codes. This is one of two planning briefs that Henrik wants finished before the dashboard is deployed. The other, [pbrief-013](pbrief-013-service-codes-2019-2025.md), does services, and can run at the same time.

**Decisions already made**

- **Match every level except commitment items, before the deploy:** services, categories and sub-categories (Henrik, 2026-12-22).
- **Codes, not names** (pbrief-010, pbrief-012). A pure rename keeps its code. A change of scope gets a new code, linked to the old one by `from_code`.
- **No name is forced into a match.** A name with no partner in other years gets its own code, marked as starting or ending.
- **The About text** now says: "**The City's categories, and what goes into them, change between years,** most of all salaries and benefits, charges between divisions, and transfers to capital." So a match where the contents changed needs a note, or a trend shows a jump that isn't real.

**Inputs**

- `working/{year}.operating-budget.csv`. Counted by the planner on 2026-12-22: categories, 15 to 17 a year, 22 distinct, 10 the same in all eight years; sub-categories, 60 or 61 a year, 64 distinct, 59 the same in all eight. Across the years, 20 sub-categories appear under more than one category, for example where Salaries And Benefits was split into Salaries and Benefits from 2021. No row has a blank category or sub-category.
- `mappings/category-names.2019-2026.csv`: the 22 category names, with row counts by year and notes (a planning list; no script reads it). Start from it.
- `mappings/{year}.groups.csv` and `output/{year}.by-category.csv`: how each year's categories reach our statement's lines. The same category can go to different lines in different years. That is fine for codes: a code names the City's category, and the lens keeps placing it under the line the year's rules give.
- `notes/known-data-problems.md`, "Categories change between years": the amounts and years already known, such as capital recoveries moving from revenues to negative expenses in 2026, and capital from current moving into Contribution To Reserves/Reserve Funds from 2024.
- The budget books' notes on changes of presentation, cited by file name and PDF page.

**Method**

1. Let a script draft the matches and print summaries.
2. Sort every proposal into the same two lists as pbrief-013: **A**, the same or respelled, for approval in bulk; **B**, the judgement calls (splits, merges, moves of contents, starts and ends), each with its reason, evidence and the amounts on both sides of the change.
3. Use the check script that pbrief-013 writes in `ai-scripts/` if it exists by then. Otherwise write it, and tell the planner, so the two sessions don't write two. Each row of `working/` gets exactly one category code and one sub-category code, and rows and dollars add up in every year.

**Questions for Henrik, each with a recommendation**

1. **Where the codes live.** *Recommendation:* two new files, `mappings/codes.categories.csv` and `mappings/codes.sub-categories.csv`, with the same columns as `codes.services.csv` (code, published name, years, display name, change, from code, source, status). The expense or revenue side goes in each row, since some names could be used on both sides.
2. **Is a sub-category's code tied to its category?** *Recommendation:* no. A sub-category keeps its code when the City moves it to another category, as when Salaries And Benefits was split, and its rows by year record the category it sat in. This keeps sub-category trends unbroken across the split.
3. **A category split, such as Salaries And Benefits (2019, 2020) into Salaries and Benefits (from 2021).** *Recommendation:* three codes: the old one ending in 2020, and two new ones starting in 2021 with `from_code` pointing to it. The coding brief can then offer a combined line for the trend. Propose the alternatives you find, with the amounts.
4. **A category whose contents moved without a rename,** such as capital from current from 2024. *Recommendation:* keep the code, and attach a note shown with the trend (in `mappings/lens-notes.csv` or a new notes column, whichever the coding brief prefers), giving the year and the amount that moved.

**Deliverable** (every row marked `proposed (pbrief-014)` until Henrik approves it):

- `mappings/codes.categories.csv` and `mappings/codes.sub-categories.csv`, covering 2019 to 2026.
- The notes for moved contents, drafted in the Report for Henrik, word for word.
- In the Report: lists A and B, the check's output, and the trends that would show a jump without a note.

**Out of scope:** dashboard code; services (pbrief-013); activities and commitment items; changing any year's `groups.csv` or the statements; deploying.

**Working alongside others:** cbrief-039 is changing the dashboard, and pbrief-013 is running beside this. This brief writes only its two new mapping files, its own brief file and, if needed, the check script (agreed with pbrief-013 through the planner). Stage files by name only.

**Done when:**

- Every row from 2019 to 2026 has exactly one category code and one sub-category code, and the check shows rows and dollars adding up in every year.
- Every list B proposal has a reason, a source and its amounts.
- Henrik's decisions are recorded under Approval, with the date.

**Usage:** a small session (86 names). Ask Henrik for a `/usage` reading at the start and end.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
