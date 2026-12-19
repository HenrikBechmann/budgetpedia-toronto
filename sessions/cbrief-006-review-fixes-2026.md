---
title: Apply the cbrief-005 review's fixes, 2026
status: waiting (Henrik's answers on payments in lieu of taxes and per diems)
written: 2026-12-19
written_at: 43e6d84
depends_on: cbrief-005 and its Review
---

# cbrief-006: Apply the cbrief-005 review's fixes, 2026

## Brief

**Goal:** the explanation page discloses the large and unclear items that the review found, the script rejects the wrong journal lines that got through, and the two kinds of property tax are in the same group. The formatted spreadsheet can then be rebuilt once.

**Inputs**
- The Review section of `cbrief-005-statement-second-level-2026.md`
- `mappings/`, `output/` and `scripts/normalize_year.py`, as left by cbrief-005
- `docs/2026-budget-restated.md`, `notes/2026-12-18-statement-second-level.md`, `CLAUDE.md` and `.claude/skills/prepare-budget-year/SKILL.md`

**Approval:** **not given yet.** The sections below assume Henrik says yes to both recommendations. The planner updates them if not, and records the answers here, before this brief runs.

### 1. Payments in lieu of taxes (question 1)

The City budgets two kinds of property tax. `Realty Taxes` ($35.3M, 14 rows) is in Direct service costs. `Pmt In Lieu Of Taxes` ($17.5M, 13 rows) is in Grants and transfers, because the City files it under `Contributions And Transfers`. Move the second next to the first.

Add rule E10 to `mappings/2026.groups.csv`, between E07 and E08. The first match wins, so it must come before E08.

| Rule | adj_type | is_offset | Category | Sub-category | Commitment item | Source row | Group | Rows | Amount |
|---|---|---|---|---|---|---|---|---:|---:|
| E10 | expense | any | Other Expenditures | any | Pmt In Lieu Of Taxes | any | Direct service costs | 13 | 17,532,797.80 |

E08 then covers 245 rows, 2,200,415,155.00, instead of 258 rows, 2,217,947,952.80. Two lines of the statement and the expected totals change, and no others:

| Group | Rows before | Amount before | Rows after | Amount after |
|---|---:|---:|---:|---:|
| Direct service costs | 11,530 | 9,493,910,612.87 | 11,543 | 9,511,443,410.67 |
| Grants and transfers | 262 | 2,337,681,879.79 | 249 | 2,320,149,081.99 |

**Reason to record:** both are taxes on property that the City uses, and nobody receives a grant.

### 2. Shelter and housing per diems (question 2)

Two rows labelled `Welfar Per Diem Cost` stay in Outsourcing: row 14874 ($217,256,533.64, Toronto Shelter and Support Services) and row 4872 ($17,547,681.78, Housing Secretariat). Together they are $234,804,215.42, or 6.5% of the group. No figure changes. On the page, list this as a judgement:

- **For Outsourcing:** the City files them under `Contracted Services`. They look like payments to operators for each person housed, much as child care is paid for.
- **Against:** the label doesn't say who is paid. Hotel rent for the same shelter service (row 14803, $89.2M) is in Grants and transfers, as support for people.
- **If the reader disagrees:** Outsourcing falls to $3,360.1M and Grants and transfers rises to $2,555.0M. Total expenses don't change.

### 3. Script checks (Review, item 3)

Make `scripts/normalize_year.py` stop, with nothing written, when:

- a journal line's activity isn't one the City uses for that program and service, and isn't marked
- a journal line with no source has a source row, or a split names a row that doesn't exist
- an `(added)` label isn't on an approved list. Keep the list in `mappings/`, by entry and line, so that swapping the labels on J04.2 and J04.3 is caught too.
- a status doesn't name Henrik and a date. "Approved by nobody" passes now.

### 4. Explanation page (Review, items 2 and 4)

Recompute each figure from `output/` before using it.

- **Repairs:** $9.1M of the $20.1M is `Pub Transit- Clients`, which looks like transit fares for clients.
- **Revenue with no clear source:** $190.2M in All other revenue is labelled only `Sundry Revenue`, `Contrib - Other` or `Cont-Others` (109 rows, 16.6% of the group). Give it the same prominence as the $616.4M in Outsourcing. Some of these payers are discussed elsewhere on the page, so don't count them as extra.
- **Costs of collecting taxes and earning investment income:** $12.7M of the $17.0M (row 6065) is labelled only `Other Expenses`. Correct the description, and say that it is outside the $616.4M.
- **Rentals:** $27.1M of the $77.3M is one row for the FIFA World Cup (row 675).
- **Smaller points:** "everything else" ($305.7M) is after subtracting the $17.0M. Capital recoveries lower Direct service costs by $327.1M and Outsourcing by $10.4M. Grants and transfers is after a negative row of $29.4M, `Income Credits` (row 12900).
- **Property tax the City may pay itself ($52.9M):** once E10 is in, both kinds are in Direct service costs. Say so.
- **What the script checks:** make the page's claim match the checks in section 3.
- **Review status:** cbrief-005 is now reviewed, here and in `CLAUDE.md`. Say that this brief's changes are not, until they are.

### 5. Notes and skill

- Update the figures and decisions in `notes/2026-12-18-statement-second-level.md`.
- Add to the skill: look for the same kind of cost filed in two categories, and report the unknown share of revenue groups as well as expense groups.

**Output:** the groups file, expected totals, the list of added labels, the script, the rebuilt files in `output/`, the page, the notes, `CLAUDE.md` and the skill.

**Checks**
- E10 was tried on every row of `output/2026.normalized-budget.csv` on 2026-12-19, outside the script, and gave the figures above. Total expenses stay at 15,732,332,416.30 over 16,989 rows.
- Only E10's 13 rows change group. No amount, type, category or offset changes. Revenues, the surplus, the transfers and the balance stay the same.
- A second run gives identical files.
- **Break tests**, in a scratch copy only: each bad input in the Review's table, the "approved by nobody" status, E10 placed after E08, and the list of added labels missing. Each must stop the script with nothing written.

**Out of scope:** the formatted spreadsheet, which the planner session updates after this brief (Henrik, 2026-12-19); other years; any other change to the mappings.

**Done when:** the figures above are in `output/`, every break test stops the script, and every point in section 4 is on the page.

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
