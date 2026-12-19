---
title: Tables of operating and capital staff positions by program, 2019 to 2026
status: queued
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

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
