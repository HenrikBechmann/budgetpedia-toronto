# Toronto's 2021 operating budget: a pro forma normalized statement

This page takes the budget that the City of Toronto approved for 2021 and sets it out as an ordinary income statement: money in, money out, and the difference. We call that **normalized**. We also call it **pro forma**, because it is our version and parts of it are estimated. The City didn't produce it.

Every change is listed here with its evidence, and so are the weak points, so that you can check the result for yourself.

- **The figures are in data files.** The statement is [2021.statement.csv](../output/2021.statement.csv), and every row behind it is in [2021.normalized-budget.csv](../output/2021.normalized-budget.csv).
- **There is a formatted spreadsheet of this statement,** revision 4, to read online as a [Google Sheet](https://docs.google.com/spreadsheets/d/1Z5ek9o62hkeTaYoXHNveqwk7zcp_3V38tssA09OF4JA/edit) or download as an [.ods file](https://drive.google.com/file/d/1h-Xfbk9OzG7ZH9zvKJJLALQTrQEEijMG/view). It has the statement, every change and every row, and a list of the rules we applied. Three earlier versions are still available: revision 3, as a [Google Sheet](https://docs.google.com/spreadsheets/d/11oVoxGJAQLD-V-BHa8014C5qplfXGsyyatfEMM7AcEc/edit) or an [.ods file](https://drive.google.com/file/d/11oralqITmPV6nnh-TEULtllhkxY_bnly/view), revision 2, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1aC-ty3xZLehhGwOT_GsPsdSsf85sQ8ZO6ocOml1nwkk/edit) or an [.ods file](https://drive.google.com/file/d/15oUfpWyiDn7B13vDbDgXmfc8XaEYltjG/view), and revision 1, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1um2TisKeVjcoTNUE5NEfuUIlGs54utF1qa44w78jXic/edit) or an [.ods file](https://drive.google.com/file/d/1uZiv-Vrt9cO7TZ0zLYHy0ynjH0y-siyp/view). None of them has the [changes since revision 3](#changes-since-revision-3). Revisions 1 and 2 also don't have the [change since revision 2](#changes-since-revision-2), and revision 1 doesn't have the [changes since revision 1](#changes-since-revision-1).
- **Who made it:** Budgetpedia (Henrik Bechmann). It is a draft, prepared with an AI assistant. Separate Claude sessions reviewed the figures and this page, but no separate person has. See [who has checked it](#who-has-checked-it).
- **Statement base: City of Toronto budgets.** The figures are the City's approved plans for the year. They aren't actual results, and they don't come from its audited financial statements.
- **The dollars are nominal.** They are 2021 dollars, not adjusted for inflation.
- **The City's own figures are kept.** Our data file has every row of the City's detailed budget that has labels, unchanged, beside our version. On this page, "detailed budget" means the spreadsheet that the City publishes with its approved operating budget.

## Changes since revision 3

These changes were made in all eight years from 2019 to 2026. The first group, made on 2026-12-29, changes some figures. The second, made on 2026-12-27, changes only words.

**The operating surplus is $54.1 million lower: $1,899.4 million, not $1,953.5 million.** Development charges ($52.0 million) and Planning Act money ($2.1 million) that the City takes out of reserve funds no longer count as revenue. The other changes below don't affect it.

- **Money from reserves is now a transfer, with one exception.** The City's budget counts it as revenue. We don't, because it came in earlier. A [new section](#money-from-reserves-is-a-transfer) explains this, and why the City's audited statements differ. If development charges and Planning Act money still counted, the surplus would be $1,953.5 million.
- **The exception is the [provincial gas tax](#5-provincial-gas-tax-counted-as-provincial-money), $91.6 million, which stays in revenue.** The page now says that this is our correction to the City's record, that it is the provincial tax and not the federal one, and that the City's own books count it in two ways.
- **Most money for capital projects is now under "To capital", even where the City labels it as a contribution to reserves.** This moves the special property tax levies ($182.0 million), what Toronto Water and Solid Waste save for capital projects ($963.6 million) and $1.0 million for childcare buildings. The City labels them as contributions to reserve funds, and we showed them that way too. Its documents say that the money is for capital projects. Some stays under reserves, where the City's label puts it, because we change the City's labels as little as we can. The largest amounts are for the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve.
- **So "Net reserves" is now −$12.3 million. It was $1,188.4 million.** Part of the change is the development charges and Planning Act money. This doesn't mean that the City's reserves shrink by that amount. See [the note on this line](#money-moved-between-the-citys-own-accounts).
- **The reserve and capital lines can now be compared much more closely across the eight years.** The page used to warn against that, and gave a second version of the two lines. We took both out.

**The changes of wording:**

- **Planning Act money is now described as paid by property owners.** The page said "property owners, mostly developers". Where the City's budget books describe this money, the ones for 2019 to 2025 say "property owners", and the 2026 book says "Property Developers". "Mostly" was our word, not the City's.
- **Under [Why bother?](#why-bother), "income or spending" is now "revenue or expenses",** because the figures are budgets, not spending.

**The spreadsheet:** revision 4 has all of these changes. Revision 3 has the old words and figures.

## Changes since revision 2

This change was made on 2026-12-21, in all eight years from 2019 to 2026. No figure changed.

- **The line "Property tax" is now called "Property tax and special levies",** and its note gives the amount of the levies, $182.0 million. They were always in this line. At that time we showed the same money going into reserves. It is now under "To capital". See [money moved between the City's own accounts](#money-moved-between-the-citys-own-accounts).
- **The spreadsheet:** revision 3 has the same change. Revision 2 has the old name and the same figures.

## Changes since revision 1

These changes were made on 2026-12-20, in all eight years from 2019 to 2026. None of them changes the operating surplus. The changes in how money is counted lower revenues and expenses by the same amount.

- **Exhibition Place's $969,110 rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and outsourcing,** because the City pays itself. Revenues and expenses are each $1.0 million lower. See [the Exhibition Place pair](#exhibition-places-rent-subsidy).
- **Payments from City agencies and boards to City programs, and transfers from the Parking Authority to City programs, are now offsets against the programs' costs:** $29.0 million, in 25 rows. Revenues and expenses are each $29.0 million lower. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).
- **Wording:**
  - Planning Act money is now described as paid by property owners, mostly developers, as the budget books say.
  - The note on the corporate fees row gives the figures behind our view that most of it is parking tag revenue. Revision 1 called it unexplained.
  - "Treats savings as spending" is now "treats savings as expenses", because the figures are budgets, not spending.
- **Investment income:** the page now says who we think pays the dividend in it, Toronto Hydro, and what would change if that money were the City's own.
- **The spreadsheet:** its Changes sheet lists the same changes, and also the changes to the spreadsheet's own layout and wording.

Every figure on this page that depends on total revenues or expenses has been updated: the statement, the shares, the tables of offsets and of the steps from the City's totals to ours, and the what-ifs.

## The result

| 2021 approved budget, $ millions | City's detailed budget | Normalized |
|---|---:|---:|
| Revenues | 14,205.1 | 13,050.4 |
| Expenses | 14,205.1 | 11,151.1 |
| **Operating surplus** (revenues less expenses) | **0.0** | **1,899.4** |
| Net internal transfers | not shown | 1,899.4 |
| **Balance** | **0.0** | **0.0** |

**"Operating surplus" here means money from outside the City, less costs paid to people and organizations outside it.** The City uses "operating budget" for something wider. Its version also includes money moved to and from reserves, money moved to capital projects and repayments of debt, and it is set so that nothing is left over.

**80% of this surplus is COVID-19 support that the City expected, and only part of it was secured.** The budget counts on $1,519.0 million from the federal and provincial governments. About 60% of that was secured when Council approved the budget. Without any of the support, the surplus is **$380.4 million**. The City's report on the year shows $1,578.3 million received on this line, more than budgeted. See [the judgement below](#a-judgement-15190-million-of-expected-covid-19-support).

**The $1,899.4 million is not spare cash.** The budget assigns all of it, and $12.3 million more from reserves and $14.2 million that the Parking Authority earned in earlier years:

| Where the surplus goes | $ millions |
|---|---:|
| Capital costs, such as water mains, transit and housing | 1,485.8 |
| Repaying debt | 440.1 |
| Less money from reserves, after contributions to them | −12.3 |
| Less money that the Parking Authority earned in earlier years | −14.2 |
| **Total** | **1,899.4** |

**The City labels some of this capital money as contributions to reserves:** $963.6 million from Toronto Water and Solid Waste (rows 15428 and 10932). We show it as money to capital, as on our pages for 2022 to 2026. [Change 2](#2-reserves-and-capital-counted-as-transfers) has the details.

**About the signs.** Revenues and surpluses are positive numbers on this page. In the City's detailed budget and in our data files, revenues are negative and expenses are positive. In [2021.statement.csv](../output/2021.statement.csv), the surplus is therefore −1,899,366,253.72.

## The idea behind it

Two principles explain the changes on this page.

### First principle: money moved inside the City is neither revenue nor an expense

Draw a circle around the City, and count the money that crosses it. Money that comes in from outside is revenue. Money that goes out to pay for something is an expense. Money that moves from one City account to another never crosses the circle, so it is neither.

**One exception is debt.** Repaying principal does send money out, to lenders. But it repays borrowing and lowers what the City owes, so it isn't counted as an expense. Interest is.

**The City does much the same for its own financial statements.** Its 2021 financial report says that "All intercompany assets and liabilities and sources of financing and expenses have been eliminated in these consolidated financial statements" (PDF p. 20). When the report restates the budget for those statements, it takes out "Debt principal repayments" and "Internal cost recoveries", among other things (PDF p. 32). The City goes further than we do. It also brings in other agencies and corporations, and replaces capital spending with a yearly charge for wear (amortization).

### Second principle: recoveries and discounts reduce the cost or revenue they belong to

When the City gets part of a cost back, the real cost was lower. When it gives back part of a fee, it really earned less. So a supplier discount lowers expenses, and a rebate on waste fees lowers revenue. We call these **offsets**.

**The test:** we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. In a few cases the City's files don't show what an amount recovers, and this page says so.

**An offset never changes the surplus.** It lowers revenues and expenses by the same amount. Offsets are listed under [change 8](#8-recoveries-rebates-and-other-offsets) and [change 9](#9-costs-charged-to-capital-projects).

### Why bother?

The detailed budget is a cash plan that mixes money from outside with money moving between the City's own accounts. That has three effects:

1. **It treats savings as expenses and withdrawals as income.** The $1,569.5 million put into reserves is listed with expenses. The $526.8 million taken out of reserve funds is listed with revenues. The two sides of the budget are equal only because money moved to savings, capital and debt is counted as an expense.
2. **It counts some money twice.** Divisions charge each other more than $160 million. The file counts that as an expense of one division and as revenue of another.
3. **It treats some money given back as revenue or expenses.** The $75.4 million of waste fees that the City rebates is listed as an expense. The $192.4 million of staff costs charged to capital projects is listed as revenue.

## Where the money comes from

| Revenues | $ millions | Share | What's in it |
|---|---:|---:|---|
| Property tax and special levies | 4,652.6 | 35.7% | The levy (4,671.2, including 182.0 from special levies), supplementary taxes (38.4) and a smaller levy (7.7), less tax that isn't expected to be collected (64.7). The special levies go to capital projects |
| Provincial support | 2,420.6 | 18.5% | Subsidies, and $91.6 million of gas tax. The largest amounts are for Toronto Employment & Social Services ($1,044.2 million) and Children's Services ($468.6 million). |
| Expected COVID-19 support | 1,519.0 | 11.6% | Money that the City expected from the federal and provincial governments. See [below](#a-judgement-15190-million-of-expected-covid-19-support). |
| Federal support | 288.4 | 2.2% | Subsidies. The largest amounts are for Shelter, Support & Housing Administration ($234.9 million) and Children's Services ($36.3 million). |
| User fees and licences | 1,540.2 | 11.8% | Fees, licences and permits (1,616.1), less rebates and refunds (75.9). Transit brings in $547.4 million, including $4.3 million from Wheel-Trans. |
| Sale of water | 1,322.1 | 10.1% | Water charges |
| Land transfer tax | 694.0 | 5.3% | The City's tax on property sales |
| All other revenue | 613.5 | 4.7% | See below |
| **Total** | **13,050.4** | | |

Figures and shares may not add exactly because of rounding.

**All other revenue** combines smaller lines:

| In all other revenue | $ millions |
|---|---:|
| Interest and investment income | 256.7 |
| Fines and penalties | 139.4 |
| Payments in lieu of taxes | 93.2 |
| Other City taxes: a smaller levy (10.5) and the sign tax (9.5). The hotel tax (14.5) is collected and all of it is passed on. | 20.1 |
| Everything else: sundry revenue and contributions (115.2) and donations (3.0), less the costs of raising corporate revenues (14.0) | 104.2 |
| **Total** | **613.5** |

Every row's group is in the `group` column of [2021.normalized-budget.csv](../output/2021.normalized-budget.csv). The rule that put it there is in `group_rule_id`, and the rules are in [2021.groups.csv](../mappings/2021.groups.csv).

**The City's labels don't name the source of $79.8 million of this revenue.** That is 101 rows labelled only `Sundry Revenue`, `Contrib - Other` or `Cont-Others`. They are 13.0% of this group and 0.6% of all revenues. The largest are:

- **$29.0 million in Transportation Services (row 16738).** The program's approved budget notes show that this is advertising revenue from street furniture. See [the open items](#estimates-and-open-items).
- **$10.5 million in Non-Program Revenues (row 4983).** The files don't say what it is.
- **$7.9 million, which is all of the Toronto Atmospheric Fund's revenue (row 12803).**

**Don't confuse this group with the City's category called `Other Revenue`.** The City's category is $7,724.6 million. It holds property tax, the land transfer tax, fines, investment income and more. It doesn't hold the expected COVID-19 support, which the City lists with provincial subsidies.

**About these groups:**

- **$848.5 million of user fees is labelled only `Fees, Svc Charges`,** in 96 rows. That is 55% of the group. The program usually shows what kind of fee it is: $543.1 million is the Toronto Transit Commission's, in one row.
- **$19.2 million of those fees is in the City's corporate revenues (row 4970),** and the files don't say what for. The budget book has no line with this name or amount (PDF p. 105). We think that most of it is parking tag revenue. The $79.3 million of parking tag revenue in the City's briefing note, less the $64.3 million `Fines` row in the same program (row 4976), leaves $15.0 million. See [parking tags](#parking-tags-as-a-whole). We count it with user fees, where the City lists it. If it came from a City reserve, the surplus would be $19.2 million lower. If another City program paid it, revenues and expenses would fall equally.
- **Investment income includes a dividend.** The largest row is $224.4 million (row 4978). The budget book shows $134.3 million of interest and investment earnings and $88.0 million of dividend income (PDF p. 105). The book doesn't name who pays the dividend. We think that it is all from Toronto Hydro, because the City's variance report for 2021 explains its dividend income by "lower than anticipated Toronto Hydro earnings in 2020" (variance report, PDF p. 59). That is an inference, and so is that the dividend is in this row. We treat Toronto Hydro as an outside organization, because its own accounts aren't in the detailed budget. If the dividend were money moved inside the City, revenues would be $12,962.4 million and the surplus $1,811.4 million.
- **The expected COVID-19 support has a line of its own.** The City labels it as a provincial subsidy. We don't put it under provincial support, for the reasons [below](#a-judgement-15190-million-of-expected-covid-19-support).
- **Provincial support includes the gas tax,** which the City labels as a draw from a reserve fund. See [change 5](#5-provincial-gas-tax-counted-as-provincial-money).
- **Fines include $1.45 million that the City lists inside Non-Program Expenditures (row 4947).** It stays revenue, because a fine is paid by someone outside the City.
- **The Property tax and special levies line includes $7.7 million labelled `Tax Levy` inside Non-Program Expenditures (row 4952).** It stays revenue too.

### A judgement: $1,519.0 million of expected COVID-19 support

Row 4969 of the detailed budget is $1,518,974,996.50 of revenue in the corporate program Non-Program Revenues. Its label is `Prov Grants/Subs`. The budget book shows the same money on two lines, in thousands of dollars: "COVID-19 Recoveries - Secured", 907,475, and "COVID-19 Recoveries - Unsecured", 611,500 (PDF p. 101).

**We show it on a line of its own, and call it expected.** We don't call it approved or promised, because part of it wasn't.

**Evidence:**

- **About 60% was secured.** The budget book's two lines make it 59.7%.
- **The City's briefing note says nearly the same.** It is dated February 4. Council voted on the budget on February 18, 2021 (agenda item 2021.EX21.2, PDF p. 66 of our copy). The note says that "City staff now consider $947 million in 2021 funding to be secured, with the funding gap now reduced to $649 million" (Briefing Note 45, PDF p. 3). That is 59% of the $1,596 million of COVID-19 costs and lost revenue that it describes.
- **The support was expected from both governments.** "The 2021 Operating Budget is balanced based on the expectation of continued COVID-19 support funding from the government of Canada and province of Ontario" (Briefing Note 45, PDF p. 3).
- **The City had a fallback.** Without the money, its capital program would be affected "through an equal part capital reduction and reserve draw" (Briefing Note 45, PDF p. 3).

**No document that we found splits the amount between the two governments.** That is why it isn't under provincial support. If it were, that line would be $3,939.6 million, or 63% larger.

**What happened:** the City's report on the year has a corporate line for this support. It shows $1,518,975 thousand budgeted and $1,578,297 thousand received, which is $59.3 million or 4% more (variance report, PDF p. 19). The report puts the extra down to "a combination of flow through COVID-19 support funding provided to TCHC and additional funding supports" (PDF p. 58). TCHC is Toronto Community Housing. So all of the money in the budget did arrive, with some more.

The same report has a wider table, for all of the City's COVID-19 costs and lost revenue:

| $ millions | Budgeted | Net impacts and funding received |
|---|---:|---:|
| Transit | 796.4 | 796.4 |
| Municipal, including $37.5 million for Toronto Community Housing | 459.7 | 458.9 |
| Shelter | 281.3 | 305.8 |
| Public Health | 59.0 | 46.4 |
| **Total City** | **1,596.4** | **1,626.5** |

These are the report's figures (variance report, PDF p. 2). Its last column adds up to $1,607.5 million, not $1,626.5 million, and it doesn't explain the difference of $19.0 million. The whole difference is in the "Municipal" row, where the $459.7 million budgeted and the $18.2 million that the report adds to it come to $477.9 million, not the $458.9 million printed. That looks like a misprint, which is an inference. The table is larger than row 4969 partly because some of the support is budgeted elsewhere. The budget book says that $68 million of secured support is inside two programs' own budgets (PDF p. 101).

**Why we count it as revenue:** this statement sets out the budget that Council approved, and that budget counts on this money. It would come from outside the City. Our statement base is the City's budgets, not its results.

**The case against:** a budget shouldn't count money that nobody has agreed to pay. If you leave out only the part that the book calls unsecured, the surplus is $1,287.9 million. If you leave out all of it, revenues are $11,531.5 million and the surplus is $380.4 million.

## Where the money goes

| Expenses | $ millions | Share | What's in it |
|---|---:|---:|---|
| Direct service costs | 7,140.2 | 64.0% | Salaries and benefits (6,232.6); materials, supplies and equipment (876.3); insurance, rent, property tax, phones, training and travel (210.8); general financial expenses (12.8); less staff costs charged to capital projects (192.4) |
| Outsourcing | 2,075.7 | 18.6% | Contracted services (1,346.4), which include day care (535.8) and per diems for shelter (112.8); other services (493.9); shelter rentals (108.8); consultants and other professional services (64.1); property assessment (46.5); repairs and maintenance (16.9); less [the rent subsidy that Exhibition Place receives from the City](#exhibition-places-rent-subsidy) (1.0) |
| Grants and transfers | 1,802.3 | 16.2% | Payments to people and organizations. The largest are subsidies to nonprofits 488.8, shelter supplements 395.5, basic needs 375.9 and grants 273.7. The total is after a negative row of 44.0, labelled `Income Credits` (row 13545). |
| Debt interest | 293.4 | 2.6% | An estimate. See [change 1](#1-debt-payments-split-in-two). |
| Offsets | −159.1 | −1.4% | Costs that others pay back, including City agencies and boards, and some corporate amounts. See [change 8](#8-recoveries-rebates-and-other-offsets). |
| Internal charges | −1.5 | 0.0% | Charges between divisions, less what the divisions recover. They should cancel, and [in 2021 they don't](#the-internal-charges-dont-cancel). |
| **Total** | **11,151.1** | | |

Figures and shares may not add exactly because of rounding.

**The purpose of $305.8 million of outsourcing isn't known.** That is 176 rows labelled only `Other Expenses`. They are 14.7% of outsourcing and 2.7% of all expenses. The largest amounts are in the Toronto Transit Commission ($155.6 million, in one row), the Toronto Police Service ($44.7 million) and the Toronto Parking Authority ($29.2 million). Three other labels are almost as vague: `Contr Srv - General`, `Services & Rents-Gen` and `Other Services`. With them, the share is 23.7%.

**$131.4 million of corporate pay and benefits isn't explained either.** Three rows are in the corporate program Non-Program Expenditures. They are 1.8% of direct service costs.

| Row | Label | $ |
|---:|---|---:|
| 4913 | `Full Time Reg Py Sap` | 51,064,580.54 |
| 4914 | `Sick Pay` | 25,000,000.00 |
| 4915 | `Benefits To Be Dist` | 55,335,595.45 |

The budget book's table for that program has no line for salaries (PDF p. 103). Part of the money may be the police parking enforcement unit's, and part may be the cost of employee benefits, because the book has lines for both. That is an inference. We count the rows as direct service costs, as the City lists them.

**The groups are judgements.** These are the ones that could be argued either way:

- **Shelter rentals, $108.8 million, are in outsourcing.** See [the judgement below](#a-judgement-hotel-rent-shelter-rentals-and-per-diems).
- **General financial expenses, $12.8 million, are in direct service costs.** The label is `Finance Exp General`, in four rows. Almost all of it is the Toronto Transit Commission's: $12.6 million in the conventional service and $0.2 million in Wheel-Trans. We think that it is mostly insurance and claims, because in the 2025 detailed budget the Commission has `Insurance` rows instead. That is an inference.
- **Property assessment, $46.5 million, is in outsourcing (row 4939).** The City lists it under `Other Expenditures`. It pays for a service, so we count it as one.

The groups don't affect the totals. Each row is in exactly one group.

**One amount among the expenses is negative, and the files don't explain it.** Row 13545 is −$44,000,000.00, labelled `Income Credits`, in Toronto Employment & Social Services. It lowers grants and transfers by $44.0 million. The label could mean money that people on social assistance earn or receive, which lowers what the City pays them. That is only a guess. The program's approved budget notes don't mention income credits. If the row is really revenue, revenues would be $13,094.4 million and expenses $11,195.1 million. The surplus wouldn't change. The detailed budget has no other negative expense, and no positive revenue.

### A judgement: hotel rent, shelter rentals and per diems

Three costs of sheltering people are in outsourcing. Together they are $258.3 million, or 12.4% of the group.

| Label in the detailed budget | Where | Row | $ |
|---|---|---:|---:|
| `Welfar Per Diem Cost` | Shelter, Support & Housing Administration | 9571 | 112,825,830.28 |
| `Rental Of Prop.` | Shelter, Support & Housing Administration | 9586 | 108,839,016.15 |
| `Motel/Hotel Rent Chg` | Shelter, Support & Housing Administration | 9613 | 28,975,242.00 |
| `Motel/Hotel Rent Chg` | Toronto Public Health | 14900 | 7,619,754.83 |
| `Motel/Hotel Rent Chg` | City Manager's Office | 925 | 2,036.00 |

We asked what the City's money buys. Paying a supplier for a service to people is outsourcing. Giving money to people or organizations is a grant or transfer. Renting space for the City's own work is a direct service cost.

**The shelter rentals are the least certain.** The label says only that property is rented. We count the row as outsourcing because we think that most of it pays for hotel and motel rooms used as shelter. That is an inference from three things:

- **The City planned to spend about that much on rooms.** A briefing note dated January 25, 2021 says that the shelter program "projects it will spend $103.19 million on hotels and other open space options" in 2021, after $59.64 million in 2020 (Briefing Note 27, PDF p. 2).
- **The budget book describes temporary sites.** It says that "the shelter system has been significantly transformed through operation of 25 temporary shelter sites to achieve physical distancing in existing shelters" (PDF p. 204).
- **The amount under this label jumped in the pandemic.** In the shelter program's rows, it is $2.6 million in the 2019 detailed budget, $7.6 million in 2020 and $108.8 million in 2021.

**Some of the row may be ordinary rent.** The amounts in 2019 and 2020 suggest a few million dollars. The briefing note's $103.19 million may also be partly in the row labelled `Motel/Hotel Rent Chg`. We can't separate them.

**The case against:** the label doesn't say hotel. If the whole row is rent for space that the City runs itself, it is a direct service cost. Outsourcing would be $1,967.8 million and direct service costs $7,249.1 million.

**The per diems and hotel rooms** pay suppliers to shelter people, so they are outsourcing. If you think that all three costs are grants or transfers, outsourcing falls to $1,818.4 million and grants and transfers rise to $2,060.6 million.

### Parking tags as a whole

Parking tickets bring in money and cost money, but the statement spreads both over several lines. This table puts them together. The figures are the City's own, and nothing in the statement changes.

| 2021 budget, $ millions | Amount | Source |
|---|---:|---|
| Toronto Police Service Parking Enforcement Unit | 50.5 | Briefing Note 2, PDF p. 2 |
| Payments to the Province and other ticket costs | 8.3 | Briefing Note 2, PDF p. 2 |
| **Costs** | **58.9** | Budget book, PDF p. 103 |
| **Revenue** | **80.7** | Budget book, PDF p. 105 |
| **Revenue less costs** | **21.8** | |
| Support from other City programs, not included above | 9.5 | Briefing Note 2, PDF p. 2 |
| Revenue less costs and support | 12.3 | Briefing Note 2, PDF p. 2 |

**Sources:** the briefing note gives the parts, and the budget book gives the two totals. The revenue is $79.3 million from tags and $1.3 million that the police unit earns. The note says that the three parts together give "$12.273 million in net revenue" (PDF p. 2).

**What the detailed budget shows, and what it doesn't:**

- **The ticket costs seem to be row 4934,** $8,316,000, labelled `Pmts To Prov.`. It equals the note's figure, which the note calls only "Gross Expenditures".
- **No row names the police unit.** Its $50.5 million is inside Non-Program Expenditures, because that program's total equals the budget book's, and the book's total includes the parking tag line. We can't say which rows hold it.
- **No revenue row names parking tags.** The note says that the revenue "is recorded in the Non-Program Revenue corporate account" (PDF p. 1). That program's `Fines` row is $64.3 million (row 4976), which is less than the $79.3 million. The files don't show which other rows hold the rest. We think that the corporate fees row, $19.2 million (row 4970), holds most of the other $15.0 million. That is an inference.
- **Some ticket processing can be seen in another program.** The Office of the Controller has a service named `RS-Parking Ticket`, with $3.3 million of expenses in 45 rows.

**Before you use these figures:**

- **The briefing note came with the proposed budget.** It is dated January 14, 2021. Its parts add up to the approved totals in the budget book, so we think that Council didn't change them.
- **The support is the City's own estimate** of what three other programs spend on tickets. It isn't a line in any budget.
- **Don't subtract these figures from lines of the statement.** The costs are spread over salaries, outsourcing and other groups, and we can't trace them row by row.

## Money moved between the City's own accounts

| Internal transfers | $ millions |
|---|---:|
| Contributions to reserves | 422.9 |
| Contributions from reserves | −435.2 |
| *Net reserves* | *−12.3* |
| To capital | 1,485.8 |
| Parking Authority dividend, from earlier earnings | −12.0 |
| Parking Authority deficit, covered from earlier earnings | −2.2 |
| Debt principal | 440.1 |
| **Net internal transfers** | **1,899.4** |

Net reserves is a subtotal of the two lines above it. It is negative, so the budget takes $12.3 million more out of reserves than this line shows going in.

**It doesn't mean that the City's reserves shrink by that amount.** This statement can't show how reserves change, for two reasons:

- **Some money for reserve funds is in "To capital".** The special levies, for example, go into funds that pay for transit and housing projects.
- **Some withdrawals are of money that never came in through the operating budget.** Development charges are the clearest example: they go straight into a reserve fund.

The City's [forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163787.pdf) gives the balances of the funds.

**Some money for capital is still in "Contributions to reserves".** Row 4962 ($67.7 million) equals two amounts on City staff's list of corporate reserve contributions. One is $39.7 million for the Capital Financing Reserve ([staff report appendices](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163792.pdf), PDF p. 11), which "provides financing for capital projects that would otherwise be financed through the issuance of debentures" ([2019 briefing note](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), PDF p. 5). We leave it there, because the row doesn't name the fund, and some of the fund's money goes back to the operating budget: $0.3 million a year in the [2019 forecast](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf) (PDF p. 1), and $16.0 million in 2024 ([staff's 2024 list](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), PDF p. 1).

Contributions from reserves leaves out one withdrawal, the provincial gas tax, which we count as revenue. It includes development charges and Planning Act money. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**The budget rested on the [expected COVID-19 support](#a-judgement-15190-million-of-expected-covid-19-support).** If the money hadn't come, the City planned to cut capital spending and draw on a reserve.

**Not all of the $422.9 million going into reserves is savings:**

- **$149.0 million is for insurance, vehicles and equipment, and sick leave.** See [weak points](#weak-points).
- **$29.0 million is street furniture advertising revenue,** which the City puts into a reserve fund (row 16730).

**The $1,485.8 million to capital has four parts:**

- **$963.6 million is for the capital projects of Toronto Water and Solid Waste.** See [change 2](#2-reserves-and-capital-counted-as-transfers).
- **$339.2 million is from the six rows that the City labels as contributions to capital.** They are $349.5 million, less the $10.3 million in [change 3](#3-a-contribution-from-current-counted-as-a-transfer). Almost all of it is what the City calls "capital from current" (row 206, $346.3 million): money from the operating budget that pays for capital projects. The budget book lists $347.3 million of it (PDF p. 103), which includes the $1.0 million for childcare buildings below.
- **$182.0 million comes from special property tax levies** for transit and housing projects (row 4991): $141.3 million for the City Building Fund and $40.7 million for the Scarborough subway (budget book, PDF p. 101). It is also revenue, in the Property tax and special levies line.
- **$1.0 million goes to a reserve for childcare buildings** (row 208).

**The City labels some of this money as contributions to reserve funds:** the money from Toronto Water and Solid Waste, the special levies and the money for childcare buildings. We put it here because the City's documents say that it is for capital projects. Our data files keep the City's label beside ours.

Some of the money in these funds may come back to the operating budget later, to pay for debt on the same projects.

## What was changed

Each change has a rule number, such as C17 or J04. The rules, with their reasons and sources, are in [2021.classification.csv](../mappings/2021.classification.csv) and [2021.journal-entries.csv](../mappings/2021.journal-entries.csv).

**No money is missing from the 2021 detailed budget.** In 2022 and later, the City's file doesn't balance, and our pages for those years add the surpluses of three programs. The 2021 file already has them, so we added no money here. The only rows we added split two of the City's rows into parts (changes 1 and 5).

### 1. Debt payments split in two

The detailed budget has one row for debt charges, $733.5 million (row 209). Interest is a cost. Repaying what was borrowed is not. We split the row into $293.4 million of interest (40%) and $440.1 million of principal (J04).

**This split is an estimate.** The City's budget files don't give one for this row. The evidence is in the City's 2021 financial report:

- **The report takes principal out of the budget.** To show the budget on the same basis as its statements, the report removes "Debt principal repayments ($438)", in millions of dollars (PDF p. 32). That is 60% of the row, which leaves 40% for interest.
- **It seems to be a restatement of this budget.** The same list removes "Internal cost recoveries ($164)". The detailed budget's recoveries between divisions are $163.6 million.
- **The year's results give other shares.** The report shows $361 million of interest on long-term debt and $471 million of principal repaid, for the City and its agencies together (PDF pp. 33 and 26). That would make interest 43%. The City's own interest is $274 million (PDF p. 39). That is 37% of row 209.

**What it would change:** each percentage point moves $7.3 million between interest and principal. At 37%, interest is $271.4 million and the surplus is $1,921.4 million. At 43%, interest is $315.4 million and the surplus is $1,877.4 million.

**The case against:** the $438 million may not cover exactly the same debt as row 209. The report doesn't say which lines it covers.

### 2. Reserves and capital counted as transfers

Money put into reserves or capital projects is no longer an expense. The City lists $1,569.5 million going into reserves, in 344 rows, and $349.5 million going to capital, in 6 rows. We show $422.9 million of the two together as contributions to reserves, and $1,496.2 million as money to capital (C02 to C05, C36, C37 and C42).

Money taken out of reserves is no longer revenue (C01). The City lists $526.8 million of withdrawals. We count $435.2 million as transfers. The rest is the one exception, the provincial gas tax, which [change 5](#5-provincial-gas-tax-counted-as-provincial-money) explains.

**The largest part of the money to capital is from Toronto Water and Solid Waste.** Both programs are paid for by fees, and both have money left over for their capital projects. These two rows hold it:

| Row | Program | Label | $ |
|---:|---|---|---:|
| 15428 | Toronto Water | `Cont To Res Fnds` | 946,512,280.55 |
| 10932 | Solid Waste Management Services | `Cont To Res Fnds` | 17,136,952.76 |

- **The City uses both names.** The detailed budget calls these rows contributions to reserve funds. So does the reserve forecast, which lists $946,096 thousand and $17,137 thousand going into the two programs' capital reserve funds (PDF pp. 13 and 35). The budget book calls each one a "Capital Contribution" (PDF pp. 399 and 332).
- **We follow the purpose, not the label.** The budget book says that this money is for capital. So it is in "To capital" on this page. Our data files keep the City's label beside ours.
- **From 2022 on, the files leave this money out.** We had to add it, and we show it going to capital projects in those years too. So the two lines can be compared much more closely across the eight years.

### 3. A contribution from current, counted as a transfer

**What the term means:** Council can direct part of the year's operating money to pay for capital projects. The City calls this "capital from current" (CFC). It is an internal transfer, from the operating surplus to capital costs.

**What we changed:** row 217 is $10,341,934.86 in Capital & Corporate Financing, labelled `Cont From Current`. The City lists it as revenue. We count it as a transfer (C27). It comes in where the other contributions go out, so it lowers the capital line, from $349.5 million to $339.2 million.

**Evidence:** the budget book shows capital from current with $347.3 million of expenditure (PDF p. 103) and $8.7 million of revenue (PDF p. 105). That leaves $338.7 million (PDF p. 101). The expenditure equals rows 206 and 208 of the detailed budget. So the City itself sets revenue against this line.

**The limit of that evidence:** row 217 is $1.7 million more than the book's revenue. The book's line for debt charges has $1.7 million more revenue than the program's other seven revenue rows. So we think that the rest of row 217 is there. That is an inference. Five rows in other programs, listed under [change 8](#payments-labelled-from-and-to-current), also come to $1.7 million and may pay for it.

**If it were counted as revenue,** revenues would be $13,060.8 million and the surplus $1,909.7 million.

### 4. Two Parking Authority amounts, from earlier earnings

In most years the Toronto Parking Authority's dividend cancels out, because the Authority pays it and the City receives it. In 2021 the Authority budgeted a deficit, and no row pays the dividend. Two revenue rows seem to come from what it earned in earlier years. Drivers paid that money then. Moving it now is a transfer, like a draw on reserves.

| Row | Program | Label | $ | What it is | Rule |
|---:|---|---|---:|---|---|
| 4981 | Non-Program Revenues | `Trans Fr Parking` | 12,000,000.00 | A one-time dividend to the City | C12 |
| 14248 | Toronto Parking Authority | `Cont - Local Boards` | 2,237,000.24 | Cover for the Authority's deficit | C26 |

**Evidence:**

- **Council called the first a "special dividend from the Toronto Parking Authority"** (agenda item 2021.EX21.2, PDF p. 26 of our copy). The staff's budget had no dividend (staff report appendices, PDF p. 4). The budget that reached Council had $8 million, and a motion there added $4 million (agenda item 2021.EX21.2, PDF p. 49). The budget book has the $12 million (PDF p. 105).
- **Council's words on the second:** "Absent of any federal and provincial support for 2021, that the Toronto Parking Authority draw from prior year retained earnings to offset any 2021 net pressure" (approved budget notes for the Parking Authority, PDF p. 6). The same page gives a net budget of $2,237.0 thousand.

**That the dividend also comes from earlier earnings is an inference.** The files don't say it. We concluded it because the year's own entries have nothing to pay it with.

**The case against:** the City budgets both as revenue. If the dividend is revenue, the surplus is $1,911.4 million. If both are, it is $1,913.6 million. And if support from other governments had covered the deficit, the second amount would be outside revenue.

### Money from reserves is a transfer

**We don't count money from reserves as revenue. The City's budget does.** The detailed budget lists these withdrawals among its revenues. We want to show what comes in and goes out in a year. Money in a reserve came in earlier, so we show a draw as an internal transfer.

**The one exception is the provincial gas tax,** $91.6 million. The province pays it, and it goes into a reserve fund and out again. We count it as provincial support. **This is our correction to the City's record,** and we keep such corrections to a minimum. See [the gas tax](#5-provincial-gas-tax-counted-as-provincial-money).

**Development charges and Planning Act money** come from developers and other property owners, for set purposes. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. We treat Planning Act money in the same way.

**The City's audited financial statements work differently.** They count money held for a set purpose as "deferred revenue", a liability, when it arrives, and as revenue only when it is spent on that purpose. The City's 2025 financial report says that "obligatory reserve funds are classified as a liability known as deferred revenues" (PDF p. 9). So the two can't be compared line by line.

**What our choice changes:**

- If development charges and Planning Act money counted as revenue, revenues and the surplus would each be $54.1 million higher, and the surplus would be $1,953.5 million. This page counted them that way before 2026-12-29.
- If the gas tax were a transfer too, revenues and the surplus would each be $91.6 million lower, and the surplus would be $1,807.8 million.

### 5. Provincial gas tax counted as provincial money

**This is our correction to the City's record.** The province gives the City a share of its gas tax. The detailed budget lists it inside a withdrawal from reserves, and no row names it. We found it by comparing the detailed budget with the City's other documents. We took $91.6 million out of the withdrawal and counted it as revenue from the province, although other [money from reserves is a transfer](#money-from-reserves-is-a-transfer). This raises the surplus by $91.6 million.

The corporate program Non-Program Revenues has one row of reserve fund draws: $92,324,700.20, labelled `Cont From Res Fund` (row 4980). We split it into $91,600,000 of provincial gas tax, which is revenue, and $724,700.20 that stays a transfer (J05).

**Evidence:**

- **The City's list of corporate reserve draws has exactly this amount** from the fund for provincial gas tax (staff report appendices, PDF p. 11).
- **The budget book lists it among corporate revenues,** as "Provincial Revenue", at $91.6 million (PDF p. 105).
- **The money passes straight through the fund.** The City's reserve forecast shows the fund receiving $91.6 million and paying out $91.6 million in the same year (PDF p. 8).
- **The forecast shows what the rest of the row is.** In thousands of dollars, it has this program taking 545 from the sick leave fund and 180 from the police sick pay fund (PDF pp. 26 and 27). Those add up to 725.

**Why we make an exception:** the province pays the money every year. The City's budget books list it among the City's corporate revenues, and its reserve forecast shows the same amount going into the gas tax fund and out of it in the same year (PDF p. 8).

**This is the provincial gas tax, not the federal one.** The budget book for every year from 2019 to 2026 has a line of $91.6 million for it among the City's corporate revenues, called "Provincial Gas Tax" or "Provincial Revenue". The City's books count it in two ways. In their tables by category, the books for 2019 to 2023 count it as a withdrawal from reserves, and the books for 2024 to 2026 count it with provincial subsidies. No row in the detailed budget names federal gas tax money. The one amount that we found, $167 million in 2020, is part of new funding for the TTC's capital projects (2020 budget book, PDF p. 703), so it belongs to the capital budget.

**The case against:** the City budgets this money as a reserve draw. If you count it as a transfer, revenues are $12,958.8 million and the surplus is $1,807.8 million.

### 6. Development charges counted as a transfer

Five rows are labelled `Cont Frm Dev Chg Rf`. Together they are $52.0 million. Developers paid this money to the City. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer (C17), like any other money from reserves. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**Most development charges pay for capital projects directly, and aren't in these figures.** In the City's forecast of reserve balances for 2021, about $407 million goes from these funds to capital projects (PDF pp. 1 to 3; the sum is ours). The operating budget uses a smaller part, $52.0 million. Of that, $32.3 million pays debt charges. The forecast shows it coming from three of the funds: the Spadina subway extension, sanitary sewers and storm water (p. 1). Paying for debt is another way to pay for capital projects, over a longer time. Another $14.4 million is for housing. We haven't found what that part pays for.

| Row | Program | $ | Reserve forecast, $ thousands |
|---:|---|---:|---:|
| 213 | Capital & Corporate Financing | 32,341,000.00 | 32,341 |
| 4218 | Housing Secretariat | 14,439,923.00 | 12,440 |
| 15083 | Toronto Public Library | 4,406,027.00 | 4,406 |
| 6836 | Office of the Controller | 591,510.09 | none found |
| 15425 | Toronto Water | 195,000.00 | 195 |
| | **Total** | **51,973,460.09** | **49,382** |

**Evidence:**

- **Developers pay it.** "Development charges are fees collected from developers at the time a building permit is issued" (budget book, PDF p. 48).
- **The budget book counts these amounts as money drawn from reserves too** (PDF p. 108).
- **The City's audited statements treat it differently.** They say that development charges are "recognized in revenues when used to fund the growth-related portion of qualifying capital projects" (2021 financial report, PDF p. 21).

**Two rows don't match the City's reserve forecast** (PDF pp. 1 and 2). The Housing Secretariat's row is $2.0 million more, and we found no draw for the Office of the Controller. No document that we found explains either. We follow the detailed budget, which is the approved one.

**The case against:** the money comes from outside the City, and the operating budget never shows it as revenue. The City's audited statements count it as revenue when it is used (2021 financial report, PDF p. 21). If we did that, revenues and the surplus would each be $52.0 million higher. This page did so before 2026-12-29.

### 7. Planning Act money counted as a transfer

Nine rows are labelled `Cont Frm Plan Act Rf`. Together they are $2.1 million. Property owners pay this money under development agreements (budget book, PDF p. 53). The 2026 budget book calls it "Contributions from Property Developers" (2026 budget book, PDF p. 80). We count it as a transfer, like development charges (C19). If we counted it as revenue, revenues and the surplus would each be $2.1 million higher. This page did so before 2026-12-29.

The largest rows are in Non-Program Expenditures (row 4949, $1,280,555.50) and Economic Development & Culture (row 2085, $540,000).

### 8. Recoveries, rebates and other offsets

These changes lower revenues and expenses by the same amount, so the surplus stays the same.

| Offset | $ millions | What it lowers |
|---|---:|---|
| Staff costs charged to capital projects ([change 9](#9-costs-charged-to-capital-projects)) | 192.4 | Direct service costs |
| Charges between divisions | 163.6 | The internal charges line |
| Costs recovered from others, and supplier discounts | 113.9 | Expenses, on the offsets line |
| Waste fee rebates and refunds of fees | 75.9 | User fees and licences |
| Property tax that isn't expected to be collected | 64.7 | Property tax and special levies |
| Hotel tax passed on | 14.5 | All other revenue |
| Costs of raising corporate revenues | 14.0 | All other revenue |
| Fees and sundry revenue listed among corporate expenses | 10.8 | Expenses, on the offsets line |
| Payments between programs, labelled from and to "current" | 9.9 | The internal charges line |
| Toronto Water's payment to the conservation authority | 5.3 | Expenses, on the offsets line |
| [Payments from City agencies and boards](#payments-from-city-agencies-and-boards) | 29.0 | Expenses, on the offsets line |
| [Exhibition Place's rent subsidy](#exhibition-places-rent-subsidy) (row 3434) | 1.0 | Outsourcing |
| **Total** | **694.9** | |

Figures may not add exactly because of rounding.

#### The internal charges don't cancel

When one division charges another, the amount charged and the amount recovered should be equal. In 2021 the City's divisions plan to recover $1,522,332.19 more than they are charged. The gap is in the City's budget. We didn't adjust it, and it has its own line in the statement.

| | Recovered, $ | Charged, $ | Gap, $ |
|---|---:|---:|---:|
| Rows that the City labels as inter-divisional | 163,575,636.45 | 162,402,453.45 | 1,173,183.00 |
| Ten rows labelled from or to "current" | 9,871,104.55 | 9,521,955.36 | 349,149.19 |
| **Total** | **173,446,741.00** | **171,924,408.81** | **1,522,332.19** |

**The first part seems to be in one place.** The label on each recovery names the division that pays. For every payer except Solid Waste, what the others recover equals what it is charged, within $2. Solid Waste is charged $34,350,126.80, and the others plan to recover $35,523,307.46 from it. Its approved budget notes give the same $34,350 thousand (PDF p. 23). So we think that its charge was set too low, or the recoveries too high. The files don't say which.

**What it would change:** if the City had budgeted the two sides equally, the surplus would be $1.5 million lower, or 0.1%.

#### Payments labelled from and to "current"

Ten rows are labelled `Cont From Current` or `Cont To Current`, but they aren't money for capital. They seem to be City programs paying each other. We count them as charges between divisions (C28 and C29).

| Row | Program | Side | $ | Why |
|---:|---|---|---:|---|
| 14281 | Toronto Police Service | Receives | 7,249,800.00 | Equals row 4327 |
| 4327 | Legal Services | Pays | 7,249,800.00 | Equals row 14281 |
| 4292 | Legal Services | Receives | 575,700.00 | $700 more than row 14287 |
| 14287 | Toronto Police Services Board | Pays | 575,000.00 | $700 less than row 4292 |
| 4329 | Legal Services | Receives | 2,045,604.55 | Our judgement. No matching row |
| 1473 | Corporate Real Estate Management | Pays | 1,445,218.36 | Our judgement. No matching row |
| 7281 | Parks, Forestry & Recreation | Pays | 98,685.23 | Our judgement. No matching row |
| 7628 | Parks, Forestry & Recreation | Pays | 69,011.36 | Our judgement. No matching row |
| 7448 | Parks, Forestry & Recreation | Pays | 59,046.71 | Our judgement. No matching row |
| 7096 | Parks, Forestry & Recreation | Pays | 25,193.70 | Our judgement. No matching row |

**Evidence for the first four:** the 2019 detailed budget has the same arrangements under the City's inter-divisional labels. There, the police recover $6,852,700 under `IDR-Legal` (row 14806 of that file), and Legal Services recovers $575,700 under `IDR-Police` (row 14258).

**How they differ from row 217:** that row is in the corporate account for capital financing, where the City's contributions to capital are. These ten are in ordinary programs.

**If you count them as the City lists them,** revenues are $13,060.3 million and expenses $11,160.9 million. The surplus is the same.

#### Corporate amounts that lower expenses

**Loan repayments from the City's agencies, $3,076,866 (row 215, C25).** The row is revenue in Capital & Corporate Financing, labelled `Rec.From Abcs-Loan R`. We read "Abcs" as the City's agencies, boards and commissions, so the payers are inside the City or close to it. That is an inference. We didn't find the rows that pay it. If it is revenue, revenues and expenses are each $3.1 million higher, and the surplus is the same.

**Five amounts aren't explained by the files.** The City lists them as revenue in its corporate programs.

| Row | Program | Label | $ | Rule |
|---:|---|---|---:|---|
| 4946 | Non-Program Expenditures | `Fees, Svc Charges` | 5,791,000.00 | C16 |
| 4951 | Non-Program Expenditures | `Sundry Revenue` | 5,000,000.00 | C22 |
| 4950 | Non-Program Expenditures | `Other Recoveries` | 850,000.00 | C07 |
| 216 | Capital & Corporate Financing | `Other Recoveries` | 662,197.00 | C07 |
| 4982 | Non-Program Revenues | `Other Recoveries` | 500,000.00 | C07 |

Together they are $12.8 million. We treat them as recoveries of costs. If they are revenue instead, revenues are $13,063.2 million and expenses $11,163.9 million. The surplus doesn't change.

**Row 4951 may be a reserve draw.** Council approved a "one-time withdrawal of $5.0 million in 2021" from the Tax Rate Stabilization Reserve, to start the vacant home tax (agenda item 2021.EX21.2, PDF p. 26 of our copy). The amount is the same, but nothing ties the row to it, and the reserve forecast shows no such draw (PDF p. 21). If it is that money, it is a transfer, and the surplus is $5.0 million lower.

**Other corporate revenue stays revenue.** Two more rows in Capital & Corporate Financing keep their own labels: `Prov Grants/Subs` (row 210, $3,670,282) and `Interest Income` (row 211, $250,459). Together they are $3.9 million, and the files don't say what they are for. A third, `Cont - Local Boards` (row 214, $307,404.08), is now set against the program's costs, with the [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

#### Payments from City agencies and boards

City programs list $29.0 million of revenue from the City's own agencies and boards, in 25 rows (C35). Most of it, $27.9 million in 21 rows, is labelled `Cont - Local Boards`. The rest, $1.2 million in 4 rows, is labelled `Trans Fr Parking`: money from the Toronto Parking Authority to City programs. That isn't the Authority's dividend to the City, row 4981, which is in [change 4](#4-two-parking-authority-amounts-from-earlier-earnings).

| Program | Rows | $ millions |
|---|---:|---:|
| CreateTO (row 1972) | 1 | 13.5 |
| Fleet Services | 5 | 6.6 |
| Legal Services | 3 | 4.4 |
| Corporate Real Estate Management | 5 | 2.9 |
| Engineering & Construction Services | 3 | 0.7 |
| Six other programs | 8 | 0.9 |
| **Total** | **25** | **29.0** |

Figures may not add exactly because of rounding.

- **What the files show:** the largest programs here serve the City's agencies and boards. Fleet Services manages fuel for "City Divisions and Agencies including Toronto Parking Authority, Toronto Public Library, Toronto Community Housing Corp, Toronto Transit Commission, Toronto Zoo, and the Exhibition Place" ([2020 Fleet Services notes](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), PDF p. 1). CreateTO, the City's real estate agency, serves "City Divisions, Agencies and Corporations" ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 1). In 2020 its whole budget was paid for by its revenue: $14.409 million gross, $0.0 million net ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 4).
- **What we infer:** the payers are probably City agencies and boards, inside the circle. No expense row in another program matches these amounts, so the files don't show who pays.
- **What we did:** we count the money as a recovery of the programs' own costs, and set it against their expenses on the Offsets line (C35). It passes our offset test: it pays the program back for a service it provides, whoever the payer is. Revenues and expenses are each $29.0 million lower. In revision 1 it was revenue.
- **The weak point:** some payers, such as Toronto Community Housing, are outside the circle as we draw it. For that part, revenues and expenses are both too low. The surplus is the same either way.

One more `Cont - Local Boards` row, $2.2 million in the Parking Authority itself (row 14248), isn't part of this. It covers the Authority's deficit from its earlier earnings, and is in [change 4](#4-two-parking-authority-amounts-from-earlier-earnings).

#### Exhibition Place's rent subsidy

Row 3434 is revenue labelled `Munic Grants/Subs`, and row 3431 is an expense labelled `Misc`, both in Exhibition Place. Each is $969,110. The program's 2020 budget notes have the same amount, with a footnote that reads "City subsidies for Royal Agricultural Winter Fair (RAWF) space rental fee" (2020 Exhibition Place notes, PDF p. 17). The same pair is in every year from 2019 to 2026. So the City seems to pay the fair's rent to its own Exhibition Place, and the money never leaves the City.

We set the revenue against the expense, in outsourcing (C34). Revenues and expenses are each $1.0 million lower, and the surplus doesn't change. In revision 1 both rows were left as the City lists them.

**The weak point:** Exhibition Place's 2021 budget notes count the money as outside revenue. They show $6,822.7 thousand of "Sundry and Other Revenues" (PDF p. 19), and the program's `Other Recoveries` rows and the grant add up to $6,822,725. Neither year's notes say who pays. If the money is from outside, revenues and expenses are both $969,110 too low. The surplus is the same.

#### The other offsets

- **Waste fee rebates, $75.4 million (row 4933),** and two refunds of fees, $392,884.44 (row 3695) and $124,000.00 (row 16449). The budget book has the same rebate (PDF p. 101).
- **Tax write-offs, $64.7 million (rows 4944 and 4966).** They lower property tax.
- **The hotel tax, $14.5 million.** The City collects it (row 4988) and passes all of it on (row 4961, labelled `Muncp Accom Tax Trsf`).
- **Costs of raising corporate revenues, $14.0 million.** These are ten expense rows inside the Non-Program Revenues program. The largest is $9.1 million, labelled only `Other Expenses` (row 4960). The files don't say what it pays for.
- **Toronto Water's payment to the conservation authority is counted once.** Toronto Water budgets $5,332,908.64 (row 15410). The Toronto and Region Conservation Authority, which is also in the detailed budget, records $5,332,867.00 (row 12799). We take the authority's amount off expenses (C18). The difference of $41.64 stays. The authority's approved budget notes list the contribution from Toronto Water (PDF p. 10).

### 9. Costs charged to capital projects

The City lists $192.4 million as revenue in its category `Transfers From Capital`, in 120 rows of 32 programs. This is the cost of staff and services that work on capital projects, charged to those projects. We take it off direct service costs instead (C20).

**Evidence:** the budget book's glossary says that "The expenditures for Capital Positions are included in the Operating Budget with full recovery from Capital projects" (PDF p. 825). The largest amounts are in Engineering & Construction Services ($53.9 million) and Transportation Services ($35.6 million).

**Without this change,** revenues are $13,242.8 million and expenses $11,343.4 million. The surplus is the same.

**The case against:** the money comes from the City's own capital budget, so you could call it a transfer. Then the expenses stay at $11,343.4 million, the revenue goes, and the surplus falls to $1,707.0 million. We think that this would overstate the cost of running services, because these people are building things, not running them.

## From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| City's detailed budget | 14,205.1 | 14,205.1 |
| Reserves, leaving provincial gas tax in revenues | −435.2 | −422.9 |
| Money to capital, including the special levies, capital from current, and what Toronto Water and Solid Waste put aside | | −1,496.2 |
| Contribution from current (row 217) | −10.3 | |
| Parking Authority dividend, from earlier earnings | −12.0 | |
| Parking Authority deficit, covered from earlier earnings | −2.2 | |
| Debt principal | | −440.1 |
| Charges between divisions | −163.6 | −163.6 |
| Payments between programs, labelled from and to "current" | −9.9 | −9.9 |
| Costs charged to capital projects | −192.4 | −192.4 |
| Costs recovered from others, and supplier discounts | −113.9 | −113.9 |
| Toronto Water's payment to the conservation authority | −5.3 | −5.3 |
| Rebates, refunds and uncollected tax | −140.5 | −140.5 |
| Corporate costs and revenues listed on the opposite side | −39.3 | −39.3 |
| Payments from City agencies and boards | −29.0 | −29.0 |
| Exhibition Place's rent subsidy | −1.0 | −1.0 |
| **Normalized** | **13,050.4** | **11,151.1** |

Figures may not add exactly because of rounding. The exact version, with a reason and source for every step, is in [2021.reconciliation.csv](../output/2021.reconciliation.csv).

**To start from the City's own categories instead,** open [2021.by-category.csv](../output/2021.by-category.csv). It has one line for each of the City's 14 categories, such as `Salaries` or `Other Revenue`, and separate lines for the rows we added.

- `city_rows` and `city_amount` are the City's. They add up to the City's 17,127 rows with labels, and to zero, because the 2021 file balances.
- `treated_as_revenue`, `treated_as_expense` and `treated_as_transfer` show where we put that money. On the City's lines, the three add up to `city_amount`.
- To see the rows behind a line, filter `category` in [2021.normalized-budget.csv](../output/2021.normalized-budget.csv).

## How it compares with the City's budget book

The budget book is the City's printed summary of the approved budget. Its totals are lower than the detailed budget's.

| $ thousands | Detailed budget | Budget book | PDF page |
|---|---:|---:|---|
| Total revenues, with the property tax levy | 14,205,052 | 14,012,927 | 105 and 101 |
| Total gross expenditures | 14,205,052 | 13,051,514 | 103 |
| Toronto Water's contribution for capital (row 15428) | 946,512 | 946,512 | 101 |
| Solid Waste's contribution for capital (row 10932) | 17,137 | 17,137 | 101 |
| Toronto Parking Authority's deficit (row 14248) | 2,237 | 2,237 | 101 |
| Debt charges (row 209) | 733,486 | 733,486 | 103 |
| Capital from current, gross (rows 206 and 208) | 347,331 | 347,331 | 103 |
| Non-Program Expenditures, gross | 543,276 | 543,276 | 103 |
| Non-Program Revenues, revenue | 2,867,510 | 2,867,510 | 105 |
| Provincial subsidies, without the three fee-funded programs | 3,822,934 | 3,822,934 | 108 |
| Federal subsidies, without them | 288,351 | 288,351 | 108 |
| Withdrawals from reserves, without them | 519,963 | 519,963 | 108 |
| Transfers from capital, without them | 177,950 | 177,950 | 108 |

The fee-funded programs are Toronto Water, Solid Waste Management Services and the Toronto Parking Authority.

**The whole difference between the two totals is explained:**

- **The book leaves out what Toronto Water and Solid Waste put aside, $963.6 million.** Its gross expenditures don't include the two contributions for capital. It shows them as money left over.
- **Special levies, $182.0 million.** The book lists the levies for the Scarborough subway ($40,699 thousand) and the City Building Fund ($141,290 thousand) after its levy total (PDF p. 101). In the detailed budget they are part of the tax levy (row 4992), and the same amount goes into reserve funds (row 4991).
- **The Toronto Atmospheric Fund, $7.9 million.** The detailed budget has the fund as a program, with $7,900,000 of revenue (row 12803) and the same in expenses (rows 12800 to 12802). The book's tables of programs leave it out. Its own section on the fund gives $7.9 million for both (PDF p. 699).
- **The Parking Authority's deficit, $2.2 million.** The detailed budget has a revenue row that covers it. The book shows the deficit.

In thousands of dollars:

- **Expenditures:** 13,051,514 + 963,649 + 181,989 + 7,900 = 14,205,052.
- **Revenues:** the book has 9,523,744 (PDF p. 105) and a levy of 4,489,183 (PDF p. 101), or 14,012,927 together. Then 14,012,927 + 2,237 + 181,989 + 7,900 = 14,205,053. The last digit is rounding.

**The book's table by category matches on most lines, but not all.** We left out the three fee-funded programs, the special levies and the Atmospheric Fund. These lines then differ by more than rounding (PDF p. 108):

- **Service and rent:** the book has $2.5 million more, 2,049,739 against 2,047,239 in thousands of dollars.
- **Other expenditures, with internal charges:** the book has $2.0 million less, 2,708,905 against 2,710,905.
- **The two together** leave the book's total $0.5 million higher than the detailed budget's. We think that the book's table missed a late change by Council. That is an inference. The book's table by program (PDF p. 103) matches the detailed budget.
- **User fees and other revenue** are divided differently in the two sources, with the same total.

**The book divides its corporate accounts a little differently.** The programs' totals match, but some lines inside them don't equal a row:

- **Land transfer tax:** $697.7 million in the book (PDF p. 105), and $694.0 million in row 4986. The book has $3.7 million more.
- **Investment income:** the book has $134.3 million of interest and investment earnings and $88.0 million of dividend income, $222.3 million together (PDF p. 105). We think that both are in row 4978, labelled `Investment Income`, which is $224.4 million. That is $2.1 million more.
- **Tax write-offs:** $54.3 million in the book (PDF p. 103). Row 4944, less the levy in row 4952, is $55.2 million.
- **Four lines of the book have no row of their own:** parking tag revenue ($80.7 million), Casino Woodbine revenues ($4.0 million), gaming and registry revenues ($4.4 million) and other corporate revenues ($8.4 million).

## Estimates and open items

| Item | Amount, $ millions | What we assumed | Why | If we're wrong |
|---|---:|---|---|---|
| Expected COVID-19 support (row 4969) | 1,519.0 | It is revenue, on a line of its own | The approved budget counts on it, and it would come from outside | Without it, revenues fall to 11,531.5 and the surplus to 380.4 |
| Debt interest (row 209) | 293.4 | 40% of debt charges is interest | The 2021 financial report takes 60% out of this budget as principal | Each point moves 7.3 into or out of the surplus |
| Capital recoveries | 192.4 | They lower direct service costs | The glossary says that these costs are fully recovered from capital projects | As revenue: revenues 13,242.8, expenses 11,343.4, same surplus. As a transfer: surplus 1,707.0 |
| Corporate pay and benefits (rows 4913 to 4915) | 131.4 | Direct service costs | The City lists them as pay and benefits | If they aren't an outside expense at all, expenses are 11,019.7 and the surplus is 2,030.8 |
| Shelter rentals (row 9586) | 108.8 | Outsourcing, mostly hotel and motel rooms | The City planned to spend about this much on rooms, and the amount jumped in the pandemic | As rent for the City's own space: outsourcing 1,966.9, direct service costs 7,249.1 |
| Provincial gas tax | 91.6 | Provincial support, which is our correction to the City's record | The City's list of reserve draws and the budget book both name it | As a transfer, revenues and the surplus fall by 91.6, and the surplus is 1,807.8 |
| Dividend, probably from Toronto Hydro (in row 4978) | 88.0 | It is outside revenue | The variance report ties it to Toronto Hydro's earnings | If internal: revenues 12,962.4, surplus 1,811.4 |
| Development charges | 52.0 | A transfer | The City draws them from a reserve fund, and we count every such draw except the gas tax as a transfer | As revenue, revenues and the surplus rise by 52.0 |
| Planning Act money | 2.1 | A transfer | The same as for development charges | As revenue, revenues and the surplus rise by 2.1 |
| Withdrawals from reserves | 435.2 | Transfers | The money came in earlier | Some of the money may first have come from outside. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer) |
| Income Credits (row 13545) | −44.0 | It lowers grants and transfers | The City lists it as a negative expense | As revenue: revenues and expenses both rise by 44.0 |
| Payments from City agencies and boards (25 rows) | 29.0 | They lower the programs' costs | The largest payers serve the City's agencies and boards | If some payers are outside the City, revenues and expenses are too low by that part. Same surplus |
| Street furniture advertising (row 16738) | 29.0 | It is revenue from outside | The program's budget notes say that advertising pays for it | As a transfer: surplus 1,870.3 |
| Corporate fees (row 4970) | 19.2 | User fees | The City lists them there. Most is probably parking tag revenue | If they came from a reserve: surplus 1,880.2 |
| General financial expenses | 12.8 | Direct service costs | Probably insurance and claims, almost all the transit commission's | In another group, the total doesn't change |
| Five corporate amounts | 12.8 | They lower expenses | They are recoveries, or sit inside corporate expenses | As revenue: revenues and expenses both rise by 12.8 |
| Parking Authority dividend (row 4981) | 12.0 | It comes from earlier earnings | Council called it special, and no row pays it | As revenue: surplus 1,911.4 |
| Corporate sundry revenue (row 4983) | 10.5 | All other revenue | The City lists it as revenue | If it came from a reserve: surplus 1,888.9 |
| Contribution from current (row 217) | 10.3 | It lowers what goes to capital projects | The budget book sets revenue against capital from current | As revenue: surplus 1,909.7 |
| Payments labelled from and to "current" | 9.9 | They are charges between programs | Four of the ten rows match the City's 2019 arrangements | As listed: revenues 13,060.3, expenses 11,160.9, same surplus |
| Corporate costs labelled `Other Expenses` (row 4960) | 9.1 | They are a cost of raising revenue | They sit inside the corporate revenue program | As an expense: revenues and expenses both rise by 9.1 |
| Toronto Water's payment to the conservation authority | 5.3 | It is counted once | Both ends are in the detailed budget | Revenues and expenses both rise by 5.3 |
| Loan repayments from agencies (row 215) | 3.1 | They lower expenses | The label says that the City's agencies repay loans | As revenue: revenues and expenses both rise by 3.1 |
| Cover for the Parking Authority's deficit (row 14248) | 2.2 | It comes from earlier earnings | Council told the Authority to use them | As revenue: the surplus is 2.2 higher |
| Internal charges that don't cancel | 1.5 | We left the gap in the statement | It is in the City's budget | If both sides were equal, the surplus would be 1.5 lower |
| Exhibition Place's rent subsidy | 1.0 | It is the City's own money, set against Exhibition Place's costs | The 2020 notes say that the City pays the fair's rent | If it is outside money, revenues and expenses are both 1.0 too low |
| The rest of the gas tax row | 0.7 | It is a transfer from two sick pay funds | The amounts fit the reserve forecast | As revenue: the surplus is 0.7 higher |

**The street furniture money** is $29,016,942 of revenue labelled `Contrib - Other` (row 16738). The same activity puts $29,026,942 into reserve funds (row 16730), which is $10,000 more. The program's approved budget notes describe a "contribution to Public Realm Reserve Fund fully funded by advertising revenues from the Street Furniture Program" (PDF p. 10) and give $29.017 million (PDF p. 12). So the money comes from outside, and the City then saves it.

**Exhibition Place's rent subsidy** is described under [change 8](#exhibition-places-rent-subsidy).

## Weak points

**Most reserve draws don't say where the money came from.** Except for development charges and Planning Act money, their labels name no fund. With the City's list of corporate reserve draws, we could work out what three corporate rows hold:

| Row | $ millions | What it holds | Source |
|---|---:|---|---|
| 4948 | 153.4 | Insurance 70.3; employee and retiree benefits 50.4; sick leave 25.0; workers' compensation 7.7 | Staff report appendices, PDF p. 11 |
| 212 | 42.3 | Solid Waste debt 37.0; transit infrastructure 5.3 | Staff report appendices, PDF p. 11 |
| 4980, after the gas tax | 0.7 | Sick leave 0.5; police sick pay 0.2 | Staff report appendices, PDF p. 11 |

The amounts add up to each row, within a dollar. That the sick leave money is divided between two rows is an inference. All three rows stay transfers. By their names, these funds hold the City's own money.

**We haven't matched another $184.6 million** of the $435.2 million. It is in 107 rows of 34 programs. The labels name the fund for the other $54.1 million: development charges and Planning Act money.

**Draws from some restricted funds can't be matched to rows.** The reserve forecast shows money leaving several more funds for the operating budget. Their names suggest that they may hold money from outside the City, or money that can be used only for set purposes. No row in the detailed budget names any of them.

| Reserve fund in the forecast | Operating withdrawals in 2021, $ millions | PDF page |
|---|---:|---|
| Public Realm | 23.7 | 36 |
| Building Code Act Service Improvement | 12.2 | 8 |
| Tree Canopy | 7.9 | 35 |
| Ontario Works | 7.7 | 31 |
| Development Application Review | 7.6 | 37 |
| National Child Benefit Support | 7.1 | 8 and 9 |
| Vehicle for Hire | 6.2 | 29 |
| Capital Revolving Fund - Affordable Housing | 4.8 | 33 |
| **Total** | **77.2** | |

Figures may not add exactly because of rounding. All of this is in the transfers, and by [our rule for money from reserves](#money-from-reserves-is-a-transfer) it stays there, whether or not some of the money first came from outside the City. The table shows what the withdrawals are for. The forecast also shows the Public Realm fund receiving $29.0 million from Transportation Services' operating budget in the same year (PDF p. 36), which is the advertising money that we count as revenue. These eight are the largest that we found, and the list isn't complete.

**Some documents came before the approved budget.** The staff report, its appendices, the reserve forecast and the briefing notes show what City staff recommended. The approved amounts may differ. For the corporate reserve draws they don't seem to: the list's withdrawals total $320,386,548, and the four rows that hold them in the approved detailed budget total $320,386,547.80. The budget book, the detailed budget and the budget notes for the programs are the approved versions.

**Some reserves work like ordinary costs.** Of the money going into reserves, $149.0 million is for insurance, vehicles and equipment, and sick leave. We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $1,750.4 million.

**The payments from City agencies and boards may include some outside money.** We set all $29.0 million against the programs' costs, though the files don't name the payers. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

**The City may be paying some property tax to itself.** City programs budget $51.7 million for property tax and payments in lieu of it, in 20 rows. Some of that probably comes back to the City as tax revenue, which would count it twice. The 2021 financial report says that the Parking Authority paid the City $21 million of property tax in 2021 (PDF p. 24). Its budget for realty taxes is $23.3 million (row 14238). Some of the rest may go to landlords or the province instead. Removing the internal part would lower revenues and expenses equally.

**Toronto Community Housing is only partly here.** The City owns the corporation, but we treat it as an outside organization, because its own accounts aren't in the detailed budget. The budget book lists the City's yearly subsidy to it, $251.0 million, on a line of its own (PDF p. 102). No row of the detailed budget names it. But the expenses of the Housing Secretariat and of Shelter, Support & Housing Administration are $1,227.8 million together. That equals the book's amounts for those two programs plus the subsidy. So the subsidy is inside those programs' rows.

**Some tax rebates are counted as expenses.** The detailed budget has $45.6 million in grants to developers, based on the added property tax from their projects (row 4945, `TIEGs`). The budget book gives the same amount. It also lists $11.6 million in rebates to registered charities and $2.0 million in heritage property rebates (PDF p. 101), which no row names. We subtract waste fee rebates from revenue, so you could argue for treating these the same way. That would lower revenues and expenses equally. We keep the developer grants as an expense, because they go to outside parties and the City budgets them as a cost.

**The City's file has 3,689 filler rows.** They have no program, no labels and an amount of zero. We left them out, and every other row is kept. The totals don't change.

**Don't compare this page with another year's page line by line.** Three things get in the way:

- **The expected COVID-19 support has a line of its own** here and on the 2022 and 2023 pages. The 2024 to 2026 pages don't have it.
- **The interest share of debt charges** comes from a different source in each year.
- **The City changes its labels and its programs.** The labels quoted on this page are written as the City wrote them in 2021. Many are spelled differently in other years.

A comparison needs its own checking, which hasn't been done.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as the yearly charge for wear on buildings and equipment. Don't compare it with the City's audited financial statements.

## Who has checked it

**No separate person has checked it.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the rules for 2021. The method is the one used for the [2026](2026-budget-restated.md), [2025](2025-budget-restated.md), [2024](2024-budget-restated.md), [2023](2023-budget-restated.md) and [2022](2022-budget-restated.md) statements.

**Three separate Claude sessions reviewed the changes since revision 3,** on 2026-12-29. Another session had made them, following Henrik Bechmann's decisions. The first worked out every line of the statement again from the City's detailed budget, with its own code, and found no wrong figure in it. The second read the changed lines of this page and of the new spreadsheet, and searched the rest for words that the changes had made untrue. It found that we gave no source for our main reason, the budget's "cash basis". When we looked for one, we found that the City's budget counts money from reserves as revenue. So the page now says that our rule is our own choice. It also found a sentence that said too much about money for capital projects. The third read the lines that we changed after that, and found reasons that went further than their evidence. We fixed all of these. No separate session has read the last fixes.

**A separate Claude session reviewed the changes of wording since revision 3,** on 2026-12-27. Another session had made them the same day, with Henrik Bechmann's approval of the wording. The review read the changed lines only, not the rest of the page. It found that the list of changes named the wrong section for one of them, and smaller points of wording. Those are fixed.

**A separate Claude session reviewed the change since revision 2,** on 2026-12-21. Another session had made it the same day, following Henrik Bechmann's decision. It changes a name and some notes, but no figure. The review compared revision 3 of the spreadsheet with revision 2, and every number was the same. It also found the amount of the special levies in the City's budget book.

**A separate Claude session reviewed revision 2, which has the changes since revision 1,** on 2026-12-20, together with the changes to the other seven years. Another session had made them the same day, following Henrik Bechmann's decisions. The review worked out every total again from the City's detailed budget, and all of them matched, on this page's statement and in revision 2 of the spreadsheet. It found two problems on this page. One what-if still used an old total. And one sentence near the top, on all eight pages, said that every change lowers revenues and expenses, though the changes in wording don't. We corrected these after the review, on the same day. Another Claude session read those corrections on 2026-12-28, in an audit of all this work, and found them right.

The reviews described below came before these changes.

**Claude's own checks, on 2026-12-20:**

- The statement's totals match ones that another Claude session worked out with separate code, before this version was built.
- A script compared the figures and quotes on this page with our data files, the City's detailed budget and the PDF pages cited. The ones that it couldn't test were checked separately.
- Each link under [Sources](#sources) to a PDF on the City's website was tested. Each one returned a file of the same size as our copy.
- The link to the Council agenda item couldn't be tested by a script, because that website refuses automated requests. Henrik Bechmann opened it later the same day, and it leads to the right item.
- The links that download the detailed budgets weren't followed. We checked instead that each file is in this project's public repository at the linked address.

These aren't a review. The same assistant did the work and the checking, so it could have made the same mistake in both.

**A separate Claude session then reviewed the 2021 figures and this page, also on 2026-12-20.**

- It worked out the statement again from the City's original detailed budget, with its own code. Every line matched to the cent.
- It found each of the City's 17,127 rows with labels in our file once, and an amount of zero in each of the 3,689 filler rows. It found no dropped rows or double counting that this page doesn't mention.
- It found that the rules had been applied as approved.
- It compared the figures, row numbers and row counts on this page with the detailed budgets, and they matched. It found the quotes and main figures from City documents on the PDF pages cited, except for one sentence, listed below.
- It tested the script with 21 wrong inputs, and the script stopped each time without writing anything. One more test, with another check switched off, showed that the check on the filler rows works.
- It didn't judge whether each rule was the right choice. It also didn't check the download links for the detailed budgets, whether our copies of the City's files still match its website, the hidden sheets of the detailed budget, or most of the reasons and sources that only the mapping files give.

**That review led to changes on this page, but not to any figure in the statement.** They were made later the same day, and another Claude session checked them:

- the history of the [Parking Authority's dividend](#4-two-parking-authority-amounts-from-earlier-earnings). This page said that the staff's budget had $8 million of it. The staff's budget had none
- where the $19.0 million gap is in the [variance report's table](#where-the-money-comes-from) on COVID-19 support
- this account of the review

**The same session reviewed the [2021 spreadsheet](https://docs.google.com/spreadsheets/d/1um2TisKeVjcoTNUE5NEfuUIlGs54utF1qa44w78jXic/edit).** It worked out the totals again from the spreadsheet's rows, and all 17,127 City rows matched the detailed budget. It found no wrong figure. Two notes were then reworded before the spreadsheet was published: one on debt charges, and one on general financial expenses. A comparison of every cell showed that nothing else had changed, apart from the time it was made.

## Check it yourself

1. Open the City's detailed budget, `data/summary by category/source/2021.approved-operating-budget-summary-2021.xlsx`. Add up the amount column on the `2021` sheet, without the heading. You should get 0.00. The City lists revenues as negative numbers.
2. Open [2021.normalized-budget.csv](../output/2021.normalized-budget.csv). It has the City's 17,127 rows with labels, each with its original row number, followed by the 6 rows we added, marked `journal`. The City's sheet also has 3,689 filler rows, which we left out.
3. Add up its `amount` column. You should get 0.00 again.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2021.classification.csv](../mappings/2021.classification.csv). The added rows are explained in [2021.journal-entries.csv](../mappings/2021.journal-entries.csv).
5. Filter on `group` and add up `amount` to check any line in the tables of revenues and expenses. The rule for each row is in `group_rule_id`, and explained in [2021.groups.csv](../mappings/2021.groups.csv).
6. Disagree with a choice? Change `adj_type` or `group` for those rows and add up the totals again.

In [2021.statement.csv](../output/2021.statement.csv), a line with a `group` is part of the line above it that has none. "Net reserves" is a subtotal. Don't add either a second time.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the contents of the file change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2021`. The script stops without writing anything if a row is missing, repeated or different from the City's, if a filler row holds any money, if a rule matches other rows than the ones approved, if an approval is missing, or if any total differs from the approved one. The [2026 page](2026-budget-restated.md#check-it-yourself) has the full list of checks. They are the same for every year, except the one for filler rows, which only 2021 has.

**Names we added are marked.** `(added)` means that the name is ours. [2021.added-labels.csv](../mappings/2021.added-labels.csv) lists every approved name.

These checks catch accidental changes. They can't tell you whether an approved rule was a good decision.

## Sources

The detailed budget is in this repository. The PDFs aren't, so the links go to the City's website, and the file names are the ones we use. Page numbers on this page are PDF page numbers, which can differ from the numbers printed on the pages.

- City of Toronto, approved operating budget summary, 2021 (the detailed budget): [2021.approved-operating-budget-summary-2021.xlsx](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2021.approved-operating-budget-summary-2021.xlsx). The link downloads the file, about 1.7 MB.
- City of Toronto, [2021 Budget Summary](https://www.toronto.ca/ext/digital_comm/pdfs/finance/2021-budget-public-book.pdf) (the budget book): `2021-budget-public-book.pdf`
- City of Toronto, [2025 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2026/08/8df0-2025-CoT-Annual-Financial-Report.pdf), on how the audited statements count money held for a set purpose: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City of Toronto, [2021 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2022/08/8f03-City-of-Toronto-YE-2021-AFR-08-15-2022.pdf), for the debt split, development charges and the Parking Authority's property tax: `2021.8f03-City-of-Toronto-YE-2021-AFR-08-15-2022.pdf`
- City of Toronto, [Operating Variance Report for the year ended December 31, 2021](https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-228258.pdf), on the COVID-19 support that the City received and the dividend: `2021.Operating Variance Report Year Ended December 31.backgroundfile-228258.pdf`
- City Council agenda item [2021.EX21.2](https://secure.toronto.ca/council/agenda-item.do?item=2021.EX21.2), the 2021 budget decision: `2021.Budget.Agenda Item History - 2021.EX21.2.pdf`. This link opens a web page. Our copy is a PDF printed from it, so the page numbers apply only to our copy.
- City of Toronto, [staff report on the tax-supported 2021 budget](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163794.pdf) (the staff report): `2021.Staff Report Tax Supported Budget.backgroundfile-163794.pdf`
- City of Toronto, [staff report appendices](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163792.pdf), with the City's list of corporate reserve draws: `2021.Staff Report Appendices.backgroundfile-163792.pdf`
- City of Toronto, [Reserves and Reserve Funds Balance Forecast](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163787.pdf), published with the proposed 2021 budget (the reserve forecast): `2021.Reserves and Reserve Funds Balance Forecast.backgroundfile-163787.pdf`
- City of Toronto, [2021 Briefing Note 45, Continued COVID-19 Support Funding](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163859.pdf): `2021.Briefing Note 45 Continued COVID-19 Support Funding.backgroundfile-163859.pdf`
- City of Toronto, [2021 Briefing Note 27, COVID-19 Budget Implications Shelter](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163847.pdf): `2021.Briefing Note 27 COVID-19 Budget Implications Shelter.backgroundfile-163847.pdf`
- City of Toronto, [2021 Briefing Note 2, Parking Tags Enforcement and Operations](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-163769.pdf): `2021.Briefing Note 2 Parking Tags Enforcement and Operations.backgroundfile-163769.pdf`
- City of Toronto, [approved 2021 budget notes for Solid Waste Management Services](https://www.toronto.ca/wp-content/uploads/2021/04/96e1-SWM-2021-Public-Book.pdf), on its charges from other divisions: `2021.Solid Waste Management Services.96e1-SWM-2021-Public-Book.pdf`
- City of Toronto, [approved 2021 budget notes for Transportation Services](https://www.toronto.ca/wp-content/uploads/2021/04/9031-TP-2021-Public-Book.pdf), on street furniture revenue: `2021.Transportation Services.9031-TP-2021-Public-Book.pdf`
- City of Toronto, [approved 2021 budget notes for the Toronto Parking Authority](https://www.toronto.ca/wp-content/uploads/2021/04/8f03-TPA-2021-Public-Book.pdf), on its deficit: `2021.Toronto Parking Authority.8f03-TPA-2021-Public-Book.pdf`
- City of Toronto, [approved 2021 budget notes for the Toronto and Region Conservation Authority](https://www.toronto.ca/wp-content/uploads/2021/04/9898-TRCA-2021-Public-Book.pdf): `2021.Toronto and Region Conservation Authority.9898-TRCA-2021-Public-Book.pdf`
- City of Toronto, [approved 2021 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2021/04/9119-EXPL-2021-Public-Book-.pdf), on how the City counts the matching amounts: `2021.Exhibition Place.9119-EXPL-2021-Public-Book-.pdf`
- City of Toronto, [approved 2020 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2020/04/97c6-EP-2020-Public-Book-V1.pdf), on the Royal Agricultural Winter Fair: `2020.Exhibition Place.97c6-EP-2020-Public-Book-V1.pdf`
- City of Toronto, [approved 2020 budget notes for Fleet Services](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), on whom it serves: `2020.Fleet Services.9772-2020-Public-Book-Fleet-V1.pdf`
- City of Toronto, [approved 2020 budget notes for CreateTO](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), on whom it serves and how it is paid for: `2020.CreateTO.9791-2020-Public-Book-CreateTO-V1.pdf`
- City of Toronto, [2020 Budget Summary](https://www.toronto.ca/wp-content/uploads/2020/08/8de8-2020-city-of-toronto-budget-public-book.pdf), on federal gas tax money: `2020.8de8-2020-city-of-toronto-budget-public-book.pdf`
- City of Toronto, [2026 Budget Summary](https://www.toronto.ca/wp-content/uploads/2026/05/8f04-2026-City-of-Toronto-Budget-Summary.pdf), on Planning Act money: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [approved 2021 budget notes for Toronto Employment and Social Services](https://www.toronto.ca/wp-content/uploads/2021/04/8e83-2021-Public-Book-TESS-V1.pdf), which we searched for income credits: `2021.Toronto Employment and Social Services.8e83-2021-Public-Book-TESS-V1.pdf`
- City of Toronto, [2019 briefing note on contributions to and withdrawals from reserves](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Contributions to and Withdrawals from Reserves.backgroundfile-129912.pdf`
- City of Toronto, [2019 forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Appendices Reserves and Reserve Funds Balance Forecast.backgroundfile-129960.pdf`
- City of Toronto, [corporate reserve contributions and withdrawals for 2024](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), on the Capital Financing Reserve: `2024.Appendix 3 Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-242118.pdf`
- City of Toronto, approved operating budget summaries for other years, for the shelter labels, the payments between programs and the transit commission's insurance: [2019](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2019.OperatingBudget.xlsx), [2020](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2020.OperatingBudget.xlsx), [2022](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2022.approved-operating-budget-summary-2022.xlsx) and [2025](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2025.approved-operating-budget-summary-2025.xlsx). Each link downloads a file.
