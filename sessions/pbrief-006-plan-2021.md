---
title: Propose the 2021 mappings
status: queued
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

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
