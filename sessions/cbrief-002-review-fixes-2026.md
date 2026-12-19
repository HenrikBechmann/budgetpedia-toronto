---
title: Fix what the 2026 review found
status: done
written: 2026-12-18
written_at: 2db6caf
depends_on: cbrief-001 (its Review section)
---

# cbrief-002: Fix what the 2026 review found

Written by the planning session.

## Brief

**Goal:** the 2026 figures count provincial gas tax as provincial revenue and offset the missed discount, the script checks every row against the City's workbook, and the notes reflect the review.

**Inputs**
- The Review section of `cbrief-001-apply-journal-and-classification.md`
- `mappings/2026.journal-entries.csv` and `mappings/2026.classification.csv`
- `scripts/normalize_year.py`, `docs/2026-budget-restated.md`, `CLAUDE.md`, and `.claude/skills/prepare-budget-year/SKILL.md`
- The 2026 workbook in `data/summary by category/source/`

**Approval:** Henrik, 2026-12-18, in the planning session: "yes to both", answering whether to count the $91.6M as provincial revenue and whether to offset the $19,981 discount. This covers mapping changes A and B below. C corrects the wording of a reason only.

### Mapping changes

**A. Provincial gas tax: new entry J05.** A split of row 6070 (Non-Program Revenues, `Cont From Res Fund`), laid out like J04. Copy the row's own labels, except that line 2's commitment item is `(added) Provincial Gas Tax`.

| Line | Amount | adj_type | adj_category |
|---|---|---|---|
| 1 | 421,650,148.15 | transfer | From reserves |
| 2 | −91,600,000.00 | revenue | Provincial gas tax |
| 3 | −330,050,148.15 | transfer | From reserves |

Reason and source to record:
- *What the files show:* the 2026 budget book lists $91,600 thousand of "Provincial Revenue" in Non-Program Revenues (PDF p. 267) and says provincial gas tax is counted under provincial subsidies (p. 269, note 1). The workbook has $91.6M less in provincial subsidies than the book and $91.6M more in reserve draws. In the 2019 workbook, row 15951 is exactly $91,600,000, in the same program and with the same label.
- *What is inferred:* that the money is in row 6070. No 2026 row shows it separately. The review suggested row 6071, but the label in 2019 to 2024 matches 6070. Mark the choice of row as an inference. Both rows are reserve draws, so the totals are the same either way.

**B. Missed discount: extend rule C09.** Add `Trade A/P Disc Re-Di` (row 13881, Toronto Paramedic Services) to its commitment items.

| Rule | Expected rows | Expected amount |
|---|---|---|
| C09 | 15 | −656,366.14 |
| D01 | 665 | −17,004,738,339.23 |

**C. Reason for J01 and J02.** Say that the service label comes from 2021, but that the City posted those amounts as contributions to reserve funds that year. The support for treating them as capital is note 1 on PDF p. 263 of the 2026 budget book.

### Script

Before writing anything, compare every row of `working/` with the City's workbook: all seven labels, the amount, the row number, and no missing or extra rows. Stop if anything differs. Reuse the export script's way of reading the workbook where that's practical.

### Notes

- **Explanation page:** update every figure the two changes affect. Add the gas tax decision with its evidence, and list the choice of row as a weak point. Say that $156.9M of the money shown as going into reserves is capital from current. List `Contrib - Other` ($80.0M, payer not shown) as uncertain.
- **Review status** on that page and in `CLAUDE.md`: the cbrief-001 version was checked by a separate Claude session, not by a separate person. The changes in this brief haven't been reviewed yet.
- **`CLAUDE.md`, Known problems:** provincial gas tax appears as a reserve fund draw in the workbooks and as provincial money in the budget books. Say which years have been checked.
- **Skill:** compare each category with the budget book's table, leaving out the rate-supported programs. Matching total revenues can't reveal outside money labelled as a reserve draw. Also check the working file against the workbook row by row.

**Output:** the three files in `output/`, rebuilt by the script with the same columns, plus the changed mappings, script and notes.

**Checks.** The planning session tried A and B in a scratch copy and got these figures:

| | Before | After |
|---|---|---|
| Output rows (City rows + added lines) | 18,034 + 7 | 18,034 + 10 |
| Revenues | −16,895,644,318.40 | −16,987,224,337.22 |
| Expenses | 15,793,084,520.02 | 15,793,064,538.84 |
| Operating surplus | −1,102,559,798.38 | −1,194,159,798.38 |
| From reserves | −1,823,093,700.57 | −1,731,493,700.57 |
| Net internal transfers | 1,102,559,798.14 | 1,194,159,798.14 |
| Balance | −0.24 | −0.24 |

- The City's 18,034 rows still total −1,179,002,313.35.
- J05 sums to exactly zero.
- These must stop the script with nothing written: a changed program name in `working/`, and two changed amounts that cancel out within one rule. Both got through before. Test in a scratch copy, never in the project's own `working/`.
- A second run gives identical files.

**Out of scope:** other corporate offsets, the second level of the statement, other years. Put anything new in the Report as a question, not in the mappings.

**Done when:** the figures above are in `output/`, the break tests stop the script, and no note still gives the old figures as current.

## Report

- **Model and usage:** Opus 5.5, 2026-12-18. No `/usage` reading taken. Ran in the same session as cbrief-003.
- **Built:** entry J05, the wider C09, the new J01 and J02 reasons, a row-by-row workbook check at the start of `scripts/normalize_year.py`, the three rebuilt files in `output/`, and the updated explanation page, `CLAUDE.md` and skill.
- **Check results:** every figure in the brief's table was reached to the cent.
  - 18,034 City rows, still −1,179,002,313.35, plus 10 added lines.
  - Revenues −16,987,224,337.22; expenses 15,793,064,538.84; surplus −1,194,159,798.38; from reserves −1,731,493,700.57; net transfers 1,194,159,798.14; balance −0.24.
  - C09: 15 rows, −656,366.14. D01: 665 rows, −17,004,738,339.23. J05 sums to 0.00.
  - Compared with the previous output, the only differences are row 13881 (now C09) and the three J05 lines.
  - Break tests, each in a scratch copy with its `output/` removed: a changed program name, two amounts that cancel within D02, a dropped row, a repeated row, two swapped row numbers, and J05 off by a cent. Each stopped the script with nothing written. An unchanged copy ran normally.
  - A second run gave identical files. `ai-scripts/check_rows.py 2026` also passes.
- **What the brief got wrong:** nothing that changed the result. The label in 2019 to 2024 has the same meaning as row 6070's, but is spelled out in 2022 and 2023 (`Contributions From Reserve Funds`).
- **Left out, and why:** nothing.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn:** added to the skill: compare the working file with the workbook row by row; compare each category with the budget book's table, leaving out the rate-supported programs; and when subsidies are short by what reserve draws are over, look for outside money passing through a reserve fund.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
