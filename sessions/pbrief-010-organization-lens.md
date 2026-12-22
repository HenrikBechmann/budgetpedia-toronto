---
title: Propose the dashboard's Organization lens, 2019 to 2026
status: done (approved by Henrik, 2026-12-21, including the regrouping by the summary tables and the note on the mayor's powers); the coding brief is cbrief-036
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
- **Large and small agencies,** as a convenience (Henrik: "we're making taxonomies. In a perfect world users would be able to make their own. If the user can select Agencies as a distinct category, then we can have large agencies and small agencies as a convenience"). The line is drawn by agency, not by budget line. The TTC (Conventional and Wheel-Trans) and Police (the Service and its Board) each count as one agency. The large ones are those over $200 million of gross approved expenses in every year from 2019 to 2026: the TTC, Police, Public Health and the Library. The next largest, the Parking Authority, is at most $172 million (2020). Membership is fixed for all years, and the rule is stated in the dashboard.
- **An agency level** between the size group and the program, so that the TTC's two lines and Police's two lines each sit under one agency.
- **Codes, not names** (Henrik's suggestion of a common dictionary). Every program gets a code that means "the same thing over time". A pure rename keeps its code. A reorganization gets a new code, linked to the one it came from. Our own classifications are keyed by code and year, never by name. This brief does the program level only; services, activities, categories and sub-categories come in later briefs.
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
6. **When a division moves to another area between years.** *Recommendation:* follow each year's own chart, so a division can change area between years. The trend view matches by program name, so it isn't affected. List every move in the report.
7. **The note on the mayor's powers.** *Recommendation:* one sentence under the lens, with the year the powers began and a citation of the Act. Draft the wording for Henrik's approval.

**Deliverable**

- **`mappings/codes.programs.csv`,** the program level of the dictionary, with one row per code and published name: code (P001 and on), published name, years used, name to show, change (same, pure rename, reorganization), the code it came from, reason and source, status.
- **`mappings/program-organization.csv`,** with one row per program per year. The columns are:
  - year, program code, and program as published
  - group (one of the four), size group for agencies, and agency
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

**Out of scope:** the other levels of the dictionary. Any change to the dashboard's code, the exporter or `output/`. City corporations with no line in the detailed budget, such as Toronto Hydro and Toronto Community Housing. The 83 BIA boards, unless one of them has a line.

**Done when:**

- every program in every year has exactly one row, and a script confirms it against `working/`
- every row cites a page that was read, not only found by a search
- the questions above are answered in the Approval section, with the date

## Approval

Henrik, 2026-12-21:

- **The groups:** Council and its officers, including the City Manager; Divisions, by Deputy City Manager area; Agencies, with the Parking Authority, and Public Health with an asterisk; Corporate accounts, "its own beast". Large and small agencies are a convenience inside Agencies.
- **The rule for codes:** codes follow units, not names, and moves of services are listed separately ("yea"). "Unit" is the word for what a program code stands for.
- **City Manager Services** stays with Council and its officers.
- **Financial Operations and Control (2025)** is the Office of the Controller renamed, "probably with revised responsibilities". It keeps the Controller's code, P36. Purchasing's move to the CFO's office stays in the scope changes list.
- **Court Services in 2026** goes with the Clerk and City Solicitor, as the 2026 chart draws it (2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf p. 43). Henrik first wondered whether it was a police service. It isn't: its services are court case management, default fine collection, and provincial offences and tribunal dispute resolution, the City's Provincial Offences courts. He agreed ("ok"). From 2019 to 2025 it stays under the Community and Social Services Deputy City Manager, as those years' charts show.
- **Questions 1 to 5:** as recommended ("yes").
- **Still open:** the wording of the note on the mayor's powers (question 7). Question 6 (follow each year's chart) is applied as recommended.
- **On the Municipal Reference Model:** "conceptually sound".

The four mapping files are marked approved.

## Report

- **Model and usage:** Claude Opus 5.5, run in the session that wrote the brief, on 2026-12-21. No `/usage` reading was taken.
- **Produced** (approved by Henrik on 2026-12-21, see Approval; nothing reads them yet):
  - `mappings/codes.programs.csv`: 62 program codes (P00 to P61) for the 89 published names. (The first draft had 63; Financial Operations and Control was folded into the Controller's code at approval, and the codes after it moved down by one.) P00 is the 2021 filler rows (program "0", 3,689 rows, no amount).
  - `mappings/codes.org-areas.csv`: 15 area codes:
    - the Deputy City Manager areas, with links where an area split (A02 into A05 and A06 in 2024; A01 into A07 and A08 in 2026)
    - "Reporting to the City Manager"
    - four areas inside Council and its officers
    - our two agency size groups
  - `mappings/program-organization.csv`: 469 rows, one for each program in each year. A check against `working/` found no program missing and no extra one.
  - `mappings/program-scope-changes.csv`: 11 services that moved from one program code to another, found by matching service names between years. Amounts aren't stored (Henrik, 2026-12-21: "Might be better to make the amount a lookup"). Four "FIFA World Cup" lines were dropped, because that service name is used in several programs at once. The first draft had 22 rows; the 11 that moved from the Controller to Financial Operations and Control went when that became a rename.
  - `ai-scripts/pdf_page_image.js`: saves PDF pages as images through macOS's PDF reader. The charts' text comes out flattened, which loses the columns.
- **Corrections to the brief:**
  - **Court Services** sits under the Community and Social Services Deputy City Manager from 2019 to 2025. In 2026 it's drawn beside Legal Services. It was first placed under "Reporting to the City Manager" for 2026, then with the Clerk and City Solicitor at approval.
  - **Codes follow the City's units, not names.** Scope changes often happen without a name change: social housing moved from Shelter, Support & Housing Administration to the Housing Secretariat in 2022, and both kept their names. So a new code is given only when a unit is created, split or merged (P12 and P19). Renames keep the code, and every move of services goes in the scope changes list. Question 6's "matches by program name" becomes "by program code".
  - **Fire Services** moved from Infrastructure and Development Services to Community and Social Services in the 2023 chart.
- **2026 gross expenses by group,** as published in the detailed budget, before our adjustments. These are a lookup from `working/`, not stored:
  - Divisions: $9,435.8M
  - Agencies: $5,732.3M (large $5,339.0M, other $393.3M)
  - Corporate accounts: $2,457.6M
  - Council and its officers: $517.8M (City Manager $274.6M, Clerk and City Solicitor with Court Services $190.8M, Council and the Mayor $36.7M, accountability officers $15.7M)
  - Total: $18,143.5M. Court Services ($42.0M) moved from Divisions to Council and its officers at approval.
- **Decisions still needed from Henrik:** none. The note on the mayor's powers was approved later the same day (see below).
- **Not done:**
  - Only the 2020 agencies list (p. 36) was read for the agencies, and every agency in the detailed budget is on it. The other years' lists weren't checked.
  - The coding brief was written later the same day: cbrief-036, waiting.
- **What the skill should learn** (for a later dictionary skill):
  - A code means the same unit over time.
  - Name changes and scope changes are separate facts, recorded separately.
  - Mapping files hold judgements, never amounts; amounts are looked up from the data.
  - "Unit" is the word for a division, agency or office that a program code stands for (Henrik, 2026-12-21: "'units' is a good term").
  - **A service can cross units.** Henrik (2026-12-21): the City's "service" level was first meant as a matrix across programs, so that a service such as children's services could take in education, health and parks. The City couldn't agree on a list, and the bookkeeping was heavy. He recalls a Municipal Reference Model built along those lines, which most who tried it found too complicated. The detailed budget has one case: "FIFA World Cup" is a service in seven programs in 2025 and 2026 (Parks, Social Development, Emergency Management, Fire, Paramedics, Police and the TTC), and City Manager Services has a FIFA service of its own. So service codes in the dictionary should stand on their own, not inside a program code, so that one service code can appear under several units. That keeps a later Services lens possible. It is still a strict tree within that lens and year, because each row has one service.

### Regrouped by the City's summary tables (2026-12-21, later the same day)

- **Henrik:** "most of the org questions can be answered by the summary spreadsheet groupings, and that's what's most familiar inside City hall I think", "But I think we should take some leeway to get a clean result". He liked the top level (City operations, Agencies, Corporate accounts), then approved the regrouping, the note on the mayor's powers, and year ranges with the check in `scripts/` ("yes to all three, go ahead").
- **Source:** each budget book's table of net expenditures by program (Appendix 1.1.1; 2019: Appendix 1.5.1), listed with PDF pages in `mappings/organization-sources.csv`. Its sections are the areas: the Deputy City Manager areas, (Internal) Corporate Services, Finance and Treasury, City Manager, Other City Programs, Accountability Offices, then Agencies, Corporate Accounts and a separate Non Levy Operation section.
- **Changes to the area codes:** A03 is named "Internal Corporate Services" for 2019–22 and "Corporate Services" from 2023 (a rename, one code). A14 "Other City Programs" (Clerk, Legal, Mayor, Council, and Court Services in 2026) replaces A10 and A12. Toronto Cyber Security moves to A03, as in the tables. A09, A10 and A12 are withdrawn, kept so they aren't reused. The groups "Divisions" and "Council and its officers" become "City operations".
- **Our own placements,** marked `our_placement = yes`, each with a note: Toronto Water and Solid Waste stay in their Deputy City Manager's area, and the Parking Authority with the agencies, rather than in Non Levy (the rate-supported filter will give that view); the Arena Boards and the Association of Community Centres stay with the agencies from 2023, when the tables move them to Corporate Accounts; the Toronto Atmospheric Fund is placed with the agencies in 2020–23, before the tables list it. Public Health is under Agencies in every table, so the asterisk is now only about the org chart.
- **Files:** `program-organization.csv` now has one row per code and year range (94 rows for 469 program-years), and the program column lists the unit's names over the range. `lens-notes.csv` holds the approved note on the mayor's powers. `scripts/check_organization.py` replaces the scratch generator's check and runs on every dashboard build.
- **The Funding filter (2026-12-21, approved by Henrik the same day):** Henrik asked for a way to show rate-supported programs ("councillors are going to want to see rate supported somehow"), as a filter rather than a lens. `mappings/filters.csv` defines the filter, and `mappings/program-filters.csv` marks Solid Waste (P44), the Parking Authority (P51) and Toronto Water (P58) as rate-supported in every year from 2019 to 2026. The source is the "Non Levy Operation" section of every year's summary table. The City's own term is in Council's 2019 items EX2.2 to EX2.4 ("2019 Rate Supported Budgets") and in the 2024 budget book, p. 95 ("Tax and Rate Supported Operating budget"). The notes under the table (2023 p. 99, 2024 p. 105, 2025 p. 103, 2026 p. 263) say what the three's net amounts are. The filter's note says only what the files show. `check_organization.py` checks both files, which would report a filter that is still proposed.

## Review

_(only if Henrik asks for one)_
