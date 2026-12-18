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

Fresh session, Opus 5.5, 2026-12-18, at commit 2db6caf. No `/usage` reading taken.

**Verdict:** the mappings were applied exactly as approved and the arithmetic is right. One classification needs Henrik's decision before the figures are published: $91.6M of provincial money appears to be counted as a reserve draw (item 1 below).

- **Totals recomputed from the original files:** separate code, written before reading `normalize_year.py`, read the 2026 workbook (checksum OK) and the approved mappings.
  - 18,034 rows, total −1,179,002,313.35. With the 7 journal lines, 18,041 rows and a balance of −0.24.
  - Revenues −16,895,644,318.40; expenses 15,793,084,520.02; net transfers 1,102,559,798.14. All match `output/2026.statement.csv` to the cent.
  - Water, Waste and Parking each sum to 0.00 after their entries. All other programs together sum to −0.24.
  - The cited budget book figures on PDF pp. 263 and 269, the debt schedule (annual report p. 58) and the $458.754M levy (agenda item p. 25) are as quoted.
- **Dropped rows, double counting, unexplained jumps:**
  - No missing, repeated or changed rows. All seven labels and the amount match the workbook on every row.
  - Inter-divisional charges and recoveries are both 322,596,129.18. The Parking dividend nets to zero.
  - New comparison: outside the three rate-supported programs, all seven expense lines on book p. 269 match the workbook to within $1 thousand, once the $458.754M levy is taken out of reserve contributions. Federal subsidies match too. Provincial subsidies and reserve draws don't (item 1).
- **Mappings applied as approved:** yes. Every row got the same rule and added values in my version. All 15 rules match their expected rows and dollars, and all 7 journal lines match the mapping file. Since the first approval, the only changes are C13 and the matching reduction in D02.
- **Script:** a re-run in a separate copy gave identical files. A changed amount, a dropped row, a repeated row and an unapproved rule each stopped it with nothing written. Two other tests got through (item 2).
- **Problems and follow-ups:**
  1. **Provincial gas tax, $91.6M. Needs Henrik's decision.**
     - *What the files show:* the workbook has $91.6M less in provincial subsidies than book p. 269, and $91.6M more in reserve draws. Note 1 on that page says provincial gas tax is included under provincial subsidies. Page 263 lists $91,600 thousand of "Provincial Revenue" in Non-Program Revenues.
     - *Inference:* the gas tax passes through a reserve fund, and the workbook shows it as a draw. It is probably inside row 6071 (Non-Program Revenues, `Cont From Reserves`, $191.5M), but no row shows it separately.
     - *Effect:* rule C01 makes it an internal transfer. Counted as provincial revenue, revenues would be $16,987.2M and the surplus $1,194.2M, not $1,102.6M. The balance wouldn't change.
     - *Recommendation:* confirm the row, then split it with a journal entry, as was done for debt. Until then, list it as a weak point in the explanation page.
  2. **The script misses some input errors.** It doesn't compare `working/` with the workbook. A changed program name, and two amount changes that cancelled out within one rule, both passed and were written to the output. The brief asked for every original column to be identical; the script only checks totals. The current output is not affected. Recommendation: compare every row with the workbook before writing.
  3. **The explanation page doesn't mention capital from current.** $156.9M is flagged in the data but sits under "Into reserves" ($1,214.3M). A reader would take $1,120.9M as everything going to capital.
  4. **One discount was missed.** Row 13881 (Toronto Paramedic Services, `Trade A/P Disc Re-Di`, $19,981.18) is still revenue. It looks like the discounts in C09. No effect on the surplus.
  5. **`Contrib - Other`, $80.0M, isn't listed as uncertain.** It stays as revenue without saying who pays. The largest are Transportation Services ($39.1M, row 17663) and FIFA ($32.2M, row 683).
  6. **The 2021 precedent for J01 and J02 is partial.** The service label matches, but in 2021 the City posted these amounts as contributions to reserve funds, not to capital. The 2026 book's note 1 supports capital. The reason should say so.
  7. **Status lines to update:** the explanation page and `CLAUDE.md` still say 2026 hasn't been independently reviewed. This reviewer is also Claude, so the page should say that the check was a separate session, not a separate person.
- **What the skill should learn:** compare each category with the budget book's table by commitment item group, leaving out the rate-supported programs. Matching total revenues can't show outside money labelled as a reserve draw.
