---
title: Correct the 2024 spreadsheet's notes before publishing, and the notes on staff positions
status: done
written: 2026-12-19
written_at: 30717e9
depends_on: cbrief-015 and cbrief-016, with their Reviews
---

# cbrief-017: Correct the 2024 spreadsheet's notes, and the notes on staff positions

## Brief

**Goal:** a corrected 2024 draft spreadsheet that's ready for a short review and then publishing, the matching sentences on the 2024 page, and four better notes in the staff position tables. Only words change. No figure, label, rule or mapping does.

**Inputs**

- The Reviews in [cbrief-016](cbrief-016-spreadsheet-2024.md) (follow-ups 1 to 6) and [cbrief-015](cbrief-015-staff-position-notes.md).
- `scripts/product_notes.py` (the 2024 block), `scripts/export_products.py`, `scripts/export_staff_positions.py`
- `docs/2024-budget-restated.md`
- The old draft: `data/products/2024.pro-forma-normalized-statement.revision-1.ods` as committed in `68ff910`, sha256 `1e97f3925e0a1bf6ef3bfd4dd95dff37a1c81b0e949d1a7beb72709843f29fb4`
- 2024 budget book, PDF pp. 128 and 129. Year-end variance report for 2024 (`backgroundfile-257057`), PDF pp. 2, 13 and 18.

Read the cited pages yourself before writing. If one doesn't support a sentence below, don't write it. Say so in the Report.

**Approval**

- *Parts 1 and 2:* Henrik agreed on 2026-12-19, in the cbrief-016 review session, to correct the draft before publishing it.
- *Part 3:* Henrik approved all four changes on 2026-12-19, in the planner session.
- *Part 4:* Henrik approved all four items on 2026-12-19, in the planner session.
- *Publishing:* not approved. Don't upload the file or list it as published.

### Part 1: the 2024 spreadsheet

In the 2024 block of `scripts/product_notes.py`:

1. **Toronto Community Housing** ("Transfer to local boards and agencies", in Open items). The note cites PDF p. 129, which says that the two housing corporations' budget numbers are included in the Housing Secretariat's. The note has to deal with that. Suggested:
   - "We treat the housing corporation as an outside organization, because no row in the City's file shows its accounts."
   - "Including the whole corporation would raise both revenues and expenses. It and the Toronto Seniors Housing Corporation have a budget of $750M together. The budget book says that this is in the Housing Secretariat's budget (PDF p. 129), but that budget has only $539.0M of revenue."
   - The amounts must come from the rows or from a figure marked `typed` with its PDF page, as the script requires.
2. **Federal money for refugee claimants:** add "The other $0.3M may come from somewhere else."
3. **Who has reviewed it** (`reviewed`): it says that the AI review didn't cover this spreadsheet. An earlier draft has now been reviewed. Say that, and that this version's changed notes haven't been. The note must still be true after the next review and after publishing, because a published file can't be changed.

Then rebuild. The draft was never published, so the new file replaces it and stays revision 1. Give its sha256 in the Report. The old checksum no longer counts for publishing.

### Part 2: the 2024 page

1. After "none of its rows names either corporation", add: "The full $750 million can't be in it, because the Secretariat's whole revenue budget is $539.0 million."
2. Update "Not reviewed yet", near the end of "Who has checked it". A separate Claude session has now checked both of the additions it names. List what hasn't been reviewed after this brief.

### Part 3: the notes on staff positions

In `scripts/export_staff_positions.py`, then run it for the years affected:

1. **Parking repeats.** The 2020 note (row 64) should start: "Repeat of 394 of the 397 positions in the Non-Program row of this table, which the budget book lists once, under Corporate Accounts." The 2021 note (row 50) should start: "Repeat of the positions in the Non-Program row of this table". Those rows are 68 and 54.
2. **Where the 394 positions come from.** In the parking notes, end the sentence about the City's parking note with "and lists the 394 positions with the unit's budget for 2023 and 2024." For other years, add "That the same is true for {year} is our reading." For 2021 and 2022, also add "The note's 377 (2021) and 338 (2022) are actuals, not budgets."
3. **2023 figures.** Add "(staff's recommended figures)" wherever a note cites 2023. The review found 2022 rows 47, 58, 59, 60 and 62, 2021 row 49, 2020 row 63 and 2019 row 39. Look for others.
4. **Toronto Paramedic Services, 2021:** add "The book's gross budget and revenue are each $10.1 million higher than the agenda item's, so the item's figures are probably from before the addition."

### Part 4: smaller items

1. **2024 page, after the paragraph on the $188.2 million:** "The largest rise after that $250 million is the TTC's, $67.7 million. The report doesn't explain that either." This compares the conventional service's approved net budget, $1,075.6 million in the detailed budget, with $1,143.3 million in the year-end report (PDF p. 13). Check that no other rise is larger, and that the report really doesn't explain it.
2. **2024 page, same paragraph:** say that the report asks Council to approve the $63.6 million transfer to the police budgets. Appendix D calls it a pending adjustment (PDF p. 18), and the request is on p. 2.
3. **`check_words` in `scripts/export_products.py`:** also catch amounts in words for cents and for one dollar ("fifty cents", "one dollar").
4. **Skill, `prepare-budget-year`:** "When a note cites a page for an amount, read the rest of that page for anything that contradicts the note. If something does, say so and give the evidence."

**Output:** the files named above, the rebuilt `.ods`, and the changed `data/summaries/{year}.staff-positions.csv` tables.

**Checks**

- *Spreadsheet:* compare every cell of the new file with the old draft from `68ff910`. Only the words in part 1 and the date and time may differ. Any changed figure, label or formula is a failure.
- *Totals:* still revenues $15,427,022,302.04, expenses $13,788,120,875.50 and operating surplus $1,638,901,426.54, over 18,595 rows.
- *Published files:* the three in `data/products/revisions.csv` still match their checksums, and `revisions.csv` is unchanged.
- *Staff tables:* compare old and new by column. Only `note` (and the produced date, if there is one) may differ. Row counts and all position totals stay the same.
- *Nothing else moves:* `output/`, `mappings/` and `working/` are unchanged.
- *The script's checks still work:* in a scratch copy, a typed amount in the notes, a wrong checksum and a draft edited by hand are each refused. Also "fifty cents" and "one dollar".
- *Images:* look at the first pages and every page with a changed note. No text may be cut off.

**Out of scope:** any figure, mapping or rule. The 2025 and 2026 spreadsheets and pages. Publishing or uploading. Anything from pbrief-004.

**Done when:** the new `.ods` and its sha256 are committed with the page, the scripts and the tables, the checks above are in the Report with their numbers, and the planner session has been told that it's ready for a short review.

## Report

_(2026-12-19)_

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). I took no reading at the start, so this is for the whole session, read just before the Report was written. `session_usage.py`: 17:44 to 17:52, working time 8 min, 18 replies, new input 2,502, cache written 257,301, cache read 1,444,862, output 28,941.

- **Built:**
  - `data/products/2024.pro-forma-normalized-statement.revision-1.ods`, a draft made 2026-12-19 at 17:48. It isn't listed as published. **Review this exact file, and don't rebuild it:**

    `sha256 237664e32ae81d6c663cf42693cf33e5c9db48eab7dbc6b29f855f23096e312b`
  - `scripts/product_notes.py`: the three changes in Part 1, all in the 2024 block. The $539.0M and the $0.3M are worked out, not typed.
  - `scripts/export_products.py`: filters can now use the City's own side of a row (`city_side`), which gives the $539.0M. A new kind of figure, `less`, is rows less a typed figure, which gives the $0.3M. It stops if the result isn't more than zero. The check on typed amounts catches number words before "cents", and "one dollar".
  - `scripts/export_staff_positions.py`, and the eight tables for 2019 to 2026.
  - `docs/2024-budget-restated.md` and `.claude/skills/prepare-budget-year/SKILL.md`.

- **Check results:**
  - **Spreadsheet: pass.** I compared the value, formula and text of 261,031 cells with the draft from `68ff910` (sha256 `1e97f392…`, confirmed). 4 differ: the line under the title on the Statement sheet (time and review status), the refugee item (`Open items`, row 9), and both notes on the transfer item (row 18).
  - **Totals: pass.** A throwaway script that reads the file's XML added up the Rows sheet: 18,595 rows, revenues $15,427,022,302.04, expenses $13,788,120,875.50, operating surplus $1,638,901,426.54.
  - **Published files: pass.** All three match `revisions.csv`, which is unchanged. All 146 files in `data/MANIFEST.sha256` match.
  - **Staff tables: pass.** Only `note` differs, in 16 rows. Row counts and position totals are the same.

    | Year | Rows | Positions, `total` and `book only` rows | Rows with a new note |
    |---|---:|---:|---|
    | 2019 | 62 | 57,354.1 | 39 |
    | 2020 | 75 | 57,269.7 | 63, 64 |
    | 2021 | 60 | 57,802.45 | 11, 49, 50 |
    | 2022 | 62 | 59,797.24 | 47, 48, 58, 59, 60, 62 |
    | 2023 | 56 | 61,018.0 | 44 |
    | 2024 | 59 | 62,845.69 | 48 |
    | 2025 | 64 | 65,541.2 | 52 |
    | 2026 | 59 | 67,073.8 | 48 |

    No note cites 2023 as a split year outside the eight rows that the brief lists.
  - **Nothing else moved: pass.** `mappings/` and `working/` are unchanged. The only changes in `output/` are the new 2023 files, which belong to cbrief-018.
  - **Break tests, in scratch copies:**

    | Test | Result |
    |---|---|
    | "$0.3M", "fifty cents" or "one dollar" typed into a note | All 3 refused |
    | A `less` figure below zero | Refused |
    | Wrong checksum | Refused |
    | Words edited by hand, with the reviewed file's checksum | Refused |
    | One amount edited by hand, with the edited file's own checksum | Refused |
    | Words edited by hand, with the edited file's own checksum | **Accepted** |
    | The unchanged draft, with its checksum | Accepted, as it should be |

    The accepted edit isn't new, and no reviewed file can be swapped this way. The script compares figures with `output/`, not words, so only the checksum protects the words. It has to come from the review, never from the file.
  - **2025 and 2026 still build: pass.** In scratch copies, 2025 revision 2 and 2026 revision 3 move no figure (20,562 and 18,044 rows).
  - **Images: pass.** I looked at pages 1 to 6 of 189. Every changed note is on page 1 or 6. No text is cut off.

- **Sources read for the new sentences:**
  - *Housing Secretariat:* the City's revenue rows add up to $538,963,973.75. The budget book has $539M (PDF p. 128).
  - *TTC:* $67.7M is the second-largest rise in the report's Budget column, after the $250.0M. A few renamed programs had to be checked by eye. The report's text and Appendices A to D don't explain it. Our copy has 18 pages and ends at Appendix D. The report lists Appendices E to H as spending authority requests, a dashboard, donations and sponsorships.
  - *When the TTC's budget changed:* the nine-month report already has the higher figure (PDF p. 15), so an earlier 2024 report may explain it. We don't have the four-month or six-month reports.

- **Different from the brief:**
  - **Toronto Paramedic Services, 2021 (row 11): I added a sentence that Henrik hasn't approved.** The agenda item page that gives the lower figures also says that Council approved them "as amended by Part 50", and Part 50 is the $10.1 million addition. That points against "probably from before the addition". The amounts still favour it. The lesson in Part 4 says to report a contradiction on the cited page, so the note now ends: "The item also calls them "as amended" by the addition, which points the other way."
  - The TTC sentence on the page also gives the two budgets and the PDF page, so that a reader can check the $67.7 million.

- **Left out:** nothing from the brief. The new check on words also refuses harmless wording such as "a dollar-for-dollar match". No current note has that.

- **Decision needed:** keep or remove the added Paramedic sentence. I recommend keeping it.

  **Decided by Henrik, 2026-12-19:** keep it, reworded by the planner session: "The item also says that Council approved the program's budget "as amended" by the addition, which points the other way." The words are in Part 51, which approves the budget (PDF p. 8). Part 52 approves the positions, without them (p. 9). Only this note changed, after `f61e266`, so the 2024 spreadsheet is the same file.

- **For the skill:** the approved lesson is in, with the 2024 housing example. One more to consider: when testing that a script refuses a changed file, try the changed file's own checksum too. That shows what the checksum protects and what the other checks do.

## Review

_(added by a fresh session)_
