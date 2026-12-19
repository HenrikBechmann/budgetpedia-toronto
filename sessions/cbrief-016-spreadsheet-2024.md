---
title: Build the 2024 spreadsheet, and close the last gaps in the script's checks
status: done
written: 2026-12-19
written_at: 4177e25
depends_on: pbrief-003 (approved 2026-12-19). Can run at the same time as cbrief-015 and pbrief-004
---

# cbrief-016: Build the 2024 spreadsheet, and close the last gaps in the script's checks

## Brief

**Goal:** a draft of the first 2024 spreadsheet, ready for review. The 2024 page has its two wording changes, and the spreadsheet script has the three fixes from the cbrief-010 review.

**Inputs**
- `output/2024.*.csv` and the approved `mappings/2024.*.csv`.
- `docs/2024-budget-restated.md`, with the sources it cites.
- `scripts/export_products.py` and `scripts/product_notes.py`. The 2025 and 2026 blocks are the models for 2024.
- `data/products/revisions.csv`.
- The Reviews of [cbrief-010](cbrief-010-spreadsheet-checks.md) and [cbrief-014](cbrief-014-wording-2024.md), and the Report of [cbrief-009](cbrief-009-spreadsheet-revisions.md), which built the first two files this way.

**Approval:** the 2024 mappings were approved on 2026-12-19 (pbrief-003). Henrik approved the script fixes, the two wording changes and this brief the same day. Henrik hasn't approved publishing the file.

### 1. The script's checks (`scripts/export_products.py`)

- **The reviewed file's checksum.** `--published` takes the sha256 of the file that was reviewed, and stops if it is missing or doesn't match. Each build prints the file's sha256, so that a review can quote it.
- **Order of work.** The script's instructions say to list a revision as published before editing the wording for the next one.
- **The typed-amount check.** It should also catch "per cent", "dollars", "thousands", "millions" and "billions" where the number is a word or is missing, and "12 row". It should allow a year before "rows" ("2024 rows"), and council item numbers such as `2026.MPB38.1`. If a rule would catch ordinary wording that is already in the notes, report it and propose the narrowest rule that works.

### 2. The words (`scripts/product_notes.py`)

- **Add a 2024 block.** Write it from the 2024 page, and check every sentence against that page and `output/`. Don't carry over a 2025 or 2026 sentence because it sounds right. These differ in 2024; check each one:
  - Debt interest is estimated at 42% of debt charges.
  - Row 5218, $250.3M: expected federal money for sheltering refugee claimants. This is our inference, so the note has to say so.
  - Row 5191, $27.4M: an unexplained recovery that lowers expenses.
  - Shelter rentals (rule E12) are outsourcing. Rule E13 covers general financial expenses.
  - Outside money labelled as reserve fund draws: development charges, Planning Act money and provincial gas tax. Row 5209 holds $91.6M of gas tax and $878,400 that stays a draw.
  - The CreateTO dividend, $30.0M.
  - Recoveries from capital, −$250.2M, are in a category of their own.
- **State the two principles in the shared notes:** separate the internal transfers, and offset recoveries and discounts, with the test for an offset. Use the meaning on the explanation pages ("The idea behind it"). This also changes the words for the next 2025 and 2026 revisions, so add it to their lists of changes.

### 3. The 2024 page

- **The $250.3 million section.** Replace "Two of those budgets aren't the approved ones." with: "Most programs' budgets changed during the year, while the total stayed the same. Two of the largest changes nearly match." After the table, add: "The other large drop, $188.2 million, is in Other Corporate Expenditures. The report doesn't link it to any other change." Check both statements against the year-end report first.
- **Parking tags as a whole.** In the first bullet under the table, add: "That note's own result for 2024 is $47.7 million, the same as ours (PDF p. 3)." The note is the City's 2025 Briefing Note 9. Check the figure in its Table 4, which is a picture.
- **Who has checked it.** The cbrief-014 review has covered the later changes and the parking tags table, so "Not reviewed yet" is out of date there. Mark this brief's two changes as not reviewed yet.
- **No link to the spreadsheet yet.** The planner adds it after Henrik publishes the file.

### 4. The skill (`.claude/skills/prepare-budget-year/SKILL.md`)

Add two lessons from the cbrief-014 review, and bring any instruction for `--published` into line with section 1:
- When evidence comes from the Budget column of a year-end variance report, say how many other budgets changed, and show the largest changes that don't fit the explanation.
- When a finding corrects one year's wording, search the other years' pages and mapping reasons for the same claim.

**Output**
- `data/products/2024.pro-forma-normalized-statement.revision-1.ods`, as a draft.
- The two scripts, the 2024 page and the skill.

**Checks**
- **Figures:** the script's own comparison with `output/` passes. A separate throwaway script compares every statement line and every row too. Expected: 18,595 rows, revenues $15,427.0M, expenses $13,788.1M, operating surplus $1,638.9M.
- **Amounts in the notes:** each one is worked out from `output/`, or is listed with its PDF page.
- **Break tests, in a scratch copy:** repeat the cbrief-010 review's hand-edited drafts and its draft that was rebuilt after a review. Add a missing checksum, a wrong checksum, and each kind of typed amount from section 1. Each must stop with nothing written or listed. Then list an unchanged draft with the right checksum, which must work.
- **2025 and 2026:** build their next revisions in the scratch copy only. No figure may change from the published files. Don't leave these files in `data/products/`.
- **Published files:** all three still match `revisions.csv`. `output/`, `mappings/`, `working/` and `data/summaries/` are unchanged.
- **Images:** look at every sheet, and at the first and last pages of Rows. No text is cut off. The sheets show that the figures are nominal, the statement base, revision 1, the date and time, and the credit to Budgetpedia and Henrik Bechmann.
- **Formulas:** the totals are formulas, and no cell shows an error.

**Out of scope**
- Listing the 2024 file as published, uploading it, or editing anything on Drive. After the review, the planner asks Henrik.
- Rebuilding the 2024 file once the Report gives its checksum. The review has to be of that exact file.
- New published revisions for 2025 or 2026, the figures, the mappings and `CLAUDE.md`.
- Any file that belongs to cbrief-015 or pbrief-004.

**Done when**
- The draft is in `data/products/`, and the Report gives its sha256.
- Every check above is reported with its numbers.
- The Budgetpedia Agenda session has been told, with any questions for Henrik.

## Report

_(2026-12-19)_

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). I took no reading at the start, so the figures below are for the whole session, read just before this Report was written. `session_usage.py`: 17:06 to 17:19, working time 13 min, 23 replies, new input 3,429, cache written 353,536, cache read 2,014,089, output 43,732.

- **Built:**
  - `data/products/2024.pro-forma-normalized-statement.revision-1.ods`, a draft made 2026-12-19 at 17:17. It isn't listed as published. **Review this exact file, and don't rebuild it:**

    `sha256 1e97f3925e0a1bf6ef3bfd4dd95dff37a1c81b0e949d1a7beb72709843f29fb4`
  - `scripts/export_products.py`:
    - `--published` needs the sha256 of the reviewed file, and stops if it's missing, malformed or different. Every build prints the sha256. The notes at the top say to list a revision before editing the wording for the next one.
    - The typed-amount check catches the new kinds. It allows council item numbers, and a year before "rows".
  - `scripts/product_notes.py`: the 2024 block, the two principles with the test for an offset, and the lines for the next 2025 and 2026 revisions.
  - `docs/2024-budget-restated.md`: the changes in section 3, with one sentence corrected (see "What the brief got wrong").
  - `.claude/skills/prepare-budget-year/SKILL.md`: the two lessons, and the new `--published` step.
  - One addition that the brief didn't ask for: the Statement sheet's source line now starts "Statement base: City of Toronto budgets." The brief's image check expects the statement base, and no sheet named it. It is in the lists of changes for the next 2025 and 2026 revisions.

- **Check results:**
  - **Figures: pass.** The script's comparison: 18,595 rows and 96 totals match `output/`. A separate throwaway script, which reads the file's XML and shares no code with ours, compared 14 columns of all 18,595 rows: 0 cells differ. It compared 23 statement lines: the largest difference is $0.00001. Revenues are $15,427.0M, expenses $13,788.1M and the operating surplus $1,638.9M, as expected.
  - **Amounts in notes: pass.** Every other amount is worked out from `output/` when the file is built. These are typed, because they come from a document. I read each page:

    | Amount | Source |
    |---|---|
    | $522M of debt principal | 2024 financial report, PDF p. 12 |
    | $250M for sheltering refugee claimants | 2024 budget book, PDF p. 103 |
    | $0.8M of development charges in row 5189 | staff's list of corporate reserve draws, PDF p. 1 |
    | $750M, the two housing corporations together | 2024 budget book, PDF p. 129 |

    The gas tax (budget book, PDF p. 109), the $33.6M and the $30.0M (agenda item 2024.MPB15.1, PDF pp. 23 and 24) and the Land Acquisition draw (reserve forecast, PDF p. 26) also match the pages that the notes cite.
  - **Break tests: pass.** Run in scratch copies. I compared checksums of everything in `data/products/` before and after each one. All 24 stopped, with nothing written or listed:

    | Test | Number | Stopped |
    |---|---:|---:|
    | Drafts edited by hand, the six from the cbrief-010 review | 6 | 6 |
    | Draft rebuilt after its review | 1 | 1 |
    | Checksum missing, wrong, too short, or in capitals | 4 | 4 |
    | Same file listed a second time | 1 | 1 |
    | Typed amounts in a note ("forty per cent", "per cent of it", "fifty dollars", "millions of dollars", "five million", "three billion", "thousands more", "two thousand", "12 row", "12 rows", "$5", "5%") | 12 | 12 |

    The edited drafts were all stopped by the checksum. I didn't test which of them the figure check would catch by itself.

    An unchanged draft with the right checksum was listed, and only `revisions.csv` changed. I repeated that with the real draft, in a scratch copy.
  - **Typed-amount rules:** one would have caught ordinary wording already in the 2026 notes, "the dollars are nominal". The narrowest rule that works is to catch "dollars" unless "are nominal" follows. Three things still get through: plain numbers ("300 jobs"), row counts written as words ("twelve rows"), and a row count that looks like a year from 2019 to 2029 ("2024 rows").
  - **2025 and 2026: pass.** Built in scratch copies only.

    | Trial | Rows | Figures on the other sheets | Moved |
    |---|---:|---:|---:|
    | 2025 revision 2 against revision 1 | 20,562 | 294 | 0 |
    | 2026 revision 3 against revision 2 | 18,044 | 283 | 0 |

    The throwaway script agrees for both.
  - **Published files: pass.** All three match `revisions.csv`. Git shows no change by this session in `output/`, `mappings/`, `working/` or `data/summaries/`. All 141 files in `data/MANIFEST.sha256` match.
  - **Images: pass.** I looked at pages 1 to 9 and 189 of 189, which are every sheet and the first and last pages of Rows. No text is cut off. Page 1 shows nominal figures, the statement base, revision 1, the date and time, and the credit. I looked at page 1 of the real draft, and at the other pages of a trial build. The text of those pages is identical in both. When printed, the last heading on page 6 of the Open items sheet is separated from its rows on page 7. That affects print only, so I left it.
  - **Formulas: pass.** 301 formulas and no cell with an error. The only typed number outside Rows is the zero for transfers on the line "The City's detailed budget".

- **What the brief got wrong:**
  - **"The report doesn't link it to any other change" is false.** It was about the $188.2M drop in Other Corporate Expenditures. The year-end report's list of pending budget adjustments (Appendix D, PDF p. 18) moves $63.6M from that line to the police budgets for a collective agreement. $61.4M of it goes to the Police Service, which is exactly the rise in that program's Budget column. About $124.7M of the drop isn't explained. The page now says: "The report lists a transfer of $63.6 million from there to the police budgets, because of a collective agreement (PDF p. 18). It doesn't link the rest to any other change."
  - The brief's other statements hold. The total, $5,303.9M, is the same in both documents. The note on parking tags gives $47.7M (2025 Briefing Note 9, PDF p. 3).

- **Left out, and why:**
  - **Toronto Community Housing as its own open item.** The 2025 and 2026 files have one, with the City's support for it. The 2024 page doesn't give that figure, so the housing corporation is covered in the item on the transfer to local boards.
  - **Listing, uploading or linking the file.** Out of scope.
  - **`CLAUDE.md`.** Out of scope, but two parts of it are now out of date. See the next section.

- **Decisions still needed from Henrik:**
  1. **The corrected sentence on the 2024 page.** Henrik approved different words. I recommend keeping the new ones, because the approved ones are false.
  2. **`CLAUDE.md`.** I recommend changing the last command to `.venv/bin/python scripts/export_products.py 2026 --published SHA256`, with the comment "Take the sha256 from the review." The old form now stops with an error. "It has no formatted spreadsheet" should become "Its spreadsheet is a draft, not published yet."
  3. **Publishing the 2024 file,** after its review.

- **What the skill should learn:** the brief's two lessons are in it. I added a third to the first one: before saying that a report doesn't explain a change, read its appendix of budget adjustments. That is how the false sentence was found.

## Review

_(fresh session, 2026-12-19)_

**Result:** the figures are sound, and the new checks work. No figure, label or rule in the file is wrong. One note cites a page that contradicts it (follow-up 1), and I recommend fixing that before the file is published. I fixed nothing.

- **sha256 of the file reviewed:** `1e97f3925e0a1bf6ef3bfd4dd95dff37a1c81b0e949d1a7beb72709843f29fb4`. It is the one in the Report. I worked on a copy, and the file in `data/products/` still has this checksum.

- **Figures recomputed from `output/` and the original files:** pass. I read the file's XML with my own script.
  - *Against the City's workbook:* all 18,585 City rows are there once, with the same labels and amounts. They add up to −$1,087,830,164.08. The other 10 rows are the approved added ones.
  - *Against `output/`:* all 18,595 rows have the same amount, type, group rule, change rule and row number.
  - *Totals, added up from the rows:* revenues $15,427,022,302.04, expenses $13,788,120,875.50, operating surplus $1,638,901,426.54. Net internal transfers are $1,638,901,426.13, so the difference is the 41 cents that the sheet mentions. Every statement line agrees.
  - *Formulas:* 301, and no cell shows an error.
  - *Other folders:* `output/`, `mappings/`, `working/` and `data/summaries/` didn't change in this work. The three published files match `revisions.csv`, and all 141 files in `data/MANIFEST.sha256` match.
  - *Images:* I looked at pages 1 to 9 and 189. No text is cut off. Page 1 shows nominal figures, the statement base, revision 1, the date and time, and the credit.

- **Words checked against the page and its sources:** pass, except for follow-ups 1 and 2.
  - *Amounts:* I worked out again every amount in the notes that comes from the rows, and all agree. I read the cited page for each amount that comes from a document, and the numbers are all there.
  - *The two principles:* they have the same meaning as on the 2024, 2025 and 2026 pages, including the test for an offset.
  - *The $250.3 million section of the page:* I compared the approved net budgets with the year-end report's Budget column. Most programs changed, and both totals are $5,303.9M. The Report is right that the brief's sentence was false. Appendix D (PDF p. 18) moves $63.55M out of Other Corporate Expenditures: $61.40M to the Police Service, $2.06M to Parking Enforcement and $0.09M to the Police Board. The new sentence is true.
  - *Parking tags:* Table 4 of Briefing Note 9 is a picture. It shows −47,732.5 for the 2024 budget, in thousands of dollars, so $47.7M is right.
  - *The skill:* both lessons from section 4 and the new `--published` step are in it.

- **The script's checks:** pass. I wrote my own tests and ran them in a scratch copy, comparing checksums of everything in `data/products/` before and after each one.

  | Test | Number | Stopped, nothing changed |
  |---|---:|---:|
  | Checksum missing, wrong, too short, in capitals, with an extra argument, without `--published`, or given for another year | 7 | 7 |
  | Draft edited by hand, with the reviewed checksum | 6 | 6 |
  | Draft edited by hand, with the edited file's own checksum | 5 | 5 |
  | Draft rebuilt after the review, or missing | 2 | 2 |
  | Typed amount in the notes; a list of changes that is missing or has one too many; same file listed twice | 4 | 4 |

  - The third line is the case that the Report says it didn't test. The figure check catches a changed amount, label, total, revision number or year by itself. It can't catch changed words, so there the checksum is the only protection.
  - The unchanged draft with the right checksum was listed, and only `revisions.csv` changed.
  - *Typed amounts:* I tried 31, and 29 were caught. "Fifty cents" and "one dollar" get through (follow-up 5). No allowed wording was caught by mistake.
  - *2025 revision 2 and 2026 revision 3,* built in scratch copies: no figure, label or rule moved from the published files.

**Problems and follow-ups**

**1. The note on Toronto Community Housing cites a page that contradicts it.** This is in the spreadsheet, under "Transfer to local boards and agencies" in Open items. It says that "the City's file doesn't include its accounts", and that including the whole corporation would raise revenues and expenses. Then it cites the 2024 budget book, PDF p. 129, for the $750M budget. That page says: "TCHC & TSHC operating budget numbers are included in the Housing Secretariat operating budget above." A reader who checks the citation will think that we missed it.

Our treatment still looks right, and the files can show it. The two corporations have $750M of revenue (p. 129), but the Housing Secretariat's whole revenue budget is $539.0M, in both the book (p. 128) and the detailed budget. So their full budget can't be in there. The 2024 page reports the book's statement, but doesn't say that it can't be true of the full budget.

- *Suggested fix in the spreadsheet:* "We treat the housing corporation as an outside organization, because no row in the City's file shows its accounts." and "Including the whole corporation would raise both revenues and expenses. It and the Toronto Seniors Housing Corporation have a budget of $750M together. The budget book says that this is in the Housing Secretariat's budget (PDF p. 129), but that budget has only $539.0M of revenue."
- *Suggested fix on the 2024 page:* after "none of its rows names either corporation", add: "The full $750 million can't be in it, because the Secretariat's whole revenue budget is $539.0 million."

**2. The spreadsheet calls all $250.3M federal money.** The page is more careful: "The other $300,000 in the row may come from somewhere else."

- *Suggested fix in the spreadsheet:* in "Federal money for refugee claimants", add "The other $0.3M may come from somewhere else."

**3. Optional, for the 2024 page: the next largest change isn't mentioned.** The TTC's net budget (conventional service) is $67.7M higher in the year-end report's Budget column than as approved. The report doesn't list a transfer for it. The new skill rule says to show the largest changes that don't fit.

- *Suggested fix:* add "The largest rise after that $250 million is the TTC's, $67.7 million. The report doesn't explain that either."

**4. Optional, for the 2024 page: the transfer to the police was still waiting for approval.** Appendix D is headed "Pending Budget Adjustments", and the report asks Council to approve it (PDF p. 2).

- *Suggested fix:* "The report asks Council to approve a transfer of $63.6 million from there to the police budgets".

**5. Minor: "cents" and "one dollar" aren't caught as typed amounts.** The Report's list of what gets through doesn't include them. The notes have neither.

**6. Once the file is settled, update "Not reviewed yet" on the 2024 page.** This review covered both additions named there. The spreadsheet also says that a review checked the figures "but not this spreadsheet". That was true when it was built. If the file is rebuilt, the sentence can say that an earlier draft of the spreadsheet was checked too.

**Not checked:** why the TTC's budget rose, beyond a search of the year-end report's text.

**Question for Henrik**

- Should the draft be corrected before it is published, or published as it is? *Recommendation:* correct it first (1 and 2, with the sentence in 6). A published file stays public, this would be the first one for 2024, and no figure would change. The new build has a new checksum, so it needs a short check: the figures against this draft, and the changed sentences. If you would rather publish now, this file's figures are safe to publish, and the fixes can go into revision 2.

**What the skill should learn** (not added yet)

- When a note cites a page for an amount, read the rest of that page for anything that contradicts the note. If something does, say so and give the evidence.
