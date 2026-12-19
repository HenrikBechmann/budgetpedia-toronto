# Toronto's 2026 operating budget, restated

This page explains every change made to the City of Toronto's published 2026 operating budget to turn it into something like an ordinary income statement. It also gives the evidence for each change and the weak points. It is written so that you can check it, not just trust it.

**These are restated figures, not the City's.** The City's own rows are kept unchanged beside them. They are approved budgets, not actual spending.

## The result

| 2026, $ millions | City's spreadsheet | Restated |
|---|---:|---:|
| Revenues | 19,322.5 | 16,980.2 |
| Expenses | 18,143.5 | 15,732.3 |
| **Revenues less expenses** | **1,179.0** | **1,247.9** |
| Net internal transfers | not shown | 1,247.9 |
| **Balance** | **1,179.0** | **0.0** |

**The $1,247.9 million is not spare cash.** All of it is already assigned. It goes to infrastructure ($1,120.9 million) and to repaying debt ($590.4 million). Those come to more than the surplus, so the City also takes $463.5 million more out of its reserves than it puts in.

**About the signs.** This page shows revenues and surpluses as positive numbers. The City's spreadsheet and our data files list revenues as negative numbers and expenses as positive ones. In [2026.statement.csv](../output/2026.statement.csv), the surplus is therefore −1,247,865,789.73.

## Why restate it

The City's spreadsheet is a cash plan. It lists money moving between the City's own accounts alongside money from outside. Three things follow:

1. **It doesn't balance.** Revenues exceed expenses by $1,179.0 million, although the City's budget is balanced.
2. **It counts some money twice.** When one division charges another, the same dollars appear as a cost in one, then again as revenue in the other.
3. **It treats savings as spending and withdrawals as income.** Money put into reserves is listed as an expense. Money taken out is listed as revenue.

## What was changed

### 1. The missing $1,179.0 million

The whole gap is in three programs that are funded by fees. The spreadsheet shows their surpluses, but not where the money goes. We added it.

| Program | Added, $ | Where it goes |
|---|---:|---|
| Toronto Water | 1,111,721,822 | Its capital projects |
| Solid Waste | 6,153,341 | Its capital projects |
| Toronto Parking Authority | 61,127,150 | $59,448,150 to the City as a dividend, and $1,679,000 to its capital projects |

**Evidence:** the City's budget book lists the same three amounts, and says in its notes that they are capital contributions and, for Parking, a dividend plus capital (PDF p. 263).

### 2. Debt payments split in two

The spreadsheet has one line for debt charges, $1,018.0 million. Interest is a cost. Repaying what was borrowed is not, because it reduces what the City owes. We split the line into $427.6 million of interest and $590.4 million of principal.

**This split is an estimate.** See "Weak points" below.

### 3. Money moved between the City's own accounts

These amounts are now shown as internal transfers, not as revenue or expenses.

| $ millions | Amount |
|---|---:|
| Into reserves | 1,214.3 |
| Into capital projects, including the three surpluses above | 1,120.9 |
| Debt principal | 590.4 |
| Taken out of reserves | −1,677.8 |
| **Net** | **1,247.9** |

The Parking dividend doesn't appear because it is paid by one part of the City and received by another, so it cancels out.

Not all of the $1,214.3 million going into reserves is savings. It includes:

- **$458.8 million from special property tax levies** for transit and housing projects.
- **$156.9 million for capital projects**, which the City calls "capital from current". The spreadsheet labels it as a contribution to reserve funds, but the budget book lists the same amount as capital (PDF p. 265). So more goes to capital than the $1,120.9 million line suggests.

### 4. Provincial gas tax counted as provincial money

Each year the province gives the City a share of its gas tax. The spreadsheet has no line for it. We took $91.6 million out of the money drawn from reserves and counted it as revenue from the province. This raises the surplus by $91.6 million.

**Evidence:**

- The budget book lists $91.6 million of "Provincial Revenue" among the City's corporate revenues (PDF p. 267). It says that provincial gas tax is counted with provincial subsidies (p. 269, note 1).
- Leaving out the three fee-funded programs, the spreadsheet shows $91.6 million less than the book in provincial subsidies, and $91.6 million more in money drawn from reserves.
- The City's 2019 spreadsheet has a separate reserve line of exactly $91,600,000 in the same place (row 15951).

We had to infer which 2026 line contains the money. See "Weak points" below.

### 5. Development charges counted as revenue

Developers pay the City these charges to help pay for the infrastructure that growth needs. The City holds the money in a reserve fund until it is used. The spreadsheet lists $53.7 million of it as money drawn from reserves. We count it as revenue, for the same reason as the gas tax: it comes from outside the City and only passes through a reserve fund. This raises the surplus by $53.7 million.

**Evidence:**

- Seven rows are labelled `Cont Frm Dev Chg Rf`, a contribution from the development charge reserve fund (rows 108, 3986, 4050, 6050, 6188, 14657 and 15261). The largest is $45.9 million.
- The City's 2025 financial report says that these charges are imposed on development projects, and that contributions from developers are recorded as deferred revenue until the City provides the service (PDF pp. 46 and 49).

This is our judgement. The budget book counts these amounts as money drawn from reserves.

### 6. Recoveries, rebates and other offsets

These now reduce the related cost or revenue instead of being counted separately. Each one lowers revenues and expenses by the same amount, so **none of them affects the $1,247.9 million.**

| $ millions | Amount |
|---|---:|
| Charges between City divisions | 322.6 |
| Costs recovered from others, and supplier discounts | 112.6 |
| Toronto Water's payment to the conservation authority | 6.0 |
| Waste fee rebates and refunds | 75.9 |
| Property tax billed but not expected to be collected | 33.3 |
| Hotel tax passed on | 34.5 |
| Costs of collecting taxes and earning investment income | 17.0 |
| Fees listed among corporate expenses | 3.1 |

**The conservation authority payment was counted twice.** Toronto Water pays $6,033,616.74 (row 15253), and the Toronto and Region Conservation Authority records $6,033,616.76 as revenue (row 12110). The authority's [2026 budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261780.pdf) say that the $6.034 million comes from Toronto Water (PDF p. 9). The authority isn't a City agency, but the City's funding for it is a program in the spreadsheet, so Water's share was listed in both places. We now count it once, as Water's expense.

The last three lines of the table come from the City's corporate accounts, where some costs are listed among revenues and some fees among expenses. The budget book's tables show the same pattern (PDF pp. 265 and 267).

- **Hotel tax passed on.** The City budgets $143.1 million in hotel tax and transfers $34.5 million of it. We count only what is left as revenue. The files don't say who receives the transfer.
- **Costs of collecting taxes and earning investment income.** These are items such as online service fees, audit and legal costs. The book sets them against investment income, the land transfer tax and similar revenue, so they lower revenue here.
- **Fees listed among corporate expenses.** These lower expenses here. The files don't say what they are for.

One corporate item stays in revenue: $6.3 million labelled "Tax Levy" that the City lists beside its tax write-offs (row 6054). The write-offs there are $31,532,841.62. Subtract the levy, $6,257,841.62, and exactly $25,275,000.00 is left. The matching cents suggest that the levy pays for part of the write-offs, so we keep both with tax revenue. That is our inference; the files don't say so.

### What we left as the City shows it: staff costs charged to capital projects

Some staff work on building projects that are paid for from the separate capital budget. The City's spreadsheet already subtracts $337.5 million for this from expenses, in 167 rows whose labels start with `Contra-Cap`. The budget book says that staff positions for capital projects are in the operating budget "with full recovery from capital projects" (PDF p. 250).

- **Why we kept it:** this page aims to show the cost of running the City. Time spent on building projects isn't part of that.
- **The case against:** we show money going *to* capital projects as an internal transfer, so you could expect money coming *from* them to be shown the same way. Expenses would then be $337.5 million higher and the surplus $337.5 million lower, at $910.3 million. The files also don't show that every one of these rows pays for capital work.

### From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| City's spreadsheet | 19,322.5 | 18,143.5 |
| Reserves, leaving provincial gas tax and development charges in revenues | −1,677.8 | −1,214.3 |
| Contributions to capital already in the spreadsheet | | −1.3 |
| Parking dividend | −59.4 | |
| Debt principal | | −590.4 |
| Charges between divisions | −322.6 | −322.6 |
| Recoveries and supplier discounts | −112.6 | −112.6 |
| Toronto Water's payment to the conservation authority | −6.0 | −6.0 |
| Rebates, refunds and uncollected tax | −109.1 | −109.1 |
| Corporate costs and fees listed on the opposite side | −54.7 | −54.7 |
| **Restated** | **16,980.2** | **15,732.3** |

Figures may not add exactly because of rounding. The exact version, with a reason and source for every step, is in [2026.reconciliation.csv](../output/2026.reconciliation.csv).

## How it compares with the City's budget book

The budget book is a separate City document. These figures agree to the nearest thousand dollars:

| $ thousands | Spreadsheet | Budget book | PDF page |
|---|---:|---:|---|
| Total budget | 19,322,455 | 18,863,701 + 458,754 in special levies, which the book's table leaves out | 269, 263 |
| Water surplus | 1,111,722 | 1,111,722 | 263 |
| Solid Waste surplus | 6,153 | 6,153 | 263 |
| Parking surplus | 61,127 | 61,127 | 263 |
| Debt charges, after money drawn from reserves | 718,067 | 718,067 | 263 |
| Federal funding | 1,261,811 | 1,261,811 | 269 |
| Provincial funding: 3,131,961 in subsidies, plus 91,600 in gas tax | 3,223,561 | 3,223,561 | 269 |
| Drawn from reserves: 1,677,788 as restated, plus 53,511 in development charges | 1,731,299 | 1,731,299 | 269 |

The last three lines leave out the three fee-funded programs, as the book does. The last two agree only after the gas tax is moved. The reserve line also needs the development charges added back, because the book counts them as money drawn from reserves and we count them as revenue.

The first line of the table matters most. The book's total matches the spreadsheet's revenues, not its expenses, which supports the view that the spreadsheet leaves out $1,179.0 million on the expense side.

## Weak points

**The debt split is an estimate.** The 58% principal and 42% interest come from the payment schedule in the City's 2025 financial report (PDF p. 58): $671 million and $483 million for 2026. That schedule adds up to $1,154 million, not $1,018.0 million, and it includes debt such as Toronto Community Housing's. We used only its ratio. At 50/50, the surplus would be $1,166.4 million instead of $1,247.9 million.

The budget book has a chart of the City's own debt payments (PDF p. 88, Figure 1a). Reading it by eye, 2026 is about $425 million in interest and $535 million in payments toward principal, or about 44% interest. At 44%, the surplus would be about $20 million lower. Chart readings are approximate, and the chart covers only debt that existed at the end of 2025, so we use it as a cross-check.

**Some reserves work like ordinary costs.** Of the money going into reserves, $209.7 million is for insurance, vehicles and sick leave. We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $1,038.2 million.

**We inferred where the gas tax is.** No line in the 2026 spreadsheet shows it. We took it from row 6070, because that row has the same kind of label as the separate line in earlier years. It could be in row 6071 instead. Both rows are money drawn from reserves, so the totals are the same either way.

**We can't see who pays some recoveries.** The spreadsheet labels $92.0 million as "Other Recoveries" without naming the payer. Some, such as $14.6 million at Exhibition Place, may be ordinary income. That would raise revenues and expenses equally. Exhibition Place's [budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261777.pdf) mention wages recovered from events, but give no figure that matches this row (PDF pp. 9 to 11).

**We can't fully see who pays some contributions.** The spreadsheet labels $74.0 million as "Contrib - Other" without naming the payer, not counting the conservation authority's $6.0 million. We count it as revenue. Two amounts make up most of it, and the City's budget notes say something about each:

- **$39.1 million in Transportation Services (row 17663).** The same service puts exactly the same amount, $39,084,220, into a reserve (row 17632). The [budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261731.pdf) show that amount going into the Public Realm Reserve Fund (PDF p. 33). They link that fund's income to street furniture revenue, with the last payment under the agreement due in 2026 (p. 13). That suggests outside money, but the notes don't name the payer or mention this row.
- **$32.2 million for the FIFA World Cup (row 683).** The [budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261682.pdf) include it in "Sundry and Other Revenue" without naming a payer (PDF p. 17). They mention a first corporate "Host City Supporter" agreement (p. 7), but don't link it to this amount.

If either amount turned out to come from one of the City's own reserves, the surplus would be lower by that amount. If another City program paid it, revenues and expenses would fall equally and the surplus wouldn't change.

**We can't tell what one $25.0 million transfer is for.** The spreadsheet labels it as a transfer to local boards and agencies (row 6069). The budget book lists it under Dividend Income (PDF p. 265). The recipient isn't named, and the 2025 and 2026 budget books and council agenda items don't explain it. We count it as an expense.

**Some internal payments may remain.** We still count $34.4 million from City boards and the Parking Authority as revenue, because we couldn't tell how much of it is internal. The largest amount is the whole $16.3 million budget of CreateTO, the City's real estate agency. Its [budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261791.pdf) show $9.5 million for advisory and operations management and $6.8 million for managing the Port Lands (PDF p. 13). They say that some of its revenue is recovered from City capital projects (p. 10).

**The City may be paying some property tax to itself.** City programs budget $52.9 million for property tax and payments in lieu of it, in 27 rows. Much of that probably comes back to the City as tax revenue, which would count it twice. Some may go to landlords or the province. Removing it would lower revenues and expenses equally.

**Some tax rebates are counted as expenses.** The budget book lists $49.8 million of them (PDF p. 265): $41.3 million in grants to developers based on the added property tax from their projects (TIEGs), $7.2 million in tax increment funding and $1.3 million in heritage property rebates. The spreadsheet has a row only for the TIEGs (row 6047). We couldn't find rows that match the other two. We subtract waste fee rebates from revenue, so you could argue for treating these the same way. That would lower revenues and expenses equally. It hasn't been decided.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as depreciation. Don't compare it with the City's audited financial statements.

**No separate person has checked it.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the changes. Separate Claude sessions have reviewed it twice against the City's original spreadsheet, and both matched the totals to the cent. The first review found the gas tax problem described above. The second found the double-counted conservation authority payment, the development charges, and errors and gaps on this page. The changes made after the second review haven't been reviewed yet. They are the development charges, the conservation authority payment, new checks in the script and the matching parts of this page.

## Check it yourself

1. Open the City's spreadsheet, `data/summary by category/source/2026.approved-operating-budget-summary-2026.xlsx`. Add up the amount column on the `Open Data` sheet, without the heading. You should get −1,179,002,313.35. The City lists revenues as negative numbers.
2. Open [2026.normalized-budget.csv](../output/2026.normalized-budget.csv). It has the City's 18,034 rows, each with its original row number, followed by the 10 rows we added, marked `journal`.
3. Add up its `amount` column. You should get −0.24. The 24 cents is rounding in the City's file.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2026.classification.csv](../mappings/2026.classification.csv). The added rows are explained in [2026.journal-entries.csv](../mappings/2026.journal-entries.csv).
5. Disagree with a choice? Change `adj_type` for those rows and add up the totals again.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the figures or the rules behind them change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2026`. It stops without writing anything if:

- any row differs from the City's spreadsheet, is missing or is repeated
- a rule matches a different number of rows, or a different total, than the one approved
- an added row has the wrong year, or labels that the City doesn't use and that aren't marked `(added)`
- a line that we split doesn't match the City's row, or is split twice
- the result doesn't balance
- any line of the result differs from [2026.expected-totals.csv](../mappings/2026.expected-totals.csv), the totals expected from the approved rules

These checks catch accidental changes. They can't tell you whether an approved rule was a good decision.

## Sources

- City of Toronto, approved operating budget summary, 2026 (spreadsheet)
- City of Toronto, 2026 Budget Summary: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, 2025 Annual Financial Report: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City Council agenda item 2026.MPB38.1, on the special levies (PDF p. 25)
- City of Toronto, 2026 budget notes, linked from that agenda item: [Transportation Services](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261731.pdf), [City Manager Services](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261682.pdf), [CreateTO](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261791.pdf), [Exhibition Place](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261777.pdf), and [Toronto and Region Conservation Authority](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261780.pdf)
