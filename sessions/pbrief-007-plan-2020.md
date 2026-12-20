---
title: Propose the 2020 mappings
status: done
written: 2026-12-20
depends_on: none
---

# pbrief-007: Propose the 2020 mappings

## Brief

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the earlier pbriefs apart from their Approval sections, `docs/`, and the files in `notes/` other than `known-data-problems.md`. They would hide gaps in the skill.

**Goal:** proposed mappings for 2020, ready for Henrik to approve. No 2020 mapping has been approved.

**Run it in a fresh session.** Follow the `prepare-budget-year` skill as written, steps 1 to 7. Where it doesn't fit 2020, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved files in `mappings/`. Start from the **2021 rules**, because the labels are nearly the same. Use 2022 to 2024 for the Parking Authority's dividend. Test each rule against the 2020 rows before reusing it.
- The Approval sections of `pbrief-002` to `pbrief-006`, for decisions that may apply again.
- `working/2020.operating-budget.csv` and the City's 2020 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2020 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

### Leads

The planner looked at these on 2026-12-20. They are leads, not findings. Check each one, and say in the Report which ones the skill wouldn't have led you to. "Book" is the 2020 budget book in `data/budget books/`.

**Size, balance and totals**
- 17,779 rows in 58 programs, with no filler rows: 16,463 expenses and 1,316 revenues. 178 have stray spaces in a label.
- The file balances: expenses and revenues are both $13,672,454,065.39. Toronto Water, Solid Waste and the Parking Authority each net to about zero, so balancing entries (J01 to J03) don't seem to be needed.
- The workbook agrees with the book, in $ thousands:

  | Step | Amount | Source |
  |---|---:|---|
  | Operating budget, levy and non-levy | 13,534,664 | Book, PDF p. 104 |
  | Special levies: Scarborough subway, City Building Fund | 40,699 + 91,461 | Book, PDF p. 104; row 5134 |
  | Toronto Atmospheric Fund | 5,630 | Rows 13257 to 13263 |
  | **Workbook** | **13,672,454** | |

- Unlike 2021, the book's total already includes what Toronto Water and Solid Waste put aside.
- PDF p. 102 has the net budget and p. 104 the gross. Both include other years' columns, and the numbers don't come out in order as text. PDF p. 109 has totals by category, without the rate programs.

**This budget came before COVID-19.** No row for expected COVID-19 support was found, so C23 and R22 shouldn't be needed. Confirm it. The year-end report shows actuals far from the budget for that reason.

**Categories differ from 2021**
- `Salaries And Benefits` is one category. `Inter-Divisional Charges` and `Inter-Divisional Recoveries` are categories, not sub-categories. `Licences & Permits Revenue`, `Other Subsidies` and `Sundry and Other Revenues` replace `Other Revenue`.
- Run `.venv/bin/python ai-scripts/compare_rules.py 2020 2021 --borrow`. Nine rules match nothing: C06, R02, R03, R05, R08, R13, R14, R15 and R18. The cause looks like these category names. C23, C25, C12, C26, C18, C22, C27, E12, R22 and R01 were left out, because they name a 2021 row.
- A rule that still matches can be wrong too. E01 finds only the charges ($157.0M), and E09 finds much less without the 2021 pay categories.
- Only nine commitment items aren't in 2021, about $1.1M together. The largest are `Other Pension` ($0.52M) and `Permits-St.Events` ($0.51M).
- `Other Subsidies` has five rows, −$18,138,210: 14785 and 14784 (Police, −$10.6M and −$6.4M), 3507 (Exhibition Place, −$969,110), 13251 and 2755. Find out who pays each one.

**Toronto Water and Solid Waste**
- Toronto Water, row 15976, $921,210,058.62, and Solid Waste, row 12853, $18,800,225.50. Both are in the service for the program's contribution for a surplus or deficit. The City labels both as going to reserves.
- For 2021 Henrik followed the City's label, with a note. Check that nothing in 2020 argues against doing the same.

**The Parking Authority pays a dividend this year**
- Row 14758, $70,099,999.78, `Trns-Local Bds & Agc`, is the Authority's whole surplus. The year-end report shows the same $70.1M (PDF p. 5). It is labelled as an expense, under contributions and transfers.
- Row 5133, `Trans Fr Parking` in Non-Program Revenues, is −$54,739,143.30. That is the book's Parking Authority Revenues line (PDF p. 102).
- The two differ by $15,360,856.48. In 2022 to 2024 the rest of the surplus was treated as going to the Authority's capital program. Look for 2020 evidence, in its program note first.
- A default rule would count the $70.1M as a grant and overstate expenses.
- Six other rows have the label `Trans Fr Parking`, −$6,999,457.24 together (17007, 1656, 2044, 4460, 2856 and 641). They stayed in revenue in other years.

**Internal charges**
- Charges are $156,994,848.94 (821 rows) and recoveries −$157,281,824.52 (301 rows). Recoveries are $286,975.58 higher. Find out why, and don't force them to match.
- The 2020 report takes $157 million of "Internal cost recoveries" out of the approved budget (PDF p. 95).
- Rows 5118 (−$18,973,000, Water) and 5117 (−$10,426,700, Health) are the book's administrative support recoveries (PDF p. 102).

**Rows labelled "from current" and "to current"**
- Henrik's decision for 2021 (pbrief-006, question 9): contribution from current is an internal transfer to capital. City programs paying each other under these labels are inter-divisional charges and recoveries.
- 2020 has four revenue rows: 217 ($4,510,048, Capital & Corporate Financing), 4362, 4405 and 14780, −$14,381,152.55 together. It has 10 expense rows, $8,997,047.57. Police (14780) and Legal Services (4380) have $7,249,800 on opposite sides.
- **The borrowed rule C28 takes in row 217, which is wrong if 2021's decision applies.** Match it with the book's Capital from Current: 340,220 thousand gross and 337,447 thousand net (PDF pp. 104 and 102). The difference isn't $4.5M, so look for the reason.

**Debt**
- Row 214, `Debt Charges`, is $666,664,990.38, the book's gross figure (PDF p. 104).
- The 2020 report takes $368 million of principal out of the approved budget (PDF p. 95). That is 55%, not the 60% of 2021 and 2022. Another page says that $402 million was repaid (PDF p. 81), and the 2019 report scheduled $469 million (PDF p. 64). Earlier estimates used the figure that came out of the budget.
- No principal was found outside this row.

**Reserve draws**
- The six corporate rows add up to $323,118,831.03: 216 (development charges, $20.0M), 218 ($35.7M), 5090 (Planning Act, $0.7M), 5091 ($144.4M), 5092 ($30.0M) and 5113 ($92.3M). Provincial gas tax is $91.6M of the last (book, PDF p. 102).
- Briefing Note 34 and its appendix (`backgroundfile-146008` and `146010`) list contributions and draws by fund, as staff recommended them. Try to match the six rows, and contributions in rows 212, 213, 5058, 5101 and 5134.

**Other corporate rows**

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 5123 | Land transfer tax | −$794,020,547.41 | The year-end report budgets 797,691 thousand (PDF p. 22), $3.7M more. Row 5101 sends $68.0M to reserves |
| 5131 | `Tax Levy`, Non-Program Revenues | −$10,192,204 | R01 in other years. The book's Other Tax Revenues, 10,192 thousand |
| 5097 | `Tax Levy`, Non-Program Expenditures | −$4,615,957 | The book has 4,616 thousand for charities' tax rebates (PDF p. 104) |
| 5116, 5105 | Hotel tax and its transfer | −$61,572,000, $30,027,000 | C14. The book has 31,545 thousand net and 30,027 thousand gross |
| 5120, 5119 | Investment income, `Interest Income` | −$232.6M, −$32.0M | The second equals the book's Tax Penalty Revenue |
| 5115, 5114 | `Fines`, and `Fees, Svc Charges` | −$89.7M, −$27.3M | The book has 114,840 thousand for parking tags and 27,900 thousand for the Woodbine casino. Part of row 5114 may be parking tag fees: $114,840 thousand less the fines is $25.1M. The same row is unexplained in 2022 to 2026, so an answer here helps those years |
| 5129, 5107, 5124 | `Sundry Revenue`, `Other Expenses`, `Other Recoveries` in Non-Program Revenues | −$34.4M, $9.8M, −$0.5M | The first may be the casino and other revenue. Look at each one by itself |
| 5093 to 5096 | Revenue inside Non-Program Expenditures | −$5.7M, −$1.45M, −$0.25M, −$1.0M | Fees, fines, `Other Recoveries`, sundry (C22) |
| 215, 220, 222 | Revenue in Capital & Corporate Financing | −$0.3M, −$3.2M, −$3.4M | 222 is the loan repayments, C25 |
| 5089 | Waste rebate | $85,371,017 | C10. The book has the same gross, but 75,371 thousand net. Find the other $10.0M |
| 5087, 5088 | Tax write-offs, tax increment grants | $71.3M, $29.3M | The book has 65,422 thousand for write-offs and 29,287 thousand for the grants. The charities' rebates may be part of the difference |
| 5051, 5066, 5086 | Pay in Non-Program Expenditures | $53.0M, $58.1M, $31.5M | Compare with the book's employee liabilities, 70,833 thousand, and parking tag enforcement, 62,112 thousand |

**Other rows**
- **Development charges:** 9 rows, −$38,435,718.94. **Planning Act:** 13 rows, −$1,140,473.64.
- **`Contrib - Other`:** 25 rows, −$8,796,849.34. Row 13256 is −$5.2M at the Toronto and Region Conservation Authority (C18).
- **Hotel and shelter rent:** `Motel/Hotel Rent Chg`, row 9723, $33.7M. `Rental Of Prop.` in Shelter is only $7.6M (row 9770), against $108.8M in 2021. Check whether E12 still makes sense.
- **`Income Credits`,** row 13973, −$44.0M, the same as in 2021 and 2022. It is the only negative expense. No revenue row is positive.
- **Exhibition Place pair:** $969,110 (rows 3507 and 3501). Leave it as published and disclose it, as in the other years.

**Moves from 2021 to explain,** $ millions. Some may only be relabelling:

| Category | 2020 | 2021 |
|---|---:|---:|
| Salaries and benefits | 6,092.5 | 6,232.6 |
| Service and rent | 2,178.3 | 2,342.0 |
| To reserves | 1,492.2 | 1,569.5 |
| User fees | −2,449.1 | −1,624.9 |
| Provincial support | −2,222.8 | −3,848.0 |
| Recoveries from capital | −278.8 | −192.4 |

2021's provincial support includes $1,519.0M of expected COVID-19 support. Budgeted transit fares may explain most of the fall in user fees.

**The documents are already in `data/`.** Don't download more without asking.
- `data/budget notes/2020.*` has 64 files: 57 program notes, the staff report and its appendices, Briefing Notes 32, 34 and 47, and others. 55 of the program notes say "approved" or "adopted". Solid Waste still has staff's recommendation (PDF p. 6), and Toronto Community Housing has no recommendations page.
- Some approved notes still have staff's wording in their tables. Check each heading before calling a figure approved.
- Council's approval is in `data/budget agendas/`, item 2020.EX13.2.
- No briefing note on parking tags was found for 2020.

### Known limits

- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.
- `scripts/export_summaries.py` can't read the 2021 tables and hasn't been tried on 2020. If it stops in a scratch copy, read the tables from the PDF, and don't fix the script here.
- Searching the whole budget book (747 pages) takes several minutes. Save its text once, as the skill says.
- The 2021 output may be under review. If its review changes a 2021 rule, the planner will say so.

**Questions for Henrik:** bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open. Apply the stopping rule: settle or disclose anything that could move a main line or the surplus by 1% or more, and note smaller items. Don't ask again about what the 2021 decisions already settle, unless 2020 is different.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. Let scripts process the rows and print summaries.

**Deliverable**
- `mappings/2020.journal-entries.proposed.csv`
- `mappings/2020.classification.proposed.csv`
- `mappings/2020.groups.proposed.csv`
- The Report below, with:
  - the short statement for 2020, in $ millions, marked as proposed, beside 2021's
  - every check from step 6, with its numbers, including any that fail
  - each borrowed rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn

**Out of scope**
- Editing `scripts/`, the skill, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The approved mappings. If 2020 shows that one of them may be wrong, report it.
- The expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2019 mappings. Use 2019 only to compare.

**Done when**
- Every 2020 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, a coding brief applies the 2020 mappings and corrects the skill.

## Approval

**The 2020 mappings: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session: all six as recommended ("agreed to all six").

| # | Question | Decision |
|---|---|---|
| 1 | Debt, row 214, $666.7M (J04) | 55% principal and 45% interest, an estimate |
| 2 | Row 10217, $78.1M, `Trans Fr Capital Fnd` in Shelter (E15) | Set it against grants and keep the City's label. Say that it's probably provincial money for Toronto Community Housing repairs |
| 3 | Refugee money that the City had requested, $76.9M inside row 9800 (C31) | It stays in federal support, with a flag and a note |
| 4 | The Parking Authority's surplus, row 14758, $70.1M (C30, J03) | Split it into the $54.7M dividend and $15.4M for the Authority's own capital. Both are transfers |
| 5 | The internal charges gap, $1.16M | Its own line, with no adjustment |
| 6 | The Exhibition Place pair, $969,110 (rows 3501 and 3507) | It stays as published for now. Decide for all years together |

**What the planner's check added**

- **Question 2:** the Shelter budget note also describes a transfer from capital for "a fully funded provincial time-limited program" (PDF p. 9). Its capital plan shows 78,011 thousand for the housing repairs, with the same amount of provincial money (PDF p. 15).
- **Question 3:** the year-end variance report says that the Refugee Response program's revenue was lower than planned (PDF p. 27). It gives no amount.
- **The $12.2M difference from the budget book** between services and salaries is unexplained. The page says so. No decision was needed.

**One bookkeeping change from the proposal.** In C30 and the first line of J03, the adjusted category is now `To capital`, not `Parking Authority surplus`. J05 works the same way. It avoids an extra line of zero in the statement, and no amount changes.

**The approved files** are `mappings/2020.*.csv`. The Report's links to names with `.proposed` are from before the approval: those files were renamed. The other changes are the status, and a note of Henrik's decision in seven reasons.

**How they were checked:** the planner recomputed every rule, group and line with separate code, which also produced `2020.expected-totals.csv`, `2020.expected-classification.csv` and `2020.added-labels.csv`. `scripts/normalize_year.py 2020`, run unchanged in a scratch copy, passed every check and matched every line.

The output is built by [cbrief-026](cbrief-026-restate-2020.md), which also adds the Report's lessons to the skill.

## Report

**Status:** proposed on 2026-12-20. Nothing is approved. The planner checks this first, then Henrik decides.

**In short:** the 2021 rules fit 2020 after the category names are changed. Every row has one type, and every row that isn't a transfer has one group. The proposed operating surplus is **$1,821.3 million**, beside $1,953.5 million for 2021. Two checks don't pass, and neither can be fixed from the files:

- Recoveries between City divisions are $0.29 million more than the charges.
- The file has $12.2 million in services that the budget book has in salaries. The total is the same.

One borrowed rule still matched but was wrong. A $78.1 million repayment from capital pays for housing subsidies, not staff, so it has a new rule (E15).

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). 18 min of working time, 42 replies and about 77,000 output tokens, read just before the commit. pbrief-006 took 17 minutes, 37 replies and about 76,000. No `/usage` reading was taken.
- **Produced:**
  - [2020.journal-entries.proposed.csv](../mappings/2020.journal-entries.proposed.csv): 3 entries, 9 lines
  - [2020.classification.proposed.csv](../mappings/2020.classification.proposed.csv): 29 rules
  - [2020.groups.proposed.csv](../mappings/2020.groups.proposed.csv): 34 rules

### Proposed statement for 2020, beside 2021

In $ millions. **Proposed, pro forma and partly estimated.** Both years start from City of Toronto budgets. 2021 is the approved version.

| Line | 2020 proposed | 2021 approved |
|---|---:|---:|
| Property tax | 4,522.5 | 4,652.6 |
| User fees and licences | 2,497.3 | 1,540.2 |
| Provincial support | 2,314.4 | 2,420.6 |
| Sale of water | 1,308.1 | 1,322.1 |
| Land transfer tax | 794.0 | 694.0 |
| All other revenue | 759.3 | 697.6 |
| Federal support | 251.4 | 288.4 |
| Expected COVID-19 support | – | 1,519.0 |
| **Revenues** | **12,447.0** | **13,134.5** |
| Direct service costs | 6,904.4 | 7,140.2 |
| Outsourcing | 1,908.8 | 2,076.7 |
| Grants and transfers | 1,638.5 | 1,802.3 |
| Debt interest (estimate) | 300.0 | 293.4 |
| Internal charges | −1.2 | −1.5 |
| Offsets | −124.8 | −130.0 |
| **Expenses** | **10,625.7** | **11,181.1** |
| **Operating surplus** | **1,821.3** | **1,953.5** |
| *Where it goes:* to reserves | 1,492.2 | 1,569.5 |
| To capital | 354.3 | 339.2 |
| Debt principal (estimate) | 366.7 | 440.1 |
| From reserves | −391.9 | −381.1 |
| Parking Authority dividend | 0.0 | −12.0 |
| Parking Authority deficit, covered from earlier earnings | 0.0 | −2.2 |
| **Total** | **1,821.3** | **1,953.5** |

To the cent, 2020 is: revenues 12,446,981,011.64, expenses 10,625,704,968.95, surplus 1,821,276,042.69.

The 2020 budget was approved on February 19, 2020, before the pandemic. 2021's includes $1,519.0M of expected COVID-19 support and much lower transit fares, so the two years aren't alike.

### Checks

| Check (skill step 6) | Result | Numbers |
|---|---|---|
| Working file against the workbook | Pass | 17,779 of 17,779 rows. The workbook's checksum matches the manifest |
| Every row has one type | Pass | 17,779 rows, 0 unmatched. There are no filler rows |
| Every row that isn't a transfer has one group, and no transfer has one | Pass | 0 ungrouped, counting the journal lines |
| Every rule matches at least one row | Pass | 29 of 29, and 34 of 34 |
| Published totals | Pass | 13,672,454,065.39 on each side |
| Each journal entry adds up to zero | Pass | J03 0.00, J04 0.00, J05 0.00 |
| Rate-supported programs balance as published | Pass | Water 0.00, Solid Waste 0.12, Parking Authority −0.12 |
| Surplus equals the net transfers | Pass | 1,821,276,042.69 each |
| **Inter-divisional charges cancel** | **Fail** | Recoveries 157,281,824.52 (301 rows), charges 156,994,848.94 (821 rows), difference −286,975.58. Reason below |
| Total against the budget book | Pass | 13,534,664 + 40,699 + 91,461 + 5,630 = 13,672,454 thousand |
| Corporate programs against the book (PDF pp. 102, 104, 106) | Pass | Gross and revenue agree for all three, in $ thousands: 1,026,797 and 71,023; 541,696 and 188,047; 114,265 and 1,601,665 |
| Capital from current, gross, revenue and net | Pass, with an inference | Gross 340,220 is rows 211 and 212. Revenue 2,773 is part of row 217 |
| **Categories against the book** (PDF p. 109) | **Partly** | All agree within $1 thousand except services (file 12,200 thousand higher) and salaries (file 12,200 thousand lower) |
| Offsets move amounts without changing the surplus | Pass | 570,765,503.05 from revenue to expense, 203,554,338.19 from expense to revenue |
| Each City category splits fully into revenue, expense and transfer | Pass | 0 differences |
| Corporate reserve rows against the City's reserve forecast | Pass | Rows 212, 213, 218, 5058, 5059, 5091, 5092, 5101 and 5113 match, in $ thousands |
| The same code reproduces the approved 2021 and 2022 statements | Pass | Every line, to the cent |
| `compare_rules.py 2020` on a scratch copy of the proposals | Pass | 63 rules, none that differ from their expected rows and amounts |
| Quotes in the reasons | Pass | Each found on its cited page. Amounts were checked by script, and sums by hand |

**The failed check.** The label on each recovery names the division that pays.

- **Toronto Water:** others recover $206,359.07 more than it is charged. *Inference:* it is in what Corporate Real Estate Management recovers (5,434,907.58), against the rent and facility charges that Water records (5,228,547.57).
- **Solid Waste:** others recover $80,617.97 more. *Inference:* it is mainly the $81,432.77 recovered by Environment & Energy, which has no matching charge.
- Every other payer agrees within about $2, apart from $2,900 that two programs seem to have swapped.
- The rows labelled from and to current add $874,056.98, so the line on the statement is −$1.16M.

**Services and salaries, $12.2M.** No single row or sub-category explains it. Most program notes agree with the file. The Police and Library notes have small differences, and the TTC's wasn't compared. It's 0.6% of outsourcing and 0.2% of direct service costs. Unexplained.

**Shares with no clear purpose**
- Outsourcing: 15.8% is labelled only `Other Expenses` ($302.3M), more than half of it the TTC's.
- User fees: $1,701M is labelled only `Fees, Svc Charges`. Most of it is the TTC's.

### Each borrowed rule

Amounts are in dollars with the City's signs: expenses positive, revenues negative. "Reused" includes rules where only the row number or the spelling changed.

**Journal entries**

| Entry | Status | 2020 | 2021 |
|---|---|---|---|
| J03, the Parking Authority's surplus | Changed from 2022 to 2024: a split of row 14758, not an added entry | 70,099,999.78: dividend 54,739,143.30, to capital 15,360,856.48 | Not used |
| J04, debt split | Changed: 55% principal, not 60%. Estimate | 666,664,990.38: principal 366,665,744.71, interest 299,999,245.67 | 733,486,430.35: principal 440,091,858.21, interest 293,394,572.14 |
| J05, gas tax inside a reserve draw | Reused | 92,324,700.20, of which 91,600,000 is gas tax | The same |
| J01, J02, the rate programs' contributions | Not needed, as in 2021 | – | – |

**Classification rules**

| Rule | What it covers | Status | Rows 2020 | 2020 | Rows 2021 | 2021 |
|---|---|---|---:|---:|---:|---:|
| C17 | Development charges | Reused | 9 | −38,435,718.94 | 5 | −51,973,460.09 |
| C19 | Planning Act contributions | Reused | 13 | −1,140,473.64 | 9 | −2,116,927.75 |
| C01 | Contributions from reserves | Reused | 123 | −483,504,021.21 | 110 | −472,686,482.00 |
| C02 | Contributions to reserves | Reused | 284 | 160,809,276.62 | 274 | 148,957,433.96 |
| C03 | Contributions to reserves | Reused | 1 | 1,000,000.00 | 1 | 1,000,000.00 |
| C04 | Contributions to reserves | Reused | 72 | 1,330,398,731.55 | 69 | 1,419,537,813.20 |
| C05 | To capital | Reused | 7 | 343,455,502.54 | 6 | 349,534,953.29 |
| C30 | Parking Authority surplus | New: The Parking Authority's whole surplus, split by J03 | 1 | 70,099,999.78 | – | – |
| C20 | Recoveries from capital | Reused | 135 | −278,811,628.85 | 120 | −192,354,355.98 |
| C06 | Inter-divisional | Changed: Matched by category, as in 2024 | 301 | −157,281,824.52 | 295 | −163,575,636.45 |
| C07 | Recoveries | Reused | 70 | −63,158,928.69 | 72 | −70,096,888.66 |
| C08 | Recoveries | Reused | 24 | −45,695,362.79 | 30 | −40,027,553.03 |
| C25 | Recoveries | Reused | 1 | −3,366,741.09 | 1 | −3,076,866.00 |
| C09 | Discounts received | Reused | 9 | −691,684.96 | 9 | −691,684.96 |
| C10 | User fees | Reused | 1 | 85,371,017.00 | 1 | 75,371,017.00 |
| C11 | User fees | Reused | 2 | 646,566.44 | 2 | 516,884.44 |
| C12 | Parking Authority dividend | Changed: Back to 2022 to 2024: the Authority's payment is in the file | 1 | −54,739,143.30 | 1 | −12,000,000.00 |
| C13 | Taxation | Reused | 2 | 72,783,582.95 | 2 | 64,655,913.95 |
| C14 | Taxation | Reused | 1 | 30,027,000.00 | 1 | 14,478,491.00 |
| C15 | Collection and investment costs | Reused | 10 | 14,726,171.80 | 10 | 14,022,530.00 |
| C16 | Corporate expenses | Reused | 1 | −5,685,429.60 | 1 | −5,791,000.00 |
| C18 | Recoveries | Reused | 1 | −5,202,798.00 | 1 | −5,332,867.00 |
| C22 | Corporate expenses | Reused | 1 | −1,000,000.00 | 1 | −5,000,000.00 |
| C27 | To capital | Reused | 1 | −4,510,048.00 | 1 | −10,341,934.86 |
| C28 | Inter-divisional | Reused | 3 | −9,871,104.55 | 3 | −9,871,104.55 |
| C31 | as published | New: Flags the requested refugee money. The treatment is the same as D01 | 1 | −83,593,850.11 | – | – |
| D01 | as published (revenue default) | Reused | 622 | −12,435,765,307.14 | 634 | −11,638,903,561.35 |
| C29 | Inter-divisional | Reused | 10 | 8,997,047.57 | 7 | 9,521,955.36 |
| D02 | as published (expense default) | Reused | 16,072 | 11,554,139,169.14 | 15,459 | 12,107,455,327.22 |
| C23 | Expected COVID-19 support | Dropped: The budget came before COVID-19 | – | – | 1 | −1,518,974,996.50 |
| C26 | Parking Authority earlier earnings | Dropped: The Authority had no deficit to cover | – | – | 1 | −2,237,000.24 |

**Group rules**

| Rule | What it covers | Status | Rows 2020 | 2020 | Rows 2021 | 2021 |
|---|---|---|---:|---:|---:|---:|
| E01 | Internal charges | Changed: Matched by category, as in 2024 | 1,122 | −286,975.58 | 1,171 | −1,173,183.00 |
| E14 | Internal charges | Reused | 13 | −874,056.98 | 10 | −349,149.19 |
| E15 | Grants and transfers | New: Repayment of housing subsidies, taken out of E11 | 1 | −78,063,187.02 | – | – |
| E11 | Direct service costs | Reused | 134 | −200,748,441.83 | 120 | −192,354,355.98 |
| E02 | Offsets | Reused | 107 | −124,800,945.13 | 115 | −130,016,859.65 |
| E03 | Debt interest | Reused | 3 | 299,999,245.67 | 3 | 293,394,572.14 |
| E04 | Outsourcing | Reused | 1 | 45,892,914.00 | 1 | 46,490,000.00 |
| E05 | Grants and transfers | Reused | 2 | 27,050,000.00 | 2 | 27,200,428.00 |
| E06 | Direct service costs | Reused | 3,795 | 188,079,601.59 | 3,479 | 195,214,598.42 |
| E07 | Outsourcing | Reused | 3,639 | 1,862,888,337.32 | 3,496 | 1,921,325,215.82 |
| E10 | Direct service costs | Reused | 9 | 15,804,808.09 | 7 | 15,622,080.51 |
| E13 | Direct service costs | Reused | 5 | 11,280,760.98 | 4 | 12,810,272.02 |
| E08 | Grants and transfers | Reused | 210 | 1,689,482,893.74 | 218 | 1,775,141,895.39 |
| E09 | Direct service costs | Changed: Pay is one category | 7,589 | 6,890,000,014.10 | 7,374 | 7,108,922,937.11 |
| R01 | All other revenue | Changed: The category's name | 1 | −10,192,204.00 | 1 | −10,534,015.00 |
| R02 | Land transfer tax | Changed: The category's name | 1 | −794,020,547.41 | 1 | −694,020,547.41 |
| R03 | All other revenue | Changed: The category's name | 2 | −70,579,000.00 | 2 | −24,009,929.00 |
| R04 | All other revenue | Reused | 1 | 30,027,000.00 | 1 | 14,478,491.00 |
| R05 | Property tax | Changed: The category's name | 3 | −4,595,243,485.00 | 3 | −4,717,257,132.00 |
| R06 | Property tax | Reused | 2 | 72,783,582.95 | 2 | 64,655,913.95 |
| R07 | Provincial support | Reused | 70 | −2,222,765,163.57 | 82 | −2,329,021,403.80 |
| R08 | Provincial support | Reused | 1 | −91,600,000.00 | 1 | −91,600,000.00 |
| R09 | Federal support | Reused | 29 | −251,397,727.65 | 30 | −288,350,830.93 |
| R10 | Sale of water | Reused | 4 | −1,308,071,866.46 | 4 | −1,322,085,412.11 |
| R11 | User fees and licences | Reused | 3 | 86,017,583.44 | 3 | 75,887,901.44 |
| R12 | User fees and licences | Changed: Licences are a category of their own | 300 | −2,583,353,333.47 | 305 | −1,616,135,132.51 |
| R13 | All other revenue | Changed: The category's name | 5 | −264,848,284.65 | 5 | −256,689,657.18 |
| R14 | All other revenue | Changed: The category's name | 5 | −163,515,986.28 | 7 | −139,365,142.70 |
| R15 | All other revenue | Changed: The category's name | 1 | −96,389,245.00 | 1 | −93,209,060.00 |
| R16 | All other revenue | Reused | 9 | −38,435,718.94 | 5 | −51,973,460.09 |
| R20 | All other revenue | Reused | 13 | −1,140,473.64 | 9 | −2,116,927.75 |
| R17 | All other revenue | Reused | 10 | 14,726,171.80 | 10 | 14,022,530.00 |
| R18 | All other revenue | Changed: Other Subsidies is a category of its own | 187 | −157,327,106.65 | 181 | −145,218,087.52 |
| R19 | All other revenue | Reused | 15 | −1,655,207.11 | 12 | −3,007,211.19 |
| E12 | Outsourcing | Dropped: Shelter rent is only $7.6M (row 9770), so it follows E06 | – | – | 1 | 108,839,016.15 |
| R22 | Expected COVID-19 support | Dropped: Goes with C23 | – | – | 1 | −1,518,974,996.50 |

### The leads

**Confirmed as written**
- Rows, programs, balance, published totals, and the reconciliation to the budget book. The special levies and the Toronto Atmospheric Fund are the whole difference.
- No row for expected COVID-19 support.
- Toronto Water and Solid Waste: nothing in 2020 argues against following the City's label. Their notes call the money a "Capital Contribution", as in 2021. Unlike 2021, the book's total includes it.
- Category names, the nine rules that match nothing, and E01 and E09 matching too little.
- Row 5131 is the book's Other Tax Revenues. Row 5119 equals Tax Penalty Revenue (*inference*). The hotel tax is 61,572 thousand, with 30,027 passed on.
- Development charges, Planning Act money, the conservation authority's row, and Income Credits (still unexplained).
- Six other `Trans Fr Parking` rows stay in revenue. No row that pays them was found.
- Debt principal: 55%. A second figure agrees: Council approved sinking fund levies of $366.9M, also 55%.

**Corrected or explained**

| Lead | Finding |
|---|---|
| Row 217, $4.5M, against the book's 2,773 thousand | The 2,773 is three amounts that Council added: 1.070, 0.858 and 0.845 million, each "from unutilized prior year capital from current funding" (`EX13.2`, PDF pp. 5, 20 and 23). It's money coming back from capital, so it supports 2021's decision. The other 1,737 thousand is on the Debt Charges line (*inference*) |
| Row 5101, $68.0M | 40,000 thousand for capital financing and 28,039 for tax rate stabilization. Staff proposed 5,023 thousand more, and Council took it off (`EX13.2`, PDF p. 23) |
| Waste rebate, $10.0M between gross and net | A draw on the waste management reserve, inside row 5092 |
| Reserve draws and contributions | The City's reserve forecast names the fund behind every corporate row. Row 5134 is the exception: staff proposed 59,745 thousand for the City Building Fund, and Council approved 91,461 |
| Exhibition Place pair, $969,110 | Its notes say that this is a City subsidy for the Royal Agricultural Winter Fair's rent (PDF p. 17). It's the City's own money counted as revenue. The rule leaves it as published |
| The Parking Authority's other $15.4M | Its capital plan is paid for from its "Current & Future Retained Earnings". No document says what this amount is for, so "to capital" is an *inference* |
| Other Subsidies, five rows | Exhibition Place's is the City's own money. The file doesn't name the payers of the Police rows (14784 and 14785). *Inference:* the province, because in 2019 the Police had one provincial row in their place (row 14797, $47,619,400.04). The amounts don't match exactly. Economic Development & Culture (row 2755) and TO Live (row 13251) are $127,000 together, not traced |
| Fees in row 5114, $27.3M | About $25.1M is parking tag fees: the book's 114,840 thousand less the fines in row 5115 (*inference*). The other $2.2M is unexplained |
| Sundry revenue in row 5129, $34.4M | Includes the casino's $27.9M (*inference*). The other $6.5M is unexplained |
| Write-offs above the book | 4,616 thousand is the charities' rebates (*inference*). 1,279 thousand is unexplained (932 in 2021, 962 in 2022) |
| Pay in Non-Program Expenditures, $142.7M | Part is the police parking unit. The book's parking tag cost, 62,112 thousand, is that unit's budget and row 5079. The rows don't show the split |
| Shelter rent and E12 | Not needed. Hotel rooms have their own label, already in Outsourcing |

**New, not in the leads**
- **Row 10217, $78.1M, `Trans Fr Capital Fnd` in Shelter.** It's in an activity with $425.8M of housing subsidies and only $3.8M of pay. The capital plan has a project for repairs to Toronto Community Housing, 78,011 thousand, with the same amount of provincial financing. *Inference:* this row is that money.
- **Row 9800, $83.6M, federal refugee money.** The budget book says that the budget "includes a request of $76.9 million to the Government of Canada". It wasn't confirmed when Council approved the budget.
- **Street furniture.** In 2020 this money goes into a reserve fund directly. From 2021 it goes through the operating budget, so 2021's revenue and contributions to reserves are each about $29.0M higher for that reason alone (*inference*).

**Still unexplained, and disclosed in the rules**

| Rows | What | Amount |
|---|---|---:|
| 13973 | Income Credits | −$44.0M |
| 5107 | `Other Expenses` in Non-Program Revenues | $9.8M |
| 5129, 5114 | What is left of the sundry revenue and fees | $6.5M, $2.2M |
| 5093, 5096 | Fees and sundry revenue in Non-Program Expenditures | $5.7M, $1.0M |
| 215, 219, 221 | Other revenue inside the book's Debt Charges line | $4.2M |
| 220, 5095, 5124 | `Other Recoveries` in corporate programs | $3.9M |
| 5120 | Investment income above the book's two lines | $2.0M |
| 5123 | Land transfer tax below the book's line, as in 2021 to 2023 | $3.7M |

**Large moves from 2021,** $ millions

| Category | 2020 | 2021 | What the files show |
|---|---:|---:|---|
| User fees and licences | −2,590.7 | −1,624.9 | The TTC is $788.5M of the $965.8M, and the Parking Authority $74.9M. 2020 lists licences apart, so they are added here |
| Provincial support | −2,222.8 | −3,848.0 | $1,519.0M is the COVID-19 row |
| Service and rent | 2,178.3 | 2,342.0 | Shelter is $141.9M higher in 2021 |
| Salaries and benefits | 6,092.5 | 6,232.6 | Public Health ($59.4M), TTC ($35.6M), Shelter ($28.0M) and Paramedics ($23.1M) are higher in 2021 |
| To reserves | 1,492.2 | 1,569.5 | Special levies ($49.8M) and Toronto Water ($25.3M) are higher in 2021 |
| Recoveries from capital | −278.8 | −192.4 | $78.1M is row 10217 |

**Leads the skill wouldn't have given me**
- How to treat the Parking Authority's surplus. The skill says that a contribution may already be in the file under another name, but not that its row should then be split.
- The waste rebate's missing $10.0M.

### Departures from the skill and the brief

- The checks ran from scratch scripts that import the matching functions in `normalize_year.py`. The script itself wasn't run on 2020, because it needs approved files.
- `export_summaries.py` wasn't tried on 2020. The tables were read from the PDF.
- The workbook was checked against the manifest, not against the City's current download.
- The reserve forecast and staff report show what staff recommended. They're cited for fund names and matching amounts only. Where Council changed a figure, its decision is cited.
- Program draws on funds that hold fees or restricted money stay as transfers, as in the approved years. The largest is the Public Realm fund ($34.4M in two programs).
- pbrief-006's Report was read for its format after the proposals were first written. E15 was added after that, from the 2020 files.
- Expected-totals and added-labels files, and skill step 8, are out of scope and weren't done.
- Nothing in 2020 shows that an approved mapping is wrong. E11 was tested in 2019 to 2025, and no other repayment above $3M is for grants. The 2026 file has no rows with that label or category.

- **Decisions still needed from Henrik:** the proposed files already follow the recommendations.
  1. **Debt split.** 55% principal and 45% interest? **Recommended: yes.** It comes from the 2020 financial report's $368M, as the share did in 2021. At 60% the surplus would be $33.3M (1.8%) higher.
  2. **Row 10217, $78.1M, the repayment for housing repairs.** Set it against grants (E15), not staff costs? **Recommended: yes.** The other choice is to count it as provincial support, because the money is probably the province's. Then revenues and expenses would both be $78.1M higher, and the surplus the same. I'd keep the City's label, because the source is an inference.
  3. **Requested federal refugee money, $76.9M inside row 9800.** Leave it in federal support, with a flag and a note? **Recommended: yes.** The label names the right government. A line of its own, like 2021's COVID-19 line, would need an estimated split.
  4. **The Parking Authority's surplus, $70.1M (J03 and C30).** Split it into the $54.7M dividend and $15.4M kept for capital, as in 2022 to 2024? **Recommended: yes.** Both are transfers, so the surplus doesn't depend on the split. Left as the City labels it, the surplus would be $70.1M lower.
  5. **The internal charges line, −$1.16M.** Show it unadjusted, as in 2021? **Recommended: yes.**
  6. **The Exhibition Place pair, $969,110.** There is now evidence that it's the City's own money. Leave it as published, and decide for all the years together? **Recommended: yes.** It doesn't change the surplus, and it's under 0.1% of any total.

  The decisions for 2021 cover the rest: Toronto Water and Solid Waste, row 217, the from and to current rows, C07, C16, C22, C25, and the revenue left inside corporate expenses.

- **What the skill should learn:**
  - **Test a borrowed rule by its largest rows, not only its total.** Read the service and activity of any row that moved the total. C20 and E11 matched and reconciled, but one row paid for grants.
  - **Compare a repayment with the pay in the same activity.** If it's much larger than the pay, it isn't for staff.
  - **When a program's surplus is already in the file, split that row instead of adding an entry.** The skill says to look for it (step 2), but not what to do with the Parking Authority's. In 2020 it is one expense row, 14758.
  - **Search Council's decision for "increase" and "decrease"** when an approved figure differs from the staff figure. The skill already says to read the decision. This is a quicker way in, and it explained rows 217 and 5101.
  - **The reserve forecast covers contributions as well as draws.** The skill mentions only draws. Match both to the corporate rows, then allow for what Council changed.
  - **Search for "request" as well as "expected" and "confirmed"** when looking for money that wasn't secured.
  - **Check debt principal against the sinking fund levies** in the same year's budget book.
  - **Money can bypass the operating budget in one year and go through it in the next.** Check large rows that appear or disappear before calling them a change in funding.
  - **A program's notes can have a footnote that names the payer.** The Exhibition Place one answered a question left open in the other years.
  - **A table of category names by year would help.** The skill says to check the spelling, but 2020 also splits some of 2021's categories and joins others.

## Review

_(only if Henrik asks for one)_
