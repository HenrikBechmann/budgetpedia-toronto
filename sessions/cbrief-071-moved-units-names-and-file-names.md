---
title: A trend says when its unit moved and which names it was published under, and long file names stay different
status: built, to be reviewed
written: 2026-12-28
written_at: 30f5cf6
depends_on: cbrief-070
---

# cbrief-071: A trend says when its unit moved and which names it was published under, and long file names stay different

## Brief

**Goal:** dashboard 1.8.2. It settles what the reviews of cbrief-069 and cbrief-070 left open. No amount changes.

**Approval:** Henrik asked for this brief and its run (2026-12-28). Henrik sees the new sentences before the deploy, which needs a separate yes.

**1. Units that moved to another area.** By org units, as published, a trend keeps to the group and area selected, so a year in which the unit was elsewhere is empty. For Parks, Forestry & Recreation, opened from its 2019 area, 2026 is a dash. The page says "Another program may have had it", and staffing says "No staff are budgeted here". Neither is right: the same program is in another area that year.

- Find those years from the data: the program has money there, outside the area selected.
- Say which years the trend leaves out, and where the unit is in them. The sentence goes under the title, in the saved chart, the citation and the downloaded table.
- On the page only, point to "In the 2026 structure", which shows all the years in one trend.
- "Another program may have had it" stays only for a dash in some other year.
- Staffing gives the same reason for those years. The two measures of all the money ("comes from" and "goes") say it too.

**2. The names of the unit selected.** A title gives a unit its latest name, which it may never have had in the area shown: Environment, Climate & Forestry left Internal Corporate Services before it got that name. One level up, its line says "Published as …", with the years. The selection's own trend should say the same, in the same places as the sentence above. Only for the innermost item selected, not the levels above it. Staffing titles should use the same names as the titles for amounts.

**3. `ai-scripts/check_trend.mjs`.** It doesn't try the 2026 structure, and it can miss a name that should open but doesn't, a wrong name on a step, lost notes, and lenses greyed out without regard to the steps (cbrief-069's review, finding 2). Add:

- the 2026 structure, on either side
- a list of names that must open, with the level inside each
- a rule for the lines that must open as steps
- the name and the notes of each line opened
- a check of parts 1 and 2 against `output/` and `mappings/`, read without the dashboard's own selection code
- a check of part 4

**4. File names.** The selection's part of a saved file's name is cut at 60 characters, so two tables can get the same name. Two different selections in the same view should always get different names.

**5. "City category".** The name was approved and changed in `mappings/lens-levels.csv` on 2026-12-28. Run `scripts/export_dashboard.py`, so that the site has it. In its output, only that name should change.

**Checks**

- With `--old` (1.8.1): every amount, line, name and total the same.
- `check_trend.mjs` in full, `check_staffing.mjs`, `check_all_money.mjs`, the type check and lint (31 warnings before).
- Put faults into a copy of the code, and see that the new checks notice them.
- A browser, on a desktop and as an emulated phone: a unit that moved, a unit that was renamed, one that did both, a unit that did neither, staffing, both money measures, a saved chart and the citation.

**Output:** the code, version 1.8.2, the check, and the list of new sentences in the Report, for Henrik. The planner writes the changelog line.

**Out of scope:** following a unit to its other areas under "As published"; an area or agency whose own members changed; the outliner and the breadcrumb, which keep the names of the year shown.

**Done when:** the checks pass, a fresh session has reviewed it, and Henrik has approved the words and the deploy.

## Report

Run by the planner session on 2026-12-28 (Opus). Code and checks: cdc2fe2 and e8a63b6. No amount changed. Version 1.8.2, not deployed.

**What was built**

- **Units that moved (part 1).** A trend of a unit that was under another area in some years names those years and says where the unit is in them. The sentence is in the small print under the title, so it's also in the saved chart, the citation and the downloaded table. On the page only, a line points to "In the 2026 structure". Staffing gives the same reason for each such year, and so do the two measures of all the money.
- **Names (part 2).** The innermost unit or service selected says "Published as …", with the years, when it was published under another name. Staffing titles use the same names as the titles for amounts.
- **`check_trend.mjs` (part 3).** Checks 12 to 14 are new, check 9 does more, and the walk tries the 2026 structure on either side. Check 15 is new too, and beyond the brief (see below). `--match` runs one selection with all its lines opened.
- **File names (part 4).** The selection's part of a name can now have 100 characters. A longer one is cut in the middle and gets a short code made from the full names. Two dashes come before the names opened inside the selection, because a service and a statement line can differ by their capitals alone. Check 13 compares the names of all selections in each view, and finds no two alike.
- **"City category" (part 5).** `scripts/export_dashboard.py` was run, and the name is in `lenses.json`.

**A fault found in the browser, and fixed.** The new line sends readers to "In the 2026 structure". From Parks, Forestry & Recreation in 2019, that switch reset the page to the whole City, because no unit has that name in that area in the 2026 structure. The switch did this before 1.8.2 too, but nothing pointed to it. Now the page keeps the unit selected, under its name and area in the other structure, in both directions (`carried` in `model.ts`). A selection above an agency, such as a whole area, still goes back to the City when the other structure has no such area.

**What the brief got wrong**

- It said that only the name should change in the export's output. The date of the groupings changes too, from 2026-12-25 to 2026-12-28, because a mapping file changed. The page shows it as "Groupings as of".
- It relied on a switch that lost the selection (above).

**What a reader also sees**

- "Published as …" also shows in the other lenses, for a program or service that was renamed.
- When the page switches to the 2026 structure with a program open as a step inside an area, the breadcrumb keeps the step's name of the year shown ("Parks, Forestry & Recreation"). The amounts are complete.
- On a phone, "Years" is on the Select screen, not on the one with the pointer to it.

**Checks**

- **`check_trend.mjs`, all six parts, with `--old` set to 1.8.1:** checks 1 to 14 pass, for 2,317 selections and 18,482 trends. Every amount, line and total is the same as in 1.8.1. All 10,014 lines that should open do. This was on cdc2fe2.
- **Check 15** (the unit selected is kept when the structure changes), all six parts, on e8a63b6: passes, for about 2,000 selections.
- **Not repeated on e8a63b6:** checks 1 to 14, `check_staffing.mjs` and `check_all_money.mjs`. All of them passed on the code before it. What changed since is the new function `carried` and its use in `App.tsx`.
- **Faults put in on purpose:** 16, in a copy of the code, against checks 7, 9, 12, 13 and 15. All were noticed.
- **Types and lint:** the type check passes, and lint gives the same 31 warnings.
- **Browser, cdc2fe2 beside 1.8.1** (headless Chromium): 11 views, covering moved, renamed, both, neither, staffing, and both money measures. Only the new sentences, titles, dates and version differ. The citation and the downloaded table carry the sentences.
- **Browser, e8a63b6:** switching to the 2026 structure and back keeps the unit, in six views and with a step open. Back and reload work. The saved chart (SVG) carries the sentences.
- **Emulated phones** (412 and 360 pixels wide): the text wraps, and nothing runs off the side. No console errors in any of these.

**Not checked:** Safari and Firefox, a real phone, a printer, and the chart saved as a picture (PNG). `check_support.mjs` wasn't run, because the property tax page doesn't use this code.

**Decisions still needed from Henrik:** the words, and the deploy.

**For the checks:** when a sentence sends a reader to a control, use the control in the browser from the page that has the sentence.

### The new sentences, by org units, as published

Expenses, one line for each unit and area, 96 in all, in the words that Henrik asked for after the review. The page adds, for the units that moved: "To see all its years in one trend, choose “In the 2026 structure” under Years." Staffing gives the reason as, for example: "In 2026, Parks and Recreation is under City operations › Community and Emergency Services."

- **Agencies › Other agencies › Sankofa Square** (selected in 2025 to 2026). Title: Sankofa Square. "Published as Yonge-Dundas Square (2019 to 2024)."
- **Agencies › Other agencies › TO Live** (selected in 2020 to 2026). Title: TO Live. "Published as Theatres (2019)."
- **Agencies › Other agencies › Toronto and Region Conservation Authority** (selected in 2025 to 2026). Title: Toronto and Region Conservation Authority. "Published as Toronto & Region Conservation Authority (2019 to 2024)."
- **City operations › Accountability Offices › Integrity Commissioner's Office** (selected in 2019 to 2024). Title: Office of the Integrity Commissioner. "Published as Integrity Commissioner's Office (2019 to 2024)."
- **City operations › Accountability Offices › Office of the Integrity Commissioner** (selected in 2025 to 2026). Title: Office of the Integrity Commissioner. "Published as Integrity Commissioner's Office (2019 to 2024)."
- **City operations › City Manager › City Manager Services › City Manager Services › Executive Administration** (selected in 2025 to 2026). Title: Executive Administration. "Published as Executive Management (2019 to 2021)."
- **City operations › City Manager › City Manager Services › City Manager Services › People & Equity** (selected in 2025 to 2026). Title: People & Equity. "Published as Human Resources (2019); People Equity & Human Rights (2020 to 2021)."
- **City operations › City Manager › City Manager Services › City Manager Services › Strategic Partnership** (selected in 2025). Title: Strategic Partnership. "Published as Toronto Office of Partnerships (2019)."
- **City operations › City Manager › City Manager Services › City Manager Services › Strategic Public & Employee Communications** (selected in 2025 to 2026). Title: Strategic Public & Employee Communications. "Published as Strategic Communications (2019 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Executive Administration** (selected in 2022 to 2024). Title: Executive Administration. "Published as Executive Management (2019 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Executive Management** (selected in 2019 to 2021). Title: Executive Administration. "Published as Executive Management (2019 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Human Resources** (selected in 2019). Title: People & Equity. "Published as Human Resources (2019); People Equity & Human Rights (2020 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › People & Equity** (selected in 2022 to 2024). Title: People & Equity. "Published as Human Resources (2019); People Equity & Human Rights (2020 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › People Equity & Human Rights** (selected in 2020 to 2021). Title: People & Equity. "Published as Human Resources (2019); People Equity & Human Rights (2020 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Strategic Communications** (selected in 2019 to 2021). Title: Strategic Public & Employee Communications. "Published as Strategic Communications (2019 to 2021)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Strategic Partnership** (selected in 2020 to 2024). Title: Strategic Partnership. "Published as Toronto Office of Partnerships (2019)."
- **City operations › City Manager › City Manager's Office › City Manager's Office › Strategic Public & Employee Communications** (selected in 2022 to 2024). Title: Strategic Public & Employee Communications. "Published as Strategic Communications (2019 to 2021)."
- **City operations › Community Development and Social Services › Children's Services** (selected in 2026). Title: Children's Services. "This trend leaves out 2019 to 2025, when Children's Services was under City operations › Community and Social Services."
- **City operations › Community Development and Social Services › Seniors Services and Long-Term Care** (selected in 2026). Title: Seniors Services and Long-Term Care. "This trend leaves out 2019 to 2025, when Seniors Services and Long-Term Care was under City operations › Community and Social Services."
- **City operations › Community Development and Social Services › Social Development** (selected in 2026). Title: Social Development. "This trend leaves out 2019 to 2025, when Social Development was under City operations › Community and Social Services."
- **City operations › Community Development and Social Services › Toronto Employment and Social Services** (selected in 2026). Title: Toronto Employment and Social Services. "This trend leaves out 2019 to 2025, when Toronto Employment and Social Services was under City operations › Community and Social Services."
- **City operations › Community and Emergency Services › Economic Development and Culture** (selected in 2026). Title: Economic Development and Culture. "This trend leaves out 2019 to 2025, when Economic Development and Culture was under City operations › Community and Social Services."
- **City operations › Community and Emergency Services › Parks and Recreation** (selected in 2026). Title: Parks and Recreation. "This trend leaves out 2019 to 2025, when Parks and Recreation was under City operations › Community and Social Services."
- **City operations › Community and Emergency Services › Toronto Emergency Management** (selected in 2026). Title: Toronto Emergency Management. "This trend leaves out 2020 to 2025, when Toronto Emergency Management was under City operations › Infrastructure and Development Services (2020 to 2023) and City operations › Infrastructure Services (2024 to 2025)."
- **City operations › Community and Emergency Services › Toronto Fire Services** (selected in 2026). Title: Toronto Fire Services. "This trend leaves out 2019 to 2025, when Toronto Fire Services was under City operations › Infrastructure and Development Services (2019 to 2022) and City operations › Community and Social Services (2023 to 2025)."
- **City operations › Community and Emergency Services › Toronto Paramedic Services** (selected in 2026). Title: Toronto Paramedic Services. "This trend leaves out 2019 to 2025, when Toronto Paramedic Services was under City operations › Community and Social Services."
- **City operations › Community and Emergency Services › Toronto Shelter and Support Services** (selected in 2026). Title: Toronto Shelter and Support Services. "This trend leaves out 2019 to 2025, when Toronto Shelter and Support Services was under City operations › Community and Social Services."
- **City operations › Community and Social Services › Affordable Housing Office** (selected in 2019). Title: Housing Secretariat. "Published as Affordable Housing Office (2019). This trend leaves out 2024 to 2026, when Housing Secretariat is under City operations › Development and Growth Services."
- **City operations › Community and Social Services › Children's Services** (selected in 2019 to 2025). Title: Children's Services. "This trend leaves out 2026, when Children's Services is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Court Services** (selected in 2019 to 2025). Title: Court Services. "This trend leaves out 2026, when Court Services is under City operations › Other City Programs."
- **City operations › Community and Social Services › Economic Development & Culture** (selected in 2019 to 2024). Title: Economic Development and Culture. "Published as Economic Development & Culture (2019 to 2024). This trend leaves out 2026, when Economic Development and Culture is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Economic Development and Culture** (selected in 2025). Title: Economic Development and Culture. "Published as Economic Development & Culture (2019 to 2024). This trend leaves out 2026, when Economic Development and Culture is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Fire Services** (selected in 2023 to 2024). Title: Toronto Fire Services. "Published as Fire Services (2023 to 2024). This trend leaves out 2019 to 2022 and 2026, when Toronto Fire Services was under City operations › Infrastructure and Development Services (2019 to 2022) and is under City operations › Community and Emergency Services (2026)."
- **City operations › Community and Social Services › Housing Secretariat** (selected in 2020 to 2023). Title: Housing Secretariat. "Published as Affordable Housing Office (2019). This trend leaves out 2024 to 2026, when Housing Secretariat is under City operations › Development and Growth Services."
- **City operations › Community and Social Services › Long-Term Care Homes & Services** (selected in 2019). Title: Seniors Services and Long-Term Care. "Published as Long-Term Care Homes & Services (2019). This trend leaves out 2026, when Seniors Services and Long-Term Care is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Parks, Forestry & Recreation** (selected in 2019 to 2024). Title: Parks and Recreation. "Published as Parks, Forestry & Recreation (2019 to 2024); Parks, Recreation and Forestry (2025). This trend leaves out 2026, when Parks and Recreation is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Parks, Recreation and Forestry** (selected in 2025). Title: Parks and Recreation. "Published as Parks, Forestry & Recreation (2019 to 2024); Parks, Recreation and Forestry (2025). This trend leaves out 2026, when Parks and Recreation is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Seniors Services and Long-Term Care** (selected in 2020 to 2025). Title: Seniors Services and Long-Term Care. "Published as Long-Term Care Homes & Services (2019). This trend leaves out 2026, when Seniors Services and Long-Term Care is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Shelter, Support & Housing Administration** (selected in 2019 to 2023). Title: Toronto Shelter and Support Services. "Published as Shelter, Support & Housing Administration (2019 to 2023). This trend leaves out 2026, when Toronto Shelter and Support Services is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Social Development** (selected in 2025). Title: Social Development. "Published as Social Development, Finance & Administration (2019 to 2024). This trend leaves out 2026, when Social Development is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Social Development, Finance & Administration** (selected in 2019 to 2024). Title: Social Development. "Published as Social Development, Finance & Administration (2019 to 2024). This trend leaves out 2026, when Social Development is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Toronto Employment & Social Services** (selected in 2019 to 2024). Title: Toronto Employment and Social Services. "Published as Toronto Employment & Social Services (2019 to 2024). This trend leaves out 2026, when Toronto Employment and Social Services is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Toronto Employment and Social Services** (selected in 2025). Title: Toronto Employment and Social Services. "Published as Toronto Employment & Social Services (2019 to 2024). This trend leaves out 2026, when Toronto Employment and Social Services is under City operations › Community Development and Social Services."
- **City operations › Community and Social Services › Toronto Fire Services** (selected in 2025). Title: Toronto Fire Services. "Published as Fire Services (2023 to 2024). This trend leaves out 2019 to 2022 and 2026, when Toronto Fire Services was under City operations › Infrastructure and Development Services (2019 to 2022) and is under City operations › Community and Emergency Services (2026)."
- **City operations › Community and Social Services › Toronto Paramedic Services** (selected in 2019 to 2025). Title: Toronto Paramedic Services. "This trend leaves out 2026, when Toronto Paramedic Services is under City operations › Community and Emergency Services."
- **City operations › Community and Social Services › Toronto Shelter and Support Services** (selected in 2024 to 2025). Title: Toronto Shelter and Support Services. "Published as Shelter, Support & Housing Administration (2019 to 2023). This trend leaves out 2026, when Toronto Shelter and Support Services is under City operations › Community and Emergency Services."
- **City operations › Corporate Services › 311 Toronto** (selected in 2023). Title: Customer Experience. "Published as 311 Toronto (2023). This trend leaves out 2019 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Corporate Real Estate Management** (selected in 2023 to 2026). Title: Corporate Real Estate Management. "This trend leaves out 2020 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Customer Experience** (selected in 2024 to 2026). Title: Customer Experience. "Published as 311 Toronto (2023). This trend leaves out 2019 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Environment & Climate** (selected in 2023 to 2024). Title: Environment, Climate and Forestry. "Published as Environment & Climate (2023 to 2024); Environment and Climate (2025). This trend leaves out 2020 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Environment and Climate** (selected in 2025). Title: Environment, Climate and Forestry. "Published as Environment & Climate (2023 to 2024); Environment and Climate (2025). This trend leaves out 2020 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Environment, Climate and Forestry** (selected in 2026). Title: Environment, Climate and Forestry. "Published as Environment & Climate (2023 to 2024); Environment and Climate (2025). This trend leaves out 2020 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Fleet Services** (selected in 2023 to 2026). Title: Fleet Services. "This trend leaves out 2019 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Office of the Chief Information Security Officer** (selected in 2023 to 2024). Title: Toronto Cyber Security. "Published as Office of the Chief Information Security Officer (2023 to 2024). This trend leaves out 2021 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Technology Services** (selected in 2023 to 2026). Title: Technology Services. "This trend leaves out 2019 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Corporate Services › Toronto Cyber Security** (selected in 2025 to 2026). Title: Toronto Cyber Security. "Published as Office of the Chief Information Security Officer (2023 to 2024). This trend leaves out 2021 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Development and Growth Services › City Planning** (selected in 2024 to 2026). Title: City Planning. "This trend leaves out 2019 to 2023, when City Planning was under City operations › Infrastructure and Development Services."
- **City operations › Development and Growth Services › Housing Secretariat** (selected in 2024 to 2026). Title: Housing Secretariat. "This trend leaves out 2019 to 2023, when Housing Secretariat was under City operations › Community and Social Services."
- **City operations › Development and Growth Services › Toronto Building** (selected in 2024 to 2026). Title: Toronto Building. "This trend leaves out 2019 to 2023, when Toronto Building was under City operations › Infrastructure and Development Services."
- **City operations › Finance and Treasury Services › Financial Operations and Control** (selected in 2025 to 2026). Title: Financial Operations and Control. "Published as Office of the Controller (2019 to 2024)."
- **City operations › Finance and Treasury Services › Office of the Chief Financial Officer** (selected in 2019 to 2020). Title: Office of the Chief Financial Officer and Treasurer. "Published as Office of the Chief Financial Officer (2019 to 2020)."
- **City operations › Finance and Treasury Services › Office of the Chief Financial Officer and Treasurer** (selected in 2021 to 2026). Title: Office of the Chief Financial Officer and Treasurer. "Published as Office of the Chief Financial Officer (2019 to 2020)."
- **City operations › Finance and Treasury Services › Office of the Controller** (selected in 2019 to 2024). Title: Financial Operations and Control. "Published as Office of the Controller (2019 to 2024)."
- **City operations › Infrastructure Services › Engineering & Construction Services** (selected in 2024). Title: Engineering and Construction Services. "Published as Engineering & Construction Services (2024). This trend leaves out 2019 to 2023, when Engineering and Construction Services was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Engineering and Construction Services** (selected in 2025 to 2026). Title: Engineering and Construction Services. "Published as Engineering & Construction Services (2024). This trend leaves out 2019 to 2023, when Engineering and Construction Services was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Municipal Licensing & Standards** (selected in 2024). Title: Municipal Licensing and Standards. "Published as Municipal Licensing & Standards (2024). This trend leaves out 2019 to 2023, when Municipal Licensing and Standards was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Municipal Licensing and Standards** (selected in 2025 to 2026). Title: Municipal Licensing and Standards. "Published as Municipal Licensing & Standards (2024). This trend leaves out 2019 to 2023, when Municipal Licensing and Standards was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Policy, Planning, Finance & Administration** (selected in 2024). Title: Policy, Planning, Finance and Administration. "Published as Policy, Planning, Finance & Administration (2024); Policy, Planning, Finance and Admin (2025 to 2026). This trend leaves out 2019 to 2023, when Policy, Planning, Finance and Administration was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Policy, Planning, Finance and Admin** (selected in 2025 to 2026). Title: Policy, Planning, Finance and Administration. "Published as Policy, Planning, Finance & Administration (2024); Policy, Planning, Finance and Admin (2025 to 2026). This trend leaves out 2019 to 2023, when Policy, Planning, Finance and Administration was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Solid Waste Management Services** (selected in 2024 to 2026). Title: Solid Waste Management Services. "This trend leaves out 2019 to 2023, when Solid Waste Management Services was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Toronto Emergency Management** (selected in 2024 to 2025). Title: Toronto Emergency Management. "This trend leaves out 2020 to 2023 and 2026, when Toronto Emergency Management was under City operations › Infrastructure and Development Services (2020 to 2023) and is under City operations › Community and Emergency Services (2026)."
- **City operations › Infrastructure Services › Toronto Water** (selected in 2024 to 2026). Title: Toronto Water. "This trend leaves out 2019 to 2023, when Toronto Water was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Transit Expansion** (selected in 2024 to 2026). Title: Transit Expansion. "This trend leaves out 2020 to 2023, when Transit Expansion was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure Services › Transportation Services** (selected in 2024 to 2026). Title: Transportation Services. "This trend leaves out 2019 to 2023, when Transportation Services was under City operations › Infrastructure and Development Services."
- **City operations › Infrastructure and Development Services › City Planning** (selected in 2019 to 2023). Title: City Planning. "This trend leaves out 2024 to 2026, when City Planning is under City operations › Development and Growth Services."
- **City operations › Infrastructure and Development Services › Engineering & Construction Services** (selected in 2019 to 2023). Title: Engineering and Construction Services. "Published as Engineering & Construction Services (2019 to 2023). This trend leaves out 2024 to 2026, when Engineering and Construction Services is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Fire Services** (selected in 2019 to 2022). Title: Toronto Fire Services. "Published as Fire Services (2019 to 2022). This trend leaves out 2023 to 2026, when Toronto Fire Services was under City operations › Community and Social Services (2023 to 2025) and is under City operations › Community and Emergency Services (2026)."
- **City operations › Infrastructure and Development Services › Municipal Licensing & Standards** (selected in 2019 to 2023). Title: Municipal Licensing and Standards. "Published as Municipal Licensing & Standards (2019 to 2023). This trend leaves out 2024 to 2026, when Municipal Licensing and Standards is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Office of Emergency Management** (selected in 2020 to 2023). Title: Toronto Emergency Management. "Published as Office of Emergency Management (2020 to 2023). This trend leaves out 2024 to 2026, when Toronto Emergency Management was under City operations › Infrastructure Services (2024 to 2025) and is under City operations › Community and Emergency Services (2026)."
- **City operations › Infrastructure and Development Services › Policy, Planning, Finance & Administration** (selected in 2019 to 2023). Title: Policy, Planning, Finance and Administration. "Published as Policy, Planning, Finance & Administration (2019 to 2023). This trend leaves out 2024 to 2026, when Policy, Planning, Finance and Administration is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Solid Waste Management Services** (selected in 2019 to 2023). Title: Solid Waste Management Services. "This trend leaves out 2024 to 2026, when Solid Waste Management Services is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Toronto Building** (selected in 2019 to 2023). Title: Toronto Building. "This trend leaves out 2024 to 2026, when Toronto Building is under City operations › Development and Growth Services."
- **City operations › Infrastructure and Development Services › Toronto Water** (selected in 2019 to 2023). Title: Toronto Water. "This trend leaves out 2024 to 2026, when Toronto Water is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Transit Expansion** (selected in 2020 to 2023). Title: Transit Expansion. "This trend leaves out 2024 to 2026, when Transit Expansion is under City operations › Infrastructure Services."
- **City operations › Infrastructure and Development Services › Transportation Services** (selected in 2019 to 2023). Title: Transportation Services. "This trend leaves out 2024 to 2026, when Transportation Services is under City operations › Infrastructure Services."
- **City operations › Internal Corporate Services › 311 Toronto** (selected in 2019 to 2022). Title: Customer Experience. "Published as 311 Toronto (2019 to 2022). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Corporate Real Estate Management** (selected in 2020 to 2022). Title: Corporate Real Estate Management. "This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Environment & Climate** (selected in 2022). Title: Environment, Climate and Forestry. "Published as Environment & Energy (2020 to 2021); Environment & Climate (2022). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Environment & Energy** (selected in 2020 to 2021). Title: Environment, Climate and Forestry. "Published as Environment & Energy (2020 to 2021); Environment & Climate (2022). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Facilities, Real Estate, Environment & Energy** (selected in 2019). Title: Facilities, Real Estate, Environment and Energy. "Published as Facilities, Real Estate, Environment & Energy (2019)."
- **City operations › Internal Corporate Services › Fleet Services** (selected in 2019 to 2022). Title: Fleet Services. "This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Information & Technology** (selected in 2019). Title: Technology Services. "Published as Information & Technology (2019). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Office of the Chief Information Security Officer** (selected in 2021 to 2022). Title: Toronto Cyber Security. "Published as Office of the Chief Information Security Officer (2021 to 2022). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Internal Corporate Services › Technology Services** (selected in 2020 to 2022). Title: Technology Services. "Published as Information & Technology (2019). This trend leaves out 2023 to 2026, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget."
- **City operations › Other City Programs › Court Services** (selected in 2026). Title: Court Services. "This trend leaves out 2019 to 2025, when Court Services was under City operations › Community and Social Services."
- **Corporate accounts › Capital & Corporate Financing** (selected in 2019 to 2026). Title: Capital and Corporate Financing. "Published as Capital & Corporate Financing (2019 to 2026)."

## Review

2026-12-28, by a separate Claude session (Opus), of cdc2fe2, e8a63b6 and 542dd79, against 1.8.1 (30f5cf6). I worked out which units moved, when and to where, and their published names, from `mappings/` and `output/` with my own code, before I relied on the Report.

**Verdict: no finding stops the deploy, once Henrik approves the words.** Nothing that a reader sees is worse than in 1.8.1, and no amount changed. Two things should be fixed first if there is time. Finding 1 is the brief's own example, reached another way. Finding 2 gives our own words as the City's names, and it's now in titles and citations.

**What I checked, and how**

- **The sentences for units and areas.** 5,616 trends By org units: every group, area, agency and program, in every year, for expenses, revenues, net cost and transfers. For expenses and net cost, every year, place and name is what I expected. For revenues and transfers, 36 differ (finding 3). The amounts match `output/`.
- **The words.** I collected the sentences of 13,654 selections in all six lenses (1,895 different ones), read them, and looked up every "Published as" name in the City's files in `working/` (finding 2).
- **Staffing and the two measures of all the money.** 360 selections, By org units and By program. The titles and sentences are the same as for amounts. Every year that is elsewhere has its reason and no count, and no other year has one.
- **Switching structure.** Every path to a group, area, agency, program or service, in all eight years and both directions. Every agency, program and service arrives at the same rows.
- **File names.** About 830,000, for 2019, 2022 and 2026, with one step from every lens. No two selections with different words share a name.
- **Against 1.8.1.** 492 trends over all lenses and measures: the levels, lines, amounts and line names are the same.
- **In a browser** (headless Chromium, desktop). Ten views of 1.8.2, and one beside 1.8.1. I also used the area names, the structure switch and back, the browser's Back, the citation, the downloaded table and the saved drawing (SVG). They carry the sentences. No console errors.
- **Emulated phones,** 412 and 360 pixels wide, one view each.
- **"City category".** Only the name and the dates changed in `lenses.json`.

**Findings, the most serious first**

1. **A moved unit selected By program still gets the old, wrong explanation. Low to medium. Older, but it's the brief's own example, and the Report doesn't mention it.** Choose By program, 2019, Parks, Forestry & Recreation, then Trend, By org units. Click "Community and Social Services". 2026 is a dash, though the unit has $476.5 million that year under Community and Emergency Services. No sentence says so, and nothing points to the 2026 structure. The small print still says "Another program may have had it". Staffing still says "No staff are budgeted here". Those are the two statements that the brief set out to replace. I saw it in the browser, the same in 1.8.1 and 1.8.2. My code finds it for all 27 units that moved. By program is the lens that the page opens with, so readers will meet it. The cause: `trendSelection` works out `moved` only when the unit itself was selected in a lens that places it by year, not when an area is a step inside the unit.
2. **"Published as" sometimes gives our words, not the City's. Low to medium: it's a wrong quotation, though no figure is affected. New in titles, citations, saved charts and downloads. The lines one level up already said it in 1.8.1.**
   - By functions, under the City service groupings, we add the program's name to a service name that several programs share. The sentence gives it as published: "Published as Corporate Accounts (Non-Program Expenditures) (2019 to 2026)." The City's name is "Corporate Accounts", so this service was never renamed. Nine service names are affected, such as "FIFA World Cup", "Facilities Management" and "Homeless and Housing First Solutions". One is "Published as Not assigned (Seniors Services and Long-Term Care) (2023)", where the City gave no service at all.
   - By inputs, Internal transfers › Parking Authority dividend › Dividend To City (added) says "Published as (added) Dividend To City (2022 to 2026)." That row is ours.
   - To fix it, compare and quote the City's label, and leave out added rows.
3. **In Revenues and Internal transfers, the years can be too few. Low. New in the title.** The sentence looks only at years with rows of the measure shown, but it reads as a statement about the unit. In 36 of the 5,616 trends it's short. Revenues of the Toronto and Region Conservation Authority: "Published as Toronto & Region Conservation Authority (2019)". It had that name until 2024. Internal transfers of 311 Toronto, from Internal Corporate Services: "leaves out 2023, when Customer Experience is under … Corporate Services". It's there from 2023 to 2026, and all four years are dashes. The Report's list covers expenses only, and doesn't say that other measures differ. To fix it, take names and places from all of the unit's rows.
4. **Two different downloads have the same file name. Low, and older.** Parks and Recreation in 2026, "As published" (one year of figures) and "In the 2026 structure" (eight years), both download as `budgetpedia-toronto-2019-2026-city-operations-community-and-emergency-services-parks-and-recreation-trend-table.csv`. The new line sends readers from the first to the second. The name doesn't give the measure either. The heading inside the file does tell them apart. The brief asked only that different selections differ, and they do.
5. **On a phone, the new sentences run off the side. Low. The layout is older.** At 412 and 360 pixels, the small print is part of the chart, and the chart is wider than the screen. A reader has to scroll sideways to read "This trend leaves out …". The line that points to "Years" does wrap. The page itself isn't too wide, but the Report's "the text wraps, and nothing runs off the side" isn't right for the title.
6. **A renamed area reads as a move. Low, and for Henrik to judge.** Internal Corporate Services became Corporate Services in 2023, which `mappings/codes.org-areas.csv` calls a pure rename. So six units, such as Fleet and Technology Services, "leave out" years because they are "under" the other name. That's true as written, but a reader may think that they moved.
7. **Small wording points. Low.** Two names used in one year are joined by " / " without a word about why: "FIFA / FIFA World Cup (2025)". Past years are in the present tense: "leaves out 2019 to 2022, when Toronto Fire Services is under …". "Was under" would read better for years gone by.

**The Report's claims**

- **True, by my own tests:** no amount changed, all 96 sentences in the list, the same sentences in staffing and the money measures, the switch that keeps the unit, the file names, the date in "Groupings as of", and the breadcrumb's older name after a switch.
- **True, from the logs only:** 2,317 selections, 18,482 trends, 10,014 lines opened, the staffing and money checks, and the 16 faults noticed.
- **Not quite right:** the phone (finding 5).
- **Less than the whole:** the list shown to Henrik has only units and areas, for expenses. Renamed services, activities and categories get the sentence too: 341 titles in all, over the six lenses, by my count. The Report says so only in general, and that's where finding 2 is.

**Not checked:** Safari and Firefox, a real phone, a printer, the PNG picture, the type check, lint, and `check_support.mjs`. I ran only checks 12 to 14 of `check_trend.mjs`, in a small part (1/60), and they passed. I didn't repeat the six full parts, check 15, `check_staffing.mjs`, `check_all_money.mjs` or the faults put in on purpose. Nobody has run checks 1 to 14 in full on e8a63b6. My own comparison with 1.8.1 on that code covers 492 trends.

## After the review

2026-12-28, by the planner session (Opus), in bb4e51b and the commit after it. Not deployed. Another session hasn't looked at these fixes yet.

- **Finding 1, fixed.** When a program, service or activity is selected by any lens and an area is then opened inside it, the trend says which years are left out and where the unit is in them. Staffing gives the same reason. The line that points to "In the 2026 structure" shows for amounts broken down By org units. The other views of such a selection have no Years choice, so nothing points to one.
- **Finding 2, fixed.** "Published as" gives only the City's labels. It leaves out the program's name that we add to a shared service name, our added rows, and "Not assigned".
- **Finding 3, fixed.** The names and years come from all the unit's rows, whichever measure is shown.
- **Finding 4, fixed.** File names from the 2026 structure end their selection with `-2026-structure`. The name still doesn't give the measure.
- **Finding 5, not changed.** The Report is wrong there: on a phone, the page fits the screen, but the small print in the chart has to be scrolled sideways. That layout is older.
- **Finding 6, changed at Henrik's request (2026-12-28).** For the six units in Corporate Services, the sentence now says that the area was renamed: "This trend leaves out 2019 to 2022, because the area Internal Corporate Services was renamed Corporate Services in the 2023 budget." The export takes this from `mappings/codes.org-areas.csv`, where one code has two names. No mapping was changed. An area selected by itself still doesn't say that it was renamed, as before.
- **Finding 7, changed in part at Henrik's request.** Past years now say "was under". A place that the unit is still in, in the 2026 budget, keeps "is under". Two names used in one year are still joined by " / ".

The list of sentences above has the new words. Before them, it was the same as the one in 542dd79.

**Checks on these fixes so far**

- **New check 16:** every name under "Published as" is the City's label in `working/`, at that level, in each of its years. All six parts pass.
- **Check 12** also takes revenues, transfers, and the two ways into an area from finding 1. It also builds the whole sentence about the years left out from `mappings/`, and compares it. **Check 15** now fails when a trend leaves out years and the page doesn't say how to see them.
- **Faults put in on purpose:** seven more, against checks 12, 15 and 16. Six were noticed at first. The seventh, a missing pointer, led to the change in check 15, which now notices it.
- **Types and lint:** the type check passes, and lint gives the same 31 warnings.

## Second review

2026-12-28, by the same separate Claude session (Opus) that wrote "Review", of bb4e51b and 1c2723a, against e023e71. I built the expected sentences with my own code from `mappings/` and `output/`, and looked the names up in `working/`. I didn't use `check_trend.mjs`.

**Verdict: nothing has to stop the deploy. No amount changed, no sentence that I read is false, and findings 1 to 4 are fixed as reported. But I would fix the new finding 1 first.** It's the one place I found where a reader is worse off than on the live 1.8.1. The fix for the old finding 2 caused it.

**Findings, the most serious first**

1. **Lines with the same service name can't be told apart any more. Low to medium. New.** Choose By functions with the City's service groupings, then "Corporate accounts (not services)", then Trend. The table has three lines: "Corporate Accounts (S012)", "Corporate Accounts (S071)" and "Corporate Accounts (S072)", $367.6, $283.4 and $54.1 million in 2026. In 1.8.1, the words under each gave its program: "Published as Corporate Accounts (Non-Program Expenditures) (2019 to 2026)". Those words were wrong as a quotation, so they were rightly taken out, but nothing replaced them. Our codes mean nothing to a reader. The downloaded table loses the names too. The same happens to seven "FIFA World Cup" lines and two "Facilities Management" lines, and to the corporate accounts By org units, broken down By functions. Where a line opens, the breadcrumb does give the program. To fix it, put the program's name in the line's name in place of the code, as the outliner does, and not under "Published as".
2. **In staffing and the two measures of all the money, the old finding 1 says why, but not what to do. Low.** Choose By program, 2019, Parks, Forestry & Recreation, with the step "Community and Social Services". The sentence and the staffing reason are right. The line that points to "In the 2026 structure" doesn't show, because those views have no Years choice for this selection. It's the same for amounts, if they are broken down by something other than By org units. So "The line that points … shows too" is true only for amounts broken down By org units. Check 15 doesn't notice, because it always asks with that breakdown.
3. **Small wording points. Low.**
   - For a renamed area, staffing gives the years twice: "No staffing measure, 2019 to 2022: This trend leaves out 2019 to 2022, because its area, …".
   - By program, with the area as the last step, the title is the area. "Its area, Internal Corporate Services, was renamed" then follows a title that is that area. It's true, but it reads oddly.
   - By org units, the agency rows of Sankofa Square, TO Live, and Toronto and Region Conservation Authority have no "Published as" in years when the program had an older name, such as 2019. The program below them has it. That's older than these fixes.
4. **A slip in "After the review".** The text about check 12 has an unclosed bold mark, so the rest of that line shows wrongly.

**The first review's findings**

| Finding | Now |
|---|---|
| 1. By program, then an area | Fixed for amounts, staffing and the money measures, in every unit and place I tried, both orders of steps. The pointer is missing in some views (finding 2 above) |
| 2. Our words as the City's names | Fixed. 2,781 quoted names looked up in `working/`, by column and year: none wrong. It has the side effect in finding 1 above |
| 3. Too few years in Revenues and Internal transfers | Fixed. The sentences are the same for all four measures |
| 4. The same file name for two structures | Fixed, by reading the code. The suffix also covers an area opened as a step |
| 5. Phone | Not changed, as reported |
| 6. Renamed area | Changed. It shows for exactly six units: Corporate Real Estate Management, Technology Services, Customer Experience, Fleet Services, Environment, Climate and Forestry, and Toronto Cyber Security. The mapping calls it a pure rename from 2023 |
| 7. Wording | "Was under" is right wherever I looked. " / " remains, as reported |

**What I checked, and how**

- **The sentences.** 5,376 selections, in eight ways of reaching a unit (By org units, By program, By functions, with and without steps), each for four measures. All the sentences about years left out are what I expected, and I read each different one. Staffing gives the reason for exactly the years that are elsewhere, with no count in them. "In the 2026 structure" never says that years are left out.
- **All six lenses.** 13,654 selections. Compared with the first version, 21 "Published as" sentences changed, all of them corrections. No title changed, and no selection is gone.
- **The amounts.** 804 trends from 2019, 2023 and 2026, over all lenses and four measures, against e023e71: the levels, lines, line names, amounts and totals are the same. Only the words under lines changed.
- **Switching structure.** By org units, 2019 and 2023, every path in both directions: each agency, program and service keeps its rows. By program with an area step, 2019 in both directions, and 2025 to the 2026 structure: every program keeps its rows. By functions with an area step, services in 2023, to the 2026 structure: the same.
- **`lenses.json`.** Only the list of renamed areas and the date of `codes.org-areas.csv` were added. No file in `mappings/` changed.

**The claims in "After the review"** are right, except the one about the pointer (finding 2). I took these from the text only: check 16's six parts, the seven faults, the type check and the lint count.

**Not checked:** I used no browser, build or server this time, so I haven't seen the new words, the pointer or the file names on the page, on a computer or a phone. Not run: the type check, lint, and the full checks, which were still running when I finished. File names were read in the code, not generated again. I didn't try the new sentences with a filter on. The commit after these, 2db3d70 (front page date and changelog), wasn't part of this review.

## After the second review

2026-12-28, by the planner session (Opus). The full checks, run at the same time, failed on finding 1 too: check 9, because a line's name didn't lead to the name that opens.

- **Finding 1, fixed.** Lines with the same service name now take the outliner's label, with the program's name: "Corporate Accounts (Non-Program Expenditures)". "Published as" still gives only the City's names. A link from before that names a line by its code still finds it. Inside such a line, the title is still "Corporate Accounts", as in 1.8.1, and the breadcrumb gives the program.
- **Finding 2, the claim corrected above.** The page points to a choice only where the choice is on the page.
- **Finding 3, fixed in part.** The sentence now says "because the area Internal Corporate Services was renamed …", which also reads well where the title is that area. Staffing no longer gives the years twice. The agency rows of three units still have no "Published as" for older years, as before these fixes.
- **Finding 4, fixed.**
- **`check_trend.mjs`:** check 9 fails when a line has a code in its name. Check 1 now compares names apart from everything else: each old name must still find its line, and each of the City's published names must still be there, for the same years or more.

## Third review

2026-12-28, by the same separate Claude session (Opus), of 22ad16d against 2db3d70, by reading only. Then of de74959, which has the fixes: I read all of its code, and ran part of what I had planned. The rest wasn't run, because the full checks needed the machine again.

**Verdict: no, nothing has to stop the deploy, if the full checks now running on de74959 pass.** I found nothing wrong in the code, and no link that stops working.

**What I ran on de74959.** My own script compared 1,522 trends (22,565 lines) with 2db3d70. They cover expenses and revenues, for the whole City and selections one or two levels down, by the lens's own lines and by the City's services:

| Lens | Years selected in |
|---|---|
| City's services | 2019, 2023, 2026 |
| Org units, as published | 2024 |
| Org units, in the 2026 structure | 2022 |
| Expense and revenue groups | 2026 |
| Functions | 2025 |
| Inputs | 2021, 2026 |

- **No faults.** The amounts, the order of the lines, "Published as" and the years left out are the same as in 2db3d70.
- **Names.** No name has a code in it, and no two lines of a trend share a name. Only the 13 lines of the three shared services changed their names. Each has the program that its own rows have in their latest year. I took this from the rows, not from `mappings/`, so it's separate from check 17.
- **Links.** Each line's name in 2db3d70, those with a code included, still finds the same line.

**Check 17 is sound,** from reading it. I didn't run it. It works out each service from the amounts of its rows, and takes the names from `mappings/` without the dashboard's code. It closes the three gaps in finding 1. Its limits, none of which has to be fixed before the deploy:

- It compares the names of services only. For programs and activities, it checks only that no two lines share a name, and the names under them.
- It doesn't try filters, steps, net or transfers, or a selection below a program, such as a service.
- Two services with the same amounts in every year could pass with each other's names.
- It accepts any name that a service has had, not only the latest.

The addition to check 12 is right too: it builds the reason from the files. So is the one-line change in `model.ts`: it gives back the plain name to lines that have no code, and touches no others. I read both, and didn't test them.

**Findings on 22ad16d, the most serious first.** What was done about each is in "After the third review".

1. **The checks would not notice a wrong name on these lines. Low to medium for the checks. I see no such fault in the code.**
   - **A code could come back.** "Check 9 fails when a line has a code in its name" is true only for another lens's breakdown, or inside a step. The test sits inside that condition, and looks only at lines that open. By functions with its own lines, the case in my second review, isn't tested. Check 1 accepts it too, because a name that is the same as in 1.8.1 passes.
   - **The wrong program could be shown.** If "Corporate Accounts (S012)" were called "Corporate Accounts (Non-Program Revenues)", check 1 would pass, because it asks only that the name starts with "Corporate Accounts (". Check 9 would pass too, because the right label is still among the line's other names.
   - **A name could be added under a line.** Check 1 now looks only for published names that were lost. Check 16 reads the names of a selection, not those of the lines.
   - To close all three: for every line in every lens, compare its name with the service and program of its own rows, and look up its "Published as" names as check 16 does.
2. **One line's name is only right from 2020. Low.** "Facilities Management (Corporate Real Estate Management)" has $73 million for 2019. In 2019 that service was in Facilities, Real Estate, Environment & Energy (`mappings/codes.services.csv`, S028). The name comes from the latest year. It's still much better than a code.
3. **`CHANGELOG.md` doesn't mention the new line names. Low.** They change what a reader sees in the table, the chart and the downloaded file, against the live 1.8.1.
4. **Check 12 doesn't cover the new staffing words. Low.** It builds the sentence under the title, not the reason given in staffing. From the code, that reason now reads "No staffing measure, 2019 to 2022: The area Internal Corporate Services was renamed Corporate Services in the 2023 budget." That's true, and the years are no longer repeated. By itself it doesn't say that the trend leaves those years out, but the sentence under the title does.

**The questions asked**

- **The code.** Lines with one name take the latest label from the outliner, and fall back to the code if there is none, or if two lines would still be alike. By the tables in `mappings/`, only three service names are shared by services placed under one heading: Corporate Accounts (four), FIFA World Cup (seven) and Facilities Management (two). All are shared in 2026 too, so all should get a program's name. "Published as" is worked out as before.
- **Links.** Only the `lines=` part of a link holds line names. The old name with the code is kept as another name for the line, so it should still be found. A line's present name is tried first, so the added names can't take a link away from another line.
- **Check 1.** It still compares amounts, totals, levels and the order of the lines exactly. It excuses the loss of names that end in brackets, as ours. No name in the City's code tables ends that way, so nothing of the City's is excused.
- **The report's claims** are right, except that check 9 covers less than it says (finding 1). I haven't seen the log of the failure in check 9.

**Planned but not run:**

- The line names in 1.8.1. Check 1 looks these up in the full run.
- The staffing reason for the six units. Check 12 now does this.
- The same comparison with a filter on. No check of the line names covers it.
- The other years in each lens. Checks 1 and 17 cover them.

**Not checked:** the page in a browser or on a phone, including how the longer names fit in the chart, and the type check and lint.

## After the third review

2026-12-28, by the planner session (Opus).

- **Finding 1, fixed.** Check 17 compares each line's name with the service whose rows give its amounts, and with the program that had it last, both read from `mappings/`. A code, or another program's name, fails. So do two lines with the same name, and a "Published as" name under a line that isn't in `working/`. It noticed a fault of each kind put into a copy of the code.
- **Finding 2, not changed.** A line has one name for all the years, the latest, as elsewhere in Trend.
- **Finding 3, fixed.** `CHANGELOG.md` now has the new line names.
- **Finding 4, fixed.** Check 12 also builds the reason in staffing for a renamed area, and compares it.
- **From the full checks on 22ad16d:** check 1 failed for one selection, the whole City by inputs, where the lines "revenue" and "expense" had lost their other names, "Revenues" and "Expenses". The page doesn't use those lines (it draws that trend another way), but the names are back. Check 1 no longer expects them under "Published as", because they are our words. Everything else passed, the staffing and all-money checks included.
