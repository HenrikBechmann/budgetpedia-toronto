# Toronto's 2019 operating budget: a pro forma normalized statement

This page takes the budget that the City of Toronto approved for 2019 and sets it out as an ordinary income statement: money in, money out, and the difference. We call that **normalized**. We also call it **pro forma**, because it is our version and parts of it are estimated. The City didn't produce it.

Every change is listed here with its evidence, and so are the weak points, so that you can check the result for yourself.

- **The figures are in data files.** The statement is [2019.statement.csv](../output/2019.statement.csv), and every row behind it is in [2019.normalized-budget.csv](../output/2019.normalized-budget.csv).
- **There is a formatted spreadsheet of this statement,** revision 4, to read online as a [Google Sheet](https://docs.google.com/spreadsheets/d/1w891CKuG7R3eqilYRY0r3gpYeMK7Wy2ILVKegjY2IHs/edit) or download as an [.ods file](https://drive.google.com/file/d/1LrBNMu6S6nPixirFhnDu0ovYWK-eW7MU/view). It has the statement, every change and every row, and a list of the rules we applied. Three earlier versions are still available: revision 3, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1cEGZ8ei3k27Z18YDLvXVfdyZm-Ea1KU2xey8XT-EdgQ/edit) or an [.ods file](https://drive.google.com/file/d/1co3oWEBeZIqJLOFizq3O6BrVBfJiVGnJ/view), revision 2, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1bz4EQ5SiZhei6VoE8qwqAin1rQiG_815_FbZuQr7CL4/edit) or an [.ods file](https://drive.google.com/file/d/17pY29mhZwBv0WcLmnDNdxYL9-tPSVNLW/view), and revision 1, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1Qn6X_vjKb1RttSkGzWPsw_rAzjb-3RfGNgBn5IDM4ek/edit) or an [.ods file](https://drive.google.com/file/d/1_TjkTSMbQEYlb_Nu3Of9g1tvvAMudKqw/view). None of them has the [changes since revision 3](#changes-since-revision-3). Revisions 1 and 2 also don't have the [change since revision 2](#changes-since-revision-2), and revision 1 doesn't have the [changes since revision 1](#changes-since-revision-1).
- **Who made it:** Budgetpedia (Henrik Bechmann). It is a draft, prepared with an AI assistant. Separate Claude sessions reviewed the figures and this page, but no separate person has. See [who has checked it](#who-has-checked-it).
- **Statement base: City of Toronto budgets.** The figures are the City's approved plans for the year. They aren't actual results, and they don't come from its audited financial statements.
- **The dollars are nominal.** They are 2019 dollars, not adjusted for inflation.
- **The City's own figures are kept.** Our data file has every row of the City's detailed budget, unchanged, beside our version. On this page, "detailed budget" means the spreadsheet that the City publishes with its approved operating budget.

## Changes since revision 3

These changes were made in all eight years from 2019 to 2026. The first group, made on 2026-12-29, changes some figures. The second, made on 2026-12-27, changes only words.

**The operating surplus is $46.0 million lower: $1,645.9 million, not $1,691.9 million.** Development charges ($45.6 million) and Planning Act money ($0.5 million) that the City takes out of reserve funds no longer count as revenue. The other changes below don't affect it.

- **Money from reserves is now a transfer, with one exception.** The City's budget counts it as revenue. We don't, because it came in earlier. A [new section](#money-from-reserves-is-a-transfer) explains this, and why the City's audited statements differ. If development charges and Planning Act money still counted, the surplus would be $1,691.9 million.
- **The exception is the [provincial gas tax](#4-provincial-gas-tax-counted-as-provincial-money), $91.6 million, which stays in revenue.** The page now says that this is our correction to the City's record, that it is the provincial tax and not the federal one, and that the City's own books count it in two ways.
- **Most money for capital projects is now under "To capital", even where the City labels it as a contribution to reserves.** This moves the special property tax levies ($84.6 million), what Toronto Water and Solid Waste save for capital projects ($887.5 million) and $1.0 million for childcare buildings. The City labels them as contributions to reserve funds, and we showed them that way too. Its documents say that the money is for capital projects. Some stays under reserves, where the City's label puts it, because we change the City's labels as little as we can. The largest amounts are for the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve.
- **So "Net reserves" is now −$48.9 million. It was $970.3 million.** Part of the change is the development charges and Planning Act money. This doesn't mean that the City's reserves shrink by that amount. See [the note on this line](#money-moved-between-the-citys-own-accounts).
- **The reserve and capital lines can now be compared much more closely across the eight years.** The page used to warn against that, and gave a second version of the two lines. We took both out.
- **Toronto Community Housing's subsidy, $243.4 million, is in the budget of Shelter, Support & Housing Administration.** The page said that we hadn't checked where it was.
- **The table of open items** no longer says that it has every large item.

**The changes of wording:**

- **Planning Act money is now described as paid by property owners.** The page said "property owners, mostly developers". Where the City's budget books describe this money, the ones for 2019 to 2025 say "property owners", and the 2026 book says "Property Developers". "Mostly" was our word, not the City's.
- **Under [Why bother?](#why-bother), "income or spending" is now "revenue or expenses",** because the figures are budgets, not spending.

**The spreadsheet:** revision 4 has all of these changes. Revision 3 has the old words and figures.

## Changes since revision 2

This change was made on 2026-12-21, in all eight years from 2019 to 2026. No figure changed.

- **The line "Property tax" is now called "Property tax and special levies",** and its note gives the amount of the levies, $84.6 million. They were always in this line. At that time we showed the same money going into reserves. It is now under "To capital". See [money moved between the City's own accounts](#money-moved-between-the-citys-own-accounts).
- **The spreadsheet:** revision 3 has the same change. Revision 2 has the old name and the same figures.

## Changes since revision 1

These changes were made on 2026-12-20, in all eight years from 2019 to 2026. None of them changes the operating surplus. The changes in how money is counted lower revenues and expenses by the same amount.

- **Exhibition Place's $969,110 rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and outsourcing,** because the City pays itself. Revenues and expenses are each $1.0 million lower. See [the Exhibition Place pair](#exhibition-places-rent-subsidy).
- **Payments from City agencies and boards to City programs, and transfers from the Parking Authority to City programs, are now offsets against the programs' costs:** $34.3 million, in 34 rows. Revenues and expenses are each $34.3 million lower. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).
- **Wording:**
  - Planning Act money is now described as paid by property owners, mostly developers, as the budget book says.
  - The note on the corporate fees row gives the figures behind our view that most of it is parking tag revenue.
  - "Treats savings as spending" is now "treats savings as expenses", because the figures are budgets, not spending.
- **A correction on this page only:** the what-if for a 72% share of principal now works from the typed $462 million. The surplus would be $98.7 million higher, not $95.6 million. See [change 1](#1-debt-payments-split-in-two).
- **The spreadsheet:** its Changes sheet lists the same changes, and also the changes to the spreadsheet's own layout and wording.

Every figure on this page that depends on total revenues or expenses has been updated: the statement, the shares, the tables of offsets and of the steps from the City's totals to ours, and the what-ifs.

## The result

| 2019 approved budget, $ millions | City's detailed budget | Normalized |
|---|---:|---:|
| Revenues | 13,553.6 | 12,092.9 |
| Expenses | 13,553.6 | 10,447.1 |
| **Operating surplus** (revenues less expenses) | **0.0** | **1,645.9** |
| Net internal transfers | not shown | 1,645.9 |
| **Balance** | **0.0** | **0.0** |

**"Operating surplus" here means money from outside the City, less costs paid to people and organizations outside it.** The City uses "operating budget" for something wider. Its version also includes money moved to and from reserves, money moved to capital projects and repayments of debt, and it is set so that nothing is left over.

**This budget is from before the pandemic.** City Council adopted it on March 7, 2019, "with amendments" (agenda item 2019.EX2.5, PDF p. 1). The same day, Council approved the budgets of Toronto Water, Solid Waste Management Services and the Toronto Parking Authority, which are paid for by fees (agenda items 2019.EX2.2, 2019.EX2.3 and 2019.EX2.4, PDF p. 1 of each).

**The $1,645.9 million is not spare cash.** The budget assigns all of it, and $48.9 million more from reserves:

| Where the surplus goes | $ millions |
|---|---:|
| Capital costs, such as water mains, transit and housing | 1,331.4 |
| Repaying debt | 363.3 |
| Less money from reserves, after contributions to them | −48.9 |
| **Total** | **1,645.9** |

**The City labels some of this capital money as contributions to reserves:** $887.5 million from Toronto Water and Solid Waste (rows 18635 and 18302). We show it as money to capital, as on our pages for 2022 to 2026. [Change 2](#2-reserves-and-capital-counted-as-transfers) has the details.

**About the signs:** on this page, revenues and the surplus are positive. In our data files, as in the City's, revenues are negative and expenses are positive, so the surplus has a minus sign there.

## The idea behind it

Two principles explain the changes on this page.

### First principle: money moved inside the City is neither revenue nor an expense

Draw a circle around the City, and count the money that crosses it. Money that comes in from outside is revenue. Money that goes out to pay for something is an expense. Money that moves from one City account to another never crosses the circle, so it is neither.

**One exception is debt.** Repaying principal does send money out, to lenders. But it repays borrowing and lowers what the City owes, so it isn't counted as an expense. Interest is.

**The City does much the same for its own financial statements.** Its 2019 financial report says that "All inter-organizational assets and liabilities and sources of financing and expenses have been eliminated in these consolidated financial statements" (PDF p. 50). When the report restates the budget for those statements, it takes out "Interdepartmental charges" and "Debt principal repayments", among other things (PDF p. 79). The City goes further than we do. It also brings in other agencies and corporations, and replaces capital spending with a yearly charge for wear (amortization).

### Second principle: recoveries and discounts reduce the cost or revenue they belong to

When the City gets part of a cost back, the real cost was lower. When it gives back part of a fee, it really earned less. So a supplier discount lowers expenses, and a rebate on waste fees lowers revenue. We call these **offsets**.

**The test:** we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. In a few cases the City's files don't show what an amount recovers, and this page says so.

**An offset never changes the surplus.** It lowers revenues and expenses by the same amount. Offsets are listed under [change 6](#6-recoveries-rebates-and-other-offsets) and [change 7](#7-costs-charged-to-capital-projects).

### Why bother?

The detailed budget is a cash plan that mixes money from outside with money moving between the City's own accounts. That has three effects:

1. **It treats savings as expenses and withdrawals as income.** The $1,374.3 million put into reserves is listed with expenses. The $541.7 million taken out of reserves and reserve funds is listed with revenues. The two sides of the budget are equal only because money moved to savings, capital and debt is counted as an expense.
2. **It counts some money twice.** Divisions charge each other about $316 million. The file counts that as an expense of one division and as revenue of another.
3. **It treats some money given back as revenue or expenses.** The $109.7 million of waste fees that the City rebates is listed as an expense. The $207.0 million of costs charged to capital projects is listed as revenue.

## Where the money comes from

| Revenues | $ millions | Share | What's in it |
|---|---:|---:|---|
| Property tax and special levies | 4,351.2 | 36.0% | The levy (4,397.6, including 84.6 from special levies), supplementary taxes (35.0) and a smaller levy (4.6), less tax that isn't expected to be collected (86.0). The special levies go to capital projects |
| Provincial support | 2,511.7 | 20.8% | Subsidies, and $91.6 million of gas tax. The largest amounts are for Toronto Employment & Social Services ($1,024.5 million) and Children's Services ($485.2 million). |
| User fees and licences | 2,403.9 | 19.9% | Fees, licences and permits (2,514.3), less rebates and refunds (110.4). Transit brings in $1,269.7 million, including $8.1 million from Wheel-Trans. |
| Sale of water | 1,254.4 | 10.4% | Water charges |
| Land transfer tax | 729.5 | 6.0% | The City's tax on property sales |
| Federal support | 214.3 | 1.8% | Subsidies. The largest amounts are for Shelter, Support & Housing Administration ($172.8 million) and Children's Services ($28.7 million). Part of it was [requested, not confirmed](#a-judgement-454-million-that-the-city-had-requested). |
| All other revenue | 627.9 | 5.2% | See below |
| **Total** | **12,092.9** | | |

Figures and shares may not add exactly because of rounding.

**All other revenue** combines smaller lines:

| In all other revenue | $ millions |
|---|---:|
| Interest and investment income | 250.7 |
| Fines and penalties | 139.8 |
| Payments in lieu of taxes | 93.5 |
| Other City taxes: the hotel tax that the City keeps (56.8 less 28.6 passed on), a smaller levy (10.4) and the sign tax (10.9) | 49.5 |
| Everything else: sundry revenue and contributions (103.8) and donations (3.3), less the costs of raising corporate revenues (12.6) | 94.5 |
| **Total** | **627.9** |

Every row's group is in the `group` column of [2019.normalized-budget.csv](../output/2019.normalized-budget.csv). The rule that put it there is in `group_rule_id`, and the rules are in [2019.groups.csv](../mappings/2019.groups.csv).

**The City's labels don't name the source of $79.6 million of this revenue.** That is 117 rows labelled only `Sundry Revenue`, `Contrib - Other` or `Cont-Others`. They are 12.7% of this group and 0.7% of all revenues. The largest is $36.2 million in Non-Program Revenues (row 15958). We think that $27.9 million of it is the City's share of casino revenue, because the budget book has that amount on a casino line (PDF p. 163) and no row names it. The files don't explain the other $8.3 million.

**Don't confuse this group with the City's category called `Sundry and Other Revenues`.** The City's category is $7,322.8 million. It holds property tax, the land transfer tax, water charges, fines, investment income and more.

**About these groups:**

- **$1,622.5 million of user fees is labelled only `Fees, Svc Charges`,** in 95 rows. That is 67% of the group. The program usually shows what kind of fee it is. The Toronto Transit Commission's conventional service has $1,261.6 million, in one row (row 15740). The next largest are the Toronto Police Service ($42.2 million), Exhibition Place ($41.4 million), Children's Services ($38.2 million) and Toronto Water ($35.4 million).
- **$26.0 million of those fees is in the City's corporate revenues (row 15942),** and the file doesn't say what for. We think that most of it is parking tag revenue. The budget book's parking tag revenue, $113.1 million, less the $89.2 million of parking fines in row 15955, leaves $23.9 million. See [parking tags](#parking-tags-as-a-whole).
- **Provincial support includes the gas tax,** which the City labels as a draw from a reserve fund. See [change 4](#4-provincial-gas-tax-counted-as-provincial-money).
- **Investment income includes a dividend.** The largest row is $219.4 million (row 15957). The budget book shows $120.2 million of interest and investment earnings and $97.8 million of dividend income (PDF p. 163). Those two lines come to $1.4 million less than the row, and we don't know why. The book doesn't name who pays the dividend. We think that it is all from Toronto Hydro, because the City's variance report for 2019 explains its dividend income by "higher Toronto Hydro earnings in 2018" (PDF p. 66). That is an inference, and so is that the dividend is in this row. We treat Toronto Hydro as an outside organization, because its own accounts aren't in the detailed budget. If the dividend were money moved inside the City, revenues would be $11,995.1 million and the surplus $1,548.1 million, 5.9% lower.
- **The Property tax and special levies line includes $4.6 million labelled `Tax Levy` inside Non-Program Expenditures (row 15919).** It stays revenue. The budget book has the same amount, $4,616 thousand, as both a cost and a revenue, for tax rebates to registered charities (PDF pp. 161 and 163). So we think that this levy pays for those rebates. That is an inference.
- **The Toronto and Region Conservation Authority is shown with its whole budget,** $51.4 million of costs. Its revenue includes its own fees, $33.8 million in rows 14769 and 14770. Our 2020 page shows only the City's share of it. Its revenue also includes $6.8 million labelled `Munic Grants/Subs` (row 14767). We think that this comes from neighbouring municipalities, but the file doesn't say so.

### A judgement: $45.4 million that the City had requested

The budget counts on $45.4 million from the federal government for refugees in the City's shelters. The City had asked for the money, but the budget documents don't say that it was confirmed.

- **The City says so.** The budget book reads: "The City has requested that the federal government provide additional funding of $45.4 million for refugee and regional response expenses." (PDF p. 109)
- **Council asked for it again.** Its decision asks the Government of Canada for "ongoing funding of $45.404 million to support and sustain the financial resources necessary to respond to the increased flow of refugee claimants/asylum seekers to Toronto" (agenda item 2019.EX2.5, PDF p. 5). A staff briefing note gives the same total, $45,404 thousand (Briefing Note 7, PDF p. 3).
- **We think that it is in row 3849.** That row is $45,771,925.94, labelled `Fed Grants/Subs`, in Shelter, Support & Housing Administration. It is 21% of all federal support. The row doesn't mention refugees, so this is an inference. The data file flags it (C31).
- **The year's results don't give an amount.** The City's variance report for 2019 says that Shelter's revenue was $65.0 million below budget, "primarily due to underspending in capital grants", and that its hostel costs were over budget, partly because of the refugee response (PDF p. 30). It doesn't say whether the federal money arrived.

**What we did:** we left the row in federal support, as the City labels it. This is a budget, and Council approved it with the money in it.

**What it would change:** without the $45.4 million, and with the same expenses, revenues are $12,047.5 million and the surplus is $1,600.5 million. That is 2.8% lower.

## Where the money goes

| Expenses | $ millions | Share | What's in it |
|---|---:|---:|---|
| Direct service costs | 6,719.4 | 64.3% | Salaries and benefits (5,928.0); materials, supplies and equipment (797.6); insurance, rent, property tax, phones, training and travel (190.4); general financial expenses (10.3); less costs charged to capital projects (207.0) |
| Outsourcing | 1,805.1 | 17.3% | Contracted services (1,258.1), which include day care (518.6) and per diems for shelter (91.1); other services (441.3); property assessment (45.0); consultants and other professional services (43.0); repairs and maintenance (18.6); less [the rent subsidy that Exhibition Place receives from the City](#exhibition-places-rent-subsidy) (1.0) |
| Grants and transfers | 1,805.5 | 17.3% | Payments to people and organizations. The largest are subsidies to nonprofits 582.1, shelter supplements 389.8, basic needs 355.5 and grants 266.5. The total is after two reductions: 40.2 of [recovery at the Green Lane landfill](#a-judgement-two-rows-at-the-green-lane-landfill) and 33.8 labelled `Income Credits`. |
| Debt interest | 274.1 | 2.6% | An estimate. See [change 1](#1-debt-payments-split-in-two). |
| Offsets | −157.0 | −1.5% | Costs that others pay back, including City agencies and boards, and some corporate amounts. See [change 6](#6-recoveries-rebates-and-other-offsets). |
| Internal charges | 0.0 | 0.0% | Charges between divisions, less what the divisions recover. They cancel to within $33.21. |
| **Total** | **10,447.1** | | |

Figures and shares may not add exactly because of rounding.

**The purpose of $293.0 million of outsourcing isn't known.** That is 205 rows labelled only `Other Expenses`. They are 16.2% of outsourcing and 2.8% of all expenses. The largest amounts are in the Toronto Transit Commission ($155.7 million, in one row), the Toronto Police Service ($42.5 million), the Toronto Parking Authority ($25.3 million) and Exhibition Place ($16.8 million). Three other labels are almost as vague: `Contr Srv - General`, `Services & Rents-Gen` and `Other Services`. With them, the total is $458.5 million, or 25.4% of outsourcing.

**$145.8 million of corporate pay and benefits sits in the corporate program Non-Program Expenditures.** Three rows hold it (rows 15852, 15853 and 15863). They are 2.2% of direct service costs. Nine smaller benefit rows in the same program add $1.0 million.

| Row | Label | $ |
|---:|---|---:|
| 15863 | `Full Time Reg Py Sap` | 62,312,441.64 |
| 15852 | `Benefits To Be Dist` | 50,917,900.00 |
| 15853 | `Sick Pay` | 32,592,300.00 |

**Council's decision says whose jobs some of them are.** It lists "407 operating positions, composed of 394 positions for Parking Tag Enforcement and Operations and 13 positions for the Chief Transformation Office" in the City's corporate accounts (agenda item 2019.EX2.5, PDF p. 26). So we think that the pay in row 15863 is mostly for parking tag enforcement. The file doesn't say so, so that is an inference.

**The sick pay may come out of savings.** The City planned to take the same amount, $32,592 thousand, from its Sick Leave Reserve Fund (reserve forecast, PDF p. 11). So we think that the fund pays for row 15853. That is an inference too. We count all three rows as direct service costs, as the City lists them. If none of this money left the City in 2019, expenses would be $10,301.2 million and the surplus $1,791.7 million.

**The groups are judgements.** These are the ones that could be argued either way:

- **Hotel rooms for shelter, $22.8 million, are in outsourcing (row 3814).** They have their own label, `Motel/Hotel Rent Chg`. Other shelter rent, $2.6 million, is in direct service costs (row 3802), because its label, `Rental Of Prop.`, is for ordinary rent.
- **General financial expenses, $10.3 million, are in direct service costs.** The label is `Finance Exp General`, in four rows. The Toronto Transit Commission has $8.8 million of it (row 15739) and Theatres have $1.4 million (row 14742). We think that the Commission's is mostly insurance and claims, because in the 2025 detailed budget it has `Insurance` rows instead. That is an inference.
- **Property assessment, $45.0 million, is in outsourcing (row 15908).** The City lists it under `Other Expenditures`. It pays for a service, so we count it as one.

The groups don't affect the totals. Each row is in exactly one group.

**Two kinds of expense rows are negative.** Negative expenses are allowed. These are the only two labels with them:

| Label | Rows | $ millions | What we know |
|---|---:|---:|---|
| `Gapping` | 266 | −195.7 | The savings that programs expect because jobs will be vacant for part of the year. All of it lowers direct service costs. The Toronto Police Service has the largest amount, $104.8 million, in one row. |
| `Income Credits` | 1 (row 5024) | −33.8 | In Toronto Employment & Social Services. The label could mean money that people on social assistance earn or receive, which lowers what the City pays them. That is only a guess. The program's budget notes don't mention income credits. |

If `Income Credits` is really revenue, revenues and expenses would each be $33.8 million higher. The surplus wouldn't change. The detailed budget has no positive revenue.

### A judgement: two rows at the Green Lane landfill

Two rows in Solid Waste Management Services are in the same activity, the Green Lane landfill:

| Row | Label | Side | $ |
|---:|---|---|---:|
| 16452 | `Transfers-Others` | Expense | 42,097,068.30 |
| 16457 | `Other Recoveries` | Revenue | 40,171,904.79 |

**What the files show:** neither row is in the 2020 detailed budget. Between 2019 and 2020, the costs of the program's Residual Management service fell by $39.1 million and its revenue by $37.6 million, while its other costs hardly moved. So the two went away together, and the cost didn't turn up somewhere else. The program's budget notes include both amounts in their totals and explain neither (PDF pp. 9 and 17). The reserve forecast shows no movement of that size in the Green Lane funds (PDF p. 20).

**What we infer:** the two rows are the two sides of one movement inside the City. If so, both the City's costs and its revenue are about $40 million too high. The rows differ by $1.9 million, which the files don't explain.

**What we did:** the recovery is an offset anyway, because of its label. We set it against the cost beside it, in grants and transfers (C32 and E16), and left the $1.9 million difference there.

**What it would change:** left as the City lists it, the recovery would be revenue. Revenues would be $12,133.1 million and expenses $10,487.2 million, each $40.2 million higher. The surplus is the same either way.

### Parking tags as a whole

Parking tag money is spread over several places. The budget book brings it together:

| Parking tags, $ thousands | Amount | Source |
|---|---:|---|
| Revenue | 113,072 | Budget book, PDF p. 163 |
| Enforcement and operations | 70,958 | Budget book, PDF p. 161 |
| **Difference** | **42,114** | |

The City's [budget notes for parking tags](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129943.pdf) give almost the same figures, $113,071.5 thousand and $70,959.0 thousand (PDF pp. 6 and 17). Those notes show what staff recommended, not what Council approved.

**What we can trace:**

- **Fines:** $89.2 million (row 15955), in fines and penalties.
- **Fees:** the other $23.9 million is probably in row 15942, in user fees. That is an inference, from the book's total. The notes describe a fee "of $10.00 is charged (payable by the vehicle owner) for any parking violation that remains unpaid or otherwise unresolved 15 days following the date of issuance", rising to $12 on April 1, 2019 (PDF p. 20). **By the notes' own figures, that fee brings in roughly $11 million to $17 million, not all of the $23.9 million.** The rise of $2 brings in $1.7 million, and the City makes about 1.4 million searches for vehicle owners a year (PDF pp. 19 and 20). So something else is probably in the row as well, and the files don't say what.
- **The costs:** the [parking tag notes](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129943.pdf) split them into police parking enforcement ($48,262.3 thousand), revenue processing ($5,638.8 thousand), legal services ($4,084.6 thousand), court services ($1,631.2 thousand) and payments to the Province ($11,342.1 thousand) (PDF p. 6). The payments to the Province are row 15888, $11,342,100, labelled `Pmts To Prov.`. No row names the other parts.

## Money moved between the City's own accounts

| Internal transfers | $ millions |
|---|---:|
| Contributions to reserves | 401.2 |
| Contributions from reserves | −450.1 |
| *Net reserves* | *−48.9* |
| To capital | 1,331.4 |
| Parking Authority dividend (51.7 paid, 51.7 received) | 0.0 |
| Debt principal | 363.3 |
| **Net internal transfers** | **1,645.9** |

Net reserves is a subtotal of the two lines above it. It is negative, so the budget takes $48.9 million more out of reserves than this line shows going in.

**It doesn't mean that the City's reserves shrink by that amount.** This statement can't show how reserves change, for two reasons:

- **Some money for reserve funds is in "To capital".** The special levies, for example, go into funds that pay for transit and housing projects.
- **Some withdrawals are of money that never came in through the operating budget.** Development charges are the clearest example: they go straight into a reserve fund.

The City's [forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf) gives the balances of the funds.

**Some money for capital is still in "Contributions to reserves".** Row 15929 ($40.0 million) matches what the City's reserve forecast shows going into the Capital Financing Reserve, 40,000 thousand (PDF p. 1). That is a reserve which "provides financing for capital projects that would otherwise be financed through the issuance of debentures" ([2019 briefing note](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), PDF p. 5). We leave it there, because the row doesn't name the fund, and some of the fund's money goes back to the operating budget: $0.3 million a year in the same forecast (PDF p. 1), and $16.0 million in 2024 ([staff's 2024 list](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), PDF p. 1).

Contributions from reserves leaves out one withdrawal, the provincial gas tax, which we count as revenue. It includes development charges and Planning Act money. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**Not all of the $401.2 million going into reserves is savings.** $154.7 million is for insurance, vehicles and equipment, and sick leave. See [weak points](#weak-points).

**The $1,331.4 million to capital has five parts:**

- **$887.5 million is for the capital projects of Toronto Water and Solid Waste.** See [change 2](#2-reserves-and-capital-counted-as-transfers).
- **$343.5 million is from the seven rows that the City labels as contributions to capital.** Almost all of it is row 15837, $339.0 million, the [contribution from current](#2-reserves-and-capital-counted-as-transfers).
- **$84.6 million comes from special property tax levies** for transit and housing projects (row 15967): $43.9 million for the City Building Fund and $40.7 million for the Scarborough subway (budget book, PDF p. 161). It is also revenue, in the Property tax and special levies line.
- **$14.8 million is what we think the Parking Authority keeps for its own projects.** See [change 3](#3-the-parking-authoritys-surplus).
- **$1.0 million goes to a reserve for childcare buildings** (row 15838).

**The City labels some of this money as contributions to reserve funds:** the money from Toronto Water and Solid Waste, the special levies and the money for childcare buildings. We put it here because the City's documents say that it is for capital projects. Our data files keep the City's label beside ours.

Some of the money in these funds may come back to the operating budget later, to pay for debt on the same projects.

## What was changed

Each change has a rule number, such as C17 or J04. The rules, with their reasons and sources, are in [2019.classification.csv](../mappings/2019.classification.csv) and [2019.journal-entries.csv](../mappings/2019.journal-entries.csv).

**No money is missing from the 2019 detailed budget.** In 2022 and later, the City's file doesn't balance, and our pages for those years add the surpluses of three programs. The 2019 file already has them, so we added no money here. The only rows we added split two of the City's rows into parts (changes 1 and 3).

### 1. Debt payments split in two

The detailed budget has one row for debt charges, $637.4 million (row 15841). Interest is a cost. Repaying what was borrowed is not. We split the row into $274.1 million of interest (43%) and $363.3 million of principal (J04).

**This split is an estimate.** The City's budget files don't give one for this row. Our evidence is the City's 2019 financial report. To show the budget on the same basis as its statements, the report removes "Debt principal repayments", $365 million (PDF p. 79). That is 57% of the row, which leaves 43% for interest. The report seems to be restating this budget, because the same list removes $316 million of "Interdepartmental charges", and the detailed budget's charges between divisions are $316.1 million.

**The weak point: the same report gives the figure a longer label elsewhere.** Its summary calls the $365 million "Debt principal repayments, including sinking fund earnings" (PDF p. 15). A sinking fund is money set aside each year to repay debt when it comes due, and its investments earn interest. Those earnings aren't paid from the row, so the principal in the row may be less than $365 million, and the interest more. The figures don't show how much. The 2019 financial report says that the sinking fund earned $84.4 million in 2019 (PDF p. 21). Taking all of that off would leave less principal than the sinking fund levies alone.

**Other figures give other shares for principal:**

| Figure | $ millions | Share of the row | Source |
|---|---:|---:|---|
| Sinking fund levies that Council was asked to approve | 315.5 | 49.5% | Budget book, PDF p. 100 |
| Principal repaid in 2019, by the City and its agencies | 351 | 55% | 2019 financial report, PDF p. 64 |
| The figure we use | 365 | 57% | 2019 financial report, PDF p. 79 |
| Principal due in 2019, as scheduled a year earlier | 462 | 72% | 2018 financial report, PDF p. 76 |

The budget book's own restatement takes out $409 million for "Debt principal repayments budgeted and Sinking Fund earnings" together (PDF p. 20). The levies leave out other kinds of principal, and the two larger figures cover more than this row, so none of them fits exactly.

**What it would change:** each percentage point moves $6.4 million between interest and principal. With the levies alone as principal (49.5%), interest is $321.9 million and the surplus is $1,598.1 million. That is $47.8 million, or 2.9%, lower. With the $462 million due in 2019 as principal (72%), interest is $175.4 million and the surplus is $1,744.5 million, $98.7 million higher.

### 2. Reserves and capital counted as transfers

Money put into reserves or capital projects is no longer an expense. The City lists $1,374.3 million going into reserves, in 361 rows, and $343.5 million going to capital, in 7 rows. We show $401.2 million of the two together as contributions to reserves, and $1,316.6 million as money to capital (C02 to C05, C36, C37 and C42).

Money taken out of reserves is no longer revenue (C01). The City lists $541.7 million of withdrawals. We count $450.1 million as transfers. The rest is the one exception, the provincial gas tax, which [change 4](#4-provincial-gas-tax-counted-as-provincial-money) explains.

**The contribution from current is in "To capital".** "Contribution from current" is money that Council directs from the operating budget to capital projects. Row 15837 is $339.0 million, labelled `Cont To Capital`. The budget book gives it as "$0.339 billion" (PDF p. 118).

**The largest part of the money to capital is from Toronto Water and Solid Waste.** Both programs are paid for by fees, and both have money left over for their capital projects. These two rows hold it:

| Row | Program | $ |
|---:|---|---:|
| 18635 | Toronto Water | 867,520,735.68 |
| 18302 | Solid Waste Management Services | 20,000,080.19 |

- **The City uses both names.** The detailed budget lists these rows as contributions to reserve funds. The budget book calls Solid Waste's a "Total Capital Contribution" (PDF p. 277), and shows Toronto Water's $867.5 million in the same way (PDF pp. 295 and 298). Solid Waste's budget notes say that its surplus "represents the net contribution to the Waste Management reserve fund" (PDF p. 29).
- **We follow the purpose, not the label.** The budget book says that this money is for capital. So it is in "To capital" on this page. Our data files keep the City's label beside ours.
- **From 2022 on, the files leave this money out.** We had to add it, and we show it going to capital projects in those years too. So the two lines can be compared much more closely across the eight years.

Solid Waste's other contributions to reserves aren't part of this. Some are for vehicles and insurance. The largest, $20.2 million (row 17708), doesn't name its fund. It may be for the program's debt, as [most of the same row is in 2020](2020-budget-restated.md#2-reserves-and-capital-counted-as-transfers).

### 3. The Parking Authority's surplus

The Toronto Parking Authority plans to earn $66.5 million more than it spends. The City lists that surplus as an expense of the Authority, labelled `Trns-Local Bds & Agc` (row 18323, $66,538,245.78). A surplus isn't a cost, and the money stays with the City or its Authority. So we count it as a transfer (C30), in two parts (J03):

| Part | $ | Where we put it |
|---|---:|---|
| The dividend to the City | 51,711,652.30 | Cancels with row 15959, where the City lists the same amount as revenue (C12) |
| The rest | 14,826,593.48 | To capital |

**The first part matches the City's other documents.** Row 15959 is labelled `Trans Fr Parking`, and the budget book shows the same $51,712 thousand coming from the Parking Authority (PDF p. 163). The City's variance report gives it as the budget too (PDF p. 20).

**The Authority's own [budget notes](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129720.pdf) give a different split.** They put the City's share, 85% of the surplus, at $56,558 thousand, and the Authority's share at $9,981 thousand (PDF p. 35). That is $4.8 million more for the City than the detailed budget has. The files don't explain the difference. We use the detailed budget's figure, which Council approved. The notes show what staff recommended.

**The second part is an inference.** The City's files don't say where the $14.8 million goes. The Authority's [budget notes](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129720.pdf) say that its 10-year capital plan is funded mostly, 81% or $278.722 million, by "current and future retained earnings" (PDF p. 29). So we think that it keeps the money for that.

**What it would change:** with row 18323 left as an expense, the surplus would be $66.5 million lower, at $1,579.3 million. How the surplus is split doesn't change the operating surplus, because both parts are transfers.

### Money from reserves is a transfer

**We don't count money from reserves as revenue. The City's budget does.** The detailed budget lists these withdrawals among its revenues. We want to show what comes in and goes out in a year. Money in a reserve came in earlier, so we show a draw as an internal transfer.

**The one exception is the provincial gas tax,** $91.6 million. The province pays it, and it goes into a reserve fund and out again. Here the detailed budget has it in a row of its own, labelled as a reserve fund draw (row 15951). We count it as provincial support. **This is our correction to the City's record,** and we keep such corrections to a minimum. See [the gas tax](#4-provincial-gas-tax-counted-as-provincial-money).

**Development charges and Planning Act money** come from developers and other property owners, for set purposes. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. We treat Planning Act money in the same way.

**The City's audited financial statements work differently.** They count money held for a set purpose as "deferred revenue", a liability, when it arrives, and as revenue only when it is spent on that purpose. The City's 2025 financial report says that "obligatory reserve funds are classified as a liability known as deferred revenues" (PDF p. 9). So the two can't be compared line by line.

**What our choice changes:**

- If development charges and Planning Act money counted as revenue, revenues and the surplus would each be $46.0 million higher, and the surplus would be $1,691.9 million. This page counted them that way before 2026-12-29.
- If the gas tax were a transfer too, revenues and the surplus would each be $91.6 million lower, and the surplus would be $1,554.3 million.

### 4. Provincial gas tax counted as provincial money

**This is our correction to the City's record.** The province gives the City a share of its gas tax. The detailed budget has it in a row of its own, but labels it as a withdrawal from reserves. We count it as revenue from the province, although other [money from reserves is a transfer](#money-from-reserves-is-a-transfer). This raises the surplus by $91.6 million.

Row 15951 is $91,600,000.00, in Non-Program Revenues. The City lists it as a draw from a reserve fund, and its label doesn't mention the gas tax. All of it is provincial gas tax (C33). The budget book has that amount on a gas tax line (PDF p. 163). The reserve forecast shows it coming into a fund and going out again in the same year, and nothing else drawn there by that program (PDF p. 13).

**Why we make an exception:** the province pays the money every year. The City's budget books list it among the City's corporate revenues, and its reserve forecast shows the same amount going into the gas tax fund and out of it in the same year (PDF p. 13).

**This is the provincial gas tax, not the federal one.** The budget book for every year from 2019 to 2026 has a line of $91.6 million for it among the City's corporate revenues, called "Provincial Gas Tax" or "Provincial Revenue". The City's books count it in two ways. In their tables by category, the books for 2019 to 2023 count it as a withdrawal from reserves, and the books for 2024 to 2026 count it with provincial subsidies. No row in the detailed budget names federal gas tax money. The one amount that we found, $167 million in 2020, is part of new funding for the TTC's capital projects (2020 budget book, PDF p. 703), so it belongs to the capital budget.

**What it would change:** if the gas tax were a transfer, revenues would be $12,001.3 million and the surplus $1,554.3 million.

### 5. Development charges and Planning Act money counted as a transfer

**Development charges.** Nine rows, $45.6 million, are labelled as draws from development charge reserve funds (C17). Developers pay these charges. The budget book says that "Development charges are fees collected from developers at the time a building permit is issued" (PDF p. 49). Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**Most development charges pay for capital projects directly, and aren't in these figures.** In the City's forecast of reserve balances for 2019, about $410 million goes from these funds to capital projects (PDF pp. 9 to 11; the sum is ours). The operating budget uses a smaller part, $45.6 million. Of that, $20.0 million pays debt charges. The forecast shows it coming from the fund for the Spadina subway extension (p. 11). Paying for debt is another way to pay for capital projects, over a longer time. Another $20.7 million is for affordable housing. We haven't found what that part pays for.

| Program | Rows | $ |
|---|---|---:|
| Shelter, Support & Housing Administration | 4101 | 20,667,004.00 |
| Capital & Corporate Financing | 15843 | 20,000,000.00 |
| Toronto Public Library | 15661, 15692, 15722 | 4,199,338.00 |
| Office of the Chief Financial Officer | 11144, 11190, 11237 | 511,803.60 |
| Toronto Water | 18631 | 195,000.00 |
| **Total** | | **45,573,145.60** |

The two largest match the reserve forecast, which names the funds: subsidized housing, and the Spadina subway extension (PDF pp. 10 and 11).

**The case against:** the money comes from outside the City, and the operating budget never shows it as revenue. The City's audited statements count it as revenue when it is used (2019 financial report, PDF p. 52). If we did that, revenues and the surplus would each be $45.6 million higher. This page did so before 2026-12-29.

**Planning Act money.** Nine rows, $0.46 million, are draws from funds that hold money paid under the Planning Act by property owners (C19). The budget book describes it as "Contributions from property owners as set out in a development agreement under Section 37 of the Provincial Planning Act" (PDF p. 54). The 2026 budget book calls the same kind of money "Contributions from Property Developers" (2026 budget book, PDF p. 80). We count it as a transfer, like development charges. The largest row, $180,000 (row 15914), matches three grants to community groups in Council's decision (agenda item 2019.EX2.5, PDF p. 25), and an expense of the same amount (row 15909). If we counted the money as revenue, revenues and the surplus would each be $0.46 million higher. This page did so before 2026-12-29.

### 6. Recoveries, rebates and other offsets

Each offset lowers revenues and expenses by the same amount. None changes the surplus.

| Offset | $ millions | Rule |
|---|---:|---|
| Charges between divisions | 316.1 | C06 |
| Costs charged to capital projects ([change 7](#7-costs-charged-to-capital-projects)) | 207.0 | C20 |
| Costs that others pay back, and supplier discounts | 112.1 | C07, C08, C09, C25 |
| Rebates and refunds of fees, mostly for waste collection (109.7, row 15890) | 110.4 | C10, C11 |
| Property tax that isn't expected to be collected (84.5 of it in row 15912) | 86.0 | C13 |
| The [recovery at the Green Lane landfill](#a-judgement-two-rows-at-the-green-lane-landfill) (row 16457) | 40.2 | C32 |
| Hotel tax passed on (row 15936) | 28.6 | C14 |
| Costs of raising corporate revenues | 12.6 | C15 |
| Corporate fees that lower expenses (row 15913) | 5.5 | C16 |
| Toronto Water's payment for the conservation authority (row 14771) | 5.1 | C18 |
| [Payments from City agencies and boards](#payments-from-city-agencies-and-boards) | 34.3 | C35 |
| [Exhibition Place's rent subsidy](#exhibition-places-rent-subsidy) (row 14702) | 1.0 | C34 |
| **Total** | **958.9** | |

#### The charges between divisions

When one division charges another, the amount charged and the amount recovered should be equal. In 2019 the divisions plan to recover $316,148,544.29 and are charged $316,148,511.08. The difference, $33.21, has its own line in the statement.

**Both sides are about twice as large as in 2020** ($157.3 million). In 2020 the City stopped charging between most of its tax-supported divisions. Its 2020 budget notes say that the 2019 figures shown in them were "adjusted retroactively to remove interdepartmental charges and recoveries" (2020 budget book, PDF p. 136, and many other programs' pages). This doesn't change the surplus, but a program's costs in 2019 aren't comparable with 2020.

The charges include $1.5 million that Capital & Corporate Financing pays as an administration charge (row 15840). The budget book doesn't show it as a charge. It adds it to its lines for capital from current and for debt charges, which are $816 thousand and $671 thousand higher than the detailed budget's rows (PDF p. 161).

#### Corporate amounts that lower expenses

Some corporate rows have labels too general to show what they are. These ones lower expenses. If they are really revenue, revenues and expenses would each be higher by the amount shown. The surplus wouldn't change.

| Row | Label | $ | What we know |
|---:|---|---:|---|
| 15913 | `Fees, Svc Charges` | 5,549,000.00 | Inside Non-Program Expenditures. Not explained |
| 15851 | `Rec.From Abcs-Loan R` | 4,018,097.09 | The label suggests loan repayments from the City's agencies. The files don't say which |
| 15850 | `Other Recoveries` | 1,120,396.00 | Not explained |
| 15918 | `Other Recoveries` | 250,000.00 | Not explained |

Together they are $10.9 million, or 0.1% of expenses.

#### Payments from City agencies and boards

City programs list $34.3 million of revenue from the City's own agencies and boards, in 34 rows (C35). Most of it, $27.7 million in 26 rows, is labelled `Cont - Local Boards`. The rest, $6.6 million in 8 rows, is labelled `Trans Fr Parking`: money from the Toronto Parking Authority to City programs. That isn't the Authority's dividend to the City, which is in [change 3](#3-the-parking-authoritys-surplus).

| Program | Rows | $ millions |
|---|---:|---:|
| CreateTO (row 14654) | 1 | 12.5 |
| Fleet Services | 5 | 5.6 |
| Legal Services | 3 | 4.9 |
| Transportation Services, all from the Parking Authority | 4 | 4.7 |
| Facilities, Real Estate, Environment & Energy | 7 | 3.8 |
| Engineering & Construction Services | 4 | 1.0 |
| Eight other programs | 10 | 1.7 |
| **Total** | **34** | **34.3** |

Figures may not add exactly because of rounding.

- **What the files show:** the largest programs here serve the City's agencies and boards. Fleet Services manages fuel for "City Divisions and Agencies including Toronto Parking Authority, Toronto Public Library, Toronto Community Housing Corp, Toronto Transit Commission, Toronto Zoo, and the Exhibition Place" ([2020 Fleet Services notes](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), PDF p. 1). CreateTO, the City's real estate agency, serves "City Divisions, Agencies and Corporations" ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 1), and its whole budget is paid for by its revenue: $14.409 million gross, $0.0 million net ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 4).
- **What we infer:** the payers are probably City agencies and boards, inside the circle. No expense row in another program matches these amounts, so the files don't show who pays.
- **What we did:** we count the money as a recovery of the programs' own costs, and set it against their expenses on the Offsets line (C35). It passes our offset test: it pays the program back for a service it provides, whoever the payer is. Revenues and expenses are each $34.3 million lower. In revision 1 it was revenue.
- **The weak point:** some payers, such as Toronto Community Housing, are outside the circle as we draw it. For that part, revenues and expenses are both too low. The surplus is the same either way.

#### Exhibition Place's rent subsidy

Row 14702 is revenue labelled `Munic Grants/Subs`, and row 14698 is an expense labelled `Misc`, both in Exhibition Place. Each is $969,110. No 2019 document explains them. The program's 2020 budget notes have the same amount, with a footnote that reads "City subsidies for Royal Agricultural Winter Fair (RAWF) space rental fee" (PDF p. 17). The same pair is in every year from 2019 to 2026. So the City seems to pay the fair's rent to its own Exhibition Place, and the money never leaves the City.

We set the revenue against the expense, in outsourcing (C34). Revenues and expenses are each $1.0 million lower, and the surplus doesn't change. In revision 1 both rows were left as the City lists them.

#### The other offsets

- **Costs that others pay back, $112.1 million.** This is 86 rows of `Other Recoveries` ($62.4 million), 23 rows with more exact labels ($44.8 million), the loan repayments above and 11 rows of supplier discounts ($0.8 million). The label `Other Recoveries` doesn't say who pays. If some of these payers are other City programs, the result is the same.
- **Property tax that won't be collected.** Row 15912 is $84.5 million. The budget book has $78.5 million of tax write-offs and $4.6 million of rebates to charities (PDF p. 161). The row is $1.4 million more than the two together, and the files don't say why.
- **The hotel tax, $56.8 million.** The City passes on $28.6 million of it, so we count the $28.2 million that it keeps.
- **Costs of raising corporate revenues, $12.6 million,** in 10 rows. The largest is row 15925, $7.5 million, labelled only `Other Expenses`. The files don't say what it pays for.
- **The conservation authority, $5.1 million.** Toronto Water pays $5,075,939.22 toward the Toronto and Region Conservation Authority (row 18629), and the authority's program lists $5,075,900.00 as revenue (row 14771). The same money would be counted twice. The two differ by $39.22.

### 7. Costs charged to capital projects

The City lists $207.0 million of `Transfers From Capital` as revenue, in 145 rows. It is operating costs that the City charges to its capital projects, mostly for staff. The budget book says that "The expenditures for Capital Positions are included in the Operating Budget with full recovery from Capital projects" (PDF p. 517). The money doesn't come from outside, so we take it off direct service costs (C20). The largest amounts are in Engineering & Construction Services ($56.6 million), Transportation Services ($32.3 million) and the City's technology division ($31.7 million).

**What it would change:** without this change, revenues would be $12,299.9 million and expenses $10,654.0 million. The surplus is the same. If you count the money as a transfer instead, the surplus is $1,438.9 million, because the full cost stays in expenses.

## From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| **City's detailed budget** | **13,553.6** | **13,553.6** |
| Reserves, leaving provincial gas tax in revenues (changes 2, 4 and 5) | −450.1 | −401.2 |
| Money to capital, including the special levies and what Toronto Water and Solid Waste put aside (change 2) | | −1,316.6 |
| Parking Authority's dividend and surplus (change 3) | −51.7 | −66.5 |
| Debt principal (change 1) | | −363.3 |
| Charges between divisions (change 6) | −316.1 | −316.1 |
| Costs charged to capital projects (change 7) | −207.0 | −207.0 |
| Costs that others pay back, and discounts (change 6) | −112.1 | −112.1 |
| Rebates, refunds and uncollected tax (change 6) | −196.4 | −196.4 |
| Payments from City agencies and boards (change 6) | −34.3 | −34.3 |
| Exhibition Place's rent subsidy (change 6) | −1.0 | −1.0 |
| Green Lane recovery (change 6) | −40.2 | −40.2 |
| Corporate costs and revenues set against each other, with the hotel tax (change 6) | −46.8 | −46.8 |
| Conservation authority (change 6) | −5.1 | −5.1 |
| **Normalized** | **12,092.9** | **10,447.1** |

Figures may not add exactly because of rounding. The gas tax has no line here, because the City already lists it as revenue, under another name.

[2019.reconciliation.csv](../output/2019.reconciliation.csv) has every step to the cent. To see how each of the City's 17 categories was treated, start with [2019.by-category.csv](../output/2019.by-category.csv).

## How it compares with the City's budget book

The budget book is the City's printed summary of the approved budget. Its total is lower than the detailed budget's.

**The whole difference is explained:**

| $ thousands | Amount | Budget book, PDF page |
|---|---:|---|
| Budget book's total | 13,468,974 | 161 |
| Special levy for the City Building Fund | 43,887 | 161 |
| Special levy for the Scarborough subway | 40,699 | 161 |
| **Detailed budget** | **13,553,560** | |

The book's own city total, with the levies, is also 13,553 million (PDF p. 96). The Toronto Atmospheric Fund, which explains part of the difference in some other years, isn't in either total for 2019.

**Without the three fee-funded programs and the levies, the City's categories agree with the book's table to the nearest thousand dollars, once the property tax and `Other Subsidies` are counted as the book counts them** (PDF p. 166). The fee-funded programs are Toronto Water, Solid Waste Management Services and the Toronto Parking Authority. The book leaves out the property tax (row 15968), and shows the net expenditures of $4,312,970 thousand instead. It counts the `Other Subsidies`, $8.5 million in four rows (14767, 14702, 13421 and 1456), as provincial. This page counts three of them in all other revenue, and sets the fourth, row 14702, against Exhibition Place's costs (see [its rent subsidy](#exhibition-places-rent-subsidy)).

Several large amounts agree too:

| $ thousands | Detailed budget | Budget book | PDF page |
|---|---:|---:|---|
| Toronto Water's contribution for capital (row 18635) | 867,521 | 867,521 | 298 |
| Solid Waste's contribution for capital (row 18302) | 20,000 | 20,000 | 277 |
| Parking Authority's dividend (row 15959) | 51,712 | 51,712 | 163 |
| Provincial gas tax (row 15951) | 91,600 | 91,600 | 163 |
| Rebate of waste fees (row 15890) | 109,680 | 109,680 | 161 |
| Hotel tax (row 15962) | 56,800 | 56,800 | 163 |
| Payments in lieu of taxes (row 15961) | 93,453 | 93,453 | 163 |

**Some amounts don't agree:**

- **Debt charges and capital from current are higher in the book,** by $671 thousand and $816 thousand. Together that is the administration charge in row 15840. See [the charges between divisions](#the-charges-between-divisions).
- **The land transfer tax** is $3.7 million lower in the detailed budget (row 15963) than in the book (PDF p. 163). The files don't say why.
- **Investment income** is $1.4 million higher in the detailed budget (row 15957). See [about these groups](#where-the-money-comes-from).
- **Tax written off** is $1.4 million higher in the detailed budget (row 15912). See [the other offsets](#the-other-offsets).

**The Budget Committee's schedules have $403 thousand more revenue than the detailed budget** (detailed schedules, PDF p. 8). They show the budget that the committee recommended, before Council's decision. Council's later changes seem to explain the difference: $150 thousand more revenue in City Operations, $707 thousand less revenue in Non-Program Expenditures and $153 thousand more revenue in Toronto Water come to $404 thousand. We matched them by amount, so the link is an inference.

## Estimates and open items

| Item | Amount, $ millions | What we did | If we're wrong |
|---|---:|---|---|
| Share of debt charges that is interest (row 15841) | 274.1 | Estimated at 43%, from the City's financial report | Each percentage point moves the surplus by 6.4. With the levies alone as principal, the surplus is 47.8 lower |
| Corporate pay and benefits (rows 15852, 15853 and 15863) | 145.8 | Counted as direct service costs | Expenses may be too high, by up to this amount |
| Dividend, probably from Toronto Hydro (in row 15957) | 97.8 | Counted as outside revenue | If internal, revenues would be 11,995.1 and the surplus 1,548.1 |
| Withdrawals from reserves | 450.1 | Counted as transfers, because the money came in earlier | Some of the money may first have come from outside. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer) |
| Provincial gas tax (row 15951) | 91.6 | Counted as provincial support, which is our correction to the City's record | As a transfer, revenues and the surplus fall by 91.6, and the surplus is 1,554.3 |
| Development charges | 45.6 | Counted as a transfer, like other withdrawals from reserves | As revenue, revenues and the surplus rise by 45.6 |
| Planning Act money | 0.5 | Counted as a transfer, like development charges | As revenue, revenues and the surplus rise by 0.5 |
| Refugee money requested (in row 3849) | 45.4 | Counted as federal support | Surplus 45.4 too high if the money didn't come and the costs stayed |
| The Green Lane pair (rows 16452 and 16457) | 40.2 | Set the recovery against the cost | Revenues and expenses both too low or too high. Same surplus |
| `Income Credits` (row 5024) | 33.8 | Left as a negative grant | Revenues and expenses both too low. Same surplus |
| Payments from City agencies and boards (34 rows) | 34.3 | Set against the programs' costs | If some payers are outside the City, revenues and expenses too low by that part. Same surplus |
| Parking Authority earnings kept for capital (in row 18323) | 14.8 | Counted as a transfer to capital | It would be on another transfer line. Same surplus |
| Sundry corporate revenue (in row 15958) | 8.3 | Counted as revenue | If internal, revenues too high by this amount |
| `Other Expenses` in Non-Program Expenditures (row 15886) | 7.7 | Counted as outsourcing | If internal, expenses too high by this amount |
| Other corporate financing revenue (rows 15842 and 15848) | 3.9 | Counted as revenue, by label | If internal, revenues too high by this amount |
| The Parking Authority's dividend, against its notes | 4.8 | Used the detailed budget's figure | Moves between two transfer lines. Same surplus |
| Provincial money labelled `F/P/M-Prov Contrib` (row 15940) | 3.0 | Counted as provincial support | If internal, revenues too high by this amount |
| The rest of the corporate fees (in row 15942) | 2.1 or more | Counted as user fees | If internal, revenues too high by this amount. See [parking tags](#parking-tags-as-a-whole) |

These are the items that we are least sure of. The [changes](#what-was-changed) above have their own what-ifs.

**Street furniture advertising doesn't seem to be in this budget.** Companies pay the City to advertise on things like transit shelters. The reserve forecast shows $27.5 million of contributions going straight into the Public Realm fund in 2019, under Transportation Services (PDF p. 20). No row in the detailed budget has that amount, and none of Transportation's revenue rows mentions advertising. So we think that the money bypasses the operating budget. That is an inference.

## Weak points

**Most reserve draws don't say where the money came from.** Except for development charges and Planning Act money, their labels name no fund. With the reserve forecast, we could work out what three corporate rows hold:

| Row | $ millions | What it holds | PDF page |
|---|---:|---|---|
| 15915 | 150.5 | Insurance 65.5; employee benefits 44.6; sick leave 32.6; workers' compensation 7.6; innovation 0.1 | 7, 8 and 11 |
| 15844 | 34.4 | Solid Waste debt 29.1; transit infrastructure 5.3 | 20 and 9 |
| 15916 | 10.0 | Assessment appeal stabilization 10.0 | 13 |

These rows stay transfers. By their names, the funds hold the City's own money. **We haven't matched another $209.2 million** of the $450.1 million. It is in 102 rows of 27 programs. The labels name the fund for $46.0 million more: development charges and Planning Act money. The largest are the Toronto Police Service ($26.7 million, row 14799) and the Toronto Transit Commission ($22.7 million, row 15741).

**Draws from some restricted funds can't be matched to rows.** The reserve forecast shows money leaving several more funds for the operating budget. Their names suggest that they may hold money from outside the City, or money that can be used only for set purposes. No row in the detailed budget names any of them.

| Reserve fund in the forecast | Operating withdrawals in 2019, $ millions | PDF page |
|---|---:|---|
| Public Realm | 29.8 | 20 |
| National Child Benefit Support | 11.4 | 14 |
| Building Code Act | 10.8 | 19 |
| Tree Canopy | 9.2 | 19 |
| Child Care Expansion | 7.8 | 14 |
| Capital Revolving Fund for Affordable Housing | 7.8 | 14 |
| Development Application Review | 3.5 | 19 |
| Social Housing Federal | 2.8 | 14 |
| Kids @ Computers Scholarship Project | 1.5 | 14 |
| Gardiner West Public Realm | 1.4 | 21 |
| **Total** | **85.9** | |

Figures may not add exactly because of rounding. The Public Realm draws are $27.9 million by Transportation Services and $2.0 million by Parks, Forestry & Recreation. All of this is in the transfers, and by [our rule for money from reserves](#money-from-reserves-is-a-transfer) it stays there, whether or not some of the money first came from outside the City. These are the ones we noticed, not a complete list.

**Some documents came before the approved budget.** The reserve forecast shows what City staff recommended, and so do most of the 2019 budget notes that we quote, including those for the Parking Authority, parking tags and Solid Waste. The approved amounts may differ. The budget book, the detailed budget, Council's decision and the variance report show what Council approved.

**Some reserves work like ordinary costs.** Of the money going into reserves, $154.7 million is for insurance, vehicles and equipment, and sick leave (290 rows). We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $1,491.1 million.

**The payments from City agencies and boards may include some outside money.** We set all $34.3 million against the programs' costs, though the files don't name the payers. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

**The City may be paying some property tax to itself.** City programs budget $49.9 million for property tax and payments in lieu of it, in 31 rows. Some of that probably comes back to the City as tax revenue, which would count it twice. The largest is the Parking Authority's $24.4 million for realty taxes (row 18314), the same amount as in its [budget notes](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129720.pdf), $24.434 million (PDF p. 32). Some of the rest may go to the Province for education. Removing the City's part would lower revenues and expenses equally.

**Toronto Community Housing is only partly here.** The City owns the corporation, but we treat it as an outside organization, because its own accounts aren't in the detailed budget. The budget book lists the City's yearly subsidy to it, $243.4 million, on a line of its own (PDF p. 161). No row of the detailed budget names it, but the book says where it is: the budget of Shelter, Support & Housing Administration, $1,003.7 million, "includes $243.438 million in operating subsidy for TCHC" (PDF p. 222). The detailed budget's expenses for that program are $1,003.7 million too.

**Some tax rebates are counted as expenses.** The detailed budget has $31.2 million in grants to developers, based on the added property tax from their projects (row 15911, `TIEGs`). We subtract waste fee rebates from revenue, so you could argue for doing the same here. Revenues and expenses would both be lower by $31.2 million.

**Don't compare this page with another year's page line by line.** Three things get in the way:

- **The interest share of debt charges** comes from a different source in each year.
- **Charges between divisions** are about twice as large in 2019 as in 2020, and the conservation authority is shown with its whole budget. Program totals change for that reason alone.
- **The City changes its labels, categories and programs.** The labels quoted on this page are written as the City wrote them in 2019. Many are spelled differently in other years, and some categories hold different things.

A comparison needs its own checking, which hasn't been done.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as the yearly charge for wear on buildings and equipment. Don't compare it with the City's audited financial statements.

## Who has checked it

**No separate person has checked it.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the rules for 2019. The method is the one used for the [2026](2026-budget-restated.md), [2025](2025-budget-restated.md), [2024](2024-budget-restated.md), [2023](2023-budget-restated.md), [2022](2022-budget-restated.md), [2021](2021-budget-restated.md) and [2020](2020-budget-restated.md) statements.

**Three separate Claude sessions reviewed the changes since revision 3,** on 2026-12-29. Another session had made them, following Henrik Bechmann's decisions. The first worked out every line of the statement again from the City's detailed budget, with its own code, and found no wrong figure in it. The second read this whole page and all the words in the new spreadsheet. It found that we gave no source for our main reason, the budget's "cash basis". When we looked for one, we found that the City's budget counts money from reserves as revenue. So the page now says that our rule is our own choice. It also found a sentence that said too much about money for capital projects. The third read the lines that we changed after that, and found reasons that went further than their evidence. We fixed all of these. No separate session has read the last fixes.

**A separate Claude session reviewed the changes of wording since revision 3,** on 2026-12-27. Another session had made them the same day, with Henrik Bechmann's approval of the wording. The review read the changed lines only, not the rest of the page. It found that the list of changes named the wrong section for one of them, and smaller points of wording. Those are fixed.

**A separate Claude session reviewed the change since revision 2,** on 2026-12-21. Another session had made it the same day, following Henrik Bechmann's decision. It changes a name and some notes, but no figure. The review compared revision 3 of the spreadsheet with revision 2, and every number was the same. It also found the amount of the special levies in the City's budget book.

**A separate Claude session reviewed revision 2, which has the changes since revision 1,** on 2026-12-20, together with the changes to the other seven years. Another session had made them the same day, following Henrik Bechmann's decisions. The review worked out every total again from the City's detailed budget, and all of them matched, on this page's statement and in revision 2 of the spreadsheet. It found two problems on this page. Two what-ifs still used the old totals. And one sentence near the top, on all eight pages, said that every change lowers revenues and expenses, though the changes in wording don't. We corrected these after the review, on the same day. Another Claude session read those corrections on 2026-12-28, in an audit of all this work, and found them right.

The review described below came before these changes.

**Claude's own checks, on 2026-12-20:**

- The statement's totals match the ones that another Claude session worked out with separate code, before the rules were approved.
- A script compared the figures and quotes on this page with our data files, the City's detailed budget and the PDF pages cited. The ones that it couldn't test were checked separately.
- Each link under [Sources](#sources) to a PDF on the City's website was tested. Each one returned a file of the same size as our copy.
- The links to the Council agenda items couldn't be tested by a script, because that website refuses automated requests.
- The link that downloads the detailed budget was tested too. It returned a file of the same size as our copy. The City's own copy, on its open data site, is the same size as well.

These aren't a review. The same assistant did the work and the checking, so it could have made the same mistake in both.

**A separate Claude session then reviewed the 2019 figures and this page, also on 2026-12-20.**

- It worked out the statement again from the City's original detailed budget, with its own code. Every line matched to the cent.
- It found each of the City's 19,428 rows in our file once. It found no dropped rows, and no money counted twice.
- It found that the rules had been applied as approved.
- It compared about 150 figures, shares, row numbers and row counts on this page with the detailed budget, and they matched. It found the quotes and figures from City documents on the PDF pages cited, apart from the two sentences below.
- It tested the script with 28 wrong inputs, and the script stopped each time without writing anything.
- It didn't judge whether each rule was the right choice. It also didn't check whether our copies of the City's files still match its website, the links to the Council agenda items, or most of the reasons and sources that only the mapping files give.

**That review led to two changes on this page, but not to any figure in the statement.** They were made later the same day, with the wording that the review suggested. A second Claude session reviewed them the same day, and found that they agree with their sources:

- In [comparing with the budget book](#how-it-compares-with-the-citys-budget-book), the sentence about the City's categories now says that they agree only once the property tax and `Other Subsidies` are counted as the book counts them.
- The sentence about the Budget Committee's schedules now says that it compares revenues.

**The second session also reviewed the [2019 spreadsheet](https://docs.google.com/spreadsheets/d/1Qn6X_vjKb1RttSkGzWPsw_rAzjb-3RfGNgBn5IDM4ek/edit).** It worked out the totals again from the spreadsheet's rows, and all 19,428 City rows matched the detailed budget. It found no wrong figure. Three notes were then corrected before the spreadsheet was published, and the first correction was also made on this page:

- The list of [restricted reserve funds](#estimates-and-open-items) had a wrong amount for Social Housing Federal, which is $2.8 million, and the wrong name for the National Child Benefit Support fund. It also left out the Kids @ Computers Scholarship Project, $1.5 million. The list now has ten funds, $85.9 million in all.
- The note on internal charges cited a page for more than the page says. It now says only that the 2020 budget book shows the 2019 figures adjusted to remove charges between divisions.
- The note on the Green Lane pair now gives the effect on the statement if the pair is internal and comes out: expenses would be $1.9 million lower, and the surplus $1.9 million higher.

A comparison of every cell showed that nothing else in the spreadsheet had changed, apart from the time it was made.

## Check it yourself

1. Open the City's detailed budget, `data/summary by category/source/2019.OperatingBudget.xlsx`. Add up the amount column on the `2019` sheet, without the heading. You should get 0.00. The City lists revenues as negative numbers.
2. Open [2019.normalized-budget.csv](../output/2019.normalized-budget.csv). It has the City's 19,428 rows, each with its original row number, followed by the 6 rows we added, marked `journal`.
3. Add up its `amount` column. You should get 0.00 again.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2019.classification.csv](../mappings/2019.classification.csv). The added rows are explained in [2019.journal-entries.csv](../mappings/2019.journal-entries.csv).
5. Filter on `group` and add up `amount` to check any line in the tables of revenues and expenses. The rule for each row is in `group_rule_id`, and explained in [2019.groups.csv](../mappings/2019.groups.csv).
6. Disagree with a choice? Change `adj_type` or `group` for those rows and add up the totals again.

In [2019.statement.csv](../output/2019.statement.csv), a line with a `group` is part of the line above it that has none. "Net reserves" is a subtotal. Don't add either a second time.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the contents of the file change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2019`. The script stops without writing anything if a row is missing, repeated or different from the City's, if a rule matches other rows than the ones approved, if an approval is missing, or if any total differs from the approved one. The [2026 page](2026-budget-restated.md#check-it-yourself) has the full list of checks.

**Names we added are marked.** `(added)` means that the name is ours. [2019.added-labels.csv](../mappings/2019.added-labels.csv) lists every approved name.

These checks catch accidental changes. They can't tell you whether an approved rule was a good decision.

## Sources

The detailed budget is in this repository. The PDFs aren't, so the links go to the City's website, and the file names are the ones we use. Page numbers on this page are PDF page numbers, which can differ from the numbers printed on the pages.

- City of Toronto, approved operating budget, 2019 (the detailed budget): [2019.OperatingBudget.xlsx](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2019.OperatingBudget.xlsx). The link downloads the file, about 4.1 MB. The City publishes the same file on its [open data site](https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/2c90a5d3-5598-4c02-abf2-169456c8f1f1/resource/27bc496e-1507-4d2e-b9f8-4392b1d44b5c/download/approved-operating-budget-summary-2019.xlsx), under the name `approved-operating-budget-summary-2019.xlsx`. We compared the two on 2026-12-20, and they were the same.
- City of Toronto, [2019 Budget Summary](https://www.toronto.ca/wp-content/uploads/2019/09/968e-2019-Toronto-Budget-Public-Book.pdf) (the budget book): `2019.968e-2019-Toronto-Budget-Public-Book.pdf`
- City of Toronto, [2019 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2020/12/8bd3-YE-2019-AFR-Final-Draft.pdf), for the debt split and development charges: `2019.8bd3-YE-2019-AFR-Final-Draft.pdf`
- City of Toronto, [2025 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2026/08/8df0-2025-CoT-Annual-Financial-Report.pdf), on how the audited statements count money held for a set purpose: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City of Toronto, [2018 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2019/09/9655-SO-DS19-0220_2018FAR_Final_Web.pdf), for the principal due in 2019: `2018.9655-SO-DS19-0220_2018FAR_Final_Web.pdf`
- City of Toronto, [Operating Variance Report for the year ended December 31, 2019](https://www.toronto.ca/legdocs/mmis/2020/bu/bgrd/backgroundfile-158379.pdf), on the refugee program, the dividends and the Parking Authority: `2019.Operating Variance Report Year Ended December 31.backgroundfile-158379.pdf`
- City Council agenda item [2019.EX2.5](https://secure.toronto.ca/council/agenda-item.do?item=2019.EX2.5), the 2019 budget decision (the agenda item history): `2019.Budget.Agenda Item History - 2019.EX2.5.pdf`. This link opens a web page. Our copy is a PDF printed from it, so the page numbers apply only to our copy. The same applies to the decisions on the fee-funded programs: [2019.EX2.2](https://secure.toronto.ca/council/agenda-item.do?item=2019.EX2.2) (Toronto Water), [2019.EX2.3](https://secure.toronto.ca/council/agenda-item.do?item=2019.EX2.3) (Solid Waste) and [2019.EX2.4](https://secure.toronto.ca/council/agenda-item.do?item=2019.EX2.4) (the Parking Authority): `2019.Water.Agenda Item History - 2019.EX2.2.pdf`, `2019.Waste.Agenda Item History - 2019.EX2.3.pdf` and `2019.Parking.Agenda Item History - 2019.EX2.4.pdf`
- City of Toronto, [Reserves and Reserve Funds Balance Forecast](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf), published with the recommended 2019 budget (the reserve forecast): `2019.Briefing Note 2 Appendices Reserves and Reserve Funds Balance Forecast.backgroundfile-129960.pdf`
- City of Toronto, [Budget Committee's detailed schedules](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-130393.pdf), for the recommended budget: `2019.Budget Committee Report Appendix 3 Detailed Schedules.backgroundfile-130393.pdf`
- City of Toronto, [Briefing Note 7, refugee claimant flows and shelter pressures](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129959.pdf): `2019.Briefing Note 7 Refugee Claimant Flows and Shelter Pressures.backgroundfile-129959.pdf`
- City of Toronto, [recommended 2019 budget notes for the Toronto Parking Authority](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129720.pdf), on its surplus and realty taxes: `2019.Toronto Parking Authority.backgroundfile-129720.pdf`
- City of Toronto, [recommended 2019 budget notes for parking tag enforcement and operations](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129943.pdf): `2019.Parking Tags Enforcement and Operations.backgroundfile-129943.pdf`
- City of Toronto, [recommended 2019 budget notes for Solid Waste Management Services](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129711.pdf), on the Green Lane rows and the capital contribution: `2019.Solid Waste Management Services.backgroundfile-129711.pdf`
- City of Toronto, [recommended 2019 budget notes for Parks, Forestry and Recreation](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129698.pdf), which confirm its draw on the Public Realm fund: `2019.Parks, Forestry and Recreation.backgroundfile-129698.pdf`
- City of Toronto, [recommended 2019 budget notes for Toronto Employment and Social Services](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129970.pdf), which we searched for income credits: `2019.Toronto Employment and Social Services.backgroundfile-129970.pdf`
- City of Toronto, [recommended 2019 budget notes for the Toronto Atmospheric Fund](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129939.pdf), which show a budget of $4.7 million that isn't in the detailed budget: `2019.Toronto Atmospheric Fund.backgroundfile-129939.pdf`
- City of Toronto, [2020 Budget Summary](https://www.toronto.ca/wp-content/uploads/2020/08/8de8-2020-city-of-toronto-budget-public-book.pdf), on the charges between divisions and on federal gas tax money: `2020.8de8-2020-city-of-toronto-budget-public-book.pdf`
- City of Toronto, [approved 2020 budget notes for Fleet Services](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), on whom it serves: `2020.Fleet Services.9772-2020-Public-Book-Fleet-V1.pdf`
- City of Toronto, [approved 2020 budget notes for CreateTO](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), on whom it serves and how it is paid for: `2020.CreateTO.9791-2020-Public-Book-CreateTO-V1.pdf`
- City of Toronto, [2026 Budget Summary](https://www.toronto.ca/wp-content/uploads/2026/05/8f04-2026-City-of-Toronto-Budget-Summary.pdf), on Planning Act money: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [approved 2020 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2020/04/97c6-EP-2020-Public-Book-V1.pdf), on the Royal Agricultural Winter Fair: `2020.Exhibition Place.97c6-EP-2020-Public-Book-V1.pdf`
- City of Toronto, [approved 2020 budget notes for the Toronto and Region Conservation Authority](https://www.toronto.ca/wp-content/uploads/2020/04/97c5-TRCA-2020-Public-Book-V1.pdf), which name Toronto Water as the payer: `2020.Toronto and Region Conservation Authority.97c5-TRCA-2020-Public-Book-V1.pdf`
- City of Toronto, [2019 briefing note on contributions to and withdrawals from reserves](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Contributions to and Withdrawals from Reserves.backgroundfile-129912.pdf`
- City of Toronto, [corporate reserve contributions and withdrawals for 2024](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), on the Capital Financing Reserve: `2024.Appendix 3 Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-242118.pdf`
- City of Toronto, approved operating budget summaries for other years: [2020](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2020.OperatingBudget.xlsx), for the Green Lane rows and the charges between divisions, and [2025](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2025.approved-operating-budget-summary-2025.xlsx), for the transit commission's insurance. Each link downloads a file.
