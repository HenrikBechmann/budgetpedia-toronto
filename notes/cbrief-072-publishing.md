# Publishing the audit's fixes: drafts

Drafts by the planner session (2026-12-29), for Henrik to approve at stop 2. **Published on 2026-12-29.** The final changelog entry is in `CHANGELOG.md`, so the draft below is kept only as a record.

## The entry for `CHANGELOG.md`

## {date}

**Figures**

- **The operating surplus is lower in every year, by $23.4 to $82.5 million.** Money that the City takes out of a reserve now counts as a transfer, not as revenue. The City's budget counts it as revenue. We don't, because it came in earlier. This moves development charges and Planning Act money out of revenue. There is one exception, the provincial gas tax ($91.6 million a year). We still count it as provincial support, and mark that as our correction to the City's record.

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

- **More money is shown as going to capital, and less to reserves.** *To capital* now has the special levies (all years), the money the City sets aside from operating revenues for capital (2024 to 2026), what Toronto Water and Solid Waste put aside for capital (2019 to 2021), and a childcare capital fund (2019 to 2023). The City labels these as contributions to reserves. The surplus doesn't change because of this, and the line can now be compared much more closely across the eight years. Some money for capital stays under reserves, such as the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve. *Net reserves* is now below zero in every year. That doesn't mean that the City's reserves shrink by that amount, because much of what goes into reserve funds for capital is now under *To capital*.
- **2025 and 2026: $25.0 million is now an investment, not an expense.** It has a new line, *Investments*, among the internal transfers.
- **2020: $78.1 million for social housing repairs now counts as provincial support.** Before, it was taken off expenses. Revenues and expenses both rise by that amount, so the surplus doesn't change.
- **Staffing: the two parts of the TTC have new estimates for 2020 to 2026.** Wheel-Trans now has the number of positions in the City's budget books (675 in 2026, not 613.9), and the rest of the TTC has what is left. The TTC's total is the same.
- **What hasn't changed:** the City's amounts, the number of rows, and *Taxes and general revenue* for every program in every year.

**Data files**

- New revisions of the spreadsheets: 2026 revision 5, and revision 4 of 2019 to 2025. The earlier ones stay available. The pages in `docs/` list every change.
- In `output/{year}.statement.csv`, 2025 and 2026 have one more line, `Investments`. No column changed in any file.
- In `output/{year}.normalized-budget.csv`:
  - `adj_category` no longer has `Development charges` or `Planning Act contributions`. It has two new values, `Investments` (2025 and 2026) and `Provincial housing funding` (2020).
  - `flag` has new values, such as `special levies`, `development charges` and `Planning Act money`.
  - `rule_id` has new codes: C36 (special levies), C37 and C42 (Toronto Water and Solid Waste, 2019 to 2021), C38 (social housing repairs, 2020) and C39 (investments, 2025 and 2026). In 2025, C21 is now C40. Rows with C03 (money set aside for capital from 2024 to 2026, and the childcare capital fund from 2019 to 2023) now have `To capital` in `adj_category`, not `Contributions to reserves`.
  - In `group_rule_id`, R23 (2020) and R24 (2025, in place of R21) are new, and R16, R20 and E15 (2020) are gone.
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

## The paragraph for "Who has checked it"

For 2020 to 2024:

> **Three separate Claude sessions reviewed the changes since revision 3,** on 2026-12-29. Another session had made them, following Henrik Bechmann's decisions. The first worked out every line of the statement again from the City's detailed budget, with its own code, and found no wrong figure in it. The second read the changed lines of this page and of the new spreadsheet, and searched the rest for words that the changes had made untrue. It found that we gave no source for our main reason, the budget's "cash basis". When we looked for one, we found that the City's budget counts money from reserves as revenue. So the page now says that our rule is our own choice. It also found a sentence that said too much about money for capital projects. The third read the lines that we changed after that, and found reasons that went further than their evidence. We fixed all of these. No separate session has read the last fixes.

- **2019:** the second session read the whole page and all the words in the new spreadsheet.
- **2026:** the same, and "since revision 4". Add that it found a sentence that gave budgeted amounts as money received, and a few figures that were wrong by 0.1 because of rounding.
- **2025 and 2026,** in place of the "Not reviewed yet" paragraph: "The second session also checked the second principle and [parking tags as a whole](#parking-tags-as-a-whole), which hadn't been reviewed before. It found both sound, apart from a range of row numbers, which is fixed."

## Steps on the day

1. Merge the branch, with `{date}`, `{sheet-YEAR-rN}` and `{ods-YEAR-rN}` filled in. The Review section of the brief lists the lines. Search for them again, because the lines have moved.
2. Replace the "Not reviewed yet" paragraphs (2025 and 2026), and add the paragraph above to "Who has checked it" on all eight pages.
3. Upload the spreadsheets, and list each with `export_products.py YEAR --published SHA256`.
4. Update the table of revisions in `docs/2019-2026-all-years-table.md`, then run `export_all_years.py` and `--check`.
5. Change the links and revision numbers in the dashboard. In About, compare Alex Freeman's figures with ours again, or say that ours have changed since December 24.
6. Change "Last updated" on the front page, run `export_dashboard.py`, commit, build, check and deploy.
7. Update `CHANGELOG.md`, `CLAUDE.md`, `sessions/findings.md` and `sessions/README.md`.
