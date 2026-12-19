---
title: Apply the cbrief-006 review's fixes, 2026
status: queued
written: 2026-12-19
written_at: 00cd39b
depends_on: cbrief-006 and its Review
---

# cbrief-007: Apply the cbrief-006 review's fixes, 2026

## Brief

**Goal:** the explanation page discloses the large negative amounts and the newer shelter evidence, and the script rejects the five wrong inputs that still get through. No figure, group or total changes.

**Inputs**
- The Review section of `cbrief-006-review-fixes-2026.md`
- `mappings/`, `output/` and `scripts/normalize_year.py`, as left by cbrief-006
- `docs/2026-budget-restated.md`, `notes/2026-12-18-statement-second-level.md`, `CLAUDE.md` and `.claude/skills/prepare-budget-year/SKILL.md`
- The City's 2024 and 2025 financial reports, in `data/financial reports/`

**Approval:** Henrik, 2026-12-19, in the planner session: "yes, write the brief for the five fixes". The five are the ones in the cbrief-006 Review, which the planner had just listed. This covers the reason and source text of rule E07 (section 1) and the longer list of approved labels (section 3). That list only records labels that Henrik approved with the journal entries on 2026-12-18. No other mapping change is approved.

### 1. Newer evidence on shelter contracts (Review, item 1)

The page and rule E07 cite the list of commitments in the 2023 financial report. Two later reports have the same kind of list. The planner checked both pages.

| Report | Non-profit shelter contracts | Short-term hotel rooms |
|---|---|---|
| 2023 (PDF p. 70) | $91M | $47M |
| 2024 (`2024.9515-2024-City-of-Toronto-Financial-Report.pdf`, PDF p. 73) | $104M | not listed |
| 2025 (`2025.8df0-2025-CoT-Annual-Financial-Report.pdf`, PDF p. 71) | $133M, of which $106M is due in 2026 | not listed |

On the page, in the section on hotel rent and per diems:

- **Per diems:** lead with the 2025 figure, because it covers 2026. Keep saying that the list doesn't mention per diems, so the link is our inference.
- **Hotel rent:** say that the 2024 and 2025 lists don't have the hotel line, that they don't say why, and that the 2026 budget still has $89.2M for hotel rent. Put this with the case against.
- **Sources:** add the 2024 report, and say what the 2025 report is now also used for.

Update E07's reason and source to match. Leave its rule, group, counts and status as they are.

### 2. Large negative amounts (Review, item 2)

Seven labels have negative rows among the expenses that aren't offsets. They come to −$550,581,715.72. The page gives three of the five large ones:

| Group | Label | Rows | Amount | On the page now |
|---|---|---:|---:|---|
| Direct service costs | `Contra-Cap-S&B` | 142 | −327,095,062.89 | Yes |
| Direct service costs | `Vacancy Adjustments` | 195 | −169,773,344.16 | **No** |
| Grants and transfers | `Income Credits` | 1 | −29,365,018.63 | Yes |
| Direct service costs | `Full Time Reg Py Sap` (row 6029) | 1 | −13,783,800.00 | **No** |
| Outsourcing | `Contra-Cap-Othr` | 25 | −10,425,466.09 | Yes |
| Direct service costs | `Misc Materials` | 1 | −139,023.00 | Too small to list |
| Direct service costs | `Benefits To Be Dist` | 26 | −0.95 | Too small to list |

- **Vacancy adjustments:** disclose them where the page describes direct service costs. They are 195 rows in 32 programs, all negative, filed under `Salaries`. They lower salaries from $6,390.6M to $6,220.8M, or by 2.7%. They look like the savings the City expects from unfilled jobs. That is our reading of the label, unless the budget book says so. Search it, and cite the page if it does.
- **Row 6029:** the planner found this one while checking the Review. It is in Non-Program Expenditures, under Corporate Accounts. Its label is an ordinary one for regular pay and doesn't explain a negative amount. Give the amount and say that the file doesn't explain it. Look for it in the budget book's table of corporate expenditures (PDF p. 265) first.

### 3. Script checks (Review, item 3)

Make `scripts/normalize_year.py` stop, with nothing written, when:

- **any journal line has a `kind` other than `split` or `balancing`,** or the lines of an entry don't share one. Only the first line is checked now, which also lets a false source row through.
- **a label on a balancing line differs from the approved list,** in either direction. These lines have no City row to be compared with, so J01 can be given the City's salary labels today. Extend `mappings/2026.added-labels.csv` to list every service, activity, category, sub-category and commitment item on a balancing line, marked or not. That adds 17 rows to the six it has: five each for J01.1, J02.1 and J03.2, and two for J03.1. Their status is "approved by Henrik 2026-12-18". On split lines, the list still covers only `(added)` labels.
- **a status isn't in one of the forms that the mappings use,** or any date in it is impossible or in the future. The forms are "approved by", "approved mappings,", "approved grouping rules," and "approved as a subtotal of the two lines above,", each followed directly by "Henrik" and a date, with an optional second date. Today "approved, but not by Henrik 2026-12-18" passes.

Every status in the current mappings already meets the last check (tested 2026-12-19, not yet in the script).

Update what the page, `CLAUDE.md` and the skill say about `added-labels.csv`, and the page's list of what stops the script.

### 4. Rent in two groups (Review, item 4)

Add a short note beside the one on rentals. `Rental-Oper. Costs` ($8.0M, 52 rows) is in Outsourcing, because the City files it under `Contracted Services`. The other rentals ($77.3M) are in Direct service costs. No group changes.

### 5. Review status (Review, item 5)

The page ("Who has checked it") and `CLAUDE.md` (Status) say that cbrief-006 hasn't been reviewed. It has been, as the fifth review. Say what it found. Then say that this brief's changes haven't been reviewed, until they are.

### 6. Skill and notes

Add these general rules to the skill:

- List every negative label among the expenses, with its dollars, and disclose the large ones together. Don't wait to come across them one at a time.
- When citing a financial report for evidence, check the later reports too. Say if the item has disappeared from them.
- The forms a status may take, from section 3.

Add the newer evidence to `notes/2026-12-18-statement-second-level.md`.

**Output:** the page, the script, the list of approved labels, E07's text, `CLAUDE.md`, the skill and the notes. `output/` shouldn't change.

**Checks**
- Recompute every figure from `output/` before putting it on the page, and read the PDF pages cited.
- The script runs, and `output/` is identical to before, byte for byte. It doesn't use the grouping rules' reason text or the list of labels. If it does change, stop and find out why.
- **Break tests**, in a scratch copy only. Each must stop the script with nothing written:
  - the Review's five inputs: J03.2 with an unknown `kind` and source row 99999; J04.3 with an unknown `kind`; J01 with the City's salary labels; and the two statuses, "approved, but not by Henrik 2026-12-18" and "approved by Henrik 2099-01-01"
  - an entry with one `split` line and one `balancing` line
  - a future second date, as in "approved by Henrik 2026-12-18 and 2099-01-01"
  - one of the 17 new rows missing from the list

**Out of scope:** the formatted spreadsheet and its Drive copy, which the planner session updates after this brief; the 2025 test; other years; any other mapping change.

**Done when:** every break test stops the script, `output/` is unchanged, and every point in sections 1, 2, 4 and 5 is on the page.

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
