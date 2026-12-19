---
title: Offset the corporate accounts' wrong-side amounts, 2026
status: done
written: 2026-12-18
written_at: 55c689a
depends_on: cbrief-002 done
---

# cbrief-003: Offset the corporate accounts' wrong-side amounts, 2026

Written by the planning session.

## Brief

**Goal:** in the corporate accounts, costs listed among revenues lower revenue, and revenue listed among expenditures lowers expenses. Reserve movements stay internal transfers.

**Inputs**
- `mappings/2026.classification.csv`, as changed by cbrief-002
- `scripts/normalize_year.py`, `docs/2026-budget-restated.md`, `CLAUDE.md`, and `.claude/skills/prepare-budget-year/SKILL.md`
- `data/summaries/2026.*.csv`, the budget book's summary tables

**Approval:** Henrik, 2026-12-18, in the planning session: "yes", answering whether to offset the hotel tax transfer, the collection, investment and similar costs, the tax levy and the fees, and to keep reserve movements as internal transfers.

The question gave $61.1M. The rules below come to $60,956,347.40, because the question's total wrongly included row 6061 (see "Leave alone").

### New rules, placed before D01

| Rule | Side | Program | Commitment items | adj_type | adj_category | Rows | Amount |
|---|---|---|---|---|---|---|---|
| C14 | Expenses | Non-Program Revenues | `Muncp Accom Tax Trsf` | revenue | Taxation | 1 | 34,531,210.00 |
| C15 | Expenses | Non-Program Revenues | `Bank Service Charges`, `Bus. Meeting Exp`, `C-Svs Mgmt/Res &Dev`, `Honoraria`, `Interest Costs`, `Online Services Fees`, `Other Expenses`, `Prof Srv - Audit`, `Prof Srv - Legal` | revenue | Collection and investment costs | 9 | 17,025,963.78 |
| C16 | Revenues | Non-Program Expenditures | `Tax Levy`, `Fees, Svc Charges` | expense | Corporate expenses | 2 | −9,399,173.62 |

All three have `is_offset` = yes. New expected values: D01 663 rows, −16,995,339,165.61; D02 16,562 rows, 16,767,129,850.59.

Reasons and sources to record:
- **All three:** budget book PDF pp. 265 and 267. The book lists these amounts on the opposite side of the block they belong to.
- **C14:** the book shows hotel tax revenue of 143,126 thousand with expenditures of 62,431 thousand against it. This transfer is 34,531 of that. The other 27,900 goes to reserves and is already a transfer. The files don't say who receives the 34,531.
- **C15:** the book spreads these costs over Interest/Investment Earnings, Municipal Land Transfer Tax, Other Corporate Revenues and Other Tax Revenues. The workbook doesn't show which row belongs to which line, so they get one category of their own.
- **C16:** both rows are in the book's Other Corporate Expenditures line. The files don't say what they are for.

### Leave alone

- **Row 6061**, `IDC-Other Services`, $134,000. It already cancels city-wide against inter-divisional recoveries. Offsetting it again would break that.
- **Row 6069**, `Trns-Local Bds & Agc`, $25.0M. It stays an expense, because its purpose isn't known.
- **Row 6047**, TIEGs, $41.3M. Not decided.
- **Reserve movements** in these accounts. They stay internal transfers. Offsetting the draws would hide the use of reserves and overstate the surplus.

### Notes

- **Explanation page:** update the figures, explain the three offsets in plain language, and say that they don't change the surplus. Add the $25.0M to the weak points: it is listed under Dividend Income, its recipient isn't named, and the 2025 and 2026 budget books and agenda items don't explain it.
- **Skill:** for each corporate block, compare the book's gross and revenue tables, and look at every amount on the unexpected side. Treat reserve movements as transfers, leave inter-divisional charges alone, and ask about the rest.

**Output:** the three files in `output/`, rebuilt by the script with the same columns, plus the changed mapping and notes. The script shouldn't need changing.

**Checks.** The planning session tried this in a scratch copy, on top of cbrief-002's mapping changes:

| | After cbrief-002 | After this brief |
|---|---|---|
| Output rows | 18,044 | 18,044 |
| Revenues | −16,987,224,337.22 | −16,926,267,989.82 |
| Expenses | 15,793,064,538.84 | 15,732,108,191.44 |
| Operating surplus | −1,194,159,798.38 | −1,194,159,798.38 |
| Net internal transfers | 1,194,159,798.14 | 1,194,159,798.14 |
| Balance | −0.24 | −0.24 |

- Revenue and expenses each shrink by exactly 60,956,347.40.
- Inter-divisional charges and recoveries still net to what they did before.
- A second run gives identical files.

**Out of scope:** the second level of the statement, other years, and any offset not listed here. Put new candidates in the Report.

**Done when:** the figures above are in `output/`, the notes match them, and no note gives older figures as current.

## Report

- **Model and usage:** Opus 5.5, 2026-12-18. No `/usage` reading taken. Ran in the same session as cbrief-002, after its checks passed.
- **Built:** rules C14, C15 and C16, the three rebuilt files in `output/`, and the updated explanation page, `CLAUDE.md` and skill. The script didn't need changing.
- **Check results:** every figure in the brief's table was reached to the cent.
  - 18,044 rows. Revenues −16,926,267,989.82; expenses 15,732,108,191.44. Each shrank by exactly 60,956,347.40.
  - Surplus −1,194,159,798.38, net transfers 1,194,159,798.14 and balance −0.24, all unchanged.
  - C14: 1 row, 34,531,210.00. C15: 9 rows, 17,025,963.78. C16: 2 rows, −9,399,173.62. D01: 663 rows, −16,995,339,165.61. D02: 16,562 rows, 16,767,129,850.59.
  - Inter-divisional charges and recoveries are still 322,596,129.18 each.
  - Compared with the output after cbrief-002, only those 12 rows changed.
  - A second run gave identical files. `ai-scripts/check_rows.py 2026` also passes.
- **What the brief got wrong:** nothing that stopped the run. One statement may be incomplete: see the question below.
- **Left out, and why:** rows 6061, 6069 and 6047 and the reserve movements, as instructed.
- **Question raised for Henrik (answered, see below):** should the $6.3M `Tax Levy` row in C16 (row 6054) go back to revenue?
  - *What the files show:* the tax write-offs in the same program (row 6046, $31,532,841.62) less this levy ($6,257,841.62) come to exactly $25,275,000.00. The cents match. The budget book's Tax Deficiencies / Write Offs line is $25,000 thousand.
  - *Inference:* the levy pays for part of the write-offs. Rule C13 already counts those against tax revenue, so the two would belong on the same side.
  - *Effect:* revenues and expenses would each be $6,257,841.62 higher. The surplus wouldn't change.
  - *Recommendation:* yes, move it back.
- **Change after the run:** Henrik answered yes on 2026-12-18, in the daily planner session, which made the change. `Tax Levy` came out of C16, so row 6054 falls to D01. **These figures replace the ones above and in the Brief:**
  - Revenues −16,932,525,831.44; expenses 15,738,366,033.06. Each is 6,257,841.62 higher than before the change.
  - C16: 1 row, −3,141,332.00. D01: 664 rows, −17,001,597,007.23. The offsets in this brief now total 54,698,505.78.
  - Surplus, net transfers, balance and the number of rows are unchanged. Only row 6054 differs from the earlier output.
  - A second run gave identical files. `ai-scripts/check_rows.py 2026` passes.
- **What the skill should learn:** added to the skill: compare the book's gross and revenue tables for each corporate block, and look at every amount on the unexpected side. Added after Henrik's answer: look for pairs of rows whose cents match, because they may belong on the same side.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
