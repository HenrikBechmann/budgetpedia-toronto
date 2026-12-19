---
title: Propose the 2024 mappings, starting with row 5218
status: queued
written: 2026-12-19
depends_on: none. Can run at the same time as cbrief-010
---

# pbrief-003: Propose the 2024 mappings, starting with row 5218

## Brief

**Goal:** proposed mappings for 2024, ready for Henrik to approve. It is also the first test of the skill since it was corrected from the 2025 test, so record where it still falls short.

Henrik asked for this brief on 2026-12-19. No 2024 mapping has been approved.

**Run it in a fresh session,** one that hasn't worked on 2025 or 2026. Follow the skill as written, steps 1 to 7. Where it doesn't fit 2024, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2025 and 2026 files in `mappings/`, as models for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2024 rows before reusing it.
- The Approval section of `pbrief-002-test-skill-on-2025.md`, for decisions that may apply again.
- `working/2024.operating-budget.csv` and the City's 2024 workbook. Other years' working files, where the skill compares years.
- The PDFs in `data/`, for 2024 and for any other year the skill names.
- `ai-scripts/`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of pbrief-002, `notes/` and `docs/`. They would hide gaps in the skill. `CLAUDE.md` loads by itself. In the Report, list what you took from it, or from the leads below, that the skill alone wouldn't have told you.

### Start with row 5218

Non-Program Revenues, Other Revenue, "Other Recoveries": **−$250,300,000**. It's about 1.4% of the year's revenue, so decide what it is before writing the general rules. The planner looked at it briefly. These are leads, not findings:

- The same row is −$0.5M in 2020 and 2021, −$0.3M in 2022, 2023 and 2026, and +$34.0M in 2025. So 2024 looks like the usual −$0.3M plus −$250M.
- The 2024 budget book counts $250M of "required" intergovernmental funding, for refugee support, towards balancing the budget (PDF pp. 8 and 93). It says that the City expects the federal Interim Housing Assistance Program to cover about $250M of shelter costs for refugee claimants in 2024 (PDF pp. 102 and 103).
- **Evidence the other way:** the book's federal subsidies (909,779 thousand, PDF p. 112) equal the file's Federal Subsidies rows exactly. So the book doesn't count this row as a federal subsidy. Its "Other Corporate Revenues" go from 4,452 to 589,861 thousand (PDF p. 109), and the book doesn't explain the increase there.
- No row or page found so far says outright that row 5218 is the refugee money.

Say what the files show, and keep it apart from the inference. Look for other evidence, including the 2024 agenda items and the financial reports. Then set out the choices (federal support, other revenue, or an offset to expenses) with the effect of each on revenues, expenses and the surplus. Recommend one. If it is expected federal money, the general rule for recoveries would be wrong for this row.

The choice between these moves the totals, but not the surplus. So finish the other steps without waiting for Henrik's answer, and give the statement using your recommendation.

### Other leads for 2024

Check each one. The skill should lead you to most of them by itself. If it doesn't, say so in the Report.

- **Totals:** the book's total of 17,119,552 thousand (PDF p. 9) plus the special levies of 40,699 and 314,096 (p. 105) equals the file's revenues to the thousand.
- **Gas tax:** the book gives 91,600 thousand (PDF p. 109) and counts it as provincial (p. 112, note 1). The file's provincial subsidies, without the three rate-supported programs, plus 91,600 equal the book's 2,944,612 to the thousand. Row 5209 is a reserve fund draw of $92,478,400, which probably holds the gas tax. Explain the other $878,400, or report it as unexplained.
- **Row 5210,** a $321.4M draw from reserves in Non-Program Revenues.
- **Row 5191,** "Other Recoveries" of −$27.4M in Non-Program Expenditures. It was −$24.8M in 2023, and only −$0.25M in 2025 and 2026.
- **Capital recoveries:** −$250.2M under `Transfers From Capital`, listed as revenue. In 2025, the same category was spelled `xTransfers From Capital`.
- **Debt principal:** the 2024 financial report takes $522M of principal out of the approved budget (PDF p. 12). Compare it with the interest and principal paid.
- **Provincial New Deal money:** the book includes $382M (PDF p. 100). Find where the file shows it, or say that it can't be found.
- **Layout:** row 19958 is blank except for spaces, and the file has 1,372 blank rows. The working file has 18,585 rows.

**Known limits**
- `scripts/export_summaries.py` stops on the 2025 book and hasn't been tried on 2024. You can try it in a scratch copy. If it stops, read the tables from the PDF (Appendix 1.1, PDF pp. 105–112), and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals. Don't add them to the repository.

**Questions for Henrik:** none before starting. Bring them together at step 7, each with a recommendation, with row 5218 first. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end, and compare it with the pbrief-002 run. To save effort, write one throwaway script that prints each rule's rows and dollars beside 2025's, and limit any search for matching amounts to the corporate accounts. If that script would serve every year, say so in the Report.

**Deliverable**
- `mappings/2024.journal-entries.proposed.csv`
- `mappings/2024.classification.proposed.csv`
- `mappings/2024.groups.proposed.csv`
- The Report below, with:
  - row 5218: the evidence, the choices and the recommendation
  - the short statement for 2024, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2025 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill, the scripts, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The 2025 and 2026 mappings. If 2024 shows that one of them may be wrong, report it.
- The approved, expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- Downloading documents. If one is needed, say which and ask first. Nothing is to be requested from the City.

**Done when**
- Every 2024 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2024 mappings.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
