---
title: Correct the notes on staff positions, 2020 to 2024
status: queued
written: 2026-12-19
written_at: 4177e25
depends_on: none. Can run at the same time as cbrief-016 and pbrief-004
---

# cbrief-015: Correct the notes on staff positions, 2020 to 2024

## Brief

**Goal:** the six follow-ups in the Review of [cbrief-013](cbrief-013-staff-positions.md) are fixed. Only notes change. No position figure changes.

**Inputs**
- `sessions/cbrief-013-staff-positions.md`, above all its Review, which gives the evidence for each fix.
- `scripts/export_staff_positions.py`, which holds the notes.
- `data/summaries/{year}.staff-positions.csv`, 2019 to 2026.
- The PDFs cited below. Check each figure and page against the PDF before writing it.

**Approval:** Henrik approved the six fixes on 2026-12-19. No mapping is involved.

**The fixes**

1. **Bill 109, 2023.** Council moved the 150 positions to seven programs, not eight: City Planning 74, Parks 24, Transportation 19, Toronto Water 15, Toronto Building 9, Engineering and Construction 5, Legal 4 (2023.MPB4.1, PDF pp. 21–22). Correct the number and the pages in the note on row 34 of the 2023 table.
2. **TTC, 2022 (rows 58 and 59).** The notes say that the nearest year with a split is 2019. For the two TTC lines together, 2021 has one (2,524 capital of 16,313) and so does 2023 (2,910 of 16,787). Give the 2023 figures for the TTC as a whole, and say that 2019 is the last year with a split for each line.
3. **Changes not in the totals, 2023.** The cbrief-013 Report shows 0. It should be +159: 150 for Bill 109, 8 for RentSafeTO and 1 temporary position. For 2023 these come from Council's decision, not from the staff notes.
4. **Two differences called unexplained.** Both explanations are inferences, so call them probable.
   - **2021, Toronto Paramedic Services, 87 positions.** The program's pages in the 2021 book print both figures: 1,638.3, up 32.0 (PDF p. 266), and 1,725.3, up 119.0 (p. 265; also pp. 260 and 268). The lower one is probably from before Council added $10.1 million for four strategies. Add this to the note.
   - **2023, the 299 between the book's two totals.** 60,002.2 (p. 105) plus the increase of 1,142.1 (p. 89) is 61,144.3, the table's total. So the 61,443.3 on p. 89 is probably a misprint. If no note in the table mentions this difference, put it only in the Report.
5. **The 394 parking positions.** Replace "Our reading; the City doesn't say so" with the City's 2024 Briefing Note 4, in `data/budget notes/` (PDF pp. 1–2). It describes parking tags enforcement and operations as two parts, and lists the 394 positions with the Parking Enforcement Unit's budget. In the 2020 note, use the book's name for the line, "Corporate Accounts", and say that the files don't explain the other 3 positions (397 against 394). Correct every year that has this note.
6. **"Many" and "some" capital positions.** The script says "many" from 5% up. Keep the notes as they are, and state the cut-off in a comment in the script and in the Report.

**Corrections to the cbrief-013 Report.** That brief is done, so leave its Report as it was written. Put the corrections (fixes 1, 3, 4 and 6) in this brief's Report, and add one dated line at the top of the cbrief-013 Report that links to it.

**Output**
- `scripts/export_staff_positions.py`
- The staff position tables that change, rebuilt by the script. The notes should change in 2020 to 2024 only. If another year changes, say why.

**Checks**
- Keep a copy of all eight tables before rebuilding. Rebuild all eight and compare every cell. Only `note` values may differ, and every changed note is listed in the Report, with its year and row, before and after.
- The number of rows, and the sums of the total, operating and capital columns, are the same in every year.
- `output/`, `mappings/`, `working/`, `data/products/` and the files in `data/MANIFEST.sha256` are unchanged.

**Out of scope**
- Any position figure, and matching program names to the detailed budget.
- Adding the review's two lessons to the skill. It doesn't cover staff positions yet. Repeat them in the Report so that they aren't lost.
- `CLAUDE.md`, the explanation pages, and any file that belongs to cbrief-016 or pbrief-004.

**Done when**
- Each of the six fixes can be seen in a table, the script or the Report.
- The comparison shows that only notes changed.
- The Budgetpedia Agenda session has been told.

## Report

- **Model and usage:** model used, and `ai-scripts/session_usage.py` at start and end
- **Built:**
- **Corrections to the cbrief-013 Report:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Notes checked against the PDFs:**
- **Figures unchanged:**
- **Problems and follow-ups:**
