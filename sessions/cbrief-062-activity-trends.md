---
title: Trends that follow activities, and services that change programs
status: built 2026-12-26, waiting for review
written: 2026-12-26
written_at: 04aa3ef
depends_on: pbrief-019 (activity codes and its seven answers, approved 2026-12-25)
---

# cbrief-062: Trends that follow activities, and services that change programs

## Brief

**Goal:** a trend by activity is a chart that follows each activity's code across renames, as programs, services and categories already do. From the service level down, a trend follows the service to whichever program holds it. The all-years table has the activity codes too.

**Inputs:**

- `mappings/codes.activities.csv` (293 approved rows) and `ai-scripts/check_codes.py`
- pbrief-019's Report: the seven questions and "Trend notes to add"
- `scripts/export_dashboard.py`, `scripts/export_all_years.py`, `docs/2019-2026-all-years-table.md`
- `web/dashboard/src/`: `model.ts`, `Trend.tsx`, `moves.ts`, `data.ts`, `about.md`

**Approval:**

- The codes and the seven answers: Henrik, 2026-12-25 (pbrief-019, Approval).
- The wording of 15 trend notes, and AC215 on the note `city-planning-2026`: Henrik, 2026-12-26, in the planner session: "I agree with all your recommendations. proceed with everything, then deploy". pbrief-019's Approval records what changed from its drafts.

**What to build:**

1. **Codes in the year files.** Each row of a service in `codes.activities.csv` gets its activity code. Rows of other services have none.
2. **A line for each activity code.** A renamed activity stays one line, and the table gives its earlier names. AC000 ("Not assigned") is never a line, so the lines have a gap in those years. Its money stays in the total. Placeholder codes with $0 only never show.
3. **A trend follows a service across programs.** For a selection at a service or below it, the levels above the service don't limit the trend. Where the service was in more than one program, the page and the citation name each one with its years. Two programs in one year are added together.
4. **The 15 notes,** in `mappings/trend-notes.csv`.
5. **`activity_code` in the all-years table,** as a new last column but one, before `produced_on`. It is empty for services with no activity codes. The guide explains it.
6. **The About text** says that activities are matched.

**Output:** the files above, rebuilt data files, and the zip.

**Checks:**

- `check_codes.py` passes at all four levels, approved rows only.
- Every row of a covered service has an activity code, and no other row does. For each covered service and year, the amounts by code add up to the service's total.
- For each of the 13 services in more than one program, its trend's total in each year equals the total of all rows with its service code in `output/`, whichever program is selected.
- For every other selection, the trend's totals are the same as before this change.
- `export_all_years.py` passes all its checks, and every other column of the table is unchanged.
- The four `.mjs` checks pass.

**Out of scope:** commitment items; codes for services with fewer than two named activities; Compare's matching of rows; any change to an approved code.

**Done when:** the checks pass, and the pages have been seen at computer and phone sizes.

## Report

Built in the planner session, 2026-12-26 (Claude Opus 5.6), together with cbrief-063, as version 1.6.0.

**What was done:** the six items as the brief lists them. The guide in `docs/2019-2026-all-years-table.md` also gives the new size of the table (about 63 MB) and the number of notes (43).

**Checks:**

| Check | Result |
|---|---|
| `check_codes.py`, four levels | Passes in all years |
| Every row of a covered service has an activity code, and the amounts by code add up to the service's total | Passes. `export_dashboard.py` and `export_all_years.py` each check it |
| The 13 services in more than one program: the trend's total in each year against all rows with the service code | 105 selections, compared with the all-years table on restated expenses. No year differs |
| Every other selection: the trend's totals as before | **Not met under By org units:** see the next paragraph. Above the service level nothing changed |
| `export_all_years.py` | Passes. Against the old zip, 151,417 rows, and no difference in any other column |
| The `.mjs` checks | All pass. The brief says four, but there are three: `check_support`, `check_all_money` and `check_staffing` |
| Seen in a browser | Yes: see cbrief-063's Report |

**Changes beyond the brief's check.** Under By org units, 530 selections of other services, or of something inside them, now have figures in more years. The old trend looked for the service under the same area, so it stopped where an area had been renamed or reorganized. Item 3 of the brief ("the levels above the service don't limit the trend") does this too, but the brief's check didn't foresee it. The page says "The service is followed through every year, wherever that year's structure places it."

**Wording that Henrik hasn't approved one by one:** the sentence just quoted; "This trend follows the service from one program to another: …"; "This service was in more than one program: … The figures for 2022 add them together."; the About text on activities; and the guide's changes.

## Review

_(added by a fresh session)_
