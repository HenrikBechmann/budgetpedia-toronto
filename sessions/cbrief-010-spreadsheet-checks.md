---
title: Close the gaps in the spreadsheet script's checks, and correct its wording
status: done
written: 2026-12-19
written_at: 25d34a5
depends_on: cbrief-009, reviewed 2026-12-19
---

# cbrief-010: Close the gaps in the spreadsheet script's checks, and correct its wording

## Brief

**Goal:** `scripts/export_products.py` refuses to list a wrong file as published, and refuses typed amounts in any of its text. Three pieces of wording are corrected, ready for the next revision. No figure changes, and no new spreadsheet is published.

**Why:** a listed file can't be replaced, so a mistake when listing is permanent. The cbrief-009 review got five bad inputs past the script in scratch copies.

**Inputs**
- The Review section of `cbrief-009-spreadsheet-revisions.md`, follow-ups 1, 2 and 4. Follow-up 3 is already done (commit 25d34a5).
- `scripts/export_products.py` and `scripts/product_notes.py`
- `data/products/revisions.csv` and the three published files, to read only

**Approval:** Henrik asked for this brief on 2026-12-19, after the review's follow-ups were reported. It changes no mapping.

### 1. Check the file before listing it

`publish()` checks only that a file with the right name exists. It listed a draft built before `output/` had changed, and a file that wasn't a spreadsheet.

- Before listing, read the file back and compare its totals and rows with the current `output/`, as a build does (`verify()`). Stop if anything differs, or if the file can't be read.
- Also stop if the year or revision number shown inside the file doesn't match its name.
- If it stops, `revisions.csv` must be exactly as it was.

### 2. Refuse typed amounts everywhere

The check in `fill()` covers only the notes, and only amounts with a dollar sign, a percent sign or the word "rows". It missed "about 5.2 million" in an open item, and "$999M" in the list of changes and in the line about reviews.

- Check every piece of text in `product_notes.py` that reaches a spreadsheet, including `changes` and `reviewed`, for both years and the shared part.
- Also catch a number followed by "million", "billion", "thousand", "M" or "B".
- Amounts that come from a PDF stay in the `typed` list, each with its page.
- Years, dates, PDF pages, rule numbers and revision numbers have to keep working. Don't solve a false alarm by exempting a whole block of text.

### 3. Wording for the next revisions

- **The line about reviews** (`reviewed`, both years) says that the review didn't cover the spreadsheet (2025) or its notes (2026). The cbrief-009 review covered both, for the revisions now published. Don't claim more than that: a new revision won't have been reviewed when it's built. Say which revision was checked.
- **"Police"** in the note on "Other Expenses" (`LABELLED_OTHER`) is the Toronto Police Service without its board, so name the Service. The note is shared, so check it against both years.
- **The 2025 bridge:** the reason for "Costs charged to capital projects" runs up against the rule number beside it. Add some space between the columns, and look at 2026 too.
- Add a list of changes for 2026 revision 3 and 2025 revision 2.

**Where to build:** in a scratch copy only. Put no new `.ods` in `data/products/`. A revision that changes only wording isn't worth publishing by itself, so this wording waits until a year's figures change. The planner will tell Henrik that this is the plan.

**Output:** changes to `scripts/export_products.py` and `scripts/product_notes.py`. Nothing else, apart from this brief and the queue.

**Checks**
- In the scratch copy, both years build. Every number and every row matches the published revision. List every piece of text that differs.
- Look at images of the sheets that changed.
- In scratch copies, repeat the review's five accepted inputs: a stale draft, a file that isn't a spreadsheet, "about 5.2 million" in an open item, and "$999M" in `changes` and in `reviewed`. Each must now stop the script with nothing written. Add a wrong revision number inside the file, and an amount such as "5.2M".
- A good draft can still be listed, in the scratch copy.
- The three published files still have the checksums in `revisions.csv`, and `revisions.csv` is unchanged.
- `git status` shows no change to `data/`, `output/`, `mappings/` or `working/`.

**Out of scope**
- Uploading to Drive, or building or listing anything in the real `data/products/`.
- The explanation pages, the mappings, the skill and `scripts/normalize_year.py`.
- Anything for 2024. pbrief-003 may run at the same time. It edits only its own brief, the queue and `mappings/2024.*`.

**Done when**
- Each bad input above stops the script, with its message quoted in the Report.
- Both years build in the scratch copy with the corrected wording and unchanged figures.
- The Report lists any text the new check flagged that was right, and how it was handled.

## Report

- **Model and usage:** Claude Opus 5.5, 2026-12-19. No `/usage` reading was taken. From `ai-scripts/session_usage.py`, shortly before this Report: 15 replies, 1,878 new input tokens, 140,232 written to cache, 1,487,822 read from cache, 31,691 output, 11 minutes of working time.
- **Built:** changes to `scripts/export_products.py` and `scripts/product_notes.py` only. No new spreadsheet is in `data/products/`.
  - **Listing a file** (`--published`): the script now builds a fresh copy in a temporary folder and compares the file with it. It stops if the file isn't an `.ods`, if the year or revision number inside is wrong, or if any figure or row differs from `output/`. `revisions.csv` is written last, after everything has passed. This adds about a minute to listing.
  - **Rows:** the read-back (`verify()`) used to compare totals only. It now also compares every row and all 14 columns of the Rows sheet with `output/`, so builds have this check too.
  - **Typed amounts:** `check_words()` runs first, every time. It looks at all the text in `product_notes.py`, for both years and the shared part, including labels, `changes` and `reviewed`. Only the list of figures is left out, and a typed figure there must now give a PDF page. It catches everything the brief lists, and also "per cent", "dollars", "cents", "five million", and plain numbers such as 1,234 or 342.2.
  - **Wording:** the line about reviews, the Toronto Police Service, the space on the bridge, and the list of changes for 2026 revision 3 and 2025 revision 2.
- **Check results:** all in scratch copies.
  - **Builds:** both years build, in about 70 seconds each.

    | | Totals matched to `output/` | Rows | Figures that moved |
    |---|---:|---:|---:|
    | 2025 revision 2, against revision 1 | 90 | 20,562 | 0 of 294 |
    | 2026 revision 3, against revision 2 | 88 | 18,044 | 0 of 283 |

  - **Second comparison:** a separate reader, which opens the `.ods` directly, compared every cell by position. No number or formula differs, and neither does any text on the Rows sheet.
  - **Text that differs, both years:**
    - Statement, opening lines: the revision number and time, and the line about reviews. It now reads "Separate AI reviews checked the figures and our changes against the City's file. The latest one covered revision 1 [2 for 2026], and recalculated the amounts in its notes from the rows. This revision was made later. No separate person has checked it."
    - Open items, "Other Expenses": "TTC (…) and Police (…) are the largest amounts" is now "The TTC (…) and the Toronto Police Service (…) have the largest amounts". The amounts are the same.
    - Changes: the new revision's entry.
  - **The police figure:** in both years it covers the Service only. The board is a separate program, with $43,500 in 2025 and $37,100 in 2026.
  - **Images:** I looked at Statement, the bridge, Open items and Changes for both years, except the last item of the 2025 Open items, which falls on a second page and didn't change. The change rules now stand clear of the reasons. No text is cut off.
  - **The review's five bad inputs, and the two the brief added:** each one stopped the script, with nothing written. Every message starts with "STOPPED, nothing written:".

    | Input | Message |
    |---|---|
    | Draft built before $100 moved between two expense groups in `output/` | `Statement!B20 shows 9511.44341067, but output/ gives 9511.44331067` |
    | Not a spreadsheet | `the file isn't an .ods spreadsheet` |
    | "about 5.2 million" in an open item | `an amount is typed into product_notes.py (2026, open_items), so it can't be checked: 5.2 million in "…"` |
    | "$999M" in `changes` | `… (shared, WORDING_ONLY), so it can't be checked: $999 in "…"` |
    | "$999M" in `reviewed` | `… (2026, reviewed), so it can't be checked: $999 in "…"` |
    | "5.2M" in an open item | `… (2026, open_items), so it can't be checked: 5.2M in "…"` |
    | Wrong revision number inside the file | `the file should be revision 3, but it says revision 9` |

  - **Thirteen more, also stopped:**
    - *Stale drafts:* two rows changed with the same totals, and one changed label.
    - *Wrong files:* a text document, an unrelated spreadsheet, published revision 2 under revision 3's name, and the 2025 file under the 2026 name.
    - *Edited drafts:* a wrong year in the title, a wrong number on the Changes sheet, one changed share, and one missing row.
    - *Words:* an amount in a label, an amount in the other year's block, and a typed figure with no PDF page.
  - **A good draft is still listed.** It added one line to `revisions.csv`. The next build stopped because there is no list of changes for revision 4, and left revision 3 alone.
  - **Real files:** the three published files and `revisions.csv` have the same checksums as before. `git status` shows no change to `data/`, `output/`, `mappings/` or `working/`.
- **Text that the new check flagged but was right:** one phrase, "No 2026 row names it". My first pattern matched the singular "row", so it read "2026 row" as a count. The pattern now matches only "rows", as the old one did. No text was exempted or reworded. With the final patterns, nothing in the file is flagged.
- **What the brief got wrong:** nothing. One thing to know: it says that a build compares the rows, but the old `verify()` compared only totals. It does both now.
- **Left out, and why:**
  - **Wording isn't compared when a file is listed.** A draft whose text was edited by hand, or built before `product_notes.py` changed, can still be listed if its figures and rows are right. The brief asked for totals and rows only. See the question below.
  - **Some amounts in words still get through:** whole numbers with no unit, such as "300 jobs", and fractions, such as "about three quarters". A pattern can't tell "300" from a page or row number.
  - **Two typed numbers rest on their notes:** 342.2 (2026) and 327.5 (2025), the City's support for Toronto Community Housing. They are numbers in their own column, not text, so `check_words()` doesn't cover them. They come from the budget books, and `output/` has nothing to check them against.
- **Decisions still needed from Henrik:**
  - **Should listing also stop if the wording differs from `product_notes.py`?** *Recommendation:* no. It would block a reviewed file whenever the wording for a later revision had already been edited. The review covers the wording. **Henrik: no (2026-12-19).**
- **What the skill should learn** (not added, because the skill is out of scope here):
  - Before a step that can't be undone, check the thing itself, not its name. Compare it again with the current source, even if it passed when it was built.
  - A check on wording should cover all the text by default, and list what it leaves out. A check that lists what it covers misses the next thing added.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
