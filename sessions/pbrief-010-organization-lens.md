---
title: Propose the dashboard's Organization lens, 2019 to 2026
status: queued
written: 2026-12-21
depends_on: cbrief-035 (the dashboard's first version)
---

# pbrief-010: Propose the dashboard's Organization lens, 2019 to 2026

## Brief

**Goal:** a table, approved by Henrik, that places every program of every year from 2019 to 2026 in the City's organization. The dashboard's third lens, "Organization", will be built from it in a later coding brief. The Program and Inputs lenses stay as they are.

**Background.** Henrik suggested the lens on 2026-12-21: "Program is a good category because it's a familiar concept. How about adding 'Org' or something like that for a hierarchy of organizational elements?" He then pointed out the legal line it should follow: "There is a core legal distinction between divisions and agencies … Divisions report to the City Manager; agencies are semi-autonomous."

**Decisions already made (Henrik, 2026-12-21)**

- **Four groups at the top:**
  1. **Council and its officers.** Council, the Mayor's Office and the four accountability officers. The City Manager goes here too ("probably includes City manager?").
  2. **Divisions,** grouped under each Deputy City Manager's area (and the Chief Financial Officer's), as each year's administrative structure chart shows them.
  3. **Agencies,** including the Toronto Parking Authority. Its dividend "suggests a degree of autonomy", and the budget books list it among the agencies. **Toronto Public Health goes with the agencies, with an asterisk.** The chart includes it, but its footnote says the Medical Officer of Health reports to the Board of Health.
  4. **Corporate accounts,** "its own beast". They're accounts, not organizations.
- **Toronto Water and Solid Waste Management Services are divisions,** under Infrastructure Services, even though the budget book's net table puts them under "Non levy operation".
- **The City's organization charts show divisions only** (Henrik's memory, confirmed for 2026). Agencies come from a separate list of agencies and boards.
- **Caveat:** "with recent legislation the Mayor is able to fire and appoint executives." The lens needs a note about this.

**Inputs**

- **The administrative structure chart in each budget book.** The search for "Deputy City Manager" finds it on these PDF pages: 2019 p. 35, 2020 p. 35, 2021 p. 36, 2022 p. 35, 2023 p. 32, 2024 p. 34, 2025 p. 39 and 2026 p. 43. Check each one; the search may have found a neighbouring page.
- **The list of agencies in each budget book.** 2020 p. 36 ("Agencies and Corporations": service agencies, community-based boards, a partnered agency, City corporations). 2026 p. 42 lists Council's boards and committees, and 2023 p. 133 and 2025 p. 225 list agencies. Find the list for the other years.
- **The program names of each year,** in `working/{year}.operating-budget.csv`. There are 54 to 60 a year, and 89 different names across the eight years (counted as published, after trimming spaces). Program names that change between years are in `CLAUDE.md` ("Names change").
- **The budget book's net table,** `data/summaries/2026.net.csv` (2026 book pp. 262–263). It groups programs into the budget's own sections. The lens follows the organization, not these sections. Note where the two differ.
- **Bill 3, the Strong Mayors, Building Homes Act, 2022.** The budget books cite it only for the budget process (2023 p. 73, 2024 p. 76). For the mayor's power over appointments, cite the Act itself, from Ontario's e-Laws site. Don't ask the City.

**Questions for Henrik, each with a recommendation**

1. **The City Clerk and City Solicitor (Legal Services).** The 2026 chart says they report to Council for statutory purposes and to the City Manager for administrative purposes. *Recommendation:* put them under Council and its officers, with a note on the dual reporting.
2. **Court Services** reports to the City Manager directly, not through a Deputy City Manager. *Recommendation:* put it under Divisions, in an area called "Reporting to the City Manager".
3. **The arena boards and the community centre boards (AOCCs).** The 2020 list calls them "community-based boards". The budget puts them in its Corporate Accounts section. *Recommendation:* put them under Agencies, as the list does.
4. **The Toronto and Region Conservation Authority** is called a "partnered agency". It's a conservation authority under provincial law, which the City helps fund. *Recommendation:* put it under Agencies, with a note.
5. **The Police Service Board** has a line of its own, separate from the Police Service. *Recommendation:* put both under Agencies, as two programs.
6. **Splitting the agencies by size,** for example at $200 million. *Recommendation:* don't split them. The bars already show the size, and a split would be our invention, not the City's.
7. **When a division moves to another area between years.** *Recommendation:* follow each year's own chart, so a division can change area between years. The trend view matches by program name, so it isn't affected. List every move in the report.
8. **The note on the mayor's powers.** *Recommendation:* one sentence under the lens, with the year the powers began and a citation of the Act. Draft the wording for Henrik's approval.

**Deliverable**

- **`mappings/program-organization.csv`,** with one row per program per year. The columns are:
  - year and program, as published
  - group (one of the four)
  - area (the Deputy City Manager's area, or blank)
  - note (for example, the asterisk for Public Health)
  - reason and source (the file and PDF page)
  - status ("proposed", until Henrik approves)
- **A short summary for Henrik:**
  - each group's programs and its total approved budget for 2026
  - every program whose place changes between years
  - every place where the lens differs from the budget book's sections
- **A draft of the note on the mayor's powers.**
- **A draft coding brief for the lens,** queued and waiting on this approval.

**Out of scope:** any change to the dashboard's code, the exporter or `output/`. City corporations with no line in the detailed budget, such as Toronto Hydro and Toronto Community Housing. The 83 BIA boards, unless one of them has a line.

**Done when:**

- every program in every year has exactly one row, and a script confirms it against `working/`
- every row cites a page that was read, not only found by a search
- the questions above are answered in the Approval section, with the date

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
