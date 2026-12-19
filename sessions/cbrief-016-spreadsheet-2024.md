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

_(added by a fresh session)_

- **sha256 of the file reviewed:**
- **Figures recomputed from `output/` and the original files:**
- **Words checked against the page and its sources:**
- **The script's checks:**
- **Problems and follow-ups:**
