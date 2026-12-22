---
title: The dashboard's Organization lens, lenses and filters from data, and trends by organization
status: waiting (on two things: Henrik has finished trying the dashboard; cbrief-035 is reviewed in a fresh session)
written: 2026-12-21
written_at: f7af57a
depends_on: pbrief-010 (the Organization lens, approved by Henrik 2026-12-21); cbrief-035 (the dashboard's first version)
---

# cbrief-036: The dashboard's Organization lens, lenses and filters from data, and trends by organization

## Brief

**Goal:** the dashboard gets a third lens, "Organization", and a first filter, "Funding" (tax-supported or rate-supported). Both are built from the mapping files, not written into the code, so that a lens or filter can be changed or added by editing a mapping file (Henrik, 2026-12-21: "As a design principle, taxonomies need to be able to change"). The trend view can follow the Organization lens, both as each year published it and regrouped into the 2026 structure.

**Inputs:**
- The approved Organization lens (pbrief-010):
  - `mappings/codes.programs.csv`: one code per unit, all years; renames keep the code.
  - `mappings/codes.org-areas.csv`: the areas, with their names by year; withdrawn codes are kept, so they aren't reused.
  - `mappings/program-organization.csv`: group, area and agency for each program code, by year range. Rows with `our_placement = yes` are our own placement, not the City's, and each has a note.
  - `mappings/lens-notes.csv`: the note on the mayor's powers, shown with the lens and on P10 (City Manager).
  - `mappings/organization-sources.csv`: each year's summary table, by file and PDF page.
- The Funding filter (approved by Henrik, 2026-12-21):
  - `mappings/filters.csv` defines filters and their values, one of them the default.
  - `mappings/program-filters.csv` gives program codes their values by year range.
  - `scripts/check_organization.py` checks all of these files against `working/`. It reports a filter that is still proposed, and the dashboard must leave such a filter out.
- The dashboard as cbrief-035 and the changes after it left it: `scripts/export_dashboard.py` and `web/dashboard/src/`. The lenses are currently a fixed pair, `type Lens = 'inputs' | 'structure'` in `model.ts`, and `url.ts` and `App.tsx` treat "the other lens" as whichever one isn't the current one.

**Approval:** the lens, its placements and its note, Henrik, 2026-12-21 (pbrief-010, Approval and "Regrouped by the City's summary tables"). Filters as a general mechanism, with tax- or rate-supported as the first one, Henrik, 2026-12-21 ("filters as a general mechanism is good imo"). The Funding filter itself (`filters.csv` and `program-filters.csv`), Henrik, 2026-12-21.

**Output:**

1. **The exporter** (`scripts/export_dashboard.py`):
   - Every row carries its program code, looked up by year and published name. It stops if a row has none (the check script already guarantees there is one).
   - It writes a lens file: for each lens other than the City's own two, the levels, their names, the tree for each year (group, area, agency, program code), the notes, and the asterisks for our own placements, with their notes. It also writes the approved filters and their values by code and year. Lenses and filters come from the mapping files, and nothing about them is written in the code.
   - The lens file records which version of the mapping files it was built from: the date of the last commit that changed each file, as "Groupings as of …". The citation and the downloads show it.
2. **Lenses from data** (`web/dashboard/src/`):
   - A list of lenses replaces the fixed pair. Each lens is either a list of columns (Inputs, Program) or a lookup by program code (Organization) followed by columns (service, activity, commitment item).
   - The toggles on both sides are built from the list. On the right, the default is the first lens that isn't the left one.
   - Addresses already shared (`left=`, `right=`) must still open the same view.
   - Each lens is a strict tree within one year: every row has one place.
3. **The Organization lens:**
   - Its levels are group, area, agency, program, service, activity and commitment item. Ragged edges, as the other lenses already have: a level with only one item is skipped, so an agency with one program doesn't add a step.
   - An asterisk marks a program placed by us (`our_placement = yes`). Its note shows on hover and in the panel.
   - The note on the mayor's powers shows below the lens's tree, and on the City Manager's panel.
   - It works on both sides, in compare mode, and in the citation and downloads.
4. **Filters:**
   - One at a time, chosen above both panels: "All", or one of a filter's values. A filter applies to the rows before anything else, on both sides and in every mode.
   - The filter's name shows in the panel title, at the root of the tree, in the trail, the address, the download file names and the citation. For example: "Rate-supported programs, 2026: expenses by type".
   - Branches the filter empties are hidden, not shown at $0.
   - The filter's note (from `filters.csv`) shows beside the figures when the filter is on.
5. **Trends by organization:**
   - With the Organization lens on the left, the trend shows the selected node's children year by year, from 2019 to 2026. Charts go down to the areas. Below them, a table, as the Inputs lens has now.
   - Two choices:
     - **As published:** each year's figures under that year's own placement. An area that didn't exist yet is blank in those years.
     - **In the 2026 structure:** each year's figures under the 2026 placement of their program code (back-classified by code). A code with no 2026 placement (P13 in 2019, later split into P12 and P19) goes under its own line, "Not in the 2026 structure", named in the note.
   - The note under the chart says which choice is on, and that back-classifying works by unit: services that moved between units (`mappings/program-scope-changes.csv`) are not moved back.

**Checks:**
- **Exporter:** for every year, the rows under each lens add up to the statement's lines, to the cent, and the row counts are unchanged. For every year and filter, the rows under its values add up to the year's total, with none counted twice and none left out. The rate-supported rows of each year equal the rows of P44, P51 and P58 in `output/{year}.normalized-budget.csv`. Each check stops the export if it fails.
- **In the browser:**
  - Each lens's tree adds up, on both sides, for 2019 and for 2026.
  - The address keeps the lens and the filter. Back restores them, and an address from cbrief-035 still opens.
  - With the filter on, the title, the trail, the CSV file name and the citation all name it.
  - The trend in the 2026 structure gives the same total each year as the trend as published.
- **Flexibility, tested on copies, never on the files in `mappings/`:**
  - Move one program to another area in a copy of `program-organization.csv` and rebuild. The dashboard follows, with no change to the code.
  - Add a made-up 2027 area to a copy of `codes.org-areas.csv`. `check_organization.py` refuses it, because there is no 2027 data.
  - Report both results. The 2027 reorganization is the first real test.

**Out of scope:**
- Moving services back between units in trends (a later brief; each move in `program-scope-changes.csv` is a judgement).
- More than one filter at a time.
- Lenses made by users.
- Sub-totals of picked lines, the search for where a label appears, and the function lens. These are on the agenda.
- Codes below the program level.
- Dark mode and phones.
- Deploying.

**Done when:**
- `scripts/export_dashboard.py` runs with every check passing.
- `npm run build`, `npx tsc --noEmit -p .` and `npx oxlint src` succeed with no new warnings.
- The browser checks above hold.
- The Report lists the decisions made without asking, every wording shown to readers (all of it needs Henrik's approval), and the results of the flexibility tests.

## Report

_(added by the session that runs it)_

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
