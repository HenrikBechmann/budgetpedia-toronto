---
title: Propose the 2019 mappings
status: queued
written: 2026-12-20
depends_on: none
---

# pbrief-008: Propose the 2019 mappings

## Brief

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the earlier pbriefs apart from their Approval sections, `docs/`, and the files in `notes/` other than `known-data-problems.md`. They would hide gaps in the skill.

**Goal:** proposed mappings for 2019, ready for Henrik to approve. No 2019 mapping has been approved. It is the last of the eight years.

**Run it in a fresh session.** Follow the `prepare-budget-year` skill as written, steps 1 to 7. Where it doesn't fit 2019, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved files in `mappings/`. Start from the **2020 rules**, because the category names are the same. Test each rule against the 2019 rows before reusing it.
- The Approval sections of `pbrief-002` to `pbrief-007`, for decisions that may apply again.
- `working/2019.operating-budget.csv` and the City's 2019 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2019 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

### Leads

The planner looked at these on 2026-12-20. They are leads, not findings. Check each one, and say in the Report which ones the skill wouldn't have led you to.

Short names for the documents:
- **Book:** the 2019 budget book in `data/budget books/`.
- **Schedules:** the Budget Committee's detailed schedules, `backgroundfile-130393`.
- **Council's decision:** item 2019.EX2.5 in `data/budget agendas/`, adopted with amendments on March 7, 2019.
- **Variance report:** the year-end report, `backgroundfile-158379`.
- **2019 report:** the 2019 annual financial report.

**Size, balance and totals**
- 19,428 rows in 54 programs: 17,736 expenses and 1,692 revenues. 172 have stray spaces in a label. None is blank or zero.
- The file balances: expenses and revenues are both $13,553,560,168.09. Toronto Water and the Parking Authority net to about zero, and Solid Waste to −$0.52, so balancing entries don't seem to be needed.
- The workbook is close to the schedules, in $ thousands, but $403 thousand lower. Council's later amendments may explain it.

  | Step | Amount | Source |
  |---|---:|---|
  | Operating budget paid for by the property tax | 11,559,383 | Schedules, PDF p. 6 |
  | Special levies: Scarborough subway, City Building Fund | 40,699 + 43,887 | Schedules, PDF p. 6; row 15967 |
  | Toronto Water, Solid Waste and the Parking Authority | 956,088 | Schedules, PDF p. 6 |
  | What those three put aside | 953,906 | Schedules, PDF p. 4 |
  | **Sum** | **13,553,963** | |
  | **Workbook** | **13,553,560** | |

- The book's headline total is $13.469 billion gross and $4.398 billion net (PDF pp. 95–96). Its appendices have the net budget on PDF pp. 158–159, gross on 160–161, revenue on 162–163, staff on 164–165 and categories on 166.
- The Toronto Atmospheric Fund isn't in the 2019 workbook. It has its own budget note. Say so wherever 2019 is compared with 2020.
- The 2019 report converts this budget to its own accounting (PDF p. 79). Its four starting amounts, 11,643, 412, 167 and 1,331, match the workbook.
- Read the sheet `2019` only. The hidden sheets carry a Cluster column that the main sheet lacks.

**Categories are the same as 2020's, but the amounts moved,** $ millions. Some of it may only be relabelling:

| Category | 2019 | 2020 |
|---|---:|---:|
| Salaries and benefits | 5,928.0 | 6,092.5 |
| Service and rent | 2,082.9 | 2,178.3 |
| Other expenditures | 2,711.1 | 2,611.5 |
| To reserves | 1,374.3 | 1,492.2 |
| Inter-divisional charges | 316.1 | 157.0 |
| Inter-divisional recoveries | −316.1 | −157.3 |
| Provincial support | −2,420.1 | −2,222.8 |
| Federal support | −214.3 | −251.4 |
| User fees | −2,384.2 | −2,449.1 |
| Recoveries from capital | −207.0 | −278.8 |

- Shelter has $317.8M of provincial support, against $184.5M in 2020. Toronto Employment & Social Services has $1,024.5M, against $978.0M. Explain both.
- 2020's $78.1M of housing repair money (2020 row 10217) has almost no match in 2019: only $61 thousand in the same place.

**Program names**
- Only in 2019: Affordable Housing Office; Facilities, Real Estate, Environment & Energy; Information & Technology; Long-Term Care Homes & Services; Theatres.
- Only in 2020: Corporate Real Estate Management; Environment & Energy; Housing Secretariat; Office of Emergency Management; Seniors Services and Long-Term Care; TO Live; Technology Services; Toronto Atmospheric Fund; Transit Expansion.
- Some are renames, and others are reorganizations where the scope changed. Keep the two apart, with a source for each.

**Borrowed rules**
- Run `.venv/bin/python ai-scripts/compare_rules.py 2019 2020 --borrow`. It reports no problems, but that isn't proof.
- Four rules match nothing: C28, C29, E14 and R08. Nine were left out because they name a 2020 row: C30, C25, C12, C18, C22, C27, C31, E15 and R01. Decide each one.
- These moved a lot: C20, C06 (−$157.3M to −$316.1M), C07 (−$63.2M to −$102.6M), C10 ($85.4M to $109.7M), R11 and R18 (−$157.3M to −$199.9M).
- E03 puts all $637.4M of debt charges in interest until a journal entry splits them.
- 41 commitment items are in 2019 and not in 2020: 279 rows, $93.1M with signs ignored. Most are inter-divisional recoveries. Others are `PTC TRIP FEE` (−$9.5M, in different capitals from 2020's) and `Part Time - Alt Rate` ($6.3M).

**Negative expenses:** 267 rows, −$229.4M.
- −$195.7M is labelled `Gapping`, the savings expected from vacant jobs. 2020 has no such label, and its `Benefits To Be Dist` is $479.2M against $680.7M in 2019, so 2020 may show the two together. Keep the negative rows as reductions of pay.
- Row 5024, `Income Credits`, is −$33.8M (−$44.0M in 2020).
- No revenue row is positive.

**Internal charges**
- Charges are $316,148,511.08 (1,899 rows) and recoveries −$316,148,544.29 (686 rows), a gap of only $33.21. The 2019 report takes out $316M too (PDF p. 79).
- The amounts are twice 2020's. Check whether 2020 dropped some charges or labelled them differently. The fall is spread over Facilities and Real Estate, Fleet, Legal Services and others.
- 2019 has no rows labelled "from current" or "to current". The Police and Legal Services pairs that use those labels in 2020 look like ordinary inter-divisional rows here: $6,852,700 (rows 14297 and 14806) and $575,700 (rows 14819 and 14258).
- Rows 15954 (Water, −$18,973,000), 15953 (Health, −$10,426,700) and 15952 (Paramedic Services, −$5,900,000) are the corporate administrative recoveries. The last two add up to the book's 16,327 thousand.

**Contribution from current to capital**
- Row 15837, `Cont To Capital`, $339,020,202.54, agrees with the book's $339M (PDF p. 118). But the schedules have 340,869 thousand and the book's appendix 340,836 (PDF p. 161). Council cut it to pay for shelter spending (Council's decision, PDF p. 5). See whether that and row 15838 ($1.0M) explain the rest.

**Debt**
- Row 15841, `Debt Charges`, is $637,405,887.38. The book's gross figure is 638,077 thousand (PDF p. 161), $671 thousand more.
- The figures for principal differ: $365M comes out of the approved budget in the 2019 report (PDF p. 79), which is 57%. The same report says that $351M was repaid (PDF p. 64). The 2018 report scheduled $462M for 2019 (PDF p. 76), and Council approved sinking fund levies of $316M (PDF p. 44).
- Earlier years used the figure that came out of the budget.
- Rows 15938 ($520,078) and 15910 ($350,000) are small `Interest Costs`. Look for principal outside row 15841.

**Toronto Water and Solid Waste**
- Toronto Water, row 18635, is $867,520,735.68. Solid Waste, row 18302, is $20,000,080.19. The City labels both as going to reserves. Henrik follows that label, with a note. Check that nothing in 2019 argues against it.
- Solid Waste has other reserve rows, such as 17708 ($20.2M), 16533 ($6.3M, perpetual care) and 16430 ($3.8M).
- **Find out what rows 16452 and 16457 are.** Row 16452 is $42,097,068.30 of `Transfers-Others`, and row 16457 is −$40,171,904.79 of `Other Recoveries`. Both are in the Green Lane landfill's activity. They may be an internal pair, which would overstate both sides. `Transfers-Others` fell from $50.4M to $7.9M in 2020, while contracted waste disposal rose from $24.2M to $65.1M.

**The Parking Authority**
- Row 18323, $66,538,245.78, `Trns-Local Bds & Agc`, is the Authority's whole surplus, labelled as an expense. Row 15959 in Non-Program Revenues is the City's dividend, −$51,711,652.30.
- They differ by $14,826,593.48. For 2020 Henrik split the surplus into the dividend and the Authority's own capital, both transfers.
- The Authority's budget note says that the City gets 85% of net income, $56.558M, and the Authority keeps $9.981M (PDF p. 35). The dividend in the workbook is $4.8M less than that. Look for the reason.
- Eight other `Trans Fr Parking` rows, −$6.6M together, stayed in revenue in other years: 9029, 10239, 9492, 9231, 9316, 14370, 1553 and 14006.

**Refugee money that the City had asked for**
- The budget counts on $45.4M that the City "has requested that the federal government provide" (book, PDF p. 109). Briefing Note 7 and Council's decision (PDF p. 5) say the same.
- It is probably inside row 3849, −$45,771,925.94, `Fed Grants/Subs` in Shelter.
- For 2020 Henrik kept such money in federal support, with a flag and a note (C31). See whether it arrived. The variance report discusses Shelter on PDF pp. 7 and 30.

**Corporate rows: Capital & Corporate Financing.** The net total is $932,167,241.65, against 932,200 thousand in the schedules.

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 15844 | Reserve fund draw | −$34,361,768.39 | |
| 15843 | Development charges | −$20,000,000 | |
| 15839 | To reserves | $19,911,638 | The schedules' Technology Sustainment, 19,912 thousand |
| 15851 | `Rec.From Abcs-Loan R` | −$4,018,097.09 | Loan repayments, C25 in 2020 |
| 15842 | Provincial support | −$3,602,805 | |
| 15850, 15849, 15848 | Other revenue | −$1.1M, −$0.3M, −$0.3M | The first is `Other Recoveries` |

**Corporate rows: Non-Program Expenditures.** The net total is $446,150,019.13, the same as the schedules.

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 15915 | Reserve fund draw | −$150,503,440.44 | The variance report has 149,791 thousand for programs funded from reserve funds (PDF p. 24) |
| 15916 | `Cont From Reserves` | −$10,000,000 | The schedules have 10,000 thousand of revenue against tax deficiencies |
| 15914 | Planning Act money | −$180,000 | Council's decision, parts 172 to 176 |
| 15890 | Waste rebate | $109,680,243 | C10. The book has the same, with no revenue against it |
| 15912 | Tax write-offs | $84,531,543.51 | The schedules have 78,529 and 5,502 thousand for write-offs and charities' rebates, $0.5M less together |
| 15911 | Tax increment grants | $31,184,356 | |
| 15897, 15899 | To reserves | $83.7M, $5.0M | The second is the insurance reserve |
| 15863, 15852, 15853 | Pay | $62.3M, $50.9M, $32.6M | The schedules have 70,833 thousand for employee liabilities and 70,958 for parking tag enforcement |
| 15888, 15886 | Payments to the province, and another | $11.3M, $7.7M | Look at each by itself |
| 15913, 15918, 15919, 15917 | Revenue | −$5.5M, −$0.25M, −$4.6M, −$0.9M | Fees (C16), `Other Recoveries`, charities' rebates (variance report, PDF p. 24), and an inter-divisional recovery |

**Corporate rows: Non-Program Revenues.** The net total is −$1,425,733,305.01, the same as the schedules.

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 15963 | Land transfer tax | −$729,520,546.98 | The schedules have 733,191 thousand, $3.7M more, the same gap as in 2020. The book says $727.1M in its text (PDF p. 106). Row 15929 sends $40.0M to reserves |
| 15957 | Investment income | −$219,390,293.47 | The schedules have 120,218 thousand for interest and 97,800 for dividends, $1.4M less together. Row 15928, $7.6M to reserve funds, belongs with the dividends |
| 15961 | Payments in lieu of taxes | −$93,453,238 | |
| 15951 | Labelled as a reserve fund draw | −$91,600,000 | Provincial gas tax (schedules, PDF p. 3). It needs its own rule, because R08 finds nothing |
| 15955, 15942 | `Fines`, and `Fees, Svc Charges` | −$89.2M, −$26.0M | The schedules have 113,072 thousand for parking tags. Less the fines, that is $23.9M, which may be most of row 15942. **Search the parking tags note, `backgroundfile-129943`.** The same row is unexplained in 2020 and in 2022 to 2026, so an answer helps those years |
| 15962, 15936 | Hotel tax and its transfer | −$56.8M, $28.6M | C14. The schedules have 29,422 thousand gross |
| 15958 | `Sundry Revenue` | −$36,223,292.61 | The Woodbine casino, 27,900 thousand, may be most of it |
| 15964 | Supplementary taxes | −$35,000,000 | |
| 15956 | `Interest Income` | −$31,024,000 | Tax penalties, 31,000 thousand in the schedules |
| 15966, 15965 | Sign tax, and `Tax Levy` | −$10.9M, −$10.4M | The second is R01 in other years |
| 15940 | Provincial `F/P/M-Prov Contrib` | −$3,000,000.20 | Not in 2020 |
| 15925, 15939 | `Other Expenses`, tax write-offs | $7.5M, $1.5M | |

- Row 15968 is the property tax, −$4,397,555,750.60. The special levies are inside it, and row 15967 sends their $84,586,103.60 to reserves.

**Other rows**
- **`Other Subsidies`:** four rows, −$8,450,810: 14767 (Toronto and Region Conservation Authority, −$6.8M, perhaps from other municipalities), 14702 (Exhibition Place, −$969,110), 13421 (−$650,000) and 1456 (−$37,000). Find out who pays each one.
- **Exhibition Place pair:** rows 14698 and 14702, $969,110 on each side. Leave it as published and disclose it, as in the other years.
- **`Contrib - Other`:** 23 rows, −$9,395,429.16. Row 14771 is −$5.1M at the Conservation Authority (C18).
- **Development charges:** 9 rows, −$45,573,145.60. The largest is row 4101 in Shelter, −$20.7M. **Planning Act:** 9 rows, −$457,857.85.
- **Recoveries from capital:** 145 rows, −$206,958,384.27. The largest are 10681 (−$27.4M), 6249 (−$26.1M), 6335 (−$20.2M) and 9023 (−$16.9M).
- **Hotel rent:** row 3814 in Shelter, $22.8M.

**The documents are already in `data/`.** Don't download more without asking.
- `data/budget notes/2019.*` has 32 files. Most show what staff recommended, before the Budget Committee and Council. The schedules are later, and Council approved them with amendments. Check each heading before calling a figure approved.
- The notes for about 20 smaller programs aren't there. Council's decision gives their addresses. Ask if one is needed.
- Council's decisions on water, waste and parking are items EX2.2, EX2.3 and EX2.4.
- The reserve forecast (`129912` and `129960`) goes account by account. No list of corporate draws like the one for 2022 to 2024 was found.

### Known limits

- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.
- `scripts/export_summaries.py` can't read the 2021 tables and hasn't been tried on 2019. If it stops in a scratch copy, read the tables from the PDF, and don't fix the script here.
- The budget book has 534 pages. Save its text once, as the skill says.
- The 2020 output is being reviewed. If its review changes a 2020 rule, the planner will say so.

**Questions for Henrik:** bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open. Apply the stopping rule: settle or disclose anything that could move a main line or the surplus by 1% or more, and note smaller items. Don't ask again about what the earlier decisions already settle, unless 2019 is different.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. Let scripts process the rows and print summaries.

**Deliverable**
- `mappings/2019.journal-entries.proposed.csv`
- `mappings/2019.classification.proposed.csv`
- `mappings/2019.groups.proposed.csv`
- The Report below, with:
  - the short statement for 2019, in $ millions, marked as proposed, beside 2020's
  - every check from step 6, with its numbers, including any that fail
  - each borrowed rule as reused, changed, dropped or new, with rows and dollars for both years
  - the program names that changed between 2019 and 2020, as renames or reorganizations
  - the open questions, each with a recommendation
  - what the skill should learn

**Out of scope**
- Editing `scripts/`, the skill, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The approved mappings. If 2019 shows that one of them may be wrong, report it.
- The expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- A table that maps program names across all the years. It comes with the combined dataset.

**Done when**
- Every 2019 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, a coding brief applies the 2019 mappings and corrects the skill.

## Approval

Not approved yet.

## Report

Not run yet.
