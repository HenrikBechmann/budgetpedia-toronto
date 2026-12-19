---
title: Give the formatted spreadsheets revision numbers, and add 2025
status: waiting on cbrief-008
written: 2026-12-19
written_at: 0e2dd9a
depends_on: cbrief-008 and its review
---

# cbrief-009: Give the formatted spreadsheets revision numbers, and add 2025

## Brief

**Goal:** each published spreadsheet keeps its own file and a revision number, and says what changed since the last one. 2025 gets its first formatted spreadsheet. No 2026 figure changes.

**Why:** Henrik linked the 2026 spreadsheet from Bluesky on 2026-12-19, so that version has to stay as it is. Later versions are marked with a revision number.

**Inputs**
- `scripts/export_products.py`, whose notes describe 2026 only
- `output/2025.*`, `output/2026.*` and the approved group rules for both years
- `docs/2025-budget-restated.md` and `docs/2026-budget-restated.md`, for the wording of the notes
- `data/products/2026.pro-forma-normalized-statement.ods`, the published version

**Approval:** Henrik, 2026-12-19: the revision numbers and list of changes ("yes, add revision numbers and the change list to the next brief"), the City's licence notice, and the word "nominal". Changes to the rebuild instructions in `CLAUDE.md` need Henrik's approval of the wording.

### 1. Revisions

- The published 2026 file is revision 1. Its sha256 is `73bdec9602a1cf9dd1ab656fadb82719265ad80a8500ae13df58c971b4207d29`, and it has been in git since commit `f92d3ba`. Don't change, move or rename it.
- Every later revision is a file of its own, with the number in its name, such as `2026.pro-forma-normalized-statement.revision-2.ods`. The number is also at the top of the Statement sheet.
- A new year starts at revision 1, with the number in the file name.
- Keep a small table of published revisions (year, number, file, sha256, date). The script refuses to write over a file that is in it, and stops if a listed file is missing or has changed.
- Until a revision is published, it can be rebuilt as often as needed.

### 2. List of changes

Add a "Changes" sheet. For each revision it gives the date and what changed, including every figure that moved, with its old and new amounts. Work out the figures by comparing the two files, not from memory. If no figure moved, say so.

### 3. Wording on every spreadsheet

- Under the title: "$ millions, nominal (not adjusted for inflation)". Keep the part in brackets, because "nominal" is easy to confuse with "normalized".
- Beside the source: "Contains information licensed under the Open Government Licence – Toronto", with a link to <https://open.toronto.ca/open-data-licence/>.

### 4. Both years

Make the script work for 2025 as well as 2026. Its notes, rule names, bridge steps and open items are written for 2026, with amounts and row numbers in the text. Move what differs by year out of the code, or into one clearly separate block per year. Take the 2025 text from the 2025 page. Where a note quotes an amount, work it out from `output/` or check it against `output/`.

2025 has three classification rules and two group rules that 2026 lacks: C20, C21, C22, E11 and R21. The bridge from the City's totals has to cover them.

**Output:** `data/products/2026.pro-forma-normalized-statement.revision-2.ods`, `data/products/2025.pro-forma-normalized-statement.revision-1.ods`, the table of revisions, the script, and proposed wording for `CLAUDE.md`.

**Checks**
- Revision 1 still has the sha256 above.
- The script refuses to write over it, and over any other published revision (tested in a scratch copy).
- Every total read back from each `.ods` matches `output/`.
- Every 2026 figure in revision 2 equals the one in revision 1.
- Look at every sheet of both files as an image, for cut-off text.

**Out of scope**
- Uploading to Google Drive or changing anything there. The planner does that after the review, with Henrik's approval.
- The pointer line at the top of the published Google Sheet. Henrik can add it once revision 2 is out.
- Changes to mappings, `output/` or the pages.

**Done when:** both files exist and pass the checks, revision 1 is untouched, and the queue and Report are updated.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
