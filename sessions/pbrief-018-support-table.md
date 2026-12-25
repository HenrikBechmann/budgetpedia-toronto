---
title: A one-page support table for the whole City, from each group's budget down to the property tax
status: queued
written: 2026-12-25
depends_on: none (it doesn't touch the dashboard's files, so it can run beside cbrief-057 or cbrief-058)
---

# pbrief-018: A one-page support table for the whole City

## Brief

**Goal:** an approved design for one page that shows, for each part of the City, whether it covers its own costs, what moves to or from reserves and capital, and what it needs from taxes and general revenue. It adds up to the property tax. A coding brief can then be written from it.

**Why:** Henrik, 2026-12-24, about a table made earlier for 2024: "one of the favourite charts that I produced in the past… I think you can see the benefits of such a thing for rapid insight, analysis, and even planning". The dashboard's "Where all the money comes from" already works out the last column. This puts the whole City on one page, with who needs support and who provides it.

**Already settled by Henrik (2026-12-24)**

- **Two levels:** first the table for one year, then two years side by side, to show which groups drove a change in property tax.
- **"What if" is a separate design, later:** changing a group's figure to see the property tax that it implies.
- **The property tax includes the special levies:** "it's more complete and honest". A note gives their amount, because the budget book's total leaves them out ($354.8M in 2024).
- **The remainder is called "Taxes and general revenue"** (pbrief-017), because it comes from a pool that also holds the land transfer tax and other corporate revenue.

**Inputs:** `output/{year}.normalized-budget.csv` (`adj_type`, `group`, `amount`); `mappings/codes.programs.csv`, `program-organization.csv`, `program-filters.csv`, `trend-notes.csv` and `program-scope-changes.csv`; `notes/2026-12-24-taxes-and-general-revenue-by-program.csv`; and [pbrief-017](pbrief-017-who-pays-measure.md), for the wording, colours and checks already approved. Read the `dataviz` skill before drawing.

### Henrik's earlier table

"Normalized 2024 operating budget cash flow", in thousands of dollars. Red figures in brackets are shown here with a minus sign.

| Organizational group | Net operating deficit (surplus) | Net internal transfers to (from) cash accounts | Net cash flow shortage (surplus) |
|---|---|---|---|
| **Subsidized groups** | | | |
| Accountability Offices | 13,881.6 | −10.0 | 13,871.6 |
| Agencies | 2,877,120.0 | −82,940.2 | 2,794,179.8 |
| City Manager | 83,315.3 | −18,091.1 | 65,224.2 |
| Community and Social Services | 1,869,638.0 | 31,955.5 | 1,901,593.5 |
| Corporate Services | 357,107.3 | −10,638.2 | 346,469.1 |
| Development & Growth Services | 617,310.9 | −115,742.0 | 501,568.9 |
| Finance and Treasury Services | 68,125.2 | −8,186.4 | 59,938.8 |
| Infrastructure Services | 303,338.6 | −13,048.8 | 290,289.8 |
| Other City Programs | 120,470.4 | −15,155.1 | 105,315.3 |
| **Cash support totals** | 6,310,307.3 | −231,856.3 | 6,078,451.0 |
| **Surplus provider groups** | | | |
| Rate supported | −1,197,622.0 | 1,197,620.9 | −1.1 |
| Corporate accounts | −1,323,545.4 | 548,856.8 | −774,688.6 |
| **Cash surplus totals** | −2,521,167.4 | 1,746,477.7 | −774,689.7 |
| **Balances** | 3,789,139.9 | 1,514,621.4 | 5,303,761.3 |
| | *net operating deficit* | *allocated capital* | *implied property tax* |

### What the planner checked (2026-12-25)

**It adds up in all eight years,** from `output/`. In $ millions, with the property tax taken out of the corporate accounts:

| Year | Groups need: operating | Their transfers | **Groups need** | Rate-supported: surplus, all of it transferred | Corporate accounts: operating | Their transfers | **Corporate accounts provide** | **Property tax and special levies** |
|---|---|---|---|---|---|---|---|---|
| 2019 | 4,381.3 | −20.9 | **4,360.4** | 1,014.8 | −707.2 | 698.0 | **9.2** | **4,351.2** |
| 2020 | 4,593.6 | 8.8 | **4,602.4** | 1,070.0 | −822.4 | 742.4 | **80.0** | **4,522.5** |
| 2021 | 5,880.4 | 2.2 | **5,882.6** | 1,023.9 | −2,157.4 | 927.3 | **1,230.0** | **4,652.6** |
| 2022 | 5,992.9 | −84.0 | **5,908.9** | 1,074.4 | −2,052.4 | 1,017.2 | **1,035.1** | **4,873.8** |
| 2023 | 6,083.0 | −135.6 | **5,947.4** | 1,122.1 | −1,876.5 | 1,136.7 | **739.8** | **5,207.7** |
| 2024 | 6,253.2 | −267.1 | **5,986.1** | 1,197.8 | −1,015.8 | 708.2 | **307.6** | **5,678.5** |
| 2025 | 6,562.4 | −181.5 | **6,381.0** | 1,249.7 | −1,041.6 | 749.0 | **292.6** | **6,088.3** |
| 2026 | 7,420.7 | −503.0 | **6,917.7** | 1,268.5 | −1,120.5 | 483.6 | **636.9** | **6,280.7** |

- **Rate-supported** is Toronto Water, Solid Waste Management Services and the Toronto Parking Authority. They come to zero every year, because all of their surplus is transferred. Most of it goes to capital, and the Parking Authority also pays the City a dividend.
- **The corporate accounts are the only group that provides support to others.** Their figure swings the most, so the page has to explain it. From 2021 to 2023 it includes COVID-19 support that the City expected.
- **A few single programs provide more than $1M inside a group that needs support:** Toronto Building every year, Court Services from 2019 to 2024, and Exhibition Place in 2026 ($2.2M).

**Two years side by side works, on one set of groups.** The City changed its organizational groups in 2023, 2024 and 2026, so the same group name can hold different programs. In 2025 to 2026, with every program placed in its 2026 group, in $ millions:

| Group | 2025 | 2026 | Change |
|---|---|---|---|
| Agencies | 3,047.6 | 3,336.1 | +288.5 |
| Community Development and Social Services | 387.5 | 464.9 | +77.4 |
| Corporate Services | 364.8 | 434.4 | +69.6 |
| Community and Emergency Services | 1,399.1 | 1,448.3 | +49.2 |
| Development and Growth Services | 575.1 | 597.4 | +22.3 |
| Other City Programs | 116.9 | 130.1 | +13.2 |
| Infrastructure Services | 333.3 | 344.8 | +11.5 |
| Finance and Treasury Services | 62.6 | 69.2 | +6.7 |
| Accountability Offices | 14.8 | 15.6 | +0.8 |
| City Manager | 79.3 | 76.7 | −2.5 |
| **Groups need** | **6,381.0** | **6,917.7** | **+536.7** |
| Corporate accounts provide | 292.6 | 636.9 | +344.3 |
| **Property tax and special levies** | **6,088.3** | **6,280.7** | **+192.4** |

So the groups need $536.7M more, the corporate accounts provide $344.3M more, and the property tax rises by the other $192.4M. That includes growth in the number of properties, so it isn't the tax rate increase.

### Work

1. **Mock-ups with real figures,** as one throwaway page in `notes/` that Henrik can open:
   - one year (2026), and also 2024, to set beside Henrik's table
   - 2025 and 2026 side by side
   - two versions of each: **A,** Henrik's layout, with negative figures; and **B,** in words, with every figure positive (question 1)
   - a group opened into its programs, and the corporate accounts opened into their parts
   - printed on one letter page, and on a phone 360 pixels wide.
2. **All eight years.** Recompute the tables above without the planner's scripts, and explain any difference. Compare each program's last column with the note of 2026-12-24, and say where it matches the budget book (`mappings/program-book-net.csv`).
3. **Two years in general.** Try every pair of neighbouring years, and 2019 with 2026. Give a rule for programs that exist in only one of the two years, such as 2019's Facilities, Real Estate, Environment and Energy, which split in 2020. Say which entries in `trend-notes.csv` and `program-scope-changes.csv` affect a column, and which cancel out inside one.
4. **Trace the $92.3M,** in up to about an hour. In 2024 the earlier table has the groups needing $92,304,800 more than today's data (1.5%), and the corporate accounts providing more to match. By group: Community and Social Services +$54,975,100, Agencies +$38,907,900, Development and Growth +$3,911,200, Infrastructure −$4,850,200, and the rest under $0.5M each.
   - Two corporate rows are close in size: 5195, a $55,000,000 contribution to reserves, and 5209, a $92,478,400 draw from a reserve fund. Neither is an exact match, so they are leads, not reasons.
   - If it can't be found, say so and stop. Today's figures match the budget book by program, and the earlier table isn't being published.
5. **The words around it:** the title, the headings, one sentence on how to read it, and the notes. State these limits: approved budgets, not actual spending; it shows what a group needs, not whether that's right; and most taxes go into one pool, so it doesn't say that a given tax pays for a given group.

**Questions for Henrik,** each to be answered from the mock-ups:

1. **Negative figures, or words?** *Recommended:* B, words. Use "Needs" and "Provides" as the two sections, and split the middle column in two, "Set aside for reserves and capital" and "Drawn from reserves", so that nothing is negative. Negative numbers were "a little hard to read" in the dashboard.
2. **What is it called?** *Recommended:* "How the budget adds up to the property tax". Leave out "cash flow", because these are approved budgets.
3. **Which groups are the rows?** *Recommended:* the City's organizational groups, as in Henrik's table, each opening into its programs. The Budgetpedia function groups will also hold whole programs once cbrief-058 is built, so they could be a second choice later. The City service groupings can't be used, because they hold parts of programs, and transfers aren't reliable below the program (pbrief-017).
4. **Where do the rate-supported programs go?** *Recommended:* in a section of their own, "Pays its own way", because what they leave for others is zero. Henrik's table has them with the providers.
5. **How much of the corporate accounts is shown?** *Recommended:* one row that opens into its main parts, such as the land transfer tax, other revenue, debt charges, and money set aside for capital. It moves the most from year to year, and a reader will ask why.
6. **Two years: whose groups?** *Recommended:* the later year's, for both years, with a note that says so.
7. **Where does it live?** *Recommended:* a view of its own in the dashboard, with a link from the front page, "Download the table", "Cite", and a print on one page. A yearly PDF or an `.ods` file could come later.
8. **Dollars only, or also 2026 dollars and per 100,000 population?** *Recommended:* all three, as elsewhere in the dashboard, starting with dollars as budgeted.

**Deliverable:** the mock-ups, the checks and the design with its wording, in this brief's Report.

**Out of scope:** dashboard code; any change to `output/` or `mappings/`; "what if"; and flow (Sankey) charts, which Henrik ruled out on 2026-12-21.

**Working beside other sessions:** `sessions/README.md` belongs to cbrief-057 while it runs, so send the planner a message instead of editing the queue. Workboxes has priority on this machine: ask its planner, through ours, before opening a browser to check the mock-ups. Runs on Opus.

**Done when:** Henrik has answered the eight questions, and the approval is recorded below.

## Approval

_(Henrik's decision on each question, with the date)_

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
