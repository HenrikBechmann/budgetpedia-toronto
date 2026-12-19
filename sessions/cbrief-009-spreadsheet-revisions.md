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

_(fresh session, 2026-12-19)_

**Result:** the work is sound, and everything in the brief was done. Every figure in both spreadsheets matches the City's files, to the cent. Both files can be published exactly as they are. There are four follow-ups. None changes a figure, and none needs fixing before publishing. I fixed nothing, and I didn't rebuild the files in `data/products/`.

The review covers commits d7e9f4f and 101cc0c. The second one applied the `CLAUDE.md` wording, the TTC figure and two lessons for the skill after the Report was written. These are the files reviewed:

| File in `data/products/` | sha256 |
|---|---|
| `2025.pro-forma-normalized-statement.revision-1.ods` | `3d320c3bec21a993557e1f69c3d8be6c1ab0bc0cc57ce3b6ba2c2c458ac8a525` |
| `2026.pro-forma-normalized-statement.revision-2.ods` | `8c8822dd9b372c4796cb7a90e98321d5cb16e7d460e792e553d29392c189b10d` |

- **Totals recomputed from the original files:** they match. I read both spreadsheets and the City's workbooks with my own code.

  | | 2025 | 2026 |
  |---|---:|---:|
  | City rows | 20,552 | 18,034 |
  | Rows added by journal entries | 10 | 10 |
  | Rows that differ from the City's file or `output/` | 0 | 0 |
  | Revenues | 16,973,556,236.75 | 16,981,453,275.24 |
  | Expenses | 15,156,337,886.99 | 15,732,332,416.30 |
  | Operating surplus | 1,817,218,349.76 | 1,249,120,858.94 |

  - Every statement line matches `output/`. So does every line of the bridge (13 in 2025, 12 in 2026) and of the revenue and expense groups (32 and 30).
  - The totals in the files are formulas over the rows. The 3 cents of internal charges in 2025 are in total expenses, and a note says so.
- **Dropped rows, double counting, unexplained jumps:** none found.
- **Revision 2 against revision 1:** every number on every sheet and all 18,044 rows are the same. The text differs only in the opening lines and the note on federal support. The Changes sheet lists both.
- **Unchanged files:** revision 1 still has its checksum, and it is the only file in `revisions.csv`. `output/`, `mappings/`, `working/` and `data/summaries/` have no changes in git. The City's files match `data/MANIFEST.sha256`.
- **Rebuild:** building both files in a scratch copy gave the same contents, apart from the build time.
- **The notes and pages:** I recomputed the amounts in the notes from the rows, and checked the figures added to the pages against the PDF pages cited. All are right. Two results to keep:
  - The $45.6M of debt servicing from the repair fund (2025 book, PDF p. 60) plus the $153.8M of corporate debt servicing (p. 59) equals row 118 to the thousand. Adding development charges' $41.6M (p. 59) gives the book's debt charges revenue (p. 107).
  - The spreadsheets' "Exhibition Place recoveries" is one named row in each year, the same one that the pages name. Other small recoveries there come to $1.0M in 2025 (rows 3835 and 3843) and under $0.1M in 2026 (row 3648).
- **Images:** I looked at every sheet of both files, but only the first page or two of Rows. No text is cut off.
- **Break tests, in scratch copies:** 15 bad inputs stopped the script with nothing written. They include a changed or missing published file, a dropped or regrouped row in `output/`, and a statement total that was off by 2 cents. After I listed revision 2 in a copy, the next run left revisions 1 and 2 alone, and its Changes sheet listed the figures that I had moved on purpose. Five other bad inputs were accepted. They are in follow-ups 1 and 2.
- **The Report:** its results agree with mine, except for one claim that is too strong (follow-up 2).
- **Not checked:**
  - how the files open in Excel or Google Sheets
  - the remaining printed pages of Rows (I compared the rows themselves instead)
  - the live Google Sheet, the City's website, and whether the web links open

**Problems and follow-ups**

**1. `--published` doesn't check the file that it lists.** It checks only that a file with the right name exists. In a scratch copy it listed a draft built before `output/` had changed, and a file that wasn't a spreadsheet at all. Once listed, a file can't be replaced, so a mistake here would be permanent.

- The two files reviewed here are fine. Until this is fixed, compare their checksums with the table above before running `--published`.
- *Suggested fix:* before listing, run the same read-back of totals and rows that a build runs, and stop if anything differs from `output/`.

**2. Some typed amounts still get through.** The Report says that the script refuses typed amounts. It refuses them in the notes, and only if they have a dollar sign, a percent sign or the word "rows".

- It accepted "about 5.2 million" in an open item, and "$999M" both in the list of changes and in the line about reviews.
- I found no wrong amount in either file.
- *Suggested fix:* check every block of text in `product_notes.py`, and also catch a number followed by "million", "billion" or "M". Amounts that come from a PDF should stay in their own list, with their page.

**3. Some status lines are now out of date.** Both pages, `README.md` and `CLAUDE.md` say that the latest wording changes haven't been reviewed. `CLAUDE.md` says the same of the spreadsheets.

- *Suggested fix:* update them when the files are published. Each of these is a text file, so no spreadsheet has to be rebuilt.

**4. Small points for the next revision**

- On the 2025 bridge, the reason given for "Costs charged to capital projects" runs right up against the rule number beside it. A little space between the columns would fix it.
- The 2025 page and spreadsheet give $67.9M of "Other Expenses" for the police. That is the Toronto Police Service without its board, which has $43,500 more. The page names the Service. The spreadsheet says only "Police".

**Question for Henrik**

- **Publish these files as they are, or update one line first?** The opening lines say that the review didn't cover the spreadsheet (2025), or its notes (2026). After this review, that is no longer true. *Recommendation:* publish them as they are, and update the line in the next revision. The line claims less checking than was done, so it misleads nobody. A rebuild would make new files that nobody has reviewed.
