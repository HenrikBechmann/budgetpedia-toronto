# Toronto's 2026 operating budget, restated

This page explains every change made to the City of Toronto's published 2026 operating budget to turn it into something like an ordinary income statement. It also gives the evidence for each change and the weak points. It is written so that you can check it, not just trust it.

**These are restated figures, not the City's.** The City's own rows are kept unchanged beside them. They are approved budgets, not actual spending.

## The result

| 2026, $ millions | City's spreadsheet | Restated |
|---|---:|---:|
| Revenues | 19,322.5 | 16,895.6 |
| Expenses | 18,143.5 | 15,793.1 |
| **Revenues less expenses** | **1,179.0** | **1,102.6** |
| Net internal transfers | not shown | 1,102.6 |
| **Balance** | **1,179.0** | **0.0** |

**The $1,102.6 million is not spare cash.** All of it is already assigned: to repaying debt, building and repairing infrastructure, and adding to reserves.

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
| Taken out of reserves | −1,823.1 |
| **Net** | **1,102.6** |

The Parking dividend doesn't appear because it is paid by one part of the City and received by another, so it cancels out.

The money going into reserves includes $458.8 million from special property tax levies for transit and housing projects.

### 4. Recoveries, rebates and discounts

These now reduce the related cost or revenue instead of being counted separately. Each one lowers revenues and expenses by the same amount, so **none of them affects the $1,102.6 million.**

| $ millions | Amount |
|---|---:|
| Charges between City divisions | 322.6 |
| Costs recovered from others, and supplier discounts | 112.6 |
| Waste fee rebates and refunds | 75.9 |
| Property tax billed but not expected to be collected | 33.3 |

### From the City's totals to ours

| $ millions | Revenues | Expenses |
|---|---:|---:|
| City's spreadsheet | 19,322.5 | 18,143.5 |
| Reserves | −1,823.1 | −1,214.3 |
| Contributions to capital already in the spreadsheet | | −1.3 |
| Parking dividend | −59.4 | |
| Debt principal | | −590.4 |
| Charges between divisions | −322.6 | −322.6 |
| Recoveries and supplier discounts | −112.6 | −112.6 |
| Rebates, refunds and uncollected tax | −109.1 | −109.1 |
| **Restated** | **16,895.6** | **15,793.1** |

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

The first line matters most. The book's total matches the spreadsheet's revenues, not its expenses, which supports the view that the spreadsheet leaves out $1,179.0 million on the expense side.

## Weak points

**The debt split is an estimate.** The 58% principal and 42% interest come from the payment schedule in the City's 2025 financial report (PDF p. 58): $671 million and $483 million for 2026. That schedule adds up to $1,154 million, not $1,018.0 million, and it includes debt such as Toronto Community Housing's. We used only its ratio. At 50/50, the surplus would be $1,021.1 million instead of $1,102.6 million.

**Some reserves work like ordinary costs.** Of the money going into reserves, $209.7 million is for insurance, vehicles and sick leave. We treat it as a transfer and flag it in the data. If you count it as an expense, the surplus falls to $892.9 million.

**We can't see who pays some recoveries.** The spreadsheet labels $92.0 million as "Other Recoveries" without naming the payer. Some, such as $14.6 million at Exhibition Place, may be ordinary income. That would raise revenues and expenses equally.

**Some internal payments may remain.** About $35 million from City boards and the Parking Authority is still counted as revenue, because we couldn't tell whether it is internal.

**A zero balance is not proof.** If we put a row in the wrong category, the total would still be zero. That is why the rules are published and why we compare with the budget book.

**This isn't an accounting statement.** It leaves out things that audited statements include, such as depreciation. Don't compare it with the City's audited financial statements.

**It hasn't had its independent review yet.** An AI assistant (Claude) wrote the scripts and this page. Henrik Bechmann set the method and approved the changes. The totals were recomputed from the City's original spreadsheet with separate code and matched to the cent, but the same assistant did that check.

## Check it yourself

1. Open the City's spreadsheet, `data/summary by category/source/2026.approved-operating-budget-summary-2026.xlsx`. Add up the amount column on the `Open Data` sheet, without the heading. You should get −1,179,002,313.35. The City lists revenues as negative numbers.
2. Open [2026.normalized-budget.csv](../output/2026.normalized-budget.csv). It has the City's 18,034 rows, each with its original row number, followed by the 7 rows we added, marked `journal`.
3. Add up its `amount` column. You should get −0.24. The 24 cents is rounding in the City's file.
4. Filter on `rule_id` to see every row a rule changed, then read the rule in [2026.classification.csv](../mappings/2026.classification.csv). The added rows are explained in [2026.journal-entries.csv](../mappings/2026.journal-entries.csv).
5. Disagree with a choice? Change `adj_type` for those rows and add up the totals again.

The last column, `produced_on`, is the date this version of the figures was produced. Quote it when you cite them. It changes only when the figures or the rules behind them change.

To rebuild everything, run `.venv/bin/python scripts/normalize_year.py 2026`. It stops without writing anything if a row is missing, an amount has changed or the result doesn't balance.

## Sources

- City of Toronto, approved operating budget summary, 2026 (spreadsheet)
- City of Toronto, 2026 Budget Summary: `2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf`
- City of Toronto, 2025 Annual Financial Report: `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`
- City Council agenda item 2026.MPB38.1, on the special levies (PDF p. 25)
