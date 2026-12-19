---
title: Tables of operating and capital staff positions by program, 2019 to 2026
status: done
written: 2026-12-19
written_at: 9d7c265
depends_on: none
---

# cbrief-013: Tables of operating and capital staff positions by program

## Brief

**Goal:** one table a year, for 2019 to 2026, with each program's staff positions split into operating and capital where the City gives the split. They are for later use, such as direct service cost per position. Nothing uses them yet.

**Why the agenda items:** Council's decisions give the split. The budget books' position tables give only one figure per program. The split matters because the City puts the cost of capital positions in the operating budget "with full recovery from capital projects" (2023 budget book, PDF p. 150). So a cost per position has to say which positions it counts.

**Inputs**

| Source | Use |
|---|---|
| `data/budget agendas/{year}.Budget.Agenda Item History…` | The main source, for each year except 2023 |
| `2019.Water…` (PDF p. 3), `2019.Waste…` (p. 2) and `2019.Parking…` (p. 2), in the same folder | Toronto Water, Solid Waste and the Parking Authority for 2019 |
| `data/budget notes/2023.*` | The main source for 2023 |
| `data/budget books/`, the table of positions | The check, and the estimate where the agenda has no figure. PDF pages: 2019 pp. 164–165; 2020 pp. 107–108; 2021 pp. 106–107; 2022 pp. 104–105; 2023 pp. 104–105 (the total, 61,443.3, is also on p. 89); 2024 pp. 110–111; 2025 pp. 108–109; 2026 p. 268 |

**What the planner found** (2026-12-19, with a rough script that isn't kept; check it all)

- A typical sentence: "staff complement for Toronto Water of 1,975.3 positions comprised of 133.8 capital positions and 1,841.5 operating positions".
- **The wording varies.** Others are "all of which are operating positions", "composed entirely of", "one capital position", "207.0 operating and 4.0 capital positions", "Full Time Equivalent", and the City's spelling "Equivilant". Some sentences don't name the program, which is then in the heading above.
- **Some give no split.** The largest is the Toronto Police Service: 8,419 positions for 2026, with no word on capital. Leave the split blank. Don't assume that all are operating.
- **Some are changes, not totals,** mostly in 2020, such as "2.0 positions for the FleetShare project implementation". Some appear twice, in the decision and in a motion.
- **The same 394 positions appear twice a year:** once for the Parking Enforcement Unit and once for parking tags in the corporate accounts. The books count them once.
- **Some printed sums don't add.** For 2019, 45 + 859.4 is 904.4, and the agenda says 904.3. Keep what it says and flag it.
- **Some programs have no sentence.** City Council (25) and the Mayor's Office (1) are in the books only. For 2022, we found none for the TTC (16,467.1 in the book). For 2020 to 2022 we found none for Toronto Water, Solid Waste or the Parking Authority, and we have no separate agenda items for them.
- **It does add up.** For 2025, counting the 394 once and adding Council and the Mayor gives about 65,541. The book has 65,554. Most of the gap is Municipal Licensing and Standards: 670.5 in the agenda and 680 in the book.

**2023 comes from the program budget notes.** Its agenda items don't state staff complements, but the budget notes that the agenda links to do. They are saved in `data/budget notes/` as `2023.<Program>.backgroundfile-<number>.pdf` (56 files). These are staff's recommended figures, from before Council's decision, so every 2023 row says so in its `note`.

- A typical sentence: "The above includes a 2023 budgeted staff complement for Transportation Services of 1,522.0 positions comprised of 235.3 capital positions and 1,286.7 operating positions" (PDF p. 9). Some say "The 2023 staff complement for". The Public Library's leaves out the total: "of positions comprised of 5.0 capital positions and 1,833.3 operating positions" (p. 10).
- The words "staff complement" also appear in sentences that aren't totals, such as "full staff complement to support".
- **No split is stated** for the Parking Authority (326.5, p. 7), the Auditor General (44.0, p. 10), the Integrity Commissioner (3.0, p. 8), the Lobbyist Registrar (8.3, p. 9), the Ombudsman (26.0, p. 9) or the Police Service (7,690, p. 10).
- **There is no sentence** for City Council, the Mayor's Office or the conservation authority (TRCA).
- The staff report (231102, p. 3) has Parking Tag Operations: 394 operating positions, plus 150 for Bill 109. The community centres (87) and arenas (68) are on p. 1 of 231109 and 231110.
- Two files that the agenda links to aren't saved, because they cover capital work only and have no staff figures: 231179 (Waterfront Revitalization) and 231107 (a list of capital projects).

**When the agenda has no figure** (Henrik, 2026-12-19): use the budget book's figure as an estimate, with a note. This suits services that probably have little capital work.

- It applies where the agenda (for 2023, the notes) has no sentence for a program that the book lists. The row gets the book's total, and `basis` is `book estimate`.
- The note says that the book's figure may include capital positions. It also says whether the program probably has many: "probably few or none" for City Council or the Mayor's Office, and "probably many, so this overstates operating positions" for the TTC, Toronto Water and Solid Waste. Give the evidence, such as the split in the nearest year that has one. The TTC's was 2,910 capital and 13,877 operating in 2023.
- Where the agenda gives a total but no split, such as the Police Service, keep the agenda's total and add the same kind of note.
- **Never fill in the split ourselves.** `operating_positions` and `capital_positions` stay blank unless the City states them. A reader who wants an operating figure can use the total, and the note says how good a stand-in it is.

**Approval:** Henrik asked for the tables on 2026-12-19, in the planner session, and the same day approved the 2023 notes and the rule for estimates. No mapping is involved.

**Output**

- `scripts/export_staff_positions.py`, which takes a year.
- `data/summaries/{year}.staff-positions.csv`, with one row for each sentence about positions:

  | Column | Contents |
  |---|---|
  | `year`, `row` | |
  | `program` | As published in the sentence, or from the heading above it |
  | `kind` | `total`, `change`, or `repeat` for a second mention of the same positions |
  | `total_positions`, `operating_positions`, `capital_positions` | As published. Blank if not stated. Capital is 0 only if the sentence says so, or says that all are operating |
  | `split` | `stated`, `all operating` or `not stated` |
  | `total_source` | `stated`, or `sum` if we added the two parts |
  | `basis` | `approved` (the agenda), `recommended` (the 2023 notes) or `book estimate` |
  | `book_program`, `book_positions`, `difference` | The line in the budget book that it was compared with |
  | `note` | Printed sums that don't add, amendments, and anything else a reader needs |
  | `item`, `quote`, `source_file`, `pdf_page` | The agenda item number (blank for the notes and the book), the City's words, and where they are. For the book, the quote is its line |

  Lines that only the book has get a row too, with `kind` as `book only`, the book's total, `basis` as `book estimate`, and no split.
- `CLAUDE.md`: the `data/summaries/` row and the list of commands.
- This brief's Report, and the queue.

**Checks:** the script stops and writes nothing if one of these fails.

- Every mention of "staff complement" in the source is in the table, or is on a printed list of the ones left out, each with a reason. A sentence that the script can't read stops it.
- Operating plus capital equals the stated total, or the row is flagged. Print the flagged rows.
- Every `quote` is found word for word on its PDF page, ignoring spacing, and contains the row's numbers.
- Every line in the book's table is matched with an agenda row or is `book only`, and the book's lines add up to its printed total.
- Every `book estimate` row, and every row without a split, has a note about capital positions.
- Print, for each year: totals for operating, capital and not stated, how many positions are estimates, the book's total, and every program that differs by more than 0.5. Explain the differences where the agenda item does, and leave the rest marked as unexplained.
- Run each year twice, and the files are identical.
- Existing files in `data/summaries/`, `output/`, `mappings/`, `working/` and `data/products/` are unchanged.

Read at least 10 rows a year against the page by eye, including every flagged row.

**Out of scope:**

- Matching programs to the detailed budget's names. That is a mapping, so it needs Henrik's approval. In the Report, count the names that match exactly and list the others.
- Any cost per position, any change to a statement or page, and any comparison between years. Reorganizations make those hard: Fleet Services goes from 211.0 positions in 2025 to 410.2 in 2026.

**Done when:** the eight files exist, the checks pass, and the Report gives the yearly totals and the unexplained differences.

## Report

_2026-12-19: four points in this Report are corrected in the Report of [cbrief-015](cbrief-015-staff-position-notes.md). The text below is as first written._

Run on 2026-12-19. The eight tables exist and the checks pass. Four differences from the budget books are still unexplained: three programs, and a fund that the books leave out.

- **Model and usage:** Claude Opus 5.5. No `/usage` reading was taken.
- **Done:** `scripts/export_staff_positions.py`, `data/summaries/{year}.staff-positions.csv` for 2019 to 2026 (497 rows), the two `CLAUDE.md` entries, and one line in the main `README.md` that had gone out of date.

**Yearly totals (positions)**

| Year | Operating | Capital | Split not stated | Estimates from the book | All | Changes not in the totals | Budget book |
|---|---|---|---|---|---|---|---|
| 2019 | 52,573.3 | 3,874.2 | 67.8 | 838.9 | 57,354.1 | 0 | 57,345.2 |
| 2020 | 50,103.1 | 3,794.7 | 70.8 | 3,301.1 | 57,269.7 | +65.9 | 57,322.4 |
| 2021 | 43,032.8 | 3,852.7 | 7,597.8 | 3,319.1 | 57,802.4 | +6.0 | 57,880.6 |
| 2022 | 30,879.0 | 1,391.2 | 7,684.8 | 19,842.2 | 59,797.2 | +9.0 | 59,790.2 |
| 2023 | 48,282.1 | 4,612.1 | 8,097.8 | 26.0 | 61,018.0 | 0 | 61,144.5 |
| 2024 | 49,597.9 | 4,797.2 | 8,424.5 | 26.0 | 62,845.7 | +21.0 | 62,876.1 |
| 2025 | 51,778.0 | 5,203.7 | 8,533.5 | 26.0 | 65,541.2 | +13.0 | 65,551.0 |
| 2026 | 53,193.2 | 5,432.6 | 8,419.0 | 29.0 | 67,073.8 | +3.0 | 67,076.5 |

- "All" adds the `total` and `book only` rows. For 2019 it is 0.1 less than the four columns before it, because of the Shelter sum below.
- "Changes not in the totals" are increases and decreases that the agenda item states, but that the program's stated total leaves out.
- "Budget book" adds the book's lines. Its printed totals differ by up to 0.4, or by 3 for 2025, which prints whole numbers only.
- **Don't compare the operating or capital columns between years.** They move with how many programs state a split. For 2022, neither TTC line has one, so capital drops to 1,391.2.

**Estimates, by year**

| Programs with no sentence | Years |
|---|---|
| City Council and the Mayor's Office | All |
| Toronto Water, Solid Waste and the Parking Authority | 2020 to 2022 |
| TTC, conventional and Wheel-Trans | 2022 |
| Conservation authority (TRCA) | 2019 (812.9); 2025 (the book lists it as 0) |
| Integrity Commissioner | 2026 (3) |

**Differences from the books that the agenda item doesn't explain**

- **2021, Toronto Paramedic Services:** 1,638.3 in the agenda, 1,725.3 in the book (87 fewer). The item adds $10.1 million for four strategies and doesn't say how many positions that pays for (PDF p. 8).
- **2024, Municipal Licensing and Standards:** 610.5 in the agenda, 628.5 in the book. The item explains 9 of the 18. It also adds $0.75 million to hire by-law officers without saying how many (PDF p. 8).
- **2019, Parks, Forestry and Recreation:** 4,528.0 in the agenda, 4,529.3 in the book (1.3 fewer). Nothing in the item accounts for it.
- **2019 to 2023, Toronto Atmospheric Fund:** it has 10, 13, 15, 16 and 33 positions in the agenda items and notes, and no line in the books.
- All other differences of more than 0.5 match changes stated in the same item or, for 2023, in Council's decision (2023.MPB4.1). Each row's `note` gives the arithmetic. A match in the arithmetic is good evidence, but the City doesn't state the link.

**Check results**

- **Reading:** every mention of "staff complement" is a row or on the printed left-out list, with its reason. For the agenda items, the script does the same for every use of "position", "FTE" and "full-time equivalent".
- **Sums:** one flagged row, 2019 Shelter, Support and Housing Administration: 859.4 + 45 is 904.4, and the agenda prints 904.3 (PDF p. 5).
- **Quotes:** all are found on their PDF pages and contain the row's numbers, with the exceptions for decreases and sums noted in the rows.
- **Book:** every line is matched or is `book only`.
- **Notes:** every estimate, and every row without a split, has a note about capital positions.
- **Repeat runs:** two runs of all eight years gave identical files.
- **Read against page images:** 12 rows for 2019, 14 for 2020, 10 for 2021, 15 for 2022, 15 for 2023, 11 for 2024, 12 for 2025 and 10 for 2026, including the flagged row. All match.
- **Unchanged files:** all files in `data/MANIFEST.sha256` match. Of the files in `output/`, `mappings/`, `working/`, `data/products/` and the existing summaries, only `mappings/2024.classification.csv`, `mappings/2024.groups.csv` and `mappings/2025.groups.csv` changed during the run. cbrief-014 edited those.

**What the brief got wrong, or didn't have**

- The 2023 book's table adds up to 61,144.3 (PDF p. 105), not 61,443.3. The larger figure is only in the text on p. 89. The 299 between them is unexplained.
- The Integrity Commissioner has no sentence for 2026.
- The 2021 book's table of positions is headed 2020.

**Our readings, which a reviewer should test**

- The Parking Enforcement Unit's 394 positions are marked as a `repeat` of the parking tags positions, because the books count them once. The City doesn't say they are the same.
- The 150 positions for Bill 109 in the 2023 staff report are a `change` and are left out of the totals. Council moved them to eight programs (2023.MPB4.1, PDF p. 21), and the book counts them there.
- The sentences with changes, and the reasons for leaving sentences out, were chosen by reading. They are lists near the top of the script.

**Names that match the detailed budget**

Of 433 program rows, 311 match a name in the same year's detailed budget exactly. Another 64 differ only in "&" or "and", punctuation or the style of apostrophe. These 58 differ in their words, and would need an approved mapping:

| Name in the table | Years |
|---|---|
| Toronto Fire Services | 2019–2024 |
| Office of the Integrity Commissioner | 2019–2024 |
| Ombudsman Toronto; Toronto Lobbyist Registrar | 2020–2026 |
| Toronto Transit Commission (one line; the detailed budget has two) | 2020, 2021, 2023–2026 |
| Toronto Transit Commission - Conventional Service; - Wheel-Trans service | 2019 |
| Non-Program; Non-Program (Parking Tags); Parking Tag Operations | 2019–2021; 2022; 2023–2026 |
| Office of the Chief Financial Officer and Treasurer | 2019, 2020 |
| Policy, Planning, Finance and Administration | 2025, 2026 |
| Toronto Atmospheric Fund; TO Live | 2019 |
| Information and Technology; Office of the Auditor General; Transit Expansion Office | 2020 |
| Environment and Energy; Office of the CISO | 2022 |
| City Manager's Office; Office of the Chief Information Security Officer; Parks, Forestry and Recreation; Social Development, Finance and Administration | 2025 |
| Housing Secretariat and the Housing Development Office | 2026 |

**Decisions needed from Henrik:** none now. The names need his approval before anyone works out a cost per position.

**What the skill should learn:** it doesn't cover staff positions yet. General rules for when it does:

- Before using a stated total, check whether the same decision also changes it. Some totals include the changes and some don't, so compare both with the budget book.
- A missing split isn't zero. Report it as its own column, and don't compare split totals between years without saying how many programs state one.
- When the same number appears under two headings, check an independent total before counting both.
- Account for every mention of the term, not only those that a pattern finds. Here, that turned up programs named after the number, or only in a heading.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound. Every position figure matches the City's documents. No row was dropped and nothing is counted twice. The follow-ups are about notes and explanations: two notes in the tables are wrong, and the Report leaves out or calls unexplained some things that the files do show. None of them changes a figure. I fixed nothing.

- **Totals recomputed from the original files:** they match.
  - I took the text out of the PDFs with a different tool and read the sentences with my own patterns, so that a shared mistake wouldn't repeat. I compared the result with every `total` row. The total, operating and capital figures all agree. I read the sentences that my patterns couldn't match.
  - The yearly totals in the Report are right, in every column.
  - Rebuilding all eight tables in a separate copy gave identical files.
- **Dropped rows, double counting, unexplained jumps:** none beyond the differences in the Report. Each year comes back to the book's table, within rounding:

  | Year | All | Changes not in the totals | Atmospheric Fund (not in the book) | Unexplained | Result | Book |
  |---|---:|---:|---:|---:|---:|---:|
  | 2019 | 57,354.1 | 0 | −10 | +1.3 | 57,345.4 | 57,345.2 |
  | 2020 | 57,269.7 | +65.9 | −13 | 0 | 57,322.6 | 57,322.4 |
  | 2021 | 57,802.4 | +6 | −15 | +87 | 57,880.4 | 57,880.6 |
  | 2022 | 59,797.2 | +9 | −16 | 0 | 59,790.2 | 59,790.2 |
  | 2023 | 61,018.0 | +159 | −33 | 0 | 61,144.0 | 61,144.5 |
  | 2024 | 62,845.7 | +21 | 0 | +9 | 62,875.7 | 62,876.1 |
  | 2025 | 65,541.2 | +13 | 0 | 0 | 65,554.2 | 65,554 (printed) |
  | 2026 | 67,073.8 | +3 | 0 | 0 | 67,076.8 | 67,076.5 |

  The Report has 0 instead of +159 for 2023 (follow-up 3).
- **Sentences left out, and changes:** I read the motions behind them. The ones left out because they lost or were amended did lose or were amended. Examples are the 2019 tenant hotline motion (lost, 9 to 17) and the 2022 motion on The 519 (lost, 2 to 24).
- **Mappings applied as approved:** no mapping is involved. The commit (4685a26) touches only the eight tables, the script, `CLAUDE.md`, the main `README.md`, the queue and this brief. Every file in the checksum list is unchanged, and the three published spreadsheets match `revisions.csv`.
- **The Report's readings:**
  - The 394 parking positions are one group, and the City comes close to saying so (follow-up 5).
  - The 150 positions for Bill 109 are rightly left out of the totals, but they went to seven programs, not eight (follow-up 1).
  - The count of program names is right: 433 rows, 311 exact, 64 nearly the same and 58 different.
- **Not checked:** I looked at page images of the book's table for 2019, 2022 and 2026, and for one of the two pages in 2020, 2021 and 2025. For the other pages, and for 2023 and 2024, I relied on the script's check that the lines add up to the printed total.

**Problems and follow-ups**

**1. Council moved the 150 positions for Bill 109 to seven programs, not eight.** They are City Planning 74, Parks 24, Transportation 19, Toronto Water 15, Toronto Building 9, Engineering and Construction 5, and Legal 4 (2023.MPB4.1, PDF pp. 21–22). The mistake is in the Report and in the note on row 34 of the 2023 table, which also cites only p. 21.

- *Suggested fix:* say "seven programs" and "pp. 21–22" in `scripts/export_staff_positions.py`, and rebuild 2023.

**2. The 2022 notes for the TTC name the wrong nearest year.** Rows 58 and 59 say that the nearest year with a split is 2019. 2021 has one (2,524 capital of 16,313) and so does 2023 (2,910 of 16,787), for the two TTC lines together. 2019 is only the nearest year that splits each line. I checked every other "nearest year" note, and they are right.

- *Suggested fix:* give the 2023 figures for the TTC as a whole, as the brief did, and say that 2019 is the last year with a split for each line.

**3. The Report should show +159 for 2023 under "Changes not in the totals".** Council's decision adds 150 positions for Bill 109, 8 for RentSafeTO and 1 temporary position. The notes in the table have them, but the Report shows 0. With them, 2023 comes back to the book like the other years. Without them, a reader sees 126.5 positions missing.

- *Suggested fix:* correct the number, and say that for 2023 the changes come from Council's decision and not from the staff notes.

**4. Two of the "unexplained" differences have a likely explanation in the budget books.** Both are inferences.

- **2021, Toronto Paramedic Services (87):** the program's own pages in the 2021 book print both figures. One table has 1,638.3 positions, up 32.0 (PDF p. 266). Three other places have 1,725.3, and one of them shows it as up 119.0 (p. 265; also pp. 260 and 268). The gap is exactly the 87. So the agenda's figure is probably from before Council added the $10.1 million for four strategies, and the book's from after.
- **2023, the 299 between the book's two totals:** p. 89 says that positions rose by 1,142.1. Adding that to the 60,002.2 in the table on p. 105 gives 61,144.3, which is the table's total. So the 61,443.3 on p. 89 is probably a misprint.
- I looked in the same way for the others and found nothing. The 2019 book has 4,529.3 for Parks everywhere (pp. 164, 210 and 213), and the 2024 book has Municipal Licensing's 628.5 only in its table (p. 110).
- *Suggested fix:* add both explanations, marked as probable, to the 2021 Paramedic Services note and to the Report.

**5. The note on the 394 parking positions can cite better evidence.** It says "Our reading; the City doesn't say so". The City's 2024 Briefing Note 4 (PDF p. 1) says that parking tags enforcement and operations has two parts: the Parking Enforcement Unit and the parking tags revenue. It lists the 394 positions with the unit's budget (p. 2). For 2020, the note also compares the 394 with a line of 397 without mentioning the other 3. It says that the line is under "Parking Tags", but that year's book calls it "Corporate Accounts".

- *Suggested fix:* cite the briefing note. For 2020, use the book's name for the line, and say that the files don't explain the other 3.

**6. One wording choice differs from the brief, and the Report doesn't say so.** The brief asked for "probably many, so this overstates operating positions" for Toronto Water and Solid Waste. For 2020 and 2021 the notes say "Probably some", because the script uses "many" only from 5% up. In 2019, the year they cite, the shares were 4.7% and 3.8%. The cut-off is reasonable, but nobody reading the table can see it.

- *Suggested fix:* keep the cut-off, and state it in the Report. The notes already give the figures.

**Question for Henrik**

- May a small coding brief make these six fixes? The notes come from the script, so the 2020 to 2024 tables would be rebuilt, and the new brief would confirm that only notes changed. *Recommendation:* yes, before anyone uses the tables for a cost per position.

**What the skill should learn** (for when it covers staff positions; not added yet)

- Before calling a difference between a decision and a summary table unexplained, look at the program's own pages in the same book. They may print both figures.
- When two printed totals disagree, test each one against the change printed beside it.
