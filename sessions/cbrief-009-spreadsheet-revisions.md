---
title: Fix the 2025 page's wording, give the spreadsheets revision numbers, and add 2025
status: done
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

- **Model and usage:** Claude Opus 5.5, 2026-12-19. No `/usage` reading was taken. From `ai-scripts/session_usage.py`, shortly before this Report: 27 replies, 4,055 new input tokens, 399,484 written to cache, 2,410,383 read from cache, 62,655 output, 19 minutes of working time. The session's context was summarized once along the way.
- **Built:**
  - **Pages:** the 2025 page's fixes from section 1. On both pages, the tax rebate paragraphs now lead with the detailed budget's figure. Status lines in `README.md` and `CLAUDE.md`.
  - **Figure preference, checked on both pages:** besides the tax rebates, I changed two places on the 2025 page. Planning Act money now says how far the book's figure is from the detailed budget's, and the table of restricted funds says that its amounts come from the book. The other places already led with the detailed budget's figure.
  - **Spreadsheets:** `data/products/2026.pro-forma-normalized-statement.revision-2.ods` and `data/products/2025.pro-forma-normalized-statement.revision-1.ods`. Neither is listed as published yet.
  - **Table of published revisions:** `data/products/revisions.csv`. It lists 2026 revision 1.
  - **Script:** `scripts/export_products.py YEAR` builds the next revision. `--published` adds a built file to the table. Every run first checks the files in the table.
  - **Words:** `scripts/product_notes.py`, new, with one block per year. The script works out the amounts in the notes from `output/`, and refuses typed ones. Amounts found only in a PDF are listed with their page.
- **Check results:**
  - **Unchanged:** `output/`, `mappings/`, `working/` and `data/summaries/` have no changes in git. Revision 1 still has its sha256, `73bdec96…07d29`.
  - **Totals:** the script read back 90 totals from the 2025 file and 88 from the 2026 file, and all match `output/`. A separate script compared the Statement lines, the group rules and every row with `output/`. It found no difference.
  - **Revision 2 against revision 1:** no figure moved. The export script compares them by label, and the separate script compared them by position. Only the text listed on the Changes sheet differs, apart from layout and the order of the opening lines.
  - **Break tests, in a scratch copy:** stopped, with nothing written, were a published file that had changed or was missing, a missing table, numbers that skip, a target already in the table, a typed amount or count in a note, a wrong row number or label, a wrong typed figure, a rule missing from the bridge, and a revision with no list of changes. After revision 2 was listed as published in the copy, the next run left it alone and built revision 3. One figure that I had moved on purpose was on its Changes sheet, with old and new amounts.
  - **Page figures:** every figure added to the pages is in `output/` or on the PDF page cited, or is the difference or sum of two that are.
  - **Images:** I looked at every sheet of both files. For Rows, I looked at the first page only. The rule list was too wide for its column on the 2025 bridge, which is fixed. No text is cut off.
- **What the brief got wrong:** nothing. The work turned up two things:
  - **A 3-cent gap in 2025.** Charges between City divisions leave 3 cents, so adding up only the groups shown missed the total in `output/`. The check stopped the file. The total now includes the 3 cents, and a note says so. In 2026 they come to exactly zero.
  - **The 2025 page gives the TTC's "Other Expenses" as $253.7 million.** That is the conventional service only. With Wheel-Trans it is $267.9 million, which is what the new spreadsheet says. The 2026 page and spreadsheet include both. I left the 2025 page alone, because the brief limits the changes to it.
- **Choices I made:**
  - The note on federal support said "about three quarters" is for child care. It now gives the amount, so that the script can work it out. The Changes sheet lists this.
  - Property tax that the City may pay itself stays a typed 52.9 for 2026, so that no figure moves, and the script checks it against the rows. For 2025 it is a formula. 2026 could change to one in its next revision.
- **Left out, and why:** Google Drive, the pointer on the published Google Sheet, mappings and `output/`, as the brief says.
- **Decisions still needed from Henrik:**
  - **The wording for `CLAUDE.md` below.** I haven't applied it.
  - **The TTC figure on the 2025 page:** change it to $267.9 million, or say that it leaves out Wheel-Trans?
  - **Publishing:** after the review, run `--published` for each file that is shared. Don't rebuild between the review and that, because each build shows a new time and so has a new checksum.
- **What the skill should learn** (not added yet):
  - A line left out because it "comes to zero" can still hold cents in another year. Include it in the total anyway, and check totals to the cent, not as displayed.
  - Work out amounts quoted in notes from the data each time. Then a sentence copied from another year can't keep that year's figure.
  - The rules on debt servicing lines and on preferring the detailed budget's figure are already in the skill.

### Proposed wording for `CLAUDE.md`

In the table of data layers, replace the `data/products/` row:

```
| `data/products/` | Formatted spreadsheets for people to read (2025 and 2026 so far), in OpenDocument format (.ods). Totals are formulas over the rows, checked against `output/`. Each published revision keeps its own file, and `revisions.csv` lists them with their checksums. Never change, move or rename a listed file. The words are in `scripts/product_notes.py`, one block per year | `scripts/export_products.py` only |
```

In the setup commands, replace the last block:

```
# Build the next revision of a year's formatted statement in data/products/ (needs LibreOffice).
# When the year's files in output/ change, list the change in scripts/product_notes.py and run it again.
# It never writes over a published revision.
.venv/bin/python scripts/export_products.py 2026

# After the file has been reviewed and shared, list it as published. Don't rebuild in between.
.venv/bin/python scripts/export_products.py 2026 --published
```

## Review

_(added by a fresh session)_
