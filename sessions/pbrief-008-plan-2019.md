---
title: Propose the 2019 mappings
status: done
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

**The 2019 mappings: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session: all five as recommended ("agreed to all five").

| # | Question | Decision |
|---|---|---|
| 1 | Debt, row 15841, $637.4M (J04) | 57% principal and 43% interest, an estimate. Disclose that the 2019 report's summary (PDF p. 15) says "including sinking fund earnings" |
| 2 | The Green Lane landfill pair, rows 16452 ($42.1M) and 16457 (−$40.2M) (C32, E16) | Set the recovery against the cost, in grants and transfers |
| 3 | Refugee money that the City had requested, $45.4M inside row 3849 (C31) | It stays in federal support, with a flag and a note |
| 4 | The Parking Authority's surplus, row 18323, $66.5M (C30, J03) | Split it into the file's $51.7M dividend and $14.8M for the Authority's own capital. Both are transfers. Disclose the $4.8M gap to the Authority's note |
| 5 | `Cont - Local Boards`, $27.7M in 26 rows | It stays as revenue for now, disclosed. Decide for all years together |

**What the planner's check added**

- **Question 1:** no other year's report uses the "sinking fund earnings" label, so the approved years don't change.
- **The Toronto Hydro dividend can be named.** The budget book lists $97,800 thousand of dividend income (PDF p. 163), and the year-end variance report links it to Toronto Hydro (PDF p. 66). It's in row 15957, by inference. At 5.8% of the surplus, the page must disclose it.

**The approved files.** `2019.journal-entries.csv`, `2019.classification.csv` and `2019.groups.csv` were the `.proposed` files. The rules and amounts are the same. The status is now approved, and the questions to Henrik are replaced by the decisions.

**How they were checked**

- The planner worked out `2019.expected-totals.csv`, `2019.expected-classification.csv` and `2019.added-labels.csv` with separate code.
- `normalize_year.py 2019`, unchanged, ran on a scratch copy. Every check passed, and every line matched. The other years' output didn't change.
- `compare_rules.py 2019 2020` found no problems.
- The City's current 2019 file, downloaded on 2026-12-20, is identical to ours (the same SHA-256 checksum).

## Report

**Status:** proposed on 2026-12-20. Nothing is approved. The planner checks this first, then Henrik decides.

**In short:** the 2020 rules fit 2019 with few changes. Every row has one type, and every row that isn't a transfer has one group. The proposed operating surplus is **$1,691.9 million**, beside $1,821.3 million for 2020. No check fails. The workbook equals the budget book plus the special levies, to the thousand. Two things need the most attention:

- **The debt split is weaker than in other years.** The City's report labels the $365 million it's based on as "including sinking fund earnings" on another page. Each percentage point moves the surplus by $6.4 million.
- **A pair of rows at the Green Lane landfill, about $40 million each, looks internal.** Two new rules (C32 and E16) set one against the other. The surplus is the same either way.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). 21 min of working time, 45 replies and about 75,000 output tokens, read while writing this Report. pbrief-007 took 18 minutes, 42 replies and about 77,000. No `/usage` reading was taken.
- **Produced:**
  - [2019.journal-entries.proposed.csv](../mappings/2019.journal-entries.proposed.csv): 2 entries, 6 lines
  - [2019.classification.proposed.csv](../mappings/2019.classification.proposed.csv): 27 rules
  - [2019.groups.proposed.csv](../mappings/2019.groups.proposed.csv): 33 rules

### Proposed statement for 2019, beside 2020

In $ millions. **Proposed, pro forma and partly estimated.** Both years start from City of Toronto budgets. 2020 is the approved version.

| Line | 2019 proposed | 2020 approved |
|---|---:|---:|
| Property tax | 4,351.2 | 4,522.5 |
| Provincial support | 2,511.7 | 2,314.4 |
| User fees and licences | 2,403.9 | 2,497.3 |
| Sale of water | 1,254.4 | 1,308.1 |
| Land transfer tax | 729.5 | 794.0 |
| All other revenue | 709.2 | 759.3 |
| Federal support | 214.3 | 251.4 |
| **Revenues** | **12,174.2** | **12,447.0** |
| Direct service costs | 6,719.4 | 6,904.4 |
| Outsourcing | 1,806.0 | 1,908.8 |
| Grants and transfers | 1,805.5 | 1,638.5 |
| Debt interest (estimate) | 274.1 | 300.0 |
| Internal charges | 0.0 | −1.2 |
| Offsets | −122.7 | −124.8 |
| **Expenses** | **10,482.3** | **10,625.7** |
| **Operating surplus** | **1,691.9** | **1,821.3** |
| *Where it goes:* to reserves | 1,374.3 | 1,492.2 |
| To capital | 358.3 | 354.3 |
| Debt principal (estimate) | 363.3 | 366.7 |
| From reserves | −404.0 | −391.9 |
| Parking Authority dividend | 0.0 | 0.0 |
| **Total** | **1,691.9** | **1,821.3** |

To the cent, 2019 is: revenues 12,174,197,222.42, expenses 10,482,310,610.93, surplus 1,691,886,611.49.

The 2019 file leaves out the Toronto Atmospheric Fund ($5.6M of revenue and of expense in 2020). It shows the Toronto and Region Conservation Authority with all its costs and fees ($51.4M gross), where 2020 shows only the City's share ($9.5M).

### Checks

| Check (skill step 6) | Result | Numbers |
|---|---|---|
| Working file against the workbook | Pass | 19,428 of 19,428 rows. The workbook's checksum matches the manifest |
| Every row has one type | Pass | 19,428 rows, 0 unmatched |
| Every row that isn't a transfer has one group, and no transfer has one | Pass | 0 ungrouped, counting the journal lines |
| Every rule matches at least one row | Pass | 27 of 27, and 33 of 33 |
| Published totals | Pass | 13,553,560,168.09 on each side |
| Each journal entry adds up to zero | Pass | J03 0.00, J04 0.00 |
| Rate-supported programs balance as published | Pass | Water 0.01, Solid Waste −0.52, Parking Authority 0.00. No balancing entry is needed |
| Surplus equals the net transfers | Pass | 1,691,886,611.49 each |
| Inter-divisional charges cancel | Pass | Charges 316,148,511.08 (1,899 rows), recoveries 316,148,544.29 (686 rows), difference −33.21 |
| Total against the budget book | Pass | 13,468,974 + 84,586 of special levies = 13,553,560 thousand. The Toronto Atmospheric Fund isn't in either |
| Corporate programs against the book (PDF pp. 161, 163) | Pass | Gross and revenue agree for all three, in $ thousands: 998,824 and 66,657; 618,165 and 172,015; 98,621 and 1,524,355 |
| Rate-supported programs against the book | Pass | 411,620, 167,138 and 1,331,390 thousand |
| Capital from current and debt against the book (PDF p. 161) | Pass, with an explanation | The book is 816 and 671 thousand higher. Together that is row 15840, an internal administration charge of 1,486,634.29 |
| Categories against the book (PDF p. 166) | Pass | Every category agrees within $1 thousand |
| Offsets move amounts without changing the surplus | Pass | 685,967,629.94 from revenue to expense, 237,643,006.46 from expense to revenue |
| Each City category splits fully into revenue, expense and transfer | Pass | 0 differences |
| Corporate reserve rows against the City's reserve forecast | Pass | Every one matches, fund by fund, in $ thousands |
| The same code reproduces the approved 2020 statement | Pass | Every line, to the cent |
| `compare_rules.py 2019` on a scratch copy of the proposals | Pass | 0 problems. The first run found two amounts that I had rounded (D02, E07). They're fixed |
| Amounts and pages quoted in the reasons | Pass | 30 row amounts and 55 page references, checked by script |
| Workbook against the City's current download | **Not done** | Only the manifest was checked, because downloads need Henrik's OK |

**Shares with no clear purpose**
- Outsourcing: 16.2% is labelled only `Other Expenses` ($293.0M), $155.7M of it the TTC's.
- User fees: $1,622.5M is labelled only `Fees, Svc Charges`.
- All other revenue: $74.8M (10.6%) is labelled only `Sundry Revenue`.

### Each borrowed rule

Amounts are in dollars with the City's signs: expenses positive, revenues negative. "Reused" means that the rule matches the same thing as in 2020.

**Journal entries**

| Entry | Status | 2019 | 2020 |
|---|---|---|---|
| J03, the Parking Authority's surplus | Reused, with a new row number (18323) | 66,538,245.78: dividend 51,711,652.30, to capital 14,826,593.48 | 70,099,999.78: dividend 54,739,143.30, to capital 15,360,856.48 |
| J04, debt split | Changed: 57% principal, not 55%. Estimate | 637,405,887.38: principal 363,321,355.81, interest 274,084,531.57 | 666,664,990.38: principal 366,665,744.71, interest 299,999,245.67 |
| J05, gas tax inside a reserve draw | Dropped. The whole row is gas tax in 2019, so rule C33 covers it | 91,600,000.00 | 92,324,700.20, of which 91,600,000 is gas tax |
| J01, J02, the rate programs' contributions | Not needed, as in 2020 | – | – |

**Classification rules**

| Rule | What it covers | Status | Rows 2019 | 2019 | Rows 2020 | 2020 |
|---|---|---|---:|---:|---:|---:|
| C17 | Development charges | Reused | 9 | −45,573,145.60 | 9 | −38,435,718.94 |
| C19 | Planning Act contributions | Reused | 9 | −457,857.85 | 13 | −1,140,473.64 |
| C33 | Provincial gas tax | New: the whole row is provincial gas tax. Replaces J05 | 1 | −91,600,000.00 | – | – |
| C01 | Contributions from reserves | Reused | 105 | −404,040,656.97 | 123 | −483,504,021.21 |
| C02 | Contributions to reserves | Reused | 290 | 154,726,280.60 | 284 | 160,809,276.62 |
| C03 | Contributions to reserves | Reused | 1 | 1,000,000.00 | 1 | 1,000,000.00 |
| C04 | Contributions to reserves | Reused | 70 | 1,218,599,536.03 | 72 | 1,330,398,731.55 |
| C05 | To capital | Reused | 7 | 343,453,502.54 | 7 | 343,455,502.54 |
| C30 | To capital | Reused, with a new row number | 1 | 66,538,245.78 | 1 | 70,099,999.78 |
| C20 | Recoveries from capital | Reused | 145 | −206,958,384.27 | 135 | −278,811,628.85 |
| C06 | Inter-divisional | Reused | 686 | −316,148,544.29 | 301 | −157,281,824.52 |
| C32 | Recoveries | New: the Green Lane recovery | 1 | −40,171,904.79 | – | – |
| C07 | Recoveries | Reused | 86 | −62,423,906.20 | 70 | −63,158,928.69 |
| C08 | Recoveries | Reused | 23 | −44,841,003.34 | 24 | −45,695,362.79 |
| C25 | Recoveries | Reused, with a new row number | 1 | −4,018,097.09 | 1 | −3,366,741.09 |
| C09 | Discounts received | Changed: adds the label `Trade A/P Disc Re-Di` | 11 | −780,889.96 | 9 | −691,684.96 |
| C10 | User fees | Reused | 1 | 109,680,243.00 | 1 | 85,371,017.00 |
| C11 | User fees | Reused | 2 | 715,218.20 | 2 | 646,566.44 |
| C12 | Parking Authority dividend | Reused, with a new row number | 1 | −51,711,652.30 | 1 | −54,739,143.30 |
| C13 | Taxation | Reused | 2 | 85,997,678.95 | 2 | 72,783,582.95 |
| C14 | Taxation | Reused | 1 | 28,609,510.00 | 1 | 30,027,000.00 |
| C15 | Collection and investment costs | Reused | 10 | 12,640,356.31 | 10 | 14,726,171.80 |
| C16 | Corporate expenses | Reused | 1 | −5,549,000.00 | 1 | −5,685,429.60 |
| C18 | Recoveries | Reused, with a new row number | 1 | −5,075,900.00 | 1 | −5,202,798.00 |
| C31 | as published | Reused, with a new row number | 1 | −45,771,925.94 | 1 | −83,593,850.11 |
| D01 | as published | Reused | 611 | −12,228,437,299.49 | 622 | −12,435,765,307.14 |
| D02 | as published | Reused | 17,351 | 11,531,599,596.68 | 16,072 | 11,554,139,169.14 |
| C22 | Corporate expenses | Dropped: no such row in Non-Program Expenditures | – | – | 1 | −1,000,000.00 |
| C27 | To capital | Dropped: no "from current" rows | – | – | 1 | −4,510,048.00 |
| C28 | Inter-divisional | Dropped: no "from current" rows | – | – | 3 | −9,871,104.55 |
| C29 | Inter-divisional | Dropped: no "to current" rows | – | – | 10 | 8,997,047.57 |

**Group rules**

| Rule | What it covers | Status | Rows 2019 | 2019 | Rows 2020 | 2020 |
|---|---|---|---:|---:|---:|---:|
| E01 | Internal charges | Reused | 2,585 | −33.21 | 1,122 | −286,975.58 |
| E16 | Grants and transfers | New: sets C32's recovery against its cost | 1 | −40,171,904.79 | – | – |
| E11 | Direct service costs | Reused | 145 | −206,958,384.27 | 134 | −200,748,441.83 |
| E02 | Offsets | Reused | 123 | −122,688,796.59 | 107 | −124,800,945.13 |
| E03 | Debt interest | Reused | 3 | 274,084,531.57 | 3 | 299,999,245.67 |
| E04 | Outsourcing | Reused | 1 | 44,993,053.00 | 1 | 45,892,914.00 |
| E05 | Grants and transfers | Reused | 1 | 26,500,000.00 | 2 | 27,050,000.00 |
| E06 | Direct service costs | Reused | 3,792 | 172,995,808.41 | 3,795 | 188,079,601.59 |
| E07 | Outsourcing | Reused | 3,641 | 1,761,053,090.10 | 3,639 | 1,862,888,337.32 |
| E10 | Direct service costs | Reused | 9 | 17,420,044.54 | 9 | 15,804,808.09 |
| E13 | Direct service costs | Reused | 4 | 10,323,516.98 | 5 | 11,280,760.98 |
| E08 | Grants and transfers | Reused | 206 | 1,819,122,184.48 | 210 | 1,689,482,893.74 |
| E09 | Direct service costs | Reused | 7,797 | 6,725,637,500.71 | 7,589 | 6,890,000,014.10 |
| R01 | All other revenue | Reused, with a new row number | 1 | −10,431,119.00 | 1 | −10,192,204.00 |
| R02 | Land transfer tax | Reused | 1 | −729,520,546.98 | 1 | −794,020,547.41 |
| R03 | All other revenue | Reused | 2 | −67,711,462.00 | 2 | −70,579,000.00 |
| R04 | All other revenue | Reused | 1 | 28,609,510.00 | 1 | 30,027,000.00 |
| R05 | Property tax | Reused | 3 | −4,437,171,707.60 | 3 | −4,595,243,485.00 |
| R06 | Property tax | Reused | 2 | 85,997,678.95 | 2 | 72,783,582.95 |
| R07 | Provincial support | Reused | 70 | −2,420,081,626.04 | 70 | −2,222,765,163.57 |
| R08 | Provincial support | Changed: names row 15951 | 1 | −91,600,000.00 | 1 | −91,600,000.00 |
| R09 | Federal support | Reused | 26 | −214,313,587.34 | 29 | −251,397,727.65 |
| R10 | Sale of water | Reused | 4 | −1,254,410,929.99 | 4 | −1,308,071,866.46 |
| R11 | User fees and licences | Reused | 3 | 110,395,461.20 | 3 | 86,017,583.44 |
| R12 | User fees and licences | Reused | 278 | −2,514,272,362.60 | 300 | −2,583,353,333.47 |
| R13 | All other revenue | Reused | 5 | −250,681,044.65 | 5 | −264,848,284.65 |
| R14 | All other revenue | Reused | 4 | −139,815,880.78 | 5 | −163,515,986.28 |
| R15 | All other revenue | Reused | 1 | −93,453,238.00 | 1 | −96,389,245.00 |
| R16 | All other revenue | Reused | 9 | −45,573,145.60 | 9 | −38,435,718.94 |
| R20 | All other revenue | Reused | 9 | −457,857.85 | 13 | −1,140,473.64 |
| R17 | All other revenue | Reused | 10 | 12,640,356.31 | 10 | 14,726,171.80 |
| R18 | All other revenue | Reused | 205 | −139,016,075.76 | 187 | −157,327,106.65 |
| R19 | All other revenue | Reused | 12 | −3,329,644.69 | 15 | −1,655,207.11 |
| E14 | Internal charges | Dropped: no "from" or "to current" rows | – | – | 13 | −874,056.98 |
| E15 | Grants and transfers | Dropped: no such repayment; the same activity has only row 4261, −61,211.74 | – | – | 1 | −78,063,187.02 |

**Rules that moved by more than 25% and $5M**

| Rule | Reason |
|---|---|
| C06 | In 2020 the City stopped charging between most of its tax-supported divisions. Its 2020 notes say that earlier years were "adjusted retroactively to remove interdepartmental charges and recoveries" |
| C10 | The waste rebate. Both years equal their budget books |
| C20 | Mostly one 2020 repayment for housing repairs, $78.1M (E15), with almost no match in 2019 |
| C07 | It rose to −$102.6M only because of the Green Lane row. Without it, it's −$62.4M, beside −$63.2M |

### Program names that changed

54 programs in 2019 and 58 in 2020. 49 names are the same. Amounts are gross and net, in $ millions.

| 2019 | 2020 | Kind | Source |
|---|---|---|---|
| Information & Technology (133.7, 79.1) | Technology Services (128.8, 91.3) | Rename | `2020.Information and Technology.8f76-2020-Public-Book-IT-V1.pdf`, PDF p. 20 |
| Theatres (37.4, 5.3) | TO Live (38.7, 5.6) | Rename | 2019 budget book, PDF p. 4: "TO Live (Formerly Civic Theatres Toronto)" |
| Affordable Housing Office (11.1, 1.2) | Housing Secretariat (14.4, 1.2) | Reorganization: renamed, with a wider scope | `2020.Housing Secretariat.87d6-Housing-Secretariat-PUBLIC-BOOK-BN.pdf`, PDF p. 3: "transformed into the new Housing Secretariat in 2019, along with an expanded scope" |
| Long-Term Care Homes & Services (268.5, 49.4) | Seniors Services and Long-Term Care (271.2, 48.0) | Reorganization: renamed, and takes in the Seniors Transition Office | `2020.Seniors Services and Long-Term Care.96d1-SSLTC_2020-PUBLIC-BOOK-BN.pdf`, PDF p. 3 |
| Facilities, Real Estate, Environment & Energy (206.8, 72.6) | Corporate Real Estate Management (193.6, 104.0) and Environment & Energy (17.1, 13.0) | Reorganization: split in two | *Inference.* The 2020 budget book lists both with prior-year figures (PDF p. 103). No sentence says so |
| – | Transit Expansion (8.7, 0.0) | New division, September 2019 | `2020.Transit Expansion Office.8f91-TE-2020-Public-Book-V2.pdf`, PDF pp. 1–2 |
| – | Office of Emergency Management (3.3, 2.6) | New line, *probably* out of Policy, Planning, Finance & Administration. Not confirmed | `2020.Office of Emergency Management.96db-OME-_2020-PUBLIC-BOOK-BN.pdf`, PDF pp. 7, 11 |
| – | Toronto Atmospheric Fund (5.6, 0.0) | Left out of the 2019 file. It had a 2019 budget of $4.7M gross | `2019.Toronto Atmospheric Fund.backgroundfile-129939.pdf`, PDF p. 2 |

### The leads

**Confirmed as written**
- Rows, programs, stray spaces, balance and published totals. The sheet `2019` was the only one read.
- The category totals for both years, and the four starting amounts in the 2019 report.
- Gapping and `Income Credits`, with no positive revenue row. *Inference:* 2020 nets gapping into `Benefits To Be Dist`. 2019's two labels come to $485.0M together, against $479.2M in 2020.
- The Police and Legal Services pairs are ordinary inter-divisional rows. Rows 15952 to 15954 are the corporate administrative recoveries.
- Toronto Water and Solid Waste: nothing in 2019 argues against the City's label.
- Development charges, Planning Act money, hotel rent (already in Outsourcing), the hotel tax, the payments in lieu and the special levies.
- The other eight `Trans Fr Parking` rows stay in revenue. No row that pays them was found.
- The Exhibition Place pair. Its 2020 notes call the same amount "City subsidies" (PDF p. 17), so it's the City's own money counted as revenue. Left as published.

**Corrected or explained**

| Lead | Finding |
|---|---|
| $403 thousand less than the schedules | Council's later changes: $150 thousand more revenue in City Operations, $707 thousand less in Non-Program Expenditures and $153 thousand more in Toronto Water come to $404 thousand |
| Capital from current, and the $671 thousand on the debt line | Row 15840, as in the checks. The book spreads this charge over both lines |
| Sinking fund levies, PDF p. 44 | They're on PDF p. 100 of the budget book: $315,499,453.71 |
| Principal outside row 15841 | None found |
| Green Lane, rows 16452 and 16457 | Neither exists in 2020. Residual Management's gross then fell by $39.1M and its revenue by $37.6M, while its other costs hardly moved. The staff note explains neither row, and the reserve forecast shows no such movement. *Inference:* they're two sides of one internal movement. The rise in contracted waste disposal isn't this money. It's relabelling within contracted services |
| The Parking Authority's dividend, $4.8M less than its note | The file has 51,712 thousand. The year-end report confirms it as the approved budget (PDF p. 20). The note also calls 56.557M the 2018 budgeted contribution (PDF p. 15). Why they differ is **unexplained** |
| Refugee money, $45.4M in row 3849 | Requested, not confirmed. *Inference:* it's in this row. The year-end report doesn't say whether it arrived |
| Row 15951, $91.6M | All provincial gas tax. The reserve forecast shows the same amount going in and out of the gas tax fund |
| Reserve draws and contributions in corporate rows | The reserve forecast names the fund behind every one. Row 15915 is insurance, employee benefits, sick leave, workers' compensation and innovation. Row 15844 is solid waste debt and transit. Row 15839 is technology |
| Row 15942, $26.0M of fees | *Inference:* about $23.9M is fees for unpaid parking tickets. The parking tags note describes a fee of $10, rising to $12 on April 1, 2019, for an owner search after 15 days (PDF p. 20). This should help 2020 and 2022 to 2026. The other $2.1M is unexplained |
| Write-offs in row 15912 | The schedules have 5,502 thousand for charities' rebates, but the approved book has 4,616 (PDF p. 161), which equals row 15919. So row 15912 is $1.4M above the book's two lines, not $0.5M. Unexplained, as in 2020 to 2022 |
| Row 15956, $31.0M | *Inference:* interest on late taxes. The book lists 31,000 thousand of tax penalties |
| Row 15958, $36.2M | *Inference:* includes the casino's $27.9M. The other $8.3M is unexplained |
| Pay in Non-Program Expenditures | *Inference:* sick pay equals the sick leave fund's draw, and part of the pay is the police parking unit. The rows don't show the split |
| Shelter's provincial support | Partly explained. The 2020 note cites $18.7M of housing programs that ended, and other provincial money that went through the capital budget instead (PDF p. 9) |
| Employment & Social Services' provincial support | Lower caseloads (year-end report, PDF p. 30) |
| Recoveries from capital | Pay is enough to account for them in every activity, except for $2.6M, so no rule like E15 is needed |
| `Other Subsidies` | Exhibition Place's is the City's own money. *Inference:* the Conservation Authority's $6.8M comes from other municipalities. The payers of rows 13421 ($650,000) and 1456 ($37,000) weren't found |

**New, not in the leads**
- **The $365M of principal has a longer label elsewhere.** The 2019 report's summary calls it "Debt principal repayments, including sinking fund earnings" (PDF p. 15). Those earnings aren't paid from the debt line.
- **`Cont - Local Boards`, $27.7M in 26 rows.** It's counted as outside revenue, but the payers are probably the City's own boards (*inference*). The largest are CreateTO (row 14654, $12.5M), Fleet Services ($5.6M) and Legal Services ($4.8M). 2020 has $29.0M in 22 rows. The approved years treat it the same way.
- **The Conservation Authority is shown gross in 2019 and net in 2020.** Its $33.8M of fees are in 2019 only.

**Still unexplained, and disclosed in the rules**

| Rows | What | Amount |
|---|---|---:|
| 5024 | Income Credits | −$33.8M |
| 15958, 15942 | What is left of the sundry revenue and fees | $8.3M, $2.1M |
| 15886 | `Other Expenses` in Non-Program Expenditures | $7.7M |
| 15913, 15918 | Fees and `Other Recoveries` in Non-Program Expenditures | $5.5M, $0.25M |
| 18323, 15959 | The dividend, against the Authority's note | $4.8M |
| 15842, 15848 to 15850 | Other revenue in Capital & Corporate Financing | $5.3M |
| 15963 | Land transfer tax below the book's line, as in 2020 to 2023 | $3.7M |
| 15940 | Provincial `F/P/M-Prov Contrib` | $3.0M |
| 15957 | Investment income above the book's two lines | $1.4M |
| 15912 | Write-offs above the book's two lines | $1.4M |

**Leads the skill wouldn't have given me**
- The Green Lane pair. The skill looks for exact matches, and these two differ by $1.9M.
- The fee in the parking tags note.

### Departures from the skill and the brief

- The checks ran from scratch scripts that import the matching functions in `normalize_year.py`. The script itself wasn't run on 2019, because it needs approved files.
- `export_summaries.py` wasn't tried on 2019. The tables were read from the PDF.
- The reserve forecast and program notes show what staff recommended. They're cited for fund names, explanations and matching amounts.
- Program draws on funds that hold fees or restricted money stay as transfers, as in the approved years. The largest is the Public Realm fund ($29.3M in two programs).
- pbrief-007's Report was read for its format after the proposals were written.
- Expected-totals and added-labels files, and skill step 8, are out of scope and weren't done.

- **Decisions still needed from Henrik:** the proposed files already follow the recommendations.
  1. **Debt split.** 57% principal and 43% interest, with the weak point disclosed? **Recommended: yes.** It uses the figure that the City takes out of this same budget, as in other years. The other figures range from 49% (the sinking fund levies alone) to 72% (the 2018 report's schedule). At 49.5%, the surplus would be $47.8M (2.8%) lower. No figure in the files shows the share without the earnings. The approved debt entries for other years don't mention the earnings, so it's worth checking those years' reports for the same label.
  2. **The Green Lane pair (C32 and E16).** Set the $40.2M recovery against the $42.1M cost in grants and transfers? **Recommended: yes.** On the Offsets line instead, grants and transfers would be 2.2% too high. Total expenses and the surplus are the same either way.
  3. **Requested federal refugee money, $45.4M.** Leave it in federal support, with a flag and a note? **Recommended: yes,** as in 2020. It's about 21% of the federal line.
  4. **The Parking Authority's surplus, $66.5M.** Split it with the file's $51.7M dividend, and disclose the $4.8M gap? **Recommended: yes.** Both parts are transfers, so the surplus doesn't depend on it.
  5. **`Cont - Local Boards`, $27.7M.** Leave it as revenue, disclose it, and decide for all the years together? **Recommended: yes.** It's 3.9% of all other revenue. Treating it as internal would lower revenues and expenses by the same amount, and leave the surplus alone.

  Earlier decisions cover the rest: Toronto Water and Solid Waste, C07, C16, C25, the Exhibition Place pair, and the gas tax, which is now a rule instead of an entry.

- **What the skill should learn:**
  - **Read every mention of a key figure in the same report.** A second page may label it differently. That's how the weak point in the debt split turned up.
  - **Look for near matches inside one activity, not only exact ones.** A recovery that nearly equals a cost may be the other side of it.
  - **Check whether both sides of a suspected pair disappear together the next year.** If the cost doesn't turn up elsewhere, the pair was probably internal.
  - **Match the reserve forecast to corporate rows fund by fund.** It explained every one in 2019.
  - **Use a rule instead of a journal entry when a whole row is one thing.** Split only rows that hold two.
  - **When internal charges move a lot, search the next year's program notes for "adjusted retroactively".**
  - **Look for revenue from the City's own boards,** such as `Cont - Local Boards`.
  - **Check whether a program is shown gross one year and net the next** before comparing its revenue.
  - **Look for small administration charges** when the book is slightly higher than a row. The book may spread them over other lines.
  - **Write expected amounts unrounded.** Some of the City's amounts have tiny decimals, and the exact comparison fails.

## Planner's check

Done on 2026-12-20, before Henrik's approval. Nothing here approves the mappings.

- **The figures hold.** Separate code, which shares nothing with `normalize_year.py`, gives the same statement to the cent: revenues 12,174,197,222.42, expenses 10,482,310,610.93, surplus 1,691,886,611.49. All 19,428 rows get a type, all 27 and 33 rules match their expected rows and amounts, and each journal entry adds up to zero. The same code gives the approved 2020 statement to the cent.
- **The debt label is only in the 2019 report.** All eight financial reports were searched. "Including sinking fund earnings" appears once, on PDF p. 15 of the 2019 report. The same report's note (PDF p. 79) and every other year's say only "Debt principal repayments". So the other years need no change for this.
- **The Green Lane pair is in 2019 only.** No year from 2020 to 2026 has either row, or anything of that size in that activity, except contributions to reserves from 2023 on.
- **`Cont - Local Boards` is in six years:** 2019 ($27.7M), 2020 ($29.0M), 2021 ($30.1M), 2024 ($26.7M), 2025 ($27.3M) and 2026 ($28.7M). 2022 and 2023 use other labels, so the same money has to be found there first. Decide it for all years together.
- **The workbook is current.** The City's file, downloaded later the same day, is identical to ours.
- **Not checked again:** the page references, which the planning session checked by script.

**Correction after the build** (Henrik, 2026-12-20). cbrief-028 found that the C01 reason said "Parks 1,458" for the Public Realm fund. The forecast's Parks operating draw is 1,950 (PDF p. 20), and 1,458 is Transportation's capital draw. Henrik approved correcting the text in `mappings/2019.classification.csv`. Only the text changed. The rebuild changed only that word, there and in `output/2019.reconciliation.csv`.
