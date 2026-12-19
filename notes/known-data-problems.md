# Known problems in the City's budget files

What we have found in the detailed budgets for 2019 to 2026, with the amounts, row numbers and page references. `CLAUDE.md` has a one-line warning for each. Read this file before working on any year, comparing years or quoting a total. Add new findings here, and say which years have been checked.

## Totals are not comparable across 2021/2022

| $ millions | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Expenses | 13,553.6 | 13,672.5 | 14,205.1 | 14,225.1 | 15,431.1 | 16,386.5 | 18,131.3 | 18,143.5 |
| Revenues | 13,553.6 | 13,672.5 | 14,205.1 | 15,228.4 | 16,468.0 | 17,474.3 | 19,273.6 | 19,322.5 |
| Revenues minus expenses | 0.0 | 0.0 | 0.0 | 1,003.4 | 1,036.8 | 1,087.8 | 1,142.2 | 1,179.0 |

From 2022 on, the whole gap sits in three rate-supported programs: Toronto Water (94–97% of it), Solid Waste Management Services and Toronto Parking Authority. All other programs together still balance. Toronto Water's contributions to reserves fall from $957M in 2021 to $12M in 2022, which suggests that those contributions were left out of the later files. The budget books confirm it for 2024 (PDF p. 105), 2025 (PDF p. 103) and 2026 (PDF p. 263): the same three amounts are listed as capital contributions and, for Parking, partly a dividend to the City. The other years haven't been checked.

## Workbook totals don't match the budget books

The books give these tax and rate supported totals, in $ billions: 13.47 (2019), 13.5 (2020), 14.02, 14.99, 16.17, 17.12, 18.8, 18.9 (2026). Workbook revenues are higher every year, by about 0.6% in 2019 and 2–2.5% in 2024–2026. The reason is known for three years: the book's gross total leaves out the special levies. Together they equal the workbook's revenues to the thousand. For 2026 that is 18,863,701 (PDF p. 269) plus 458,754 (p. 263). For 2025 it is 18,849,103 (PDF p. 110) plus 424,456 (p. 103). For 2024 it is 17,119,552 (PDF p. 9) plus 354,795 (p. 105). The other years haven't been checked. Resolve or disclose them before publishing totals.

## Provincial gas tax appears as a reserve fund draw

The workbooks show provincial gas tax as a draw from a reserve fund. The budget books count it as provincial money. 2024 to 2026 have been checked against their books. It is $91.6M in each (2024: PDF p. 109, and p. 112, note 1; 2025: PDF p. 107, and p. 110, note 1; 2026: PDF p. 267, and p. 269, note 1), and entry J05 moves it to revenue. No row shows it separately in any of the three. In 2024 it is inside row 5209, with $878,400 of sick leave reserve draws that stay a transfer.

In 2019–2023, Non-Program Revenues has a separate reserve fund draw of $91.6M to $92.5M, which is probably the gas tax. Those years haven't been checked against their books.

## Development charges appear as a reserve fund draw

The 2026 workbook shows $53.7M of development charges as a draw from a reserve fund (`Cont Frm Dev Chg Rf`, 7 rows). Rule C17 counts them as outside revenue. The budget book counts them as reserve draws, so add them back when comparing with it.

Planning Act money is the same kind of case: $1.3M in 2026 (`Cont Frm Plan Act Rf`, 13 rows), counted as outside revenue by rule C19. Add it back too. These were the last 2026 draws whose label names an outside source. The rest say only "Reserves" or "Res Fund".

In 2025 the amounts are $47.9M of development charges (8 rows) and $0.5M of Planning Act money (19 rows), under the same rules. The 2025 book shows only $0.2M for the second (PDF p. 60), and the files don't say why.

In 2024 they are $73.9M (6 rows) and $2.2M (14 rows). The City's reserve forecast confirms the first. For the second, it shows $1.78M as coming from the Land Acquisition fund instead (PDF p. 26).

The other years haven't been checked for either.

## Corporate rows that the files don't explain

Found while testing 2025. Give each one its own look in any year, instead of letting a general rule catch it.

- **Other Recoveries in Non-Program Revenues:** +$34.0M in 2025 (row 7082) and −$250.3M in 2024 (row 5218), counted as federal shelter money by inference (rule C21). It is −$0.3M in 2022, 2023 and 2026.
- **Revenue inside Non-Program Expenditures:** `Fees, Svc Charges` (7.5M in 2024 and 2025, 3.1M in 2026) and `Sundry Revenue` (10.0M in 2022, 5.9M in 2023 to 2025). Henrik decided that they lower expenses (2026-12-19).

## Categories change

- `Salaries And Benefits` (2019–2020) becomes `Salaries` and `Benefits` from 2021.
- `Licences & Permits Revenue`, `Other Subsidies` and `Sundry and Other Revenues` appear only in 2019–2020. `Other Revenue` starts in 2021.
- 2021 has no `Inter-Divisional Charges` or `Inter-Divisional Recoveries`. Every other year has both.
- `Transfers From Capital` is spelled `xTransfers From Capital` in 2025 ($308.6M, as revenue) and is absent in 2026. In 2026, $337.5M of capital recoveries appear as negative expenses instead (`Contra-Cap` items), so published totals for 2025 and 2026 aren't comparable.
- `Contribution To Capital` falls from about $345M in 2023 to under $2M from 2024. Capital from current is labelled as a contribution to reserve funds instead (confirmed for 2026).

## Names change

Only 32 of the 88 program names appear in all eight years. Some changes are spelling, such as `Fire Services` to `Toronto Fire Services`. Others are reorganizations, such as `Parks, Forestry & Recreation`, then `Parks, Recreation and Forestry` (2025), then `Parks and Recreation` plus `Environment, Climate and Forestry` (2026). Commitment items vary most: 180 of about 1,250 labels appear in every year.

## Row-level defects

- 2022: until 2026-12-19, our workbook was an earlier copy with the same 19,714 rows in a different order. It was replaced that day, so 2022 row numbers in older commits don't match. All eight workbooks are now identical to the City's downloads.
- 2021: 3,689 filler rows with `0` in every column, starting at row 17129.
- 2024: row 19958 is blank except for spaces in column I. 2025 also has stray spaces in column I on row 19958, but that row holds real data.
- 2022–2026: about 1,100–1,300 rows a year repeat another row's seven labels. Sum them; don't deduplicate.
- 2019–2023: about 170 rows a year have leading or trailing spaces in a label.
