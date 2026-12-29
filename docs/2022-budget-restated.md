# Toronto's 2022 operating budget: a pro forma normalized statement

This page takes the budget that the City of Toronto approved for 2022 and sets it out as an ordinary income statement: money in, money out, and the difference. We call that **normalized**. We also call it **pro forma**, because it is our version and parts of it are estimated. The City didn't produce it.

Every change is listed here with its evidence, and so are the weak points, so that you can check the result for yourself.

- **The figures are in data files.** The statement is [2022.statement.csv](../output/2022.statement.csv), and every row behind it is in [2022.normalized-budget.csv](../output/2022.normalized-budget.csv).
- **There is a formatted spreadsheet of this statement,** revision 4, to read online as a [Google Sheet](https://docs.google.com/spreadsheets/d/1VVf7XpUA_WZolTBrkp1big_ex02XlDJxsK5ejgovvH0/edit) or download as an [.ods file](https://drive.google.com/file/d/1xsjkbT_lEeO7Cf-VMUchp8dMp-b-bcFk/view). It has the statement, every change and every row, and a list of the rules we applied. Three earlier versions are still available: revision 3, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1Cq38S1YF0NwD3osFO75rC6sDy-X-wZvmHN-m5JtwrCc/edit) or an [.ods file](https://drive.google.com/file/d/1lqbZ-xq6SY19Si6HHFGcWG7pFXnvoC6x/view), revision 2, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1bRnxQAiaKT_iusvQfXcdPzvDgHOgcRSGTwzZ_cY2IPI/edit) or an [.ods file](https://drive.google.com/file/d/1odRp5G2fTY1RQXpqAoTjXPEs1e_oU_xw/view), and revision 1, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1fejxFtVKPNUqYuPnnZbsPfTBYz0f1fLZxDFnApUB5ps/edit) or an [.ods file](https://drive.google.com/file/d/1zB1UXEDO_YaG6UMlXCARLYNdmamLoz8a/view). None of them has the [changes since revision 3](#changes-since-revision-3). Revisions 1 and 2 also don't have the [change since revision 2](#changes-since-revision-2), and revision 1 doesn't have the [changes since revision 1](#changes-since-revision-1).
- **Who made it:** Budgetpedia (Henrik Bechmann). It is a draft, prepared with an AI assistant. Separate Claude sessions reviewed the figures and this page, but no separate person has. See [who has checked it](#who-has-checked-it).
- **Statement base: City of Toronto budgets.** The figures are the City's approved plans for the year. They aren't actual results, and they don't come from its audited financial statements.
- **The dollars are nominal.** They are 2022 dollars, not adjusted for inflation.
- **The City's own figures are kept.** Our data file has every row of the City's detailed budget, unchanged, beside our version. On this page, "detailed budget" means the spreadsheet that the City publishes with its approved operating budget.

## Changes since revision 3

These changes were made in all eight years from 2019 to 2026. The first group, made on 2026-12-29, changes some figures. The second, made on 2026-12-27, changes only words.

**The operating surplus is $67.3 million lower: $1,940.3 million, not $2,007.6 million.** Development charges ($65.7 million) and Planning Act money ($1.6 million) that the City takes out of reserve funds no longer count as revenue. The other changes below don't affect it.

- **Money from reserves is now a transfer, with one exception.** The City's budget counts it as revenue. We don't, because it came in earlier. A [new section](#money-from-reserves-is-a-transfer) explains this, and why the City's audited statements differ. If development charges and Planning Act money still counted, the surplus would be $2,007.6 million.
- **The exception is the [provincial gas tax](#4-provincial-gas-tax-counted-as-provincial-money), $91.6 million, which stays in revenue.** The page now says that this is our correction to the City's record, that it is the provincial tax and not the federal one, and that the City's own books count it in two ways.
- **Most money for capital projects is now under "To capital", even where the City labels it as a contribution to reserves.** This moves the special property tax levies ($233.6 million) and $1.0 million for childcare buildings. The City labels them as contributions to reserve funds, and we showed them that way too. Its documents say that the money is for capital projects. Some stays under reserves, where the City's label puts it, because we change the City's labels as little as we can. The largest amounts are for the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve.
- **So "Net reserves" is now −$76.5 million. It was $225.4 million.** Part of the change is the development charges and Planning Act money. This doesn't mean that the City's reserves shrink by that amount. See [the note on this line](#money-moved-between-the-citys-own-accounts).
- **The reserve and capital lines can now be compared much more closely across the eight years.** The page used to say how to adjust them first.
- **The matching pair of rows at Exhibition Place** is in 2022 to 2025. The page said 2022 to 2026.

**The changes of wording:**

- **Planning Act money is now described as paid by property owners.** The page said "property owners, mostly developers". Where the City's budget books describe this money, the ones for 2019 to 2025 say "property owners", and the 2026 book says "Property Developers". "Mostly" was our word, not the City's.
- **Under [Why bother?](#why-bother), "income or spending" is now "revenue or expenses",** because the figures are budgets, not spending.

**The spreadsheet:** revision 4 has all of these changes. Revision 3 has the old words and figures.

## Changes since revision 2

This change was made on 2026-12-21, in all eight years from 2019 to 2026. No figure changed.

- **The line "Property tax" is now called "Property tax and special levies",** and its note gives the amount of the levies, $233.6 million. They were always in this line. At that time we showed the same money going into reserves. It is now under "To capital". See [money moved between the City's own accounts](#money-moved-between-the-citys-own-accounts).
- **The spreadsheet:** revision 3 has the same change. Revision 2 has the old name and the same figures.

## Changes since revision 1

These changes were made on 2026-12-20, in all eight years from 2019 to 2026. None of them changes the operating surplus. The changes in how money is counted lower revenues and expenses by the same amount.

- **Exhibition Place's $969,110 rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and outsourcing,** because the City pays itself. Revenues and expenses are each $1.0 million lower. See [the Exhibition Place pair](#exhibition-places-rent-subsidy).
- **Payments from City agencies and boards to City programs, and transfers from the Parking Authority to City programs, are now offsets against the programs' costs:** $31.9 million, in 28 rows. Revenues and expenses are each $31.9 million lower. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).
- **Contributions from and to current are now internal charges, as in 2020 and 2021:** revenues $2.2 million lower, and expenses lower by the same amount. See [payments labelled from and to "current"](#payments-labelled-from-and-to-current), which also gives the reason for including the corporate row among them.
- **Wording:**
  - Planning Act money is now described as paid by property owners, mostly developers, as the budget books say.
  - The note on the corporate fees row gives the figures behind our view that most of it is parking tag revenue. Revision 1 called it unexplained.
  - "Treats savings as spending" is now "treats savings as expenses", because the figures are budgets, not spending.
- **Investment income:** the page now says who we think pays the dividend in it, Toronto Hydro, and what would change if that money were the City's own.
- **Toronto Water and Solid Waste:** we added a note that before 2022 the City labelled the money they put aside for capital as contributions to reserves. The note is gone now, because our lines can now be compared much more closely across the eight years.
- **Exhibition Place's other matching pair,** $3,801,300 on each side, stays as the City lists it, and is now described as unexplained. See [weak points](#weak-points).
- **The spreadsheet:** its Changes sheet lists the same changes, and also the changes to the spreadsheet's own layout and wording.

Every figure on this page that depends on total revenues or expenses has been updated: the statement, the shares, the tables of offsets and of the steps from the City's totals to ours, and the what-ifs.

## The result

| 2022 approved budget, $ millions | City's detailed budget | Normalized |
|---|---:|---:|
| Revenues | 15,228.4 | 13,841.1 |
| Expenses | 14,225.1 | 11,900.8 |
| **Operating surplus** (revenues less expenses) | **1,003.4** | **1,940.3** |
| Net internal transfers | not shown | 1,940.3 |
| **Balance** | **1,003.4** | **0.0** |

**"Operating surplus" here means money from outside the City, less costs paid to people and organizations outside it.** The City uses "operating budget" for something wider. Its version also includes money moved to and from reserves, money moved to capital projects and repayments of debt, and it is set so that nothing is left over.

**72% of this surplus is COVID-19 support that the City expected but didn't have.** The budget counts on $1,399.1 million from the federal and provincial governments. Three weeks before Council approved the budget, $19 million of it had been secured. Without the expected support, the surplus is **$541.2 million**. By the end of 2022 the City had received $850.3 million. See [the judgement below](#a-judgement-13991-million-of-expected-covid-19-support).

**The $1,940.3 million is not spare cash.** The budget assigns all of it, and $76.5 million more from reserves:

- $1,578.6 million goes to capital costs, such as water mains, transit and housing
- $438.2 million repays debt

**About the signs.** Revenues and surpluses are positive numbers on this page. In the City's detailed budget and in our data files, revenues are negative and expenses are positive. In [2022.statement.csv](../output/2022.statement.csv), the surplus is therefore −1,940,295,493.10.

## The idea behind it

Two principles explain the changes on this page.

### First principle: money moved inside the City is neither revenue nor an expense

Draw a circle around the City, and count the money that crosses it. Money that comes in from outside is revenue. Money that goes out to pay for something is an expense. Money that moves from one City account to another never crosses the circle, so it is neither.

**One exception is debt.** Repaying principal does send money out, to lenders. But it repays borrowing and lowers what the City owes, so it isn't counted as an expense. Interest is.

**The City does much the same for its own financial statements.** Its 2022 financial report says that "All intercompany assets and liabilities and sources of financing and expenses have been eliminated in these consolidated financial statements" (PDF p. 52). When the report restates the budget for those statements, it takes out "Debt principal repayments" and "Internal charges", among other things (PDF p. 79). The City goes further than we do. It also brings in other agencies and corporations, and replaces capital spending with a yearly charge for wear (amortization).

### Second principle: recoveries and discounts reduce the cost or revenue they belong to

When the City gets part of a cost back, the real cost was lower. When it gives back part of a fee, it really earned less. So a supplier discount lowers expenses, and a rebate on waste fees lowers revenue. We call these **offsets**.

**The test:** we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. In a few cases the City's files don't show what an amount recovers, and this page says so.

**An offset never changes the surplus.** It lowers revenues and expenses by the same amount. Offsets are listed under [change 7](#7-recoveries-rebates-and-other-offsets) and [change 8](#8-costs-charged-to-capital-projects).

### Why bother?

The detailed budget is a cash plan that mixes money from outside with money moving between the City's own accounts. That has four effects:

1. **It doesn't balance.** Revenues are $1,003.4 million more than expenses, and the file doesn't show where that money goes.
2. **It counts some money twice.** Divisions charge each other $312.5 million. The file counts that as an expense of one division and as revenue of another.
3. **It treats savings as expenses and withdrawals as income.** The $679.1 million put into reserves is listed with expenses. The $612.6 million taken out of reserve funds is listed with revenues.
4. **It treats some money given back as revenue or expenses.** The $75.4 million of waste fees that the City rebates is listed as an expense. The $207.2 million of staff costs charged to capital projects is listed as revenue.

## Where the money comes from

| Revenues | $ millions | Share | What's in it |
|---|---:|---:|---|
| Property tax and special levies | 4,873.8 | 35.2% | The levy (4,878.8, including 233.6 from special levies), supplementary taxes (40.4) and a smaller levy (6.8), less tax that isn't expected to be collected (52.2). The special levies go to capital projects |
| Provincial support | 2,498.2 | 18.0% | Subsidies, and $91.6 million of gas tax. The largest amounts are for Toronto Employment & Social Services ($1,040.8 million) and Children's Services ($450.8 million). |
| Expected COVID-19 support | 1,399.1 | 10.1% | Money that the City expected from the federal and provincial governments. See [below](#a-judgement-13991-million-of-expected-covid-19-support). |
| Federal support | 287.6 | 2.1% | Subsidies. The largest amounts are for the Housing Secretariat ($96.9 million), Shelter, Support & Housing Administration ($86.5 million) and Children's Services ($76.4 million). |
| User fees and licences | 1,889.5 | 13.7% | Fees, licences and permits (1,965.4), less rebates and refunds (75.9). Transit brings in $793.1 million, including $6.0 million from Wheel-Trans. |
| Sale of water | 1,354.2 | 9.8% | Water charges |
| Land transfer tax | 944.0 | 6.8% | The City's tax on property sales |
| All other revenue | 594.7 | 4.3% | See below |
| **Total** | **13,841.1** | | |

Figures and shares may not add exactly because of rounding.

**All other revenue** combines smaller lines:

| In all other revenue | $ millions |
|---|---:|
| Interest and investment income | 218.6 |
| Fines and penalties | 138.7 |
| Payments in lieu of taxes | 95.4 |
| Other City taxes: a smaller levy (10.7) and the sign tax (9.5). The hotel tax (16.9) is collected and all of it is passed on. | 20.2 |
| Everything else: sundry revenue and contributions (133.2) and donations (2.5), less the costs of raising corporate revenues (13.9) | 121.9 |
| **Total** | **594.7** |

Every row's group is in the `group` column of [2022.normalized-budget.csv](../output/2022.normalized-budget.csv). The rule that put it there is in `group_rule_id`, and the rules are in [2022.groups.csv](../mappings/2022.groups.csv).

**The City's labels don't name the source of $95.6 million of this revenue.** That is 126 rows labelled only `Sundry Revenue`, `Contrib - Other`, `Contrib.-Others` or `Others`. They are 16.1% of this group and 0.7% of all revenues. The largest are:

- **$32.1 million in Transportation Services (row 19668).** The program's approved budget notes show that this is advertising revenue from street furniture. See [the open items](#estimates-and-open-items).
- **$13.8 million in Non-Program Revenues (row 18721).** The files don't say what it is.
- **$9.0 million, which is all of the Toronto Atmospheric Fund's revenue (row 19278).**

**Don't confuse this group with the City's category called `Other Revenue`.** The City's category is $8,029.2 million. It holds property tax, the land transfer tax, fines, investment income and more. It doesn't hold the expected COVID-19 support, which the City lists with provincial subsidies.

**About these groups:**

- **Investment income includes a dividend.** Row 18712, labelled `Investment Income`, is $181.4 million. The budget book shows $104.5 million of interest and investment earnings and $79.0 million of dividend income (PDF p. 103). It mentions "the Toronto Hydro dividend" among the corporate revenues hurt by COVID-19 (PDF p. 95), but its table doesn't name who pays. We think that the whole $79.0 million is from Toronto Hydro, because the City's variance report for 2022 explains its dividend income by "higher Toronto Hydro earnings in 2021" (variance report, PDF p. 57). That is an inference, and so is that the dividend is in this row. It isn't the Parking Authority's dividend, which we count as a transfer. We treat Toronto Hydro as an outside organization, because its own accounts aren't in the detailed budget. If the dividend were money moved inside the City, revenues would be $13,762.1 million and the surplus $1,861.3 million.
- **The expected COVID-19 support has a line of its own.** The City labels it as a provincial subsidy. We don't put it under provincial support, for the reasons [below](#a-judgement-13991-million-of-expected-covid-19-support).
- **Fines include $1.45 million that the City lists inside Non-Program Expenditures (row 18699).** It stays revenue, because a fine is paid by someone outside the City.
- **The Property tax and special levies line includes $6.8 million labelled `Tax Levy` inside Non-Program Expenditures (row 18702).** It stays revenue too.
- **Provincial support includes the gas tax,** which the City labels as a draw from a reserve fund. See [change 4](#4-provincial-gas-tax-counted-as-provincial-money).
- **$20.4 million of user fees is in the City's corporate revenues (row 18706),** labelled only `Fees, Service Charges`, and the files don't say what for. The budget book has no line with this name or amount (PDF p. 103). We think that most of it is parking tag revenue. The $88.3 million of parking tag revenue in the City's briefing note, less the $71.6 million `Fines` row in the same program (row 18707), leaves $16.7 million. See [parking tags](#parking-tags-as-a-whole). We count it with user fees, where the City lists it.

### A judgement: $1,399.1 million of expected COVID-19 support

Row 18719 of the detailed budget is $1,399,071,000 of revenue in the corporate program Non-Program Revenues. Its label is `Provincial Grants & Subsidies`. The budget book has the same amount on a line named "COVID-19 Recoveries" (PDF p. 103).

**We show it on a line of its own, and call it expected.** The governments hadn't agreed to pay it when Council approved the budget.

**Evidence:**

- **The budget book says that it is expected from both governments.** It says that "the 2022 Council Approved Operating Budget for Non-Program Revenues includes $1.4 billion in continued COVID-19 funding from the Government of Canada and the Province of Ontario" (PDF p. 96).
- **The City said that the support was uncertain.** A briefing note dated January 28, 2022 says: "As of the time of the 2022 budget launch, the support from the government of Canada and province of Ontario is uncertain" (Briefing Note 18, PDF p. 1). Council approved the budget on February 17, 2022 (agenda item 2022.EX30.2, p. 1 of our copy).
- **Very little had been secured.** "To date only $19 million in 2022 COVID-19 support funding has been secured" (Briefing Note 18, PDF p. 3).
- **The City had a fallback.** "If provincial and federal government funding is not fully received, the City will be required to redirect available and eligible capital funding to maintain a balanced budget" (budget book, PDF p. 96).

**No document that we found splits the amount between the two governments.** The City's label says provincial, and the budget book says both. That is why the amount isn't under provincial support. If it were, that line would be $3,897.3 million, or 56% larger.

**What happened:** the City's report on the year gives the result (variance report, PDF pp. 1 and 2).

| $ millions | Budgeted | Received | Savings | Shortfall |
|---|---:|---:|---:|---:|
| Transit | 561.1 | 452.6 | 17.1 | 91.4 |
| Shelters | 288.3 | 86.8 | 0 | 201.6 |
| Municipal | 490.1 | 251.5 | 136.2 | 102.4 |
| Public Health | 59.6 | 59.4 | 0.2 | 0 |
| **Total** | **1,399.1** | **850.3** | **153.5** | **395.3** |

The figures are the City's, and its shelter line is out by $0.1 million because of rounding.

- **The City received $850.3 million,** 61% of what it had budgeted.
- **Savings covered $153.5 million.** The report calls them internal savings.
- **$395.3 million was missing.** The report recommends covering it with "$300 million in 2022 budgeted Capital From Current (CFC) funds" and "$95.3 million in COVID-19 backstop funding from the Tax Rate Stabilization Reserve" (PDF p. 4). So staff proposed to cover the shortfall with money meant for capital projects, and with a reserve.
- **Another table in the same report has a different figure.** Its table of corporate accounts shows $867.4 million received on the COVID-19 line, against the same budget (PDF pp. 17 and 21). The report doesn't explain the difference of $17.1 million. It is the same amount as the transit savings above, but the report doesn't say that they are connected. We use $850.3 million, because the report's summary uses it, and because it fits the "$549 million shortfall" that the report gives elsewhere (PDF p. 57).

**Why we still count it as revenue:** this statement sets out the budget that Council approved, and that budget counts on this money. It would come from outside the City. Our statement base is the City's budgets, not its results.

**The case against:** a budget shouldn't count money that nobody has agreed to pay. The City itself planned to fall back on its own capital funding. On that view, revenues are $12,442.0 million and the surplus is $541.2 million.

**Part of it had been promised.** Besides the $19 million, Toronto Public Health's approved budget notes list COVID-19 costs and lost revenue of $76.6 million for which "100% funding for eligible expenses has been committed by the Ministry of Health" (PDF p. 21). After $17.0 million of savings, Public Health's net amount is $59.6 million, which is the amount in the table above.

## Where the money goes

| Expenses | $ millions | Share | What's in it |
|---|---:|---:|---|
| Direct service costs | 7,507.8 | 63.1% | Salaries and benefits (6,596.6); materials, supplies and equipment (880.0); insurance, rent, property tax, phones, training and travel (222.0); general financial expenses (16.4); less staff costs charged to capital projects (207.2) |
| Outsourcing | 2,355.9 | 19.8% | Contracted services (1,412.0), which include day care (557.5) and per diems for shelter (122.9); other services (711.5); shelter rentals (89.7); consultants and other professional services (80.6); property assessment (46.5); repairs and maintenance (16.6); less [the rent subsidy that Exhibition Place receives from the City](#exhibition-places-rent-subsidy) (1.0) |
| Grants and transfers | 1,922.6 | 16.2% | Payments to people and organizations. The largest are subsidies to nonprofits 504.8, shelter supplements 397.5, basic needs 375.9 and grants 328.3. The total is after a negative row of 44.0, labelled `Income Credits` (row 13610). |
| Debt interest | 292.0 | 2.5% | An estimate. See [change 2](#2-debt-payments-split-in-two). |
| Offsets | −177.6 | −1.5% | Costs that others pay back, including City agencies and boards, and four corporate amounts. See [change 7](#7-recoveries-rebates-and-other-offsets). |
| Internal charges | 0.0 | | $312.5 million charged by one division and recovered by another, and $2.2 million of [payments labelled from and to "current"](#payments-labelled-from-and-to-current). The paying side is $2,834.52 larger |
| **Total** | **11,900.8** | | |

Figures and shares may not add exactly because of rounding.

**The purpose of $412.3 million of outsourcing isn't known.** That is 190 rows labelled only `Other Expenses`. They are 17.5% of outsourcing and 3.5% of all expenses. The largest amounts are in the Toronto Transit Commission ($177.7 million, in one row), Shelter, Support & Housing Administration ($72.7 million), the Toronto Police Service ($48.6 million) and the Toronto Parking Authority ($31.6 million).

**One large salary row isn't explained either.** Row 5159 is $177.3 million of salaries in the corporate program Non-Program Expenditures. Its label is `Full Time - Regular Pay Sap`. The budget book's lines for that program don't mention salaries (PDF p. 101). We count the row as a direct service cost, as the City lists it.

**A $95.1 million corporate expense isn't explained either.** Row 5167 is $95,100,000, also in Non-Program Expenditures. The City files it under `Service And Rent`, and its label is only `Other Services`. We count it in outsourcing, with most of that category, and it is 4.0% of the group. No document that we found says what it is for.

It may be money set aside for COVID-19 costs. That is an inference. The City's year-end report says this about a line called Other Corporate Expenditures: "Favourable net expenditure variance of $16.1 million is primarily attributable to provision for COVID-19 funding held in Non-Program which is offset by impacts experienced in City Divisions and Agencies" (variance report, PDF p. 53). The report doesn't give the size of that provision, or name this row. See [the open items](#estimates-and-open-items) for what would change.

**The groups are judgements.** These are the ones that could be argued either way:

- **Shelter rentals, $89.7 million, are in outsourcing.** See [the judgement below](#a-judgement-hotel-rent-shelter-rentals-and-per-diems).
- **Public Health's rent, $5.56 million, stays in direct service costs (row 14961).** Its label is `Rental Of Prop. (Other Than Office)`, the same label as the shelter rentals, and its service is Infectious Diseases. It may pay for rooms at the Voluntary Isolation Centre, which the budget book says cost $12.3 million in 2022 (PDF p. 809). That is an inference, and nothing in the files ties the row to the centre. If it does pay for rooms, the amount belongs in outsourcing.
- **General financial expenses, $16.4 million, are in direct service costs.** The label is `Financial Expenses General`, in five rows. The Toronto Transit Commission has $15.4 million of it, or 94%. We think that it is mostly insurance and claims. In the 2025 detailed budget the Commission has nothing under this label, and has rows labelled `Insurance` that it lacks in 2022. That is an inference.
- **Property assessment, $46.5 million, is in outsourcing (row 5175).** The City lists it with contributions and transfers. It pays for a service, so we count it as one.

The groups don't affect the totals. Each row is in exactly one group.

### Negative amounts among the expenses

The City lists 19 negative amounts among its expenses. Together they are −$44,000,002.55.

| Label in the detailed budget | Group | Negative rows | $ | What it seems to be |
|---|---|---:|---:|---|
| `Income Credits` | Grants and transfers | 2 | −44,000,000.39 | **Not explained in the files.** Row 13610 is −44,000,000.00, in Toronto Employment & Social Services. The other row is −0.39. |
| `Contributions To Insurance Reserve Fund` | A transfer, so not in the expenses | 3 | −0.76 | Rounding |
| `Fringe Benefits To Be Distributed` | Direct service costs | 11 | −0.57 | Rounding |
| `Gapping` | Direct service costs | 2 | −0.50 | Rounding |
| `Insurance` | Direct service costs | 1 | −0.33 | Rounding |

**The Income Credits row** lowers grants and transfers by $44.0 million. The label could mean money that people on social assistance earn or receive, which lowers what the City pays them. That is only a guess. The program's approved 2022 budget notes don't mention income credits. If the row is really revenue, revenues would be $13,885.1 million and expenses $11,944.8 million. The surplus wouldn't change.

### A judgement: hotel rent, shelter rentals and per diems

Three costs of sheltering and housing people are in outsourcing. Together they are $241.7 million, or 10.3% of the group.

| Label in the detailed budget | Where | Row | $ |
|---|---|---:|---:|
| `Welfare Per Diem Costs` | Shelter, Support & Housing Administration | 9676 | 108,523,747.74 |
| `Welfare Per Diem Costs` | Housing Secretariat | 3920 | 14,386,137.00 |
| `Rental Of Prop. (Other Than Office)` | Shelter, Support & Housing Administration | 9651 | 89,741,694.65 |
| `Motel/Hotel Rental Charges` | Shelter, Support & Housing Administration | 9599 | 29,025,242.00 |
| `Motel/Hotel Rental Charges` | Toronto Public Health | 14926 | 5,290.83 |

We asked what the City's money buys. Paying a supplier for a service to people is outsourcing. Giving money to people or organizations is a grant or transfer. Renting space for the City's own work is a direct service cost.

**The shelter rentals are the least certain.** The label says only that property is rented. We count the row as outsourcing because we think that most of it pays for hotel and motel rooms used as shelter. That is an inference from two things:

- **The budget book describes temporary sites.** It says that "the shelter system was significantly transformed through operation of 26 temporary shelter sites to achieve physical distancing in existing shelters" (PDF p. 219).
- **The amount under this label rose and fell with the pandemic.** In the shelter program's rows, it is $2.6 million in the 2019 detailed budget and $7.6 million in 2020. It is $108.8 million in 2021, $89.7 million in 2022, $113.1 million in 2023 and $101.3 million in 2024. Then it is $7.1 million in 2025 and $6.5 million in 2026. In 2025 the amount under the hotel label rises from $31.0 million to $109.7 million.

**About $7 million of the row may be ordinary rent,** to judge by 2020 and 2025. We can't separate it.

**The case against:** the label doesn't say hotel. If the whole row is rent for space that the City runs itself, it is a direct service cost. Outsourcing would be $2,266.2 million and direct service costs $7,597.6 million.

**The per diems and hotel rooms** pay suppliers to shelter people, so they are outsourcing. If you think that all three costs are grants or transfers, outsourcing falls to $2,114.3 million and grants and transfers rise to $2,164.3 million.

### Parking tags as a whole

Parking tickets bring in money and cost money, but the statement spreads both over several lines. This table puts them together. The figures are the City's own, and nothing in the statement changes.

| 2022 budget, $ millions | Amount | Source |
|---|---:|---|
| Toronto Police Service Parking Enforcement Unit | 52.0 | Briefing Note 5, PDF p. 2 |
| Payments to the Province | 9.3 | Briefing Note 5, PDF p. 2 |
| **Costs** | **61.3** | Budget book, PDF p. 101 |
| **Revenue** | **89.4** | Budget book, PDF p. 103 |
| **Revenue less costs** | **28.1** | |
| Support from other City programs, not included above | 10.0 | Briefing Note 5, PDF p. 3 |
| Revenue less costs and support | 18.1 | Briefing Note 5, PDF p. 3 |

**Sources:** the briefing note gives the parts, and the budget book gives the two totals. The revenue is $88.3 million from tags and $1.1 million that the police unit earns. The note says that the three parts together give "$18.108 million in net revenue" (PDF p. 3).

**What the detailed budget shows, and what it doesn't:**

- **The payments to the Province are row 5168,** $9,345,105, labelled `Payments To Province`. It equals the note's figure.
- **No program or service is named for the police unit.** Its $52.0 million is inside Non-Program Expenditures, because that program's total equals the budget book's, and the book's total includes the parking tag line. We can't say which rows hold it. The only rows that name the unit are three small ones in other programs, labelled `Parking Enforcement Unit  -Towing Chrg` ($0.3 million together).
- **No revenue row names parking tags.** The note says that it "is recorded in the Non-Program Revenue corporate account" (PDF p. 1). That program's `Fines` row is $71.6 million (row 18707), which is less than the $88.3 million. The files don't show which other rows hold the rest. We think that most of the other $16.7 million is in the corporate fees row, $20.4 million (row 18706). That is an inference.
- **Some ticket processing can be seen in another program.** The Office of the Controller has a service named `RS-Parking Ticket`, with $3.4 million of expenses in 46 rows.

**Before you use these figures:**

- **The briefing note came with the proposed budget.** It is dated January 13, 2022. Its parts add up to the approved totals in the budget book, so we think that Council didn't change them.
- **The support is the City's own estimate** of what three other programs spend on tickets. It isn't a line in any budget.
- **Don't subtract these figures from lines of the statement.** The costs are spread over salaries, outsourcing and other groups, and we can't trace them row by row.

## Money moved between the City's own accounts

| Internal transfers | $ millions |
|---|---:|
| Contributions to reserves | 444.5 |
| Contributions from reserves | −521.0 |
| *Net reserves* | *−76.5* |
| To capital | 1,578.6 |
| Debt principal | 438.2 |
| **Net internal transfers** | **1,940.3** |

Net reserves is a subtotal of the two lines above it. It is negative, so the budget takes $76.5 million more out of reserves than this line shows going in.

**It doesn't mean that the City's reserves shrink by that amount.** This statement can't show how reserves change, for two reasons:

- **Some money for reserve funds is in "To capital".** The special levies, for example, go into funds that pay for transit and housing projects.
- **Some withdrawals are of money that never came in through the operating budget.** Development charges are the clearest example: they go straight into a reserve fund.

The City's [forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199402.pdf) gives the balances of the funds.

**Some money for capital is still in "Contributions to reserves".** Row 5187 ($68.0 million) equals two amounts on City staff's list of corporate reserve contributions. One is $40.0 million for the Capital Financing Reserve ([Appendix 3](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199451.pdf), PDF p. 1), which "provides financing for capital projects that would otherwise be financed through the issuance of debentures" ([2019 briefing note](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), PDF p. 5). We leave it there, because the row doesn't name the fund, and some of the fund's money goes back to the operating budget: $0.3 million a year in the [2019 forecast](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf) (PDF p. 1), and $16.0 million in 2024 ([staff's 2024 list](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), PDF p. 1).

Contributions from reserves leaves out one withdrawal, the provincial gas tax, which we count as revenue. It includes development charges and Planning Act money. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**The budget rested on the [expected COVID-19 support](#a-judgement-13991-million-of-expected-covid-19-support).** When $395.3 million of it didn't come, City staff proposed to cover the gap with $300 million of capital funding and $95.3 million from a reserve.

The Toronto Parking Authority's dividend to the City, $7.1 million, doesn't appear because one part of the City pays it and another receives it, so it cancels out.

**Not all of the $444.5 million going into reserves is savings.** It includes $32.1 million of street furniture advertising revenue, which the City puts into a reserve fund (row 17838).

**The $1,578.6 million to capital has four parts:**

- **$996.3 million is what Toronto Water, Solid Waste and the Parking Authority have left over.** We added those rows. See [change 1](#1-the-missing-10034-million).
- **$347.8 million is in eight rows that the City labels as contributions to capital.** Almost all of it, $341.9 million, is what the City calls "capital from current" (row 201): money from the operating budget that pays for capital projects. The budget book lists $342.9 million of it (PDF p. 101), which includes the $1.0 million for childcare buildings below. The book also shows $150.0 million of revenue against capital from current (PDF p. 103), which leaves a net $192.9 million (PDF p. 99). The detailed budget labels that revenue as a recovery from other City divisions (row 18258), and the matching charge is row 5190. So we treat both as an internal charge, and they cancel.
- **$233.6 million comes from special property tax levies** for transit and housing projects (row 5200): $192.9 million for the City Building Fund and $40.7 million for the Scarborough subway (budget book, PDF p. 99). It is also revenue, in the Property tax and special levies line.
- **$1.0 million goes to a reserve for childcare buildings** (row 200).

**The City labels some of this money as contributions to reserve funds:** the special levies and the money for childcare buildings. We put it here because the City's documents say that it is for capital projects. Our data files keep the City's label beside ours.

Some of the money in these funds may come back to the operating budget later, to pay for debt on the same projects.

**Debt principal** is $438.1 million from the split in [change 2](#2-debt-payments-split-in-two), and $0.1 million in one row of its own.

## What was changed

Each change has a rule number, such as C17 or J04. The rules, with their reasons and sources, are in [2022.classification.csv](../mappings/2022.classification.csv) and [2022.journal-entries.csv](../mappings/2022.journal-entries.csv).

### 1. The missing $1,003.4 million

The whole gap is in three programs that are funded by fees. The detailed budget shows their surpluses, but not where the money goes. We added it (J01, J02 and J03).

| Program | Added, $ | Where it goes |
|---|---:|---|
| Toronto Water | 975,792,799 | Its capital projects |
| Solid Waste | 13,157,460 | Its capital projects |
| Toronto Parking Authority | 14,401,441 | $7,079,990 to the City as a dividend, and $7,321,451 to its capital projects |

**Evidence:** the City's budget book lists the same three amounts (PDF p. 99). Its summary of each program calls the amount a "Capital Contribution" (PDF pp. 418, 348 and 755). The Parking Authority's dividend is also in row 18726, and in the book's corporate revenues at $7.1 million (PDF p. 103).

**One part is an inference.** The 2022 book doesn't say what happens to the rest of the Parking Authority's surplus, $7.3 million. Its summary calls the whole $14.4 million a capital contribution and doesn't mention the dividend. We put the rest with capital, because the City's 2024 budget book says that the Authority's net amount "provides a dividend to the City while the remainder is used to fund its Capital Program" (2024 budget book, PDF p. 105). If that is wrong, the $7.3 million is some other transfer, and the surplus doesn't change.

### 2. Debt payments split in two

The detailed budget has one main row for debt charges, $730.1 million (row 203). Interest is a cost. Repaying what was borrowed is not. We split the row into $292.0 million of interest (40%) and $438.1 million of principal (J04).

**This split is an estimate.** The City's budget files don't give one for this row. The evidence is in the City's 2022 financial report:

- **The report takes principal out of this budget.** To show the budget on the same basis as its statements, the report removes "Debt principal repayments ($439 – decrease)", in millions of dollars (PDF p. 79). That is 60% of the row, which leaves 40% for interest.
- **It is a restatement of this budget.** The same list removes "Internal charges ($312 – decrease)". The detailed budget's charges between divisions are $312.5 million.
- **The year's results give a different share.** For 2022 the report shows $375 million of interest on long-term debt and $465 million of principal repaid, for the City and its agencies together (PDF pp. 81 and 65). That would make interest 44.6%. But $75 million of that interest is Toronto Community Housing's, and the City's own is $291 million (PDF p. 87), close to our $292.0 million.
- **The schedule in the previous year's report doesn't help.** It lists $523 million of principal due in 2022, for the City and its agencies together, and no interest (2021 financial report, PDF p. 26).

**What it would change:** each percentage point moves $7.3 million between interest and principal. At 41%, interest is $299.3 million and the surplus is $1,933.0 million. At 39%, interest is $284.7 million and the surplus is $1,947.6 million. At 44.6%, the surplus is about $34 million lower than ours.

**The case against:** the $439 million may not cover exactly the same debt as row 203. The report doesn't say which lines it covers.

**One more row is debt principal.** Row 2088 is $137,500, labelled `Debt Charges - Principal`, in Economic Development & Culture. It isn't in the corporate debt row. We count it as a transfer, like the rest of the principal (C24). The file doesn't say what debt it repays.

### 3. Reserves and capital counted as transfers

Money put into reserves or capital projects is no longer an expense. The City lists $679.1 million going into reserves, in 396 rows, and $347.8 million going to capital. We show $444.5 million of the two together as contributions to reserves, and $582.4 million as money to capital (C02 to C05, and C36).

Money taken out of reserves is no longer revenue (C01). The City lists $612.6 million of withdrawals. We count $521.0 million as transfers. The rest is the one exception, the provincial gas tax, which section 4 explains.

### Money from reserves is a transfer

**We don't count money from reserves as revenue. The City's budget does.** The detailed budget lists these withdrawals among its revenues. We want to show what comes in and goes out in a year. Money in a reserve came in earlier, so we show a draw as an internal transfer.

**The one exception is the provincial gas tax,** $91.6 million. The province pays it, and it goes into a reserve fund and out again. We count it as provincial support. **This is our correction to the City's record,** and we keep such corrections to a minimum. See [the gas tax](#4-provincial-gas-tax-counted-as-provincial-money).

**Development charges and Planning Act money** come from developers and other property owners, for set purposes. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. We treat Planning Act money in the same way.

**The City's audited financial statements work differently.** They count money held for a set purpose as "deferred revenue", a liability, when it arrives, and as revenue only when it is spent on that purpose. The City's 2025 financial report says that "obligatory reserve funds are classified as a liability known as deferred revenues" (PDF p. 9). So the two can't be compared line by line.

**What our choice changes:**

- If development charges and Planning Act money counted as revenue, revenues and the surplus would each be $67.3 million higher, and the surplus would be $2,007.6 million. This page counted them that way before 2026-12-29.
- If the gas tax were a transfer too, revenues and the surplus would each be $91.6 million lower, and the surplus would be $1,848.7 million.

### 4. Provincial gas tax counted as provincial money

**This is our correction to the City's record.** The province gives the City a share of its gas tax. The detailed budget lists it inside a withdrawal from reserves, and no row names it. We found it by comparing the detailed budget with the City's other documents. We took $91.6 million out of the withdrawal and counted it as revenue from the province, although other [money from reserves is a transfer](#money-from-reserves-is-a-transfer). This raises the surplus by $91.6 million.

The corporate program Non-Program Revenues has one row of reserve fund draws: $92,324,700, labelled `Contributions From Reserve Funds` (row 18705). We split it into $91,600,000 of provincial gas tax, which is revenue, and $724,700 that stays a transfer (J05).

**Evidence:**

- **The City's list of corporate reserve draws has exactly this amount.** It shows a withdrawal of $91,600,000 from the fund named "Provincial Gas Tax Revenues for Public Transit" (Appendix 3, PDF p. 1).
- **The budget book lists it among corporate revenues,** as "Provincial Gas Tax" on one page and "Provincial Revenue" on another, at $91.6 million each (PDF pp. 99 and 103).
- **The money passes straight through the fund.** The City's reserve forecast shows the fund receiving $91.6 million and paying out $91.6 million in the same year (PDF p. 6).

**Why we make an exception:** the province pays the money every year. The City's budget books list it among the City's corporate revenues, and its reserve forecast shows the same amount going into the gas tax fund and out of it in the same year (PDF p. 6).

**This is the provincial gas tax, not the federal one.** The budget book for every year from 2019 to 2026 has a line of $91.6 million for it among the City's corporate revenues, called "Provincial Gas Tax" or "Provincial Revenue". The City's books count it in two ways. In their tables by category, the books for 2019 to 2023 count it as a withdrawal from reserves, and the books for 2024 to 2026 count it with provincial subsidies. No row in the detailed budget names federal gas tax money. The one amount that we found, $167 million in 2020, is part of new funding for the TTC's capital projects (2020 budget book, PDF p. 703), so it belongs to the capital budget.

**The split of the other $724,700 is an inference.** The same list has $180,100 from the police sick pay fund, and $25,544,600 from the sick leave fund. If $25,000,000 of the sick leave money is in another row (see [weak points](#weak-points)), the remaining $544,600 and the $180,100 add up to $724,700. The row itself names no fund.

**The case against:** the City budgets this money as a reserve draw. If you count it as a transfer, revenues are $13,749.5 million and the surplus is $1,848.7 million.

### 5. Development charges counted as a transfer

Five rows are labelled `Contrib From Dev Chg Reserve Funds`. Together they are $65.7 million. Developers paid this money to the City. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer (C17), like any other money from reserves. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**Most development charges pay for capital projects directly, and aren't in these figures.** In the City's forecast of reserve balances for 2022, about $545 million goes from these funds to capital projects (PDF pp. 1 and 2; the sum is ours). The operating budget uses a smaller part, $65.7 million. Of that, $29.8 million pays debt charges. The City's list of corporate reserve draws shows it coming from two of the funds: the Spadina subway extension and storm water (Appendix 3, PDF p. 1). Paying for debt is another way to pay for capital projects, over a longer time. Another $30.8 million is for housing. We haven't found what that part pays for.

| Row | Program | $ | Reserve forecast, $ thousands |
|---:|---|---:|---:|
| 18614 | Housing Secretariat | 30,763,592.00 | 45,764 |
| 18254 | Capital & Corporate Financing | 29,796,177.78 | 32,341 |
| 19466 | Toronto Public Library | 4,406,027.00 | 4,406 |
| 18857 | Office of the Controller | 558,010.09 | 558 |
| 19486 | Toronto Water | 195,000.00 | 195 |
| | **Total** | **65,718,806.87** | **83,264** |

**Evidence:**

- **Developers pay it.** "Development charges are fees collected from developers at the time a building permit is issued" (budget book, PDF p. 70).
- **The budget book counts these amounts as money drawn from reserves too** (PDF p. 106).
- **The City's audited statements treat it differently.** They say that development charges "are established as deferred revenues. Once the City incurs growth-related capital expenditures on qualifying capital projects, the City recognizes revenue" (2022 financial report, PDF p. 53).

**Two rows don't match the City's reserve forecast** (PDF pp. 1 and 2). The forecast's figures above are each program's operating withdrawals from the development charge funds, added up:

- **The Housing Secretariat's row is $15.0 million less than the forecast.** We found no document that explains it.
- **The corporate row, which helps pay for debt, is $2.5 million less.** Here the City's list of corporate reserve draws agrees with the detailed budget to the dollar: $20,200,856 from the Spadina subway fund and $9,595,322 from the storm water fund (Appendix 3, PDF p. 1). The forecast's figure is the amount in the 2021 detailed budget (row 213 of that file, $32,341,000), so it looks as if the forecast wasn't updated.

We follow the detailed budget, which is the approved one. The forecast came with the proposed budget.

**The case against:** the money comes from outside the City, and the operating budget never shows it as revenue. The City's audited statements count it as revenue when it is used (2022 financial report, PDF p. 53). If we did that, revenues and the surplus would each be $65.7 million higher. This page did so before 2026-12-29.

### 6. Planning Act money counted as a transfer

Thirteen rows are labelled `Contribution From Planning Act Rf`, $1.6 million together. Property owners pay this money under development agreements (budget book, PDF p. 75). The 2026 budget book calls it "Contributions from Property Developers" (2026 budget book, PDF p. 80). We count it as a transfer, like development charges (C19). If we counted it as revenue, revenues and the surplus would each be $1.6 million higher. This page did so before 2026-12-29.

 The largest row is $1,280,555.50 in Non-Program Expenditures (row 18695). The City's list has $1,258,556 from the Section 37 fund and $22,000 from the Section 45 fund, which add up to it within a dollar (Appendix 3, PDF p. 1). The same program pays out almost exactly that amount in row 5177, labelled `Section 37/45 Payments To 3rd Parties`.

### 7. Recoveries, rebates and other offsets

Each of these lowers revenues and expenses by the same amount.

| Offset | $ millions | What it lowers |
|---|---:|---|
| Charges between divisions | 312.5 | The internal charges line |
| Staff costs charged to capital projects ([change 8](#8-costs-charged-to-capital-projects)) | 207.2 | Direct service costs |
| Costs recovered from others, and supplier discounts | 124.4 | Expenses, on the offsets line |
| Waste fee rebates and refunds of fees | 75.9 | User fees and licences |
| Property tax that isn't expected to be collected | 52.2 | Property tax and special levies |
| Hotel tax passed on | 16.9 | All other revenue |
| Fees and sundry revenue listed among corporate expenses | 15.8 | Expenses, on the offsets line |
| Costs of raising corporate revenues | 13.9 | All other revenue |
| Toronto Water's payment to the conservation authority | 5.5 | Expenses, on the offsets line |
| [Payments labelled from and to "current"](#payments-labelled-from-and-to-current) | 2.2 | The internal charges line |
| [Payments from City agencies and boards](#payments-from-city-agencies-and-boards) | 31.9 | Expenses, on the offsets line |
| [Exhibition Place's rent subsidy](#exhibition-places-rent-subsidy) (row 18548) | 1.0 | Outsourcing |
| **Total** | **859.2** | |

Figures may not add exactly because of rounding.

**Loan repayments from the City's agencies lower expenses, $3,076,866 (row 18262, C25).** The row is revenue in Capital & Corporate Financing, labelled `Recovery From Abcs - Loan Repayment`. It is in the recoveries above. We read "Abcs" as the City's agencies, boards and commissions, so the payers are inside the City or close to it. That is an inference. We didn't find the rows that pay it. The same amount is in the 2021 detailed budget (row 215 of that file), and the row is zero in 2023. We couldn't split it between interest and principal. **The other view** is that it is revenue. Then revenues and expenses are each $3.1 million higher, and the surplus is the same.

**Four corporate amounts lower expenses, and the files don't explain them.** The City lists them as revenue inside its corporate expense programs.

| Row | Program | Label | $ | Rule |
|---:|---|---|---:|---|
| 18701 | Non-Program Expenditures | `Sundry Revenue` | 10,000,000.00 | C22 |
| 18698 | Non-Program Expenditures | `Fees, Service Charges` | 5,791,000.00 | C16 |
| 18260 | Capital & Corporate Financing | `Other Recoveries` | 5,592,786.19 | C07 |
| 18700 | Non-Program Expenditures | `Other Recoveries` | 2,350,000.00 | C07 |

Together they are $23.7 million. We treat them as recoveries of the costs they sit beside. If they are revenue instead, revenues are $13,864.8 million and expenses $11,924.5 million. The surplus doesn't change.

**Other corporate revenue stays revenue.** The fines and the tax levy inside Non-Program Expenditures are [described above](#where-the-money-comes-from). Two more rows are in the budget book's revenue for debt charges, and stay in revenue under their own labels: `Provincial Grants & Subsidies` (row 18261, $3,670,282) and `Interest Income` (row 18259, $250,459). Together they are $3.9 million. Two others in the same revenue are now set against costs: `Contribution From Current` (row 18255, $1,477,508.20), with the [payments labelled from and to "current"](#payments-labelled-from-and-to-current), and `Contributions-Local Boards` (row 18257, $307,391), with the [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

**Toronto Water's payment to the conservation authority is counted once.** Toronto Water budgets $5,466,231.36 for the Toronto and Region Conservation Authority (row 15444). The authority, which is also in the detailed budget, records $5,466,159.00 from it (row 19277). We take the authority's amount off expenses (C18). The difference of $72.36 stays. The authority's approved budget notes describe "a water revenue contribution of approximately 50% or $5.466 million" (PDF p. 10).

#### Payments labelled from and to "current"

Twelve rows are labelled `Contribution From Current` or `Contribution To Current`, but they aren't money for capital. They seem to be City programs paying each other. In 2020 and 2021 the City used the labels `Cont From Current` and `Cont To Current`, and we counted those rows as charges between divisions (C28 and C29). We now do the same here. Five rows receive $2,221,408.35, and seven pay $2,224,242.87.

| Row | Program | Side | $ | Why |
|---:|---|---|---:|---|
| 18255 | Capital & Corporate Financing | Receives | 1,477,508.20 | Our judgement. See below |
| 1370 | Corporate Real Estate Management | Pays | 1,397,305.87 | Our judgement. See below |
| 7295 | Parks, Forestry & Recreation | Pays | 98,685.23 | Our judgement. See below |
| 7635 | Parks, Forestry & Recreation | Pays | 69,011.36 | Our judgement. See below |
| 7471 | Parks, Forestry & Recreation | Pays | 59,046.71 | Our judgement. See below |
| 7126 | Parks, Forestry & Recreation | Pays | 25,193.70 | Our judgement. See below |
| 18636 | Legal Services | Receives | 575,700.00 | $700 more than row 14341 |
| 14341 | Toronto Police Services Board | Pays | 575,000.00 | $700 less than row 18636 |
| 18646 | Legal Services | Receives | 168,200.15 | Our judgement. No matching row |

Three more rows are zero: rows 18644 and 19400 receive, and row 4398 pays.

**Why row 18255 is one of them.** It is in the corporate revenue for debt charges, and it isn't capital from current: in 2022 that is the $150.0 million recovery described [above](#money-moved-between-the-citys-own-accounts), which cancels with its charge. In 2020 and 2021, about $1.7 million of the corporate contribution from current was in the revenue for debt charges, and rows in Corporate Real Estate Management and Parks, Forestry & Recreation labelled as contributions to current came to about the same (see the [2021 page](2021-budget-restated.md#3-a-contribution-from-current-counted-as-a-transfer)). In 2022 the same five rows come to $1,649,242.87. So we think that row 18255 is mostly paid by them. That is an inference. With the row included, the two sides differ by only $2,834.52, which is now on the internal charges line. Without it, that line would be $1,480,342.72, and nothing would explain it.

**What it changes:** revenues and expenses are each $2.2 million lower. The seven paying rows move from grants and transfers to the internal charges line. In revision 1 all twelve rows were counted as the City lists them.

**If you count them as the City lists them,** revenues are $13,843.3 million and expenses $11,903.0 million. The surplus is the same.

#### Payments from City agencies and boards

City programs list $31.9 million of revenue from the City's own agencies and boards, in 28 rows (C35). Most of it, $25.6 million in 23 rows, is labelled `Contributions-Local Boards`. The rest, $6.4 million in 5 rows, is labelled `Transfers From Parking Auth`: money from the Toronto Parking Authority to City programs. That isn't the Authority's $7.1 million dividend to the City (row 18726), which we count as a transfer ([change 1](#1-the-missing-10034-million)).

| Program | Rows | $ millions |
|---|---:|---:|
| CreateTO (row 18422) | 1 | 10.8 |
| Fleet Services | 5 | 6.9 |
| Legal Services | 3 | 5.1 |
| Transportation Services (row 19640) | 1 | 4.7 |
| Corporate Real Estate Management | 6 | 2.7 |
| Engineering & Construction Services | 4 | 0.7 |
| Six other programs | 8 | 0.9 |
| **Total** | **28** | **31.9** |

Figures may not add exactly because of rounding.

- **What the files show:** the largest programs here serve the City's agencies and boards. Fleet Services manages fuel for "City Divisions and Agencies including Toronto Parking Authority, Toronto Public Library, Toronto Community Housing Corp, Toronto Transit Commission, Toronto Zoo, and the Exhibition Place" ([2020 Fleet Services notes](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), PDF p. 1). CreateTO, the City's real estate agency, serves "City Divisions, Agencies and Corporations" ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 1). In 2020 its whole budget was paid for by its revenue: $14.409 million gross, $0.0 million net ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 4).
- **What we infer:** the payers are probably City agencies and boards, inside the circle. No expense row in another program matches these amounts, so the files don't show who pays.
- **What we did:** we count the money as a recovery of the programs' own costs, and set it against their expenses on the Offsets line (C35). It passes our offset test: it pays the program back for a service it provides, whoever the payer is. Revenues and expenses are each $31.9 million lower. In revision 1 it was revenue.
- **The weak point:** some payers, such as Toronto Community Housing, are outside the circle as we draw it. For that part, revenues and expenses are both too low. The surplus is the same either way.

One of the rows is in the corporate revenue for debt charges: `Contributions-Local Boards`, $307,391 (row 18257). The files don't say which board pays it.

#### Exhibition Place's rent subsidy

Row 18548 is revenue labelled `Municipal Grants & Subsidies`, and row 3331 is an expense labelled `Miscellaneous`, both in Exhibition Place. Each is $969,110. The program's 2020 budget notes have the same amount, with a footnote that reads "City subsidies for Royal Agricultural Winter Fair (RAWF) space rental fee" (2020 Exhibition Place notes, PDF p. 17). The same pair is in every year from 2019 to 2026. So the City seems to pay the fair's rent to its own Exhibition Place, and the money never leaves the City.

We set the revenue against the expense, in outsourcing (C34). Revenues and expenses are each $1.0 million lower, and the surplus doesn't change. In revision 1 both rows were left as the City lists them.

**Another matching pair at Exhibition Place stays as the City lists it.** It is $3,801,300 on each side, and nothing explains it. See [weak points](#weak-points).

**The weak point:** Exhibition Place's 2022 budget notes count the money as outside revenue. They show $17,772.5 thousand of "Sundry and Other Revenues" (PDF p. 10), and the program's `Other Recoveries` rows, its sundry row and the grant add up to $17,772,458. Neither year's notes say who pays. If the money is from outside, revenues and expenses are both $969,110 too low. The surplus is the same.

#### The other offsets

- **Waste fee rebates, $75.4 million (row 5183),** and two refunds of fees, $0.5 million. The budget book has the same rebate (PDF p. 101).
- **Tax write-offs, $52.2 million (rows 5181 and 5199).** They lower property tax.
- **The hotel tax, $16.9 million.** The City collects it (row 18708) and passes all of it on (row 5193, labelled `Municipal Accommodation Tax Transferred`).
- **Costs of raising corporate revenues, $13.9 million.** These are ten expense rows inside the Non-Program Revenues program. The largest is $9.1 million, labelled only `Other Expenses` (row 5195).

### 8. Costs charged to capital projects

The City lists $207.2 million as revenue under the label `Transfers From Capital Fund`, in 148 rows of 33 programs. This is the cost of staff and services that work on capital projects, charged to those projects. We take it off direct service costs instead (C20).

**Evidence:** the budget book's glossary says that "The expenditures for Capital Positions are included in the Operating Budget with full recovery from Capital projects" (PDF p. 897). The largest amounts are in Engineering & Construction Services ($55.7 million) and Transportation Services ($31.9 million).

**Without this change,** revenues are $14,048.3 million and expenses $12,108.0 million. The surplus is the same.

**The case against:** the money comes from the City's own capital budget, so you could call it a transfer. Then the expenses stay at $12,108.0 million, the revenue goes, and the surplus falls to $1,733.1 million. We think that this would overstate the cost of running services, because these people are building things, not running them.

## From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| City's detailed budget | 15,228.4 | 14,225.1 |
| Reserves, leaving provincial gas tax in revenues | −521.0 | −444.5 |
| Money to capital already in the detailed budget, including the special levies and capital from current | | −582.4 |
| Parking dividend | −7.1 | |
| Debt principal | | −438.2 |
| Charges between divisions | −312.5 | −312.5 |
| Costs charged to capital projects | −207.2 | −207.2 |
| Recoveries and supplier discounts | −124.4 | −124.4 |
| Toronto Water's payment to the conservation authority | −5.5 | −5.5 |
| Rebates, refunds and uncollected tax | −128.1 | −128.1 |
| Corporate costs and revenues listed on the opposite side | −46.5 | −46.5 |
| Payments labelled from and to "current" | −2.2 | −2.2 |
| Payments from City agencies and boards | −31.9 | −31.9 |
| Exhibition Place's rent subsidy | −1.0 | −1.0 |
| **Normalized** | **13,841.1** | **11,900.8** |

Figures may not add exactly because of rounding. The exact version, with a reason and source for every step, is in [2022.reconciliation.csv](../output/2022.reconciliation.csv).

**To start from the City's own categories instead,** open [2022.by-category.csv](../output/2022.by-category.csv). It has one line for each of the City's 16 categories, such as `Salaries` or `Other Revenue`, and separate lines for the rows we added.

- `city_rows` and `city_amount` are the City's. They add up to the City's 19,714 rows and −1,003,351,699.34.
- `treated_as_revenue`, `treated_as_expense` and `treated_as_transfer` show where we put that money. On the City's lines, the three add up to `city_amount`.
- To see the rows behind a line, filter `category` in [2022.normalized-budget.csv](../output/2022.normalized-budget.csv).

## How it compares with the City's budget book

The budget book is the City's printed summary of the approved budget. Its totals are lower than the detailed budget's.

| $ thousands | Detailed budget | Budget book | PDF page |
|---|---:|---:|---|
| Total revenues, with the property tax levy | 15,228,412 | 14,985,849 | 103 and 99 |
| Total gross expenditures | 14,225,060 | 13,982,497 | 101 |
| Toronto Water's surplus | 975,793 | 975,793 | 99 |
| Solid Waste's surplus | 13,157 | 13,157 | 99 |
| Toronto Parking Authority's surplus | 14,401 | 14,401 | 99 |
| Debt charges | 730,121 | 730,121 | 101 |
| Capital from current (rows 200 and 201) | 342,882 | 342,882 | 101 |
| Non-Program Expenditures, gross | 806,678 | 806,678 | 101 |
| Non-Program Revenues, revenue | 2,974,302 | 2,974,302 | 103 |
| Provincial subsidies, without the three fee-funded programs | 3,778,385 | 3,778,385 | 106 |
| Federal subsidies, without them | 287,582 | 287,582 | 106 |
| Withdrawals from reserves, without them | 608,252 | 608,252 | 106 |
| Transfers from capital, without them | 191,320 | 191,320 | 106 |

**The whole difference between the two totals is explained:**

- **Special levies, $233.6 million.** The book's totals leave out the levies for the Scarborough subway ($40.7 million) and the City Building Fund ($192.9 million), and a note says so (PDF p. 101). In the detailed budget they are part of the tax levy (row 18728), and the same amount goes into reserve funds (row 5200).
- **The Toronto Atmospheric Fund, $9.0 million.** The detailed budget has the fund as a program, with $8,975,000 of revenue (row 19278) and the same in expenses (rows 12966 to 12969). The book's tables of programs leave it out, without a note. The book's own section on the fund gives $9.0 million for both (PDF p. 744).

In thousands of dollars, the book's revenues are 10,340,637 (PDF p. 103) and its levy is 4,645,212 (PDF p. 99), or 14,985,849 together. Then 14,985,849 + 233,588 + 8,975 = 15,228,412, and 13,982,497 + 233,588 + 8,975 = 14,225,060. Both sides differ by the same $242.6 million.

**The book's table by category matches too.** After leaving out the three fee-funded programs, the special levies and the Atmospheric Fund, every line of that table equals the detailed budget's total for the same category, within $1 thousand (PDF p. 106).

**The book divides its corporate accounts a little differently.** The programs' totals match, but some lines inside them don't equal a row:

- **Land transfer tax:** $947.7 million in the book (PDF p. 103), and $944.0 million in row 18715. The book has $3.7 million more.
- **Investment income:** the book has $104.5 million of interest and investment earnings and $79.0 million of dividend income, $183.5 million together (PDF p. 103). We think that both are in row 18712, labelled `Investment Income`, which is $181.4 million. That is $2.1 million less.
- **Tax write-offs:** $42.7 million in the book (PDF p. 101). Row 5181, less the levy in row 18702, is $43.7 million.
- **Three lines of the book have no row of their own:** parking tag revenue ($89.4 million), Casino Woodbine revenues ($7.3 million) and other corporate revenues ($8.2 million).

## Estimates and open items

| Item | Amount, $ millions | What we assumed | Why | If we're wrong |
|---|---:|---|---|---|
| Expected COVID-19 support (row 18719) | 1,399.1 | It is revenue, on a line of its own | The approved budget counts on it, and it would come from outside | Without it, revenues fall to 12,442.0 and the surplus to 541.2 |
| Debt interest (row 203) | 292.0 | 40% of debt charges is interest | The 2022 financial report takes 60% out of this budget as principal | Each point moves 7.3 into or out of the surplus |
| Capital recoveries | 207.2 | They lower direct service costs | The glossary says that these costs are fully recovered from capital projects | As revenue: revenues 14,048.3, expenses 12,108.0, same surplus. As a transfer: surplus 1,733.1 |
| `Other Services` in the corporate accounts (row 5167) | 95.1 | Outsourcing | The City files it under `Service And Rent` | If it isn't an outside expense at all, expenses are 11,805.7 and the surplus is 2,035.4. In another expense group, the totals don't change |
| Provincial gas tax | 91.6 | Provincial support, which is our correction to the City's record | The City's list of reserve draws and the budget book both name it | As a transfer, revenues and the surplus fall by 91.6, and the surplus is 1,848.7 |
| Dividend, probably from Toronto Hydro (in row 18712) | 79.0 | It is outside revenue | The variance report ties it to Toronto Hydro's earnings | If internal: revenues 13,762.1, surplus 1,861.3 |
| Shelter rentals (row 9651) | 89.7 | Outsourcing, mostly hotel and motel rooms | The amount under this label rose and fell with the pandemic | As rent for the City's own space: outsourcing 2,266.2, direct service costs 7,597.6 |
| Development charges | 65.7 | A transfer | The City draws them from a reserve fund, and we count every such draw except the gas tax as a transfer | As revenue, revenues and the surplus rise by 65.7 |
| Planning Act money | 1.6 | A transfer | The same as for development charges | As revenue, revenues and the surplus rise by 1.6 |
| Withdrawals from reserves | 521.0 | Transfers | The money came in earlier | Some of the money may first have come from outside. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer) |
| Income Credits (row 13610) | −44.0 | It lowers grants and transfers | The City lists it as a negative expense | As revenue: revenues and expenses both rise by 44.0 |
| Payments from City agencies and boards (28 rows) | 31.9 | They lower the programs' costs | The largest payers serve the City's agencies and boards | If some payers are outside the City, revenues and expenses are too low by that part. Same surplus |
| Street furniture advertising (row 19668) | 32.1 | It is revenue from outside | The program's approved budget notes describe a reserve contribution "fully funded by advertising revenues from the Street Furniture Program" (PDF p. 11) | If it were a transfer, revenues and the surplus would be 32.1 lower |
| Four corporate amounts | 23.7 | They lower expenses | They sit inside corporate expense programs | As revenue: revenues and expenses both rise by 23.7 |
| General financial expenses | 16.4 | Direct service costs | Probably insurance and claims, almost all the transit commission's | In another group, the total doesn't change |
| Parking Authority's remaining surplus | 7.3 | It goes to the Authority's capital projects | The 2024 budget book says so | It is another transfer, and the surplus doesn't change |
| Public Health's rent (row 14961) | 5.6 | Direct service costs | The label says rent | As outsourcing: 5.6 moves between the two groups |
| Toronto Water's payment to the conservation authority | 5.5 | It is counted once | Both ends are in the detailed budget | Revenues and expenses both rise by 5.5 |
| Exhibition Place's other matching pair (rows 18543 and 3313) | 3.8 | It stays as the City lists it | Nothing explains it | If it is the City's own money, revenues and expenses are both 3.8 too high |
| Exhibition Place's rent subsidy | 1.0 | It is the City's own money, set against Exhibition Place's costs | The 2020 notes say that the City pays the fair's rent | If it is outside money, revenues and expenses are both 1.0 too low |
| Loan repayments from agencies (row 18262) | 3.1 | They lower expenses | The label says that the City's agencies repay loans | As revenue: revenues and expenses both rise by 3.1 |
| Payments labelled from and to "current" | 2.2 | They are charges between programs | The paying and receiving rows nearly cancel | As listed: revenues 13,843.3, expenses 11,903.0, same surplus |
| The rest of the gas tax row | 0.7 | It is a transfer from two sick pay funds | The amounts fit the City's list to the dollar | As revenue: the surplus is 0.7 higher |
| Debt principal in Economic Development & Culture (row 2088) | 0.1 | It is a transfer | The label says principal | As an expense: the surplus is 0.1 lower |

**The street furniture money** is $32,134,601 of revenue labelled `Contrib - Other` (row 19668). The same activity puts $32,144,601 into reserve funds (row 17838). The program's approved budget notes show $32,134.6 thousand going to the Public Realm Reserve Fund and $10.0 thousand to another fund (PDF p. 41), and say that the first is paid for by advertising on street furniture (PDF pp. 11 and 13). So the money comes from outside, and the City then saves it.

**Exhibition Place's rent subsidy** is described under [change 7](#exhibition-places-rent-subsidy), and its other matching pair under [weak points](#weak-points).

## Weak points

**Most reserve draws don't say where the money came from.** Except for development charges and Planning Act money, their labels name no fund. With the City's list of corporate reserve draws, we could work out what four corporate rows hold:

| Row | $ millions | What it holds | Source |
|---|---:|---|---|
| 18696 | 167.4 | Insurance 71.3; employee and retiree benefits 63.7; sick leave 25.0; workers' compensation 7.5 | Appendix 3, PDF p. 1 |
| 18256 | 38.6 | Solid Waste debt 35.7; transit infrastructure 2.9 | Appendix 3, PDF p. 1 |
| 18697 | 12.8 | Tax rate stabilization 12.8 | Appendix 3, PDF p. 1 |
| 18705, after the gas tax | 0.7 | Sick leave 0.5; police sick pay 0.2 | Appendix 3, PDF p. 1 |

The amounts add up to each row, within a dollar. That the sick leave money is divided between two rows is an inference. All four rows stay transfers. By their names, these funds hold the City's own money.

**We haven't matched another $234.2 million** of the $521.0 million. It is in 133 rows of 36 programs. The labels name the fund for the other $67.3 million: development charges and Planning Act money.

**Draws from some restricted funds can't be matched to rows.** The reserve forecast shows money leaving several more funds for the operating budget. Their names suggest that they may hold money from outside the City, or money that can be used only for set purposes. No row in the detailed budget names any of them.

| Reserve fund in the forecast | Operating withdrawals in 2022, $ millions | PDF page |
|---|---:|---|
| Public Realm | 25.8 | 26 |
| Building Code Act Service Improvement | 17.6 | 6 |
| Development Application Review | 13.6 | 26 |
| National Child Benefit Support | 10.7 | 6 |
| Tree Canopy | 10.2 | 25 |
| Capital Revolving Fund - Affordable Housing | 9.5 | 24 |
| Ontario Works | 7.7 | 23 |
| Vehicle for Hire | 5.9 | 21 |
| **Total** | **101.1** | |

Figures may not add exactly because of rounding. All of this is in the transfers, and by [our rule for money from reserves](#money-from-reserves-is-a-transfer) it stays there, whether or not some of the money first came from outside the City. The table shows what the withdrawals are for. The forecast also shows the Public Realm fund receiving $32.1 million from Transportation Services' operating budget in the same year (PDF p. 26), which is the advertising money that we count as revenue. These eight are the largest that we found, and the list isn't complete.

**Some documents came before the approved budget.** The list of corporate reserve draws is headed "2022 Recommended". The reserve forecast and the two briefing notes also came with the proposed budget. The approved amounts may differ. For the corporate draws they don't seem to: the list's withdrawals total $342,197,343, and the six rows that hold them in the approved detailed budget total $342,197,342.96. The budget book, the detailed budget and the budget notes for the five programs are the approved versions.

**Some reserves work like ordinary costs.** Of the money going into reserves, $155.2 million is for insurance, vehicles and equipment, and sick leave. We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $1,785.1 million.

**One revenue at Exhibition Place may be counted twice.** Row 18543 is $3,801,300 of revenue labelled `Sundry Revenue`, and row 3313 is an expense of exactly the same amount labelled `Miscellaneous`. Both are in the service Exhibition Place Asset Management. A pair like it is in every year from 2022 to 2025. In 2026 the two amounts are different.

- **Nothing explains it.** Only the matching amounts suggest that it is the City's own money. We found nothing about it in the program's 2022 budget notes, and those notes count the sundry revenue as outside revenue (PDF p. 10).
- **What we did:** we count both rows as the City lists them. If the money is internal, revenues and expenses are both $3,801,300 too high. The surplus doesn't change.

**The payments from City agencies and boards may include some outside money.** We set all $31.9 million against the programs' costs, though the files don't name the payers. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

**The City may be paying some property tax to itself.** City programs budget $50.7 million for property tax and payments in lieu of it, in 26 rows. Some of that probably comes back to the City as tax revenue, which would count it twice. The 2022 financial report says that the Parking Authority paid the City $21 million of property tax in 2022 (PDF p. 60). Its budget for realty taxes is $22.8 million (row 14309). Some of the rest may go to landlords or the province instead. Removing the internal part would lower revenues and expenses equally.

**Toronto Community Housing is only partly here.** The City owns the corporation, but we treat it as an outside organization, because its own accounts aren't in the detailed budget. No row names it, but two kinds of payment to it can be traced:

- **The yearly subsidy, $275.3 million.** The budget book lists it on its own line (PDF p. 100). The detailed budget's expenses for the Housing Secretariat and for Shelter, Support & Housing Administration are $1,325.1 million together. That equals the book's amounts for those two programs plus the subsidy. So the subsidy is inside those programs' rows.
- **Two one-time payments.** Row 5182 is $33,622,000, labelled only as a transfer to local boards and agencies. Council's budget decision includes "one-time funding of $6.780 million" and "budgeted funding of $26.842 million" for the corporation in 2022 (agenda item 2022.EX30.2, p. 26 of our copy). Together they equal the row to the dollar, so we think that they are the same. We count them as an expense. The larger one was "subject to final 2022 COVID-19 impacts and secured COVID-19 funding supports".

**Some tax rebates are counted as expenses.** The detailed budget has $50.6 million in grants to developers, based on the added property tax from their projects (row 5180, `Tax Increment Equivalent Grant`). The budget book gives the same amount. It also lists $2.0 million in heritage property rebates (PDF p. 101), which no row names. We subtract waste fee rebates from revenue, so you could argue for treating these the same way. That would lower revenues and expenses equally. We keep the developer grants as an expense, because they go to outside parties and the City budgets them as a cost.

**Don't compare this page with another year's page line by line.** The interest share comes from different sources in each year. The expected COVID-19 support has a line of its own here and on the 2023 page, which the 2024 to 2026 pages don't have. The City also changes its labels: the ones quoted on this page are written as the City wrote them in 2022, and many are spelled differently in other years. Programs changed too. A comparison needs its own checking, which hasn't been done.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as the yearly charge for wear on buildings and equipment. Don't compare it with the City's audited financial statements.

## Who has checked it

**No separate person has checked it.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the rules for 2022. The method is the one used for the [2026](2026-budget-restated.md), [2025](2025-budget-restated.md), [2024](2024-budget-restated.md) and [2023](2023-budget-restated.md) statements.

**Three separate Claude sessions reviewed the changes since revision 3,** on 2026-12-29. Another session had made them, following Henrik Bechmann's decisions. The first worked out every line of the statement again from the City's detailed budget, with its own code, and found no wrong figure in it. The second read the changed lines of this page and of the new spreadsheet, and searched the rest for words that the changes had made untrue. It found that we gave no source for our main reason, the budget's "cash basis". When we looked for one, we found that the City's budget counts money from reserves as revenue. So the page now says that our rule is our own choice. It also found a sentence that said too much about money for capital projects. The third read the lines that we changed after that, and found reasons that went further than their evidence. We fixed all of these. No separate session has read the last fixes.

**A separate Claude session reviewed the changes of wording since revision 3,** on 2026-12-27. Another session had made them the same day, with Henrik Bechmann's approval of the wording. The review read the changed lines only, not the rest of the page. It found that the list of changes named the wrong section for one of them, and smaller points of wording. Those are fixed.

**A separate Claude session reviewed the change since revision 2,** on 2026-12-21. Another session had made it the same day, following Henrik Bechmann's decision. It changes a name and some notes, but no figure. The review compared revision 3 of the spreadsheet with revision 2, and every number was the same. It also found the amount of the special levies in the City's budget book.

**A separate Claude session reviewed revision 2, which has the changes since revision 1,** on 2026-12-20, together with the changes to the other seven years. Another session had made them the same day, following Henrik Bechmann's decisions. The review worked out every total again from the City's detailed budget, and all of them matched, on this page's statement and in revision 2 of the spreadsheet. It found one problem on this page: a sentence near the top, on all eight pages, said that every change lowers revenues and expenses, though the changes in wording don't. We corrected it after the review, on the same day. Another Claude session read that correction on 2026-12-28, in an audit of all this work, and found it right.

The reviews described below came before these changes.

**Claude's own checks, on 2026-12-20:**

- The totals on this page match ones that another Claude session worked out with separate code, before this version was built.
- A script compared the figures and quotes on this page with our data files, the City's detailed budget and the PDF pages cited.
- Each link under [Sources](#sources) to a PDF on the City's website was tested, and returned a PDF.
- The link to the Council agenda item wasn't tested, because that website refuses automated requests. The links that download the detailed budgets weren't followed either. We checked instead that each file is in this project's public repository at the linked address.

These aren't a review. The same assistant did the work and the checking, so it could have made the same mistake in both.

**A separate Claude session then reviewed the 2022 figures and this page, also on 2026-12-20.**

- It worked out the statement again from the City's original detailed budget, with its own code. Every line matched to the cent.
- It found each of the City's 19,714 rows in our file once, and nothing dropped. It found no large double counting.
- It found that the rules had been applied as approved.
- It recomputed the figures, row numbers and percentages on this page that come from the detailed budgets, and they matched. It found the quotes and figures from City documents on the PDF pages cited.
- It tested the script with wrong inputs. The script stopped 50 of them. Two others, rows in a different order, gave the same totals. Three more, missing files, ended in an error, and nothing was written.
- It didn't judge whether each rule was the right choice. It also didn't check whether our copy of the detailed budget still matches the City's website, whether the linked PDFs are the same as our copies, the hidden sheets of the detailed budget, or most of the PDF pages that only the mapping files cite. It couldn't test the link to agenda item 2022.EX30.2, because that site refuses automated checks, and it didn't open the download links for the detailed budgets.

**That review led to changes on this page, but not to any figure in the statement.** They were made later the same day, and another Claude session checked them:

- the [$95.1 million corporate expense](#where-the-money-goes) that no document explains, which this page hadn't mentioned
- the budget notes for five programs. This page used to cite the versions that City staff proposed. It now cites the approved ones, which have the same quotes and figures on the same pages
- two sentences on how the COVID-19 shortfall was covered. They said that the City covered it. The report they cite only says what City staff proposed, and now so do they
- this account of the review

**We then added a note on [unexplained corporate fees](#where-the-money-comes-from), also on 2026-12-20.** The same session checked that note, and the 2022 spreadsheet. It worked out the spreadsheet's totals again from its rows, and all 19,714 City rows matched the detailed budget. It found no wrong figure. No figure in the statement changed.

## Check it yourself

1. Open the City's detailed budget, `data/summary by category/source/2022.approved-operating-budget-summary-2022.xlsx`. Add up the amount column on the `Open Data` sheet, without the heading. You should get −1,003,351,699.34. The City lists revenues as negative numbers.
2. Open [2022.normalized-budget.csv](../output/2022.normalized-budget.csv). It has the City's 19,714 rows, each with its original row number, followed by the 10 rows we added, marked `journal`.
3. Add up its `amount` column. You should get 0.12. The 12 cents is rounding in the City's file.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2022.classification.csv](../mappings/2022.classification.csv). The added rows are explained in [2022.journal-entries.csv](../mappings/2022.journal-entries.csv).
5. Filter on `group` and add up `amount` to check any line in the tables of revenues and expenses. The rule for each row is in `group_rule_id`, and explained in [2022.groups.csv](../mappings/2022.groups.csv).
6. Disagree with a choice? Change `adj_type` or `group` for those rows and add up the totals again.

In [2022.statement.csv](../output/2022.statement.csv), a line with a `group` is part of the line above it that has none. "Net reserves" is a subtotal. Don't add either a second time.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the contents of the file change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2022`. The script stops without writing anything if a row is missing, repeated or different from the City's, if a rule matches other rows than the ones approved, if an approval is missing, or if any total differs from the approved one. The [2026 page](2026-budget-restated.md#check-it-yourself) has the full list of checks. They are the same for every year.

**Names we added are marked.** `(added)` means that the name is ours. `(2021)` means that the City last used the name for that program in its 2021 detailed budget. The entries for Water, Solid Waste and Parking use three such service names. [2022.added-labels.csv](../mappings/2022.added-labels.csv) lists every approved name.

These checks catch accidental changes. They can't tell you whether an approved rule was a good decision.

## Sources

The detailed budget is in this repository. The PDFs aren't, so the links go to the City's website, and the file names are the ones we use. Page numbers on this page are PDF page numbers, which can differ from the numbers printed on the pages.

- City of Toronto, approved operating budget summary, 2022 (the detailed budget): [2022.approved-operating-budget-summary-2022.xlsx](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2022.approved-operating-budget-summary-2022.xlsx). The link downloads the file, about 0.9 MB.
- City of Toronto, [2022 Budget Summary](https://www.toronto.ca/wp-content/uploads/2022/05/95be-2022-City-of-Toronto-Budget-Summary.pdf) (the budget book): `2022.95be-2022-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [2025 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2026/08/8df0-2025-CoT-Annual-Financial-Report.pdf), on how the audited statements count money held for a set purpose: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City of Toronto, [2022 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2023/09/981e-2022AFRV2FINALAODAcompressedfinalversion.pdf), for the debt split, the City's accounting rules and the Parking Authority's property tax: `2022.981e-2022AFRV2FINALAODAcompressedfinalversion.pdf`
- City of Toronto, [2021 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2022/08/8f03-City-of-Toronto-YE-2021-AFR-08-15-2022.pdf), for the schedule of debt repayments: `2021.8f03-City-of-Toronto-YE-2021-AFR-08-15-2022.pdf`
- City of Toronto, [Operating Variance Report for the year ended December 31, 2022](https://www.toronto.ca/legdocs/mmis/2023/ex/bgrd/backgroundfile-237914.pdf), on the COVID-19 support that the City received, the corporate accounts and the dividend: `2022.Operating Variance Report Year Ended December 31.backgroundfile-237914.pdf`
- City Council agenda item [2022.EX30.2](https://secure.toronto.ca/council/agenda-item.do?item=2022.EX30.2), the 2022 budget decision (pp. 1 and 26 of our copy): `2022.Budget.Agenda Item History - 2022.EX30.2.pdf`. This link opens a web page. Our copy is a PDF printed from it, so the page numbers apply only to our copy.
- City of Toronto, [2022 Briefing Note 18, Continued COVID-19 Support Funding](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199495.pdf): `2022.Briefing Note 18 Continued COVID-19 Support Funding.backgroundfile-199495.pdf`
- City of Toronto, [2022 Briefing Note 5, Parking Tags Enforcement and Operations](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199378.pdf): `2022.Briefing Note 5 Parking Tags Enforcement and Operations.backgroundfile-199378.pdf`
- City of Toronto, [Appendix 3: contributions to and withdrawals from reserves in corporate accounts](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199451.pdf), from the staff report on the proposed 2022 budget (the City's list of corporate reserve draws): `2022.Appendix 3 Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-199451.pdf`
- City of Toronto, [Reserves and Reserve Funds Balance Forecast](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-199402.pdf), published with the proposed 2022 budget (the reserve forecast): `2022.Reserves and Reserve Funds Balance Forecast.backgroundfile-199402.pdf`
- City of Toronto, [approved 2022 budget notes for Toronto Public Health](https://www.toronto.ca/wp-content/uploads/2022/04/8f86-Toronto-Public-Health-Budget-Note.pdf), on the promised COVID-19 funding: `2022.Toronto Public Health.8f86-Toronto-Public-Health-Budget-Note.pdf`
- City of Toronto, [approved 2022 budget notes for Toronto Employment and Social Services](https://www.toronto.ca/wp-content/uploads/2022/04/8f24-Toronto-Employment-Social-Services-Budget-Notes.pdf), which we searched for income credits: `2022.Toronto Employment and Social Services.8f24-Toronto-Employment-Social-Services-Budget-Notes.pdf`
- City of Toronto, [approved 2022 budget notes for the Toronto and Region Conservation Authority](https://www.toronto.ca/wp-content/uploads/2022/04/8eaa-Toronto-and-Region-Conservation-Authority-Budget-Note.pdf): `2022.Toronto and Region Conservation Authority.8eaa-Toronto-and-Region-Conservation-Authority-Budget-Note.pdf`
- City of Toronto, [approved 2022 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2022/04/964a-Exhibition-Place-Budget-Note.pdf), on how the City counts the two matching amounts: `2022.Exhibition Place.964a-Exhibition-Place-Budget-Note.pdf`
- City of Toronto, [approved 2020 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2020/04/97c6-EP-2020-Public-Book-V1.pdf), on the Royal Agricultural Winter Fair: `2020.Exhibition Place.97c6-EP-2020-Public-Book-V1.pdf`
- City of Toronto, [approved 2020 budget notes for Fleet Services](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), on whom it serves: `2020.Fleet Services.9772-2020-Public-Book-Fleet-V1.pdf`
- City of Toronto, [approved 2020 budget notes for CreateTO](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), on whom it serves and how it is paid for: `2020.CreateTO.9791-2020-Public-Book-CreateTO-V1.pdf`
- City of Toronto, [2020 Budget Summary](https://www.toronto.ca/wp-content/uploads/2020/08/8de8-2020-city-of-toronto-budget-public-book.pdf), on federal gas tax money: `2020.8de8-2020-city-of-toronto-budget-public-book.pdf`
- City of Toronto, [2026 Budget Summary](https://www.toronto.ca/wp-content/uploads/2026/05/8f04-2026-City-of-Toronto-Budget-Summary.pdf), on Planning Act money: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [approved 2022 budget notes for Transportation Services](https://www.toronto.ca/wp-content/uploads/2022/04/96fa-Transportation-Services-Budget-Note.pdf), on street furniture revenue: `2022.Transportation Services.96fa-Transportation-Services-Budget-Note.pdf`
- City of Toronto, [2024 Budget Summary](https://www.toronto.ca/wp-content/uploads/2024/05/9569-2024-City-of-Toronto-Budget-Summary.pdf), on the Parking Authority's surplus: `2024.9569-2024-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [2019 briefing note on contributions to and withdrawals from reserves](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Contributions to and Withdrawals from Reserves.backgroundfile-129912.pdf`
- City of Toronto, [2019 forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Appendices Reserves and Reserve Funds Balance Forecast.backgroundfile-129960.pdf`
- City of Toronto, [corporate reserve contributions and withdrawals for 2024](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), on the Capital Financing Reserve: `2024.Appendix 3 Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-242118.pdf`
- City of Toronto, approved operating budget summaries for other years, for the shelter labels and the rows quoted from 2021, 2023 and 2025: [2019](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2019.OperatingBudget.xlsx), [2020](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2020.OperatingBudget.xlsx), [2021](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2021.approved-operating-budget-summary-2021.xlsx), [2023](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2023.approved-operating-budget-summary-2023.xlsx), [2024](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2024.approved-operating-budget-summary-2024.xlsx), [2025](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2025.approved-operating-budget-summary-2025.xlsx) and [2026](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2026.approved-operating-budget-summary-2026.xlsx). Each link downloads a file.
