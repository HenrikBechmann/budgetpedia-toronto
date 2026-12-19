---
title: Correct the 2024 spreadsheet's notes before publishing, and the notes on staff positions
status: queued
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
- *Part 4:* **not approved yet.** Do it only if this line has been changed to say that Henrik approved it. Otherwise leave it out and say so in the Report.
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

### Part 4: smaller items (only if approved above)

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
- *The script's checks still work:* in a scratch copy, a typed amount in the notes, a wrong checksum and a draft edited by hand are each refused. If part 4 is done, also "fifty cents" and "one dollar".
- *Images:* look at the first pages and every page with a changed note. No text may be cut off.

**Out of scope:** any figure, mapping or rule. The 2025 and 2026 spreadsheets and pages. Publishing or uploading. Anything from pbrief-004.

**Done when:** the new `.ods` and its sha256 are committed with the page, the scripts and the tables, the checks above are in the Report with their numbers, and the planner session has been told that it's ready for a short review.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
