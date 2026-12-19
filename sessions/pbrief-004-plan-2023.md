---
title: Build the rule comparison tool, then propose the 2023 mappings
status: queued
written: 2026-12-19
depends_on: none. Can run at the same time as cbrief-015 and cbrief-016
---

# pbrief-004: Build the rule comparison tool, then propose the 2023 mappings

## Brief

**Goal:** proposed mappings for 2023, ready for Henrik to approve, and a small kept tool that compares a year's rules with an approved year's. This is also the skill's first test on a year whose labels are written differently, so record where it falls short.

Henrik asked for this brief on 2026-12-19. No 2023 mapping has been approved.

**Run it in a fresh session,** one that hasn't worked on 2024, 2025 or 2026. Do Part 1 first. In Part 2, follow the skill as written, steps 1 to 7. Where it doesn't fit 2023, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method. cbrief-016 may add two lessons to it while this runs. Read it once at the start, and don't edit it.
- The approved 2024, 2025 and 2026 files in `mappings/`, as models for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2023 rows before reusing it.
- The Approval sections of `pbrief-002-test-skill-on-2025.md` and `pbrief-003-plan-2024.md`, for decisions that may apply again.
- `working/2023.operating-budget.csv` and the City's 2023 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2023 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of pbrief-002 and pbrief-003, `docs/`, and the other files in `notes/`. They would hide gaps in the skill. `CLAUDE.md` loads by itself. In the Report, list what you took from it, or from the leads below, that the skill alone wouldn't have told you.

### Part 1: the comparison tool

Two planning sessions each wrote a throwaway version of this. Write one to keep, in `ai-scripts/`, with a row in `ai-scripts/README.md`.

- **What it prints:** for each rule in one year's classification and groups files (proposed or approved), the rows and dollars it matches, beside the same rule's rows and dollars in an approved year.
- **What it flags:** rules that match nothing, and rules that moved by more than 25% and $5 million.
- **Labels:** it lists labels that are in one year and not the other, with their dollars, and can take a table of label pairs (see Part 2).
- **It only reads.** It writes nothing in the repository, and it uses the same matching as `scripts/normalize_year.py`, so that the two can't disagree.
- **Proof:** run it on 2024, 2025 and 2026. It must reproduce every rule's `expected_rows` and `expected_amount` in the approved files. Then change one rule in a scratch copy, and show that the tool reports the difference.

### Part 2: 2023

**Start with the labels.** The City wrote most commitment item labels differently in 2022 and 2023. For example, 2023 has "Provincial Grants & Subsidies" and "Contrib From Dev Chg Reserve Funds", where 2024 has "Prov Grants/Subs" and "Cont Frm Dev Chg Rf". Only 193 of the 688 labels in 2023 are also in 2024, and only 16 of the 64 that the 2024 rules name. A rule copied from 2024 can therefore match nothing without an error.

| Year | Labels | Also in the next year | Also in 2024 |
|---|---:|---:|---:|
| 2019 | 709 | 668 | 655 |
| 2020 | 681 | 672 | 661 |
| 2021 | 679 | 195 | 658 |
| 2022 | 690 | 682 | 193 |
| 2023 | 688 | 193 | 193 |
| 2024 | 673 | 673 | – |

So 2022 and 2023 are the odd years, and 2019 to 2021 are written like 2024. Propose a table that pairs the labels, `mappings/label-pairs.2022-2023.proposed.csv`, with the 2022/2023 label, the label in the other years, the reason, the source, and how sure the pair is.

- **Cover first** the labels that the approved rules name, then the largest of the rest. Say how many labels and how many dollars are left unpaired. Don't guess in order to finish the list.
- **Don't pair on spelling alone.** Compare the program, service, sub-category and amounts on both sides. Two labels can look alike and differ in scope: "Motel/Hotel Rental Charges" is $21.4M in 2023, and "Motel/Hotel Rent Chg" is $31.0M in 2024.
- **The pairs help to find rows.** The 2023 rules still name the City's 2023 labels, exactly as the file has them.
- Each pair is a judgement, so Henrik approves the table. Later it also serves 2022 and the combined table.

**Other leads.** The planner looked at these briefly. They are leads, not findings. Check each one. The skill should lead you to most of them by itself. If it doesn't, say so in the Report.

- **Size and balance:** 20,127 rows, expenses of $15,431.1M and revenues of $16,468.0M. The gap is −$1,036,817,808.94: Toronto Water −$999,369,969.32, Solid Waste −$12,004,002.04, Toronto Parking Authority −$25,443,837.55, and 3 cents in everything else. It matches Council's decision (2023.MPB4.1, PDF p. 5) and the budget book (PDF p. 99). About 170 rows have stray spaces in a label.
- **Budget book:** totals on PDF p. 8, with the special levies left out; the main table on p. 99; the tables of expenditures and revenues on pp. 101 and 103. Look at images of these pages, because their columns don't come out in order as text.
- **Row 5794, `Provincial Grants & Subsidies` in Non-Program Revenues, −$932.8M.** This is the largest open question. It may be provincial COVID-19 support. Compare it with the book's COVID-19 Recoveries line and the agenda items. Say what the files show, and keep it apart from the inference.
- **Row 5780, a reserve fund draw of $92.5M** in Non-Program Revenues. In 2024 the similar row held $91.6M of provincial gas tax, and a remainder.
- **Row 5754, a reserve fund draw of $173.5M** in Non-Program Expenditures.
- **Row 5725, $135.6M of salaries** in Non-Program Expenditures. That is unusual there.
- **Rows 5756, 5759, 5760 and 5761:** revenue inside Non-Program Expenditures (fees $7.5M, Other Recoveries $24.8M, sundry $5.9M, tax levy $6.8M). Look at each one by itself.
- **Debt:** row 220 is $833.2M. The 2023 financial report (PDF p. 40) shows $523M of long-term debt repaid in 2023 and $465M in 2022. Look for its conversion of the approved budget, which the skill prefers.
- **Capital & Corporate Financing:** `Contribution To Capital` is $343.7M (row 218). Its category is $345.5M for the whole file, and only $1.8M in 2024. 2024 has a large contribution to reserve funds that 2023 lacks, so the City may have changed the route.
- **Capital recoveries:** −$229.8M under `Transfers From Capital`, listed as revenue.
- **Development charges:** 7 rows, −$80.3M. No label names the Planning Act.
- **Parking Authority dividend:** row 5800 is −$16.5M, less than the Authority's surplus. The label `Transfers From Parking Auth` is also in City Clerk's, Corporate Real Estate, Economic Development, Legal and Transportation (rows 692, 1840, 3040, 5082 and 20037). Those may be something else.
- **Row 15158, `Income Credits`, −$44.0M,** in Toronto Employment & Social Services: the only negative expense over $3M outside the recoveries between divisions. 2023 has no large vacancy adjustment like 2024's.
- **`Contribution From/To Current`:** rows 5057, 5067 and 15967, all small.

**Known limits**
- **The 56 budget notes for 2023 are staff's recommended budget,** not what Council approved. Use Council's decisions (2023.MPB4.1, CC4.1 and CC4.2) for the approved figures.
- `scripts/export_summaries.py` hasn't been tried on 2023. You can try it in a scratch copy. If it stops, read the tables from the PDF, and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.

**Questions for Henrik:** none before starting. Bring them together at step 7, each with a recommendation, with row 5794 and the label pairs first. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start, after Part 1 and at the end. Compare Part 2 with the pbrief-003 run. Let scripts process the rows and print summaries.

**Deliverable**
- The tool in `ai-scripts/`, with its row in `ai-scripts/README.md`.
- `mappings/label-pairs.2022-2023.proposed.csv`
- `mappings/2023.journal-entries.proposed.csv`
- `mappings/2023.classification.proposed.csv`
- `mappings/2023.groups.proposed.csv`
- The Report below, with:
  - the tool's proof on the three approved years
  - the label pairs: how many, their dollars, how sure, and what is left
  - row 5794: the evidence, the choices and the recommendation
  - the short statement for 2023, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2024 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill, `scripts/`, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The approved mappings. If 2023 shows that one of them may be wrong, report it.
- The approved, expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2022 mappings. Use 2022 only to compare.
- Downloading documents. If one is needed, say which and ask first. Nothing is to be requested from the City.

**Done when**
- The tool reproduces the approved years' expected rows and amounts.
- Every 2023 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed pair, entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2023 mappings.

## Approval

_(Henrik's decisions, with the date)_

## Report

_(added by the session that runs this brief)_
