---
title: Offset the corporate accounts' wrong-side amounts, 2026
status: waiting (cbrief-002)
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

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
