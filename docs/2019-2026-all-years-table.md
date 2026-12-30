# All eight years in one table: the guide

This table has every row of the City of Toronto's approved operating budgets for 2019 to 2026, with our treatment beside it. It is for people who want to do their own analysis in a spreadsheet, a database or code.

## Start here

1. **Download** [2019-2026.normalized-budget.zip](../output/2019-2026.normalized-budget.zip) and unzip it. The table is `2019-2026.normalized-budget.csv`, about 63 MB. It is a CSV file, which spreadsheet programs and most data tools can open. If yours asks for a character set, choose UTF-8, and choose the comma as the separator. If you then see `â€“` in a name where a dash should be, the character set is wrong. With Python's `csv` module, open the file as `utf-8-sig`, or the first column's name will start with a hidden character.
2. **Filter `year`** to the year or years that you want. Every amount is in that year's own dollars.
3. **Choose whose figures you want.** For the City's own, keep only the rows where `row_kind` is `published`. For ours, keep every row, and use `statement_line` and `adj_type`.
4. **Add up `amount`.** Expenses are positive and revenues are negative.
5. **Before you compare two years,** read [Comparing years](#comparing-years). Some changes between years come from the City rearranging its budget.

The zip also holds:

| File | What it is |
|---|---|
| `2019-2026.prices-and-population.csv` | Toronto's price index and population for each year |
| `2019-2026.notes-on-years.csv` | The notes on years that can't be compared |
| `2019-2026.services-that-moved.csv` | Services that moved from one program to another |
| `guide.md` | This guide |

## What it is

- **Approved budgets, not spending.** These are the amounts that Council approved for each year, not what the City actually spent.
- **Our version, not the City's.** We rearranged each budget into an ordinary income statement: what comes in from outside the City, what goes out, and what is left. We call the result a **pro forma normalized statement**. "Normalized" means rearranged, and "pro forma" means that it's our version and partly estimated. The City's own labels and amounts are kept beside our treatment.
- **A draft.** Budgetpedia (Henrik Bechmann) made it, with an AI assistant. Separate AI sessions reviewed the yearly figures that it's built from, and this table. No separate person has.
- **The evidence is in the yearly pages.** They explain every change, and list the estimates and the weak points:

| Year | Rows | The City's | Ours | Revision of the statement | Explained in |
|---|---:|---:|---:|---:|---|
| 2019 | 19,434 | 19,428 | 6 | 4 | [2019](2019-budget-restated.md) |
| 2020 | 17,788 | 17,779 | 9 | 4 | [2020](2020-budget-restated.md) |
| 2021 | 17,133 | 17,127 | 6 | 4 | [2021](2021-budget-restated.md) |
| 2022 | 19,724 | 19,714 | 10 | 4 | [2022](2022-budget-restated.md) |
| 2023 | 20,137 | 20,127 | 10 | 4 | [2023](2023-budget-restated.md) |
| 2024 | 18,595 | 18,585 | 10 | 4 | [2024](2024-budget-restated.md) |
| 2025 | 20,562 | 20,552 | 10 | 4 | [2025](2025-budget-restated.md) |
| 2026 | 18,044 | 18,034 | 10 | 5 | [2026](2026-budget-restated.md) |

The table has the same figures as those revisions of the yearly spreadsheets.

## The rows

The table has **151,417 rows**. Each one is a single amount in one year's budget: one kind of cost or revenue, in one activity of one service of one program.

- **151,346 rows are the City's,** marked `published`. They have the City's labels and amounts. Four amounts are rounded to the cent. We left out 3,689 rows of the City's 2021 file that name nothing and hold only zeros.
- **71 are ours,** marked `journal`. We call them added rows.

**Why there are added rows:**

- **To add amounts that the City's files leave out.** From 2022 to 2026, the City's rows alone don't add up to zero. They show between $1,003.4 million and $1,179.0 million more revenue than expenses each year, all in Toronto Water, Solid Waste Management Services and the Toronto Parking Authority. The budget books show where that money goes: to capital projects and, for Parking, partly to the City as a dividend. The added rows put it in.
- **To split a row that mixes two things.** There are three of these:
  - **Debt charges,** in every year. The City budgets them as one amount. Interest is an expense, but repaying principal isn't, because it repays borrowing. The split between them is our estimate.
  - **Provincial gas tax,** from 2020 on. The City lists it inside a draw from reserve funds, but it is money from the Province, so we count it as revenue. This is our correction to the City's record. All other draws from reserves are transfers, including development charges and Planning Act money.
  - **The Parking Authority's payment,** in 2019 and 2020. Part goes to the City as a dividend, and part to capital projects.

**A row that we split appears first as published, then taken back out, and then in its parts.** This is the debt row of 2026, `source_row` 107:

| `row_kind` | `entry_line` | What it is | `amount` | `statement_line` |
|---|---|---|---:|---|
| `published` | | The City's row | 1,018,013,268.99 | `Debt interest` |
| `journal` | 1 | Taken back out | −1,018,013,268.99 | `Debt interest` |
| `journal` | 2 | Our estimate of the interest | 427,565,572.98 | `Debt interest` |
| `journal` | 3 | The rest, which repays debt | 590,447,696.01 | `Debt principal` |

**Repeated labels aren't duplicates.** In 2026, 1,898 of the City's 18,034 rows have the same labels as another row, and some have the same amount too. They are separate amounts, so add them up, and never remove them. Together, `year`, `source_row`, `entry_id` and `entry_line` tell every row apart.

## The signs

Signs are as in the City's files: **expenses are positive and revenues are negative.** A $100 cost is `100`, and $100 of fees is `-100`. A surplus is therefore a negative total.

- **A whole year adds up to zero,** within a dollar, because the City's budget must balance. What's left over is rounding in the City's files.
- **Some expense rows are negative.** Savings expected from unfilled jobs are one example. They aren't errors.

## Common figures

Each answer is for 2026, so you can check your method against it.

| To get | Keep these rows | Add up `amount` |
|---|---|---|
| **The operating surplus:** revenue from outside the City, less costs paid outside it | `year` is 2026, and `adj_type` isn't `transfer` | The answer is −1,219,159,798.38, so the operating surplus is $1,219,159,798.38 |
| **One line of our statement,** such as outsourcing | `year` is 2026, and `statement_line` is `Outsourcing` | The answer is 3,683,137,384.23 |
| **One program's expenses,** such as Toronto Fire Services | `year` is 2026, `program_code` is `P21`, and `adj_type` is `expense` | The answer is 581,720,683.41 |
| **The City's own totals** | `year` is 2026, and `row_kind` is `published`. Then add up `Expenses` and `Revenues` in `expense_revenue` separately | 18,143,452,665.84 of expenses, and −19,322,454,979.19 of revenues |

**When to leave out `transfer` rows.** Most are money that stays with the City, such as money moved to reserves or to capital projects. Repayments of debt principal and investments are listed with them. That money does leave the City, but it repays borrowing or adds to what the City owns, so it isn't an expense. Leave them out for any total of our revenues or expenses, and for the operating surplus. Keep them for the City's own totals, and to see a year add up to zero.

**Our figure for a program is often lower than the City's.** For Toronto Fire Services, the City's rows have $587,874,330.91 of expenses. We leave out what the program puts into reserves, and take amounts that it recovers off its costs. The second kind is marked `yes` in `is_offset`: money that the City lists as revenue, but that lowers a cost, or the other way around. So use `adj_type`, not `expense_revenue`, for our version.

**The City's own totals are higher than the ones in its budget books.** [Known problems in the City's budget files](../notes/known-data-problems.md) gives the reasons for each year.

## Comparing years

**Use the codes, not the names.** The City renames and reorganizes its programs, services and categories. We give each one a code that stays the same through its renames, and one steady name, based on the latest one. Some names are tidied, such as Computers for the City's `Computes`. For example, `P21` is Fire Services in some years and Toronto Fire Services in others, and its `program_name` is always Toronto Fire Services.

- **Two different services can have the same name.** The table's 199 services share 187 names, so a service's name alone isn't enough. Use `service_code`.
- **Activities have codes too, but only in some services.** Of the services in the table, activities have codes in 75 of them: those with two or more named activities in at least one year. For those, use `activity_code`, which stays the same through a rename. In the other services it is empty. `AC000` marks rows where the City gives no activity, so don't follow it from year to year.
- **Commitment items have no codes.** Their names may change from year to year, so a name that disappears isn't always a cost that ended. One activity, `Financial and employment benefits administration`, ends in a hidden non-breaking space in 847 rows from 2019 to 2023, as in the City's files. From 2024 on it doesn't, so clean the ends of names before you match them.
- **The same code doesn't prove the same scope.** A program can keep its name and take on new work, or give some up. The 49 notes in `2019-2026.notes-on-years.csv` say where we know that a change affects a comparison. They mention few of the services that moved between programs, which are in a list of their own.

**Each year is the budget as approved.** The next year's budget book restates it, so the City's own comparison with the year before can differ from one made with this table. For Transportation Services, the City's net budget for 2026 is 3.0% more than the one approved for 2025, but 7.6% less than the 2025 budget as the 2026 book gives it.

**Services move between programs.** When one does, the totals of both programs jump. Housing Secretariat's expenses went from $42.4 million in 2021 to $644.2 million in 2022, mostly because it took over Social Housing System Management, with $556.4 million of expenses in 2022, from Toronto Shelter and Support Services.

- **A service that moved keeps its `service_code` under a new `program_code`.** To follow a service across the years, filter on `service_code` alone.
- **`2019-2026.services-that-moved.csv` lists 12 of these moves.** `year` is the first year under the new program, and `service` is the City's name for the service in that year. `from_code` and `to_code` are the two programs. Use those codes, because the program names beside them aren't always the ones in `program_name`.
- **One entry isn't a full move: Homeless and Housing First Solutions, 2022.** Most of it stayed where it was: only $16.3 million of its expenses are under Housing Secretariat in 2022, and $665.7 million stayed in Toronto Shelter and Support Services.
- **The list may not be complete,** and it leaves out small amounts that appear under a second program for a year.

**How to read the notes.** A `break` is a change between two years: figures on either side of it aren't comparable. A `period` is a stretch of years that differs from the rest. `statement_lines` and `codes` say what a note applies to, separated by `|`. `measures` is empty for a note that applies whatever is measured. `from` means that the note is only for the dashboard's measure "Where all the money comes from", which works out the taxes and general revenue that each program needs. `staffing` means that the note is only about the dashboard's staffing figures, which aren't in this table. The notes are the ones that the [dashboard](https://budgetpedia.ca/dashboard/) shows, so "here" in them means our statement. We may not have found every change.

**The codes and names are ours.** The tables behind them give the reason for each match: [programs](../mappings/codes.programs.csv), [services](../mappings/codes.services.csv), [activities](../mappings/codes.activities.csv), [categories](../mappings/codes.categories.csv) and [sub-categories](../mappings/codes.sub-categories.csv).

## Prices and population

The table has each year's own dollars only. To adjust them, use `2019-2026.prices-and-population.csv`.

- **For inflation,** multiply the amount by the index of the year you want, and divide by the index of the amount's own year. Toronto Fire Services' expenses were $482.9 million in 2019. Multiplied by 171.054 ÷ 139.9, that is $590.4 million in 2026 dollars.
- **For each resident,** divide by that year's population. In 2026, $581,720,683.41 divided by 3,271,830 is $177.80 for each resident.

**Before you use them:**

- **Both 2026 figures are our estimates,** because Statistics Canada hasn't published them yet. The price index assumes 2% inflation over 2025. The population is the 2025 figure. The columns ending in `is_our_estimate` mark them.
- **The price index measures what households in the Toronto area pay,** not what the City pays. The City's costs, such as wages and construction, can rise faster or slower. There is no index for the City alone.
- **The population is the City of Toronto's.** Statistics Canada estimates it for July of each year, and revises recent years. The `population_note` column gives its status.

## Every column

| Column | What it means |
|---|---|
| `year` | The budget year |
| `program_code`, `program_name` | Our code for the program, and its steady name. A program here is a City division, an agency, an office or one of the City's corporate accounts |
| `service_code`, `service_name` | The same for the service, which is part of a program |
| `category_code`, `category_name` | The same for the City's category of cost or revenue |
| `sub_category_code`, `sub_category_name` | The same for the City's sub-category |
| `program`, `service`, `activity` | The City's labels for that year, from the widest to the narrowest. On added rows, `(added)` marks a name that is ours, and `(2021)` a name that the City last used in its 2021 file |
| `expense_revenue` | The side of the budget that the City lists the row on: `Expenses` or `Revenues` |
| `category`, `sub_category`, `commitment_item` | The City's labels for the kind of cost or revenue, from the widest to the narrowest |
| `amount` | Dollars of that year. Expenses are positive and revenues negative |
| `row_kind` | `published` for the City's rows, and `journal` for the rows we added |
| `entry_id`, `entry_line` | Which added entry the row belongs to, and its line in that entry. Blank on the City's rows |
| `adj_type` | How we count the row: `revenue`, `expense` or `transfer` |
| `statement_line` | The line of our statement that the row belongs to. The lines are listed below |
| `adj_category` | More about our treatment, such as `Debt interest`. `as published` means that we count the row as the City lists it |
| `group` | The statement line again, for revenues and expenses only. Blank for transfers |
| `is_offset` | `yes` if the row lowers a related cost or revenue. An offset never changes the surplus |
| `flag` | A short caution about the row, if there is one, such as `recovery, payer not shown` |
| `rule_id` | The rule that set `adj_type`. Look it up in that year's file, such as [2026.classification.csv](../mappings/2026.classification.csv). Blank on added rows |
| `group_rule_id` | The rule that set the statement line of a revenue or expense, in that year's file, such as [2026.groups.csv](../mappings/2026.groups.csv). Blank on transfers |
| `source_file`, `source_sheet`, `source_row` | Where the row is in the City's own file. On an added row, the row number is the City's row that we split. It's blank where the City's file has no such row |
| `activity_code` | Our code for the activity, in services that have activity codes. Empty in the others. The names are in [codes.activities.csv](../mappings/codes.activities.csv) |
| `produced_on` | The date this version of the table was produced. Give it when you cite the table. It changes only when the contents change |

**The lines of our statement:**

- **Revenues:** `Property tax and special levies`, `Provincial support`, `Federal support`, `Expected COVID-19 support` (2021 to 2023), `User fees and licences`, `Sale of water`, `Land transfer tax`, `All other revenue`
- **Expenses:** `Direct service costs`, `Outsourcing`, `Grants and transfers`, `Debt interest`, `Offsets`, `Internal charges`
- **Transfers:** `Contributions to reserves`, `Contributions from reserves`, `To capital`, `Investments` (2025 and 2026), `Parking Authority dividend`, `Parking Authority earlier earnings` (2021), `Debt principal`

**Two of the expense lines aren't costs of their own:**

- **`Offsets`** is money that lowers the City's costs, where the City's file doesn't show which cost. Most of it is costs recovered from others. The rest is supplier discounts and some corporate fees. The line is negative.
- **`Internal charges`** is what City programs charge each other, less what they recover from each other. The two sides nearly cancel, so what's left is small.

**The `Offsets` line isn't the same as `is_offset`.** That column marks 5,277 rows, and only 1,273 of them are on the `Offsets` line. The others are on the line that they lower, such as `Direct service costs` or `Internal charges`.

## Check it

1. Add up `amount` for one year. The answer should be zero, within a dollar.
2. Keep only that year's `published` rows, and compare them with the City's own file, using `source_row`. The City's files are in [data/summary by category/source](../data/summary%20by%20category/source).
3. Add up `amount` by `statement_line`, and compare it with that year's statement, such as [2026.statement.csv](../output/2026.statement.csv).

[The script that builds the table](../scripts/export_all_years.py) makes these checks for every year, and more, and stops if one fails. It checks the figures in this guide too. The checks can't tell you whether one of our choices was a good one: for that, read the yearly pages.

**If you find a problem,** please [open an issue on GitHub](https://github.com/HenrikBechmann/budgetpedia-toronto/issues), or tell [Henrik Bechmann on Bluesky](https://bsky.app/profile/henrikbechmann.bsky.social). Give the year and the row number.

## Licences and credit

**The City's data.** Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). This project is independent. The City has not reviewed or endorsed it.

**Statistics Canada's data.** The price index and population are used under the [Statistics Canada Open Licence](https://www.statcan.gc.ca/en/terms-conditions/open-licence).

- Source: Statistics Canada, [Table 18-10-0005-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501), Consumer Price Index, annual average, released January 19, 2026; and [Table 17-10-0155-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710015501), Population estimates, July 1, by census subdivision, released January 14, 2026. Reproduced and distributed on an "as is" basis with the permission of Statistics Canada.
- `2019-2026.prices-and-population.csv` is adapted from those tables. This does not constitute an endorsement by Statistics Canada of this product.

**Our work.** Copyright 2026 Henrik Bechmann, Budgetpedia. Everything that we wrote or added, including the codes, the notes, this guide and our changes to the City's figures, is under [Creative Commons Attribution 4.0 (CC BY 4.0)](../LICENSE-CC-BY-4.0.txt).

You can reuse and adapt our work, including commercially. Credit "Budgetpedia (Henrik Bechmann)", link to the licence, and say if you made changes. If you reuse the City's data, include the City's notice above too.
