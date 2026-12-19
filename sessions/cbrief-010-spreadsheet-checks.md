---
title: Close the gaps in the spreadsheet script's checks, and correct its wording
status: queued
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

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
