# Toronto's 2020 operating budget: a pro forma normalized statement

This page takes the budget that the City of Toronto approved for 2020 and sets it out as an ordinary income statement: money in, money out, and the difference. We call that **normalized**. We also call it **pro forma**, because it is our version and parts of it are estimated. The City didn't produce it.

Every change is listed here with its evidence, and so are the weak points, so that you can check the result for yourself.

- **The figures are in data files.** The statement is [2020.statement.csv](../output/2020.statement.csv), and every row behind it is in [2020.normalized-budget.csv](../output/2020.normalized-budget.csv).
- **There is a formatted spreadsheet of this statement,** revision 4, to read online as a [Google Sheet](https://docs.google.com/spreadsheets/d/1_RAQBFveyfdEL6mJym0pBpnByhVfL2zBjzsJKyJ8m5k/edit) or download as an [.ods file](https://drive.google.com/file/d/13lR8JZgIVIT0tl5OyOL9HE6pXeJxKscc/view). It has the statement, every change and every row, and a list of the rules we applied. Three earlier versions are still available: revision 3, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1YBaRmVmataoIaWhtlu6DYJFaYFCBOh0rs-q-4vxOpBo/edit) or an [.ods file](https://drive.google.com/file/d/16soi6yUvHOQ4e3cC28VkCc4SJ1YT5U1a/view), revision 2, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1kHJQXljifMN2GDPXUAL-jlHGtaqe02DmTC8qon-SXgI/edit) or an [.ods file](https://drive.google.com/file/d/1F_effzlX4wvKlUSAwv96OFkL-GYWs9hA/view), and revision 1, as a [Google Sheet](https://docs.google.com/spreadsheets/d/1c9-mdBgI0EcMXdwZaIeiLbhXbCnIdfZHxhWnjreIZK0/edit) or an [.ods file](https://drive.google.com/file/d/18SLXZsFV550hvQh9eTohD_UWdrO2jMoF/view). None of them has the [changes since revision 3](#changes-since-revision-3). Revisions 1 and 2 also don't have the [change since revision 2](#changes-since-revision-2), and revision 1 doesn't have the [changes since revision 1](#changes-since-revision-1).
- **Who made it:** Budgetpedia (Henrik Bechmann). It is a draft, prepared with an AI assistant. Separate Claude sessions reviewed the figures and this page, but no separate person has. See [who has checked it](#who-has-checked-it).
- **Statement base: City of Toronto budgets.** The figures are the City's approved plans for the year. They aren't actual results, and they don't come from its audited financial statements.
- **The dollars are nominal.** They are 2020 dollars, not adjusted for inflation.
- **The City's own figures are kept.** Our data file has every row of the City's detailed budget, unchanged, beside our version. On this page, "detailed budget" means the spreadsheet that the City publishes with its approved operating budget.

## Changes since revision 3

These changes were made in all eight years from 2019 to 2026. The first group, made on 2026-12-29, changes some figures. The second, made on 2026-12-27, changes only words.

**The operating surplus is $39.6 million lower: $1,781.7 million, not $1,821.3 million.** Development charges ($38.4 million) and Planning Act money ($1.1 million) that the City takes out of reserve funds no longer count as revenue. The other changes below don't affect it.

- **Money from reserves is now a transfer, with one exception.** The City's budget counts it as revenue. We don't, because it came in earlier. A [new section](#money-from-reserves-is-a-transfer) explains this, and why the City's audited statements differ. If development charges and Planning Act money still counted, the surplus would be $1,821.3 million.
- **The exception is the [provincial gas tax](#5-provincial-gas-tax-counted-as-provincial-money), $91.6 million, which stays in revenue.** The page now says that this is our correction to the City's record, that it is the provincial tax and not the federal one, and that the City's own books count it in two ways.
- **$78.1 million for repairs to social housing now counts as provincial support.** We had taken it off grants and transfers. This too is our correction: the City labels it as a transfer from capital. Its budget notes tie the increase in that transfer to a "fully funded provincial time-limited program". Revenues and expenses are each $78.1 million higher.
- **Most money for capital projects is now under "To capital", even where the City labels it as a contribution to reserves.** This moves the special property tax levies ($132.2 million), what Toronto Water and Solid Waste save for capital projects ($940.0 million) and $1.0 million for childcare buildings. The City labels them as contributions to reserve funds, and we showed them that way too. Its documents say that the money is for capital projects. Some stays under reserves, where the City's label puts it, because we change the City's labels as little as we can. The largest amounts are for the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve.
- **So "Net reserves" is now −$12.4 million. It was $1,100.3 million.** Part of the change is the development charges and Planning Act money. This doesn't mean that the City's reserves shrink by that amount. See [the note on this line](#money-moved-between-the-citys-own-accounts).
- **The reserve and capital lines can now be compared much more closely across the eight years.** The page used to warn against that, and gave a second version of the two lines. We took both out.

**The changes of wording:**

- **Planning Act money is now described as paid by property owners.** The page said "property owners, mostly developers". Where the City's budget books describe this money, the ones for 2019 to 2025 say "property owners", and the 2026 book says "Property Developers". "Mostly" was our word, not the City's.
- **Under [Why bother?](#why-bother), "income or spending" is now "revenue or expenses",** because the figures are budgets, not spending.

**The spreadsheet:** revision 4 has all of these changes. Revision 3 has the old words and figures.

## Changes since revision 2

This change was made on 2026-12-21, in all eight years from 2019 to 2026. No figure changed.

- **The line "Property tax" is now called "Property tax and special levies",** and its note gives the amount of the levies, $132.2 million. They were always in this line. At that time we showed the same money going into reserves. It is now under "To capital". See [money moved between the City's own accounts](#money-moved-between-the-citys-own-accounts).
- **The spreadsheet:** revision 3 has the same change. Revision 2 has the old name and the same figures.

## Changes since revision 1

These changes were made on 2026-12-20, in all eight years from 2019 to 2026. None of them changes the operating surplus. The changes in how money is counted lower revenues and expenses by the same amount.

- **Exhibition Place's $969,110 rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and outsourcing,** because the City pays itself. Revenues and expenses are each $1.0 million lower. See [the Exhibition Place pair](#exhibition-places-rent-subsidy).
- **Payments from City agencies and boards to City programs, and transfers from the Parking Authority to City programs, are now offsets against the programs' costs:** $36.0 million, in 28 rows. Revenues and expenses are each $36.0 million lower. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).
- **Wording:**
  - Planning Act money is now described as paid by property owners, mostly developers, as the budget books say.
  - The note on the corporate fees row gives the figures behind our view that most of it is parking tag revenue.
  - "Treats savings as spending" is now "treats savings as expenses", because the figures are budgets, not spending.
- **The spreadsheet:** its Changes sheet lists the same changes, and also the changes to the spreadsheet's own layout and wording.

Every figure on this page that depends on total revenues or expenses has been updated: the statement, the shares, the tables of offsets and of the steps from the City's totals to ours, and the what-ifs.

## The result

| 2020 approved budget, $ millions | City's detailed budget | Normalized |
|---|---:|---:|
| Revenues | 13,672.5 | 12,448.5 |
| Expenses | 13,672.5 | 10,666.8 |
| **Operating surplus** (revenues less expenses) | **0.0** | **1,781.7** |
| Net internal transfers | not shown | 1,781.7 |
| **Balance** | **0.0** | **0.0** |

**"Operating surplus" here means money from outside the City, less costs paid to people and organizations outside it.** The City uses "operating budget" for something wider. Its version also includes money moved to and from reserves, money moved to capital projects and repayments of debt, and it is set so that nothing is left over.

**This budget is from before the pandemic.** Council approved it on February 19, 2020 (agenda item history, PDF p. 1). It had approved the water and waste budgets on December 17, 2019. The budget book says that the budget's assumptions "were developed before the impacts of the COVID-19 pandemic were know" [sic] (PDF p. 93). So there is no line for COVID-19 support, and these figures don't show what happened later that year.

**The $1,781.7 million is not spare cash.** The budget assigns all of it, and $12.4 million more from reserves:

| Where the surplus goes | $ millions |
|---|---:|
| Capital costs, such as water mains, transit and housing | 1,427.5 |
| Repaying debt | 366.7 |
| Less money from reserves, after contributions to them | −12.4 |
| **Total** | **1,781.7** |

**The City labels some of this capital money as contributions to reserves:** $940.0 million from Toronto Water and Solid Waste (rows 15976 and 12853). We show it as money to capital, as on our pages for 2022 to 2026. [Change 2](#2-reserves-and-capital-counted-as-transfers) has the details.

**About the signs:** on this page, revenues and the surplus are positive. In our data files, as in the City's, revenues are negative and expenses are positive, so the surplus has a minus sign there.

## The idea behind it

Two principles explain the changes on this page.

### First principle: money moved inside the City is neither revenue nor an expense

Draw a circle around the City, and count the money that crosses it. Money that comes in from outside is revenue. Money that goes out to pay for something is an expense. Money that moves from one City account to another never crosses the circle, so it is neither.

**One exception is debt.** Repaying principal does send money out, to lenders. But it repays borrowing and lowers what the City owes, so it isn't counted as an expense. Interest is.

**The City does much the same for its own financial statements.** Its 2020 financial report says that "All intercompany assets and liabilities and sources of financing and expenses have been eliminated in these consolidated financial statements" (PDF p. 66). When the report restates the budget for those statements, it takes out "Debt principal repayments" and "Internal cost recoveries", among other things (PDF p. 95). The City goes further than we do. It also brings in other agencies and corporations, and replaces capital spending with a yearly charge for wear (amortization).

### Second principle: recoveries and discounts reduce the cost or revenue they belong to

When the City gets part of a cost back, the real cost was lower. When it gives back part of a fee, it really earned less. So a supplier discount lowers expenses, and a rebate on waste fees lowers revenue. We call these **offsets**.

**The test:** we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. In a few cases the City's files don't show what an amount recovers, and this page says so.

**An offset never changes the surplus.** It lowers revenues and expenses by the same amount. Offsets are listed under [change 8](#8-recoveries-rebates-and-other-offsets) and [change 9](#9-costs-charged-to-capital-projects).

### Why bother?

The detailed budget is a cash plan that mixes money from outside with money moving between the City's own accounts. That has three effects:

1. **It treats savings as expenses and withdrawals as income.** The $1,492.2 million put into reserves is listed with expenses. The $523.1 million taken out of reserve funds is listed with revenues. The two sides of the budget are equal only because money moved to savings, capital and debt is counted as an expense.
2. **It counts some money twice.** Divisions charge each other about $157 million. The file counts that as an expense of one division and as revenue of another.
3. **It treats some money given back as revenue or expenses.** The $85.4 million of waste fees that the City rebates is listed as an expense. The $200.7 million of costs charged to capital projects is listed as revenue.

## Where the money comes from

| Revenues | $ millions | Share | What's in it |
|---|---:|---:|---|
| Property tax and special levies | 4,522.5 | 36.3% | The levy (4,556.6, including 132.2 from special levies), supplementary taxes (34.0) and a smaller levy (4.6), less tax that isn't expected to be collected (72.8). The special levies go to capital projects |
| User fees and licences | 2,497.3 | 20.1% | Fees, licences and permits (2,583.4), less rebates and refunds (86.0). Transit brings in $1,340.9 million, including $9.2 million from Wheel-Trans. |
| Provincial support | 2,392.4 | 19.2% | Subsidies, $91.6 million of gas tax and $78.1 million for [social housing repairs](#781-million-for-social-housing-repairs-counted-as-provincial-support). The largest amounts are for Toronto Employment & Social Services ($978.0 million) and Children's Services ($462.4 million). |
| Sale of water | 1,308.1 | 10.5% | Water charges |
| Land transfer tax | 794.0 | 6.4% | The City's tax on property sales |
| Federal support | 251.4 | 2.0% | Subsidies. The largest amounts are for Shelter, Support & Housing Administration ($212.3 million) and Children's Services ($28.7 million). Part of it was [requested, not confirmed](#a-judgement-769-million-that-the-city-had-requested). |
| All other revenue | 682.8 | 5.5% | See below |
| **Total** | **12,448.5** | | |

Figures and shares may not add exactly because of rounding.

**All other revenue** combines smaller lines:

| In all other revenue | $ millions |
|---|---:|
| Interest and investment income | 264.8 |
| Fines and penalties | 163.5 |
| Payments in lieu of taxes | 96.4 |
| Other City taxes: the hotel tax that the City keeps (61.6 less 30.0 passed on), a smaller levy (10.2) and the sign tax (9.0) | 50.7 |
| Everything else: sundry revenue and contributions (120.4) and donations (1.7), less the costs of raising corporate revenues (14.7) | 107.4 |
| **Total** | **682.8** |

Every row's group is in the `group` column of [2020.normalized-budget.csv](../output/2020.normalized-budget.csv). The rule that put it there is in `group_rule_id`, and the rules are in [2020.groups.csv](../mappings/2020.groups.csv).

**The City's labels don't name the source of $82.4 million of this revenue.** That is 108 rows labelled only `Sundry Revenue`, `Contrib - Other` or `Cont-Others`. They are 12.1% of this group and 0.7% of all revenues. The largest is $34.4 million in Non-Program Revenues (row 5129). We think that $27.9 million of it is the City's share of casino revenue, because the budget book has that amount on a casino line (PDF p. 106) and no row names it. The files don't explain the other $6.5 million.

**Don't confuse this group with the City's category called `Sundry and Other Revenues`.** The City's category is $7,630.3 million. It holds property tax, the land transfer tax, water charges, fines, investment income and more.

**About these groups:**

- **$1,694.8 million of user fees is labelled only `Fees, Svc Charges`,** in 96 rows. That is 68% of the group. The program usually shows what kind of fee it is. The Toronto Transit Commission's conventional service has $1,331.7 million, in one row. The next largest are Exhibition Place ($42.0 million), Children's Services ($40.2 million), Toronto Water ($36.4 million) and the Toronto Police Service ($36.0 million).
- **$27.3 million of those fees is in the City's corporate revenues (row 5114),** and the file doesn't say what for. We think that most of it is parking tag revenue. The budget book's parking tag revenue, $114.8 million, less the $89.7 million of parking fines in row 5115, leaves $25.1 million. That leaves $2.2 million of the row unexplained. See [parking tags](#parking-tags-as-a-whole).
- **Provincial support includes the gas tax,** which the City labels as a draw from a reserve fund. See [change 5](#5-provincial-gas-tax-counted-as-provincial-money). It also includes [money for social housing repairs](#781-million-for-social-housing-repairs-counted-as-provincial-support), which the City labels as a transfer from capital.
- **Investment income includes a dividend.** The largest row is $232.6 million (row 5120). The budget book shows $125.5 million of interest and investment earnings and $105.0 million of dividend income (PDF p. 106). Those two lines come to $2.0 million less than the row, and we don't know why. The book doesn't name who pays the dividend. We think that it is all from Toronto Hydro, because the City's variance report for 2020 ties its dividend income to "lower Toronto Hydro earnings in 2019" (PDF p. 61). That is an inference, and so is that the dividend is in this row. We treat Toronto Hydro as an outside organization, because its own accounts aren't in the detailed budget. If the dividend were money moved inside the City, revenues would be $12,343.5 million and the surplus $1,676.7 million.
- **$17.0 million in the Toronto Police Service comes from a government that the files don't name.** Row 14784 is `Government Grants`, $6,421,600. Row 14785 is `Grants & Subsidies`, $10,620,500. We count both with sundry revenue and contributions.
- **Fines include $1.45 million that the City lists inside Non-Program Expenditures (row 5094).** It stays revenue, because a fine is paid by someone outside the City.
- **The Property tax and special levies line includes $4.6 million labelled `Tax Levy` inside Non-Program Expenditures (row 5097).** It stays revenue too. The budget book has the same amount, $4,616 thousand, as both a cost and a revenue, for tax rebates to registered charities (PDF pp. 104 and 106). So we think that this levy pays for those rebates. That is an inference.

### A judgement: $76.9 million that the City had requested

The budget counts on $76.9 million from the federal government for refugees in the City's shelters. The City had asked for the money, but the budget documents don't say that it was confirmed.

- **The City says so.** The budget book reads: "The 2020 budget, includes a request of $76.9 million to the Government of Canada for financial assistance to sustain the Refugee Response program in 2020." (PDF p. 199)
- **We think that it is in row 9800.** That row is $83,593,850.11, labelled `Fed Grants/Subs`, in Shelter, Support & Housing Administration. It is a third of all federal support. The row doesn't mention refugees, so this is an inference. The data file flags it (C31).
- **The rest of the row is probably for refugees too.** The same page of the book has another $6.3 million of federal money, for the regional refugee response, which the City passes on to neighbouring municipalities. With the $76.9 million, that is $83.2 million, close to the row's $83.6 million. The book describes only the $76.9 million as a request.
- **The year's results don't give an amount.** The City's variance report for 2020 says that Shelter's revenue was $65.9 million over budget, because of COVID-19 support. It says that this was "partially offset by lower than plan revenue recognition for Refugee Response program" and for housing projects (PDF p. 27). It also reports savings in the refugee program's costs.

**What we did:** we left the row in federal support, as the City labels it. This is a budget, and Council approved it with the money in it.

**What it would change:** without the $76.9 million, and with the same expenses, revenues are $12,371.6 million and the surplus is $1,704.8 million. That is 4.3% lower.

## Where the money goes

| Expenses | $ millions | Share | What's in it |
|---|---:|---:|---|
| Direct service costs | 6,904.4 | 64.7% | Salaries and benefits (6,092.5); materials, supplies and equipment (797.5); insurance, rent, property tax, phones, training and travel (203.9); general financial expenses (11.3); less costs charged to capital projects (200.7) |
| Outsourcing | 1,907.8 | 17.9% | Contracted services (1,325.5), which include day care (518.3) and per diems for shelter (106.7); other services (472.8); consultants and other professional services (46.1); property assessment (45.9); repairs and maintenance (18.5); less [the rent subsidy that Exhibition Place receives from the City](#exhibition-places-rent-subsidy) (1.0) |
| Grants and transfers | 1,716.5 | 16.1% | Payments to people and organizations. The largest are subsidies to nonprofits 558.7, shelter supplements 361.2, basic needs 342.8 and grants 222.2. The total is after a reduction of 44.0 labelled `Income Credits`. |
| Debt interest | 300.0 | 2.8% | An estimate. See [change 1](#1-debt-payments-split-in-two). |
| Offsets | −160.8 | −1.5% | Costs that others pay back, including City agencies and boards, and some corporate amounts. See [change 8](#8-recoveries-rebates-and-other-offsets). |
| Internal charges | −1.2 | 0.0% | Charges between divisions, less what the divisions recover. They should cancel, and [in 2020 they don't](#the-internal-charges-dont-cancel). |
| **Total** | **10,666.8** | | |

Figures and shares may not add exactly because of rounding.

**The purpose of $302.3 million of outsourcing isn't known.** That is 183 rows labelled only `Other Expenses`. They are 15.8% of outsourcing and 2.8% of all expenses. The largest amounts are in the Toronto Transit Commission ($165.7 million, in one row), the Toronto Police Service ($41.4 million), the Toronto Parking Authority ($25.1 million) and Exhibition Place ($15.8 million). Three other labels are almost as vague: `Contr Srv - General`, `Services & Rents-Gen` and `Other Services`. With them, the total is $512.3 million, or 26.9% of outsourcing.

**The files don't explain $142.7 million of corporate pay and benefits either.** Three rows are in the corporate program Non-Program Expenditures. They are 2.1% of direct service costs.

| Row | Label | $ |
|---:|---|---:|
| 5066 | `Full Time Reg Py Sap` | 58,140,618.48 |
| 5051 | `Benefits To Be Dist` | 53,009,900.00 |
| 5086 | `Sick Pay` | 31,500,000.00 |

**The sick pay may come out of savings.** The City planned to take the same amount, $31,500 thousand, from its Sick Leave Reserve Fund for the same program (reserve forecast, PDF p. 7). So we think that the fund pays for row 5086. That is an inference. It leaves $111.2 million in the other two rows.

The budget book's table for that program has no line for salaries (PDF p. 104). It does have lines for parking tag enforcement and for employee liabilities, so part of the money may be the police parking enforcement unit's, and part may be the cost of benefits. That is an inference. We count the rows as direct service costs, as the City lists them. If none of this money left the City in 2020, expenses would be $10,524.2 million and the surplus $1,924.4 million.

**The groups are judgements.** These are the ones that could be argued either way:

- **Hotel rooms for shelter, $33.7 million, are in outsourcing (row 9723).** They have their own label. Other shelter rent, $7.6 million, is in direct service costs (row 9770), because its label is for ordinary rent. Our 2021 page treats shelter rentals differently, because the labels differ.
- **General financial expenses, $11.3 million, are in direct service costs.** The label is `Finance Exp General`, in five rows. The Toronto Transit Commission has $9.6 million of it and TO Live has $1.6 million. We think that the Commission's is mostly insurance and claims, because in the 2025 detailed budget it has `Insurance` rows instead. That is an inference.
- **Property assessment, $45.9 million, is in outsourcing (row 5083).** The City lists it under `Other Expenditures`. It pays for a service, so we count it as one.

The groups don't affect the totals. Each row is in exactly one group.

**One amount among the expenses is negative, and the files don't explain it.** Row 13973 is −$44,000,000.00, labelled `Income Credits`, in Toronto Employment & Social Services. It lowers grants and transfers by $44.0 million. The label could mean money that people on social assistance earn or receive, which lowers what the City pays them. That is only a guess. The program's approved budget notes don't mention income credits. If the row is really revenue, revenues and expenses would each be $44.0 million higher. The surplus wouldn't change. The detailed budget has no other negative expense, and no positive revenue.

### $78.1 million for social housing repairs, counted as provincial support

Row 10217 is $78,063,187.02 in Shelter, Support & Housing Administration. The City lists it with revenues, as a transfer from capital. Most transfers of that kind pay back staff costs, and we take those off direct service costs. This one is different: the City's documents point to the province. So we count it as provincial support (C38). **This is our correction to the City's record.**

**The evidence:**

- The program's approved budget notes explain why transfers from capital rise in 2020: "Implementation costs of a fully funded provincial time-limited program ($38.1 million)" (PDF p. 9). The budget book has the same words (PDF p. 199). The $38.1 million is the increase over what the program expected to receive in 2019, $44.0 million, not the whole amount.
- The notes show $78,011 thousand of provincial financing for the program's capital projects in 2020 (PDF p. 15), and a project labelled "TCHC-SHAIP" of the same amount (PDF p. 27). The row is $52 thousand more.
- The budget book puts "Social Housing Capital Projects" under "provincial time-limited programs" (PDF p. 199).

**Year to year:** in the program's table of revenues, provincial subsidies fall from $205.1 million (expected for 2019) to $184.5 million, while transfers from capital rise from $44.0 million to $85.7 million (PDF p. 198). In the 2021 detailed budget, transfers from capital are down to $7.4 million (rows 9640, 9816 and 10001). The 2020 budget book also says that $76 million of 2019's funding was "expected to be deferred to 2020" (PDF p. 222). So some provincial money seems to change its label in 2020.

**What stays uncertain:** no document says outright that this row is provincial money, and none explains the $52 thousand. We think that the money pays for repairs at Toronto Community Housing.

**What it would change:** if it came off grants instead, as on this page before 2026-12-29, revenues would be $12,370.5 million and expenses $10,588.8 million, each $78.1 million lower. The surplus is the same.

**Comparing with other years:** the province's support for social housing in this program was $193.7 million in 2019, $138.9 million in 2020 with this row, and $31.2 million in 2021.

### Parking tags as a whole

Parking tag money is spread over several places. The budget book brings it together:

| Parking tags, $ thousands | Amount | Source |
|---|---:|---|
| Revenue | 114,840 | Budget book, PDF p. 106 |
| Enforcement and operations | 62,112 | Budget book, PDF p. 104 |
| **Difference** | **52,728** | |

**What we can trace:**

- **Fines:** $89.7 million (row 5115), in fines and penalties.
- **Fees:** the other $25.1 million is probably in row 5114, in user fees. That is an inference, from the book's total.
- **The enforcement unit:** $50,768.5 thousand, in the police parking enforcement unit's approved budget notes (PDF p. 4). No row names the unit.
- **Payments to the Province:** $11.3 million (row 5079, `Pmts To Prov.`). With the unit, they add up to the book's $62,112 thousand. That they belong together is an inference.

**What we can't check:** the City published a briefing note on parking tags in some other years. We found none for 2020, so we have no second source for the fees. The Office of the Controller also has a service called `RS-Parking Ticket`, with $3.2 million of expenses. We don't know whether the book's costs should include it.

## Money moved between the City's own accounts

| Internal transfers | $ millions |
|---|---:|
| Contributions to reserves | 419.0 |
| Contributions from reserves | −431.5 |
| *Net reserves* | *−12.4* |
| To capital | 1,427.5 |
| Parking Authority dividend (54.7 paid, 54.7 received) | 0.0 |
| Debt principal | 366.7 |
| **Net internal transfers** | **1,781.7** |

Net reserves is a subtotal of the two lines above it. It is negative, so the budget takes $12.4 million more out of reserves than this line shows going in.

**It doesn't mean that the City's reserves shrink by that amount.** This statement can't show how reserves change, for two reasons:

- **Some money for reserve funds is in "To capital".** The special levies, for example, go into funds that pay for transit and housing projects.
- **Some withdrawals are of money that never came in through the operating budget.** Development charges are the clearest example: they go straight into a reserve fund.

The City's [forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2020/ex/bgrd/backgroundfile-146010.pdf) gives the balances of the funds.

**Some money for capital is still in "Contributions to reserves".** Row 5101 ($68.0 million) includes $40.0 million that the City's reserve forecast shows going into the Capital Financing Reserve (PDF p. 1), which "provides financing for capital projects that would otherwise be financed through the issuance of debentures" ([2019 briefing note](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), PDF p. 5). We leave it there, because the row doesn't name the fund, and some of the fund's money goes back to the operating budget: $0.3 million a year in the [2019 forecast](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf) (PDF p. 1), and $16.0 million in 2024 ([staff's 2024 list](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), PDF p. 1).

Contributions from reserves leaves out one withdrawal, the provincial gas tax, which we count as revenue. It includes development charges and Planning Act money. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer).

**Not all of the $419.0 million going into reserves is savings.** $160.8 million is for insurance, vehicles and equipment, and sick leave. See [weak points](#weak-points).

**The $1,427.5 million to capital has five parts:**

- **$940.0 million is for the capital projects of Toronto Water and Solid Waste.** See [change 2](#2-reserves-and-capital-counted-as-transfers).
- **$338.9 million is from the seven rows that the City labels as contributions to capital.** They are $343.5 million, less the $4.5 million in [change 3](#3-a-contribution-from-current-counted-as-a-transfer). Almost all of it is row 211, $339.2 million. That row and the $1.0 million below add up to $340.2 million, which is what the budget book calls "Capital from Current" (PDF p. 104): money from the operating budget that pays for capital projects.
- **$132.2 million comes from special property tax levies** for transit and housing projects (row 5134): $91.5 million for the City Building Fund and $40.7 million for the Scarborough subway (budget book, PDF p. 102). It is also revenue, in the Property tax and special levies line.
- **$15.4 million is what we think the Parking Authority keeps for its own projects.** See [change 4](#4-the-parking-authoritys-surplus).
- **$1.0 million goes to a reserve for childcare buildings** (row 212).

**The City labels some of this money as contributions to reserve funds:** the money from Toronto Water and Solid Waste, the special levies and the money for childcare buildings. We put it here because the City's documents say that it is for capital projects. Our data files keep the City's label beside ours.

Some of the money in these funds may come back to the operating budget later, to pay for debt on the same projects.

## What was changed

Each change has a rule number, such as C17 or J04. The rules, with their reasons and sources, are in [2020.classification.csv](../mappings/2020.classification.csv) and [2020.journal-entries.csv](../mappings/2020.journal-entries.csv).

**No money is missing from the 2020 detailed budget.** In 2022 and later, the City's file doesn't balance, and our pages for those years add the surpluses of three programs. The 2020 file already has them, so we added no money here. The only rows we added split three of the City's rows into parts (changes 1, 4 and 5).

### 1. Debt payments split in two

The detailed budget has one row for debt charges, $666.7 million (row 214). Interest is a cost. Repaying what was borrowed is not. We split the row into $300.0 million of interest (45%) and $366.7 million of principal (J04).

**This split is an estimate.** The City's budget files don't give one for this row. There are two pieces of evidence for it:

- **The City's 2020 financial report takes principal out of the budget.** To show the budget on the same basis as its statements, the report removes "Debt principal repayments ($368)", in millions of dollars (PDF p. 95). That is 55% of the row, which leaves 45% for interest. The report seems to be restating this budget, because the same list removes "Internal cost recoveries ($157)". The detailed budget's recoveries between divisions are $157.3 million.
- **The budget book gives almost the same figure.** It lists "2020 sinking fund levies of $366,894,362.71" (PDF p. 100). A sinking fund is money set aside each year to repay debt when it comes due. That is also 55% of the row.

**What it would change:** each percentage point moves $6.7 million between interest and principal. With our 2021 page's share for principal, 60%, interest is $266.7 million and the surplus is $1,815.0 million. That is $33.3 million higher.

**The case against:** the report also says that "2020 principal repayments total $402", in millions, which is 60% of the row (PDF p. 81). But that covers the City and its agencies together, so it may include debt that isn't in row 214.

### 2. Reserves and capital counted as transfers

Money put into reserves or capital projects is no longer an expense. The City lists $1,492.2 million going into reserves, in 357 rows, and $343.5 million going to capital, in 7 rows. We show $419.0 million of the two together as contributions to reserves, and $1,416.6 million as money to capital (C02 to C05, C36, C37 and C42).

Money taken out of reserves is no longer revenue (C01). The City lists $523.1 million of withdrawals. We count $431.5 million as transfers. The rest is the one exception, the provincial gas tax, which [change 5](#5-provincial-gas-tax-counted-as-provincial-money) explains.

**The largest part of the money to capital is from Toronto Water and Solid Waste.** Both programs are paid for by fees, and both have money left over for their capital projects. These two rows hold it:

| Row | Program | $ |
|---:|---|---:|
| 15976 | Toronto Water | 921,210,058.62 |
| 12853 | Solid Waste Management Services | 18,800,225.50 |

- **The City uses both names.** The detailed budget lists these rows as contributions to reserve funds. The reserve forecast shows $18,800 thousand going into Solid Waste's fund (PDF p. 21), and $930,012 thousand into the water and wastewater capital funds, including interest (PDF p. 24). The budget book calls each one a "Capital Contribution" (PDF pp. 344 and 304).
- **We follow the purpose, not the label.** The budget book says that this money is for capital. So it is in "To capital" on this page. Our data files keep the City's label beside ours.
- **From 2022 on, the files leave this money out.** We had to add it, and we show it going to capital projects in those years too. So the two lines can be compared much more closely across the eight years.

Solid Waste's other contributions to reserves aren't part of this. Some are for vehicles and insurance. The largest, $19.1 million (row 12225), doesn't name its fund. Most of it must be for the program's debt: the City's [2020 reserve forecast](https://www.toronto.ca/legdocs/mmis/2020/ex/bgrd/backgroundfile-146010.pdf) shows $30.5 million going into the Solid Waste Debt fund (PDF p. 21), and only $7.8 million into the program's three other funds that these rows could be for (PDF pp. 20 and 21).

### 3. A contribution from current, counted as a transfer

Row 217 is $4.5 million labelled `Cont From Current`, in Capital & Corporate Financing. The City lists it with revenues. "Contribution from current" is money that Council directs from the operating budget to capital projects. Here some of it comes back, so we take it off the money going to capital (C27).

**Council's decision explains $2.773 million of the $4.510 million.** It makes three uses of capital money left over from earlier years: $1.070 million, $0.858 million and $0.845 million (PDF pp. 5, 20 and 23). The first is called a "one-time recovery from unutilized prior year capital from current funding" (PDF p. 5). That the other $1.737 million is the same kind of money is an inference.

**What it would change:** if the money came from outside, revenues and the surplus would each be $4.5 million higher.

### 4. The Parking Authority's surplus

The Toronto Parking Authority plans to earn $70.1 million more than it spends (budget notes, PDF p. 2). The City lists that surplus as an expense of the Authority, labelled `Trns-Local Bds & Agc` (row 14758, $70,099,999.78). A surplus isn't a cost, and the money stays with the City or its Authority. So we count it as a transfer (C30), in two parts (J03):

| Part | $ | Where we put it |
|---|---:|---|
| The dividend to the City | 54,739,143.30 | Cancels with row 5133, where the City lists the same amount as revenue (C12) |
| The rest | 15,360,856.48 | To capital |

**The first part is clear.** Row 5133 is labelled `Trans Fr Parking`, and the budget book shows the same $54,739 thousand coming from the Parking Authority (PDF p. 106).

**The second part is an inference.** The City's files don't say where the $15.4 million goes. The Authority's budget notes show that it pays for most of its capital projects from its own earnings (PDF p. 12). So we think that it keeps the money for them.

**What it would change:** with row 14758 left as an expense, the surplus would be $70.1 million lower, at $1,711.6 million.

### Money from reserves is a transfer

**We don't count money from reserves as revenue. The City's budget does.** The detailed budget lists these withdrawals among its revenues. We want to show what comes in and goes out in a year. Money in a reserve came in earlier, so we show a draw as an internal transfer.

**The one exception is the provincial gas tax,** $91.6 million. The province pays it, and it goes into a reserve fund and out again. We count it as provincial support. **This is our correction to the City's record,** and we keep such corrections to a minimum. See [the gas tax](#5-provincial-gas-tax-counted-as-provincial-money).

**Development charges and Planning Act money** come from developers and other property owners, for set purposes. Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. We treat Planning Act money in the same way.

**The City's audited financial statements work differently.** They count money held for a set purpose as "deferred revenue", a liability, when it arrives, and as revenue only when it is spent on that purpose. The City's 2025 financial report says that "obligatory reserve funds are classified as a liability known as deferred revenues" (PDF p. 9). So the two can't be compared line by line.

**What our choice changes:**

- If development charges and Planning Act money counted as revenue, revenues and the surplus would each be $39.6 million higher, and the surplus would be $1,821.3 million. This page counted them that way before 2026-12-29.
- If the gas tax were a transfer too, revenues and the surplus would each be $91.6 million lower, and the surplus would be $1,690.1 million.

### 5. Provincial gas tax counted as provincial money

**This is our correction to the City's record.** The province gives the City a share of its gas tax. The detailed budget lists it inside a withdrawal from reserves, and no row names it. We found it by comparing the detailed budget with the City's other documents. We took $91.6 million out of the withdrawal and counted it as revenue from the province, although other [money from reserves is a transfer](#money-from-reserves-is-a-transfer). This raises the surplus by $91.6 million.

Row 5113 is $92,324,700.20. The City lists it as a draw from a reserve fund. We split it (J05):

- **$91,600,000 is provincial gas tax.** The budget book has that amount on a gas tax line (PDF p. 106). The reserve forecast shows it coming into a fund and going out again in the same year (PDF p. 9). The Province pays it, so we count it as provincial support.
- **$724,700.20 is a reserve draw.** It matches two sick leave amounts in the forecast, $545 thousand and $180 thousand (PDF pp. 7 and 16).

**Why we make an exception:** the province pays the money every year. The City's budget books list it among the City's corporate revenues, and its reserve forecast shows the same amount going into the gas tax fund and out of it in the same year (PDF p. 9).

**This is the provincial gas tax, not the federal one.** The budget book for every year from 2019 to 2026 has a line of $91.6 million for it among the City's corporate revenues, called "Provincial Gas Tax" or "Provincial Revenue". The City's books count it in two ways. In their tables by category, the books for 2019 to 2023 count it as a withdrawal from reserves, and the books for 2024 to 2026 count it with provincial subsidies. No row in the detailed budget names federal gas tax money. The one amount that we found, $167 million in 2020, is part of new funding for the TTC's capital projects (2020 budget book, PDF p. 703), so it belongs to the capital budget.

**What it would change:** if the gas tax were a transfer, revenues would be $12,356.9 million and the surplus $1,690.1 million.

### 6. Development charges counted as a transfer

Nine rows, $38.4 million, are labelled as draws from development charge reserve funds (C17). Developers pay these charges. The budget book says that "Development charges are fees collected from developers at the time a building permit is issued" (PDF p. 47). Development charges go straight into a reserve fund, so the operating budget shows them only when they are drawn out, and we count that as a transfer, like any other money from reserves. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer). The budget book counts these amounts as money drawn from reserves too (PDF p. 109).

**Most development charges pay for capital projects directly, and aren't in these figures.** The City's forecast of reserve balances for 2020 shows about $386 million leaving these funds, for the operating and capital budgets together (PDF pp. 9 to 11; the sum is ours). The operating budget uses about a tenth of that, $38.4 million. Of that, $20.0 million pays debt charges. Paying for debt is another way to pay for capital projects, over a longer time. Another $13.3 million is for housing. We haven't found what that part pays for.

| Program | Rows | $ |
|---|---|---:|
| Capital & Corporate Financing | 216 | 20,000,000.00 |
| Shelter, Support & Housing Administration | 10058 | 13,347,800.00 |
| Toronto Public Library | 15573, 15603, 15632 | 4,301,411.00 |
| Office of the Controller | 6988 | 591,507.48 |
| Toronto Water | 15971 | 195,000.00 |
| Two rows of less than a dollar | 5858, 5859 | 0.46 |
| **Total** | | **38,435,718.94** |

**The case against:** the money comes from outside the City, and the operating budget never shows it as revenue. The City's audited statements count it as revenue when it is used (2020 financial report, PDF p. 68). If we did that, revenues and the surplus would each be $38.4 million higher. This page did so before 2026-12-29.

### 7. Planning Act money counted as a transfer

Thirteen rows, $1.1 million, are draws from funds that hold money paid under the Planning Act by property owners (C19). The budget book describes it as "Contributions from property owners" (PDF p. 52). The 2026 budget book calls the same kind of money "Contributions from Property Developers" (2026 budget book, PDF p. 80). We count it as a transfer, like development charges. If we counted it as revenue, revenues and the surplus would each be $1.1 million higher. This page did so before 2026-12-29.

### 8. Recoveries, rebates and other offsets

Each offset lowers revenues and expenses by the same amount. None changes the surplus.

| Offset | $ millions | Rule |
|---|---:|---|
| Costs charged to capital projects ([change 9](#9-costs-charged-to-capital-projects)) | 200.7 | C20 |
| Charges between divisions | 157.3 | C06 |
| Costs that others pay back, and supplier discounts | 112.9 | C07, C08, C09, C25 |
| Rebates and refunds of fees, mostly for waste collection (85.4, row 5089) | 86.0 | C10, C11 |
| Property tax that isn't expected to be collected (71.3 of it in row 5087) | 72.8 | C13 |
| Hotel tax passed on (row 5105) | 30.0 | C14 |
| Costs of raising corporate revenues | 14.7 | C15 |
| [Payments from "current"](#payments-labelled-from-and-to-current) | 9.9 | C28 |
| Corporate fees and sundry revenue that lower expenses | 6.7 | C16, C22 |
| Toronto Water's payment for the conservation authority (row 13256) | 5.2 | C18 |
| [Payments from City agencies and boards](#payments-from-city-agencies-and-boards) | 36.0 | C35 |
| [Exhibition Place's rent subsidy](#exhibition-places-rent-subsidy) (row 3507) | 1.0 | C34 |
| **Total** | **733.2** | |

#### The internal charges don't cancel

When one division charges another, the amount charged and the amount recovered should be equal. In 2020 the City's divisions plan to recover $1,161,032.56 more than they are charged. The gap is in the City's budget. We didn't adjust it, and it has its own line in the statement.

| | Recovered, $ | Charged, $ | Gap, $ |
|---|---:|---:|---:|
| Rows that the City labels as inter-divisional | 157,281,824.52 | 156,994,848.94 | 286,975.58 |
| Thirteen rows labelled from or to "current" | 9,871,104.55 | 8,997,047.57 | 874,056.98 |
| **Total** | **167,152,929.07** | **165,991,896.51** | **1,161,032.56** |

**The first part is in two places.** The label on each recovery names the division that pays. The others plan to recover $206,359.07 more from Toronto Water than it is charged, and $80,617.97 more from Solid Waste. The differences for all the other payers add up to less than $2. The files don't say which side is right.

**What it would change:** if the City had budgeted the two sides equally, the surplus would be up to $1.2 million lower, or 0.1%.

#### Payments labelled from and to "current"

Thirteen rows are labelled `Cont From Current` or `Cont To Current`, but they aren't money for capital. They seem to be City programs paying each other. We count them as charges between divisions (C28 and C29). Only the first two match:

| Row | Program | Side | $ |
|---:|---|---|---:|
| 14780 | Toronto Police Service | Receives | 7,249,800.00 |
| 4380 | Legal Services | Pays | 7,249,800.00 |
| 4405 | Legal Services | Receives | 2,045,604.55 |
| 4362 | Legal Services | Receives | 575,700.00 |
| 1438 | Corporate Real Estate Management | Pays | 1,412,310.57 |
| 7128, 7304, 7494, 7673 | Parks, Forestry & Recreation | Pays | 251,937.00 |
| 1759, 1827, 1888, 1959 | Court Services | Pays | 83,000.00 |

**The evidence:** the 2019 detailed budget has similar arrangements under the City's inter-divisional labels. There, the police recover $6,852,700 under `IDR-Legal` (row 14806 of that file), and Legal Services recovers $575,700 under `IDR-Police` (row 14258). For the other rows it is our judgement.

**If you count all thirteen as the City lists them,** revenues are $12,458.4 million and expenses $10,676.7 million. The surplus is the same.

#### Corporate amounts that lower expenses

Some corporate rows have labels too general to show what they are. These ones lower expenses. If they are really revenue, revenues and expenses would each be higher by the amount shown. The surplus wouldn't change.

| Row | Label | $ | What we know |
|---:|---|---:|---|
| 5093 | `Fees, Svc Charges` | 5,685,429.60 | Inside Non-Program Expenditures. Not explained |
| 222 | `Rec.From Abcs-Loan R` | 3,366,741.09 | The label suggests loan repayments from the City's agencies. The files don't say which |
| 220 | `Other Recoveries` | 3,169,334.00 | Not explained |
| 5096 | `Sundry Revenue` | 1,000,000.00 | Inside Non-Program Expenditures. Not explained |
| 5124 | `Other Recoveries` | 500,000.00 | Not explained |
| 5095 | `Other Recoveries` | 250,000.00 | Not explained |

Together they are $14.0 million, or 0.1% of expenses.

#### Payments from City agencies and boards

City programs list $36.0 million of revenue from the City's own agencies and boards, in 28 rows (C35). Most of it, $29.0 million in 22 rows, is labelled `Cont - Local Boards`. The rest, $7.0 million in 6 rows, is labelled `Trans Fr Parking`: money from the Toronto Parking Authority to City programs. That isn't the Authority's dividend to the City, row 5133, which is in [change 4](#4-the-parking-authoritys-surplus).

| Program | Rows | $ millions |
|---|---:|---:|
| CreateTO (rows 2041 and 2044) | 2 | 13.9 |
| Fleet Services | 4 | 7.2 |
| Transportation Services, all from the Parking Authority (row 17007) | 1 | 4.7 |
| Legal Services | 3 | 4.4 |
| Corporate Real Estate Management | 6 | 4.0 |
| Engineering & Construction Services | 3 | 0.9 |
| Six other programs | 9 | 0.9 |
| **Total** | **28** | **36.0** |

Figures may not add exactly because of rounding.

- **What the files show:** the largest programs here serve the City's agencies and boards. Fleet Services manages fuel for "City Divisions and Agencies including Toronto Parking Authority, Toronto Public Library, Toronto Community Housing Corp, Toronto Transit Commission, Toronto Zoo, and the Exhibition Place" ([2020 Fleet Services notes](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), PDF p. 1). CreateTO, the City's real estate agency, serves "City Divisions, Agencies and Corporations" ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 1), and its whole budget is paid for by its revenue: $14.409 million gross, $0.0 million net ([2020 CreateTO notes](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), PDF p. 4).
- **What we infer:** the payers are probably City agencies and boards, inside the circle. No expense row in another program matches these amounts, so the files don't show who pays.
- **What we did:** we count the money as a recovery of the programs' own costs, and set it against their expenses on the Offsets line (C35). It passes our offset test: it pays the program back for a service it provides, whoever the payer is. Revenues and expenses are each $36.0 million lower. In revision 1 it was revenue.
- **The weak point:** some payers, such as Toronto Community Housing, are outside the circle as we draw it. For that part, revenues and expenses are both too low. The surplus is the same either way.

#### Exhibition Place's rent subsidy

Row 3507 is revenue labelled `Munic Grants/Subs`, and row 3501 is an expense labelled `Misc`, both in Exhibition Place. Each is $969,110. A footnote in the program's budget notes reads "City subsidies for Royal Agricultural Winter Fair (RAWF) space rental fee" (PDF p. 17). The same pair is in every year from 2019 to 2026. So the City seems to pay the fair's rent to its own Exhibition Place, and the money never leaves the City.

We set the revenue against the expense, in outsourcing (C34). Revenues and expenses are each $1.0 million lower, and the surplus doesn't change. In revision 1 both rows were left as the City lists them.

#### The other offsets

- **Costs that others pay back, $112.9 million.** This is 70 rows of `Other Recoveries` ($63.2 million), 24 rows with more exact labels ($45.7 million), the loan repayments above and 9 rows of supplier discounts ($0.7 million). The label `Other Recoveries` doesn't say who pays. If some of these payers are other City programs, the result is the same.
- **Property tax that won't be collected.** Row 5087 is $71.3 million. After the $4.6 million levy in the same program, that is $66.7 million. The budget book has $65.4 million (PDF p. 104). The files don't explain the other $1.3 million.
- **The hotel tax, $61.6 million.** The City passes on $30.0 million of it, so we count the $31.5 million that it keeps.
- **Costs of raising corporate revenues, $14.7 million.** Two thirds of it is row 5107, $9.8 million, labelled only `Other Expenses`. The files don't say what it pays for. If it is an ordinary cost, revenues and expenses would each be $9.8 million higher.
- **The conservation authority, $5.2 million.** Toronto Water pays this amount toward the Toronto and Region Conservation Authority (budget notes, PDF p. 7). The same money is an expense of Toronto Water (row 15966) and revenue in the conservation authority's program (row 13256), so it would be counted twice.

### 9. Costs charged to capital projects

The City lists $278.8 million of `Transfers From Capital` as revenue, in 135 rows. In 134 of them, $200.7 million, it is operating costs that the City charges to its capital projects, mostly for staff. The budget book says that "The expenditures for Capital Positions are included in the Operating Budget with full recovery from Capital projects" (PDF p. 728). The money doesn't come from outside, so we take it off direct service costs (C20). The largest amounts are in Engineering & Construction Services ($55.6 million), Transportation Services ($34.8 million) and the City's technology division ($22.0 million).

The other row, $78.1 million, is different. We count it as [provincial support for social housing repairs](#781-million-for-social-housing-repairs-counted-as-provincial-support).

**What it would change:** without this change, revenues would be $12,649.3 million and expenses $10,867.6 million. The surplus is the same. If you count the money as a transfer instead, the surplus is $1,581.0 million, because the full cost stays in expenses.

## From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| **City's detailed budget** | **13,672.5** | **13,672.5** |
| Reserves, leaving provincial gas tax in revenues (changes 2 and 5) | −431.5 | −419.0 |
| Money to capital, including the special levies and what Toronto Water and Solid Waste put aside (changes 2 and 3) | −4.5 | −1,416.6 |
| Parking Authority's dividend and surplus (change 4) | −54.7 | −70.1 |
| Debt principal (change 1) | | −366.7 |
| Costs charged to capital projects (change 9) | −200.7 | −200.7 |
| Charges between divisions, with payments from "current" (change 8) | −167.2 | −167.2 |
| Costs that others pay back, and discounts (change 8) | −112.9 | −112.9 |
| Rebates, refunds and uncollected tax (change 8) | −158.8 | −158.8 |
| Corporate costs and revenues set against each other, with the hotel tax (change 8) | −51.4 | −51.4 |
| Conservation authority (change 8) | −5.2 | −5.2 |
| Payments from City agencies and boards (change 8) | −36.0 | −36.0 |
| Exhibition Place's rent subsidy (change 8) | −1.0 | −1.0 |
| **Normalized** | **12,448.5** | **10,666.8** |

Figures may not add exactly because of rounding. The gas tax and the money for social housing repairs have no lines here, because the City already lists them as revenue, under other names.

[2020.reconciliation.csv](../output/2020.reconciliation.csv) has every step to the cent. To see how each of the City's 17 categories was treated, start with [2020.by-category.csv](../output/2020.by-category.csv).

## How it compares with the City's budget book

The budget book is the City's printed summary of the approved budget. Its total is lower than the detailed budget's.

**The whole difference is explained:**

| $ thousands | Amount | Budget book, PDF page |
|---|---:|---|
| Budget book's total | 13,534,664 | 104 |
| Special levy for the City Building Fund | 91,461 | 102 |
| Special levy for the Scarborough subway | 40,699 | 102 |
| Toronto Atmospheric Fund | 5,630 | 625 |
| **Detailed budget** | **13,672,454** | |

Several large amounts agree to the nearest thousand dollars:

| $ thousands | Detailed budget | Budget book | PDF page |
|---|---:|---:|---|
| Debt charges (row 214) | 666,665 | 666,665 | 104 |
| Toronto Water's contribution for capital (row 15976) | 921,210 | 921,210 | 347 |
| Solid Waste's contribution for capital (row 12853) | 18,800 | 18,800 | 308 |
| Parking Authority's dividend (row 5133) | 54,739 | 54,739 | 106 |
| Provincial subsidies, without the three fee-funded programs | 2,195,958 | 2,195,958 | 109 |
| Federal subsidies, without them | 251,398 | 251,398 | 109 |
| Withdrawals from reserves, without them | 515,898 | 515,898 | 109 |
| Transfers from capital, without them | 264,365 | 264,365 | 109 |

The fee-funded programs are Toronto Water, Solid Waste Management Services and the Toronto Parking Authority.

**Some amounts don't agree, and the files don't explain why:**

- **$12.2 million is in salaries in the book and in services in the detailed budget.** For salaries and benefits, the book has $5,785,299 thousand (PDF p. 109) and the detailed budget has $5,773,099 thousand. For services and rent, the book has $1,877,019 thousand (same page). The detailed budget has $1,889,219 thousand. All four are without the fee-funded programs, the special levies and the Toronto Atmospheric Fund. The total is the same. We follow the detailed budget. With the book's figures, direct service costs would be up to $12.2 million higher and outsourcing that much lower.
- **The land transfer tax** is $3.7 million lower in the detailed budget (row 5123) than in the book (PDF p. 106).
- **Investment income** is $2.0 million higher in the detailed budget (row 5120). See [about these groups](#where-the-money-comes-from).

## Estimates and open items

| Item | Amount, $ millions | What we did | If we're wrong |
|---|---:|---|---|
| Share of debt charges that is interest (row 214) | 300.0 | Estimated at 45%, from the City's financial report | Each percentage point moves the surplus by 6.7 |
| Corporate pay and benefits (rows 5051, 5066, 5086) | 142.7 | Counted as direct service costs | Expenses may be too high, by up to this amount |
| Dividend, probably from Toronto Hydro (in row 5120) | 105.0 | Counted as outside revenue | If internal, revenues would be 12,343.5 and the surplus 1,676.7 |
| Withdrawals from reserves | 431.5 | Counted as transfers, because the money came in earlier | Some of the money may first have come from outside. See [money from reserves is a transfer](#money-from-reserves-is-a-transfer) |
| Provincial gas tax (in row 5113) | 91.6 | Counted as provincial support, which is our correction to the City's record | As a transfer, revenues and the surplus fall by 91.6, and the surplus is 1,690.1 |
| Provincial money for social housing repairs (row 10217) | 78.1 | Counted as provincial support | If it isn't outside money, revenues and expenses are both too high. Same surplus |
| Development charges | 38.4 | Counted as a transfer, like other withdrawals from reserves | As revenue, revenues and the surplus rise by 38.4 |
| Planning Act money | 1.1 | Counted as a transfer, like development charges | As revenue, revenues and the surplus rise by 1.1 |
| Refugee money requested (in row 9800) | 76.9 | Counted as federal support | Surplus 76.9 too high if the money didn't come and the costs stayed |
| `Income Credits` (row 13973) | 44.0 | Left as a negative grant | Revenues and expenses both too low. Same surplus |
| Parking Authority earnings kept for capital (in row 14758) | 15.4 | Counted as a transfer to capital | It would be on another transfer line. Same surplus |
| Services or salaries | 12.2 | Followed the detailed budget | Moves between two expense lines. Same surplus |
| `Other Expenses` in corporate revenues (row 5107) | 9.8 | Counted as a cost of raising revenue | Revenues and expenses both too low. Same surplus |
| Sundry corporate revenue (in row 5129) | 6.5 | Counted as revenue | If internal, revenues too high by this amount |
| Corporate fees (row 5093) | 5.7 | Set against expenses | Revenues and expenses both too low. Same surplus |
| Other corporate financing revenue (rows 219 and 221) | 3.9 | Counted as revenue, by label | If internal, revenues too high by this amount |
| Payments from City agencies and boards (28 rows) | 36.0 | Set against the programs' costs | If some payers are outside the City, revenues and expenses too low by that part. Same surplus |
| Corporate `Other Recoveries` (rows 220, 5095 and 5124) | 3.9 | Set against expenses | Revenues and expenses both too low. Same surplus |
| Corporate fees (in row 5114) | 2.2 | Counted as user fees | If internal, revenues too high by this amount |
| The unexplained part of row 217 | 1.7 | Counted as a transfer | If from outside, the surplus is 1.7 too low |

**Street furniture advertising doesn't seem to be in this budget.** Companies pay the City to advertise on things like transit shelters. The reserve forecast shows $27.4 million of "Other Revenue - Contributions" going straight into the Public Realm fund in 2020 (PDF p. 21), and no row in the detailed budget has that amount. So we think that the money bypasses the operating budget. That is an inference. In the 2021 file it goes through the operating budget.

## Weak points

**Most reserve draws don't say where the money came from.** Except for development charges and Planning Act money, their labels name no fund. With the reserve forecast, we could work out what three corporate rows hold:

| Row | $ millions | What it holds | PDF page |
|---|---:|---|---|
| 5091 | 144.4 | Insurance 58.2; retiree benefits 46.9; sick leave 31.5; workers' compensation 7.7 | 6 and 7 |
| 218 | 35.7 | Solid Waste debt 30.4; transit infrastructure 5.3 | 21 and 6 |
| 5092 | 30.0 | Tax rate stabilization 20.0; waste management 10.0 | 8 and 21 |

These rows stay transfers. By their names, the funds hold the City's own money. **We haven't matched another $181.1 million** of the $431.5 million. It is in 119 rows of 34 programs. The labels name the fund for $39.6 million more: development charges and Planning Act money.

**Draws from some restricted funds can't be matched to rows.** The reserve forecast shows money leaving several more funds for the operating budget. Their names suggest that they may hold money from outside the City, or money that can be used only for set purposes. No row in the detailed budget names any of them.

| Reserve fund in the forecast | Operating withdrawals in 2020, $ millions | PDF page |
|---|---:|---|
| Public Realm | 34.4 | 21 |
| Capital Revolving Fund | 10.9 | 12 |
| Building Code Act | 10.5 | 20 |
| Tree Canopy | 8.8 | 20 |
| National Child Benefit Supplement | 6.8 | 12 |
| Development Application Review | 4.0 | 21 |
| Cannabis | 2.7 | 9 |
| Gardiner West Public Realm | 1.0 | 23 |
| **Total** | **79.1** | |

Figures may not add exactly because of rounding. All of this is in the transfers, and by [our rule for money from reserves](#money-from-reserves-is-a-transfer) it stays there, whether or not some of the money first came from outside the City. These are the ones we noticed, not a complete list.

**Some documents came before the approved budget.** The reserve forecast shows what City staff recommended, and so do the budget notes for Solid Waste (PDF p. 6). The approved amounts may differ. The budget book, the detailed budget and the other programs' notes that we quote show what Council approved.

**Some reserves work like ordinary costs.** Of the money going into reserves, $160.8 million is for insurance, vehicles and equipment, and sick leave (284 rows). We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $1,620.9 million.

**The payments from City agencies and boards may include some outside money.** We set all $36.0 million against the programs' costs, though the files don't name the payers. See [payments from City agencies and boards](#payments-from-city-agencies-and-boards).

**The City may be paying some property tax to itself.** City programs budget $52.9 million for property tax and payments in lieu of it, in 27 rows. Some of that probably comes back to the City as tax revenue, which would count it twice. The 2020 financial report says that the Parking Authority paid the City $22 million of property tax (PDF p. 76). Its budget for realty taxes is $26.3 million (row 14748). Some of the rest may go to the Province for education. Removing the City's part would lower revenues and expenses equally.

**Toronto Community Housing is only partly here.** The City owns the corporation, but we treat it as an outside organization, because its own accounts aren't in the detailed budget. The budget book lists the City's yearly subsidy to it, $251.0 million, on a line of its own (PDF p. 103). No row of the detailed budget names it. But the expenses of Shelter, Support & Housing Administration there are higher than in the book by that amount, so we think that the subsidy is in them.

**Some tax rebates are counted as expenses.** The detailed budget has $29.3 million in grants to developers, based on the added property tax from their projects (row 5088). We subtract waste fee rebates from revenue, so you could argue for doing the same here. Revenues and expenses would both be lower by $29.3 million.

**Don't compare this page with another year's page line by line.** Two things get in the way:

- **The interest share of debt charges** comes from a different source in each year.
- **The City changes its labels, categories and programs.** The labels quoted on this page are written as the City wrote them in 2020. Many are spelled differently in other years, and some categories hold different things.

A comparison needs its own checking, which hasn't been done.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as the yearly charge for wear on buildings and equipment. Don't compare it with the City's audited financial statements.

## Who has checked it

**No separate person has checked it.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the rules for 2020. The method is the one used for the [2026](2026-budget-restated.md), [2025](2025-budget-restated.md), [2024](2024-budget-restated.md), [2023](2023-budget-restated.md), [2022](2022-budget-restated.md) and [2021](2021-budget-restated.md) statements.

**Three separate Claude sessions reviewed the changes since revision 3,** on 2026-12-29. Another session had made them, following Henrik Bechmann's decisions. The first worked out every line of the statement again from the City's detailed budget, with its own code, and found no wrong figure in it. The second read the changed lines of this page and of the new spreadsheet, and searched the rest for words that the changes had made untrue. It found that we gave no source for our main reason, the budget's "cash basis". When we looked for one, we found that the City's budget counts money from reserves as revenue. So the page now says that our rule is our own choice. It also found a sentence that said too much about money for capital projects. The third read the lines that we changed after that, and found reasons that went further than their evidence. We fixed all of these. No separate session has read the last fixes.

**A separate Claude session reviewed the changes of wording since revision 3,** on 2026-12-27. Another session had made them the same day, with Henrik Bechmann's approval of the wording. The review read the changed lines only, not the rest of the page. It found that the list of changes named the wrong section for one of them, and smaller points of wording. Those are fixed.

**A separate Claude session reviewed the change since revision 2,** on 2026-12-21. Another session had made it the same day, following Henrik Bechmann's decision. It changes a name and some notes, but no figure. The review compared revision 3 of the spreadsheet with revision 2, and every number was the same. It also found the amount of the special levies in the City's budget book.

**A separate Claude session reviewed revision 2, which has the changes since revision 1,** on 2026-12-20, together with the changes to the other seven years. Another session had made them the same day, following Henrik Bechmann's decisions. The review worked out every total again from the City's detailed budget, and all of them matched, on this page's statement and in revision 2 of the spreadsheet. It found two problems on this page. One what-if still used the old totals. And one sentence near the top, on all eight pages, said that every change lowers revenues and expenses, though the changes in wording don't. We corrected these after the review, on the same day. Another Claude session read those corrections on 2026-12-28, in an audit of all this work, and found them right.

The reviews described below came before these changes.

**Claude's own checks, on 2026-12-20:**

- The statement's totals match ones that another Claude session worked out with separate code, before this version was built.
- A script compared the figures and quotes on this page with our data files, the City's detailed budget and the PDF pages cited. The ones that it couldn't test were checked separately.
- Each link under [Sources](#sources) to a PDF on the City's website was tested. Each one returned a file of the same size as our copy.
- The link to the Council agenda item couldn't be tested by a script, because that website refuses automated requests. Henrik Bechmann opened it later the same day, and it leads to the right item.
- The links that download the detailed budgets were tested too. Each one returned a file of the same size as our copy.

These aren't a review. The same assistant did the work and the checking, so it could have made the same mistake in both.

**A separate Claude session then reviewed the 2020 figures and this page, also on 2026-12-20.**

- It worked out the statement again from the City's original detailed budget, with its own code. Every line matched to the cent.
- It found each of the City's 17,779 rows in our file once. It found no dropped rows.
- It looked for money counted twice, and for anything large that this page didn't mention. It found the dividend in investment income, and a pair of $2.5 million rows in Solid Waste that cancel out (11006 and 11010). The files don't say whether those two are linked. The surplus is the same either way.
- It found that the rules had been applied as approved.
- It compared figures, shares, row numbers and row counts on this page with the detailed budget, and they matched. It found the quotes and main figures from City documents on the PDF pages cited.
- It tested the script with 28 wrong inputs, and the script stopped each time without writing anything.
- It didn't judge whether each rule was the right choice. It also didn't check whether our copies of the City's files still match its website, or most of the reasons and sources that only the mapping files give.

**That review led to changes on this page, but not to any figure in the statement.** They were made later the same day, and a second Claude session reviewed them the same day. It found the new sentences agree with their sources:

- the dividend in [investment income](#where-the-money-comes-from), also in the table of [estimates and open items](#estimates-and-open-items)
- the link between the [sick pay row](#where-the-money-goes) and the Sick Leave Reserve Fund
- the other $6.3 million of [refugee money](#a-judgement-769-million-that-the-city-had-requested)
- what the $4.6 million [tax levy](#where-the-money-comes-from) is for
- this account of the review

**The second session also reviewed the [2020 spreadsheet](https://docs.google.com/spreadsheets/d/1c9-mdBgI0EcMXdwZaIeiLbhXbCnIdfZHxhWnjreIZK0/edit).** It worked out the totals again from the spreadsheet's rows, and all 17,779 City rows matched the detailed budget. It found no wrong figure. One note on debt charges was then corrected before the spreadsheet was published: it now works out the what-if from the $402 million of principal, $35.3 million, not from a rounded 60%. A comparison of every cell showed that nothing else had changed, apart from the time it was made.

## Check it yourself

1. Open the City's detailed budget, `data/summary by category/source/2020.OperatingBudget.xlsx`. Add up the amount column on the `open data` sheet, without the heading. You should get 0.00. The City lists revenues as negative numbers.
2. Open [2020.normalized-budget.csv](../output/2020.normalized-budget.csv). It has the City's 17,779 rows, each with its original row number, followed by the 9 rows we added, marked `journal`.
3. Add up its `amount` column. You should get 0.00 again.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2020.classification.csv](../mappings/2020.classification.csv). The added rows are explained in [2020.journal-entries.csv](../mappings/2020.journal-entries.csv).
5. Filter on `group` and add up `amount` to check any line in the tables of revenues and expenses. The rule for each row is in `group_rule_id`, and explained in [2020.groups.csv](../mappings/2020.groups.csv).
6. Disagree with a choice? Change `adj_type` or `group` for those rows and add up the totals again.

In [2020.statement.csv](../output/2020.statement.csv), a line with a `group` is part of the line above it that has none. "Net reserves" is a subtotal. Don't add either a second time.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the contents of the file change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2020`. The script stops without writing anything if a row is missing, repeated or different from the City's, if a rule matches other rows than the ones approved, if an approval is missing, or if any total differs from the approved one. The [2026 page](2026-budget-restated.md#check-it-yourself) has the full list of checks.

**Names we added are marked.** `(added)` means that the name is ours. [2020.added-labels.csv](../mappings/2020.added-labels.csv) lists every approved name.

These checks catch accidental changes. They can't tell you whether an approved rule was a good decision.

## Sources

The detailed budget is in this repository. The PDFs aren't, so the links go to the City's website, and the file names are the ones we use. Page numbers on this page are PDF page numbers, which can differ from the numbers printed on the pages.

- City of Toronto, approved operating budget, 2020 (the detailed budget): [2020.OperatingBudget.xlsx](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2020.OperatingBudget.xlsx). The link downloads the file, about 0.7 MB.
- City of Toronto, [2020 Budget Summary](https://www.toronto.ca/wp-content/uploads/2020/08/8de8-2020-city-of-toronto-budget-public-book.pdf) (the budget book): `2020.8de8-2020-city-of-toronto-budget-public-book.pdf`
- City of Toronto, [2025 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2026/08/8df0-2025-CoT-Annual-Financial-Report.pdf), on how the audited statements count money held for a set purpose: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City of Toronto, [2020 Annual Financial Report](https://www.toronto.ca/wp-content/uploads/2021/09/95b7-YE-2020-City-of-Toronto-Annual-Financial-Report.pdf), for the debt split, development charges and the Parking Authority's property tax: `2020.95b7-YE-2020-City-of-Toronto-Annual-Financial-Report.pdf`
- City of Toronto, [Operating Variance Report for the year ended December 31, 2020](https://www.toronto.ca/legdocs/mmis/2021/ex/bgrd/backgroundfile-168632.pdf), on the refugee program and the dividend: `2020.Operating Variance Report Year Ended December 31.backgroundfile-168632.pdf`
- City Council agenda item [2020.EX13.2](https://secure.toronto.ca/council/agenda-item.do?item=2020.EX13.2), the 2020 budget decision (the agenda item history): `2020.Budget.Agenda Item History - 2020.EX13.2.pdf`. This link opens a web page. Our copy is a PDF printed from it, so the page numbers apply only to our copy.
- City of Toronto, [Reserves and Reserve Funds Balance Forecast](https://www.toronto.ca/legdocs/mmis/2020/ex/bgrd/backgroundfile-146010.pdf), published with the proposed 2020 budget (the reserve forecast): `2020.Briefing Note 34 Appendix 1 Reserves and Reserve Funds Balance Forecast.backgroundfile-146010.pdf`
- City of Toronto, [approved 2020 budget notes for Shelter, Support and Housing Administration](https://www.toronto.ca/wp-content/uploads/2020/04/8f5a-SSHA-PUBLIC-BOOK-BN.pdf), on the housing repairs: `2020.Shelter, Support and Housing Administration.8f5a-SSHA-PUBLIC-BOOK-BN.pdf`
- City of Toronto, [approved 2020 budget notes for the Toronto Parking Authority](https://www.toronto.ca/wp-content/uploads/2020/04/974f-TPA-2020-Public-Book-V3.pdf), on its surplus: `2020.Toronto Parking Authority.974f-TPA-2020-Public-Book-V3.pdf`
- City of Toronto, [approved 2020 budget notes for the Toronto Police Service Parking Enforcement Unit](https://www.toronto.ca/wp-content/uploads/2020/04/9796-2020-Public-Book-TPSPEU-V1.pdf): `2020.Toronto Police Service Parking Enforcement Unit.9796-2020-Public-Book-TPSPEU-V1.pdf`
- City of Toronto, [approved 2020 budget notes for the Toronto and Region Conservation Authority](https://www.toronto.ca/wp-content/uploads/2020/04/97c5-TRCA-2020-Public-Book-V1.pdf): `2020.Toronto and Region Conservation Authority.97c5-TRCA-2020-Public-Book-V1.pdf`
- City of Toronto, [approved 2020 budget notes for Fleet Services](https://www.toronto.ca/wp-content/uploads/2020/04/9772-2020-Public-Book-Fleet-V1.pdf), on whom it serves: `2020.Fleet Services.9772-2020-Public-Book-Fleet-V1.pdf`
- City of Toronto, [approved 2020 budget notes for CreateTO](https://www.toronto.ca/wp-content/uploads/2020/04/9791-2020-Public-Book-CreateTO-V1.pdf), on whom it serves and how it is paid for: `2020.CreateTO.9791-2020-Public-Book-CreateTO-V1.pdf`
- City of Toronto, [2026 Budget Summary](https://www.toronto.ca/wp-content/uploads/2026/05/8f04-2026-City-of-Toronto-Budget-Summary.pdf), on Planning Act money: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, [approved 2020 budget notes for Exhibition Place](https://www.toronto.ca/wp-content/uploads/2020/04/97c6-EP-2020-Public-Book-V1.pdf), on the Royal Agricultural Winter Fair: `2020.Exhibition Place.97c6-EP-2020-Public-Book-V1.pdf`
- City of Toronto, [approved 2020 budget notes for Toronto Employment and Social Services](https://www.toronto.ca/wp-content/uploads/2020/04/9783-TESS_2020-PUBLIC-BOOK-BN.pdf), which we searched for income credits: `2020.Toronto Employment and Social Services.9783-TESS_2020-PUBLIC-BOOK-BN.pdf`
- City of Toronto, [recommended 2020 budget notes for Solid Waste Management Services](https://www.toronto.ca/wp-content/uploads/2020/04/900a-SWMS-2020-Public-Book-V2.pdf), which show what staff recommended: `2020.Solid Waste Management Services.900a-SWMS-2020-Public-Book-V2.pdf`
- City of Toronto, [2019 briefing note on contributions to and withdrawals from reserves](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129912.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Contributions to and Withdrawals from Reserves.backgroundfile-129912.pdf`
- City of Toronto, [2019 forecast of reserve balances](https://www.toronto.ca/legdocs/mmis/2019/ex/bgrd/backgroundfile-129960.pdf), on the Capital Financing Reserve: `2019.Briefing Note 2 Appendices Reserves and Reserve Funds Balance Forecast.backgroundfile-129960.pdf`
- City of Toronto, [corporate reserve contributions and withdrawals for 2024](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf), on the Capital Financing Reserve: `2024.Appendix 3 Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-242118.pdf`
- City of Toronto, approved operating budget summaries for other years: [2019](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2019.OperatingBudget.xlsx), for the payments between programs, [2021](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2021.approved-operating-budget-summary-2021.xlsx), for street furniture and the program that has the social housing repairs, and [2025](https://github.com/HenrikBechmann/budgetpedia-toronto/raw/main/data/summary%20by%20category/source/2025.approved-operating-budget-summary-2025.xlsx), for the transit commission's insurance. Each link downloads a file.
