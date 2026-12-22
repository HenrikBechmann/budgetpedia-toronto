---
title: Propose the dashboard's "By functions" lens, with a choice of groupings, starting with 2026
status: queued
written: 2026-12-22
depends_on: cbrief-036 (lenses and filters from mapping files), and its review; Henrik's decisions of 2026-12-20, 2026-12-21 and 2026-12-22 below
---

# pbrief-012: Propose the dashboard's "By functions" lens, with a choice of groupings, starting with 2026

## Brief

**Goal:** mapping tables, approved by Henrik, that place every 2026 service in each grouping offered by a new "By functions" lens, and a design for choosing a grouping within a lens. A later coding brief builds it. Earlier years follow once 2026 is approved.

**Decisions already made**

- **The lenses** (Henrik, 2026-12-22): the Program lens stays: "It's so common people would find it useful." The others are named "by inputs", "by org units" and "by functions".
- **"By functions" offers a choice of groupings** (Henrik, 2026-12-22):
  1. **Budgetpedia groupings:** Henrik's domains and groups from the 2021 model (basic services, support services, administration services, corporate accounts; the groups under each are in `notes/2026-12-18-integrated-budget-model.md`).
  2. **City service groupings:** the City's own service list, with parent levels that we add above it, for simpler drilldown.
  3. **MRM groupings,** if something useful is found. MRM is taken to be the Municipal Reference Model of MISA, the Municipal Information Systems Association (Claude's reading, to be confirmed).
- **Assign services, not whole programs** (Henrik, 2026-12-20). Claude proposes a domain and group for each 2026 service, starting from Henrik's 2021 assignments, and Henrik corrects the table.
- **Internal services is a group of its own,** under administration services, as in the 2021 model: "small, but functionally unique" (Henrik, 2026-12-21).
- **Taxonomies must be able to change** (Henrik, 2026-12-21). Each grouping lives in its own mapping file, keyed by code and year, never in code.

**Inputs**

- `working/2026.operating-budget.csv`: 161 services in 60 programs; 23 programs have only one service. Across all eight years there are 218 service names, 108 of them in all eight. The same name doesn't prove the same scope.
- `mappings/codes.programs.csv` and `mappings/program-scope-changes.csv`: the program codes, and the services already known to have moved between units. Services have no codes yet. pbrief-010 left them to a later brief.
- `mappings/lenses.csv` and `mappings/lens-levels.csv`: how lenses are defined now. Read cbrief-036's Report and Review first, since the review may change them.
- `notes/2026-12-18-integrated-budget-model.md` and the public spreadsheet it links: about 17,000 rows of 2021 already assigned to the model's groups. They are Henrik's own work, so they may be used (unlike the original Budgetpedia site's mappings), but for 2026 every assignment needs his approval.
- For the City service groupings' parent levels: look for a grouping the City itself publishes above its services, such as the categories of the services pages on toronto.ca. If one exists, propose it as the starting point, cited by address and the date read. Otherwise propose a short list of our own.
- For MRM: MISA's own pages. Find out whether a service list is published, what it contains, and whether its licence lets us show it. Report only; propose no mapping unless Henrik agrees.

**Questions for Henrik, each with a recommendation**

1. **The labels.** *Recommendation:* "By program", "By inputs", "By org units" and "By functions", in that order, so all four read alike. The internal ids (`structure`, `inputs`, `organization`) stay, so existing addresses keep working.
2. **Choosing a grouping.** *Recommendation:* a second select beside the lens, shown only when the lens has more than one grouping. The address carries it (for example `grouping=budgetpedia`), and Budgetpedia groupings is the default. The groupings are listed in a mapping file, so adding one changes no code.
3. **How the two main groupings differ.** *Recommendation:* the Budgetpedia grouping uses Henrik's domains and groups. The City service grouping keeps the City's service names as the bottom level, and uses the City's own words for the parent levels where the City publishes any. Henrik should say whether that is the difference he means.
4. **Service codes first.** Assignments keyed by name would break at each rename. *Recommendation:* propose `mappings/codes.services.csv` for 2026 in this brief, with a code for each service, the same way as `codes.programs.csv` (a pure rename keeps its code; a change of scope gets a new code, linked to the old one). Extend it to 2019–2025 in the round for earlier years.
5. **Internal charges.** Internal services are partly counted twice in the City's gross total, because much of their cost is charged on to other programs. *Recommendation:* use the same classified rows as the statement, so the totals match, and show inter-divisional charges as their own line, so readers can see the double count.
6. **The financial statements' functions** (Claude's suggestion, 2026-12-22, not chosen). The audited statements group expenses by the province's functions (general government, protection, transportation and so on), which Ontario municipalities share. *Recommendation:* note it as a possible later grouping; nothing in this brief.

**Deliverable** (every file marked `proposed` until Henrik approves it):

- `mappings/codes.services.csv`: a code for each 2026 service, with its program code and published name.
- A list of the lens's groupings (id, label, source, note), in a new mapping file. Don't edit `lenses.csv`: cbrief-038 is adding a column to it. If the design needs a change there, describe it in the Report for the coding brief.
- `mappings/service-functions.budgetpedia.csv` and `mappings/service-functions.city.csv`: service code, year range, the parent levels, `ours` (yes where the placement is our judgement), reason and source.
- The functions lens's levels for `lens-levels.csv`.
- In the Report: the 2026 approved gross expenses, revenues and net for each grouping's top level, checked against the statement's totals; the services whose placement was hardest; and the MRM findings.

**Out of scope:** code; the label changes themselves (the coding brief makes them); years before 2026; activities and commitment items; moving services back between units in trends; deploying.

**Done when:**

- Every 2026 service has a code and one place in each grouping, with a reason, and none is left over.
- Each grouping's totals equal the 2026 statement's totals, row counts and dollars, with the check printed by a script.
- Henrik's decisions on the questions and his corrections are recorded under Approval, with the date.

**Usage:** a medium-sized session (161 services to place twice). Ask Henrik for a `/usage` reading at the start and end. Let a script draft from the 2021 assignments and print summaries; don't read rows one by one.

## Approval

- **Questions 1 to 6** (Henrik, 2026-12-22: "agreed to all"): the recommendations as written. The assignments themselves still need approval when the tables are proposed.

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
