---
title: "How the budget adds up to the property tax": a one-page view in the dashboard, for one year or two
status: done
written: 2026-12-25
written_at: 4d71f8d
depends_on: pbrief-018 (done, approved 2026-12-25), cbrief-058
---

# cbrief-060: How the budget adds up to the property tax

## Brief

**Goal:** one page in the dashboard shows, for the whole City, what each group needs from taxes and general revenue, what the corporate accounts provide, and the property tax that pays the rest. It works for one year, or for two years side by side.

**The design is [pbrief-018](pbrief-018-support-table.md)'s,** in its Report and Approval. This brief says how to build it, and doesn't repeat it. The mock-up, [notes/2026-12-25-support-table-mockup.html](../notes/2026-12-25-support-table-mockup.html), version B, shows the layout and has the full wording of the notes. Version A isn't built.

**Approval,** in pbrief-018's session, 2026-12-25: "yes to all eight recommendations and the wording", then "yes, the design is final and I approve the rules". The rules are the ones that sort the corporate accounts' rows into 12 parts, in pbrief-018's Report under "The rule for each figure". Words that aren't in the design, such as the tab's name, are the planner's: list them in the Report.

**Inputs:** `output/{year}.normalized-budget.csv`; `mappings/program-organization.csv`, `program-filters.csv` and `codes.programs.csv`; the price and population tables that the dashboard uses; `scripts/export_dashboard.py`; and in `web/dashboard/src/`: `App.tsx`, `url.ts`, `data.ts`, `model.ts`, `Dialogs.tsx`, `PhoneView.tsx`, `about.md` and `index.css`. Also `web/public/index.html`.

**New files:** `mappings/support-parts.csv`, `mappings/support-successors.csv`, `mappings/support-notes.csv`, `scripts/export_support.py`, and a view in `web/dashboard/src/`.

### 1. The mappings, so that nothing is fixed in code

- **`support-parts.csv`:** the approved rules for the corporate accounts' 12 parts, from "The rule for each figure" in pbrief-018's Report: the part, its order, its side (in or out), what it counts as (costs, revenue, set aside, drawn), what it matches (`adj_type`, `adj_category`, `group`, `flag`, and program codes to include or leave out), the reason, the source and the status. No rule depends on the year.
- **Name every label, so that a new one stops the build.** The approved rules have two that take "every other" row. Write out what they match today, in all eight years:
  - *Other costs:* the expense groups "Internal charges", "Offsets", "Direct service costs", "Outsourcing" and "Grants and transfers", and the one P30 row in "User fees and licences".
  - *Set aside,* outside the corporate accounts: "Contributions to reserves", "To capital", "Debt principal" (2022 only), and "Parking Authority dividend" in P51. *Drawn:* "Contributions from reserves", and "Parking Authority earlier earnings" in P51 (2021 only).
- **`support-successors.csv`:** for a program found only in earlier years, the program whose group it takes. One row now: `P13` takes the group of `P12`.
- **`support-notes.csv`:** the six dated notes in the mock-up, with their kind (break or period), years, source and status. Social housing also needs its condition: only when the earlier year is 2021 or before and the later one is 2024 or after. The notes that always show, or show for one year, two years or a choice of dollars, can stay in the page's code, with their amounts worked out from the data.
- **Groups come from `program-organization.csv`:** the area, or "Agencies" for every agency. The rate-supported programs come from `program-filters.csv`, and the corporate accounts from the group of that name. So a change in those files changes this page too.

### 2. The figures

- `scripts/export_support.py` works out each program's three figures for each year (costs beyond its own revenue, set aside, drawn from reserves), the 12 parts, the property tax, and the special levies. It writes one small file for the dashboard, which `export_dashboard.py` includes, so that the page doesn't have to load eight yearly files.
- It stops, and writes nothing, if any of these fails, in any year:
  - every row of the year is used once, and every row of the corporate accounts, apart from the property tax, fits exactly one part
  - the groups, the corporate accounts, the rate-supported programs and the property tax add up to zero, within a dollar
  - the 12 parts add up to the corporate accounts' three figures
  - every program has a group, or a successor with one, in every later year
- **The property tax** is every row in the group "Property tax and special levies", taken out before anything else. **The special levies' amount,** for the note, is the P32 contribution to reserves, not a tax row.
- Keep each figure to the cent, and round only on the page.

### 3. The page

- **Its own address,** `?view=property-tax`, with the year, the year compared with, the choice of dollars and the opened rows in the address, so that Back, bookmarks and copied links work. A year that can't be used, or an unknown row, falls back quietly, as elsewhere. Links made before still open what they did.
- **A tab in the header,** beside "Overview" and "Dashboard". The planner's suggestion for its name: "Property tax". The Select panel, the settings bar and the other views aren't shown on this page.
- **Choices at the top:** the year, "Compare with" (an earlier year, or nothing), and the dollars. The page opens on 2026, by itself, in dollars as budgeted.
- **Rows that open** are buttons, with `aria-expanded`, and work from the keyboard. "Open all" and "Close all" are there too.
- **It's a real table,** with row and column headings that a screen reader can use. On a phone, each row's middle figures move under its name, as in the mock-up, without losing those headings. The page doesn't scroll sideways at 320 pixels.
- **Nothing is negative.** A surplus is in words, such as "provides 16.1" or "surplus of 5.0". Check the opened groups in two years, and Development and Growth Services in 2020 and 2021.
- **"Download the table"** gives the rows shown, opened or not, with plain numbers, the unit, and the same heading lines and `produced_on` date as the other downloads. **"Cite"** and **the link to this view** work as elsewhere.
- **Print:** with the rows closed, one letter page, for one year or two, from a computer and from a phone. With rows opened it may take more, without cutting a row in half.

### 4. The front page and About

- The front page links to this page, near the chart. The words, approved (Henrik, 2026-12-25): "How the budget adds up to the property tax: what each part of the City needs, and who pays, on one page." The deploy changes the "Last updated" line, not this brief.
- About gains a short section: what the page shows, that it's approved budgets and one pool of taxes, how the City's groups are used in two years, and links to the three new mapping files.

**Version:** 1.5.0.

**Checks**

- **Every figure** for every program, group and part, in all eight years, against `output/` with a separate script, and against the mock-up. Explain any difference.
- **The corporate accounts** against pbrief-018's eight-year table: provides 9.2, 80.0, 1,230.0, 1,035.1, 739.8, 307.6, 292.6 and 636.9 ($ millions). The planner got the same from the approved rules with a separate script.
- **All 28 pairs of years,** in all three kinds of dollars: every pair adds up to both years' property tax, and every change is the later figure less the earlier one.
- **The remainder** for each program is the same as the dashboard's "Taxes and general revenue" under "Where all the money comes from".
- **The checks in part 2 fail when they should:** try each with a broken copy of a mapping, outside the repository.
- **Notes:** list which ones show for each year and each pair, against `support-notes.csv`.
- **On the page:** at 320, 360, 390 and 430 pixels upright, 844 sideways, a tablet and a computer, with rows closed and open. Keyboard, Back and Forward, a copied link, the download, "Cite" and printing.
- **Nothing else moved:** the other views' figures, downloads and links are the same as in the version before.
- The type check and the build pass, with no console errors.

**Machine time:** Workboxes has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers. Run one browser at a time. Never use ports 8080 or 9223.

**Out of scope:** "what if"; the function groupings as rows; a yearly PDF or `.ods`; any change to `output/`; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, and the work is committed. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

### Where this stands (2026-12-25)

**All four parts are done, and the changes that two reviews asked for are made** (see the next three parts). Version 1.5.0 is committed (a067e32, 17abd75, bb966a3, 875f20b, 9c285c8 and ba7b2cf; after the first review 9014ee3, 5778eb5 and 4763e63; after the second a198bcd and ed6a138; in the last round 607e489, be9f9f1 and e542587). Not pushed and not deployed. Henrik still has to approve the wording below. After that, what remains is the statuses, the front page's date and the final build. Question 5 is for a later update.

- **Model:** Claude Opus 5.6, one agent, no subagents. No usage readings were available.
- **New files:** `mappings/support-parts.csv`, `support-successors.csv` and `support-notes.csv`; `scripts/export_support.py`, which `export_dashboard.py` runs; `web/dashboard/public/data/support.json` (79 KB); `support.ts`, `SupportView.tsx` and `Header.tsx` in `web/dashboard/src/`; and `ai-scripts/check_support.mjs`.
- **To see it:** `/dashboard/?view=property-tax`, the "Property tax" tab, or the front page's new link.

### After the review (2026-12-25)

I checked each finding against the files and agree with all of them. For finding 2 I changed the suggested words. Every new text is proposed, not approved.

| Finding | Result |
|---|---|
| 1. Social housing note | **Changed**, to the text recommended in question 1. Its last sentence holds in all 9 pairs that show it: social housing's $341.3 to $369.8 million is in the shelter division's figure in 2019 to 2021, and from 2024 the two divisions are in different groups |
| 2. Federal shelter note | **Changed**, to a period note for 2024. It now shows in 2024 alone and in the 7 pairs with 2024, and in no others. The review's sentence about the other years is left out: the corporate accounts also have $26.5 million of federal grants in 2025 whose purpose the file doesn't show, and the shelter division's federal money before 2022 includes social housing. The new text compares 2024 only with itself, so it holds beside any year |
| 3. COVID-19 reason | **Changed:** "but didn't yet have all of it". True in each year: about 60% was secured in 2021, $19 million of $1,399.1 million three weeks before the 2022 vote, and part had been promised in 2023 |
| 4. New wording | Waits for Henrik |
| 5. Source and status cells | **Added** to the list below |
| 6. Front page date | The planner's, at the deploy |
| 7. Row buttons on phones | **Changed.** Upright, a row can be tapped on 40 pixels or more, and the table is the same length as before. Sideways it's 36 or 37 pixels, and the closed table is 69 to 83 pixels longer (11 to 17%). 40 there would have added up to 24% |
| 8. Missing stops | **Added:** a successor without a note, reason or source; a limit on a period note; and a limit that isn't a year on its own side of the break, from 2019 to 2026 |
| 9. "Waiting for Henrik" | **Changed.** It now counts every row with something still proposed: 22, 1 and 6 |
| 10 and 11. Shared and approved words | Proposals only at first. **Changed** after the second review, as the next part says |
| 12. Many rows open | Left as it is |
| 13. Sideways scroll at 950 to 953 pixels | **Changed.** "About" now ends 9 pixels or more inside the edge at every width from 951, and 10 at 950 on the dashboard's views. The property tax page's header takes two lines at 950 and below, as before |

**One slip:** two of my headless browsers ran at the same time for a short time. The print check took longer than its limit and went on in the background while the next check started. Both passed, and each uses its own browser and files.

### After the second review (2026-12-25)

The second review found four sentences to settle. The planner chose the words. They're in the files as proposals, with my proposals for internal charges and the shared words. The complete texts, old and new, are in the wording list below.

| Text | Result |
|---|---|
| Water, waste and parking | **Changed:** "Together, " is new. True in all 8 years. Together the three earn $1,014.8 to $1,268.5 million beyond their costs, all of it is put aside, and most of it is for capital. In 2021 the Parking Authority has a shortfall of $2.2 million, but the three together put aside $1,023.9 million. The corporate accounts receive the dividend in every year, from $7.1 million (2022) to $59.4 million (2026), and $12.0 million in 2021 |
| The download's second line, one year | **Changed:** "except in 2021" is new. The Authority's own budget has the dividend in the other 7 years |
| Urban Forestry | **Changed.** True in the 7 pairs that show it, in all three kinds of dollars |
| Court fines | **Changed.** True in the 12 pairs |
| Internal charges | **Changed.** True in the 7 pairs. That group recovered $129.3 million in 2019 and $55.8 million in 2020, and the groups with the divisions that it charged were charged less |
| "Copy link", "Cite" and About | **Changed.** The first two are also on the dashboard's other views |

**My earlier proposal for parking was wrong.** It said "The 2021 budget had none". I had looked only at the Authority's own rows, and not at the corporate accounts, which receive a $12.0 million dividend that year (row 4981).

**The other sentences, checked for the same two faults:** a direction that the table can contradict, and a statement that isn't true in every year shown. I compared every direction with the table in the 108 views (8 years and 28 pairs, 3 kinds of dollars), and the other statements with `output/` for each year. Three had something to settle. Two are changed in the last round, below, and the third is in question 5. The rest hold. Two of them needed a closer look:
- *Social housing:* "too low" and "too high" hold in all 9 pairs that show it, in all three kinds of dollars. They compare the change with what it would have been without the move, so the direction of the change doesn't matter.
- *The line above two years* ("When the groups need more, the corporate accounts provide more, property tax rises, or both"): the groups need more in 67 of the 84 views of pairs, and the sentence is true in each. In the other 17 they need less, and the sentence says nothing about that.

### The last round (2026-12-25)

The planner asked for the first two texts that question 5 had. Both are in the files, as proposals. Neither changes a figure.

- **The COVID-19 note.** Tested for 2021, 2022 and 2023 alone and in all 18 pairs. **One word differs from the text that I had suggested:** "Most of it is in the corporate accounts", not "All of it". "All of it" was also in the approved text, and it isn't so.
  - *Why not "all":* some programs have COVID-19 money from the two governments in their own budgets. Toronto Public Health has about $6.0 million a year for reopening schools (2021 row 14413, 2022 row 19422, 2023 row 16719), and federal money for an isolation centre (its budget notes: 2021, PDF p. 12; 2022, p. 21; 2023, p. 18). The shelter division has $39.1 million in 2021 (its budget notes, PDF p. 23).
  - *Why not "almost all":* Employment and Social Services' notes also list $75.0 million (2021, PDF p. 20) and $77.0 million (2022, p. 21) of revenue for a higher caseload, which some would count.
  - *"Provide more than they would have without it"* is true in each year. The corporate accounts provide $1,230.0, $1,035.1 and $739.8 million. Without the support they would need $288.9, $363.9 and $193.0 million.
  - *"Need more than they would have"* rests on the programs' budget notes, such as Public Health's net effect of $59.6 million in 2022 and $87.4 million in 2023.
- **The new last note,** "Amounts in these notes aren’t adjusted for inflation or population." It shows in 2026 dollars and per 100,000 population, and only when another note on the page has an amount. The special levies note always has one, so today it shows in every view with those two choices. It reads correctly beside the dashboard's own words for them, on the page, in the citation and in the download.
- **Prints.** The longer notes pushed 12 of the 216 closed prints onto a second page, by two lines: one year alone, in 2026 dollars or, for 2026, per 100,000 population. I tightened the spacing in this page's own print rules. All 216 are one page again.

### Questions, each with a recommendation

1. **Words that Henrik approved earlier, and that are changed in the files as proposals:** seven notes, and two of the dashboard's own sentences. The first part of the wording list has the old words beside the new. *Recommended:* approve all nine. The reasons:
   - *Social housing:* the approved text gave $777.2 million, which is the net budget of the whole shelter division in 2021 ($777,271,918). The social housing service was $369.8 million ($369,840,448). "Rises too little" didn't fit a pair such as 2021 and 2026, where that group falls by 341.0.
   - *Federal shelter support:* the approved text was true only when the earlier year is 2024, and it was missing when 2024 is the later year or alone.
   - *Internal charges:* some of the groups that "need less" need more in the table, because other things changed too.
   - *Court fines:* the corporate accounts "provide more", but in the table they provide less in 7 of the 12 pairs that show the note.
   - *Urban Forestry:* the group with Parks and Recreation "rises by that much less", but in budgeted dollars it falls in 5 of the 7 pairs.
   - *Water, waste and parking:* in 2021 the Parking Authority had a shortfall, so the sentence is true only of the three together.
   - *COVID-19 support:* the corporate accounts "provide more", but in the table they provide less in 12 of the 18 pairs that show the note. And "All of it is in the corporate accounts" isn't so, as the last round found.
   - *"Copy link" and "Cite":* they said that the link opens the dashboard, and the new page is beside the dashboard.
   - The old texts of the notes are also in pbrief-018 and its mock-up.
2. **The new wording, below.** *Recommended:* approve it as one list.
3. **Amounts in the notes' text.** The brief says that the mapping files hold no amounts, but four notes quote one. *Recommended:* keep them, as `trend-notes.csv` does. No script reads them as figures.
4. **The move of most of the ferry budget in 2026,** from Parks and Recreation to Fleet Services, about $6.3 million, has no note here. The design doesn't list it, not even among the ones too small for a note. *Recommended:* no note on this page. The dashboard already has one.
5. **For a later update.** Nothing is changed for these. *Recommended:* take up both after 1.5.0.
   - *The Parking Authority in 2021, one year, with the row opened:* its shortfall of 2.2 is covered under "Drawn from reserves". By our reading that money is what the Authority earned in earlier years, not a draw from a reserve. Only the mapping file says so. Suggested, as one more note for 2021 alone: "In 2021 the Parking Authority budgeted a shortfall of $2.2 million. We show it as covered from what it earned in earlier years, under “Drawn from reserves”."
   - *The dashboard's own COVID-19 note* (`trend-notes.csv`, `covid-support-2021-2023-from`, live now) says of the corporate accounts' three amounts, "It is all in the City's corporate accounts, not divided among the programs". That's true of those amounts, but a reader could take it to mean that no program had any COVID-19 money, and some did.

### New words, for approval

Everything in the table, its headings, the choices at the top and the notes under it is in the approved mock-up, word for word, except the seven notes in the first part and the new last note. This is the complete list of what isn't, as the files have it now. The suggestion in question 5 isn't in the files.

**Changes to words that Henrik approved earlier.** Everything after this part is new, and replaces nothing that was approved.

*Seven notes under the table* (approved in pbrief-018)
- COVID-19 support:
  - Old: "From 2021 to 2023 the City expected COVID-19 support from the federal and provincial governments. All of it is in the corporate accounts, so they provide more, and programs whose costs rose or revenue fell in the pandemic need more."
  - New: "From 2021 to 2023 the City expected COVID-19 support from the federal and provincial governments. Most of it is in the corporate accounts, so in those years they provide more than they would have without it, and programs whose costs rose or revenue fell in the pandemic need more than they would have."
- Social housing:
  - Old: "In 2022 most of the City’s social housing moved from the shelter division to the Housing Secretariat ($777.2 million of net budget in 2021), and the two are now in different groups. So the group with the shelter division rises too little here, and Development and Growth Services too much."
  - New: "In 2022 most of the City’s social housing moved from the shelter division to the Housing Secretariat ($369.8 million of net budget in 2021), and the two are now in different groups. So the change is too low here for the group with the shelter division, and too high for Development and Growth Services."
- Federal shelter support (it also shows in other years now: 2024 alone, and any pair with 2024):
  - Old: "Federal money for sheltering refugee claimants ($250.3 million in 2024, by our reading) was in the corporate accounts in 2024, and is in the shelter division’s budget from 2025. So that division needs less, and the corporate accounts provide less."
  - New: "In 2024 federal money for sheltering refugee claimants ($250.3 million, by our reading) was in the corporate accounts, not in the shelter division’s budget. So in 2024 that division needs more, and the corporate accounts provide more, than if the money had been in the division’s budget."
- Internal charges:
  - Old: "In 2020 the City stopped charging between most of its tax-supported divisions. The group with the City’s internal services, such as real estate and technology, recovered less from the others, so it needs more, and the groups it used to charge need less."
  - New: "In 2020 the City stopped charging between most of its tax-supported divisions. The group with the City’s internal services, such as real estate and technology, recovered less from the others. So it needs more than it would have, and the groups it used to charge need less than they would have."
- Court fines:
  - Old: "We think that most of the drop in Court Services’ fines in 2025 ($69.3 million) is fines that moved to the corporate accounts. So Court Services needs more, and the corporate accounts provide more."
  - New: "We think that most of the drop in Court Services’ fines in 2025 ($69.3 million) is fines that moved to the corporate accounts. So Court Services needs more, and the corporate accounts provide more, than if the fines hadn’t moved."
- Urban Forestry:
  - Old: "In 2026 Urban Forestry ($46.9 million of net budget in 2025) moved from Parks and Recreation to Environment, Climate and Forestry, which is in another group. So Corporate Services rises by that much more, and the group with Parks and Recreation by that much less."
  - New: "In 2026 Urban Forestry ($46.9 million of net budget in 2025) moved from Parks and Recreation to Environment, Climate and Forestry, which is in another group. So the change is higher here for Corporate Services, and lower for the group with Parks and Recreation, than if it hadn’t moved."
- Water, waste and parking (one year):
  - Old: "Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside everything they earn beyond their costs, most of it for capital. The Parking Authority also pays the City a dividend, which the corporate accounts receive."
  - New: "Together, Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside everything they earn beyond their costs, most of it for capital. The Parking Authority also pays the City a dividend, which the corporate accounts receive."

*Two of the dashboard's own sentences* (live in 1.4.0, on every view)
- The tip on "Copy link to this view":
  - Old: "Copies this page's address, which opens the dashboard on this same view"
  - New: "Copies this page's address, which opens this same view"
- In the "Cite" window:
  - Old: "The link opens the dashboard on this same view."
  - New: "The link opens this same view."

**Header**
- The tab, and the link on phones: "Property tax"
- On phones, the dashboard's header has "Overview" and "Property tax". The new page's has "Overview" and "Dashboard".
- For screen readers, the group of links: "Pages"

**The page**
- A new note, the last one under the table, in 2026 dollars and per 100,000 population only. It's also in the print and the download: "Amounts in these notes aren’t adjusted for inflation or population."
- The browser tab's title: "How the budget adds up to the property tax, 2026 · Budgetpedia Toronto", and with two years "…, 2025 and 2026 · Budgetpedia Toronto"
- At the top of a print: "Budgetpedia Toronto · December 25, 2026"
- The citation: "Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statement of the City of Toronto's 2026 approved operating budget, revision 4. How the budget adds up to the property tax, in dollars of each year. Statement base: City of Toronto budgets. Groupings as of December 25, 2026. Budgetpedia dashboard version 1.5.0 (beta). [address] (retrieved December 25, 2026)."
- The citation with two years: "… pro forma normalized statements of the City of Toronto's 2025 and 2026 approved operating budgets, revision 3 (2025) and revision 4 (2026). …", or "revision 3." where both have the same one
- The title of the "Cite" window: "Cite this table"
- At the foot, shortened from the dashboard's: "The figures are pro forma normalized statements: our rearrangement of the City of Toronto's approved operating budgets into ordinary income statements, partly estimated. Statement base: City of Toronto budgets. Groupings as of December 25, 2026."
- The rest is the dashboard's own, unchanged but for the two sentences above: the links for each year, "It's a draft, made with an AI assistant…", the version line, "Copy link to this view", "Save as PDF", "About", "Loading…" and "Try reloading the page."

**The download**
- File names: `property-tax-2026-table.csv` and `property-tax-2025-and-2026-table.csv`
- First line: "# How the budget adds up to the property tax. 2026 approved budget, in dollars of each year. Source: Budgetpedia Toronto, from City of Toronto budgets. From output/2026.normalized-budget.csv (2026-12-21). Groupings as of December 25, 2026. Budgetpedia dashboard version 1.5.0 (beta). [address]". With two years: "2025 and 2026 approved budgets", and "From output/2025.normalized-budget.csv and output/2026.normalized-budget.csv (2026-12-21)".
- Second line, one year: "# In every row, the costs beyond its own revenue, plus what is set aside, less what is drawn, are what it needs from taxes and general revenue. Costs below zero are revenue beyond its costs, and a need below zero is money that it provides. For the corporate accounts, what is set aside includes debt repayment, and what is drawn includes the parking dividend. For water, waste and parking, what is set aside includes that dividend, except in 2021."
- Second line, two years: "# A figure below zero is money that a row provides, or, in costs beyond its own revenue, a surplus. The change is the later year less the earlier one."
- Columns, one year: "Section", "Row", "Part of", "Costs beyond its own revenue", "Set aside for reserves and capital", "Drawn from reserves", "Needs from taxes and general revenue"
- Columns, two years: "Section", "Row", "Part of", the two years, "Change"
- In "Part of": a group's name; "Agencies: where the change comes from" and "Agencies: its programs", and the same for each group; "Corporate accounts: what comes in" and "Corporate accounts: what goes out"; "Water, waste and parking"
- In "Section": "Needs", "Provides", "Pays its own way", and nothing for "Property tax pays the rest"
- The page's notes are at the end, each after "# ".

**About,** a new section before "Staffing measures":

> **The property tax page**
>
> The *Property tax* page shows how the budget adds up to the property tax, for one year or two.
>
> - **What it shows.** What each group of programs needs from taxes and general revenue, how much of that the City's corporate accounts provide, and the property tax that pays the rest. Open a row to see its programs, or what comes into and goes out of the corporate accounts.
> - **What a group needs** is its costs beyond its own revenue, plus what it sets aside for reserves and capital, less what it draws from reserves. For each program, it's the same amount as *Taxes and general revenue* in *Where all the money comes from*. If a program takes in more than it uses, the page says how much it provides.
> - **These are approved budgets,** not what was actually spent.
> - **Most taxes go into one pool,** so the page doesn't say that a given tax pays for a given group.
> - **Two years use one set of groups.** The groups are the City's own, and they change. When you compare two years, both use the groups of the later year, so that a group holds the same programs in each. The City's own documents for the earlier year may group them differently.
> - **Water, waste and parking** pay their own way, so they are listed by themselves in one year, and left out when you compare two.
> - **The decisions behind it** are in three files, on GitHub: [which rows are in which part of the corporate accounts], [where a program that has ended is placed], and [the notes about particular years].

**The mapping files**

- *`support-parts.csv`, the reasons.* The 15 rows for the approved 12 parts have the status "approved (Henrik, 2026-12-25: the rule, in pbrief-018); the reason is proposed (cbrief-060)". The other seven rows are "proposed (cbrief-060)": they put the design's section 1 into rules. In the file's order:
  - Property tax (proposed row): "The figure that the page adds up to, so it is taken out before the parts are added up. It includes the special levies."
  - Land transfer tax: "Its own group in the statement."
  - COVID-19 support the City expected: "Its own group in the statement, in 2021 to 2023 only. The City expected this money when it set the budget, but didn’t yet have all of it."
  - Money from the federal and provincial governments: "Two groups in the statement, shown as one part."
  - Other revenue, such as investment income, fines and the hotel tax: "Every other revenue of the corporate accounts. In 2025 it is net of a row of the opposite sign in Non-Program Revenues, whose purpose the file doesn’t show."
  - Other revenue, such as investment income, fines and the hotel tax: "User fees in the corporate accounts, except the rebate in P30, which is a cost."
  - Drawn from reserves: "Money taken out of reserves to pay for the year’s budget."
  - Parking Authority dividend: "Money that the Toronto Parking Authority pays the City. It stays inside the City, so it isn’t revenue."
  - Interest on debt: "The interest part of the City’s debt payments. The split between interest and repayment is our estimate."
  - Debt repayment: "The rest of the debt payments. It repays borrowing, so it isn’t an expense."
  - Special levies, set aside for transit and housing projects: "The corporate account for the tax levy (P32) puts the whole of the special levies into reserves."
  - Set aside for other capital: "Money that goes straight to capital."
  - Set aside for other capital: "Contributions to reserves that we marked as capital from current: money for capital that goes through a reserve."
  - Set aside for reserves: "The other contributions to reserves. The rule names the flags that they have, so that a new flag stops the build."
  - Other costs, such as the solid waste rebate and insurance: "Every other cost of the corporate accounts, less the recoveries and charges to other programs that offset them."
  - Other costs, such as the solid waste rebate and insurance: "The solid waste rebate. The City lists it under revenues, with a positive amount, so it is a cost. There is one such row in every year."
  - Other programs, costs (proposed row): "What a program’s costs come to beyond its own revenue: its expenses, less the revenue in the next row of this table."
  - Other programs, costs (proposed row): "A program’s own revenue, which lowers what it needs."
  - Other programs, set aside (proposed row): "What a program puts into reserves and capital. Debt principal is one row, in 2022."
  - Other programs, set aside (proposed row): "The dividend that the Toronto Parking Authority pays to the City."
  - Other programs, drawn (proposed row): "What a program takes out of reserves."
  - Other programs, drawn (proposed row): "In 2021 the Toronto Parking Authority budgeted a deficit. We show it as covered from what the Authority earned in earlier years."
- *`support-parts.csv`, the "source" cells:*
  - "pbrief-018, section 1; output/2019 to 2026": Property tax; other programs, costs; other programs, set aside; other programs, set aside (Parking Authority dividend); other programs, drawn (6 rows)
  - "pbrief-018, the rule table; output/2019 to 2026": Land transfer tax; Money from the federal and provincial governments; Other revenue, such as investment income, fines and the hotel tax; Drawn from reserves; Parking Authority dividend; Special levies, set aside for transit and housing projects; Set aside for other capital; Set aside for reserves; Other costs, such as the solid waste rebate and insurance (12 rows)
  - "pbrief-018, the rule table; output/2021 to 2023": COVID-19 support the City expected (1 row)
  - "pbrief-018, the rule table; the page for each year in docs/": Interest on debt; Debt repayment (2 rows)
  - "pbrief-018, section 1; docs/2021-budget-restated.md; output/2021": other programs, drawn (Parking Authority earlier earnings) (1 row)
- *`support-parts.csv`, the "status" cells:* "proposed (cbrief-060)" (7 rows) and "approved (Henrik, 2026-12-25: the rule, in pbrief-018); the reason is proposed (cbrief-060)" (15 rows)
- *`support-successors.csv`, one row, proposed.* Its reason: "P13 is only in the 2019 budget. In 2020 it was split into P12 and P19 (Environment and Energy). When 2019 is compared with a later year, P13 goes in the group that holds P12 in that year. P19 is in the same group in every year from 2020 to 2026, so either one gives the same result." Its source: "mappings/codes.programs.csv; mappings/program-organization.csv; pbrief-018, item 6". Its status: "proposed (cbrief-060); the note is the approved wording of pbrief-018 (Henrik, 2026-12-25)"
- *`support-notes.csv`, six rows.* All six texts are corrected ones, as above. The kinds, years and sources are proposed:
  - covid-support: period, 2021-2023. Source: "docs/2021-budget-restated.md; output/2021 to 2023; for the part in programs’ own budgets, Toronto Public Health’s budget notes: 2021, PDF p. 12, 2022, PDF p. 21, and 2023, PDF p. 18, and the shelter division’s: 2021, PDF p. 23"
  - internal-charges: break, 2019-2020. Source: "docs/2019-budget-restated.md; 2020 budget book, PDF p. 136; the note internal-charges-2020 in mappings/trend-notes.csv"
  - social-housing: break, 2021-2022, earlier year up to 2021 and later year from 2024. Source: "mappings/program-scope-changes.csv (2022, P42 to P02); output/2021 and 2022; mappings/program-organization.csv"
  - shelter-federal: period, 2024. Source: "docs/2024-budget-restated.md (row 5218); output/2024; the note shelter-federal-support-2025 in mappings/trend-notes.csv"
  - court-fines: break, 2024-2025. Source: "output/2024 and 2025; 2025 budget book, PDF pp. 106 and 111; the note court-fines-2025 in mappings/trend-notes.csv"
  - urban-forestry: break, 2025-2026. Source: "mappings/program-scope-changes.csv (2026, P39 to P19); output/2025"
  - Their "status" cells, the same in all six: "proposed (cbrief-060, after its review): the text corrects the wording approved in pbrief-018, and Henrik hasn’t approved the correction yet"

### Choices of mine

- **"Rows shown, opened or not"** I read as the rows that are on the page: a group's programs are in the download when the group is open.
- **The download has signs, where the page has words.** Money that a row provides is below zero, so that a column adds up to the property tax. So the corporate accounts' change from 2025 to 2026 is "344.3 more" on the page and −344.3 million in the file. The file's second line explains it.
- **"Save as PDF,"** the dashboard's own button, instead of the mock-up's "Print".
- **The year is always in the address,** so that a link made now still opens 2026 when 2027 is added.
- **Every choice is a step for Back,** opened rows included.
- **The page also fits narrow windows on a computer,** down to 320 pixels.
- **Tighter spacing in the dashboard's header,** at 1,100 pixels or less, to make room for the third tab on tablets.
- **`Header.tsx`** holds the header, moved out of `App.tsx`, so that both pages share it.

### Checks

Run again after the first review's changes: all of these but the 619 views, which the changes don't reach. The header and phone changes were compared with 1.4.0 in the 42, 42 and 16 views instead. What was run again after the second review, and in the last round, is in the second and third tables.

| Check | Result |
|---|---|
| Every figure against `output/`, with a separate script that doesn't read `support-parts.csv` | 151,417 rows. 468 program-years × 3 figures, 96 parts, 8 years' property tax and special levies: 0 differ |
| Against the mock-up | 1,516 figures, 0 differ by more than $1 |
| Corporate accounts provide | 9.2, 80.0, 1,230.0, 1,035.1, 739.8, 307.6, 292.6 and 636.9, as in the design |
| 8 years and 28 pairs, in 3 kinds of dollars | 108 tables, 16,185 sums: all add up. 33,120 figures match their words, and none has a minus sign |
| Each program's need against the dashboard's "Taxes and general revenue" | 468 programs and years, no difference. The corporate accounts were compared together, after the property tax |
| The build stops when it should | 35 altered copies of the mappings or data: 32 stop with a clear message and write nothing. Three run, by design: P58 taken off the rate-supported list, because the page follows that file, and two notes with limits that are allowed |
| Notes | 108 views against `support-notes.csv`, as listed below |
| Addresses | 108 views there and back. 12 short or wrong addresses fall back quietly |
| Download | 216 files, 38,406 figures. Every column adds up |
| Sizes: phones at 320, 360, 390 and 430 upright and 844 sideways, three tablets, computers at 1280 and 1920, and windows at 320, 500 and 700 | 13 sizes × 10 views, closed and open: no sideways scroll, nothing cut off or overlapping. The buttons above and below the table on phones are at least 40 pixels high |
| Row buttons on phones, at 7 sizes × 4 views, closed and open | Upright 40 pixels or more, sideways 36 or more. None reaches into the next row. Real taps above and below the words work |
| Header at 26 widths from 950 to 1200 pixels, 7 views | 182 measured: no sideways scroll |
| Keyboard, Back, Forward, copied link, "Cite", About, tabs, front page link | All pass. Back and Forward went through 11 states |
| Screen reader headings, on a phone | The browser's accessibility tree has the table, its rows, and every row and column heading |
| Development and Growth Services, on 2026's groups | "provides 1.7" in 2020, "provides 1.5" in 2021 |
| Print, rows closed: all 36 years and pairs × 3 kinds of dollars, from a computer and a phone | 216 prints, one letter page each |
| Print, all rows open | 3 or 4 pages. Rows are kept whole by a print rule, and the first page break of one print was looked at |
| Nothing else moved, against 1.4.0 (f924235) | 619 views in the five groupings, with 1,036 tables, 799 downloads and 131 charts: no difference but the version and dates |
| The same, opened fresh: address, layout, copied link, citation and printed text | 42 views, no difference. One print height differed once, and then matched in 8 tries out of 8 |
| The same, on a phone; and the layout at 1000, 1024, 1100 and 1101 pixels | 42 and 16 views, no difference below the header |
| Type check, build, console | Pass. No messages on the new page, and as many chart warnings on the dashboard as in 1.4.0 (24 and 24) |

**Run again after the second review,** on the build from ed6a138. Only words changed: in `support.json`, the text of three notes and no figure.

| Check | Result |
|---|---|
| `check_support.mjs` | 6 of 6: 108 tables, 16,185 sums, 33,120 figures, 468 program-years, the notes in 108 views, and 216 downloads with 38,406 figures |
| Every figure against `output/`, and against the mock-up | 151,417 rows and 1,516 figures: 0 differ |
| The changed notes and the download's second line, in the browser: 108 views and 108 downloads | Each where it should be, once: water, waste and parking in 24 views, internal charges in 21, court fines in 36, Urban Forestry in 21 |
| "Copy link" and "Cite", on a computer and on a phone | 21 views each: every tip, copied link and Cite window is right. On the phone, "Copy link" was inside Settings in 18 of them |
| About's new line, and the console | Right, and no messages |
| Print, rows closed: 36 years and pairs × 3 kinds of dollars, from a computer and a phone | 216 prints, one page each. Six with all rows open: 3 or 4 pages |
| Against 1.4.0 | 42 views opened fresh and 42 on a phone: the same but for the header, the version, the dates and Cite's changed sentence. 24 chart warnings in each. The front page differs only by its new line |

Not run again, because these words can't affect them: the 13 sizes, the row buttons, the header's widths, the altered copies, addresses and Back, the keyboard and the 619 views.

**Run again in the last round.** The first two on the build from be9f9f1, and the prints on the one from e542587, which changes only this page's print rules. In `support.json` only the COVID-19 note changed.

| Check | Result |
|---|---|
| `check_support.mjs`, which now also expects the new last note | 6 of 6: 108 tables, 16,185 sums, 33,120 figures, 468 program-years, the notes in 108 views, and 216 downloads with 38,406 figures |
| The two notes in the browser: 108 views on a computer with their downloads, and 108 on a phone | On each, the COVID-19 note is in 63 views and the new note in 72, once each. The new note is last on the page and in the download, and in no view with dollars of each year. No console messages |
| Print, rows closed: 36 years and pairs × 3 kinds of dollars, from a computer and a phone | 216 prints, one page each. The new note is in 144 and the COVID-19 note in 126. One of the fullest was looked at, and is easy to read |
| Print, all rows open | 6 prints of 3 or 4 pages, as before |

**The computer slept for much of 18:00 to 20:02.** I went back over the checks from that stretch. Each one reported here ran to its end with its full count, or was run again in full after 20:02: "Copy link" and "Cite" on phones, the prints, and the comparison with 1.4.0.

**Found and fixed on the way:** the third tab pushed "About" 12 pixels off the edge on tablets, and the first fix made the header two lines high there. The citation for two years with the same revision said "revisions 3 and 3".

**Dated notes shown.** One year: the COVID-19 note in 2021, 2022 and 2023, and the federal shelter note in 2024. For pairs:

| Note | Shows when |
|---|---|
| COVID-19 support | either year is 2021, 2022 or 2023 |
| Internal charges | 2019 is compared with any later year |
| The 2019 program that was split (P13) | 2019 is compared with any later year |
| Social housing | the earlier year is 2019 to 2021 and the later one 2024 to 2026 |
| Federal shelter support | either year is 2024 |
| Court fines | the earlier year is 2024 or before and the later one 2025 or 2026 |
| Urban Forestry | any earlier year is compared with 2026 |

### Suggested lines for the changelog

*Dashboard and front page*
- Dashboard 1.5.0: a new page, [How the budget adds up to the property tax](https://budgetpedia.ca/dashboard/?view=property-tax). It shows what each group of programs needs from taxes and general revenue, what the City's corporate accounts provide, and the property tax that pays the rest, for any year from 2019 to 2026 or any two side by side. The table can be downloaded, cited and printed on one page. The other views' figures haven't changed.
- The front page links to it, below the chart.

*Data files*
- New: `mappings/support-parts.csv`, `support-successors.csv` and `support-notes.csv`, the decisions behind that page: which rows are in which part of the corporate accounts, where a program that has ended is placed, and the notes about particular years.

### Suggested lines for CLAUDE.md

In the `mappings/` row of the table: "`support-parts.csv` sorts the rows of the corporate accounts into the 12 parts of the property tax page, and every other program's rows into its three figures. Every label is named, so that a new one stops the build. `support-successors.csv` gives a program found only in earlier years the group of the one that replaced it, for comparing two years. `support-notes.csv` holds that page's notes on particular years. Some quote an amount in their text, as `trend-notes.csv` does."

In the commands:

```sh
# Work out the property tax page's figures and check them (export_dashboard.py also runs it). It writes nothing if a check fails
.venv/bin/python scripts/export_support.py
```

### What the skill should learn

- **Check the amounts inside a note against the thing the note names.** The social housing note's amount was a real figure, from the right year and division, but it was the whole division's. Checks of the table can't find that.
- **Read a note about particular years beside every year or pair that will show it.** The federal shelter note was true for 2024 and 2025, and untrue for the other pairs with a later year of 2025 or 2026.
- **Name every label that a rule for "everything else" matches today,** so that a new label stops the build and isn't sorted silently.
- **A new item in a shared header or menu changes every page.** Check the others at each width, too.

- **Check a note's direction words against the table beside it,** in every pair that shows it. "Needs more" and "rises" are read as what the table shows, even when they mean "more than without this change". Say what it's compared with.
- **Test "all" in a note** against the programs' own budgets, not only the line it describes.
- **Look at both sides of a transfer** before saying that a year has none.

### Not checked

- A real phone or tablet, Safari, Firefox and a screen reader. Everything ran in Chromium, with phones and tablets simulated.
- The other views only by sample: 619 of the many thousands of selections.
- Links to other sites weren't opened. The three GitHub links to the mapping files work only after a push.

## Review

Reviewed 2026-12-25 (Claude Opus 5.6), in a fresh session, on 13e7726 and the build made from it, beside 1.4.0 (f924235). The checks used scripts of the review's own, written before this Report was read. Nothing was fixed, committed or deployed.

**It doesn't pass yet.** The table and the code are sound. Two of the dated notes under the table have to be settled first, and the new wording is waiting for Henrik.

| Test | Result |
|---|---|
| No wrong figure | **Not met, for one amount in a note** (finding 1). Every figure in the table is right |
| Nothing broken | **Met** |
| No wording that Henrik hasn't approved | **Not met yet:** the new words wait for Henrik. The Report's list of them is accurate, and complete but for finding 5 |

### Settle before the deploy

1. **The social housing note has the wrong amount: $777.2 million should be $369.8 million.** The Report's question 1 is right. `output/2021.normalized-budget.csv` gives the shelter division $407.4 million for "Homeless and Housing First Solutions" and $369.8 million for "Social Housing System Management". Only the second is social housing.
   - *To see it:* `?view=property-tax&year=2026&compare=2019`. It shows in 9 pairs, and it's also in the download, the print and `support-notes.csv`.
   - *Change:* the Report's recommended text. Its new last sentence holds in all 9 pairs. The present one ("rises too little") doesn't, because the group falls in several, such as by 203.5 from 2021 to 2024.
2. **The federal shelter note is wrong for 10 of the 12 pairs that show it, and missing from 5 that need it.** This isn't in the Report. The note says that the shelter division "needs less, and the corporate accounts provide less". That is true only when the earlier year is 2024. The approved mock-up shows it for the same pairs, so it's a gap in the design, not a slip in the build.
   - *Evidence:* the division's own federal support was $172.8, 212.3, 234.9, 86.5 and 107.8 million from 2019 to 2023, $11.2 million in 2024 and $311.2 million in 2025. The corporate accounts had none from 2019 to 2023, and $250.3 million in 2024. So from 2019 to 2026, for example, no such move affects the change.
   - *Missing:* when 2019 to 2023 is compared with 2024, the division needs more and the corporate accounts provide $250.3 million more for this reason, and no note says so.
   - *Change:* one row in `support-notes.csv`, and no code. Make it a `period` note for 2024, so that it shows whenever 2024 is on the page. Suggested words, for Henrik: "In 2024 federal money for sheltering refugee claimants ($250.3 million, by our reading) was in the corporate accounts. In the other years, the shelter division's federal support is in its own budget. So in 2024 that division needs more, and the corporate accounts provide more." `export_support.py` accepts such a row (tried on a copy).
3. **The reason for the COVID-19 part is untrue for 2021.** `support-parts.csv` says that the City "expected this money when it set the budget, but didn't have it". In 2021 about 60% was already secured ($907.5 of $1,519.0 million, `docs/2021-budget-restated.md`). It's in the mapping file only, not on the page. *Change:* "but didn't yet have all of it".
4. **The new wording** in the Report needs Henrik's approval.
5. **The list leaves out the "source" and "status" cells** of `support-parts.csv` and `support-successors.csv`, and the "status" cells of `support-notes.csv`. They're public on GitHub. They are plain references and claim no approval that wasn't given, so naming them is enough.
6. **The front page still says "Last updated December 25, 2026 (2)",** which is 1.4.0's. The deploy has to change it first and then build again, because the dashboard takes its date from there. So the reviewed build isn't the one that goes out. After building, compare `support.json` and the page's notes with the reviewed ones.

### Smaller, and can wait

7. **Row openers are 21 pixels high on phones** (42 where the name takes two lines). The other buttons are 40, as the Report says. More padding would make them easier to tap.
8. **Four mistakes in `support-notes.csv` pass without a stop:** a blank note for a successor; `earlier_up_to` set to a year before 2019, so the note never shows; and either limit on a `period` note, where it's ignored. Worth a check each.
9. **"Waiting for Henrik" counts too little.** `export_support.py` counts 7 rows of `support-parts.csv`, but in the other 15 the reason is only proposed.
10. **Shared words that don't quite fit the new page:** the tip on "Copy link to this view" and a line in the "Cite" window say that the link "opens the dashboard on this same view". About says "tab", and on phones it's a link.
11. **Approved words that a reader could misread:**
    - *Internal charges:* "the groups it used to charge need less". From 2019 to 2020 most of those groups show "more", because other costs rose. "Need less than they would have" is clearer.
    - *Water, waste and parking:* "most of it for capital" is true of the three together. In several years most of the Parking Authority's own money is the dividend ($59.4 of $61.1 million in 2026).
12. **With many rows open:** a print doesn't repeat the column headings on later pages, and the address in the citation runs to four lines.
13. **In windows 950 to 953 pixels wide,** every view of the dashboard now scrolls sideways by up to 4 pixels, because of the third tab.

### Checks

| Check | Result |
|---|---|
| Three figures for 468 program-years, names, groups, 12 parts, property tax and special levies in 8 years, from `output/` | 0 differ. Every corporate row fits exactly one part |
| What the page shows: 8 years and 28 pairs in 3 kinds of dollars, all rows open | 18,162 figures, words, names and counts: 0 differ |
| The same 108 views against the approved mock-up, row by row | Every row's words and figures are the same. Only the order of tied rows differs |
| Need against the dashboard's "Taxes and general revenue" | 436 program-years, 0 differ |
| Rules, sources and statuses against pbrief-018 and the files | The rules are the approved ones, the note texts are the mock-up's, and no status claims too much. Findings 1 to 3 are the only untrue statements found |
| `export_support.py` with 33 altered copies | A clean copy gives the same file. 28 faults stop it, with nothing written. Four are finding 8. Taking P51 off the rate-supported list runs, as P58 does in the Report |
| Addresses, Back and Forward, fallbacks, tabs, front page link, "Copy link", "Cite", About, download, missing data file | All behave, with no console errors |
| Keyboard, and table headings in the browser's accessibility tree, on a computer and a phone | Every control can be reached and shows its focus, Enter and Space open rows, and every heading is there |
| 18 sizes from 320 pixels, 4 views each | No sideways scroll on the new page, nothing cut off |
| Print | One letter page closed, 3 or 4 open, no row cut in half in the pages looked at |
| Firefox | The two-year page opens, opens all rows, goes back and fits 360 pixels |
| Other views against 1.4.0: 24 addresses, old and wrong ones included, at 1280, 1000, 960, 820 (tablet), 390, 320 and 844 sideways; and 12 at 700 | Same text, layout and addresses, except finding 13. On computers and the tablet the pixels below the header match too. On phones some first screenshots differed; repeated with a longer wait, seven of the eight addresses tried matched (one of them but for a single pixel that also varies between two loads of 1.4.0), and one chart differed faintly in one try of two |
| Print of 5 other views, the front page, About | Only the version, the new sentence and the new section differ |

**Not checked:** a real phone or tablet, Safari, a real screen reader, links to other sites, and the three GitHub links in About, which work only after a push. The other views were sampled, not covered. The coder's own check script wasn't run or reviewed.

### Second review

Reviewed 2026-12-25 (Claude Opus 5.6, the session that wrote the review above): only the changes from 7c86852 to be20b6a, and the build in `web/public/dashboard/`, which was made from be20b6a. Nothing was fixed, committed or deployed.

**The changes are sound, but four sentences should be settled before Henrik approves the wording.** One is on the page's download now and untrue for 2021. One is a proposal in question 5 and untrue. Two are approved notes that could mislead, and that the first review missed.

| Test | Result |
|---|---|
| No wrong figure | **Met.** The amounts in the notes are right too |
| Nothing broken | **Met** |
| No wording that Henrik hasn't approved | **Not met yet.** The Report's list is complete, and word for word what the files and the page have. It's ready for Henrik once points 1 to 4 are decided |

#### Settle before the deploy

1. **Question 5's words for water, waste and parking are wrong about 2021. Don't approve them as they are.** "The 2021 budget had none" isn't so: the corporate accounts receive a $12.0 million dividend from the Parking Authority in 2021 (`output/2021.normalized-budget.csv`, row 4981), and the page shows it for 2021 under "What comes in". Council called it a "special dividend" (2021.EX21.2, PDF p. 26). What 2021 lacks is a row in the Authority's own budget that pays it (`docs/2021-budget-restated.md`, change 4). The words now on the page are true in 2021.
   - *Suggested:* "Together, Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside everything they earn beyond their costs, most of it for capital. In every year but 2021, that includes a dividend from the Parking Authority, which the corporate accounts receive. We think that the 2021 dividend came from what the Authority earned in earlier years."
2. **The download's second line is untrue for 2021.** It ends "For water, waste and parking, what is set aside includes that dividend." In 2021 the Authority sets aside 0.00 in the same file, and the corporate accounts still receive 12.0 million. The first review missed this.
   - *To see it:* `?view=property-tax&year=2021`, open all rows, "Download the table". It affects that year only, one year at a time. The words are in `web/dashboard/src/support.ts`, line 351.
   - *Suggested:* "For water, waste and parking, what is set aside includes that dividend, except in 2021."
3. **The Urban Forestry note** (approved words) says that the group with Parks and Recreation "rises by that much less". In budgeted dollars that group falls in 5 of the 7 pairs that show the note, such as by 341.0 from 2021 to 2026. It's the fault that the old social housing note had. "That much" is also only near: Urban Forestry was $40.0 to $46.9 million in the earlier years.
   - *Suggested* last sentence: "So the change is higher here for Corporate Services, and lower for the group with Parks and Recreation, than if it hadn't moved."
4. **The court fines note** (approved words) says that "the corporate accounts provide more". In budgeted dollars they provide less in 7 of the 12 pairs that show it, such as 15.0 less from 2024 to 2025.
   - *Suggested* last sentence: "So Court Services needs more, and the corporate accounts provide more, than if the fines hadn't moved."
5. **Still to do at the deploy:** the front page's date (finding 6), then a new build. Compare its `support.json` and the notes with this one's.

Points 1, 3 and 4 change a note's text, and point 2 changes one line of code. None changes a figure.

#### The first review's findings

| Finding | Now |
|---|---|
| 1. Social housing note | **Settled.** $369.8 million is right, and "too low" and "too high" hold in all 9 pairs |
| 2. Federal shelter note | **Settled.** It shows for 2024 alone and the 7 pairs with 2024, and it's true in each. The Report's $26.5 million for 2025 is right (row 7071) |
| 3. COVID-19 reason | **Settled** |
| 4. New wording | Waits for Henrik, after points 1 to 4 |
| 5. Source and status cells | **Settled.** Every one is listed |
| 6. Front page date | Open, for the deploy |
| 7. Row buttons on phones | **Settled.** 40 pixels or more upright and in windows up to 640 wide, 36 or more on wider phones held sideways. Taps just above and below the words open the right row at 320, 390 and 844 pixels. The table is as long as before upright, and 69 to 83 pixels longer sideways |
| 8. Missing stops | **Settled.** All four stop the build now |
| 9. "Waiting for Henrik" | **Settled:** 22, 1 and 6 |
| 10. Shared words | The proposals in question 5 are true on every view tried |
| 11. Approved words | The proposal for internal charges is true in all 7 pairs. For parking, see point 1 |
| 12. Many rows open | Left as it is |
| 13. Sideways scroll | **Settled.** None from 950 to 1,200 pixels, on 5 dashboard views and 2 of the new page. Below 950, the dashboard's views scroll as in 1.4.0 |

#### What changed in `support.json`

Only two notes: the social housing text, and the federal shelter note's text, source, kind (break to period) and years. Every figure, group, part and date is the same.

#### Checks

| Check | Result |
|---|---|
| The build | It names be20b6a. Its script is the reviewed one but for that name, its styles differ by the added rules only, and its data files are the ones in the repository |
| Notes in 108 views (8 years and 28 pairs, 3 kinds of dollars), sentence by sentence against `output/` | Each shows where its row says, once. No wrong amount. Points 3 and 4 are the only sentences that don't fit the table beside them |
| The table in the same 108 views, all rows open | Same text and height as in the reviewed build |
| Print: 6 views, closed and open, from a computer and a phone | 1 page closed, 4 open, as before. Only the two notes' words differ |
| Download: 4 files | The notes are the page's. Point 2 is the only fault |
| "Copy link" and "Cite" on 6 views | Both give the same address. It opened the same view on 5; the trend chart was still loading when it was compared |
| Other views against 1.4.0 | 12 at 960 pixels and 8 on a tablet: the same. 8 each on a phone upright and sideways: same text and layout. Some screenshots differed faintly, but so do two loads of one build |
| `export_support.py` with altered copies of the mappings and data | A clean copy gives the same figures and notes. 41 faults stop it with nothing written. Two allowed limits run, and so does one rate-supported program moved, by design. One odd case, "²" as a limit, stops with Python's own message instead of a clear one, which can wait |
| The Report's list, by script | Every reason, source and status cell, and both corrected notes, are word for word the same |

**Skipped, because these changes can't affect them:** every figure against `output/`, the mock-up, addresses and Back, the keyboard and table headings, Firefox, a missing data file, and the front page. The page's code and figures are the same as in the first review.

**Not checked:** a real phone, Safari, a real screen reader, and the GitHub links in About, which need a push. The coder's own check script wasn't run.

### Final review

Reviewed 2026-12-25 (Claude Opus 5.6, the session that wrote the two reviews above): only the changes from be20b6a to 942da93, and the build in `web/public/dashboard/`, which was made from 942da93. Nothing was fixed, committed or deployed.

**It passes, apart from Henrik's approval of the words. The wording list is ready for him.** No wrong figure, false statement or fault was found.

| Test | Result |
|---|---|
| No wrong figure | **Met** |
| Nothing broken | **Met** |
| No wording that Henrik hasn't approved | **Waits only for Henrik.** The Report's list is complete, word for word what the files have, with the right old words beside the new |

#### The second review's points

| Point | Now |
|---|---|
| 1. Water, waste and parking | **Settled.** The untrue proposal is gone. With "Together, " the note is true in all 8 years, 2021 included |
| 2. The download's second line | **Settled.** It ends "except in 2021" |
| 3. Urban Forestry | **Settled.** True in all 7 pairs, in all three kinds of dollars |
| 4. Court fines | **Settled.** True in all 12 pairs |
| 5. At the deploy | Still to do, see below |

#### Checks

| Check | Result |
|---|---|
| The build | It names 942da93. Against the build reviewed last, only the changed words, the condition for the new last note and three print spacings differ. Of its data files, only `support.json` changed |
| `support.json` | Only notes changed: four texts (COVID-19, internal charges, court fines, Urban Forestry), and the COVID-19 note's source. Every figure, group, kind, year and date is the same. A clean copy of the script and mappings gives the same file, but for the mapping files' dates, which come from git |
| Notes in 108 views (8 years and 28 pairs, 3 kinds of dollars) | Each shows where it should, once, and none is contradicted by the table beside it. The table itself is unchanged in all 108 |
| COVID-19, "Most of it" | **True.** The three rows are Toronto Public Health's money for reopening schools: $6.0 million (2021 row 14413), $6.0 million (2022 row 19422) and $5.95 million (2023 row 16719). Its budget notes and the shelter division's $39.1 million (2021, PDF p. 23) are as the Report says. The corporate accounts have $1,519.0, $1,399.1 and $932.8 million. Without it they would have needed money in all three years |
| The new last note | **True.** It shows in all 72 views in 2026 dollars or per 100,000 population, always last, and never in dollars of each year. It fits the dashboard's words for both choices, in the page's heading, the citation and the download |
| The Report's counts | Right: the corporate accounts provide less in 12 of 18 pairs (COVID-19) and 7 of 12 (court fines). The group with Parks and Recreation falls in 5 of 7. The groups need more in 67 of 84 views, and the line above the table is true in each |
| Closed prints | All 216 are one page (36 views, 3 kinds of dollars, computer and phone). The fullest, such as 2024 alone in 2026 dollars, are still easy to read. They have only about a line to spare, so 120 were printed again with the live address, with a date ending "(2)", and on A4 paper: all one page |
| Prints with all rows open | 3 views: 3 or 4 pages, as before |
| Other views' prints | 12 views, computer and phone: the same as in the last build |
| Download | 108 files: the notes are the page's, and the second line is right in each |
| "Copy link", "Cite" and About | New words in place. On a computer, both links opened the same view on all 12 views. On a phone, "Cite" did on all 12, and "Copy link" on the 4 of the new page. The dashboard's other views don't have "Copy link" on phones, as in 1.4.0 |
| The wording list, by script | All seven old notes are in the approved mock-up, and both old sentences are in 1.4.0. Every new text, reason, source and status cell is the same as in the files. Nothing in the diff is missing from the list |

**The Mac's sleep and the second review.** The Mac's power log has it asleep from 18:00:51 to 18:30:53. The second review's checks ran from about 18:49 to 19:08, while it was awake. Each script ended normally, with its full count. One comparison wasn't sound, as that review said: "Copy link" on the trend chart, compared while it was loading. It was run again here with a longer wait, and it opens the same view.

**Can wait:** both items in question 5.

**Still to do at the deploy:** the status cells, once Henrik approves; the front page's date; then a new build. Compare its `support.json` with this one: only the dates at its top should differ.

**Skipped, because these changes can't affect them:** every figure against `output/`, the table against the mock-up, addresses and Back, the keyboard and table headings, Firefox, the header and the layout at other sizes, altered copies of the mappings, a missing data file, and the front page.

**Not checked:** a real phone, Safari, a real screen reader, and the GitHub links in About, which need a push. The coder's own check script wasn't run.
