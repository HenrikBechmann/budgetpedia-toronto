---
title: Plan the update of all years
status: queued
written: 2026-12-20
depends_on: all eight years reviewed and published (done 2026-12-20)
---

# pbrief-009: Plan the update of all years

## Brief

**Goal:** a plan that Henrik can approve for bringing all eight years, 2019 to 2026, to the same form as new revisions. The plan covers:

- the decisions that affect every year, each with evidence and a recommendation
- the mapping changes, as proposed files
- the differences between the years' rules, each one explained or proposed for change
- the coding briefs that will carry it out

Nothing is rebuilt or published here.

**Run it in a fresh session.** Ask Henrik for a `/usage` reading at the start and the end. Workboxes shares the allowance and has priority. Let scripts process the rows, and don't fan out to helper sessions without asking.

**Background.** Henrik agreed to the update of all years on 2026-12-20: "when all 8 years have been processed, we could update all the years with the latest revisions". The years were built one at a time, from 2026 back to 2019, and the method improved along the way. So later decisions haven't reached the earlier years, and the published spreadsheets differ in form. The agenda lists the suggested order in "The update of all years":

1. Settle what affects all years.
2. Compare the rules across all years.
3. Rebuild and review the years together.
4. Publish them together.

This brief does steps 1 and 2, and plans 3 and 4.

**Inputs**

- `sessions/agenda.md`. Read all of it. The items for this update are marked "in the update of all years", or say that the published years get something then.
- `.claude/skills/prepare-budget-year/SKILL.md`. It has the method and the stopping rule (step 6).
- `mappings/`, for all eight years. Also the Approval sections of pbrief-002 to pbrief-008, and the Reports and Reviews of the cbriefs they name.
- `output/`, `working/`, `docs/` and `data/products/revisions.csv`.
- `scripts/normalize_year.py`, `scripts/export_products.py` and `scripts/product_notes.py`. The notes at the top of `product_notes.py` explain shared and per-year words, `WORDING_ONLY` and `leave_out`.
- `notes/known-data-problems.md`, and the terms draft in `notes/2026-12-18-terminology-draft.md`.
- `ai-scripts/compare_rules.py`, `check_rows.py` and `check_page.py`.

### Part 1: decisions for all years

For each item, give the rows and dollars by year, the evidence (file, sheet and row; PDF and page), the effect on each main line and on the surplus, and a recommendation. Apply the stopping rule. Items already decided need only the proposed mapping change and its effect.

**Decided, to carry out:**

1. **"From current" and "to current" rows, 2022 to 2026** (Henrik, 2026-12-20; agenda, "Rows labelled 'from current' and 'to current'").
   - Contribution from current is an internal transfer to capital. City programs paying each other under these labels are inter-divisional charges and recoveries.
   - The agenda gives the expected internal-charges line for each year. Confirm those figures.
   - **2022 row 18255 ($1,477,508.20)** is still a question. Bring it with a recommendation.
2. **The Exhibition Place $969,110 pair comes out of revenues and expenses in all eight years** (Henrik, 2026-12-20). The agenda lists the rows. Propose how: as a rule, or as journal entries. Give the reason for the choice, following how the years already handle similar pairs.
3. **Toronto Water and Solid Waste** follow the City's label, to reserves, with a note (Henrik, 2026-12-20). From 2022 on, the City's files leave this money out. Check that every year's page and spreadsheet say so in the same way. Propose the note for the combined table.

**To decide:**

4. **The larger Exhibition Place pair** ($3,773,111 in 2023). The figures by year are in `notes/known-data-problems.md`.
5. **`Cont - Local Boards`**, about $27 million to $30 million a year. 2022 and 2023 use other labels: find them. Decide it together with the **`Trans Fr Parking` rows in programs**, $6.6 million in 2019. List them in every year.
6. **The terms** (agenda, question 4). Henrik wants them settled before the combined table. List each term that the pages and spreadsheets use differently between years. Propose one wording for each, starting from the terms draft and the agreed terms in `CLAUDE.md`.
7. **Anything else that a later year showed should change in an earlier one,** and any check that one year has and another lacks. Look in particular at:
   - rules that one year has and its neighbours lack
   - estimates made differently in different years, such as the debt split and the parking tags remainder
   - notes that one year's spreadsheet has and the others lack, such as the unexplained corporate fees
   - wording corrected in one year that is still wrong in others, such as "developers" for Planning Act money (agenda)

### Part 2: the rules across all years

- Run `compare_rules.py` for each pair of neighbouring years, and for any other pair that helps.
- Make one table of every rule code in any year, with one column per year giving its rows and dollars, or "none".
- For each difference, say whether the City's file explains it (for example, a label that changed or a row that is new), or whether it is a choice that should be the same in every year. Propose a change only for the second kind, with its effect by year.
- Report the result for each code, even when nothing changes.

### Part 3: the plan for building and publishing

Propose the coding briefs: how many, in what order, and what each one changes. Say which can run at the same time and which can't. Cover:

- **Mappings and output:** the proposed changes from Parts 1 and 2, for each year. List the new expected totals.
- **The scripts:** every change that the agenda leaves for this update. Each has its source in the agenda.
  - the "Debt Charges" naming and the two layout points for the published years
  - `WORDING_ONLY`
  - the "Why" heading
  - stopping on a code that a year leaves out but its rows use
  - stopping when a year falls back on the shared words
  - Google's rounding of downloaded figures
  - amounts with fractions of a billionth
  - the Rules sheet for the years that lack it
  - the cbrief-010 wording
- **The pages:** what changes on each year's page. Include the Toronto Hydro dividend on 2021 and 2022, the 2019 72% what-if, and a change list for readers.
- **The spreadsheets:** each year gets a new revision. Propose what its Changes sheet says. The published files stay where they are, and get no new file name.
- **The review:** how a fresh session can review eight years at once without missing one. Say what it recomputes for every year, and what it may sample.
- **Small tools:** `check_page.py --web` skipping secure.toronto.ca, and a tool for rendering PDF pages. Say whether each belongs in this work or comes before it.
- **What comes after:** the combined table. Say what it needs from this update, such as the program names matched across years. Don't plan the table itself.

**Questions for Henrik:** bring them together at the end, each with a recommendation. Send them to the Budgetpedia Agenda session, if one is open. Don't ask again about what is already decided, unless the files show it was decided on wrong facts.

**Deliverable**

- `mappings/{year}.*.proposed.csv` for each year whose mappings would change. Don't create one for a year that doesn't change.
- The Report below, with:
  - Part 1: each item, with figures by year, the evidence and a recommendation
  - Part 2: the table of rules, and the result for each code
  - Part 3: the proposed briefs
  - each year's statement as it is now, and as proposed, in $ millions, side by side. Show the change in each main line and in the surplus.
  - the questions for Henrik
  - what the skill should learn

**Out of scope**

- Changing `scripts/`, `docs/`, `output/`, the skill, `CLAUDE.md`, or the approved mapping files. Use throwaway scripts in the scratch folder to get the proposed totals.
- Anything in `data/`. The published spreadsheets stay as they are.
- The combined table, the dashboard, and the views by structure and by outputs.
- Downloading more documents. Ask first if one is needed.

**Done when**

- Every item in Part 1 has figures by year, the evidence and a recommendation, or the proposed change for an item already decided.
- Every rule code in any year has a result in Part 2.
- Every agenda item marked for this update is placed in a proposed brief, or reported as not needed, with the reason.
- The proposed totals for each year come from a scratch run of the actual rules, and their surplus is reconciled to the published surplus, change by change.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the planner writes the coding briefs.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
