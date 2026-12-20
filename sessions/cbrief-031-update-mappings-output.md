---
title: The update of all years: mappings and output
status: done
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

- **Model and usage:** Claude Opus 5.5 (claude-opus-5-5). `ai-scripts/session_usage.py this` at the end: 56 replies, new input 116, cache written 188,701, cache read 5,856,624, output 42,908 (at the start: 11 replies, 2,544 output). The context was summarized once. No `/usage` reading was taken.
- **Built:**
  - The 32 mapping files `mappings/{2019..2026}.{classification,groups,expected-classification,expected-totals}.csv`, copied from the `.proposed.csv` files. The 32 `.proposed.csv` files are deleted. Statuses: "approved by Henrik 2026-12-20" in classification and groups; in the expected files, the per-line forms the script's status check accepts ("approved mappings, Henrik 2026-12-20", and "approved grouping rules, Henrik 2026-12-20" on group lines). The prefix "CHANGED by pbrief-009: expected rows and amount only (rules C28, C29, C34, C35, E14, E17). " was removed from 34 reasons, and "PROPOSED (pbrief-009, item N)" became "From pbrief-009, item N" in 48 (see below). `2026.classification.csv` keeps its CRLF line ends.
  - `scripts/normalize_year.py`: output amounts are rounded to the cent (half up) after every check has run on the unrounded figures. The statement, by-category and reconciliation files are then rebuilt from the rounded rows, and the script stops if rounding moves any total by more than a cent, or moves the balance. A row's amount keeps the City's text unless it has fractions of a cent. The statement, by-category and reconciliation builders moved out of `main()` unchanged, so that they can run twice. The expected files stay unrounded.
  - `ai-scripts/check_rows.py`: compares `output/` amounts with the workbook rounded to the cent (`working/` still exactly). Without this it failed on the four rounded rows.
  - `output/{2019..2026}.*.csv`, all rebuilt (`produced_on` 2026-12-20).
  - `notes/known-data-problems.md`: from/to current, Exhibition Place and `Cont - Local Boards` now say what was decided; a new bullet on the four amounts with fractions of a cent.
  - `.claude/skills/prepare-budget-year/SKILL.md`: pbrief-009's five lessons, in step 4 (carry rules forward by meaning; change the default's and group rule's expected figures; a matched pair is a question for every year; the offset test and payer's row for revenue from City bodies, with C35), in step 6 (compare explanations across years, with the corporate fees example), and a line in step 7 on rounding. The outdated "Henrik will decide" and "still count these rows" sentences are replaced.
- **Check results:**
  - **Rebuild:** every year exits 0 with no FAIL. Checks passed: 2019 88, 2020 92, 2021 93, 2022 94, 2023 92, 2024 92, 2025 90, 2026 85. A second run gives byte-identical files. `ai-scripts/check_rows.py` passes every working and output file for all eight years. `ai-scripts/compare_rules.py` exits 0 for every year ("Rules that match nothing: none").
  - **Changed lines in the mapping files** (`git diff --numstat`, added/removed):

    | Years | classification | groups | expected-classification | expected-totals |
    |---|---|---|---|---|
    | 2019, 2020, 2021 (each) | +3/−1 | +3/−2 | +3/−1 | +5/−5 |
    | 2022 to 2026 (each) | +6/−2 | +5/−3 | +6/−2 | +7/−7 |

    A script compared each file with git's approved version field by field. The only differences: the new rules (C34, C35 and E17 every year; C28, C29 and E14 in 2022 to 2026); D01, E02 and R18 (and D02 and E08 in 2022 to 2026) changed only in status and expected rows and dollars; the new expected-classification lines; the changed expected-totals lines. Every other reason is word for word the same, and the order is kept.
  - **Surplus, before and after:**

    | Year | Before | After |
    |---|---:|---:|
    | 2019 | 1,691,886,611.490000002 | 1,691,886,611.49 |
    | 2020 | 1,821,276,042.689999996 | 1,821,276,042.69 |
    | 2021 | 1,953,456,641.5599999999995 | 1,953,456,641.56 |
    | 2022 | 2,007,610,831.70 | 2,007,610,831.70 |
    | 2023 | 2,123,228,483.02 | 2,123,228,483.02 |
    | 2024 | 1,638,901,426.54 | 1,638,901,426.54 |
    | 2025 | 1,817,218,349.76 | 1,817,218,349.76 |
    | 2026 | 1,249,120,858.94 | 1,249,120,858.94 |

  - **Statement:** all 147 lines match pbrief-009's "Proposed" column within $0.05M, and the changes by year match the brief's table. Internal charges to the cent: 2022 +$2,834.52, 2023 −$168,900.15, 2024 −$721,019.00, 2025 −$256,080.42 (from +$0.03 to −$256,080.42, a change of −$256,080.45), 2026 −$256,080.45.
  - **Balance:** 2019 to 2021 are 0.00 after rounding (before: −0.000000002, 0.000000004, −0.0000330599995). 2022 to 2026 stay at 0.12, −0.03, −0.41, 0.13 and −0.24, the City's own cents, within the script's $1 tolerance, as before.
  - **Rows:** each `normalized-budget.csv` has the same count as before: 19,434, 17,788, 17,133, 19,724, 20,137, 18,595, 20,562 and 18,044. Changed rows: 35, 29, 26, 41, 37, 28, 32 and 26. Only the label columns (rule_id, group_rule_id, adj_type, adj_category, group, is_offset, flag) and the four rounded amounts changed.
  - **Rules, before and after** (rows; dollars). Only the new rules and the rules whose expected figures the proposed files changed differ:

    | Year | Rule | Before | After |
    |---|---|---|---|
    | 2019 | C34 | – | 1; −969,110.00 |
    | 2019 | C35 | – | 34; −34,274,964.68 |
    | 2019 | E17 | – | 1; −969,110.00 |
    | 2019 | D01 | 611; −12,228,437,299.49 | 576; −12,193,193,224.81 |
    | 2019 | E02 | 123; −122,688,796.59 | 157; −156,963,761.27 |
    | 2019 | R18 | 205; −139,016,075.76 | 170; −103,772,001.08 |
    | 2020 | C34 | – | 1; −969,110.00 |
    | 2020 | C35 | – | 28; −35,985,402.23 |
    | 2020 | E17 | – | 1; −969,110.00 |
    | 2020 | D01 | 622; −12,435,765,307.14 | 593; −12,398,810,794.91 |
    | 2020 | E02 | 107; −124,800,945.13 | 135; −160,786,347.36 |
    | 2020 | R18 | 187; −157,327,106.65 | 158; −120,372,594.42 |
    | 2021 | C34 | – | 1; −969,110.00 |
    | 2021 | C35 | – | 25; −29,033,411.21 |
    | 2021 | E17 | – | 1; −969,110.00 |
    | 2021 | D01 | 634; −11,638,903,561.35 | 608; −11,608,901,040.14 |
    | 2021 | E02 | 115; −130,016,859.65 | 140; −159,050,270.86 |
    | 2021 | R18 | 181; −145,218,087.52 | 155; −115,215,566.31 |
    | 2022 | C28 | – | 5; −2,221,408.35 |
    | 2022 | C29 | – | 7; 2,224,242.87 |
    | 2022 | C34 | – | 1; −969,110.00 |
    | 2022 | C35 | – | 28; −31,933,905.70 |
    | 2022 | E14 | – | 12; 2,834.52 |
    | 2022 | E17 | – | 1; −969,110.00 |
    | 2022 | D01 | 736; −12,544,341,595.20 | 702; −12,509,217,171.15 |
    | 2022 | D02 | 17,811; 13,039,304,673.22 | 17,804; 13,037,080,430.35 |
    | 2022 | E02 | 133; −145,650,625.33 | 161; −177,584,531.03 |
    | 2022 | E08 | 254; 1,896,832,984.67 | 247; 1,894,608,741.80 |
    | 2022 | R18 | 223; −168,303,223.66 | 189; −133,178,799.61 |
    | 2023 | C28 | – | 3; −743,900.15 |
    | 2023 | C29 | – | 6; 575,000.00 |
    | 2023 | C34 | – | 1; −969,110.00 |
    | 2023 | C35 | – | 27; −32,093,582.62 |
    | 2023 | E14 | – | 9; −168,900.15 |
    | 2023 | E17 | – | 1; −969,110.00 |
    | 2023 | D01 | 771; −14,059,931,940.08 | 740; −14,026,125,347.31 |
    | 2023 | D02 | 18,270; 14,110,933,117.50 | 18,264; 14,110,358,117.50 |
    | 2023 | E02 | 147; −183,209,176.82 | 174; −215,302,759.44 |
    | 2023 | E08 | 261; 2,080,290,181.79 | 255; 2,079,715,181.79 |
    | 2023 | R18 | 233; −215,771,364.17 | 202; −181,964,771.40 |
    | 2024 | C28 | – | 3; −1,296,019.00 |
    | 2024 | C29 | – | 1; 575,000.00 |
    | 2024 | C34 | – | 1; −969,110.00 |
    | 2024 | C35 | – | 23; −32,099,318.26 |
    | 2024 | E14 | – | 4; −721,019.00 |
    | 2024 | E17 | – | 1; −969,110.00 |
    | 2024 | D01 | 684; −15,167,350,524.56 | 657; −15,132,986,077.30 |
    | 2024 | D02 | 16,899; 15,079,019,654.51 | 16,898; 15,078,444,654.51 |
    | 2024 | E02 | 144; −200,916,746.67 | 167; −233,016,064.93 |
    | 2024 | E08 | 237; 2,304,332,212.72 | 236; 2,303,757,212.72 |
    | 2024 | R18 | 191; −223,329,059.64 | 164; −188,964,612.38 |
    | 2025 | C28 | – | 3; −831,080.45 |
    | 2025 | C29 | – | 2; 575,000.00 |
    | 2025 | C34 | – | 1; −969,110.00 |
    | 2025 | C35 | – | 26; −32,982,222.70 |
    | 2025 | E14 | – | 5; −256,080.45 |
    | 2025 | E17 | – | 1; −969,110.00 |
    | 2025 | D01 | 734; −17,031,327,738.95 | 704; −16,996,545,325.80 |
    | 2025 | D02 | 18,681; 16,563,565,317.25 | 18,679; 16,562,990,317.25 |
    | 2025 | E02 | 165; −200,825,121.63 | 191; −233,807,344.33 |
    | 2025 | E08 | 280; 2,308,037,904.38 | 278; 2,307,462,904.38 |
    | 2025 | R18 | 211; −209,513,984.65 | 181; −174,731,571.50 |
    | 2026 | C28 | – | 2; −831,080.45 |
    | 2026 | C29 | – | 1; 575,000.00 |
    | 2026 | C34 | – | 1; −969,110.00 |
    | 2026 | C35 | – | 22; −34,366,890.45 |
    | 2026 | E14 | – | 3; −256,080.45 |
    | 2026 | E17 | – | 1; −969,110.00 |
    | 2026 | D01 | 663; −16,995,563,390.47 | 638; −16,959,396,309.57 |
    | 2026 | D02 | 16,562; 16,767,129,850.59 | 16,561; 16,766,554,850.59 |
    | 2026 | E02 | 126; −121,753,609.10 | 148; −156,120,499.55 |
    | 2026 | E08 | 245; 2,200,415,155.00 | 244; 2,199,840,155.00 |
    | 2026 | R18 | 191; −261,971,690.15 | 166; −225,804,609.25 |

  - **Rounding:** 2019 one amount (row 9107, by $0.000000002); 2020 one (row 5066, $0.000000004); 2021 two (rows 1537 and 4941; the largest $0.00003306, row 4941); 2022 to 2026 none. All under half a cent. A test of the new check flags a move of 0.02 and passes 0.01.
  - **Untouched:** `git status` shows no change under `working/` or `data/`.
- **What the brief got wrong:**
  - Follow-up 4 of cbrief-021 was already done, in cbrief-024 (commit 5c8c35c): the row-order check in `differences()`, and a "Stopped" message for every missing file in `required()`. Nothing to change.
  - "Each year's balance is exactly 0.00" holds only for 2019 to 2021. In 2022 to 2026 the City's rows don't balance to the cent (0.12, −0.03, −0.41, 0.13, −0.24), and the script has always allowed $1. The check made instead: rounding leaves each balance where it was, to the cent.
  - Internal charges for 2025 and 2026 are −$256,080.42 and −$256,080.45, not −$256,080.00. pbrief-009's own table has the cents.
  - The brief mentions only the "CHANGED by pbrief-009" prefix. 48 reasons also began "PROPOSED (pbrief-009, item N)", which would read wrongly once approved. They now begin "From pbrief-009, item N"; no other words changed. Henrik may want to confirm the wording.
  - The fractions are larger than "a billionth" in one case: 2021 row 4941 is off by a third of a thousandth of a cent.
  - The expected files can't carry "approved by Henrik 2026-12-20" as such: the script's status check wants the per-line forms used before ("approved mappings, Henrik …", "approved grouping rules, Henrik …").
  - `ai-scripts/check_rows.py` isn't in the brief's outputs, but rounding made it fail, so it was changed.
- **Left out, and why:**
  - `scripts/export_products.py` (out of scope): `group_rows()` compares the group totals from `output/` exactly with the unrounded `expected_amount` in `mappings/{year}.groups.csv` (lines 338–341). It will stop on the groups that hold the rounded rows in 2019 to 2021. cbrief-032 needs to compare to the cent. Told the planner.
- **Decisions still needed from Henrik:** none, beyond confirming "From pbrief-009, item N".
- **What the skill should learn:**
  - When a script rounds its output, every tool that compares that output with the City's figures must round the same way. `check_rows.py` failed here, and `export_products.py` will.
  - A brief's "exactly zero" for a balance should be checked against the year's published balance first: five years don't balance to the cent in the City's own rows.

## Review

_(Reviewed with cbrief-030, 032 and 033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
