---
title: Apply the 2026 journal entries and classifications
status: done
written: 2026-12-18
written_at: 93be5f7
depends_on: pbrief-001
---

# cbrief-001: Apply the 2026 journal entries and classifications

Written by the session that ran pbrief-001.

## Brief

**Goal:** a script that applies one year's approved journal entries and classifications to its working CSV, and writes a normalized budget file plus a short statement.

**Inputs**
- `working/2026.operating-budget.csv`
- `mappings/2026.journal-entries.csv` and `mappings/2026.classification.csv`. Never run on a `.proposed.csv` file.
- `.claude/skills/prepare-budget-year/SKILL.md` for the method and checks

**Approval:** Henrik, 2026-12-18. See Approval in pbrief-001.

**Output**
- `scripts/normalize_year.py`, taking the year as an argument, with no year-specific decisions in the code.
- `output/2026.normalized-budget.csv`: every working column unchanged, then `row_kind` (`published` or `journal`), `entry_id`, `rule_id`, `adj_type`, `adj_category`, `is_offset`, `flag`. Journal rows follow the published rows.
- `output/2026.statement.csv`: revenues, expenses, operating surplus, each kind of internal transfer, and the balance, in the City's signs.

**Checks.** The script stops with an error, and writes nothing, if any of these fail:
- 18,034 published rows in and out, with every original column identical and a total of −1,179,002,313.35.
- Every row matches exactly one rule (first match wins), and each rule's row count and total equal `expected_rows` and `expected_amount`.
- Entry J04 sums to exactly zero. J01 to J03 sum to 1,179,002,313.11.
- Water, Waste and Parking each sum to exactly zero afterwards.
- The final total is within $1 of zero (expected: −0.24).
- Use decimal arithmetic, not floating point.

**Out of scope:** other years, program name mapping, parking tags, the dashboard.

**Done when:** both output files exist, all checks pass with their numbers in the Report, and a second run gives identical files.

## Report

- **Model and usage:** Opus 5.5. No `/usage` reading taken.
- **Built:** `scripts/normalize_year.py`, and in `output/`: `2026.normalized-budget.csv` (18,041 rows), `2026.statement.csv` and `2026.reconciliation.csv`. Also `docs/2026-budget-restated.md`, a plain-language explanation for outside readers.
- **Check results:**
  - 18,034 of 18,034 published rows classified; total unchanged at −1,179,002,313.35.
  - Every rule matches its expected rows and dollars. J01 to J03 add 1,179,002,313.11. J04 sums to 0.00.
  - Water, Waste and Parking each sum to 0.00. Final balance −0.24.
  - Revenues −16,895,644,318.40; expenses 15,793,084,520.02; net transfers 1,102,559,798.14.
  - A second run gave identical files.
  - Separate code read the original workbook: no missing or changed rows, and the same three totals to the cent.
  - Four break tests (changed amount, dropped row, unapproved entry, principal off by $1) each stopped the script with nothing written.
- **What the brief got wrong:** nothing that changed the result. Rule C13 (tax write-offs) was approved and added just before the run.
- **Added beyond the brief:** the reconciliation file, the explanation page, and an `entry_line` column, because J03 and J04 have more than one line.
- **Added at Henrik's request after the run:** a `produced_on` date as the last column of each output file. It changes only when the contents change.
- **Left out, and why:** nothing.
- **Decisions still needed from Henrik:** none to finish this brief. The uncertain items are listed under "Weak points" in the explanation page.
- **What the skill should learn:** compare the workbook's total revenues with the budget book's gross total plus the special levies it excludes. In 2026 they agree to the thousand. Added to the skill, along with writing the explanation page.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
