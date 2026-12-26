---
title: Trends that follow activities, and services that change programs
status: done, reviewed 2026-12-26: passes, with findings on the notes' wording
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

**Corrected after the review.** The 530 came from a comparison of a smaller set of selections. The review's count is the better one: 2,431, counting each selection in each year shown, or 839 different paths. Under By program and the City groupings, 137 selections in 19 activities also have figures in more years, because renamed activities are now followed, as the brief intends.

**For the skill:** read a note's words on every page where it shows, not only on the one it was written for.

**Wording that Henrik hasn't approved one by one** (Henrik approved all of it afterwards, 2026-12-26: "the wording is fine, deploy when the review passes"): the sentence just quoted; "This trend follows the service from one program to another: …"; "This service was in more than one program: … The figures for 2022 add them together."; the About text on activities; and the guide's changes.

## Review

Reviewed 2026-12-26 (Claude Opus 5.6), in a fresh session, on 27d7417 beside 04aa3ef, together with cbrief-063. The figures were recomputed with code of the review's own. Nothing outside the two Review sections was changed.

**It passes, with findings.** No wrong figure was found, and nothing has to stop the deploy. Two notes say something that isn't quite right (findings 1 and 2). It's best to correct them first, once Henrik approves the words.

**Checked:**

- **The zip:** 151,417 rows. The only new column is `activity_code`, on 121,625 rows of 75 services, and each code matches the mapping for its year, service and name. No other column differs from the old zip, except `produced_on`.
- **Trends:** the totals of every service and every coded activity, for expenses and revenues, with each year as the year shown, under By program, both organization views and the City service groupings, against sums from the zip. All match, and so do the programs named with their years. The 13 services in more than one program are confirmed. Above the service level nothing changed, and no trend lost a year.
- **Names that open something:** a sample of 4,724, and none leads nowhere. In the same sample, each trend's lines add up to its total, except for the rows without an activity that the notes on 311 and corporate financial strategies explain.
- **The 15 notes,** every amount, year, name and code, and the two PDF pages; the About text, the guide and the changelog.
- **The existing checks:** all pass, with the type check.

**Not checked:** nothing was opened in a browser.

### Findings

1. **Medium: the shelter note says more than its source.** `mappings/trend-notes.csv:35` says that the budget note puts the "temporary shelter sites" at $281.3 million. Page 12 gives that amount for all of Shelter's COVID-19 costs in 2021: the sites, "provincial rent freeze legislation; as well as enhanced services for mental health, counselling, community safety and security". Page 7 agrees. Suggested: "We think that it is mostly the cost of the pandemic, above all temporary shelter sites: the City's budget note puts Shelter's pandemic costs for 2021 at $281.3 million."
2. **Medium: some notes say "this service" or "this activity" on pages where that is something else.** A note shows wherever one of its codes is the selection or one of its lines (`codeNotes`, `Trend.tsx:746`). So `equity-2020` (line 30) says "It was moved into this service" on the trend of the 2019 service itself, where it's wrong, and on the City Manager's Office as a whole. `financial-reporting-2024` (line 42) says "merged into this one" on the activities that ended. `financial-strategies-2021` (37), `311-activities-2021` (33), `shelter-sites-2021` (35) and `festivals-2021` (40) have the same fault one level up. Suggested: name the service or activity in each, such as "In 2020 it was moved into the service now called People & Equity."
3. **Low: `311-activities-2021` (line 33) says that the activities "have a gap that year".** That is true of 311 Service Delivery only. The other three start in 2022.
4. **Low: the shelter note's amounts aren't the ones in the chart beside it.** The note has $284.0 and $571.6 million, as published. The chart has $276.2 and $564.2 million, once recoveries are taken off. Suggested: add "as published", as other notes do.
5. **Low: the Report's 530 can't be reproduced, and it isn't the whole change.** Counting each selection in each year shown, this review finds 2,431 under By org units with figures in more years (839 different paths). Under By program and the City groupings, 137 selections in 19 activities also gained years, because renamed activities are now followed. That is the brief's purpose, but the Report should say it, and how it counted.
6. **Low, and not new: one activity still stops in 2023.** `Financial and employment benefits administration` (S132) ends in a hidden space until 2023, and its service has no activity codes. The dashboard doesn't normally offer that level, so only a hand-made address shows it.
7. **Low: the Report doesn't say what the skill should learn** (README, rule 4). One candidate: check a note's words on every page where it shows, not only on the one it was written for.

Henrik still has to approve the wording that the Report lists.
