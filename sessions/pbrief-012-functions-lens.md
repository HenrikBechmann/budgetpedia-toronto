---
title: Propose the dashboard's "By functions" lens, with a choice of groupings, starting with 2026
status: done (approved by Henrik, 2026-12-22)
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
- **The tables and decisions 1 to 8** (Henrik, 2026-12-22: "agreed to all, with your change to 6"): the Report's recommendations, with two changes:
  - **Decision 6, changed by the planner's suggestion:** the four corporate programs' "Corporate Accounts" services (S012, S071, S072, S073) don't go into toronto.ca's menu sections. They form their own section, "Corporate accounts (not services)", with one category, "Corporate accounts". This stops the property tax levy giving "Services & Payments" a net of −$5.6 billion. Finance's own services stay in City Government › Budget & Finances and in Property Taxes & Utilities.
  - **"Common services", not "Basic services"** (Henrik): the domain of Mobility, Public commons and Utilities. The code stays BS, because a rename keeps its code.
  The planner made both changes in the mapping files and marked every row `approved (Henrik, 2026-12-22; proposed by pbrief-012)`. `ai-scripts/check_function_groupings.py 2026` still passes for both groupings.

## Report

- **Model and usage:** Claude Opus 5.5. `/usage` at the start: 49% weekly and 72% Fable (Henrik, through the planner). The limits were reset and doubled during the run, so an end reading can't be compared with the start one. Token counts from `ai-scripts/session_usage.py this` are the measure: 2026-12-22 10:10 to 2026-12-22 10:19, working time 9 min; claude-opus-5-5: 34 replies, new input 76, cache written 134,050, cache read 3,227,580, output 54,390; claude-haiku-5-5: 7 replies, new input 16, cache written 32,631, cache read 90,959, output 7,428 (counted before the commit).
- **Produced** (all new files, every row `proposed (pbrief-012, 2026-12-22)`; no existing file changed):
  - `mappings/codes.services.csv`: S001 to S164, one code for each 2026 service, in program code order, with its program code, published name and display name (the five Toronto Public Health names lose their stray "z", from `display-labels.csv`). 161 services come from `working/`. Three are labels that journal entries add on balancing lines ("(2021) SW-, PK- and TW-Program Admin Contribution for Surplus / Deficit", one row each in Solid Waste, Parking Authority and Toronto Water, none in `working/`). They need codes because the lens covers every row of `output/2026.normalized-budget.csv`. Codes are keyed by program code and published name, because names repeat across programs ("Corporate Accounts" four times, "FIFA World Cup" seven times, "Facilities Management" twice).
  - `mappings/lens-groupings.csv`: the lens's two groupings, Budgetpedia (the default) and City. It also names each grouping's lookup file and the key column (`service_code`).
  - `mappings/lens-grouping-levels.csv`: the levels of each grouping, in the shape of `lens-levels.csv` plus a `grouping` column. Budgetpedia: domain, group, program, service, activity, commitment item. City: City section, City category, service, activity, commitment item. The City grouping has no program level, as decided in question 3.
  - `mappings/service-functions.budgetpedia.csv`: each service's domain and group, with Henrik's 2021 codes (BS, SS, AS, CA; MO, UT, PC, ES, HS, HE, CM, PD, PL, IS, CA). The labels are pure renames of the 2021 model's: sentence case, "&" to "and", and "Licencing" to "licensing", as the City spells it.
  - `mappings/service-functions.city.csv`: each service's section and category in toronto.ca's main menu. The source column gives each category's URL, read 2026-12-22.
  - `ai-scripts/check_function_groupings.py YEAR`: checks that every output row gets a service code and that every service has exactly one place in each grouping. It prints each grouping's totals by level and compares them with the statement. It reads proposed mappings as well, and changes nothing.
- **How the Budgetpedia table was drafted.** From Henrik's public 2021 spreadsheet (sheet Data Table, 17,146 rows, read 2026-12-22). In 2021 every service sat in one group, and the groups followed programs (through the model's "consolidated programs"). The draft took, in order: the same service name in the same program (112 services); the same service name in another program, for services that have moved since (4: Urban Forestry, Facilities Management, PMM-Purchasing, PMM-Materials Management); the program's 2021 group (47); none (1, DG Development Review). Seven services were then changed by hand; they are listed below. `ours` is `yes` wherever the placement isn't taken straight from a 2021 service: 50 of 164. Three 2021 program names in the model differ from the City's: "Corporate Accounts" (the model's name for the four corporate programs), "Municipal Licencing & Standards" (a spelling), and "Toronto Police Services Parking Enforcement Unit" (Parking Enforcement, now inside Toronto Police Service).
- **How the City table was drafted.** The City publishes no grouping of its budget services. Its own grouping of services for the public is the toronto.ca main menu (https://www.toronto.ca/globalnav/header/), with five sections: Services & Payments, Community & People, Business & Economy, Explore & Enjoy and City Government. Each has six to ten categories. A sixth menu item, 311 Toronto, has no categories. The "Services & Payments" page alone (https://www.toronto.ca/services-payments/) lists only nine transactional categories, such as tickets, taxes and permits, so it isn't enough by itself. Placing a budget service in a menu category is always our judgement. `ours` is blank only where the category plainly names the service (Elections, Public Health, Parks & Recreation, and so on), and `yes` for the nearest fit: 79 of 164. 30 of the menu's 43 categories are used.
- **2026 totals by top level** ($ millions; revenues negative; "internal charges" are inside the gross expenses and are shown separately because they count some costs twice, as decided in question 5):

  Budgetpedia groupings:

  | Domain | Rows | Revenues | Gross expenses | of which internal charges | Operating net | Internal transfers |
  |---|---:|---:|---:|---:|---:|---:|
  | Basic services | 8,310 | −4,171.4 | 5,566.8 | 113.5 | 1,395.4 | 1,202.2 |
  | Support services | 3,327 | −4,146.2 | 7,858.3 | −41.3 | 3,712.1 | −292.9 |
  | Administration services | 6,319 | −521.4 | 1,566.0 | −41.9 | 1,044.7 | −143.8 |
  | Corporate accounts | 88 | −8,106.3 | 705.0 | −30.6 | −7,401.3 | 483.6 |
  | **Total** | **18,044** | **−16,945.3** | **15,696.2** | **−0.3** | **−1,249.1** | **1,249.1** |

  City service groupings:

  | Section | Rows | Revenues | Gross expenses | of which internal charges | Operating net | Internal transfers |
  |---|---:|---:|---:|---:|---:|---:|
  | Community & People | 3,734 | −4,122.8 | 7,994.0 | 30.1 | 3,871.1 | −297.4 |
  | Services & Payments | 7,678 | −10,389.6 | 4,816.7 | 107.4 | −5,572.9 | 1,616.2 |
  | City Government | 3,714 | −2,030.6 | 1,650.8 | −133.7 | −379.8 | −38.3 |
  | Explore & Enjoy | 2,489 | −397.3 | 1,184.9 | −2.3 | 787.6 | −31.4 |
  | Business & Economy | 429 | −5.0 | 49.9 | −1.7 | 44.9 | −0.0 |
  | **Total** | **18,044** | **−16,945.3** | **15,696.2** | **−0.3** | **−1,249.1** | **1,249.1** |

  The script's check passed for both groupings: revenues (674 rows), expenses (17,014), internal charges (1,316), operating surplus (17,688), net internal transfers (356) and the balance (18,044 rows, −$0.24) equal `output/2026.statement.csv` to the cent. The group-level figures are in the script's output. One thing the totals show: internal charges are near zero for the City as a whole but not within a group. In the Budgetpedia grouping, Internal services carries −$80.0 million, the cost it charges on to other programs, and Utilities carries +$112.1 million.
- **The hardest placements** (gross expenses, 2026):
  1. **FIFA, City Manager Services ($190.0 million):** Budgetpedia: Corporate management, as the 2021 model placed time-limited special initiative offices. Public commons would be the other choice; toronto.ca lists the World Cup under Explore & Enjoy. City grouping: its own toronto.ca category, "FIFA World Cup 2026™ Toronto", along with the near-zero FIFA lines of six other programs. It's the only judgement here larger than 1% of gross expenses.
  2. **Housing Stability Services, Housing Secretariat ($829.7 million):** Human services. The trace from 2021 to 2026 shows it succeeding Social Housing System Management: in Shelter, Support & Housing Administration in 2021 (Human services in the model), then in the Housing Secretariat from 2022, named AF-Social Housing System Management in 2023 ($651 million) and Housing Stability Services from 2024 ($729 million). Tenant Access & Support ($22.4 million, new in 2024) goes with it. The Secretariat's three small housing development and policy services ($13.7 million) keep the program's 2021 place, Corporate management.
  3. **Economic Development and Culture:** Arts Services ($60.7 million) and Museums & Heritage Services ($16.2 million) move to Public commons, beside TO Live, Heritage Toronto and the Zoo. Business Services and Entertainment Industries stay in Planning and development, the program's 2021 place. This is the clearest case for placing services rather than whole programs.
  4. **Ferry Management, Fleet Services ($16.5 million, new in 2026):** Public commons, because in 2021 the island ferries were part of Parks (99 rows of the Parks service). Mobility is the other choice.
  5. **Social Development:** kept whole in Planning and development, as in 2021. Three of its services deliver more than they plan: Community Safety and Wellbeing ($50.7 million, new in 2024), Community Partnership Investment Program ($33.7 million) and Human Services Integration ($32.0 million). Each could go to Human services instead. Together they come to $116.4 million, under 1% of gross expenses.
  6. **Corporate accounts in the City grouping:** Non-Program Taxation Tax Levy goes to Services & Payments › Property Taxes & Utilities, which names property tax. That is why Services & Payments shows an operating net of −$5.6 billion. The other three corporate programs go to City Government › Budget & Finances.
  7. **Toronto Public Library in the City grouping:** toronto.ca's menu has no library category. History, Art & Culture is the nearest.
- **MRM findings** (report only; no mapping proposed). The Municipal Reference Model belongs to MISA/ASIM Canada, the Municipal Information Systems Association, so Claude's reading of the name is confirmed. It is a generic model of municipal programs and services. A 2011 MISA Ontario presentation describes version 2 as about 100 high-level and over 500 detailed services, used by 27 or more Canadian municipalities. The full model ("MRM Reference Model for Canadian Municipalities") is available only to MISA members and other authorized users. So no public licence lets us show it, and it can't be cited in a way readers can check. Sources, from search results of 2026-12-22 (the pages themselves weren't read): https://www.misa-asim.ca/members/group_content_view.asp?group=135372&id=376455 (MISA, "MRM Concepts", a members' page), https://assets.kpmg.com/content/dam/kpmg/nz/pdf/March/mrm-for-local-government-kpmg-nz.pdf (KPMG, naming MISA/ASIM Canada as owner), https://www.slideshare.net/slideshow/mrm-overview-december-2011/11470022 (MRM Overview, December 2011). The City of Montréal's open service catalogue (https://www.donneesquebec.ca/recherche/dataset/vmtl-catalogue-de-services-ville-de-montreal) says it draws on the MRM. It might show the model's top levels in public. *Recommendation:* no MRM grouping unless MISA gives permission. The financial statements' functions (question 6) are the public, shared alternative.
- **For the coding brief:**
  - Add `functions,By functions,functions,4,...` to `lenses.csv`, after cbrief-038's new column. Its groupings come from `lens-groupings.csv`, not a single lookup file.
  - Fold `lens-grouping-levels.csv` into `lens-levels.csv` with a `grouping` column (blank for lenses with one grouping), or keep it separate. Merging is simpler for readers of the files; do it once cbrief-038 is finished.
  - `export_dashboard.py` looks lenses up by program code, and requires a program level right after the lookup levels. The functions lens needs a lookup by service code (the `key` column), with no program level in the City grouping.
  - Where a service name repeats under one parent, show its program after it, for example "FIFA World Cup (Toronto Fire Services)" seven times under the FIFA category.
  - Services have codes for 2026 only. Until 2019–2025 are coded, the lens can show 2026 alone, with no trends, or wait for the earlier years.
  - The address gains `grouping=`, with `budgetpedia` as the default (question 2).
- **Decisions still needed from Henrik** (each with a recommendation):
  1. **The tables.** Approve `codes.services.csv` and the two placement tables, or correct them. *Recommendation:* approve the codes as they are; read the placements with `ours = yes` first (50 Budgetpedia, 79 City).
  2. **FIFA ($190.0 million).** *Recommendation:* Corporate management, as a time-limited special office. The alternative is Public commons.
  3. **Economic Development and Culture.** *Recommendation:* move Arts Services and Museums & Heritage Services to Public commons, as proposed.
  4. **Social Development's three delivery services ($116.4 million).** *Recommendation:* keep them in Planning and development, as in 2021, for now. Revisit if readers find it odd.
  5. **Ferry Management.** *Recommendation:* Public commons, following 2021.
  6. **The City grouping's parent levels.** The toronto.ca menu is a website's menu, not a classification. Its sections mix audiences, for example property tax and water under "Services & Payments". *Recommendation:* use it anyway, as the City's own published words, and say so in a lens note. The alternative is a short list of our own.
  7. **The Budgetpedia levels.** *Recommendation:* domain, group, then the program, as proposed. Leave out the 2021 model's sub-groups ("consolidated programs" such as Parks services or Accountability offices) for now; they could become a third level later.
  8. **Earlier years.** *Recommendation:* code the 2019–2025 services in the next planning brief, linked to the 2026 codes (pure renames keep their code), before the coding brief builds trends for the lens.
- **What the skill should learn** (for a skill that places services in a grouping; `prepare-budget-year` isn't affected):
  - Draft from lineage before judgement. Same service, same program. Then the same service in another program, checked against `program-scope-changes.csv`. Then the program's earlier place. Mark everything after the first step as our judgement.
  - Before falling back to the program, trace a service whose name is new through the years, by name and gross amount. A large service under a new name is often an old one renamed or moved; Housing Stability Services was the 2021 Social Housing System Management.
  - Code services by program code and published name, never by name alone. Names repeat across programs.
  - Include the services that only journal entries add. The lens covers the output, not just `working/`.
  - Check every grouping against the statement with `ai-scripts/check_function_groupings.py`, in rows and dollars, at revenues, expenses, internal charges, surplus, transfers and balance.

## Review

_(only if Henrik asks for one)_
