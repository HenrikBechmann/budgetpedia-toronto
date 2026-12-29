# Publishing the audit's fixes: drafts

Drafts by the planner session (2026-12-29), for Henrik to approve at stop 2. Nothing here is published. Fill in `{date}` on the day, and check the figures again if the review changes anything.

## The entry for `CHANGELOG.md`

## {date}

**Figures**

- **The operating surplus is lower in every year, by $23.4 to $82.5 million.** Money that the City takes out of a reserve now counts as a transfer, not as revenue. The budget works on a cash basis, so money that was put aside earlier isn't new when it comes back out. This moves development charges and Planning Act money out of revenue. There is one exception, the provincial gas tax ($91.6 million a year). We still count it as provincial support, and mark that as our correction to the City's record.

  In millions of dollars, before → now:

  | Year | Revenues | Expenses | Operating surplus |
  |---|---:|---:|---:|
  | 2019 | 12,139.0 → 12,092.9 | 10,447.1 (same) | 1,691.9 → 1,645.9 |
  | 2020 | 12,410.0 → 12,448.5 | 10,588.8 → 10,666.8 | 1,821.3 → 1,781.7 |
  | 2021 | 13,104.5 → 13,050.4 | 11,151.1 (same) | 1,953.5 → 1,899.4 |
  | 2022 | 13,908.4 → 13,841.1 | 11,900.8 (same) | 2,007.6 → 1,940.3 |
  | 2023 | 14,976.0 → 14,893.5 | 12,852.8 (same) | 2,123.2 → 2,040.7 |
  | 2024 | 15,392.7 → 15,316.5 | 13,753.8 (same) | 1,638.9 → 1,562.7 |
  | 2025 | 16,938.8 → 16,890.3 | 15,121.6 → 15,096.6 | 1,817.2 → 1,793.8 |
  | 2026 | 16,945.3 → 16,890.3 | 15,696.2 → 15,671.2 | 1,249.1 → 1,219.2 |

- **More money is shown as going to capital, and less to reserves.** *To capital* now has the special levies (all years), the money the City sets aside from operating revenues for capital (2024 to 2026), what Toronto Water and Solid Waste put aside for capital (2019 to 2021), and a childcare capital fund (2019 to 2023). The City labels these as contributions to reserves. The surplus doesn't change because of this, and the line can now be compared across all eight years. *Net reserves* is now below zero in every year: the budgets take more out of reserves than they put in.
- **2025 and 2026: $25.0 million is now an investment, not an expense.** It has a new line, *Investments*, among the internal transfers.
- **2020: $78.1 million for social housing repairs now counts as provincial support.** Before, it was taken off expenses. Revenues and expenses both rise by that amount, so the surplus doesn't change.
- **Staffing: the two parts of the TTC have new estimates for 2020 to 2026.** Wheel-Trans now has the number of positions in the City's budget books (675 in 2026, not 613.9), and the rest of the TTC has what is left. The TTC's total is the same.
- **What hasn't changed:** the City's amounts, the number of rows, and *Taxes and general revenue* for every program in every year.

**Data files**

- New revisions of the spreadsheets: 2026 revision 5, and revision 4 of 2019 to 2025. The earlier ones stay available. The pages in `docs/` list every change.
- In `output/{year}.statement.csv`, 2025 and 2026 have one more line, `Investments`. In `output/{year}.normalized-budget.csv`, `adj_category` no longer has `Development charges` or `Planning Act contributions`. No column changed.
- In `output/staffing.csv`, `count_method` has `budget book's Wheel-Trans count` in place of `TTC split by pay`.
- New: `mappings/staffing-categories.csv` and `mappings/staff-positions.names.csv`. They hold choices that were in our scripts before.

**Dashboard and front page**

- Dashboard 1.9.0: ***Net cost* is now *Net operating*, and has the opposite sign.** It is revenues less expenses, so a program that brings in more than it costs is above zero. Most programs are below zero, because taxes pay for them. Saved links still open, but show the figure with the new sign.
- *Weak points and issues*, in About, is a longer version of *Weak points*. It has the issues that we found in the City's files, and the limits of our own work.
- In *Where all the money goes*, one part is now *To reserves, capital and investments*.
- There are seven new notes on years that can't be compared. Two are gone, because those years can now be compared.
- The front page's chart has the new figures. Its text now says that the surplus alone doesn't cover capital costs, debt principal and the investment, and that money from reserves makes up the difference.

**Corrections**

- The spreadsheets now have the wording on Planning Act money that the pages have had since December 27, and the 2019 one no longer has the note that started from a rounded amount.

## Changes to propose for `CLAUDE.md`

- **Status:** the latest published spreadsheets become 2026 revision 5, and revision 4 of 2019 to 2025. Say who reviewed cbrief-072.
- **Agreed terms:** *Net operating* is revenues less expenses for a program, and *operating surplus* is the same for the whole City. *Investments* is a kind of internal transfer.
- **Tools:** add `scripts/check_about.py`, which checks the amounts in the dashboard's About.
