---
title: Propose the 2020 mappings
status: queued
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

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
