---
title: Correct the notes on staff positions, 2020 to 2024
status: done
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

Run on 2026-12-19. All six fixes are made. Only notes changed: 11 notes in seven tables, 2020 to 2026. No position figure changed.

- **Model and usage:** Claude Opus 5.5. `ai-scripts/session_usage.py` showed almost nothing at the start (2 replies, 601 output tokens). Just before the commit it showed: 11 replies, new input 1,560, cache written 106,056, cache read 904,355, output 18,381. No `/usage` reading was taken.
- **Built:**
  - `scripts/export_staff_positions.py`: the new notes, and a check that stops the script if the evidence behind the Bill 109, parking and Paramedic Services notes isn't on the PDF page cited.
  - `data/summaries/{year}.staff-positions.csv` for 2020 to 2026, rebuilt. 2019 was rebuilt too and is identical.
  - One dated line at the top of the cbrief-013 Report, linking here.

**Where each fix is**

| Fix | Where |
|---|---|
| 1. Bill 109: seven programs, pp. 21–22 | 2023 table, row 34, and below |
| 2. TTC, 2022 | 2022 table, rows 58 and 59 |
| 3. Changes not in the totals, 2023: +159 | Below, and the summary that the script prints |
| 4. Two probable explanations | 2021 table, row 11, and below. No note mentions the 299, so it's only below |
| 5. The 394 parking positions | Row 64 (2020), 50 (2021), 48 (2022), 44 (2023), 48 (2024), 52 (2025) and 48 (2026) |
| 6. The cut-offs | A comment in `capital_note` in the script, and below |

**Corrections to the cbrief-013 Report**

- **Bill 109:** Council moved the 150 positions to seven programs, not eight: City Planning 74, Parks 24, Transportation 19, Toronto Water 15, Toronto Building 9, Engineering and Construction 5 and Legal 4 (2023.MPB4.1, PDF pp. 21–22).
- **Changes not in the totals, 2023:** +159, not 0. They are 150 for Bill 109, 8 for RentSafeTO and 1 temporary position. For 2023 these come from Council's decision, not from the staff notes.
- **2021, Toronto Paramedic Services, 87 positions:** probably explained. The program's own pages in the 2021 book print 1,638.3 positions, up 32.0 (PDF p. 266), and 1,725.3, up 119.0 (p. 265; also pp. 260 and 268). The lower one is probably from before Council added $10.1 million for four strategies.
  - *Also in its favour:* the book's gross budget for the program is $272.863 million (p. 265) and the agenda item's is $262.732 million (p. 8). The gap is the same $10.1 million, so the agenda item's dollars leave it out too.
  - *Against it:* p. 266 prints the lower number of positions beside the higher budget. If the explanation is right, that number wasn't updated.
- **2023, the 299 between the book's two totals:** probably a misprint. 60,002.2 (p. 105) plus the increase of 1,142.1 (p. 89) is 61,144.3, the table's total. So the 61,443.3 on p. 89 is probably wrong.
- **"Many" and "some" capital positions:** the notes say "few or none" under 1%, "some" from 1% to under 5%, and "many" from 5% up. These cut-offs are ours. That is why Toronto Water (4.7%) and Solid Waste (3.8%) have "some" in 2020 and 2021, where the cbrief-013 Brief asked for "many".

**Check results**

- **Every cell compared, before and after, in all eight tables:** 11 cells differ, all in `note`.
- **Rows and sums:** the same before and after in every year. The sums are over all rows, including changes and repeats.

  | Year | Rows | Total | Operating | Capital | Notes changed |
  |---|---:|---:|---:|---:|---:|
  | 2019 | 62 | 57,810.05 | 52,967.30 | 3,935.15 | 0 |
  | 2020 | 75 | 57,755.60 | 50,497.10 | 3,794.70 | 1 |
  | 2021 | 60 | 58,210.45 | 43,426.85 | 3,852.70 | 2 |
  | 2022 | 62 | 60,218.24 | 31,300.04 | 1,391.20 | 3 |
  | 2023 | 56 | 61,562.00 | 48,826.10 | 4,612.10 | 2 |
  | 2024 | 59 | 63,260.69 | 50,012.94 | 4,797.25 | 1 |
  | 2025 | 64 | 65,954.20 | 52,182.00 | 5,203.70 | 1 |
  | 2026 | 59 | 67,476.80 | 53,587.20 | 5,432.60 | 1 |

- **Repeat runs:** two runs of all eight years gave identical files.
- **The new evidence check:** it finds all the cited evidence, and it caught two false citations that I gave it.
- **Unchanged files:** all 141 files in `data/MANIFEST.sha256` match. `output/`, `mappings/`, `working/`, `data/products/` and the other summaries are the same as before the rebuild.
- **PDF pages read:** the pages cited for the six fixes, from their text and not from page images. The 8 RentSafeTO positions and the 1 temporary position were checked by the script, which finds the words in 2023.MPB4.1 (PDF pp. 9 and 11).

**Every changed note**

Only the words that changed are shown.

| Year, row | Before | After |
|---|---|---|
| 2020, 64 | under Parking Tags. Our reading; the City doesn't say so. | under Corporate Accounts. *[Briefing note sentence]* The files don't explain the other 3 positions (397 against 394). |
| 2021, 50; 2022, 48; 2023, 44; 2024, 48; 2025, 52; 2026, 48 | Our reading; the City doesn't say so. | *[Briefing note sentence]* |
| 2021, 11 | Unexplained difference from the budget book: -87.0. The item raises this budget without saying how many positions (p. 8: "four strategies in 2021, resulting in an increase of $10.1 million gross"), which may be the reason. | Difference from the budget book: -87, with a probable explanation. The program's own pages in the book print both figures: 1,638.3, up 32.0 (PDF p. 266), and 1,725.3, up 119.0 (p. 265; also pp. 260 and 268). The lower one is probably from before Council added $10.1 million for four strategies (agenda item, p. 8). The City doesn't say so. |
| 2022, 58 | the nearest year with a split, 2019, has 2,373 capital positions out of 15,314. | 2019, the last year with a split for each TTC line, has 2,373 capital positions out of 15,314 for this one. For the TTC as a whole, 2023 has 2,910 out of 16,787. |
| 2022, 59 | the nearest year with a split, 2019, has 0 capital positions out of 637. | 2019, the last year with a split for each TTC line, has 0 capital positions out of 637 for this one. For the TTC as a whole, 2023 has 2,910 out of 16,787. |
| 2023, 34 | to eight programs (2023.MPB4.1, p. 21) | to seven programs (2023.MPB4.1, pp. 21–22) |

*The briefing note sentence:* "The City's 2024 Briefing Note 4 (PDF pp. 1–2) describes parking tags enforcement and operations as two parts, the Parking Enforcement Unit and the parking tags revenue, and lists the 394 positions with the unit's budget."

- **What the brief got wrong:** it expected changes in 2020 to 2024 only. The parking note is also in 2025 and 2026, and fix 5 says to correct every year that has it, so those two tables changed as well.
- **Worth knowing about fix 5:** the briefing note is from 2024 and shows 394 positions for the 2023 and 2024 budgets. For the other years it supports the reading but doesn't prove it. Its table for the parking tags revenue lists no positions (p. 3), which also fits.
- **Left out, and why:** the other 3 positions in 2020 stay unexplained. One lead: in 2019 the extra 13 were for the Chief Transformation Office, and the 2020 book still has a line for that office's budget (PDF p. 104). It doesn't give its positions.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn** (when it covers staff positions; not added yet):
  - Before calling a difference between a decision and a summary table unexplained, look at the program's own pages in the same book. They may print both figures.
  - When two printed totals disagree, test each one against the change printed beside it.
  - When a note cites evidence, have the script check that the words are on the page cited.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound. All six fixes are made, every citation is right, and no position figure changed. The four follow-ups are about the wording of notes. I fixed nothing.

- **Notes checked against the PDFs:** I read the cited pages in their text, and looked at images of the main ones.
  - *Bill 109:* the table on 2023.MPB4.1, PDF pp. 21–22, lists seven programs, and their positions add up to 150.
  - *TTC:* 2,373 of 15,314 and 0 of 637 for 2019, and 2,910 of 16,787 for 2023, are all in the City's files. From 2020 on, every split is for the two lines together.
  - *+159 for 2023:* 150, 8 and 1 are in 2023.MPB4.1 (pp. 21–22, 11 and 9).
  - *Paramedic Services:* both figures are on the pages cited. The inference is stronger than the note says (follow-up 4).
  - *The 299:* p. 89 of the 2023 book prints 61,443.3 and an increase of 1,142.1. P. 105 prints 60,002.2, 1,142.1 and 61,144.3. "Probably a misprint" is fair.
  - *Parking:* Briefing Note 4 says what the note claims, for the 2023 and 2024 budgets (follow-up 2). The 2020 book's line is "Total - Corporate Accounts", 397.0 (p. 108).
- **Figures unchanged:** I compared every cell of the eight tables before and after commit 946ba8c. 11 cells differ, all in `note`, and they are the 11 that the Report lists. The rows and sums in the Report's table are right.
  - Rebuilding all eight years in a separate copy gave files identical to the committed ones.
  - The commit touches only the script, seven tables, the queue and the two briefs. All 141 files in `data/MANIFEST.sha256` match.
- **The new evidence check works.** I gave it three false citations (a wrong number, a wrong page and a wrong position count), and a wrong size for the Paramedic Services difference. Each one stopped the script, and no table was written.
- **What the brief got wrong:** the Report is right that 2025 and 2026 had to change too. Fix 5 says to correct every year that has the note.

**Problems and follow-ups**

**1. The 2020 parking note points to a row that the reader can't find.** Row 64 says "Repeat of the Parking Tags positions in this table". The 2020 table has no row with that name. The positions are in row 68, `Non-Program`, with 397. The note also calls all 397 "positions of this kind", then says that 3 of them are unexplained. In 2021 the row is called `Non-Program` too (row 54), but its `book_program` column says "Parking Tags".

- *Suggested fix for 2020:* start the note with "Repeat of 394 of the 397 positions in the Non-Program row of this table, which the budget book lists once, under Corporate Accounts."
- *For 2021:* "Repeat of the positions in the Non-Program row of this table".

**2. The parking notes don't say which years the briefing note covers.** It gives 394 positions for the 2023 and 2024 budgets only. The Report says so, but the tables don't, and the words "our reading" are gone. So in 2020 to 2022, 2025 and 2026, an inference now reads as the City's statement. For 2021 and 2022 the briefing note prints 377 and 338, as actuals. A reader who checks the citation for those years will see a different number.

- *Suggested fix:* end the sentence with "and lists the 394 positions with the unit's budget for 2023 and 2024." For the other years, add "That the same is true for {year} is our reading." For 2021 and 2022, also add "The note's 377 (2021) and 338 (2022) are actuals, not budgets."

**3. The 2022 notes use 2023 figures without saying that they are staff's recommended ones.** The two TTC notes (rows 58 and 59) do this, as the brief asked. So do older notes that name 2023 as the nearest year: 2019 row 39, 2020 row 63, 2021 row 49, and 2022 rows 47, 60 and 62. It can matter: Toronto Water has 1,896.3 in the 2023 table and 1,911.3 after Council's decision. No "many", "some" or "few" would change.

- *Suggested fix:* have the script add "(staff's recommended figures)" wherever a note cites 2023.

**4. Optional: the Paramedic Services note leaves out its best evidence.** The book's gross budget is $10.131 million above the agenda item's (272.863 against 262.732), and its revenue is $10.131 million above too (176.505 against 166.374). Net is the same, $96.358 million. That is just what Part 50 of the item describes: "$10.1 million gross and net $0" (PDF p. 8). The Report gives the gross part only.

- *Suggested fix:* add to the note: "The book's gross budget and revenue are each $10.1 million higher than the agenda item's, so the item's figures are probably from before the addition."

**Not checked:** whether the 2020 book explains the other 3 positions anywhere. I searched it for 397 and for the Chief Transformation Office, and found no number of positions for that office.

**Question for Henrik**

- May the next brief that touches this script make these changes? *Recommendation:* yes for 1 to 3, before anyone uses the tables for a cost per position, and 4 at the same time. Only notes would change, so it doesn't need a brief of its own.

**What the skill should learn** (for when it covers staff positions; not added yet)

- When a note cites a document for one year as evidence about another, say which years the document covers, and that the rest is our reading.
- When a note points to another row, use the name that the row has in that table.
