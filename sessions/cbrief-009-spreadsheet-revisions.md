---
title: Fix the 2025 page's wording, give the spreadsheets revision numbers, and add 2025
status: queued
written: 2026-12-19
written_at: 0e2dd9a
depends_on: cbrief-008, reviewed 2026-12-19
---

# cbrief-009: Fix the 2025 page's wording, give the spreadsheets revision numbers, and add 2025

## Brief

**Goal:** each published spreadsheet keeps its own file and a revision number, and says what changed since the last one. 2025 gets its first formatted spreadsheet. Before that, the 2025 page gets the wording fixes from the cbrief-008 review, because the spreadsheet takes its notes from that page. Nothing in `output/` or `mappings/` changes.

**Why:** Henrik linked the 2026 spreadsheet from Bluesky on 2026-12-19, so that version has to stay as it is. Later versions are marked with a revision number.

**Inputs**
- The Review section of `cbrief-008-restate-2025.md`
- `scripts/export_products.py`, whose notes describe 2026 only
- `output/2025.*`, `output/2026.*` and the approved group rules for both years
- `docs/2025-budget-restated.md` and `docs/2026-budget-restated.md`, for the wording of the notes
- `data/products/2026.pro-forma-normalized-statement.ods`, the published version

**Approval:** Henrik, 2026-12-19: the revision numbers and list of changes ("yes, add revision numbers and the change list to the next brief"), the City's licence notice, and the word "nominal". Also the page fixes below, with the instruction to "take the detailed budget spreadsheet figure by preference". Changes to the rebuild instructions in `CLAUDE.md` need Henrik's approval of the wording.

### 1. Fix the pages first

**Which figure to use:** where the detailed budget and another City document give different figures for the same thing, use the detailed budget's. Use the other one as evidence, and say how far apart they are. Use a budget book figure by itself only when no row shows the amount, and say that it comes from the book. Check both years' pages for this, and list in the Report anything you change.

On the 2025 page:

- **State of Good Repair fund.** Lead with the detailed budget: row 118, a $199.5M draw labelled only "Cont From Res Fund". Then give the evidence that part of it comes from this fund. The book lists $45,649 thousand of debt servicing costs paid by the fund (PDF p. 60). Added to its corporate debt draw of 153,816 (p. 59), that comes to 199,465, which is the row. No row shows the $45.6M separately, so the split is an inference. Say where the fund's money comes from, and that the draw stays a transfer. Correct the statement that the restricted funds listed there can't be traced.
- **Row 20173** ($38,465,842.58, "Contrib - Other"). Add one or two sentences: the same activity puts $37,249,790.00 into a reserve (row 20142), $1,216,052.58 less. In 2026 the two matching rows are equal, and the City's notes link that fund's income to street furniture. So this may be outside money on its way to a reserve. That is an inference. It stays revenue.
- **Sources:** the 2024 notes are now in `data/budget notes/` as `2024.Toronto and Region Conservation Authority.backgroundfile-242320.pdf`.
- **Who has checked it:** say what the cbrief-008 review covered, and that these fixes haven't been reviewed. Update the same statements on the 2026 page and in `README.md` and `CLAUDE.md`.

### 2. Revisions

- The published 2026 file is revision 1. Its sha256 is `73bdec9602a1cf9dd1ab656fadb82719265ad80a8500ae13df58c971b4207d29`, and it has been in git since commit `f92d3ba`. Don't change, move or rename it.
- Every later revision is a file of its own, with the number in its name, such as `2026.pro-forma-normalized-statement.revision-2.ods`. The number is also at the top of the Statement sheet.
- A new year starts at revision 1, with the number in the file name.
- Keep a small table of published revisions (year, number, file, sha256, date). The script refuses to write over a file that is in it, and stops if a listed file is missing or has changed.
- Until a revision is published, it can be rebuilt as often as needed.

### 3. List of changes

Add a "Changes" sheet. For each revision it gives the date and what changed, including every figure that moved, with its old and new amounts. Work out the figures by comparing the two files, not from memory. If no figure moved, say so.

### 4. Wording on every spreadsheet

- Under the title: "$ millions, nominal (not adjusted for inflation)". Keep the part in brackets, because "nominal" is easy to confuse with "normalized".
- Beside the source: "Contains information licensed under the Open Government Licence – Toronto", with a link to <https://open.toronto.ca/open-data-licence/>.

### 5. Both years

Make the script work for 2025 as well as 2026. Its notes, rule names, bridge steps and open items are written for 2026, with amounts and row numbers in the text. Move what differs by year out of the code, or into one clearly separate block per year. Take the 2025 text from the 2025 page. Where a note quotes an amount, work it out from `output/` or check it against `output/`.

2025 has three classification rules and two group rules that 2026 lacks: C20, C21, C22, E11 and R21. The bridge from the City's totals has to cover them.

**Output:** the two pages, `README.md` and `CLAUDE.md` (status only), `data/products/2026.pro-forma-normalized-statement.revision-2.ods`, `data/products/2025.pro-forma-normalized-statement.revision-1.ods`, the table of revisions, the script, and proposed wording for `CLAUDE.md`.

**Checks**
- `output/` and `mappings/` are unchanged.
- Every figure added to a page is in `output/`, the workbook or the cited PDF page, checked by script.
- Revision 1 still has the sha256 above.
- The script refuses to write over it, and over any other published revision (tested in a scratch copy).
- Every total read back from each `.ods` matches `output/`.
- Every 2026 figure in revision 2 equals the one in revision 1.
- Look at every sheet of both files as an image, for cut-off text.

**Out of scope**
- Uploading to Google Drive or changing anything there. The planner does that after the review, with Henrik's approval.
- The pointer line at the top of the published Google Sheet. Henrik can add it once revision 2 is out.
- Changes to mappings or `output/`, and changes to the pages beyond section 1.

**Done when:** both files exist and pass the checks, revision 1 is untouched, and the queue and Report are updated.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
