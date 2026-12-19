---
title: Test the prepare-budget-year skill on 2025
status: queued
written: 2026-12-19
depends_on: none. Better after the cbrief-007 review, because that brief changed the skill
---

# pbrief-002: Test the prepare-budget-year skill on 2025

## Brief

**Goal:** find out how well the `prepare-budget-year` skill works on a year it wasn't written from. There are two results: proposed mappings for 2025, and a list of what the skill got wrong, left out or left unclear. The second matters as much as the first.

Henrik approved writing this brief on 2026-12-19. The 2025 mappings have not been approved.

**Run it in a fresh session,** one that hasn't worked on 2026. Follow the skill as written, steps 1 to 7. Where it doesn't fit 2025, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2026 files in `mappings/`, as the model for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2025 rows before reusing it.
- `working/2025.operating-budget.csv` and the City's 2025 workbook. Other years' working files, where the skill compares years.
- The PDFs in `data/`, for 2025 and for any other year the skill names.
- `ai-scripts/check_rows.py` and `ai-scripts/pdf_text.js`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, `notes/` and `docs/`. They contain earlier findings and would hide gaps in the skill. `CLAUDE.md` loads by itself and already says some things about 2025. In the Report, list anything you took from it that the skill alone wouldn't have told you.

**Known limits**
- `scripts/export_summaries.py` stops on the 2025 budget book, because some printed totals don't match the lines that it reads (tried in a scratch copy, 2026-12-19). It hasn't been worked out whether the book or the script is at fault. Read the tables from the PDF instead (Appendix 1.1, PDF pp. 102–107), and don't fix the script here.
- `scripts/normalize_year.py` needs approved files, so it can't run yet. Use throwaway scripts in the scratch folder to apply the proposals and get totals. Don't add them to the repository.

**Questions for Henrik:** none before starting. Collect the questions that come up and bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open. Ask earlier only if the answer changes everything after it.

**Measure the usage.** Henrik wants the figures for planning the other years (2026-12-19). It's a measurement, not a limit, so don't cut the work short to save tokens.
- Run `.venv/bin/python ai-scripts/session_usage.py this` at the start, after steps 2, 4 and 5, and at the end. Each reading is a running total, so subtract the one before it to get the cost of those steps.
- Henrik can also give a `/usage` percentage at the start and end, which is the only way to see the share of the allowance. Ask for it once, and don't wait for it. If the quota resets during the run, say so, because the two percentages can't then be compared.
- In the Report, give a table by group of steps: replies, the four token counts and working time. Say what used the most, and what a second year run with the same skill could skip.

**Deliverable**
- `mappings/2025.journal-entries.proposed.csv`
- `mappings/2025.classification.proposed.csv`
- `mappings/2025.groups.proposed.csv`
- The Report below, with:
  - the short statement for 2025, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2026 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill. List the changes instead, so that the test shows the skill as it was.
- The approved, expected-totals and added-labels files, anything in `output/`, the explanation page and the formatted spreadsheet. They follow Henrik's approval.
- Changes to 2026, to the scripts, or to anything in `data/` or `working/`. If the skill needs a document that isn't here, say which one and ask before downloading it.
- Comparing 2025 with 2026 for readers. The comparison of rules is only a check.

**Done when**
- Every 2025 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- The usage table is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner compares the proposals with what the project had already noticed about 2025, and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2025 mappings.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, the table by group of steps, and `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
