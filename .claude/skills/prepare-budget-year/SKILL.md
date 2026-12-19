---
name: prepare-budget-year
description: Turn one year of the City of Toronto's operating budget (working/{year}.operating-budget.csv) into proposed journal entries and classifications for a normalized budget, where revenues less expenses less net internal transfers equals zero. Use when asked to prepare, normalize, correct or extend a budget year.
---

# Prepare a budget year

Method: Henrik Bechmann. Status: draft, written from 2026 only and not yet tested on another year.

## What this produces

The City's file mixes outside money with money moved between the City's own pockets. This skill separates them, so that:

> revenues − expenses − net internal transfers = 0

The operating surplus is revenues less expenses. The net internal transfers show where that surplus goes: debt principal, capital and reserves.

**Statement base: City of Toronto budgets.** The figures start from the City's approved budgets, not its audited statements, and every line of the statement says so. Don't mix the two. A separate skill may later start from the audited statements.

It writes three proposals for Henrik to approve, and no code that applies them:

- `mappings/{year}.journal-entries.proposed.csv`: rows to add
- `mappings/{year}.classification.proposed.csv`: rules that give every published row an adjusted type
- `mappings/{year}.groups.proposed.csv`: rules that sort revenues and expenses into the statement's groups

Once Henrik approves, rename them without `.proposed` and record the approval in the brief. Use the approved 2026 files, `mappings/2026.journal-entries.csv`, `mappings/2026.classification.csv` and `mappings/2026.groups.csv`, as the model for columns and wording.

## Ground rules

- Keep the City's signs: expenses positive, revenues negative. A balanced budget sums to zero.
- Never change a published row. Amounts change only through journal entries; meaning changes only through the added `adj_` columns.
- Every entry and rule carries a reason, a source and a status. Mark estimates `ESTIMATE` in the reason. An approved status has one of these forms, or the script stops:
  - `approved by Henrik 2026-12-18`
  - `approved mappings, Henrik 2026-12-18`
  - `approved grouping rules, Henrik 2026-12-18`
  - `approved as a subtotal of the two lines above, Henrik 2026-12-18`

  A second date may follow (`and 2026-12-19`), then a rule number (`(C19)`), then the brief that worked out the figures (`; figures from cbrief-005`). Nothing else may. Dates must be real and not in the future.
- Leave `source_row` blank on a balancing entry. It adds an amount that the file leaves out, so there is no row to name.
- Start labels that the City doesn't use with `(added)`. If a service name comes from another year's file, start it with that year, such as `(2021)`. The script checks that the program used it then, with that activity. List every `(added)` label in `mappings/{year}.added-labels.csv`, by entry, line and column. For a balancing line, also list its service, activity, category, sub-category and commitment item, marked or not, because the line has no City row to be compared with.
- Use scripts to process rows, and read summaries rather than the rows themselves.

## Steps

### 1. Check the file

Compare the working file with the City's workbook row by row: all seven labels, the amount, the row number, and no missing or extra rows. `ai-scripts/check_rows.py {year}` does this. Matching totals aren't enough, because two errors can cancel out.

Confirm the row count and total. The year in the amount column's heading is not an amount. Check CLAUDE.md for that year's known defects, such as 2021's filler rows.

### 2. Balance it

1. Sum each program. Find which programs make up the gap. From 2022 on, expect Toronto Water, Solid Waste Management Services and Toronto Parking Authority.
2. Confirm that all other programs together sum to zero, within $1. If they don't, stop and ask.
3. Compare the three surpluses with "Non Levy Operation" in the budget book's operating budget appendix (2026: PDF p. 263).
4. Add one balancing entry per program, posted inside that program as an internal transfer. A surplus is savings, not revenue.
   - Water and Waste: to capital.
   - Parking: split between the dividend paid to the City and its own capital. The dividend should equal the `Trans Fr Parking` row in Non-Program Revenues. If that row is larger than the surplus, stop and ask.

Years that already balance need no entries here. Check instead how the City posted the surpluses. In 2021 it used services named "Program Admin Contribution for Surplus / Deficit".

### 3. Split debt charges

Interest is an expense. Principal is an internal transfer. Back out the published line, then add an interest line and a principal line. The three must sum to zero.

For the ratio, use the long-term debt note in the **previous** year's annual financial report, which schedules principal and interest for the coming year. Round to a whole percent. For 2026: 58% principal, 42% interest.

Use only the ratio, because the schedule's total doesn't match the budget line. If there is no report for the previous year, use 50/50 and say so.

### 4. Classify every row

Give each row an `adj_type` of `revenue`, `expense` or `transfer`. The first matching rule wins, and the last two rules are the defaults.

**Transfers**
- Contributions to and from reserves, and contributions to capital.
- The Parking dividend row.
- Some reserve draws are outside money that only passes through a reserve fund, such as provincial gas tax. Compare provincial subsidies and reserve draws with the budget book's table. If one is short by what the other is over, look for that amount in the book, then split the row with a journal entry so that the outside money is revenue. If no row shows it separately, mark the choice of row as an inference.
- Check every restricted reserve for outside money, not only the ones the book flags. Development charges are an example: the book itself counts them as reserve draws, so the comparison won't reveal them. Look at the labels of all reserve draws. Where a label names an outside source, ask whether to count it as revenue, however small it is, so that like amounts are treated alike. Say on the page what is left: draws whose labels don't name a source may also include outside money.
- Flag contributions for insurance, vehicles and sick leave as `operating set-aside`. They are transfers on paper but pay for running costs.
- Don't rely on the City's label to find money for capital. Since 2024, capital from current has been labelled as a contribution to reserve funds.

**Offsets.** Foreseeable recoveries and discounts reduce the related expense or revenue. The amount and sign stay the same; only the type changes.
- Inter-divisional recoveries become negative expenses. They must net to zero city-wide against the charges. They don't net to zero within a program, so keep them visible there.
- Recoveries from capital become negative expenses. The City does this itself in 2026 (`Contra-Cap` items). Earlier files show them as revenue under `Transfers From Capital` or `xTransfers From Capital`, so they need a rule.
- Other recoveries and supplier discounts become negative expenses.
- Fee rebates and refunds become negative revenue. So do tax write-offs, because that tax is never collected.
- Look for equal amounts paid by one program and received by another, allowing a few cents' difference. An outside body that the City funds can be a program in the file, so a payment to it is counted twice. Confirm the payer in a City document, then offset the receipt against expenses.
- In the corporate accounts, some costs are listed among revenues and some revenue among expenditures. For each block, compare the budget book's gross and revenue tables (2026: PDF pp. 265 and 267), and look at every amount on the unexpected side:
  - **The test (Henrik, 2026-12-19):** offset an item only if it is a cost of raising that revenue, or a recovery of that expense. The heading the City lists it under doesn't decide this. Rebates, refunds, write-offs and supplier discounts follow the rules above.
  - Reserve movements stay transfers. Offsetting the draws would hide the use of reserves. Offsetting the contributions would look as if the tax had never been collected.
  - Money from outside stays revenue, even if it helps pay for a particular cost. In 2026, development charges listed beside debt charges are an example.
  - Leave inter-divisional charges alone. They already cancel city-wide, and offsetting them again would break that.
  - Ask about anything the test doesn't settle, with a recommendation.
  - Look for pairs of rows whose cents match. One may pay for the other, so they may belong on the same side. Mark the link as an inference.

If the file doesn't name who pays a large contribution or recovery, read that program's budget notes, which are linked from the budget's council agenda item. Search them for the exact amount in thousands. Record what they say and what they leave out. A likely payer is not a confirmed one.

When you cite a financial report as evidence, check the later reports for the same item, and lead with the one that covers the budget year. If the item has disappeared from them, say so. Check whether the list has a size cut-off before reading anything into that.

Check the labels on both sides. The City may already post an offset correctly, and it may change a label or a side between years.

### 5. Group revenues and expenses

Sort every row that isn't a transfer into the statement's groups, using 2026's as the model. The groups are judgements: choose the one a reader would expect. The arithmetic isn't: every row is in exactly one group, and the groups add up to the totals.

- **Test each rule for labels filed in unexpected places.** List the commitment items it catches, with their dollars, and look for ones that don't belong. In 2026 the City filed water sales under Taxation, and a "Tax Levy" row that isn't property tax.
- **Name the items instead of relying on a broad category** when a category mixes different things. Put the specific rules first, because the first match wins.
- **Ask what the City's money buys.** Paying a supplier for a service to people is outsourcing. Giving money to people or organizations is a grant or transfer. If the label doesn't say who is paid, call it a judgement and say how the groups change if the reader disagrees.
- **Look for the same kind of cost filed in two categories,** and put both in one group. In 2026 the City filed realty taxes under Service And Rent and payments in lieu of taxes under Other Expenditures.
- **Don't add a catch-all rule.** A row that matches nothing should stop the script, so that someone looks at it.
- **Publish the share of each group whose purpose isn't known.** Do it for revenue groups as well as expense groups. In 2026, $616.4M of outsourcing (16.7%) was labelled only "Other Expenses", and $190.2M of all other revenue (16.6%) only "Sundry Revenue" or "Contrib - Other" and the like. Say when a group's total is after negative rows, and give the amount.
- **List every negative label among the expenses,** with its rows and dollars, leaving out offsets and internal recoveries. Disclose the large ones together on the page, and say which ones the files don't explain. Don't wait to come across them one at a time. In 2026, five labels came to −$550.4M, and two of them went unnoticed until the fifth review or later.
- **Offsets stay with their revenue** when the file shows which one they reduce. Otherwise, give them a line of their own.
- **Leave out lines that come to zero,** such as internal charges, when you explain the statement, but say that they do.

### 6. Check

Report the numbers, not just "passed".

| Check | Expected |
|---|---|
| Working file against the workbook | Every label, amount and row number identical |
| Rows classified | Every row, once |
| Published total plus balancing entries | Zero, within $1 |
| Each split entry | Exactly zero |
| Each rate-supported program after its entry | Exactly zero |
| Inter-divisional charges plus recoveries | Zero |
| Surpluses, capital from current and net debt charges | Match the budget book |
| Total revenues | Match the budget book's gross total plus the special levies it excludes (2026: PDF pp. 269 and 263) |
| Each category, leaving out the rate-supported programs | Matches the budget book's table by commitment item group (2026: PDF p. 269). Take out the special levies first |
| Offsets | Change revenues and expenses equally, and leave the surplus alone |
| Rows grouped | Every revenue and expense row, once, and no transfers |
| Groups | Add up to total revenues and total expenses |
| Each of the City's categories | Its revenue, expense and transfer parts add up to the City's total, to the cent |

**Matching total revenues doesn't prove it either.** It can't reveal outside money labelled as a reserve draw. Only the category comparison can.

**A zero balance doesn't prove the classifications are right.** A misclassified row still sums to zero. Compare with the budget book wherever it has a matching figure.

### 7. Bring it to Henrik

Show the short statement, what differs from the previous year, and each open question with a recommendation. Wait for approval before any code applies the entries.

After approval, write `mappings/{year}.expected-totals.csv` from the approved figures, with 2026's file as the model. Write `mappings/{year}.expected-classification.csv` too, with rows and amounts by type, category, offset and flag. It catches a wrong category or offset that leaves the totals unchanged. Write `mappings/{year}.added-labels.csv` from the approved entries, because no total shows that a label is wrong or that two were swapped. The script stops if the result differs from any of the three. Never fill them in by copying the totals from a run that failed.

### 8. Explain it

Once the approved entries are applied with `scripts/normalize_year.py`, write `docs/{year}-budget-restated.md` for outside readers, some of them skeptical. Use the 2026 page as the model. Take every figure from `output/`, and say plainly what is estimated, what is uncertain and what hasn't been reviewed. State the statement base near the top.

Put the estimates and open items in one table: the amount, what was assumed, why, and how the result changes if that is wrong. For each judgement, give the best case against it.

Check every sentence about the totals against the signs of their parts. For example, don't say that money is "added to reserves" if more is drawn out than put in. When a figure changes, search the page for every figure that depends on it, including the "what if" ones.

## Stop and ask when

- the gap comes from any other program, or the rest of the City doesn't balance
- a category or commitment item looks like a transfer or recovery but no rule covers it
- a category that was there the year before has gone, or a new one appears
- the budget book disagrees with the file
- a rule from another year matches no rows, or far more or fewer dollars than it did then

## Not covered yet

- Parking tag enforcement as its own program. The budget book gives its total revenue and expense, but the rows haven't been identified.
- Matching program names between years.
- Payments between the City and its boards, other than the Parking dividend.
