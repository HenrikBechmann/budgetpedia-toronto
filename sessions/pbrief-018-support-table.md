---
title: A one-page support table for the whole City, from each group's budget down to the property tax
status: done (approved by Henrik, 2026-12-25); the coding brief is cbrief-060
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

**Approved by Henrik, 2026-12-25,** after opening the mock-up: "yes to all eight recommendations and the wording".

1. **Words, not negative figures** (version B), with the sections "Needs" and "Provides", and the middle column split into "Set aside for reserves and capital" and "Drawn from reserves".
2. **Name:** "How the budget adds up to the property tax".
3. **Rows:** the City's organizational groups, each opening into its programs.
4. **Rate-supported programs:** a section of their own, "Pays its own way".
5. **Corporate accounts:** one row that opens into its main parts.
6. **Two years:** the later year's groups for both, with a note.
7. **Where it lives:** a view of its own in the dashboard, linked from the front page, with "Download the table", "Cite" and a one-page print. A yearly PDF or `.ods` file could come later.
8. **Dollars:** all three choices, starting with dollars as budgeted.

**Wording:** as in the mock-up and the Report, including the dated notes.

**Design final, and the rules for the corporate accounts' 12 parts approved, by Henrik, 2026-12-25:** "yes, the design is final and I approve the rules". The rules are in the Report, under "The rule for each figure". Henrik was shown the five that took judgement: the solid waste rebate as a cost, the special levies, other capital, the Parking Authority dividend, and "Other costs" as a net figure.

## Report

_(run and approved by Henrik 2026-12-25)_

- **Model and usage:** Claude Opus 5.6, one session, no subagents, about 55,000 tokens written.
- **Produced:** [notes/2026-12-25-support-table-mockup.html](../notes/2026-12-25-support-table-mockup.html), a throwaway page. Open the file in a browser. Nothing in `output/`, `mappings/` or the dashboard changed.
- **Decisions still needed from Henrik:** none. All eight were answered on 2026-12-25 (see Approval).
- **What the skill should learn:** nothing for `prepare-budget-year`. For later designs: test a page's sums over every choice it offers, not only the ones in the screenshots.

### The mock-ups

- **What it holds:** versions A and B, every year from 2019 to 2026, any two years side by side, the three kinds of dollars, every row opened or closed, a phone preview 360 pixels wide, a Print button, and 2024 beside Henrik's earlier table.
- **Phone:** B fits, because each row's middle figures move under its name. A loses its last two columns unless the reader scrolls sideways.
- **Print:** one letter page with the rows closed, for one year or two. With the corporate accounts, the rate-supported programs or Agencies opened, it takes two pages. So the one-page print is the closed table.

### Answers to the questions, from the mock-ups

| | Question | Recommended | What the mock-ups showed |
|---|---|---|---|
| 1 | Negatives or words? | **B, words** | It works in every year and pair. A single program in surplus reads "provides 16.1" |
| 2 | Name? | **"How the budget adds up to the property tax"** | Fits a phone on two lines |
| 3 | Which groups? | **The City's organizational groups,** opening into programs | 9 rows in 2024 and 10 in 2026 |
| 4 | Rate-supported? | **Their own section, "Pays its own way"** | Always 0.0 left for others, so the two-year view leaves them out |
| 5 | Corporate accounts? | **One row that opens** into "What comes in" and "What goes out" | 12 parts, listed below |
| 6 | Two years: whose groups? | **The later year's,** with a note | Needs one rule for programs in only one year, below |
| 7 | Where does it live? | **Its own dashboard view,** linked from the front page, with "Download the table", "Cite" and a one-page print | A yearly PDF or `.ods` can come later |
| 8 | Which dollars? | **All three,** dollars as budgeted first | Per 100,000 population needs two decimals |

### The design

1. **One year.** Three sections, then the notes:
   - **Needs:** costs beyond its own revenue, + set aside for reserves and capital, − drawn from reserves, = needs from taxes and general revenue, with a bar. Largest first.
   - **Provides:** the corporate accounts, then the line "Property tax pays the rest".
   - **Pays its own way:** water, waste and parking.
2. **Two years.** Each year's need, and the change in words ("288.5 more"), with the largest increase first. An opened group shows **"Where the change comes from"** (costs, set aside, drawn from reserves) and then its programs.
3. **The corporate accounts' parts:**
   - *In:* land transfer tax; COVID-19 support the City expected; money from the federal and provincial governments; other revenue, such as investment income, fines and the hotel tax; drawn from reserves; Parking Authority dividend.
   - *Out:* interest on debt; debt repayment; special levies, set aside for transit and housing projects; set aside for other capital; set aside for reserves; other costs, such as the solid waste rebate and insurance.
4. **The corporate accounts' headings name debt repayment and the parking dividend,** because "Set aside for reserves and capital" doesn't cover them.
5. **Colour:** one, the approved blue for taxes and general revenue, `#257de0`.

**Why the two-year view opens into causes.** From 2025 to 2026, in $ millions:

- The groups' costs beyond their own revenue rise by 858.2, but they also draw 329.8 more from reserves. Their need rises by only 536.7.
- In Community and Emergency Services, costs rise by 282.3 and draws by 241.7, so the need rises by 49.2.
- The corporate accounts provide 344.3 more. Little of that is new revenue: they draw 94.2 more from reserves, and the land transfer tax falls by 136.2. Mostly they pay out less: other costs fall by 173.0, money for other capital by 124.1 and money for reserves by 86.7. This brief didn't trace why.

### The rule for each figure

_(added 2026-12-25 for the coding brief, and approved by Henrik the same day)_

**Sections,** the same codes in all eight years:

| Section | Program codes | Where the code list comes from |
|---|---|---|
| Corporate accounts | P06, P30, P31, P32 | group "Corporate accounts" in `mappings/program-organization.csv` |
| Pays its own way | P44, P51, P58 | "rate-supported" in `mappings/program-filters.csv` |
| Needs | every other program | its area in `program-organization.csv`, or "Agencies" |

**Property tax and special levies:** every row whose `group` is "Property tax and special levies". They are all revenue rows in P30, P31 and P32, five a year. Take them out before anything else, so that no section includes them. The write-off rows, one each in P30 and P31, are positive and reduce the total. **The amount of the special levies,** for the note, is the P32 row described below, not a tax row.

**The three middle figures,** in every section, from the rows that are left:

1. **Costs beyond its own revenue** (or, with the sign turned, revenue beyond its costs): `adj_type` "expense" and "revenue".
2. **Drawn from reserves:** `adj_type` "transfer" with `adj_category` "Contributions from reserves". Also "Parking Authority earlier earnings" (P51, 2021 only), and in the corporate accounts "Parking Authority dividend".
3. **Set aside:** every other "transfer" row. In P51 this includes the dividend that it pays.

**The corporate accounts' 12 parts.** Every row falls in exactly one. No rule depends on the year. The figure is the sum of `amount`, with the sign turned for the parts that come in.

| Part | Side | Counts as | `adj_type` | Rows |
|---|---|---|---|---|
| Land transfer tax | in | revenue | revenue | `group` "Land transfer tax" |
| COVID-19 support the City expected | in | revenue | revenue | `group` "Expected COVID-19 support" (found in 2021 to 2023) |
| Money from the federal and provincial governments | in | revenue | revenue | `group` "Federal support" or "Provincial support" |
| Other revenue, such as investment income, fines and the hotel tax | in | revenue | revenue | `group` "All other revenue", or "User fees and licences" except in P30 |
| Drawn from reserves | in | drawn | transfer | `adj_category` "Contributions from reserves" |
| Parking Authority dividend | in | drawn | transfer | `adj_category` "Parking Authority dividend" |
| Interest on debt | out | costs | expense | `group` "Debt interest" |
| Debt repayment | out | set aside | transfer | `adj_category` "Debt principal" |
| Special levies, set aside for transit and housing projects | out | set aside | transfer | P32, `adj_category` "Contributions to reserves" |
| Set aside for other capital | out | set aside | transfer | `adj_category` "To capital"; or, outside P32, "Contributions to reserves" with `flag` "capital from current" |
| Set aside for reserves | out | set aside | transfer | outside P32, `adj_category` "Contributions to reserves" without that flag |
| Other costs, such as the solid waste rebate and insurance | out | costs | expense, revenue | every other expense row, and the one P30 row in `group` "User fees and licences" |

**Things to watch:**

- **The solid waste rebate** is that one P30 row ("Waste Collect Rebate", $75.4M in 2026). It's a positive amount among the revenues, so it's shown as a cost.
- **"Other costs" is a net figure.** It includes offsets and internal charges, some of them negative, such as −$60.0M in P06 in 2026.
- **"Other revenue" in 2025** is net of one positive row in P31, $34.0M, whose purpose the file doesn't show.
- **Stop on a new label.** If a row fits none of the parts, or more than one, the build should fail and not put it in "other".

**How this was checked.** A second script, written from the rules above and not from the mock-up's code, ran on all eight years. Every corporate row fell in exactly one part. The parts add up exactly to the three figures, and each part is within $0.50 of the mock-up's, which holds whole dollars. In $ millions:

| Year | Revenue beyond its costs | − Set aside | + Drawn, and dividend | = Provides |
|---|---|---|---|---|
| 2019 | 707.2 | 944.6 | 246.6 | 9.2 |
| 2020 | 822.4 | 1,008.0 | 265.6 | 80.0 |
| 2021 | 2,157.4 | 1,135.8 | 208.4 | 1,230.0 |
| 2022 | 2,052.4 | 1,243.8 | 226.6 | 1,035.1 |
| 2023 | 1,876.5 | 1,425.8 | 289.1 | 739.8 |
| 2024 | 1,015.8 | 1,433.2 | 725.0 | 307.6 |
| 2025 | 1,041.6 | 1,635.9 | 887.0 | 292.6 |
| 2026 | 1,120.5 | 1,497.9 | 1,014.3 | 636.9 |

### Wording

- **How to read it, one year:** "What a group's costs come to beyond its own revenue, plus what it sets aside, less what it draws from reserves, is what it needs from taxes and general revenue. The corporate accounts provide part of that, and property tax pays the rest."
- **Two years:** "What each group needs from taxes and general revenue, in two years. When the groups need more, the corporate accounts provide more, property tax rises, or both."
- **Notes always shown:**
  - "These are approved budgets, not actual spending. The table shows what each group needs, not whether that is the right amount."
  - "Most taxes go into one pool, so this doesn't say that a given tax pays for a given group."
  - "Property tax here includes special levies, such as the City Building Fund, which the City's budget book leaves out of its total: $458.8 million in 2026. The corporate accounts put the same amount into reserves, for transit and housing projects."
  - "Figures are rounded, so they may not add up exactly."
- **One year only:**
  - "Corporate accounts hold the City's money and costs that belong to no program, such as the land transfer tax, investment income and debt. The split of debt payments between interest and repayment is our estimate."
  - "Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside everything they earn beyond their costs, most of it for capital. The Parking Authority also pays the City a dividend, which the corporate accounts receive."
- **Two years only:**
  - "Both years use the City's groups of 2026, so that a group holds the same programs in each. The City's own 2025 documents may group them differently."
  - "The change in property tax includes tax from new buildings, so it isn't the tax rate increase."
- **With 2026 in the other two dollar choices:** the dashboard's 2026 estimates, 2% inflation and the 2025 population.

The dated notes are in the mock-up, with their full wording. They cover what is listed under "Which notes matter".

### Checks

| Check | Result |
|---|---|
| The planner's eight-year table, recomputed from `output/` by a separate script | Every figure is the same. Each year adds up to zero within $0.41 |
| Each program's last column against the note of 2026-12-24 | All 468 programs and years agree within $0.02 |
| 2024 by group, against the City's rows in `working/` | The same, except rate-supported, where our added rows count capital contributions |
| All seven neighbouring pairs, and 2019 with 2026 | Each adds up to both years' property tax. 2025 to 2026 gives the brief's table |
| The page itself: both versions, three kinds of dollars, every year and every pair, with every row open (216 views) | Sums hold, no missing figures, and nothing negative in B |

**Against the budget book,** read from the approved `mappings/program-book-net.csv`, not worked out again. The programs that need support match within $50,000, except:

- **Toronto Community Housing subsidy:** the shelter division from 2019 to 2021 and the Housing Secretariat in 2023 differ by it. In 2022 the two match only when taken together with it.
- **No book figure listed:** Toronto Atmospheric Fund (2020 to 2026), Transit Expansion (2021) and CreateTO (2024 to 2026).

**Changes in each pair,** in $ millions, on the later year's groups:

| Years | Groups need | Corporate accounts provide | Property tax and special levies |
|---|---|---|---|
| 2019 to 2020 | +242.1 | +70.8 | +171.3 |
| 2020 to 2021 | +1,280.2 | +1,150.1 | +130.1 |
| 2021 to 2022 | +26.3 | −194.9 | +221.2 |
| 2022 to 2023 | +38.5 | −295.4 | +333.9 |
| 2023 to 2024 | +38.7 | −432.1 | +470.9 |
| 2024 to 2025 | +394.8 | −15.0 | +409.8 |
| 2025 to 2026 | +536.7 | +344.3 | +192.4 |
| 2019 to 2026 | +2,557.3 | +627.7 | +1,929.6 |

### The rule for two years

1. Place every program in its group of the later year, for both years.
2. A program found only in the earlier year goes in the later-year group of the programs that replaced it. Facilities, Real Estate, Environment and Energy (P13, 2019) is the only one, and both of its successors are in one group. If successors were ever in different groups, that would need a decision.
3. A program found only in the later year shows "not separate" in the earlier one. This applies to its two successors, Toronto Emergency Management, Toronto Atmospheric Fund and Transit Expansion (from 2020), the Chief Information Security Officer (2021) and Development Review (2025).

**One case to word:** on the groups of 2024 to 2026, Development and Growth Services has a small surplus in 2020 ($1.7M) and 2021 ($1.5M). The page says "provides 1.7".

### Which notes matter

**They change what a group needs, so the page shows a note:**

- COVID-19 support, 2021 to 2023: all of it is in the corporate accounts.
- Internal charges, 2020: Corporate Services recovered less from others, so it needs more and they need less.
- Social housing, 2022 ($777.2M in 2021): shown only when a year up to 2021 is compared with 2024 or later. In other pairs both programs are in one group.
- Federal shelter support, 2025 ($250.3M).
- Court fines, 2025 ($69.3M).
- Urban Forestry, 2026 ($46.9M in 2025).

**Too small for a note:** Strategic Partnerships in 2020 ($0.7M), Toronto Emergency Management (about $2.9M), and the Development Review and City Planning moves in 2025 and 2026 (up to about $2.3M).

**They cancel out inside a column or a group:** capital for water and waste (2022), capital from current (2024), capital recoveries (2026), conservation authority (2020), child care (2023), environment and energy (2020), purchasing (2025) and financial strategies (2020).

**They move money between columns, but hardly change the need:** housing revitalization (2025) and the World Cup (2026).

### The $92.3M

**Found.** Henrik's earlier table matches the Mayor's proposed budget of February 1, 2024. Today's data is the budget that Council approved on February 14. In thousands of dollars, the two reasons give 92,303.8, against a difference of 92,304.8:

| Reason | Amount |
|---|---|
| **Placed differently:** counted as corporate in one table and in a group in the other | **+117,428.3** |
| Court Services' surplus, 61,932.8, and Toronto Building's, 16,146.9: with the providers then, inside their groups now | +78,079.7 |
| Parking enforcement: in Agencies then, in the corporate accounts now, as in the City's file | +51,340.9 |
| Community centres, 11,230.6, and arenas, 761.7: corporate then, in Agencies now | −11,992.3 |
| **Added between the proposed and approved budgets** | **−25,124.5** |
| Housing Secretariat 12,235.5; Transportation 4,100; Parks 2,970; shelter 1,413; Economic Development 1,380; Social Development 1,195; Municipal Licensing 750; City Manager's Office 440; Library 241; conservation authority 200; Environment and Climate 200 | |

- **Sources:** `2024.Mayor's Report on the Proposed Budget.backgroundfile-242895.pdf`, PDF pages 3 (Court Services), 13 (Toronto Building), 23 (parking enforcement) and 25 (centres and arenas), and Council's decision, 2024.MPB15.1, for the changes (PDF page 11 for housing).
- **The planner's two leads,** rows 5195 and 5209, aren't the reason.
- **The property tax differs too:** 5,303.8 million then and 5,678.5 million now. The earlier figure leaves out the special levies ($354.8M) and about $19.8M of supplementary taxes less write-offs.

### Limits

- The debt split between interest and repayment is our estimate.
- The City's 2025 and 2026 documents may show other groupings for the same year.
- The mock-up was looked at in Chrome only, and on a simulated phone, not a real one.

## Review

_(only if Henrik asks for one)_
