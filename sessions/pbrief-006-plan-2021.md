---
title: Propose the 2021 mappings
status: done
written: 2026-12-20
depends_on: none
---

# pbrief-006: Propose the 2021 mappings

## Brief

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the earlier pbriefs apart from their Approval sections, `docs/`, and the files in `notes/` other than `known-data-problems.md`. They would hide gaps in the skill.

**Goal:** proposed mappings for 2021, ready for Henrik to approve. No 2021 mapping has been approved.

**Run it in a fresh session.** Follow the `prepare-budget-year` skill as written, steps 1 to 7. Where it doesn't fit 2021, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved files in `mappings/`. Use the **2024 rules for the labels** and the **2022 and 2023 decisions for the judgements**; the first lead says why. They are a starting point. Test each rule against the 2021 rows before reusing it.
- The Approval sections of `pbrief-002` to `pbrief-005`, for decisions that may apply again.
- `working/2021.operating-budget.csv` and the City's 2021 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2021 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

### Leads

The planner looked at these on 2026-12-20. They are leads, not findings. Check each one, and say in the Report which ones the skill wouldn't have led you to.

**Size, balance and totals**
- 20,816 rows, of which 3,689 are fillers with `0` in every column, from row 17129 on. That leaves 17,127 real rows in 59 programs. 230 of them have stray spaces in a label.
- The file balances: expenses and revenues are both $14,205,052,319.42. Toronto Water, Solid Waste and the Parking Authority each net to about zero, so the balancing entries of later years (J01 to J03) don't seem to be needed. Their contributions are already in the file:
  - Toronto Water, row 15428, $946,512,280.55
  - Solid Waste, row 10932, $17,136,952.76
  - The Parking Authority has a deficit instead, covered by row 14248 (`Cont - Local Boards`, −$2,237,000.24)
- **These two contributions raise a question for Henrik.** The City labels them as contributions to reserves. In 2022 to 2026 we added the missing money as a transfer to capital. The surplus is the same either way, but two lines of the statement aren't. Propose one treatment, and show how 2021 and 2022 compare under it.
- The workbook agrees with the budget book, in $ thousands:

  | Step | Amount | Source |
  |---|---:|---|
  | Operating budget, levy and non-levy | 13,051,514 | Book, PDF p. 103 |
  | Contributions from Solid Waste and Toronto Water | 17,137 + 946,512 | Book, PDF p. 101 |
  | The book's total ($14.02 billion) | 14,015,163 | Sum |
  | Special levies | 40,699 + 141,290 | Book, PDF pp. 101 and 103; row 4991 |
  | Toronto Atmospheric Fund | 7,900 | Rows 12800 to 12803 |
  | **Workbook** | **14,205,052** | |

- PDF p. 101 has the net budget and p. 103 the gross. Both include columns for other years, and the numbers don't come out in order as text.

**Labels**
- 484 of the 679 commitment items aren't in 2022, but only 21 aren't in 2024 ($12.9M). `mappings/label-pairs.2022-2023.csv` has 483 of the 484 in its `label_other_years` column.
- Run `.venv/bin/python ai-scripts/compare_rules.py 2021 2024 --borrow`. C06, E01 and R08 matched nothing. C21, C12, C18, C22, E12, R21 and R01 were left out because they name a 2024 row. Find each one's 2021 row, and those of the 2022 rules C23, C24, C25 and R22.
- The largest labels that 2024 lacks: `Government Grants` (−$6.42M), `Rec.From Abcs-Loan R` (row 215, −$3,076,866; C25 in 2022), `Section 37/45 Paymts` ($1.28M), `IDC-Map & Surv Ser` ($0.65M) and `Fnds Allo Within Fnd` (−$0.47M).

**Internal charges**
- 2021 has no categories for them. They are sub-categories inside `Other Expenditures` (876 rows, $162,402,453.45) and `Other Revenue` (295 rows, −$163,575,636.45).
- They don't cancel: recoveries are $1,173,183 higher. Find out why, and don't force them to match.
- The 2021 report takes $164 million of "Internal cost recoveries" out of the approved budget (PDF p. 32).
- Two of the recoveries are in Non-Program Revenues: row 4967 (−$18,973,000, Water) and row 4968 (−$10,426,700, Health). The book lists both as administrative support recoveries (PDF p. 101).

**Expected COVID-19 support**
- Row 4969, `Prov Grants/Subs` in Non-Program Revenues, is −$1,518,974,996.50. In 2022 the similar row got its own line (C23, R22).
- The book splits it into $907,475 thousand secured and $611,500 thousand unsecured (PDF p. 101). Its notes there say that another $68 million of secured support is in two programs' budgets.
- The year-end variance report shows the same budget, and $1,578.3 million received (PDF pp. 15 and 19). That differs from 2022, when much of it didn't come. See also Briefing Notes 27 and 45.

**Debt**
- Row 209, `Debt Charges`, is $733,486,430.35, the book's gross figure (PDF p. 103).
- The 2021 report takes $438 million of principal out of the approved budget (PDF p. 32). That is 60%, the same share as 2022. Another page says that $471 million was repaid in the year (PDF p. 26), and the 2020 report scheduled $536 million (PDF p. 81). The 2022 estimate used the figure that came out of the budget.
- No principal was found outside this row.

**Reserve draws**
- Rows 212, 213, 4948 and 4980 add up to $320,386,547.80. Appendix 3 of the staff report lists corporate draws of $320,386,548 by fund (`backgroundfile-163792`, PDF p. 11). The list includes $91.6M of provincial gas tax and $32.3M of development charges.
- Row 4980 is −$92,324,700.20, the same as in 2022 (J05 there). The gas tax is $91.6M of it.
- Row 213 is −$32,341,000 of development charges for debt.
- Appendix 3 also lists corporate contributions of $177,676,480. Match them to rows 207, 208, 4940 to 4942, 4962 and 4963.

**Other corporate rows**

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 4986 | Land transfer tax | −$694,020,547.41 | The book's net is 625,358 thousand, $68.7M less (PDF p. 101). Rows 4962 ($67.7M to reserves) and others may explain it. 2022's row is $250.0M higher. See `backgroundfile-164270` |
| 4981 | `Trans Fr Parking`, Non-Program Revenues | −$12,000,000 | The book's Parking Authority Revenues line (C12). The Authority budgets a deficit, so find where it pays this from. Rows 605, 1613, 2784 and 4382 have the same label, $1.16M together |
| 4985 | `Tax Levy`, Non-Program Revenues | −$10,534,015 | R01 in other years. The book may show it under other taxes |
| 4988, 4961 | Hotel tax and its transfer | −/+ $14,478,491 | C14 |
| 4978, 4977 | Investment income, `Interest Income` | −$224.4M, −$32.0M | The second is close to the book's Tax Penalty Revenue, 32,000 thousand (PDF p. 101) |
| 4970 | `Fees, Svc Charges` | −$19,218,078 | Unexplained in 2022 to 2026 too, and disclosed there |
| 4983, 4982, 4960 | Sundry revenue, `Other Recoveries`, `Other Expenses` in Non-Program Revenues | −$10.5M, −$0.5M, $9.1M | Look at each one by itself |
| 4946, 4947, 4949 to 4952 | Revenue inside Non-Program Expenditures | −$5.8M, −$1.45M, −$1.28M, −$0.85M, −$5.0M, −$7.7M | Fees, fines, Planning Act, `Other Recoveries`, sundry, `Tax Levy`. Look at each one by itself |
| 210, 211, 214, 216, 217 | Revenue in Capital & Corporate Financing | −$3.7M, −$0.3M, −$0.3M, −$0.7M, −$10.3M | 217 is `Cont From Current` |
| 4933 | Waste rebate | $75,371,017 | C10 |
| 4944, 4945 | Tax write-offs, tax increment grants | $63.0M, $45.6M | The book has 54,304 thousand for write-offs, $8.7M less, and the same amount for the grants (PDF p. 101) |
| 4913 to 4915 | Pay in Non-Program Expenditures | $51.1M, $25.0M, $55.3M | Compare with "Funding of Employee Related Liabilities" in the book, 70,794 thousand |

**Other rows**
- **Development charges:** 5 rows, −$51,973,460.09 (213, 4218, 6836, 15083, 15425). **Planning Act:** 9 rows, −$2,116,927.75.
- **`Contribution From/To Current`:** 4 revenue rows, −$20,213,039.41 (217, 4292, 4329, 14281), and 7 expense rows, $9,521,955.36. Police (14281) and Legal Services (4327) have the same amount on opposite sides, $7,249,800.
- **`Contrib - Other`:** 27 rows, −$38,955,988.17. Row 16738 is −$29.0M in Transportation Services. Row 12799 is −$5.3M at the Toronto and Region Conservation Authority (C18).
- **Hotel rent and shelter rentals:** `Motel/Hotel Rent Chg` is $29.0M in Shelter (row 9613) and $7.6M in Public Health (row 14900). Shelter also has `Rental Of Prop.`, $108.8M (row 9586; E12 in 2022).
- **`Income Credits`,** row 13545, −$44.0M, the same as in 2022.
- **Exhibition Place pair:** $969,110 (rows 3434 and 3431). Only one pair was found. Leave it as published and disclose it, as in the other years.

**Large moves from 2022 to explain,** $ millions. Some may only be relabelling:

| Category | 2021 | 2022 |
|---|---:|---:|
| To reserves | 1,569.5 | 679.1 |
| Salaries | 4,781.9 | 5,108.6 |
| Service and rent | 2,342.0 | 2,632.9 |
| User fees | −1,624.9 | −1,973.7 |

`S Waste Collection F` (−$289.3M) is part of the change in user fees.

**The documents are already in `data/`.** Don't download more without asking.
- `data/budget notes/2021.*` has 67 files: 57 program notes, the staff report and appendices, the reserve forecast (`163787`), Briefing Notes 2 (parking tags), 7, 27 and 45, and reports on the land transfer tax and the debt limit (`164272`).
- The program notes are the approved versions, but some keep staff's wording in their tables. The staff report, appendices and forecast show what staff recommended. Check each heading before calling a figure approved.

### Known limits

- 2021 and 2022 totals aren't directly comparable, because the 2022 file leaves out the contributions from Toronto Water, Solid Waste and the Parking Authority. Compare the years with J01 to J03 included for 2022.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.
- `scripts/export_summaries.py` hasn't been tried on 2021. If it stops in a scratch copy, read the tables from the PDF, and don't fix the script here.
- Searching the whole budget book (834 pages) takes several minutes. Save its text once, as the skill says.

**Questions for Henrik:** bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. Compare with the pbrief-005 run (48 minutes of working time, 99 replies, about 178,000 output tokens), which also had side jobs. Let scripts process the rows and print summaries.

**Deliverable**
- `mappings/2021.journal-entries.proposed.csv`
- `mappings/2021.classification.proposed.csv`
- `mappings/2021.groups.proposed.csv`
- The Report below, with:
  - the short statement for 2021, in $ millions, marked as proposed, beside 2022's
  - every check from step 6, with its numbers, including any that fail
  - each borrowed rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn

**Out of scope**
- Editing `scripts/`, the skill, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The approved mappings. If 2021 shows that one of them may be wrong, report it.
- The expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2020 mappings. Use 2020 only to compare.

**Done when**
- Every real 2021 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group. The 3,689 filler rows are counted and accounted for separately.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, a coding brief applies the 2021 mappings, corrects the skill, and fixes the two small points about `scripts/normalize_year.py` (follow-up 4 in [cbrief-021](cbrief-021-restate-2022.md)).

## Approval

**The 2021 mappings: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session: all as recommended in the Report, except question 7.

| # | Question | Decision |
|---|---|---|
| 1 | Toronto Water and Solid Waste, $963.6M (C04) | Contributions to reserves, as the City labels them, with a note |
| 2 | The Parking Authority's special dividend, $12.0M (C12) | A transfer from earlier earnings |
| 3 | The Parking Authority's deficit cover, $2.2M (C26) | The same |
| 4 | The internal charges gap, $1.17M | Its own small line, with no adjustment |
| 5 | Debt (J04) | 60% principal, 40% interest, an estimate |
| 6 | COVID-19 support, $1,519.0M (C23) | Keep the line "Expected COVID-19 support", and say that about 60% was already secured |
| 7 | Row 217, $10.3M, `Cont From Current` | **Changed.** A transfer, not revenue (C27, new) |
| 8 | The smaller decisions from 2022 | They apply again |
| 9 | The other ten rows labelled "from current" and "to current" (asked after the Report) | Inter-divisional charges and recoveries (C28 and C29, new) |

**Question 7, in Henrik's words:** "That's contribution from current -- it's a council directed transfer from operating surplus to capital costs." And: "Contribution from Current should be included in internal transfers". Henrik adds that it is sometimes called CfC or CoC.

So row 217 is on the "To capital" line, in internal transfers. The City lists it as revenue, so it lowers that line. The operating surplus becomes **$1,953,456,641.56**, which is $10,341,934.86 less than proposed. The Report below still has the proposed figures.

**What the planner's check added**

- **The evidence for question 7 fits, but isn't exact.** The budget book sets $8,678 thousand of revenue against Capital from Current, and $84,269 thousand against Debt Charges (PDF p. 105). The program's other seven revenue rows (210 to 216) come to $82,604,407.47. So about $8.68M of row 217 seems to belong to Capital from Current, and about $1.66M to Debt Charges. That is an inference. No row or group of rows gives 8,678.
- **Question 9, the other rows labelled "from current" or "to current".** In Henrik's words: "city programs paying each other would be inter-divisional charges or recoveries", and "yes, treat them as inter-divisional". Contribution from current means money for capital, so the label is odd here. What the files show:
  - **Legal Services pays the Police.** In 2019 both sides had inter-divisional labels and the same amount, $6,852,700 (2019 rows 14297 and 14806). In 2020 and 2021 the same places have "to current" and "from current", $7,249,800 each (2021 rows 4327 and 14281).
  - **The Police Services Board pays Legal Services.** In 2019 both sides had inter-divisional labels and $575,700 (2019 rows 14819 and 14258). In 2021 they have "to current", $575,000 (row 14287), and "from current", $575,700 (row 4292).
  - **Not matched, so a judgement:** Legal Services' $2,045,604.55 (row 4329), and the $1,697,155.36 paid by Corporate Real Estate Management and Parks (rows 1473, 7096, 7281, 7448 and 7628). The second may pay for part of row 217, which isn't proven, so the decision on row 217 stands.
  - **The effect:** revenues and expenses are each $9,871,104.55 lower. The operating surplus is the same. The internal charges line becomes −$1,522,332.19: the −$1,173,183.00 in question 4, and −$349,149.19 from these rows.
- **Question 1:** the 2021 budget book says "Capital Contribution" (PDF pp. 325, 332, 394 and 399), and the reserve forecast lists contributions to reserve funds (PDF pp. 13 and 35). Henrik decided knowing both.

**The approved files** are `mappings/2021.*.csv`, without `.proposed`. Compared with the proposals, rules C27, C28, C29 and E14 are new. D01 and R18 each have four rows less, and D02 and E08 seven less. A few reasons were reworded to record the decisions.

**How they were checked:** the planner worked out the expected totals with its own code. `scripts/normalize_year.py 2021`, run in a scratch copy that skips the 3,689 filler rows, passed every check and matched every line.

The output is built by [cbrief-024](cbrief-024-restate-2021.md), which also adds the Report's lessons to the skill.

## Report

**Status:** proposed on 2026-12-20. Nothing is approved. The planner checks this first, then Henrik decides.

**In short:** the 2022 and 2024 rules work for 2021 with few changes. Every real row has one type, and every row that isn't a transfer has one group. The proposed operating surplus is **$1,963.8 million**, beside $2,007.6 million for 2022. One check fails: internal charges and recoveries differ by $1.17 million. The difference is in the City's budget, and it's disclosed rather than forced to zero.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). 17 min of working time, 37 replies and about 76,000 output tokens, read just before the commit. pbrief-005 took 48 minutes, 99 replies and about 178,000, with side jobs. No `/usage` reading was taken.
- **Produced:**
  - [2021.journal-entries.proposed.csv](../mappings/2021.journal-entries.proposed.csv): 2 entries, 6 lines
  - [2021.classification.proposed.csv](../mappings/2021.classification.proposed.csv): 26 rules
  - [2021.groups.proposed.csv](../mappings/2021.groups.proposed.csv): 34 rules

### Proposed statement for 2021, beside 2022

In $ millions. **Proposed, pro forma and partly estimated.** Both years start from City of Toronto budgets. 2022 is the approved version, with its balancing entries (J01 to J03).

| Line | 2021 proposed | 2022 approved |
|---|---:|---:|
| Property tax | 4,652.6 | 4,873.8 |
| Provincial support | 2,420.6 | 2,498.2 |
| User fees and licences | 1,540.2 | 1,889.5 |
| Expected COVID-19 support | 1,519.0 | 1,399.1 |
| Sale of water | 1,322.1 | 1,354.2 |
| All other revenue | 717.8 | 697.2 |
| Land transfer tax | 694.0 | 944.0 |
| Federal support | 288.4 | 287.6 |
| **Revenues** | **13,154.7** | **13,943.5** |
| Direct service costs | 7,140.2 | 7,507.8 |
| Outsourcing | 2,076.7 | 2,356.9 |
| Grants and transfers | 1,811.9 | 1,924.8 |
| Debt interest (estimate) | 293.4 | 292.0 |
| Internal charges that don't cancel | −1.2 | 0.0 |
| Offsets | −130.0 | −145.7 |
| **Expenses** | **11,190.9** | **11,935.9** |
| **Operating surplus** | **1,963.8** | **2,007.6** |
| *Where it goes:* to reserves | 1,569.5 | 679.1 |
| To capital | 349.5 | 1,344.0 |
| Debt principal (estimate) | 440.1 | 438.2 |
| From reserves | −381.1 | −453.7 |
| Parking Authority dividend, from earlier earnings | −12.0 | 0.0 |
| Parking Authority deficit, covered from earlier earnings | −2.2 | – |
| **Total** | **1,963.8** | **2,007.6** |

To the cent, 2021 is: revenues 13,154,737,148.71, expenses 11,190,938,572.29, surplus 1,963,798,576.42.

**Toronto Water and Solid Waste, both ways.** The surplus is the same either way.

| $ millions | 2021, as the City labels it (proposed) | 2021, treated like 2022 | 2022 |
|---|---:|---:|---:|
| To reserves | 1,569.5 | 605.8 | 679.1 |
| To capital | 349.5 | 1,313.2 | 1,344.0 |

The proposal follows the City's label, with a note. The planner passed on Henrik's words on this: "I'd follow what the city does, with a note". The City's documents use both names. The budget book calls each one a "Capital Contribution" (`2021-budget-public-book.pdf`, PDF pp. 325, 332, 394 and 399). The reserve forecast lists both as operating contributions to reserve funds, 946,096 and 17,137 thousand (`backgroundfile-163787`, PDF pp. 13 and 35).

### Checks

| Check (skill step 6) | Result | Numbers |
|---|---|---|
| Working file against the workbook | Pass | 20,816 of 20,816 rows |
| Every real row has one type | Pass | 17,127 real rows, 0 unmatched. The 3,689 fillers are separate, and add up to 0.00 |
| Every row that isn't a transfer has one group, and no transfer has one | Pass | 670 revenue and 15,998 expense rows grouped, counting the journal lines; 465 transfer rows have none |
| Every rule matches at least one row | Pass | 26 of 26, and 34 of 34 |
| Published totals | Pass | 14,205,052,319.42 on each side |
| Balance before and after the mappings | Pass | −0.00003 both times |
| Each journal entry adds up to zero | Pass | J04 0.00, J05 0.00 |
| Rate-supported programs balance as published | Pass | Water 0.00, Solid Waste 0.13, Parking Authority 0.00 |
| Surplus equals the net transfers | Pass | 1,963,798,576.42 each |
| **Inter-divisional charges cancel** | **Fail** | Recoveries 163,575,636.45 (295 rows), charges 162,402,453.45 (876 rows), difference −1,173,183.00 |
| Offsets move amounts without changing the surplus | Pass | 546 rows: 485,946,852.08 from revenue to expense, 169,044,836.39 from expense to revenue |
| Each City category splits fully into revenue, expense and transfer | Pass | 14 categories |
| Corporate programs against the budget book (PDF pp. 101, 103, 105) | Pass | Gross and revenue agree for all four, in $ thousands |
| Total against the budget book | Pass | 13,051,514 + 17,137 + 946,512 + 40,699 + 141,290 + 7,900 = 14,205,052 thousand |
| **Categories against the book** (PDF p. 108) | **Partly** | Most agree. Three differences, below |
| The same code reproduces 2022's approved statement | Pass | Every line, to the cent |
| `compare_rules.py 2021` on the proposed files | One message | "3,689 rows have no rule, 0.00": the fillers |
| Quotes and figures in the reasons | Pass | Each quote found on its cited page. Sums and other years' figures checked by eye |

**The failed check.** The label on each recovery names the division that pays. For every payer except Solid Waste, what others recover equals what it is charged, within $2. Solid Waste is charged 34,350,126.80, but others recover 35,523,307.46 from it. Its own budget notes show the same 34,350 thousand (`2021.Solid Waste Management Services.96e1-SWM-2021-Public-Book.pdf`, PDF p. 23). *Inference:* its administration charge is too low. It is $4.0M in 2021, against $5.3M in 2020 and $5.1M in 2022.

**Category differences from the book**
- Service and rent: the book is 2,500 thousand higher.
- Other expenditures, with internal charges: the book is 2,000 thousand lower. With the line above, the book's total is 500 thousand higher. *Inference:* a late Council change.
- User fees and other revenue are split differently, but their total is the same.

**Shares with no clear purpose**
- Outsourcing: 14.7% is labelled only `Other Expenses` ($305.8M). With three other general labels it is 23.7%.
- User fees: $848.5M is labelled only `Fees, Svc Charges`.
- All other revenue: about 11% is sundry or "other" contributions.

### Each borrowed rule

Amounts are in dollars with the City's signs: expenses positive, revenues negative. "Reused" includes rules where only the label's spelling or the row number changed.

**Journal entries**

| Entry | Status | 2021 | 2022 |
|---|---|---|---|
| J01 to J03, the rate programs' missing contributions | Dropped | Not needed. The file already includes them | Added |
| J04, debt split | Reused, estimate | 733,486,430.35, at 40% interest | 730,121,230.35, at 40% interest |
| J05, gas tax inside a reserve draw | Reused | 92,324,700.20, of which 91,600,000 is gas tax | 92,324,700.00, with the same gas tax |

**Classification rules**

| Rule | What it covers | Status | Rows 2021 | 2021 | Rows 2022 | 2022 |
|---|---|---|---:|---:|---:|---:|
| C23 | Expected COVID-19 support | Changed: the flag now says partly secured | 1 | −1,518,974,996.50 | 1 | −1,399,071,000.00 |
| C17 | Development charges | Reused | 5 | −51,973,460.09 | 5 | −65,718,806.87 |
| C19 | Planning Act contributions | Reused | 9 | −2,116,927.75 | 13 | −1,596,531.73 |
| C01 | Contributions from reserves | Reused | 110 | −472,686,482.00 | 137 | −545,287,369.05 |
| C02 | Contributions to reserves | Reused | 274 | 148,957,433.96 | 315 | 155,187,617.68 |
| C03 | Contributions to reserves | Reused | 1 | 1,000,000.00 | 1 | 1,000,000.00 |
| C04 | Contributions to reserves | Reused | 69 | 1,419,537,813.20 | 80 | 522,869,613.95 |
| C05 | To capital | Reused | 6 | 349,534,953.29 | 8 | 347,759,021.69 |
| C20 | Recoveries from capital | Reused | 120 | −192,354,355.98 | 148 | −207,187,850.33 |
| C06 | Inter-divisional | Changed: lists the sub-category's 19 labels | 295 | −163,575,636.45 | 308 | −312,478,063.64 |
| C07 | Recoveries | Reused | 72 | −70,096,888.66 | 81 | −79,791,288.94 |
| C08 | Recoveries | Reused | 30 | −40,027,553.03 | 33 | −40,833,626.43 |
| C25 | Recoveries | Reused | 1 | −3,076,866.00 | 1 | −3,076,866.00 |
| C09 | Discounts received | Reused | 9 | −691,684.96 | 15 | −691,684.96 |
| C10 | User fees | Reused | 1 | 75,371,017.00 | 1 | 75,371,017.00 |
| C11 | User fees | Reused | 2 | 516,884.44 | 2 | 516,884.44 |
| C12 | Parking Authority dividend | Changed: no payment in the year to match it | 1 | −12,000,000.00 | 1 | −7,079,990.12 |
| C26 | Parking Authority earlier earnings | New: the Parking Authority's deficit cover | 1 | −2,237,000.24 | – | – |
| C13 | Taxation | Reused | 2 | 64,655,913.95 | 2 | 52,183,950.95 |
| C14 | Taxation | Reused | 1 | 14,478,491.00 | 1 | 16,875,000.00 |
| C15 | Collection and investment costs | Reused | 10 | 14,022,530.00 | 10 | 13,854,854.00 |
| C16 | Corporate expenses | Reused | 1 | −5,791,000.00 | 1 | −5,791,000.00 |
| C18 | Recoveries | Reused | 1 | −5,332,867.00 | 1 | −5,466,159.00 |
| C22 | Corporate expenses | Reused | 1 | −5,000,000.00 | 1 | −10,000,000.00 |
| D01 | as published | Reused | 638 | −11,659,116,600.76 | 736 | −12,544,341,595.20 |
| D02 | as published | Reused | 15,466 | 12,116,977,282.58 | 17,811 | 13,039,304,673.22 |
| C24 | Debt principal | Dropped: no debt principal outside row 209 | – | – | 1 | 137,500.00 |
| C21 | Expected federal shelter funding | Dropped: no matching 2021 row. Not used in 2022 either | – | – | – | – |

**Group rules**

| Rule | What it covers | Status | Rows 2021 | 2021 | Rows 2022 | 2022 |
|---|---|---|---:|---:|---:|---:|
| E01 | Internal charges | Changed: matches the sub-category, not the category | 1,171 | −1,173,183.00 | 1,402 | 0.00 |
| E11 | Direct service costs | Reused | 120 | −192,354,355.98 | 148 | −207,187,850.33 |
| E02 | Offsets | Reused | 115 | −130,016,859.65 | 133 | −145,650,625.33 |
| E03 | Debt interest | Reused | 3 | 293,394,572.14 | 3 | 292,048,492.14 |
| E04 | Outsourcing | Reused | 1 | 46,490,000.00 | 1 | 46,514,602.56 |
| E05 | Grants and transfers | Reused | 2 | 27,200,428.00 | 2 | 27,960,700.00 |
| E12 | Outsourcing | Reused | 1 | 108,839,016.15 | 1 | 89,741,694.65 |
| E06 | Direct service costs | Reused | 3,479 | 195,214,598.42 | 3,890 | 205,086,939.61 |
| E07 | Outsourcing | Reused | 3,496 | 1,921,325,215.82 | 4,102 | 2,220,653,223.54 |
| E10 | Direct service costs | Reused | 7 | 15,622,080.51 | 11 | 16,952,266.77 |
| E13 | Direct service costs | Reused | 4 | 12,810,272.02 | 5 | 16,365,213.98 |
| E08 | Grants and transfers | Reused | 225 | 1,784,663,850.75 | 254 | 1,896,832,984.67 |
| E09 | Direct service costs | Reused | 7,374 | 7,108,922,937.11 | 8,450 | 7,476,597,753.45 |
| R22 | Expected COVID-19 support | Reused | 1 | −1,518,974,996.50 | 1 | −1,399,071,000.00 |
| R01 | All other revenue | Reused | 1 | −10,534,015.00 | 1 | −10,658,500.00 |
| R02 | Land transfer tax | Reused | 1 | −694,020,547.41 | 1 | −944,020,547.41 |
| R03 | All other revenue | Reused | 2 | −24,009,929.00 | 2 | −26,391,628.00 |
| R04 | All other revenue | Reused | 1 | 14,478,491.00 | 1 | 16,875,000.00 |
| R05 | Property tax | Reused | 3 | −4,717,257,132.00 | 3 | −4,925,975,285.00 |
| R06 | Property tax | Reused | 2 | 64,655,913.95 | 2 | 52,183,950.95 |
| R07 | Provincial support | Reused | 82 | −2,329,021,403.80 | 92 | −2,406,638,330.85 |
| R08 | Provincial support | Reused | 1 | −91,600,000.00 | 1 | −91,600,000.00 |
| R09 | Federal support | Reused | 30 | −288,350,830.93 | 37 | −287,581,982.32 |
| R10 | Sale of water | Reused | 4 | −1,322,085,412.11 | 11 | −1,354,168,530.16 |
| R11 | User fees and licences | Reused | 3 | 75,887,901.44 | 3 | 75,887,901.44 |
| R12 | User fees and licences | Reused | 305 | −1,616,135,132.51 | 340 | −1,965,374,213.26 |
| R13 | All other revenue | Reused | 5 | −256,689,657.18 | 5 | −218,628,953.18 |
| R14 | All other revenue | Reused | 7 | −139,365,142.70 | 7 | −138,697,824.09 |
| R15 | All other revenue | Reused | 1 | −93,209,060.00 | 1 | −95,379,158.00 |
| R16 | All other revenue | Reused | 5 | −51,973,460.09 | 5 | −65,718,806.87 |
| R20 | All other revenue | Reused | 9 | −2,116,927.75 | 13 | −1,596,531.73 |
| R17 | All other revenue | Reused | 10 | 14,022,530.00 | 10 | 13,854,854.00 |
| R18 | All other revenue | Reused | 185 | −165,431,126.93 | 223 | −168,303,223.66 |
| R19 | All other revenue | Reused | 12 | −3,007,211.19 | 13 | −2,523,419.27 |
| R21 | Federal support | Dropped with C21 | – | – | – | – |

### The leads

**Confirmed as written**
- Rows, fillers, programs, published totals, and the reconciliation to the budget book.
- The label counts. `Government Grants` (row 14276, −$6.42M) stays in All other revenue, because the file doesn't name the government.
- Reserve draws: the four rows equal Appendix 3's 320,386,548 within a dollar. The rest of row 4980 is sick leave (544,600) and police sick pay (180,100). In 2022 that was an inference. For 2021 the reserve forecast shows it (PDF pp. 26 and 27).
- Debt: row 209 and the 60% share. No principal was found outside the row.
- Development charges, Planning Act money, hotel tax, waste rebate, Income Credits, tax levy row 4985 (the book's Other Tax line), and the Exhibition Place pair.

**Corrected or explained**

| Lead | Finding |
|---|---|
| 230 rows with stray spaces | 165 have spaces at the start or end. The other 65 have double spaces inside the label |
| Corporate contributions of $177,676,480 | Rows 207, 208, 4940, 4962, and 4942 with 4963 match exactly. Row 4941 is $25,390 more than the seven contributions that fit it. Unexplained, and small |
| Land transfer tax, $68.7M above the book's net | $67.7M is row 4962, put into reserves. Collection costs explain most of the rest. The book's line is 3,670 above the row, as in 2022 |
| Parking Authority's $12.0M | Council added it as a one-time special dividend (`EX21.2`, PDF pp. 26 and 49). No Authority row pays it. *Inference:* it comes from earlier earnings |
| Investment income | Row 4978 is $2.1M **more** than the book's two lines. In 2022 and 2023 it was about $2.1M less. Unexplained |
| Write-offs, $8.7M above the book | Mostly the levy in row 4952 ($7.7M). $932,000 is left unexplained (962,000 in 2022) |
| Pay in Non-Program Expenditures | It doesn't match the book's employee liabilities line. Some is probably the police parking unit (*inference*) |
| COVID-19 support | 60% was secured when the budget was approved. The City received $1,578.3M, more than the $1,519.0M budgeted |
| Shelter `Rental Of Prop.` | Mostly motel and hotel rooms (*inference*, from a briefing note that projects $103.19M). Outsourcing, as in 2022 |

**Still unexplained, and disclosed in the rules**

| Rows | What | Amount |
|---|---|---:|
| 4913 to 4915 | Pay and benefits in Non-Program Expenditures | $131.4M |
| 4970 | `Fees, Svc Charges` | $19.2M |
| 4983 | Sundry revenue | $10.5M |
| 217 | `Cont From Current` in Capital & Corporate Financing | $10.3M |
| 4960 | `Other Expenses` in Non-Program Revenues | $9.1M |
| 4946, 4951 | Fees and sundry revenue in Non-Program Expenditures | $5.8M, $5.0M |
| 210, 211, 214 | Other revenue inside the book's Debt Charges line | $4.2M |
| 216, 4950, 4982 | `Other Recoveries` in corporate programs | $2.0M |

**Large moves from 2022,** $ millions

| Category | 2021 | 2022 | What the files show |
|---|---:|---:|---|
| To reserves | 1,569.5 | 679.1 | The 2022 file leaves out Toronto Water's $946.5M and Solid Waste's $17.1M |
| Salaries | 4,781.9 | 5,108.6 | $126.2M of the $326.7M is in Non-Program Expenditures, where `Benefits To Be Dist` ($55.3M) also goes to zero |
| Service and rent | 2,342.0 | 2,632.9 | $114.2M is in Non-Program Expenditures. Shelter and the Housing Secretariat add $47.9M |
| User fees | −1,624.9 | −1,973.7 | $244.0M is TTC fares, and $26.9M the Parking Authority |
| Land transfer tax | −694.0 | −944.0 | Exactly $250.0M more in 2022 |

The internal charges also moved, from two sub-categories in 2021 to categories of their own in 2022, and $150M more is charged each way. No other label needs a different group just because it was renamed.

**Leads the skill wouldn't have given me**
- The filler rows, and that a filler must not count as an unmatched row.
- That the rate programs' contributions may already be in the file, under a different name.
- That internal charges may be sub-categories, not categories.
- The Parking Authority's deficit and the missing payment for its dividend. The skill looks only for a surplus.
- Using the year-end variance report to test the COVID-19 money.
- The label pairs file as a source of 2021's spellings.

### Departures from the skill and the brief

- I saw three things on the "don't read" list before the proposals were final: cbrief-023's Brief, to agree on files; the Water and Solid Waste decision, sent by the planner; and the start of pbrief-005's Report, for its format. Only the second affected a proposal (C04).
- The checks ran from scratch scripts that copy the matching rules in `normalize_year.py`. The script itself hasn't run on 2021, and would stop on the filler rows.
- `export_summaries.py` was tried on 2021 in a scratch copy and stops with an error: it looks for a "Projection" column heading that the 2021 tables don't have. I read the tables from the PDF.
- Appendix 3, the staff report and the reserve forecast show what staff recommended, not what Council approved. They're cited for fund names and matching amounts only.
- Skill step 8, and the expected-totals and added-labels files, are out of scope and weren't done.
- Some program draws come from funds that hold fees or restricted money, such as building permits and the Public Realm fund. They stay as transfers, because the file's rows don't name the fund. That follows the approved years.
- Nothing in 2021 shows that an approved mapping is wrong.

### Decisions still needed from Henrik

The proposed files already follow the recommendations.

1. **Toronto Water and Solid Waste, $963.6M.** Keep them as contributions to reserves, with a note? **Recommended: yes,** as the planner passed on. Please confirm it knowing that the budget book itself says "Capital Contribution".
2. **The Parking Authority's special dividend, $12.0M (row 4981).** Treat it as a transfer from earlier earnings, not as revenue? **Recommended: yes.** No 2021 row pays it. As revenue, it would raise the surplus by 0.6%.
3. **The Parking Authority's deficit cover, $2.2M (row 14248, new rule C26).** Treat it the same way? **Recommended: yes.** Council said it comes from "prior year retained earnings".
4. **The internal charges gap, $1.17M.** Show it as its own small line? **Recommended: yes.** The other choice is an adjustment to Solid Waste, which would change the City's figures on an inference.
5. **Debt split.** 60% principal and 40% interest? **Recommended: yes.** It comes from the 2021 financial report's $438M. Each percentage point is $7.3M. Actual payments in 2021 would give about 37% interest.
6. **COVID-19 support, $1,519.0M (row 4969).** Keep the line "Expected COVID-19 support", though 60% was already secured? **Recommended: yes,** with a note, so that the years can be compared.
7. **Row 217, $10.3M, `Cont From Current`.** Leave it as revenue and disclose it? **Recommended: yes,** as in 2022, where it was $1.5M. If it's the City's own money, the surplus is 0.5% too high.
8. **The smaller decisions from 2022.** Apply them again? **Recommended: yes.** They cover the agencies' loan repayments (C25), shelter rent (E12), the fines and levy in Non-Program Expenditures, the unexplained fees and sundry revenue there (C16, C22), and `Other Recoveries` in the corporate programs (C07).

### What the skill should learn

- **Filler rows:** count and report rows with `0` or nothing in every column, and leave them out of the rules.
- **Check whether the file already balances before adding entries.** If a rate program nets to zero, its contribution is already there, perhaps under another name. Say how that affects comparisons with other years.
- **A category in one year can be a sub-category in another.** If a rule on a category matches nothing, look one level down.
- **When internal charges don't cancel, find the payer.** Compare what others recover from each division with what it is charged. The gap usually has one place.
- **A rate program can have a deficit.** Look for the row that covers it, and for what the money is.
- **A dividend needs a matching payment.** If none exists in the year, it comes from earlier earnings. Treat it as a transfer, and ask.
- **The reserve forecast names the program that draws each fund.** That is stronger evidence than matching totals.
- **Expected money may be partly secured.** Give the share, and compare it with the year-end report.
- **Confirm that every rule matches at least one row.** A name copied from a shortened printout matched nothing here, and the totals still balanced.
- **Compare amounts in cents.** Two amounts in 2021 have tiny fractions of a cent.

**For the coding brief**
- `normalize_year.py` needs to skip the filler rows and report them.
- Its classification rules can't match on a sub-category, so C06 lists 19 labels.
- `compare_rules.py` should also leave out the fillers. Both scripts compare expected amounts exactly, so C04, D02 and E09 hold the unrounded sums.
- `export_summaries.py` needs a fix for the 2021 table headings.

## Review

_(only if Henrik asks for one)_
