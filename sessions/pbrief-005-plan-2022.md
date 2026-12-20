---
title: Propose the 2022 mappings
status: queued
written: 2026-12-20
depends_on: none
---

# pbrief-005: Propose the 2022 mappings

## Brief

**Goal:** proposed mappings for 2022, ready for Henrik to approve. Before that, two small jobs left from 2026-12-19: four lessons for the skill, and a check of what the planner changed after the last review.

No 2022 mapping has been approved, except the label pairs, which Henrik approved on 2026-12-19 for both 2022 and 2023.

**Run it in a fresh session.** Do Part 1 first. In Part 2, follow the skill as written, steps 1 to 7. Where it doesn't fit 2022, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2023 files in `mappings/`, as the model, and `mappings/label-pairs.2022-2023.csv`. The 2023 rules are a starting point, not an answer. Test each one against the 2022 rows before reusing it. The 2024 to 2026 files are there if a case didn't arise in 2023.
- The Approval sections of `pbrief-002-test-skill-on-2025.md`, `pbrief-003-plan-2024.md` and `pbrief-004-plan-2023.md`, for decisions that may apply again.
- `working/2022.operating-budget.csv` and the City's 2022 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2022 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

**For Part 2, don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of the earlier pbriefs, `docs/`, and the other files in `notes/`. They would hide gaps in the skill. Part 1 needs the 2025 page and the cbrief-020 Review, and that's fine.

### Part 1: two jobs left from 2026-12-19

**Add these four lessons to the skill,** each in the step where it belongs, as briefly as the text around it. They come from cbrief-020 and its review:
- Read the programs' own budget notes before saying that expected money was or wasn't committed. The total can be uncertain while part of it is promised.
- When a filter lists several labels, check that each one matches something.
- After changing a note in a spreadsheet, look at the page image again. The last word can disappear.
- When a program's total differs from its budget notes, compare every category on both sides before looking for an error. An equal difference in revenues and expenses means that the two sources cover different things, and the net budget won't show it.

**Check commit `0aa5a99`.** The planner made these changes after the cbrief-020 review, so nobody has reviewed them:
- `scripts/export_products.py`: clearer messages when a year's extra revenue line is set up wrongly, and a rounded total for "Internal charges". Test both in a scratch copy. Don't rebuild anything in `data/products/`.
- `docs/2025-budget-restated.md`: the new note on Exhibition Place's $2.5M. Check its figures against the 2026 budget notes (PDF pp. 8 and 17) and the 2025 rows.

Report what you find, and fix nothing there.

### Part 2: 2022

The planner looked at these briefly on 2026-12-20. They are leads, not findings, except where a match is stated. Check each one, and say in the Report which ones the skill wouldn't have led you to.

**Size, balance and totals**
- 19,714 rows, expenses of $14,225.1M and revenues of $15,228.4M. 167 rows have stray spaces in a label.
- The gap is −$1,003,351,699.34: Toronto Water −$975,792,798.53, Solid Waste −$13,157,459.61, Toronto Parking Authority −$14,401,441.32. The budget book has the same three amounts, in thousands (PDF p. 99).
- The book's total is 14,985,849 thousand (PDF p. 8). Add the special levies (40,699 + 192,889, p. 99) and the Toronto Atmospheric Fund (8,975, row 19278), and it equals the workbook's revenues to the thousand. This is the same explanation as for 2023.
- The main table is on PDF p. 99, and the tables of expenditures and revenues are on pp. 101 and 103. Look at images of these pages. Their columns don't come out in order as text, and they include other years' columns.

**Labels.** Only 8 of the 690 commitment items aren't in 2023, with $25,000 between them. So the 2023 rules can be tried directly: `compare_rules.py 2022 2023 --borrow`. That run left out 7 rules that name a 2023 row (C23, C12, C18, C22, E12, R22 and R01). Find each one's 2022 row.

**Corporate rows**

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 18719 | `Provincial Grants & Subsidies`, Non-Program Revenues | −$1,399.1M | Equals the book's COVID-19 Recoveries, 1,399,071 thousand (p. 99). The year-end variance report says that $1.4 billion was budgeted from both governments and $850.3M was received (PDF p. 1), and splits the $1,399.1M by service (p. 2). In 2023 the similar row became "Expected COVID-19 support", on its own line (C23, R22) |
| 18705 | Reserve fund draw, Non-Program Revenues | −$92.3M | The book has $91.6M of gas tax (p. 99). See J05 in 2023 |
| 18726 | `Transfers From Parking Auth`, Non-Program Revenues | −$7,079,990.12 | The book's Parking Authority Revenues line is 7,080 thousand. It is less than the Authority's surplus. The same label is in five other programs (rows 18296, 18405, 18487, 18660, 19640), which 2023 left as published |
| 18723 | `Tax Levy`, Non-Program Revenues | −$10.7M | In 2023 the similar row was mostly the Vacant Home Tax (R01) |
| 18715 | Land transfer tax | −$944,020,547.41 | The same to the cent as in 2023. The book shows only 725,023 thousand. Rows 5187 ($68.0M to reserves) and 5190 ($150.0M of administration charges) may explain most of the $219.0M difference |
| 18696, 18697 | Reserve draws, Non-Program Expenditures | −$167.4M, −$12.8M | What they pay for isn't known |
| 18698 to 18702 | Revenue inside Non-Program Expenditures | −$5.8M, −$1.5M, −$2.4M, −$10.0M, −$6.8M | Fees, fines, Other Recoveries, sundry and Tax Levy. Look at each one by itself |
| 5159 | Salaries, Non-Program Expenditures | $177.3M | Unusual there, as in 2023 ($135.6M) |

**Debt**
- Row 203 is $730,121,230.35. The City's 2022 report takes $439M of principal out of the approved budget (PDF p. 79), which is 60%, and leaves 40% for interest. Compare that with the $465M repaid in the year (PDF p. 50) and the $523M scheduled for 2022 a year earlier (2021 report, PDF p. 26).
- Economic Development & Culture also has `Debt Charges - Principal`, $137,500 (row 2088).

**Other rows**
- **Development charges:** 5 rows, −$65.7M. **Planning Act:** 13 rows, −$1.6M, of which $1.3M is in Non-Program Expenditures (row 18695). Neither has been checked for 2022.
- **`Contrib - Other`:** row 19277 is −$5.5M at the Toronto and Region Conservation Authority (C18 in 2023). Row 19668 is −$32.1M in Transportation Services.
- **Shelter property rent:** row 9651, $89.7M, beside $29.0M of `Motel/Hotel Rental Charges` (row 9599). See E12 in 2023. Row 14961 is $5.6M in Public Health.
- **Row 13610, `Income Credits`, −$44.0M,** in Toronto Employment & Social Services, the same amount as in 2023.
- **`Contribution From/To Current`:** 12 rows. They net to $2,834.52, but the known-problems file lists fewer. Say whether zero rows explain the difference.
- **Exhibition Place pairs:** $3,801,300 (rows 18543 and 3313) and $969,110 (rows 18548 and 3331). Leave them as published, and disclose them, as in the other years.
- **Large moves from 2023 to explain:** federal support ($287.6M, from $915.5M), recoveries (C07), the special taxes (C13 and C14) and interest on E03 before the debt split.

**Missing documents.** There are no 2022 budget notes in `data/`. For 2023, three kinds settled most of the open corporate rows: the staff report's appendix on corporate reserve draws, the reserve forecast, and the note on parking tags. Find the 2022 versions on the City's site. Look on the Budget Committee's pages and the Executive Committee's, not only Council's. Also look for the budget notes of the programs with large unexplained rows. List each address and what it settles. **Henrik has agreed to the download (2026-12-20).** Save them in `data/budget notes/`, named like the 2023 files there, with the number from the toronto.ca address. Confirm from its first page that each one is for 2022, and say whether it describes the proposed or the approved budget. Then rebuild `data/MANIFEST.sha256` with the command in `CLAUDE.md`, and check that only new lines were added. Use only public pages, and don't ask the City for anything. If a document can't be found, say where you looked.

**Known limits**
- `scripts/export_summaries.py` hasn't been tried on 2022. Try it in a scratch copy if it helps. If it stops, read the tables from the PDF, and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.

**Questions for Henrik:** bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. Compare with the pbrief-004 run (25 minutes of working time, 44 replies, about 99,000 output tokens). Let scripts process the rows and print summaries.

**Deliverable**
- The skill, with the four lessons.
- The 2022 documents in `data/budget notes/`, and the updated `data/MANIFEST.sha256`.
- `mappings/2022.journal-entries.proposed.csv`
- `mappings/2022.classification.proposed.csv`
- `mappings/2022.groups.proposed.csv`
- The Report below, with:
  - the result of the Part 1 check
  - the short statement for 2022, in $ millions, marked as proposed, beside 2023's
  - every check from step 6, with its numbers, including any that fail
  - each 2023 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the documents found, with addresses and what each one settled, and any not found
  - the open questions, each with a recommendation
  - what the skill should learn

**Out of scope**
- Editing `scripts/`, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`. The one exception is saving the 2022 documents and their checksums.
- The approved mappings. If 2022 shows that one of them may be wrong, report it.
- The expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2021 mappings. Use 2021 only to compare.

**Done when**
- Every 2022 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, a coding brief applies the 2022 mappings and corrects the skill.

## Approval

**Downloading the missing 2022 documents: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session. It covers the reserve draws list, the reserve forecast, the parking tags note, and the budget notes of programs with large unexplained rows, from the City's public website.

_(Henrik's decisions on the proposed mappings, with the date)_

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
