---
title: The update of all years: scripts and spreadsheets
status: waiting (on cbrief-031)
written: 2026-12-20
written_at: 01a82dc
depends_on: pbrief-009 (approved by Henrik 2026-12-20), cbrief-031
---

# cbrief-032: The update of all years: scripts and spreadsheets

## Brief

**Goal:** draft spreadsheets for all eight years in the same form: 2019 to 2025 as revision 2, and 2026 as revision 3. Each one has a Rules sheet and a Changes sheet that lists every change since the published revision. The figures are those of `output/` after [cbrief-031](cbrief-031-update-mappings-output.md).

This is brief B in [pbrief-009](pbrief-009-plan-update-all-years.md), Part 3. It runs **at the same time as [cbrief-033](cbrief-033-update-pages.md)**, which changes only `docs/`. Don't edit `docs/`, and cbrief-033 doesn't edit your files. Both take their new wording from pbrief-009's Report and Approval, so they agree without waiting for each other. The review compares them.

**Inputs**
- pbrief-009: the Report (Part 1, items 1 to 7; Part 3, brief B) and the Approval section
- cbrief-031's Report, and `output/{2019..2026}.*.csv` as it left them
- `scripts/export_products.py`, `scripts/product_notes.py` (the notes at its top say what a year can change)
- `data/products/revisions.csv` and the published files it lists
- `sessions/agenda.md`, the items marked for the update of all years, in particular the one beginning "The script now names the City's row labelled 'Debt Charges'" and "Google's downloads round some figures"
- The Reports and Reviews of [cbrief-027](cbrief-027-spreadsheet-2020.md) (follow-up 2) and [cbrief-029](cbrief-029-spreadsheet-2019.md) (the break tests)
- `notes/2026-12-18-terminology-draft.md`, the terms Henrik adopted
- The skill's step 8, `.claude/skills/prepare-budget-year/SKILL.md`

**Approval:** Henrik, 2026-12-20 (pbrief-009, Approval). *Not approved:* listing a new revision as published, or uploading it. The planner does both after the review.

### Part 1: the scripts

From pbrief-009, Part 3, brief B, and the agenda:
1. **The script stops when a year leaves out a code that its rows use** (cbrief-027 Review, follow-up 2), even if the year's own block has words for it.
2. **The script stops when a year with its own step for a code would fall back on the shared words** (the cbrief-029 break test: 2019 without its J03 words got shared words that are false for 2019).
3. **The "Why" heading on the Rules sheet** lines up with its text.
4. **`WORDING_ONLY` lists** for the years published before cbrief-025 (2022 to 2026), including the "Debt Charges" naming and the two layout points on the Open items sheet.
5. **A Rules sheet for 2023 to 2026,** which don't have one.
6. **Google's rounding of downloaded figures.** Find a formula, or a way of writing the figure, that Google exports exactly. You can't test Google's export from here, so say in the Report exactly what the planner should check after uploading, and on which cells. Check our own .ods files in every year as before.

7. **Compare group totals to the cent** (from cbrief-031's Report). `output/` is now rounded to the cent, but `group_rows()` in `scripts/export_products.py` (about lines 338–341) compares the group totals exactly with the unrounded `expected_amount` in `mappings/{year}.groups.csv`. It will stop for the groups that hold the four rounded rows in 2019–2021. Compare to the cent, and look for any other exact comparison of `output/` amounts with the mappings.

Show each of the two new stops working with a break test, as cbrief-029 did, and put the results in the Report.

### Part 2: the words

In `scripts/product_notes.py`, for every year:
- **New codes:** words for C34, E17 and C35 in every year, and for C28, C29 and E14 in 2022 to 2026. Take each reason from the approved mappings.
- **"Planning Act money"** in the shared words for C19 and R20 (pbrief-009, Part 1, item 7a; Approval, question 5).
- **The corporate fees note,** worded as in Part 1, item 7b: probably mostly parking tags for 2019 to 2024, unexplained for 2025 and 2026.
- **Toronto Water and Solid Waste before 2022,** the backward note in 2022 to 2026 (Part 1, item 3).
- **The larger Exhibition Place pair,** 2022 to 2026, kept as published and disclosed as unexplained (Approval, question 3), where the spreadsheet already mentions the pair.
- **The agreed terms,** and "added row" instead of "balancing" for 2026.
- **The cbrief-010 wording** for 2025 and 2026.
- **The Changes sheet** for each year, as listed in pbrief-009, Part 3, brief B, with this year's figures from `output/`.

Check every sentence you change against `output/` and the approved mappings. Check words like "all", "only" and "none" against the rows. The reviewed-by note has to stay true after the review and after publishing.

### Part 3: build

Build the eight drafts with `scripts/export_products.py`, one year at a time, so that only one copy of LibreOffice runs. The published files stay put: the script refuses to overwrite them. Don't rebuild a year after the Report gives its checksum.

**Checks**
- The script's own comparison with `output/` passes for every year, and a separate throwaway script agrees: the rows, revenues, expenses, surplus and balance of each draft against `output/{year}.statement.csv`.
- Every draft has a Rules sheet, and its rows and dollars by code add up from the Rows sheet (the throwaway script).
- Each Changes sheet lists the changes for its year in pbrief-009's list, and nothing else that moved. Compare each draft with its published revision cell by cell (the planner's `/private/tmp/claude-501/s/496200254029/scratchpad/cmpods.py OLD NEW`, if you can read it, or your own) and explain every difference in the Report.
- The two break tests.
- A table with one row per year: file, sha256, rows, surplus, Rules sheet present, Changes sheet items.

**Output:** `scripts/export_products.py`, `scripts/product_notes.py`, eight new `.ods` files in `data/products/`, this brief's Report. Lessons for the skill go in the Report, not the skill (cbrief-031 has the skill).

**Out of scope:** `docs/`, `mappings/`, `output/`, `working/`, `ai-scripts/check_page.py`, `revisions.csv` (except that the script reads it), Drive, the skill, `sessions/agenda.md`, `CLAUDE.md`.

**Done when:** the eight drafts exist with the checks above passing, the Report has the per-year table, and the session has committed and pushed the files it changed, by name. Use `git -c http.postBuffer=20971520 push` for the .ods files. Tell the planner when you finish.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(Reviewed with cbrief-030, 031 and 033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
