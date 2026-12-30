---
name: prepare-budget-year
description: Turn one year of the City of Toronto's operating budget (working/{year}.operating-budget.csv) into proposed journal entries and classifications for a normalized budget, where revenues less expenses less net internal transfers equals zero. Use when asked to prepare, normalize, correct or extend a budget year.
---

# Prepare a budget year

Method: Henrik Bechmann. Status: written from 2026, then used on 2025, 2024, 2023, 2022, 2021, 2020 and 2019, and corrected after each (2026-12-20). The cash rule and the other corrections from the audit (2026-12-29) were applied to all eight years, but the skill hasn't been run on a new year since.

## What this produces

The City's file mixes outside money with money moved between the City's own pockets. This skill separates them, so that:

> revenues − expenses − net internal transfers = 0

Two principles decide every change (Henrik):

1. **Separate internal transfers.** Money moved inside the City is neither revenue nor an expense.
2. **Offset recoveries and discounts.** They reduce the cost or revenue they belong to, instead of being counted separately.

The operating surplus is revenues less expenses. The net internal transfers show where that surplus goes: debt principal, capital and reserves.

**Statement base: City of Toronto budgets.** The figures start from the City's approved budgets, not its audited statements, and every line of the statement says so. Don't mix the two. A separate skill may later start from the audited statements.

It writes three proposals for Henrik to approve, and no code that applies them:

- `mappings/{year}.journal-entries.proposed.csv`: rows to add
- `mappings/{year}.classification.proposed.csv`: rules that give every published row an adjusted type
- `mappings/{year}.groups.proposed.csv`: rules that sort revenues and expenses into the statement's groups

Once Henrik approves, rename them without `.proposed` and record the approval in the brief. Use an approved year's files in `mappings/` (2019 to 2026) as the model for columns and wording. Their rules are a starting point, not an answer: test each one against the new year's rows before reusing it.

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
- **Prefer the detailed budget's figure** (Henrik, 2026-12-19). Where it and another City document give different figures for the same thing, use the detailed budget's. Use the other one as evidence, and say how far apart they are. Use a budget book figure by itself only when no row shows the amount, and say that it comes from the book.
- Use scripts to process rows, and read summaries rather than the rows themselves.
- A table in a PDF can be a picture, with no text to search. If a search finds a table's title but not its figures, look at the page image.
- Read PDFs with `osascript -l JavaScript ai-scripts/pdf_text.js`, which has `info`, `page` and `search`. It doesn't run under `node`, and page images need poppler, which may not be installed. In zsh, call it directly or through a function, because a variable holding the command fails. Keep each search narrow. For a document that is searched often, save its text once and search that by script.
- A rule that names a row number must also say how to find the row: its program, its label and the budget book line it matches. Row numbers change every year.
- Name a budget book table by its title. Page numbers in this skill are examples, because they change every year.

## Steps

### 1. Check the files

**A year that isn't in `YEARS` yet** has to be added in several places before the scripts will take it. `scripts/README.md` lists them, under "Adding a year".

**Read `notes/known-data-problems.md` first.** It lists the problems already found in the City's files, by year. Read it even if the brief says to leave the rest of `notes/` alone, unless the brief names this file. Look for each problem in the new year, and add what you find when the work is approved.

**Make sure they are the right ones.**
- Compare the workbook's checksum with the City's current download ([the dataset page](https://open.toronto.ca/dataset/budget-operating-budget-program-summary-by-expenditure-category/)). If they differ, compare the rows and their order, and stop and ask which one to use.
- Confirm from its first page that each PDF is the year you think it is. A briefing note's header may give only the day and month, so take the year from its title and text.
- List the year's documents that are missing, such as budget notes, and say which judgements depend on them. Ask before downloading any. Before saying that a document doesn't exist, look on the agenda pages of other committees and meetings. In 2023 the reserve draws appendix, the reserve forecast and the parking tags note were on the Budget Committee's pages, not Council's.
- Read council's decision on the budget for amendments made after the proposed budget. They often appear as round amounts in the corporate accounts. In 2024 they explained a $30.0M dividend. The decision also gives the date of approval, and can show what an unlabelled row pays for. In 2022 it listed two amounts for Toronto Community Housing that equal one $33.6M row to the dollar. When an approved figure differs from the staff one, search the decision for "increase" and "decrease". In 2020 that explained two corporate rows (217 and 5101).
- Look for three more kinds of document in the council agenda items. In 2024 they explained most of the unnamed corporate rows:
  - The appendix to the staff budget report that lists corporate reserve draws by fund, in dollars. Add it up before using it. If its total equals the file's rows, its amounts are the approved ones, even when it is headed "Recommended", and it can be cited for the names of the funds. In 2022 the list and the six rows that hold the draws both come to $342,197,343.
  - The reserve forecast, which lists draws and contributions by fund and program, in thousands. Match both to the corporate rows, then allow for what council changed. It can disagree with the file and with the appendix, so check it row by row. In 2022 one of its figures was the previous year's. A program's figure can be the sum of several funds on more than one page, so cite every page. Its labels can be cut short ("Withdrawals - Operat"), so a script should match the start of a label.
  - The operating variance report for the year ended December 31. Earlier reports in the year are partial, so cite one only for something that the year-end report doesn't say. Compare the year-end report's Budget column with the budget book, line by line. Where a corporate line fell and a program's line rose by about the same amount, the City probably moved that budget during the year, which can show what an unnamed row was for. In 2024, $250.0M left Other Corporate Revenues this way. Compare the revenue table too, to see whether other changes are mixed in. Put the comparison on the page, and mark the move as an inference unless the report states it. Say how many other budgets changed, and show the largest changes that don't fit the explanation. Two matching changes look like strong evidence until the reader learns that most budgets moved. Before saying that the report doesn't explain a change, read its appendix of budget adjustments.
- Check whether a document describes the proposed budget or the approved one. A budget note can say that money isn't in the budget, and council can add it later. The budget notes on the council item are usually the recommended ones, and the budget book is the approved one.
- Read the budget notes of each program that has a large unexplained row. In 2023 they explained a fall in recoveries and who pays the conservation authority. Read the footnotes of their tables too, because one can name who pays. In 2020 a footnote showed that a grant to Exhibition Place is a City subsidy. Say whether the notes describe the budget that staff recommended or the one that council approved, and never cite recommended figures for an approved total.

Compare the working file with the City's workbook row by row: all seven labels, the amount, the row number, and no missing or extra rows. `ai-scripts/check_rows.py {year}` does this. Matching totals aren't enough, because two errors can cancel out.

Confirm the row count and total. The year in the amount column's heading is not an amount. Check `notes/known-data-problems.md` for that year's defects.

**Look for filler rows:** rows with `0` or nothing in every column. Count them, confirm that each amount is zero, report them, and leave them out of the rules. 2021 has 3,689. `normalize_year.py`, `compare_rules.py` and `check_rows.py` do this.

**Compare the labels with an approved year's before reusing its rules.** Run `ai-scripts/compare_rules.py {year} {approved year}`, which also lists rules that match nothing. 2022 and 2023 write most commitment items differently: 495 of 2023's 688 aren't in 2024. `mappings/label-pairs.2022-2023.csv` pairs them, and `--pairs` takes that file. If another year needs pairs, match amounts to the cent in the same program, service and activity, and record how sure each pair is. Don't pair by spelling alone, because the closest spelling can be a different item (see `notes/known-data-problems.md`). When a borrowed rule names several labels, leave out the ones that this year's file lacks. The script lists them.

**Check the category names too.** `mappings/category-names.2019-2026.csv` lists them, with the years that use each. A category can be split, joined or renamed from one year to the next. For example, 2020 has one category for salaries and benefits where 2021 has two, and separate categories for licences and internal charges, which 2021 files inside others. So a rule on a category may need to be divided or combined, not only respelled.

**Confirm that every rule matches at least one row.** In 2021 a name copied from a shortened printout matched nothing, and the totals still balanced. If a rule on a category matches nothing, look one level down: a category in one year can be a sub-category in another, as the internal charges are in 2021.

**Compare amounts in cents.** A few of the City's amounts have tiny fractions of a cent, such as 86214689.78996694 in 2021 (row 4941).

### 2. Balance it

**Check first whether the file already balances** (2019 to 2021). If it does, go to the end of this step.

1. Sum each program. Find which programs make up the gap. From 2022 on, expect Toronto Water, Solid Waste Management Services and Toronto Parking Authority.
2. Confirm that all other programs together sum to zero, within $1. If they don't, stop and ask.
3. Compare the three surpluses with "Non Levy Operation" in the budget book's operating budget appendix (2026: PDF p. 263). If the appendix doesn't say what the amounts are, look for "Capital Contribution" in the book's summary of each program (2022: PDF pp. 418, 348 and 755). That summary can call the Parking Authority's whole surplus a capital contribution. The dividend is then in the book's corporate revenue table.
4. Add one balancing entry per program, posted inside that program as an internal transfer. A surplus is savings, not revenue.
   - Water and Waste: to capital.
   - Parking: split between the dividend paid to the City and its own capital. The dividend should equal the `Trans Fr Parking` row in Non-Program Revenues. If that row is larger than the surplus, stop and ask.

Years that already balance need no entries here. If a rate-supported program comes to zero, its contribution is already in the file, perhaps under another name. Check how the City posted it:

- In 2021 it used services named `TW-Program Admin Contribution for Surplus / Deficit`, and the same with `SW-` and `PK-`.
- The contribution can have a different label from the one that our entries use. From 2019 to 2021 the City labels Toronto Water's and Solid Waste's money for capital as contributions to reserves. Rules C37 and C42 count it as money for capital, as our entries do from 2022 on, so that the years can be compared. Say on the page that the label is different.
- **If the surplus is already in the file, split that row instead of adding an entry.** Back it out, then add one line for each place the money goes, so that the lines sum to zero. In 2020 the Parking Authority's surplus is one expense row, 14758, $70.1M: $54.7M is the dividend to the City, and the rest goes to its own capital.
- **A rate-supported program can have a deficit.** Look for the row that covers it, and find out what the money is. In 2021 a $2.2M revenue row covers the Parking Authority's. The notes say that it comes from earlier earnings, so it is a transfer.

### 3. Split debt charges

Interest is an expense. Principal is an internal transfer. Back out the published line, then add an interest line and a principal line. The three must sum to zero.

For the ratio, use the best source there is, and round to a whole percent:

1. **The budget year's own annual financial report, if it is out.** It converts the approved budget to the City's accounting basis, and lists the debt principal it takes out. Divide that by the published debt line. The conversion also lists the internal charges it takes out. If that figure equals the file's inter-divisional total, it is a conversion of this budget (2022: $312M). Check the result against the interest and principal the City actually paid that year. Those figures cover the City and its agencies together, so look for the City's own interest. In 2022 that was the difference between 44.6% and about 40%. The ratio, reason and pages for each approved year are in entry J04 of `mappings/{year}.journal-entries.csv`. **Look for a weak point.** In 2019 the same report's summary calls the $365M "Debt principal repayments, including sinking fund earnings" (PDF p. 15), so the principal in the row may be smaller, and the report doesn't say by how much.
2. **Otherwise, the long-term debt note in the previous year's report,** which schedules principal and interest for the coming year. For 2026: 58% principal, 42% interest. Use only the ratio, because the schedule's total doesn't match the budget line. Say that it may understate interest: for 2025 the schedule gave 40%, and the later report 43%.
   Check that the schedule lists interest. The 2020, 2021 and 2023 reports list principal only, so they give no ratio.
3. **If there is neither,** use 50/50 and say so.

**Check the principal against the sinking fund levies** in the same year's budget book, if it lists them. In 2020 they are $366.9M (PDF p. 100), which is 55% of the published debt line. In 2019 they are $315.5M (PDF p. 100), 49.5%.

**Read every mention of the figure in the report, not only the table you take it from.** Another page may label the same amount differently, and the longer label can change what it means. In 2019 the conversion table says "Debt principal repayments" and the summary adds "including sinking fund earnings". Give the ratio with the alternatives on the page.

State which source was used. When a better one comes out, tell Henrik instead of changing an approved year.

**List every row in the Debt Charges sub-category before splitting,** and every label that mentions debt or a loan. A row labelled as principal can sit in a program, where the debt interest group would take it without a word. In 2022, Economic Development & Culture has $137,500 of `Debt Charges - Principal`. It is a transfer.

### 4. Classify every row

Give each row an `adj_type` of `revenue`, `expense` or `transfer`. The first matching rule wins, and the last two rules are the defaults.

**Before any recovery rule, list the rows with an unexpected sign on both sides:** negative expenses and positive revenues. Give each large one its own rule, ahead of the general ones. In 2025, a general recovery rule would have turned a positive revenue row of $34.0M into an expense.

**Test a borrowed rule by its largest rows, not only its total.** When a rule's dollars moved, read the service and activity of the rows that moved them. In 2020 the rule for capital recoveries matched and every total reconciled, but one of its rows, $78.1M, wasn't for staff costs (row 10217). The program's budget notes point to provincial money, so it is now provincial support, as our correction to the City's record (C38).

**Carry the earlier year's rules forward by meaning, not by label.** When the City changes a label, a rule written for the old one stops matching, and no check fails: the rows fall into a default. Before closing a year, search its rows for each earlier rule's meaning under new labels. The rules for contributions from and to current (C28, C29, E14) stopped matching in 2022, when the City changed `Contribution From Current` to new labels, and 2022 to 2026 went without them until cbrief-031.

**When a new rule takes rows from a default rule, change the expected figures of both.** Lower the default's expected rows and dollars by what the new rule takes, and those of the group rule that held the rows. Otherwise `scripts/normalize_year.py` stops, as it should.

**Before planning one rule for several programs or rows, check what the script can match.** A classification rule takes one program, one category and one row. Only its commitment items can be a list. `scripts/normalize_year.py` stops at a `match_` column that it doesn't know.

**After changing a rule, read the reasons of the other rules** for words that the change has made untrue. No check reads them.

**When a rule depends on a kind of fund, look for the City's own list of those funds,** and check that the document uses the term at all.

**After applying the rules, list every row in the corporate programs that only a default rule caught.** Look above all at expenses in Non-Program Revenues and revenue in Non-Program Expenditures. No check fails when a row that needs its own rule falls into a default. In 2023 a $768,000 cost of collecting revenue did, because its label was new.

**Look separately at the large rows that a general recovery rule catches,** above all in the corporate accounts. Stop and ask about one that has no match in the budget book. In 2024, for example, one corporate row labelled "Other Recoveries" is −$250.3M. To find out what such a row is:

- **Compare it with its usual amount in other years.** If it is the usual amount plus a round number, look for the round number in the budget book's text, not only in its tables.
- **Look in the next year's file for the same money in its proper place.** A one-year amount in the corporate accounts often moves to the program it was for.
- **When a budget book line changes sharply, list the rows behind it in both years,** and explain the change row by row.
- **Look for evidence the other way too,** and record it in the rule's reason.

**Look for money that was expected, not confirmed.** Search the budget book and the staff report for "expect", "confirm" and "request". In 2020 the word was "request": $76.9M for refugee shelter that the City had asked for. In 2019 it was $45.4M. The 2021 to 2024 budgets all balanced on money that the City only expected from other governments. Flag it as expected, and never say that a government approved it. If the label names one government and the text names two, give the amount its own line. In 2022 and 2023, $1,399.1M and $932.8M labelled as provincial were COVID-19 support expected from both. Compare it with the year-end variance report, and tell the reader how much arrived. Before saying that the money was or wasn't committed, read the budget notes of the programs that would get it. The total can be uncertain while part of it is promised, as part of Public Health's share was in 2023. If the book splits the amount into secured and unsecured, give the share. In 2021, $907.5M of $1,519.0M was secured.

**Check large rows that appear or disappear before calling them a change in funding.** The same money can bypass the operating budget in one year and go through it in the next, as the money from street furniture advertising probably does between 2020 and 2021.

**Look for equal amounts with opposite signs inside a program.** Report the totals with and without them. In 2025, a positive Planning Act draw cancelled a negative grant and hid most of the draws.

**Look for revenue rows that exactly match an expense row in the same program.** The same money may be counted on both sides. Follow the pair through every year before deciding what it is: a pair whose amount changes and still matches is probably linked, and one that stops matching may not be. A match doesn't show whether the City pays itself or passes outside money on. Disclose the pair on every year's page, and ask before treating it differently. **A pair found in one year is a question for every year:** search the other years' files for the same pair before deciding it, and decide it for all of them together. In 2022 to 2025, Exhibition Place had one of $3.6M to $3.8M, besides the $969,110 grant below. In 2021 it has only the grant. That larger pair stays as published and is disclosed as unexplained (Henrik, 2026-12-20).

**Look for near matches inside one activity too, not only exact ones.** A cost and a recovery a few percent apart in the same activity may be the same money. Then check whether both sides disappear together the next year, and whether the program's other costs stay level. If they do, and the cost didn't turn up somewhere else, the pair probably belongs together. In 2019 Solid Waste's Green Lane landfill had a $42.1M expense and a $40.2M recovery. Neither is in 2020, the service's costs fell by $39.1M and its revenue by $37.6M, and the rest hardly moved. The recovery lowers the cost (C32), as a judgement.

**Transfers**
- Contributions to and from reserves, and contributions to capital.
- The Parking dividend row. A dividend from any other City body is a transfer only if the revenue that pays it is in the file. Otherwise it is revenue. A dividend from the Parking Authority needs a matching payment in the same year. If there is none, as in 2021, it comes from earlier earnings. Treat it as a transfer, and ask. Find out which body declares it, because the row may name a different one, and say which.
- **The cash rule** (Henrik, 2026-12-29). We count money once, when it comes in from outside. What isn't spent goes into a reserve, so a draw from any reserve or reserve fund is a transfer, not revenue, whatever outside source its label names. **This is our choice, not the City's:** its detailed budget lists reserve draws among revenues. The budget books for 2023 to 2026 say that its "modified cash" basis includes them. The earlier ones only name the basis, so don't quote them for this. Quote the year's budget book if it says so, and never give the City's basis as the reason for our rule, or call our method cash basis accounting. That covers development charges (C17), Planning Act money (C19) and building permit fees. Counting a draw as revenue would record the money in a later year than the one it came in.
  - **The one exception is the provincial gas tax.** We count it as provincial support, and say each time that this is our correction to the City's record. The province pays it, it goes into the fund and out again in the same year, and the City's budget book lists it among the corporate revenues.
  - **Keep corrections few.** We present an interpretation, and correct data is the City's job. Don't add another exception without asking Henrik. Treat like amounts the same way in every year.
  - **A matching amount doesn't settle whether to count a draw.** Ask first whether the same budget pays the money into the fund. If it does, counting the draw as revenue too would count the money twice.
- **Find the gas tax.** Its row usually doesn't name it, so say that it was identified by comparison:
  - Look first at the staff report's appendix of corporate reserve draws (step 1). In 2023 its draws from the gas tax, sick leave and police sick pay funds equal one row to the dollar, so the split isn't an inference. In 2022 the list's sick leave draw is larger than what is left of the row, so that part of the split is an inference.
  - Then compare provincial subsidies and reserve draws with the budget book's table. If one is short by what the other is over, look for that amount in the book. The comparison shows nothing when the book itself counts the gas tax as a reserve draw (2023). Then look for a provincial line in the book's corporate revenue table, and compare the program's total.
  - If a row holds the gas tax and something else, split it with a journal entry (J05). **If the whole row is the gas tax, use a rule instead.** In 2019 it has a row of its own, $91,600,000.00 (row 15951), so a rule moves it (C33).
  - If no row shows it separately and no list confirms it, mark the choice of row as an inference.
- **List the draws whose label names an outside source, and say on the page what they come to,** so that readers who would count them as revenue can add them back. Say what is left, too: draws whose labels don't name a source may also hold outside money.
- The reserve forecast names the program that draws each fund. That is stronger evidence than totals that match.
- **Match the forecast to the corporate draw rows fund by fund.** A corporate row usually holds several funds, so add the forecast's operating withdrawals for that program until they equal the row, in thousands. Record the funds in the rule's reason, and publish what is left unmatched. In 2019 three corporate rows were matched this way: row 15915 ($150.5M) is five funds, row 15844 ($34.4M) two and row 15916 ($10.0M) one.
- Read the budget book's reserve fund tables. Read their debt servicing lines as well as their operating withdrawals, and compare both with the draws in the file, starting with the ones whose labels name a source. Combinations of the book's lines may add up to a single row. In 2025, $45.6M of debt costs paid by the State of Good Repair fund and the book's corporate debt draw together equal one unnamed $199.5M draw. Publish a list of the restricted funds that no row names. They stay transfers. If the book has no table of withdrawals (2024), use the reserve forecast and the corporate appendix (step 1). If neither exists, say that the draws weren't checked. Make the list while planning, so that it is part of what Henrik approves. In 2022 it was left to the session that wrote the page.
- Compare the City's list of corporate *contributions* to reserves with the file too, not only its draws. In 2023 the list has exactly $1,000,000 more than the rows, which comparing the draws alone didn't show.
- A list of draws can include money that the approved file has already moved to the programs. Read the staff report's recommendations for such transfers before calling a difference unexplained. In 2023, $14.1M listed for the corporate accounts isn't in their rows, because the report moved it to the programs that use it.
- **The special levies go to capital** (C36). The City posts them beside the property tax, as contributions to reserve funds, but its budget books say that they are for capital. The amounts and the pages are in the reason of rule C36 in each `mappings/{year}.classification.csv`. They explain the difference between the file's revenues and the book's total, except for any program that the book leaves out (step 6).
- Flag contributions for insurance, vehicles and sick leave as `operating set-aside`. They are transfers on paper but pay for running costs.
- **Money for capital goes by its purpose, not its label** (Henrik, 2026-12-28). It belongs under "To capital" when a City document says that it is for capital, even if the row says that it goes to a reserve fund. So far that covers the special levies (C36), capital from current (C03), the childcare capital reserve (2019 to 2023) and the money that Toronto Water and Solid Waste put aside (C37 and C42, 2019 to 2021). Labels change: capital from current was `Contribution To Capital` until 2023, and has been a contribution to reserve funds since 2024. Say on the page that the City's label is different. Other contributions may be for capital too, such as those for vehicles. Leave them with the reserves unless a document settles it, and ask.
- **Money put into an investment isn't an expense.** The $25.0M in 2025 and 2026, probably for Toronto Hydro, is a transfer with a line of its own (C39), because the City's report calls it an investment.
- **Contribution from current** (also capital from current, or CFC) is money that Council directs from the operating surplus to capital costs (Henrik, 2026-12-20). It is an internal transfer. So far only rows in the corporate programs are treated this way, such as 2021 row 217. The same label on a row in another program means something else (see Offsets).

**Offsets.** Foreseeable recoveries and discounts reduce the related expense or revenue. The amount and sign stay the same; only the type changes.
- Inter-divisional recoveries become negative expenses. Compare them with the charges city-wide. They cancel to within $34 in 2019 and from 2022 to 2026, but not in 2020 ($286,975.58) or 2021 ($1,173,183.00). They don't net to zero within a program, so keep them visible there.
- **When internal charges move a lot between years, search the next year's budget book and program notes for "adjusted retroactively".** The City may have restated the earlier year's figures to take the charges out. They fell from $316.1M in 2019 to $157.0M in 2020, and the 2020 book says that the 2019 figures were "adjusted retroactively to remove interdepartmental charges and recoveries" (2020 book, PDF p. 136).
- **When internal charges don't cancel, look for the reason.** The label on a recovery names the division that pays. Compare what the others recover from each division with what it is charged. The gap is usually in one place. In 2021 it is Solid Waste. Show the gap on its own line in the statement, explain it on the page, and don't adjust it.
- Recoveries from capital become negative expenses. The City does this itself in 2026 (`Contra-Cap` items). Earlier files show them as revenue under `Transfers From Capital` or `xTransfers From Capital`, so they need a rule. Check how the year spells a category before reusing a rule: a rule that matches no rows may only be misspelled. Group them with the costs they repay (Direct service costs), so that the years mean the same thing.
- **Compare a large repayment with the pay in the same activity.** If it is much larger than the pay, it isn't for staff. Find the cost that it does repay, and group it there.
- Other recoveries and supplier discounts become negative expenses.
- Fee rebates and refunds become negative revenue. So do tax write-offs, because that tax is never collected. Grants to developers based on added property tax (`TIEGs`, or `Tax Increment Equivalent Grant`) are the exception: they stay an expense, and property tax is left alone (Henrik, 2026-12-30). Say so on the year's page.
- Look for equal amounts paid by one program and received by another, allowing a few cents' difference. An outside body that the City funds can be a program in the file, so a payment to it is counted twice. Confirm the payer in a City document, then offset the receipt against expenses. If the two amounts are close but not equal, trace the difference as described below. Offset it only if it is the same pair each year, and state the difference.
- Look for City money inside a category of outside money. Check Other Subsidies for grants from the City to its own agencies, and read the agency's budget notes. In 2023 Exhibition Place has a "municipal" grant of $969,110 and an expense of the same amount. Its notes have a category named "Other Subsidies (City Fundings)", but with no amount for 2023. They count the grant under "Sundry and Other Revenues": that line equals our rows only with the grant included.
  - Check which years a table fills in before relying on a category's name.
  - When a category that should hold an amount is blank, add up the table's other lines to find where the City put it. A blank shows only where the money isn't.
  - List such rows on the page, and ask before treating them differently.
  - The $969,110 grant to Exhibition Place is in all eight years. It is offset against the expense it pays for (C34, E17), in every year (Henrik, 2026-12-20).
- **Look for revenue from the City's own boards and agencies,** such as `Cont - Local Boards`. The payers are probably inside the circle, so the same money may be counted twice. The label doesn't say how much is internal. Total it with its rows on the page, and name the largest (2019: $27.7M in 26 rows, including CreateTO's $12.5M). 2022 and 2023 use other labels. **Apply the offset test, and look for the payer's row.** If the payer's row is in the file, treat the two as equal amounts paid and received (above). If there's none, treat the revenue as a recovery that lowers expenses, and say on the page that the payer is probable, not confirmed. `Cont - Local Boards` and the programs' `Trans Fr Parking` rows are offsets on this ground in all eight years (C35; Henrik, 2026-12-20). Rows that already had a rule of their own keep it.
- **Rows labelled `Cont From Current` and `Cont To Current`** (`Contribution …` in 2022 and 2023) appear from 2020 on, and the label has two meanings (Henrik, 2026-12-20). In the corporate programs, see "Contribution from current" under Transfers. Between other programs they are inter-divisional charges and recoveries, so treat them as such. To tell which one a row is:
  - Look at its program, and look for the other side: the same or nearly the same amount, paid or received by another program.
  - Look for the same service in the 2019 file, which still has inter-divisional labels on these payments.
  - List every such row on the page, and say which ones have no match. They widen the gap in the internal charges, so give that gap with and without them.
  - Since cbrief-031 the statements for 2020 and 2022 to 2026 treat them this way (C28, C29, E14), 2022 row 18255 included.
- In the corporate accounts, some costs are listed among revenues and some revenue among expenditures. For each block, compare the budget book's gross and revenue tables (2026: PDF pp. 265 and 267), and look at every amount on the unexpected side:
  - **The test (Henrik, 2026-12-19):** offset an item only if it is a cost of raising that revenue, or a recovery of that expense. The heading the City lists it under doesn't decide this. Rebates, refunds, write-offs and supplier discounts follow the rules above. Say in each rule's reason how it passes.
  - **Unexplained revenue inside Non-Program Expenditures lowers expenses** (Henrik, 2026-12-19). Two rows come up: `Fees, Svc Charges` (`Fees, Service Charges` in 2022 and 2023; 5.8M in 2021 and 2022, 7.5M in 2023 to 2025, 3.1M in 2026) and `Sundry Revenue` (5.0M in 2021, 10.0M in 2022, 5.9M in 2023 to 2025). The files don't show what they recover, so this is a decision, not a finding. Disclose them as unexplained. The Tax Levy there stays revenue. So do `Fines` (Henrik, 2026-12-20; 1.45M in 2022), because someone outside the City pays a fine. Ask about any other row, or a much larger amount.
  - **A loan repayment recovered from the City's agencies lowers expenses** (Henrik, 2026-12-20). The payers are inside the circle around the City, so it isn't outside revenue. In 2021 and 2022, Capital & Corporate Financing has $3.1M, labelled `Rec.From Abcs-Loan R` and `Recovery From Abcs - Loan Repayment`. Say when the files don't name the payers, or the rows that pay it can't be found.
  - **List every revenue row in Capital & Corporate Financing,** and compare their total with the book's Debt Charges revenue. In 2022 nine rows equal it (82,908 thousand). Four of them had no rule of their own, and one was the loan repayment recovery.
  - Reserve movements stay transfers, development charges listed beside debt charges included (see the cash rule). Offsetting the draws would hide the use of reserves. Offsetting the contributions would look as if the tax had never been collected.
  - Money that comes from outside in the budget year stays revenue, even if it helps pay for a particular cost.
  - Leave inter-divisional charges alone. Both sides are already counted as expenses, and offsetting them again would count the recovery twice.
  - Ask about anything the test doesn't settle, with a recommendation.
  - Look for pairs of rows whose cents match. One may pay for the other, so they may belong on the same side. Mark the link as an inference.

**Trace a difference through the years.** When two amounts should match but don't, one year alone can make the gap look random:

1. Find the same two rows in every year's working file, and list both amounts and the gap.
2. Work out each side's growth from the year before, to four decimal places of a percent. A gap that grows at the same rate as both sides was inherited, so go back to the year it began.
3. In that year, find which side broke its pattern. Test its amount against the other side's earlier figure too, not only its own.
4. Read that year's budget notes for the program, and look for the rates.

Report the arithmetic as fact, and the cause as an inference unless a file states it. In 2025, the conservation authority's $17,228.65 gap began in 2024, when one side was raised by 2.5% and the other by 2.2% from the same 2023 figure. A gap explained this way supports treating the two rows as the same money.

If the file doesn't name who pays a large contribution or recovery, read that program's budget notes, which are linked from the budget's council agenda item. Search them for the exact amount in thousands. Record what they say and what they leave out. A likely payer is not a confirmed one.

When you cite a financial report as evidence, check the later reports for the same item, and lead with the one that covers the budget year. If the item has disappeared from them, say so. Check whether the list has a size cut-off before reading anything into that.

Check the labels on both sides. The City may already post an offset correctly, and it may change a label or a side between years.

When Henrik adds or changes a test, apply it again to the earlier rules, and record the result in their reasons. Also record what was considered and left alone, and why, in the reason of the rule that catches it, so that the next year doesn't reopen it.

### 5. Group revenues and expenses

Sort every row that isn't a transfer into the statement's groups, using 2026's as the model. The groups are judgements: choose the one a reader would expect. The arithmetic isn't: every row is in exactly one group, and the groups add up to the totals.

- **Test each rule for labels filed in unexpected places.** List the commitment items it catches, with their dollars, and look for ones that don't belong. In 2026 the City filed water sales under Taxation, and a "Tax Levy" row that isn't property tax.
- **Name the items instead of relying on a broad category** when a category mixes different things. Put the specific rules first, because the first match wins.
- **Ask what the City's money buys.** Paying a supplier for a service to people is outsourcing. Giving money to people or organizations is a grant or transfer. If the label doesn't say who is paid, call it a judgement and say how the groups change if the reader disagrees.
- **Look for the same kind of cost filed in two categories,** and put both in one group. In 2026 the City filed realty taxes under Service And Rent and payments in lieu of taxes under Other Expenditures.
- **Use the same group in every year** when one year nets a recovery against a cost and another lists it as revenue. Put that rule ahead of the one for Offsets, and say how much it moves.
- **Look for costs that were only relabelled.** If the years spell their labels differently, pair the labels first (step 1). Otherwise nearly every label looks new. Then, for each group, list the labels that moved by more than 25% and $5 million from an approved year. Look in the same program for a label that moved the other way. If the cost is the same, keep it in one group. In 2024, shelter hotel rent was probably filed under rentals.
- **Don't add a catch-all rule.** A row that matches nothing should stop the script, so that someone looks at it.
- **Publish the share of each group whose purpose isn't known.** Do it for revenue groups as well as expense groups. In 2026, $616.4M of outsourcing (16.7%) was labelled only "Other Expenses", and $190.2M of all other revenue (16.6%) only "Sundry Revenue" or "Contrib - Other" and the like. Say when a group's total is after negative rows, and give the amount.
- **List every negative label among the expenses,** with its rows and dollars, leaving out offsets and internal recoveries. Disclose the large ones together on the page, and say which ones the files don't explain. Don't wait to come across them one at a time. In 2026, five labels came to −$550.4M, and two of them went unnoticed until the fifth review or later.
- **Offsets stay with their revenue** when the file shows which one they reduce. Otherwise, give them a line of their own.
- **Leave out lines that come to zero** when you explain the statement, but say that they do. Internal charges are such a line in most years. When they don't cancel (2020 and 2021), show the line.

### 6. Check

Report the numbers, not just "passed".

| Check | Expected |
|---|---|
| Working file against the workbook | Every label, amount and row number identical |
| Rows classified | Every row, once |
| Published total plus balancing entries | Zero, within $1 |
| Each split entry | Exactly zero |
| Each rate-supported program after its entry | Exactly zero |
| Inter-divisional charges plus recoveries | Report the amount. It is zero within $34 in 2019 and from 2022 on. If it is larger, find the reason and show it on its own line (step 4) |
| Surpluses, capital from current and net debt charges | Match the budget book. Compare revenue and gross expenditure, not only the net |
| Each corporate program | Its revenue and its gross expenditure match the book's tables (2025: PDF pp. 105 and 107) |
| Total revenues | Match the budget book's gross total plus the special levies it excludes (2026: PDF pp. 269 and 263). In a year that already balances, add what the rate-supported programs put aside too, if the book leaves it out of gross expenditure. The 2021 book does ($963.6M), and the 2020 book doesn't |
| Each category, leaving out the rate-supported programs | Matches the budget book's table by commitment item group (2026: PDF p. 269). Take out the special levies first |
| Offsets | Change revenues and expenses equally, and leave the surplus alone |
| Rows grouped | Every revenue and expense row, once, and no transfers |
| Groups | Add up to total revenues and total expenses |
| Each of the City's categories | Its revenue, expense and transfer parts add up to the City's total, to the cent |
| Totals on pages and spreadsheets | They match `output/` to the cent, not just as displayed. Include lines that "come to zero", because they can hold a few cents in another year (3 cents in 2025) |

**Report category differences above rounding even when the total matches,** with the amount and the two categories. In 2024, about $10 thousand sat in a different category from the book's.

**If total revenues are over by more than the special levies,** look for a program that the book leaves out. In 2023 it was the Toronto Atmospheric Fund, $9.4M. It was the same fund in 2022, $9.0M, in 2021, $7.9M, and in 2020, $5.6M. The 2019 file has no rows for it, and the levies alone explain the difference. The book's tables may not mention the program, so look for its own pages.

**Compare large single rows with the budget book's lines, not only category totals.** A near match can show what a vague label means. In 2021 to 2026, the corporate `Interest Income` row is $25 thousand more than the book's Tax Penalty Revenue, so it is probably a charge on late taxes, not investment income. In 2020 the difference is $30 thousand, and in 2019 $24 thousand.

**When the book is slightly higher than a row, look for a small administration charge.** The book may add an internal charge to the lines that it is for, while the file keeps it in a row of its own. In 2019 the book's capital from current and debt charges are $816 thousand and $671 thousand higher than the rows. Together that is Capital & Corporate Financing's administration charge, $1.5M (row 15840).

**When the book shows gross, revenue and net for a line, rebuild all three from the rows.** A net that doesn't follow from them shows that a row is missing from the explanation. In 2023, capital from current didn't add up because a $1.0M contribution (row 217) had been left out.

**Before saying that the files don't show where an amount is,** compare the program's total with the book's total for the same group. If they match, every line in the book's group is inside that program, even when no row names it. In 2021 to 2026 this puts the cost of parking tags inside Non-Program Expenditures. The parking tags note can give the parts of the book's line. In 2022 they were the police unit's budget and the payments to the Province.

**When the same row is explained in different years, compare the explanations.** Try an inference made for one year on the others, and state where it stops holding. The 2019 and 2020 pages called the corporate `Fees, Svc Charges` row probably mostly parking tag revenue (tag revenue less the `Fines` row), while the 2021 to 2026 pages called it unexplained. The same test works for 2021 to 2024, but not for 2025 and 2026, where the `Fines` row is larger than the tag revenue (pbrief-009). So the pages say the same thing for 2019 to 2024, and call the row unexplained in 2025 and 2026.

**The book can give a line of its own to money that the file keeps inside programs.** Then add the programs together. In 2021 and 2022 the book lists the subsidy to Toronto Community Housing by itself, $251.0M and $275.3M. The file's expenses for the Housing Secretariat and for Shelter, Support & Housing Administration equal the book's amounts for the two programs plus the subsidy.

**Check whether a program is shown gross in one year and net in the next before comparing its revenue.** The file may hold an agency's whole budget, with its own fees, in one year, and only the City's share in another. Then its revenue and expenses jump together, and nothing has changed in what the City pays. In 2019 the Toronto and Region Conservation Authority has its whole budget, $51.4M of costs with $33.8M of its own fees. The 2020 file has only the City's share.

**When a program's total differs from its budget notes,** compare every category on both sides before looking for an error. An equal difference in revenues and expenses means that the two sources cover different things, and the net budget won't show it. In 2025, Exhibition Place's notes have $2.5M more than the file on each side.

**When two printed totals disagree, test each against the change printed beside it.** Tables often print last year, this year and the change between them. The total that fits the change is the consistent one (cbrief-015).

**When a program's amount jumps, look for a planned move.** The budget book of the year before may announce it, and the next year's book may show the earlier year in the new structure. The 2025 book says which units move to Development Review, and the 2026 book gives City Planning's 2025 budget again without them (pbrief-016).

**Matching total revenues doesn't prove it either.** It can't reveal the provincial gas tax inside a reserve draw. Only the category comparison can.

**A zero balance doesn't prove the classifications are right.** A misclassified row still sums to zero. Compare with the budget book wherever it has a matching figure.

**After a build, list every large row in the corporate programs:** each one that is 1% or more of the surplus, or of its line or group in the statement. Include rows that were given their usual group without a special rule. Each one needs a label that explains it, a source, or a note on the page that says it isn't explained. In 2022 the review found a $95.1M row labelled only `Other Services`. It was 4.0% of its group, and the page hadn't mentioned it.

**When to stop** (agreed with Henrik, 2026-12-20):

- Settle or disclose anything that could move a main line of the statement, or the operating surplus, by 1% or more.
- Note smaller items and move on. Don't start another round of work for them alone.
- Stop when a review finds nothing above that.
- Always fix wrong labels, quotes and row counts, whatever their size. Nothing here loosens the exact checks either: every row traces back, and the balance is within $1.

### 7. Bring it to Henrik

Show the short statement, what differs from the previous year, and each open question with a recommendation. Wait for approval before any code applies the entries. Collect the questions and bring them together, unless an answer changes everything after it.

After approval, write `mappings/{year}.expected-totals.csv` from the approved figures, with an approved year's file as the model. Work them out with separate code, and confirm that the same code reproduces an approved year. Write `mappings/{year}.expected-classification.csv` too, with rows and amounts by type, category, offset and flag. It catches a wrong category or offset that leaves the totals unchanged. Write `mappings/{year}.added-labels.csv` from the approved entries, because no total shows that a label is wrong or that two were swapped. The script stops if the result differs from any of the three. Never fill them in by copying the totals from a run that failed. **Write the amounts unrounded,** to the cent, as the code works them out. The comparison is exact, so a rounded or shortened amount fails by a fraction of a cent. The script rounds `output/` to the cent only after these checks, and stops if rounding moves any total by more than a cent.

### 8. Explain it

Once the approved entries are applied with `scripts/normalize_year.py`, write `docs/{year}-budget-restated.md` for outside readers, some of them skeptical. Use the 2026 page as the model. Name the dollars as nominal, not adjusted for inflation. Take every figure from `output/`, and say plainly what is estimated, what is uncertain and what hasn't been reviewed. State the statement base near the top. Under "The idea behind it", state both principles side by side, with the test for offsets. Link each source so that it opens or downloads: GitHub can't display the City's spreadsheets, so link to the raw file.

**Name one-time items.** Look in the budget notes for an event or program whose cost ends the next year, such as the World Cup in 2026. If it is over 1% of expenses, say so on the page, because it changes any comparison with other years (pbrief-016).

Test every link, and say on the page which ones couldn't be tested:

- Test a link to a City document with a plain request that says nothing about the project. The address has the committee's code: the 2022 notes are under `ex/bgrd`, not `bu/bgrd`.
- The council agenda site refuses automated requests.
- Check a link into this repository by finding the file at that path on `origin/main`.

Put the estimates and open items in one table: the amount, what was assumed, why, and how the result changes if that is wrong. For each judgement, give the best case against it.

Check every sentence about the totals against the signs of their parts. For example, don't say that money is "added to reserves" if more is drawn out than put in. Write each sentence from this year's rows, not from another year's page:

- Don't reuse a sentence about direction. Check the sign in this year's figures.
- **Say what a negative "Net reserves" means, and what it doesn't.** It means that the budget takes more out of reserves than this line shows going in. It doesn't mean that the City's reserves shrink by that amount: money for capital reserve funds is under "To capital", and some of what is taken out never came in through the operating budget. It has been negative in all eight years since the cash rule.
- Read a row's category before saying what it is. The budget book may show a revenue where the row is a recovery between divisions.
- When giving a total for an organization with several programs, such as the TTC and Wheel-Trans, include them all or say which.
- Work out the amounts quoted in notes from the data each time. Then a sentence copied from another year can't keep that year's figure.
- When a filter lists several labels, check that each one matches something. A total can look reasonable with one label missing.
- When a sentence says what other years show, check every year, and name the ones that don't fit.
- When a finding corrects the wording for one year, search the other years' pages and mapping reasons for the same claim. Correct it there too, or say why it holds.
- Say "zero" or "no rows", whichever is true. "Empty" could mean either.

**When an activity's money is spread over several programs,** put a small table beside the statement instead of changing a mapping. The 2025 page's "Parking tags as a whole" is the model:

- Use the City's own totals, and say which rows can be matched and which can't.
- Say what the totals include that the statement treats differently, such as reserve and capital contributions. Check whether "revenue" includes draws from reserves.
- Compare each document's parts with each other. The same amount on two lines may be counted twice, as in the 2024 briefing note on parking tags. Mark that as an inference.

After writing the page, check every figure and quote on it by script against `output/`, the workbook and the cited PDF pages. Checking only the figures collected beforehand misses mistakes made while writing. Check the City's labels word for word against the file too. Have the script list every number that it didn't test, and check those by eye. When a figure changes, search the page for every figure that depends on it, including the "what if" ones.

**After a total moves, list every figure on the page that is about the size of a total, and account for each one.** Searching only for the old totals misses the what-ifs, because they are the old total plus or minus something.

Start with `.venv/bin/python ai-scripts/check_page.py {year}`, when the page is written and again after every change to it. It lists what failed and what it couldn't check. About two thirds of the figures are on the second list. Check those by other means, and don't count them as checked. Page references that nothing was tested against are there too: open each cited page. A pass doesn't cover units, and often not minus signs, or a label or program far from its row number, so read those yourself. A figure that failed may be a sum of several amounts on the cited page.

When the check fails, find out whether the page or the check is wrong before changing either. In 2022 the check was wrong more often than the page.

Test a checking tool by breaking every claim that it passes, not a sample. Include a wrong unit, sign, label or program beside a right number. Then look for claims that are on neither list.

Break-test every stop that the script's comments promise, not only the ones a brief asks for. In 2020 a comment said that leaving out a code the year uses would stop the build, and it didn't.

Before trusting a break test, check that the break was made. Before trusting "the rebuild is identical", delete the scratch output first and check that the rebuild ran.

**Words like "all", "only", "none" and "no row" are claims about the rows.** Check each one by counting the rows, as for an amount. No script checks them.

Read the whole sentence around a quote, and the one after it, before saying what it shows. In 2020 a report said that one program's revenue was partly offset by a shortfall. The first draft of the page took that to mean that its revenue was too low, but the total was $65.9M over budget.

Quote the City's words exactly, capital letters included. Don't give a capital letter to a quote that starts in the middle of a sentence.

Check a PDF figure on the exact page cited, not just somewhere in the document. In 2023, two figures were right but had the wrong page number. Read the pages that a mapping's source cites too, before repeating them. In 2022 one named a page that doesn't have the figure.

When a total is made of items taken from a PDF table, check each item against an image of the page, not only the extracted text. Extracted text can put a block of figures under the wrong heading. In 2019 a list of reserve fund draws gave one fund's $1.5M to the fund beside it, Social Housing Federal, and missed that fund's own $2.8M.

Use the name that a source gives in the year cited. Names change between years: a 2019 fund was "National Child Benefit Support" in the 2019 forecast and "Supplement" in 2020's.

A citation for a general statement has to be on a page that makes it. A footnote repeated on many program pages supports only a narrower sentence: quote it, and say that it appears on many pages.

In "If that's wrong", give the effect on our statement for each alternative. "The surplus is the same either way" can be true of one alternative and not of the other. In 2019, offsetting the Green Lane pair or counting the recovery as revenue left the surplus the same, but taking the pair out would raise it by $1.9M.

When a long session is summarized partway, run the page checks again on the finished page. Don't rely on the earlier result.

When a note leaves something open, read the next year's note on the same subject. It may say what the earlier one covered. In 2023, the parking tags note didn't explain the Legal Services costs, and the 2024 note did.

When a note cites a page for an amount, read the rest of that page for anything that contradicts the note. If something does, say so and give the evidence. In 2024, the budget book said that the housing corporations' $750M was included in a division's budget, but that budget has only $539.0M of revenue.

A report that recommends something doesn't show that it happened. Say who proposed it, unless a later document confirms it.

**Before building a year's spreadsheet, read every shared sentence in `scripts/product_notes.py` against that year's mappings.** The shared words describe the usual year, and a wrong sentence can sit beside a right figure. Check whether the file already balances, whether internal charges cancel, which transfer lines the year has, and what each rule code means in that year. Where a sentence isn't true, leave it out or replace it for that year only. The notes at the top of the file say how. In 2021 the shared words would have said that the Parking Authority's dividend comes to zero, and it is $12.0M. Read the sentences inside `scripts/export_products.py` too. If one names a City category or label, have the script take the name from the year's rows, because names change between years. The script can tell that a code has no words. It can't tell that the shared words are wrong for a year: without words of its own, the year silently gets the shared ones.

When a note rounds a typed figure to a share, work any what-if out from the typed figure, not from the rounded share. In 2020 a note gave $402M of principal as 60% of the debt row and worked the surplus out from the rounded 60%. Worked out from $402M, the share is 60.3% and the surplus about $35.3M higher.

After changing a note in a spreadsheet, look at the page image again. A row's height is only an estimate, and the last word can disappear.

Keep a one-line note under a table, such as `typed_note` on Open items, no wider than the table: about 240 characters there. A longer one doesn't wrap. LibreOffice prints the whole sheet smaller to fit it, and nothing looks cut off. In 2019 a note of 360 characters printed Open items at two thirds of its size. Compare the page image with another year's.

**Before a step that can't be undone,** such as listing a spreadsheet as published, check the file itself against the current `output/`, not its name or an earlier result. A review of a spreadsheet names the sha256 of the file it read, and `export_products.py {year} --published` takes that sha256 and refuses any other file. So don't rebuild between the review and the listing, and list a revision before editing `scripts/product_notes.py` for the next one. If Henrik approves a wording correction after the review, rebuild, compare every cell with the reviewed file, and list the new file only if just the corrected notes and the time differ (2021 and 2020). A check on wording should cover all the text, and list what it leaves out. When testing that the script refuses a changed file, also try it with the changed file's own checksum. That shows what the other checks catch without the sha256.

## Stop and ask when

- the gap comes from any other program, or the rest of the City doesn't balance
- a category or commitment item looks like a transfer or recovery but no rule covers it
- a category that was there the year before has gone, or a new one appears
- the budget book disagrees with the file
- a rule from another year matches no rows, or its dollars moved by more than 25% and $5 million. If a budget book figure explains the change, cite it. If not, ask
- a general recovery rule catches a large row in the corporate accounts

## Not covered yet

- Parking tag enforcement as its own program. Step 8 shows it as a separate table, because most of its rows can't be identified.
- Payments between the City and its boards, other than the Parking dividend.
