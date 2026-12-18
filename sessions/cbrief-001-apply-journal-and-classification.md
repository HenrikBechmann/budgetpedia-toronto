---
title: Apply the 2026 journal entries and classifications
status: queued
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

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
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
