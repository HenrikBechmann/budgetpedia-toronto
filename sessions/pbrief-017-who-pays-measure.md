---
title: A combined measure for the dashboard, showing who pays for each program
status: done (approved by Henrik, 2026-12-24); the coding brief is cbrief-055
written: 2026-12-24
depends_on: none (Henrik's answer on the layout can come from the mock-ups)
---

# pbrief-017: A combined measure, showing who pays for each program

## Brief

**Goal:** an approved design for a measure that shows a program's revenues, costs and transfers together, balanced by the taxes and general revenue that pay for the rest. Every amount is positive. A coding brief can then be written from it.

**Why:** Henrik, 2026-12-24: revenues as negative numbers under net cost are "a little hard to read". Henrik asked for a design discussion on one stacked bar: "showing revenue, less expense, balanced by implied tax support", perhaps with internal transfers.

**Already settled:** the remainder is called **"Taxes and general revenue"** (Henrik, 2026-12-24: "that's more accurate"). It comes from a pool that also holds the land transfer tax and other corporate revenue, so "tax support" would be slightly wrong.

**Inputs:** `output/{year}.normalized-budget.csv` (`adj_type`, `group`, `amount`), `data/summaries/2026.net.csv`, and the measures in `web/dashboard/src/model.ts` (`MEASURE_NAMES`, `CHARGES_NAME`), `Panel.tsx`, `Chart.tsx`, `Metrics.tsx` and `Trend.tsx`. Read the `dataviz` skill before drawing the mock-ups.

### What the planner checked (2026, whole programs)

- **Transfers have to be included.** With internal transfers and internal charges counted, the remainder equals the net budget in the City's budget book (PDF pp. 262 to 263) for 52 of the 55 programs whose names match, to within $50,000. The other three are Toronto Water, Solid Waste Management Services and the Toronto Parking Authority, where J01 to J03 add the money that the City's file leaves out. Check the names that didn't match: Capital & Corporate Financing, City Manager Services and the three Non-Program ones.
- **Without transfers the picture is wrong.** Shelter and Support Services' net cost is $504.9M on the dashboard. $327.7M of its money comes from reserves, and its remainder is $235.2M.
- **Below program level,** transfers are mostly spread over several services. In 2026, 31 programs have transfers and more than one service, and in 6 of them ($224M of $5,564M, by size) every transfer is on a single service. That doesn't show that the others match the service they pay for.
- **By program, in $ millions.** The two sides are equal, apart from rounding:

  | Program | Own revenue | Provincial and federal | From reserves | Charged to other City programs | Taxes and general revenue | Outside costs | Charges from other City programs | To reserves and capital |
  |---|---|---|---|---|---|---|---|---|
  | Children's Services | 4.3 | 1,470.3 | 1.4 | 5.1 | 101.6 | 1,578.2 | 1.8 | 2.7 |
  | TTC, conventional | 1,177.1 | 279.5 | 77.5 | 2.5 | 1,289.2 | 2,807.7 | 0.0 | 18.1 |
  | Police Service | 114.5 | 37.8 | 47.9 | 65.9 | 1,432.9 | 1,685.2 | 0.1 | 13.7 |
  | Shelter and Support | 0.3 | 221.5 | 327.7 | 0.0 | 235.2 | 718.5 | 8.3 | 58.0 |
  | Toronto Water | 1,643.2 | 0.0 | 0.0 | 0.4 | 0.0 | 443.8 | 76.2 | 1,123.6 |

### Proposed design, to be tested in the mock-ups

1. **In a list of programs or groups:** one stacked bar each, showing who pays. Its length is all the money that the program uses.
2. **For one program, or the whole City:** two bars of equal length, "Where the money comes from" and "Where it goes".
3. **For the whole City,** the remainder is zero, so taxes show as a source of their own.
4. **By inputs:** greyed out, with the reason. One type of expense has no funding of its own.
5. **"Net cost" stays** for now. Dropping it is a later decision, and links use it.
6. **Whole programs and their groups first.** Services and activities only if question 4 below allows it.

### Work

1. **Mock-ups with real 2026 figures,** as one page that Henrik can open: the list, a single program, the whole City, a program that needs no support (Toronto Water), one that pays in (Toronto Building, $15.4M), the corporate accounts, a group of programs, and a phone width of 360 pixels. Draw each at the dashboard's real sizes. Include the table that goes with each chart, because the dashboard always offers both.
2. **All eight years.** Work out the remainder for every program and year. List where it can't be compared between years, starting from `mappings/trend-notes.csv`.
3. **Edge cases,** each with a proposal: negative amounts inside a source (offsets, and refunds in revenue, such as the $98.9M in Non-Program Expenditures); charges between two programs of the same group, which cancel in the group; sources too small to see or label.
4. **How it fits the rest:** Compare, Trend, per 100,000 population, 2026 dollars, the Programs filter, "See the rows", the downloads, "Cite", and the link's address.

**Questions for Henrik,** each to be answered from the mock-ups:

1. **Does the layout match what Henrik had in mind:** who pays in the list, and two bars for a single program? *Recommended.*
2. **What is the measure called?** *Recommended:* "Who pays for it". The bars need headings too: "Where the money comes from" and "Where it goes".
3. **What are the sources?** *Recommended:* own revenue, provincial and federal support, reserves, charged to other City programs, and taxes and general revenue. Own revenue could be split into fees and other.
4. **How deep does it go?** *Recommended:* whole programs first. Look at the largest programs' services, and say whether the transfers sit where they're used.
5. **Bars by dollars or by percent?** *Recommended:* dollars first, with percent as a choice. Dollars show size, and percent shows who pays in a small program.
6. **What about a program that pays in?** *Recommended:* show it on the "Where it goes" bar, as "To general revenue".

**Deliverable:** the mock-ups, the eight-year check, and the design with its wording, in this brief's Report. A throwaway page is fine for the mock-ups. Say where it is.

**Out of scope:** dashboard code; any change to `output/` or `mappings/`; and flow (Sankey) charts, which Henrik ruled out on 2026-12-21, because money isn't earmarked. For the same reason, the wording must not say that a given tax dollar pays for a given program.

**Workboxes** has priority on this machine. Ask its planner before opening a browser to check the mock-ups.

**Done when:** Henrik has answered the six questions, and the approval is recorded below.

## Approval

Approved by Henrik in this session, 2026-12-24: "yes, I confirm the design with all six answers". The six, as put to Henrik:

1. **Layout:** one stacked bar per program in a list, and two bars of equal length for a single program, a group or the whole City.
2. **Names:** "Where all the money comes from" and "Where all the money goes".
3. **Five sources:** own fees and other revenue, provincial and federal support, reserves, other City programs, and taxes and general revenue.
4. **Level:** whole programs and groups only, not services or activities.
5. **Units:** dollars first, with percent as a choice.
6. **Programs that pay in:** shown as "To general revenue" on the "goes" bar.

The wording of the three trend notes was approved in the planner's session, not this one (Henrik, 2026-12-24: "ok", as recorded in `agenda.md`). The text is in part 5 of [cbrief-055](cbrief-055-all-the-money-measures.md).

## Report

_(run and approved by Henrik 2026-12-24)_

**The mock-ups:** [notes/2026-12-24-where-the-money-comes-from-mockup.html](../notes/2026-12-24-where-the-money-comes-from-mockup.html). Open the file in a browser. It has real figures, each chart's table, menus for any program or group, a year-by-year chart, and two phone frames. It's a throwaway page, not part of the dashboard.

### Henrik's answers, as relayed by the planner (2026-12-24)

Question 2: "'all' helps". The rest: "yes to all five recommendations and the two trend notes". The planner explains that the five are questions 1, 3, 4, 5 and 6. When Henrik said this, the Report described the two notes but didn't have their exact wording. Henrik confirmed the six answers in this session the same day (see Approval).

### Henrik's ideas during the run (relayed by the planner, 2026-12-24)

- 'can "who pays" be "where the money comes from" (that's familiar to everyone over years), or is that too long'. It fits the Measure menu (26 characters; the longest now has 33) and a 360-pixel phone.
- 'in principle there's a correlate: "where the money goes"'. Mocked up as a pair.
- "'Expenses' could stay as it is, and 'where the money goes' be used for combinations. Analogous with the other side -- use 'Revenues' where that's clear, 'where the money comes from' for combinations." The design follows this: Expenses, Revenues and Net cost keep their names and figures.

### The design

1. **Two measures that make a pair.** For one program or group, both bars have the same length: all the money it brings in, which is also all the money it uses or passes on. This changes the brief's "all the money the program uses", so programs that pay in need no special rule.
2. **A list** shows one of the two, as the reader chooses, with one stacked bar for each program.
3. **One program, one group or the whole City** shows both bars, with a table for each.
4. **Where the money comes from:** fees and other revenue of its own; provincial and federal support; from reserves; from other City programs; taxes and general revenue.
5. **Where the money goes:** direct service costs (less offsets); outsourcing; grants and transfers; debt charges; to other City programs; to reserves and capital; to general revenue. "Refunds of taxes and fees" appears only for Non-Program Expenditures, and for the Housing Secretariat in 2025 ($1.1M).
6. **Debt charges** hold interest and principal together, as the City budgets them ($1,018.0M in 2026). The table gives the split, which is our estimate.
7. **Reserves and capital are one segment,** because the City's labels for them changed in 2022 and 2024. The table gives both.
8. **The corporate accounts in the whole-City list** show only what they use themselves: $2,233.5M in 2026, labelled "(own use)". The other $6,917.7M of taxes is in the bars of the programs that use it. Otherwise it would be counted twice, and theirs would be the longest bar. Selected alone, they show all $9,151.2M. In 2021 they passed on $155.0M more than their taxes, out of expected COVID-19 support, so there the rest comes off government support.

**Colours,** checked with the dataviz validator (every pair, colour-blind and normal vision, no failures): own revenue `#f2a600`, government `#6b7d12`, reserves and capital `#a3195b`, other City programs `#c49ef0`, taxes and general revenue `#257de0`, direct costs `#f47230`, outsourcing `#8a5a00`, grants `#00b894`, debt `#2a4a9e`, refunds `#8a96a1` (grey on purpose). The same money has the same colour on both bars. Some fills are pale, so the table must always be there.

### Wording

- Under "Where the money comes from": "Revenues, plus money from reserves, from other City programs, and from taxes and general revenue." For the whole City: "Revenues, plus money from reserves."
- Under "Where the money goes": "Expenses, plus money for reserves and capital, borrowing repaid, and costs and money passed on to other City programs." For the whole City: "Expenses, plus money for reserves and capital, and borrowing repaid."
- "Taxes and general revenue is what a program needs once its other money is counted. We work it out, and it matches the program's net budget in the City's budget book."
- "Most taxes go into one pool, so this doesn't say that a given tax pays for a given program." (Not "money isn't earmarked": some provincial money, reserves and levies are.)

**How the pair differs from Expenses and Revenues.** The planner suggested "Expenses, plus charges from other City programs…". That doesn't match the data: Expenses already includes those charges, less what the program charges to others. The pair adds the charges to others back, and adds the transfers. Whole City, 2026:

| Revenues | $M | Expenses | $M |
|---|---|---|---|
| Revenues | 16,945.3 | Expenses | 15,696.2 |
| plus from reserves | 1,676.5 | plus to reserves and capital | 2,335.2 |
| | | plus borrowing repaid | 590.4 |
| **Total** | **18,621.8** | **Total** | **18,621.8** |

The mock-up shows this for every selection. I recommend keeping it in the dashboard, because it answers the question a careful reader will ask first.

### All eight years

The remainder for every program and year is in [notes/2026-12-24-taxes-and-general-revenue-by-program.csv](../notes/2026-12-24-taxes-and-general-revenue-by-program.csv), in dollars.

**Checks:**
- The remainders of all programs add up to zero every year, to within a dollar.
- The mock-up's City revenues and expenses equal `output/` in all eight years.
- 2026: every program matches the budget book's net budget (pp. 262–263) within $50K. Toronto Water, Solid Waste and the Parking Authority are zero here only after their contributions to capital and the City are counted.
- 2019 to 2025: every remainder of $1M or more was found on the pages of its own year's net budget table, within $1.1K. This checks that the figure is there, not that it's beside the same name. Eight to eleven smaller amounts a year weren't checked.
- One adjustment was needed: from 2019 to 2023 the books list the Toronto Community Housing subsidy ($243.4M to $275.3M) on a line of its own. We have it in Shelter to 2021 and mainly in the Housing Secretariat after. The wording "matches the budget book" needs that exception.

**Where the remainder can't be compared:**

| Years | What changed | Note in `trend-notes.csv` |
|---|---|---|
| 2019–2020 | Internal charges fell by half, so support units such as Fleet (0.2 to 27.3) and Legal (19.6 to 41.5) need more | exists |
| 2020, 2022, 2025, 2026 | Services moved between units, such as housing from Shelter in 2022, and forestry to Environment in 2026 (15.7 to 65.9) | in `program-scope-changes.csv` |
| 2021–2023 | Expected COVID-19 support (1,519.0; 1,399.1; 932.8) is in the corporate accounts, not in the programs | needs wording for this measure |
| 2024–2025 | In 2024, $250.3M that we think is federal shelter funding is in the corporate accounts. In 2025, Shelter's own budget has $311.2M of federal support. Shelter falls from 489.0 to 242.0 | **new note proposed** |
| 2024–2025 | Court Services' fines fall by about $69M while the corporate accounts' fines rise from 102.5 to 219.5. That the fines moved is our reading. Court Services goes from −61.9 to 6.5 | **new note proposed** |

(Amounts in $M.) The two new notes are mapping changes, for the coding brief to add.

**Proposed wording of the two notes,** in the columns of `trend-notes.csv`. The figures come from `output/2024` and `output/2025`.

1. `shelter-federal-support-2025`, break, 2024-2025, codes `P31|P42|S111`
   - Text: "In 2024 the detailed budget shows only $11.2 million of federal support in Toronto Shelter and Support Services. Another $250.3 million is in the City's corporate accounts, labelled only Other Recoveries. We think that it is federal money for sheltering refugee claimants. In 2025 the shelter division's own budget has $311.2 million of federal support. So its revenues rise, and its net cost falls, by more than the change in its funding."
   - Source: docs/2024-budget-restated.md (row 5218); output/2024 and output/2025
2. `court-fines-2025`, break, 2024-2025, codes `P14|P31|S030|S031|S032`
   - Text: "Fines in Court Services' budget fall from $97.5 million in 2024 to $28.2 million in 2025, while fines in the City's corporate accounts rise from $102.5 million to $219.5 million. We think that most of the drop is fines that moved to the corporate accounts, because the 2025 budget book adds money, in Financial Operations and Control, for an Administrative Penalty System for speed and red light cameras. The City's files don't say so. So Court Services' net cost isn't comparable between the two years."
   - Source: output/2024 and output/2025; 2025 budget book, PDF pp. 106 (Court Services' revenue falls by $69.3 million) and 111 (the penalty system)

The planner proposed a third note, on the COVID-19 support from 2021 to 2023. Its wording is in part 5 of cbrief-055.

### Edge cases

- **Negative amounts inside a source** are drawn on the other bar, and the table names them. The main one is Non-Program Expenditures: $100.6M of refunds in 2026 (unpaid taxes written off, and the solid waste rebate). For the whole City they come off revenue, as in the statement.
- **A negative kind of cost** comes off the program's largest kind of cost. It's small: the largest is $6.0M in 2026. If a program's costs are negative in total, as in Capital and Corporate Financing in 2019 to 2022 (up to $9.1M), they're drawn as money coming in.
- **Charges between programs of one group** cancel in the group. The table has a line, "Less money that moves between them". For the whole City $0.3M is left over in 2026, and goes with direct costs.
- **Sources too small to see** (under half a pixel) aren't drawn, but the table lists them. A segment has a figure only if it fits, and pointing at it shows the amount and percent.

### Fit with the rest of the dashboard

| Part | Proposal |
|---|---|
| Compare | Both selections or years use one scale |
| Trend | One selection at a time, as stacked columns by year, with the notes above. For several selections, "Net cost" is the better chart |
| Per 100,000 population, 2026 dollars | Apply as they do now. Percent isn't affected |
| Programs filter | Applies to whole programs. A filtered total isn't the City's, so charges and taxes don't all cancel |
| By inputs | Greyed out: "One type of expense has no funding of its own." |
| By functions | Greyed out for now, for the reason under question 4 |
| See the rows, Download the rows | All the program's rows: revenue, expense and transfer. Taxes and general revenue has no rows for a program, so say that it's worked out |
| Download the table | The table as shown, with the subtotals |
| Cite | The measure's name, and "Taxes and general revenue is Budgetpedia's calculation" |
| Link address | Two new values, `measure=from` and `measure=to`. Old links keep working |

### The six questions

1. **Does the layout match what Henrik had in mind?** *Recommended: yes,* a list with one bar each, and two bars for one program.
2. **The names.** *Recommended:* **"Where all the money comes from"** and **"Where all the money goes"**, with the line under each saying what's included. Alex Freeman's page, which the front page may link to, already has sections called "Where the money comes from" and "Where the money goes". They count only revenue from outside the City and expenses: by that definition $16,945.3M and $15,696.2M in 2026, against $18,621.8M here. "All" keeps the familiar words and signals the difference. The mock-up can switch between the two. Keeping Henrik's exact words also works, if the line is always shown.
   - Alex's "Who runs it" chart is similar: grey for what a group's own revenues cover (fees and other governments), blue for the rest. Its blue part includes reserves, and it leaves out charges between divisions. Ours shows both separately, so the two "rests" differ. For Shelter in 2026, reserves are $327.7M and taxes and general revenue $235.2M.
3. **The sources.** *Recommended:* the five above. The table splits own revenue into user fees and licences, sale of water, and other.
4. **How deep?** *Recommended:* whole programs and their groups only. Transfers often don't sit with the services that use them. Toronto Water's $1,111.7M for capital is in a service of its own, so Wastewater looks as if it pays in $651.7M, and Stormwater as if it needs $39.9M.
5. **Dollars or percent?** *Recommended:* dollars first, percent as a choice.
6. **A program that pays in?** *Recommended:* "To general revenue" on the "goes" bar (Toronto Building, $15.4M).

### The last look in a browser

The mock-up page was looked at again on 2026-12-24, at 1100 and 360 pixels wide, for one group and the whole City. It opens with the approved names. One fault was found and fixed. At 360 pixels, the whole City's year-by-year chart ran 115 pixels past its panel, because a total such as "18,621.8" is wider than an eighth of the space. The columns couldn't shrink below their totals but the year labels could, so the columns no longer sat above their own years. Now the columns and years share one box, at least 480 pixels wide, which scrolls sideways. A second look confirmed it. The other selections were tested by script only: all 292 combinations of selection, measure and dollars or percent.

### Not done

- Dark mode wasn't considered, because the dashboard has none.

### For the skill

- Test a chart at phone width with the largest numbers it will show, not only a typical program.
- When a figure is worked out as a remainder, check it against a published figure for every unit and year, in that year's own document. A later document may have restated it.
- Before saying that one measure adds something to another, work out the difference from the data. Two measures can both include an item.

## Review

_(only if Henrik asks for one)_
