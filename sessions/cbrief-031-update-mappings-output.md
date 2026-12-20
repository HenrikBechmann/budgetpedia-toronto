---
title: The update of all years: mappings and output
status: queued
written: 2026-12-20
written_at: 01a82dc
depends_on: pbrief-009 (approved by Henrik 2026-12-20)
---

# cbrief-031: The update of all years: mappings and output

## Brief

**Goal:** the approved mappings and `output/` for 2019 to 2026 carry the three changes decided in [pbrief-009](pbrief-009-plan-update-all-years.md), and the amounts in `output/` are rounded to the cent. Every year's operating surplus stays exactly as published.

This is brief A in pbrief-009, Part 3. It runs **at the same time as [cbrief-030](cbrief-030-update-tools.md)**, which changes only `ai-scripts/check_page.py`. [cbrief-032](cbrief-032-update-spreadsheets.md) and [cbrief-033](cbrief-033-update-pages.md) start when this one is done.

**Inputs**
- pbrief-009: the Report (Part 1, items 1, 2 and 5; "Each year's statement, now and as proposed"; Part 3, brief A) and the Approval section
- `mappings/{2019..2026}.{classification,groups,expected-classification,expected-totals}.proposed.csv`, which Henrik approved as they stand
- The approved `mappings/{year}.*.csv` and `output/{year}.*.csv`
- `scripts/normalize_year.py`, and follow-up 4 in the Review of [cbrief-021](cbrief-021-restate-2022.md) (two small points about the script)
- `notes/known-data-problems.md`

**Approval:** Henrik, 2026-12-20 (pbrief-009, Approval, questions 1, 2, 3 and 6):
- C34 and E17, the Exhibition Place $969,110 pair, out of revenues and Outsourcing in all eight years.
- C35, `Cont - Local Boards` and the programs' `Trans Fr Parking` rows still at D01, as offsets (Recoveries, Offsets line), in all eight years.
- C28, C29 and E14 for 2022 to 2026, including 2022 row 18255 as contribution from current.
- The larger Exhibition Place pair stays as published (nothing to change here; the pages disclose it).
- Rounding `output/` to the cent. `working/` keeps the City's values.

### Part 1: the mapping files

For each year and each of the four files:
1. Copy the `.proposed.csv` over the approved file.
2. Change the status "proposed, pbrief-009 (not approved)" to "approved by Henrik 2026-12-20".
3. Remove the "CHANGED by pbrief-009" prefixes from the reasons. Change no other words. If a reason reads wrongly without its prefix, stop and send the question to the planner.
4. Delete the `.proposed.csv` file.

Then compare each new file with the approved one in git: the only differences must be the proposed rules, the changed expected rows and dollars, and the status. List the count of changed lines for each file and year in the Report.

### Part 2: the script

In `scripts/normalize_year.py`:
- **Round every amount written to `output/` to the cent.** The rounding happens when the file is written, after all checks have run on the unrounded figures. Then check that every total in the written files is the sum of the rounded rows, to the cent, and that each year's balance is exactly 0.00. If rounding moves any total by more than a cent, stop and report it. Add the change and the reason (the City's workbooks store a few amounts with fractions of a billionth, such as 2019 row 9107) to `notes/known-data-problems.md`.
- **The two small points** from cbrief-021's Review, follow-up 4. If either would change a figure, stop and ask the planner.
- **Change nothing else.**

### Part 3: rebuild

Run `normalize_year.py` for 2019 to 2026. Each must pass all its checks.

**Checks**
- **Surplus:** each year's operating surplus equals the published one to the cent: 2019 $1,691,886,611.49 and the others as in `output/{year}.statement.csv` before this brief. Record each year's surplus before and after in the Report.
- **Statement:** each year's lines match the "Proposed" column of pbrief-009's tables, rounded to $0.1M. The changes by year, in $M, from the planner's own scratch run:

  | Year | Revenues and expenses each | Offsets | Outsourcing | Internal charges | Grants and transfers |
  |---|---:|---:|---:|---:|---:|
  | 2019 | −35.244 | −34.275 | −0.969 | | |
  | 2020 | −36.955 | −35.985 | −0.969 | | |
  | 2021 | −30.003 | −29.033 | −0.969 | | |
  | 2022 | −35.124 | −31.934 | −0.969 | +0.003 | −2.224 |
  | 2023 | −33.807 | −32.094 | −0.969 | −0.169 | −0.575 |
  | 2024 | −34.364 | −32.099 | −0.969 | −0.721 | −0.575 |
  | 2025 | −34.782 | −32.982 | −0.969 | −0.256 | −0.575 |
  | 2026 | −36.167 | −34.367 | −0.969 | −0.256 | −0.575 |

  Internal charges to the cent: 2022 +$2,834.52, 2023 −$168,900.15, 2024 −$721,019.00, 2025 and 2026 −$256,080.00.
- **Rows:** the row count of each `normalized-budget.csv` is the same as before. Give the rows and dollars of every rule before and after, by year, as one table. Only the new rules (C34, C35, E17, and C28, C29 and E14 in 2022 to 2026) and the rules whose expected rows and dollars the proposed files changed may differ. Any other difference is a failure.
- **Rounding:** count, by year, the amounts that rounding changed, and the largest change. All should be under half a cent.
- **Untouched:** `working/` and `data/` are unchanged (`git status`).

**Output:** the four mapping files for each year, the 32 `.proposed.csv` files deleted, `scripts/normalize_year.py`, `output/{2019..2026}.*.csv`, `notes/known-data-problems.md`, this brief's Report. Add pbrief-009's five lessons ("What the skill should learn") to `.claude/skills/prepare-budget-year/SKILL.md` as general rules, where they fit. cbrief-032 and cbrief-033 don't edit the skill.

**Out of scope:** `docs/`, `scripts/export_products.py`, `scripts/product_notes.py`, `data/products/`, `ai-scripts/check_page.py` (cbrief-030 has it), `sessions/agenda.md`, `CLAUDE.md`.

**Done when:** all eight years rebuild with every check passing, the Report has the tables above filled in, and the session has committed and pushed the files it changed, by name. Tell the planner when you finish.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(Reviewed with cbrief-030, 032 and 033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
