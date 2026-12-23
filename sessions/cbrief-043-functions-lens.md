---
title: The "By functions" lens in the dashboard, with its two groupings, 2019 to 2026, before the deploy
status: done (approved by Henrik 2026-12-22; run 2026-12-22; clicked through in the Workboxes gap; wording and answers approved by Henrik 2026-12-22; the built copy is stale until the planner rebuilds after the hold)
written: 2026-12-22
depends_on: pbrief-012 (approved 2026-12-22); pbrief-015 (placements approved 2026-12-22); cbrief-042 (runs first, in the same files)
---

# cbrief-043: The "By functions" lens

## Brief

**Goal:** a fourth lens in the dashboard, "By functions", with a choice of two groupings: Budgetpedia groupings and City service groupings. It covers every year from 2019 to 2026. The mapping work is done and approved. This brief builds it, before the deploy (Henrik, 2026-12-22). It runs after cbrief-042, which changes the same files. One fresh review then covers both briefs. This brief doesn't deploy.

**Inputs**

- `sessions/pbrief-012-functions-lens.md`, the Brief, the Approval and the Report: questions 1 to 6 and decisions 1 to 8 as approved, including the section of its own for the corporate accounts ("Corporate accounts (not services)") and the domain "Common services". Follow them. Don't re-decide them.
- `sessions/pbrief-015-functions-lens-2019-2025.md`: the Approval (questions A to D) and the Report.
- `mappings/lens-groupings.csv`, `lens-grouping-levels.csv`, `service-functions.budgetpedia.csv`, `service-functions.city.csv` and `codes.services.csv`. All are approved.
- `mappings/lenses.csv`, `lens-levels.csv` and `lens-notes.csv`: how the three lenses are defined now.
- `ai-scripts/check_function_groupings.py`, with `--approved-only`.
- `scripts/export_dashboard.py` and `web/dashboard/src/` (`App.tsx`, `model.ts`, `url.ts`, `Outliner.tsx`, `Panel.tsx`, `Trend.tsx`, `Metrics.tsx`, `about.md` and the rest), as cbrief-042 leaves them. Read cbrief-042's Report first.
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`, 2019 to 2026.

**Approval:** Henrik asked for this brief on 2026-12-22 ("agreed, write the By functions coding brief"), to run before the deploy, after cbrief-042. Approved by Henrik on 2026-12-22 ("agreed, cbrief-043 approved"). New wording shown to readers goes to Henrik in the Report.

**Output**

1. **The lens in `lenses.csv`:** a new row for `functions`, labelled "By functions", with `in_sentence` "functions" and order 4. This is a new row only, and the other rows and the columns stay as they are. Its levels come from `lens-grouping-levels.csv` for each grouping, keyed by service code and year. If `lenses.csv` needs a new column to point at the groupings, propose it in the Report before adding it, because others read `mappings/`.
2. **The two renamed City categories** (pbrief-015, question D, approved): in `service-functions.city.csv`, "Recycling, Organics & Garbage" becomes "Garbage, Organics & Recycling" (6 services), and "Property Taxes & Utilities" becomes "Taxes & Utilities" (4 services). Each source becomes the current address (`/services-payments/taxes-and-utilities/` for the second), read on the day. Change only those cells. Each changed row's status says so, such as `approved (Henrik, 2026-12-22; proposed by pbrief-012; category renamed to toronto.ca's current name, pbrief-015 question D)`.
3. **`export_dashboard.py`** reads the groupings by service code and year. It refuses any row that isn't approved, and any output row with no service code or with no place, as it does for the Organization lens. No amount in the files of each year changes, apart from the added placements.
4. **Choosing a grouping** (pbrief-012, question 2):
   - A second select, "Grouping", appears beside the lens only when the lens has more than one grouping. Budgetpedia groupings is the default.
   - The address carries the choice (for example `grouping=city`), for each side wherever the lens can be chosen. That means Select, and Break down in Compare.
   - Existing addresses keep working unchanged.
   - Adding a grouping to `lens-groupings.csv` must need no code.
5. **The levels:**
   - Budgetpedia: domain › group › program › service › activity › commitment item.
   - City: City section › City category › service › activity › commitment item.
   - The outliner's existing rules apply: a level with a single item is skipped, and so is activity where a service has none named.
   - Under Budgetpedia, a program shows only its services in that group.
6. **Our own placements** (`ours` = yes) are marked as in the Organization lens, with the reason on hover or in the notes. Approved trend notes for service codes show as they do now.
7. **Trends:**
   - Lines follow the codes. A grouping places each code the same way in every year, so "As published" and "In the 2026 structure" would give the same lines. Hide that choice under this lens, or say once why it makes no difference.
   - Services that ended before 2026 sit in their approved places, so a group's line runs through all eight years.
8. **Staffing measures (cbrief-042):**
   - Under this lens they show at the root.
   - Below the root, they show only where a node holds whole programs, meaning every service of each program in that year.
   - Elsewhere, the one line that cbrief-042 shows says why.
   - Report how often a node holds whole programs, by grouping.
9. **Internal charges** (pbrief-012, question 5, approved: show inter-divisional charges so readers can see the double count):
   - Count rows exactly as the other lenses do, so that every total matches.
   - Where the dashboard already shows internal charges as their own figure, do the same under this lens.
   - Where it doesn't, propose in the Report how to show them, for Henrik. Don't build a new display without his approval.
10. **About:** a short section, "By functions", for Henrik's approval in the Report. It covers:
    - the two groupings and their sources: Henrik's 2021 model, and toronto.ca's main menu as read on 2026-12-22, used for every year;
    - that the corporate accounts are a section of their own, not services;
    - that the placements are by service, and that our own judgements are marked;
    - that the services of earlier years take the place of their successor, or our own place with a reason.
    
    Also propose a lens note for `lens-notes.csv`, marked `proposed`, if the lens needs one. The weak points get one line on the City grouping using today's menu for past years.
11. **Rebuild without deploying:** `export_dashboard.py`, then the dashboard build.

**Checks**

- `check_function_groupings.py --approved-only` passes for 2019 to 2026, for both groupings.
- At the top level of each grouping, the dashboard's figures match the check's totals for 2019, 2022 and 2026: gross expenses, revenues and net, in dollars of each year and in 2026 dollars.
- Every lens's root total is unchanged in every year, and no amount in the year files changed.
- `lenses.csv` and `service-functions.city.csv` changed only as items 1 and 2 say. Check this by parsing the files before and after.
- `check_organization.py` and `export_dashboard.py` pass. `tsc` gives no errors on both configs, and oxlint stays at its baseline.
- Addresses: every link the build writes under this lens goes there and back unchanged, and old links open as before.
- Click through with the planner's OK first, one page at a time. Never use ports 8080 or 5182, and close what you start by its process id. Check:
  - both groupings in One panel, Compare and Trend;
  - the Grouping select appearing and disappearing;
  - the corporate accounts' section;
  - a service that ended before 2026, such as S165 under 311;
  - staffing measures at the root and below it;
  - the narrowest layout.

**Out of scope:**
- MRM and the financial statements' functions (pbrief-012, question 6);
- activities across years;
- changes to placements (stop and report any that look wrong);
- the front page;
- deploying.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; the built copy is current; and the new wording is in the Report for Henrik.

**Usage:** medium to large. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Let scripts do the arithmetic and print summaries. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push: the planner pushes. When finished, message the planner (the session named "Budgetpedia agenda for Tuesday December 22 (2)") with the commits, the wording for Henrik and any questions.

## Report

Run on 2026-12-22 by Claude Opus 5.5 (Claude Code). Commits: 9466447 (mappings), 2cd187c (code), fe8bbbd (this Report, first version), a6d5620 (`lenses.json`), then the narrow-layout fix and this Report's last version; see the end. The build and the click-through ran in the Workboxes gap (15:23 to 15:26 EST), with the preview on port 5191 and a headless Chromium, both closed by 15:26. Everything is done and checked. Not pushed, not deployed.

**Usage:** start reading 57% weekly, 84% Fable; end reading 58% weekly, 85% Fable, both resetting Sunday, December 27 at 12:00 AM (from Henrik's panel, via the planner). The run took about 1% of each.

### What was done, item by item

1. **`lenses.csv`:** one new row, `functions`, "By functions", order 4, with no lookup file. Its status is "approved (Henrik, 2026-12-22: pbrief-012, pbrief-015 and cbrief-043 item 1)". No new column was needed. The exporter finds a lens's groupings in `lens-groupings.csv`, which pbrief-012 added. Parsing both versions shows the earlier rows are unchanged.
2. **`service-functions.city.csv`:** the two categories are renamed, in 10 rows:
   - S120 to S125 become "Garbage, Organics & Recycling";
   - S096 to S099 become "Taxes & Utilities", with the source "toronto.ca main menu, read 2026-12-22: https://www.toronto.ca/services-payments/taxes-and-utilities/".

   The garbage rows keep their address, because the menu still links `/services-payments/recycling-organics-garbage/`. Parsing shows that no other cell changed. The 10 statuses read "approved (Henrik, 2026-12-22; 2026 placement proposed by pbrief-012, years widened by pbrief-015; category renamed to toronto.ca's current name, pbrief-015 question D)". That is longer than the brief's example: it keeps the earlier history, as pbrief-015 asked.
   - **Read on the day** (2026-12-22): the main menu (https://www.toronto.ca/globalnav/header/) has both new names. The landing page `/services-payments/` still shows the old ones ("Property Taxes & Utilities" at `/property-taxes-utilities/`, and "Recycling, Organics & Garbage"). Both tax addresses return the page directly. pbrief-015 said the old one redirects; it didn't today.
3. **The exporter** (`scripts/export_dashboard.py`). A lens with rows in `lens-groupings.csv` becomes one lens per grouping. The default grouping keeps the lens's id (`functions`); the others get `functions.city`. Each reads its lookup file by service code and year (`years` can be a list such as "2019;2021-2023").
   - **It refuses:** an unapproved row or level; a code placed twice in a year; a blank level; a key level in the wrong place; a code with no place that holds money.
   - **Second check:** each grouping's totals are rebuilt a second way, from the published program and service names, at every looked-up level. The row counts and amounts must match the first way.
   - **The data:** no year file and nothing in `common.json` changed (byte-identical). Only `lenses.json` changed: 74 KB to 413 KB, 14 KB gzipped.
   - **Exception:** the $0 placeholders: see "Beyond the letter of the brief", A.
4. **The Grouping select** appears beside Select and Break down only when the lens has two or more groupings; Budgetpedia groupings is the default.
   - The address names the lens and, unless it is the default, the grouping: `left=functions&grouping=city`, `right=functions&right_grouping=city`.
   - An unknown grouping opens the default. Old addresses open as before.
   - A third grouping needs only a row in `lens-groupings.csv`, its levels and its lookup file: no code.
5. **Levels:**
   - Budgetpedia: domain › group › program › service › activity › commitment item;
   - City: section › category › service › activity › commitment item.

   The usual skip rules apply. Under Budgetpedia a program shows only its services in that group, because the rows are selected by the path.

   A service name that appears twice under one parent, from different programs, is shown with its program after it, such as "Corporate Accounts (Non-Program Expenditures)". This happens with "Corporate Accounts" (S012, S071, S072, S073, every year), "FIFA World Cup" (2024 to 2026) and "Facilities Management" (S028, S043, 2026).
6. **Our own placements** have an asterisk and their reason on hover and in the notes, as in By org units: 54 of the 185 rows in the Budgetpedia table, and 94 of 185 in the City table. Only rows with `ours` = yes are marked.
7. **Trends** follow codes. There is no "As published / In the 2026 structure" choice for this lens, because it has no restated version. Instead, the line on how the trend is built says once why: "Each service is in the same place in every year, so there is no choice of structure here." The trend's notes add one line about the grouping (wording below).
8. **Staffing** shows at the root in every year and in both groupings. Below the root it shows only where a node holds whole programs. Elsewhere, cbrief-042's line says why.
   - **New rule:** rows of $0 don't count when deciding whether a node holds a whole program. See B below.
   - **How often a node holds whole programs**, out of every node at that level, in the outliner, all measures, after the change in B. Services, activities and commitment items never do.

   | Year | Budgetpedia: domains | groups | programs | City: sections | categories |
   |---|---|---|---|---|---|
   | 2019 | 2 of 4 | 6 of 10 | 49 of 57 | 1 of 6 | 10 of 28 |
   | 2020 | 2 of 4 | 8 of 10 | 56 of 58 | 1 of 6 | 10 of 28 |
   | 2021 | 2 of 4 | 8 of 10 | 57 of 59 | 1 of 6 | 10 of 29 |
   | 2022 | 1 of 5 | 6 of 10 | 56 of 63 | 1 of 7 | 10 of 29 |
   | 2023 | 1 of 5 | 6 of 10 | 56 of 66 | 1 of 7 | 10 of 29 |
   | 2024 | 1 of 4 | 6 of 10 | 56 of 60 | 1 of 6 | 8 of 30 |
   | 2025 | 1 of 5 | 6 of 10 | 57 of 64 | 1 of 7 | 9 of 30 |
   | 2026 | 1 of 4 | 5 of 10 | 55 of 64 | 1 of 6 | 8 of 30 |

   - **The fifth domain and seventh section** in 2022, 2023 and 2025 are "Not placed" (A below). Every year, the City's one section with whole programs is "Corporate accounts (not services)", whose programs have no staffing measure.
   - **In short:** under Budgetpedia most programs are whole and so are about half the groups. Under the City grouping only about a third of the categories are, and below the root no section is except the corporate accounts.
9. **Internal charges:** rows are counted as in the other lenses, so every total matches the statement. The dashboard shows internal charges only as a statement line, under By inputs and in Break down by inputs. Nothing separate was built. See the proposal below.
10. **About:** the draft wording is below. It is not in `about.md`, which holds approved wording only.
    - **The proposed lens note** is in `mappings/lens-notes.csv` as `functions,two-groupings`, with status "proposed (cbrief-043, 2026-12-22)". The exporter leaves unapproved notes out, so readers don't see it yet.
11. **Rebuilt** with `export_dashboard.py`, after the mapping files were committed, so that `lenses.json` dates them from commits (a6d5620). Then `npm run build` (`tsc -b && vite build`) wrote the built copy to `web/public/dashboard/`, which git doesn't track. Not deployed.

### Checks

- **Groupings check:** `ai-scripts/check_function_groupings.py --approved-only` passes for 2019 to 2026, after the renames.
- **Exporter:** `check_organization.py` and `export_dashboard.py` pass. The second check by published names passes for both groupings at every looked-up level.
- **The dashboard's own code,** run in Node on the exported files (bundled with rolldown in the scratch folder, not a vite build):
  - **Top-level figures** match the check's totals for 2019, 2022 and 2026, in dollars of each year and in 2026 dollars, as the table shows.
  - **Root totals:** every lens's top rows add up to the City's total, for expenses, revenues and net, in all eight years. By inputs is the exception by design, because its top rows are the three types.
  - **Old lenses:** the top rows of By program, By inputs and By org units (both structures) are identical with the data from before this brief.
  - **Children:** in both groupings, every node's children add up to the node, down to the commitment items, in every year (0 differences in about 270,000 nodes).
  - **Trend lines:** at the top of each grouping, and one level down, they add up to the total.
  - **S165** (311 Information & Business Processing) sits under 311 Toronto, next to 311 Service Delivery, in both groupings, and its trend runs from 2019 to 2021.

  | | 2019 | 2022 | 2026 |
  |---|---|---|---|
  | Expenses | $10,447.1M ($12,773.5M) | $11,900.8M ($13,244.5M) | $15,696.2M |
  | Revenues | $12,139.0M ($14,842.2M) | $13,908.4M ($15,478.8M) | $16,945.3M |
  | Net | −$1,691.9M (−$2,068.7M) | −$2,007.6M (−$2,234.3M) | −$1,249.1M |

  In each cell, the first figure is in dollars of that year, and the one in brackets in 2026 dollars.
- **Mapping files:** `lenses.csv` and the City file changed only as items 1 and 2 say, checked by parsing. `lens-notes.csv` gained one proposed row, and its earlier bytes are unchanged.
- **Code checks:** `tsc` is clean on both configs, and oxlint stays at its baseline of 15 warnings.
- **Addresses:** round trips pass for both groupings on either side; with a drill on the service level of either grouping (`drill=service@functions.city:…`); and in Compare. Old links open as before: `left=org`, `left=inputs&right=org`, and a 2026 `select=` link. `grouping=nonsense` opens the default, and so does the internal id `left=functions.city`, which isn't offered.
- **Click-through** in a headless Chromium on the built copy (vite preview on port 5191). No page errors and no console errors on any page.
  - **Grouping select:** absent on By program. Clicking By functions shows it, set to Budgetpedia groupings, with the address `left=functions`. Choosing City service groupings gives `left=functions&grouping=city`. Clicking By program removes it and the address drops `grouping`. On the Break down side, `right=functions&right_grouping=city` shows its own select beside the lenses.
  - **One panel, both groupings:** Budgetpedia shows Support, Common, Administration services and Corporate accounts. City shows its six sections, with Corporate accounts (not services) at $705.0M, holding Capital & Corporate Financing, Non-Program Expenditures and Non-Program Revenues. Its staffing shows the 394 parking tag positions, with no measure, as cbrief-042 does at programs.
  - **Compare** (City, 2026 against 2019) and **Trend** (Budgetpedia, at the root) open with the right totals and wording. Not placed doesn't appear in the trend.
  - **S165 under 311,** 2021, in a trend: 311 Toronto (now Customer Experience) has four lines, including 311 Information & Business Processing, $1.26M, $1.29M and $1.41M in 2019 to 2021, then dashes. The total line matches the tree's $10.82M in 2021.
  - **Staffing:** at the root, 61,224.2 positions in 2026, as in the other lenses. Below it, Administration services › Permits, licensing and standards (whole programs) shows 1,344.5 positions. Administration services itself holds parts of programs, so it shows no staffing block, as in cbrief-042 for a single year. The staffing trend by domain shows Support services for 2019 to 2021 only, and dashes elsewhere, as the counts below predict.
  - **The narrowest layout** (selection pane 240 px): the four lens buttons under Select didn't fit; "By org units" was cut and "By functions" hidden. Fixed in `index.css`: below 300 px the pane's lens buttons wrap in rows (a container query), so the default layout (340 px) keeps its single row. Rebuilt and checked again at both widths. The Grouping select fits in both.

### Beyond the letter of the brief (for Henrik)

- **A. $0 placeholders with no place** (rows in 2022, 2023 and 2025). The brief says to refuse rows with no place. pbrief-015 (question 3, approved) gives the 15 `placeholder: $0 only` codes no place, so refusing them would stop the exporter. The rows can't be dropped either, because every lens shows every row.
  - **What I did:** in both groupings, these rows sit under one label, "Not placed: $0 placeholders", at each looked-up level, with the note "A placeholder with $0 only in the City's detailed budget for this year. It has no place in this grouping."
  - **The codes:** 2022 S169, S180–S184 and S186 (96 rows); 2023 S179, S181–S183, S187, S190 and S191 (110 rows); 2025 S168, S174 and S192 (12 rows). These are the same codes the check skips.
  - **Still refused:** a code with no place that holds money, or a not-placed code with money.
  - **Trends:** as pbrief-015 says, these codes never show as lines, either amounts or staffing. They are already marked hidden, and the trends now check that mark at the looked-up levels too.
  - **The node itself** still shows in the outliner, at $0. *Recommendation:* keep it. It is honest, and its note explains it. The alternative is to hide nodes whose rows are all $0, which would hide them in every lens.
- **B. $0 rows in the whole-program test.** The placeholders above sit apart from their programs, such as Municipal Licensing & Standards and Parks, Forestry & Recreation. Counting them would make every node that holds the rest of those programs "not whole". So rows of $0 no longer count in the test, in every lens. They hold no money and no positions.
  - **Effect:** in 2022 and 2023, 4 and 6 more program nodes show staffing, and 1 and 3 more groups.
  - **Other lenses:** unchanged in practice, because By program and By org units place whole programs anyway.
  - **A node of $0 rows only** shows no staffing, with cbrief-042's line.
- **C. Addresses** show `@` as itself, not `%40`, like `|` and `:`. Only a drill on a grouped service level has one.
- **D. Spacing and wrapping:** the Grouping select gets spacing below the lens buttons, and wraps in a narrow pane. The lens buttons wrap in rows when the pane is narrower than 300 px, because a fourth button no longer fits at 240 px (`index.css`).
- **E. The exporter's summary lines** name both groupings, "By functions (Budgetpedia groupings)" and "By functions (City service groupings)", and list the not-placed codes for each year.

### Wording for Henrik

1. **About, a new term under "The terms"**, after By org units:

   > - **By functions.** What the City's services do, grouped in one of two ways, chosen under *Grouping*. **Budgetpedia groupings**, the default, use the domains and groups of the Budgetpedia model of 2021: common services, support services and administration services, with their groups. **City service groupings** use the sections and categories of the main menu of toronto.ca, such as *Community & People* and *Services & Payments*, as we read it on December 22, 2026. We use that one menu for every year. Each service is placed by its code, so one program's services can sit in different groups. A service of an earlier year sits with the service that took its place, such as 311 Information & Business Processing with 311 Service Delivery, or where it has none, in a place of our own. An asterisk marks a placement of our own, and its note gives the reason. The four programs' corporate accounts, in Capital & Corporate Financing, Non-Program Expenditures, Non-Program Revenues and Non-Program Taxation Tax Levy, hold the City's own revenues and costs, such as property tax and debt charges. They aren't services, so they form a section of their own in both groupings. The tables are on GitHub: [service-functions.budgetpedia.csv](https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/mappings/service-functions.budgetpedia.csv) and [service-functions.city.csv](https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/mappings/service-functions.city.csv).

   In the Programs filter's sentence, "The groupings by org units and the filters are ours" would become "The groupings by org units and by functions, and the filters, are ours. The City service groupings follow the City's menu, but placing each service in it is ours."
2. **About, Weak points**, a new line:

   > - **The City service groupings use today's menu for every year.** They follow toronto.ca's main menu as read on December 22, 2026. The City hasn't published its services under these sections for earlier years, so placing an earlier year's services there is our reading. The menu can change; each download and citation gives the date of the groupings it used.
3. **Lens note (proposed in `lens-notes.csv`):**

   > Two ways of grouping the City's services, chosen under Grouping. Budgetpedia groupings: the domains and groups of the 2021 Budgetpedia model. City service groupings: the sections and categories of the main menu of toronto.ca, as read on December 22, 2026, used for every year. Each service is placed by its code, the same way in every year. A service of an earlier year sits with the service that took its place, or in a place of our own. The four corporate accounts, which hold the City's own revenues and costs, such as property tax and debt charges, are a section of their own, not services. An asterisk marks a placement of our own, and its note gives the reason.

   If the About term is approved, the note may be more than readers need. Approve either or both.
4. **Already in the code** (in Trend; change it if you wish):
   - the line on how the trend is built: "Each service is in the same place in every year, so there is no choice of structure here."
   - the trend's notes: "{Budgetpedia groupings / City service groupings}: each service is placed by its code, the same way in every year. An earlier year's service sits with the service that took its place, or in a place of our own. An asterisk in the list marks a placement of our own, and its note gives the reason."

   The groupings sentence under each download and citation now reads "Groupings by org units and functions and the filters are ours". It is built from each lens's `in_sentence`.

### Proposal: internal charges under By functions

Internal services such as Fleet, Facilities and Technology charge much of their cost on to other programs. A function's gross expenses therefore count some costs twice: once in the internal service, and again in the program it charges.
- **Proposal:** under By functions, the measurements for a selection add one line, "of which charges between City units: $X", the total of its rows on the statement's internal charges line, shown only when it isn't zero. The same line could serve every lens.
- **Size:** small (`Metrics.tsx` and a sum in `model.ts`).
- **Needs Henrik's choice of wording** and approval as a brief item.

### Henrik's answers (2026-12-22, relayed by the planner)

Henrik answered "yes" to everything asked: the wording as written, and questions A to E as recommended.

- **Wording 1 and 2:** the About term "By functions" and the new Programs-filter sentence, and the weak-points line "The City service groupings use today's menu for every year", are in `web/dashboard/src/about.md` as written. The weak-points line is the last of the list.
- **Wording 3:** the lens note is approved. In `lens-notes.csv`, only its status cell changed, to "approved (Henrik, 2026-12-22; proposed by cbrief-043)" (checked by parsing; the file keeps its CRLF line endings). The exporter now includes it under both groupings; nothing else in `lenses.json` changed.
- **Wording 4:** the Trend wording stays as it is in the code.
- **A:** keep "Not placed: $0 placeholders" as it is.
- **B:** rows of $0 don't count in the whole-program test, in every lens, as built.
- **C:** the internal charges line waits until after the deploy, as an item of a later brief.
- **D:** no action; cite the main menu.
- **E:** the mostly empty staffing trend by domain is by design. Henrik will look at it while browsing.
- **Checks after the changes:** `tsc -b` is clean, and oxlint stays at its 15 warnings. No build and no browser, under the hold.

### Placements

None looked wrong in the trees checked here or in the click-through.

### For the skill and later briefs

- **A grouping that leaves codes unplaced needs a rule for the dashboard, not only for the check.** Every row must be somewhere in every lens. Decide in the planning brief where unplaced rows go, and whether they show as lines.
- **"Whole program" tests should ignore $0 rows.** A placeholder row moved elsewhere otherwise breaks the test for the whole program.
- **toronto.ca's menu and landing pages can disagree.** Cite the main menu (`/globalnav/header/`), and read the address on the day, rather than trusting an earlier report of a redirect.
- **Heavy test scripts slow other sessions' timing readings.** During a hold, keep checks to seconds: the full-tree walk took 2 minutes of CPU.

### Commits

- **9466447:** the mapping files (`lenses.csv`, `service-functions.city.csv`, the proposed row in `lens-notes.csv`).
- **2cd187c:** the exporter and the dashboard's code.
- **This Report.**
- **fe8bbbd:** this Report, first version, and the queue status.
- **a6d5620:** `lenses.json`, rebuilt after 9466447 so that it records the mapping files' commit dates.
- **b8913a5:** the narrow-layout fix in `index.css`, and the Report with the build and click-through.
- **5ccf466:** Henrik's approvals: the About term and the Programs-filter sentence, the weak-points line (`about.md`), and the lens note's status in `lens-notes.csv`.
- **The last commit:** `lenses.json`, rebuilt so that it holds the approved lens note, and this Report's answers.

**Built copy:** stale. The last build (in the gap) has neither the About changes nor the lens note. The Workboxes hold lasts until about 17:30, so the planner will rebuild, or ask for it, after the "clear".

## Review

_(added by a fresh session, 2026-12-23, Opus 5.6. cbrief-042 to cbrief-046 were reviewed together. Reviewed at 394b8cb, with the build made from 3481a73.)_

**Result:** the By functions lens is right in both groupings and all eight years. No other lens's totals changed. Nothing blocks the deploy. One caption is wrong under this lens (finding 1), and it leaves Henrik a choice.

**What was checked**

- **The check script:** `check_function_groupings.py --approved-only` passes for all eight years. Every service code is placed, and each grouping adds up to the statement.
- **Every group's totals:** I compared rows, revenues, expenses, operating net and transfers in the dashboard's data with the check script's, for every group at both levels, in both groupings and all years. All 409 match, to the $0.1 million that the script prints.
- **Every amount in the dashboard:** all rows of all eight years match `output/` (19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044), and so do the statements. Every lens's totals equal the year's. The year files haven't changed since before cbrief-042.
- **The built copy's ten data files** are identical to the ones in `web/dashboard/public/data/`.
- **`check_organization.py`** passes: 62 codes and 469 placements, 8 of them our own.
- **The City grouping's two renamed categories** (Taxes & Utilities; Garbage, Organics & Recycling): ten rows changed, in the name, link and status only. No service moved.
- **In the browser:** both groupings, the Grouping choice, the address and the Back button work, and so do the notes and asterisks. The four Select buttons fit.

**Findings**

1. **The staffing trend promises reasons that aren't there.** By functions, a group has staffing only if it holds every service of each of its programs, so most groups have none. By the City's sections, every group is a dash in every year, and no line is drawn. By the Budgetpedia domains, only Support services has figures, for 2019 to 2021. The Report says so, and it follows the brief. But the caption says "A dash means no measure that year: the reasons are in the notes" (`Trend.tsx:216`), and no note gives this reason. Suggested note: "A group has staffing measures only in the years when it holds every service of each of its programs, because the City counts staff by program."
2. **The foot credits all the groupings to us.** "Groupings by org units and functions and the filters are ours" also shows with the City service groupings, whose names are the City's. The placements are ours, so it's only partly wrong. Minor.
3. **An unknown grouping in a link gives the default without a notice.** An unknown selection does give one. The same goes for an unknown staffing measure. Only a mistyped link would do this. Minor.

**Question for Henrik**

- When no group has a measure, should the staffing trend by function keep its table of dashes, or be greyed out? I'd keep it and add the note in finding 1, because the total row still has figures.
  - **Henrik's answer (2026-12-23):** keep the table, with the note.

**Not checked:** Safari, Firefox and a real phone.
