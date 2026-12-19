---
title: Apply the 2023 review's follow-ups, and disclose the Exhibition Place pairs on all four pages
status: done
written: 2026-12-19
written_at: fc582db
depends_on: cbrief-018, with its Review
---

# cbrief-019: Apply the 2023 review's follow-ups

## Brief

**Goal:** the explanation pages disclose both Exhibition Place pairs, the 2023 page has its best evidence, and nothing in the project still says that 2023 is unreviewed. The 2023 spreadsheet comes next, and its notes will repeat the page's, so the page has to be right first. Only words change. No figure, label, rule or group does.

**Inputs**

- The Report and Review in [cbrief-018](cbrief-018-restate-2023.md)
- `docs/2023-budget-restated.md`, and the pages for 2024, 2025 and 2026
- `working/{year}.operating-budget.csv` and `output/{year}.normalized-budget.csv`, 2023 to 2026
- `mappings/2023.classification.csv`, rule D02
- `data/budget books/2023.95f8-2023-City-of-Toronto-Budget-Summary.pdf`, PDF pp. 103, 134 and 136
- `data/financial reports/2023.95d9-2023-City-of-Toronto-Financial-Report.pdf`, PDF p. 83
- `README.md`, `CLAUDE.md`, `notes/known-data-problems.md`, `.claude/skills/prepare-budget-year/SKILL.md`

Check each row and PDF page yourself before writing. If one doesn't support a sentence below, don't write it. Say so in the Report.

**Approval**

- Henrik approved all of this on 2026-12-19, in the planner session. That includes the new wording for D02's reason and the changes to `CLAUDE.md`.
- *Treatment of the Exhibition Place pairs:* both stay as they are for now. Henrik will decide later, for all years together. Don't change a rule.

### Part 1: the Exhibition Place pairs

Each pair is a revenue row and an expense row in the same service, with exactly the same amount.

| Year | `Sundry Revenue` and `Miscellaneous`, in Exhibition Place Asset Management | Grant and `Miscellaneous`, in Exhibitions & Events |
|---|---|---|
| 2023 | $3,773,111 (rows 3625 and 3597) | $969,110 (rows 3630 and 3616) |
| 2024 | $3,575,943 (rows 3395 and 3391) | $969,110 (rows 3419 and 3415) |
| 2025 | $3,662,811 (rows 3836 and 3829) | $969,110 (rows 3860 and 3853) |
| 2026 | No match: $3,731,327 of revenue (row 3641), $4,407,928 of expense (row 3634) | $969,110 (rows 3664 and 3658) |

The larger pair also matches in 2022 ($3,801,300, rows 18543 and 3313). The planner found no such pair in 2019 to 2021. The $969,110 pair is in every year from 2019 to 2026. Labels differ slightly between years, so quote each year's own.

1. **2023 page:** add the larger pair beside the paragraph on the $969,110 grant, under "Weak points".
2. **2024 and 2025 pages:** add both pairs.
3. **2026 page:** add the $969,110 pair. Say that the other two rows no longer match, if it helps the reader.

On each page:

- Say what the files show: the amounts match. That the rows are linked is our inference. The files don't say whether it's one part of the City paying another, or outside money passed on.
- The evidence is stronger for the grant. The 2023 budget notes list "Other Subsidies (City Fundings)" (PDF p. 11). Look for the same in the saved notes for other years, and don't cite the 2023 notes as if they covered them.
- Say what it would change: if the money is internal, revenues and expenses are each too high by that amount. The surplus is the same either way.
- If the page has a table of judgement calls that lists the grant, add the larger pair to it.

### Part 2: the 2023 page

1. **Debt interest:** under the evidence table in change 2, say that $80M of the $421M is Toronto Community Housing's, and that the City's own interest on long-term debt was $333M (2023 financial report, PDF p. 83). Our estimate is $341.6M. Those are the report's actuals and ours is a budget, so say so.
2. **Toronto Atmospheric Fund:** replace "The book's tables don't have it" with what the book says: "*Budget figures don't include Toronto Atmospheric Fund" (PDF p. 134). Add that the book gives the fund's own 2023 budget separately, $9.4 million of revenue and the same of gross expenditures (PDF p. 136), which matches our rows.
3. **Land transfer tax:** the $3.7M difference was already there in 2022. The row is $944,020,547.41 in both years, and the book has $947,691 thousand for both (PDF p. 103). We still can't explain it.
4. **Planning Act row 5753, $150,000.05:** the same program has an expense of $150,000 labelled "Section 37/45 Payments To 3rd Parties" (row 5747). INFERENCE: the money is passed on to someone outside, which supports counting it as outside revenue. Mark it as our reading.
5. **Who has checked it:** a separate Claude session has now reviewed the figures and the page. Change the top of the page and the section itself. Say what that review covered and what it didn't, from its own words. List anything that this brief adds as not yet reviewed. Keep saying that no separate person has reviewed it. The review couldn't test the link for agenda item 2023.MPB4.1. Henrik opened it on 2026-12-19 and it works.

### Part 3: the spreadsheet links

Add a line at the top of the 2025 and 2026 pages that links to the published spreadsheet, worded like the one on the 2024 page. Take the links from the table in [agenda.md](agenda.md). For 2026, link to revision 2 and say that revision 1 is an earlier version.

### Part 4: project files

1. **`mappings/2023.classification.csv`, D02's reason:** change "Includes 22 negative rows, -44,270,002.16 in all" to "Includes 21 negative rows, -44,270,001.93 in all". The other one, row 14444 (-0.23), is caught by C02. Change nothing else in the row.
2. **`CLAUDE.md`:**
   - Status: 2023 was built by cbrief-018 and reviewed (2026-12-19). It has no spreadsheet yet. Correct the sentence on which briefs were reviewed. The skill has now been used on 2025, 2024 and 2023.
   - Known problems: the special levies explain the difference in totals for 2024 to 2026, and the levies and the Atmospheric Fund explain it for 2023. 2019 to 2022 haven't been checked.
3. **`README.md`:** 2023 has been reviewed. It has no formatted spreadsheet yet.
4. **`notes/known-data-problems.md`:** add
   - the two Exhibition Place pairs, with the table above and the 2019 to 2022 rows
   - the City's list of corporate contributions to reserves for 2023 (Appendix 3), which is exactly $1,000,000 more than rows 217, 219 and 5719 together. The likeliest reading is that its $1,994,000 for the police is in row 5719. It changes no figure
5. **The skill:** the five lessons under "What the skill should learn" in cbrief-018's Report, one for step 4, one for step 6 and three for step 8. Also two general ones:
   - look for revenue rows that exactly match an expense row in the same program, and follow a pair across years before deciding what it is
   - when testing that a script refuses a changed file, also try it with the changed file's own checksum (from cbrief-017's Report)

**Output:** the files named above, and this brief's Report. Nothing in `output/`, `data/` or `working/`.

**Checks**

- `normalize_year.py 2023` runs and leaves every file in `output/` unchanged. It fails if the D02 edit touched more than words.
- `data/products/*.ods` still match `data/products/revisions.csv`, and `data/MANIFEST.sha256` passes.
- `mappings/2023.classification.csv` differs from the last commit in one row and one column.
- Every figure, row number, quote and PDF page added is tested against the files by script where possible. Check a PDF figure on the exact page cited.
- The links added open, and go to the right year's file.
- `grep` finds no remaining sentence that says 2023 is unreviewed, except in finished briefs.

**Out of scope:** changing how any row is treated, the 2023 spreadsheet, rebuilding a published spreadsheet, uploading anything.

**Done when:** all four parts are in, the checks pass, and the Report lists any sentence left out and why. Then it needs a short review in a fresh session.

## Report

_(session "Cbrief 019", Claude Opus 5.5, 2026-12-19)_

**In short:** all four parts are in, and every check passed. Only words changed. No sentence that the brief asked for was left out, but one is qualified: the evidence that the $969,110 grant is City money is thinner than the brief says. There is one question for Henrik. The new wording needs a short review in a fresh session.

### What changed

- **2023 page:**
  - the larger Exhibition Place pair, under "Weak points" and in the table of judgement calls
  - the City's own debt interest, the Atmospheric Fund, the land transfer tax, and Planning Act row 5753
  - who has checked it, with a list of what hasn't been reviewed yet
- **2024 and 2025 pages:** both pairs, under "Weak points".
- **2026 page:** the grant, and a note that the other two rows no longer match.
- **2025 and 2026 pages:** links to the spreadsheets at the top. 2026 links to revision 2, and names revision 1 as an earlier version.
- **Project files:** D02's reason, `CLAUDE.md`, `README.md`, `notes/known-data-problems.md` and the skill, as the brief lists.

### The qualified sentence

The brief says that the evidence is stronger for the grant, because the 2023 budget notes list "Other Subsidies (City Fundings)" (PDF p. 11). The category is there, but the table has amounts in it only for 2020 ($14,597.8 thousand) and 2021 ($14,416.5 thousand). It is blank for the 2022 budget and projection, and for the 2023 budget. The 2026 notes have no such category (PDF p. 17). We have no Exhibition Place notes for 2024 or 2025. All four pages say what applies to them.

### Beyond the brief

- **The skill, step 4:** an existing sentence said that the grant "is City funding in its notes". I corrected it, for the same reason.
- **"Not reviewed yet":** the 2024, 2025 and 2026 pages now list what this brief added.
- **Sources:** the 2023 Exhibition Place notes are added to the lists on the 2024, 2025 and 2026 pages.

### Checks

| Check | Result |
|---|---|
| `normalize_year.py 2023` | Exit 0. Every file in `output/` has the same checksum before and after |
| `mappings/2023.classification.csv` | Differs from the last commit in one row (D02) and one column (the reason) |
| D02's new count, from `output/` | 21 negative rows, −44,270,001.93. Row 14444 (−0.23) is under C02 |
| Published spreadsheets | All four `.ods` files match `revisions.csv` |
| `data/MANIFEST.sha256` | All 146 files match |
| Exhibition Place pairs | Every amount, row number, label and service matches, 2019 to 2026. There is no larger pair in 2019 to 2021 |
| Land transfer tax, Planning Act and Atmospheric Fund rows | Match |
| PDF figures and quotes | Each is on the exact page cited |
| Appendix 3 | The list's unmatched lines come to $33,892,182, and rows 217, 219 and 5719 to $32,892,182.36. The difference is $1,000,000, to the dollar |
| Links added | All open. The Google ones have the right year and revision in their titles |
| Links within the pages | All go to a heading that exists |
| "2023 is unreviewed" | No sentence left, except in finished briefs and this one |
| Files changed | Nothing in `output/`, `data/` or `working/` |

The conversation was summarized partway. Afterwards I ran `normalize_year.py`, the manifest check and the script that tests the pages again, on the finished files, with no failures. I also read the new passages again. The links were opened only once, before the summary.

### Decision needed from Henrik

- **Correct D01's reason for 2023 too?** It says that the program's budget notes "call" row 3630 City funding. They name a category, but show no amount in it for 2023. The brief allowed a change only to D02, so I left it. *Recommendation:* yes, change "which the program's budget notes call City funding" to "which may belong to the category that the program's budget notes call City funding, though they show no amount in it for 2023". It changes no figure.
  - **Approved (Henrik, 2026-12-19)**, in the planner session, with the recommended wording. The planner made the change before the review.

### What the skill should learn

- Before relying on a category's name in a table, check which years have amounts in it. This is already in step 4, in the corrected sentence.

### Model and usage

Claude Opus 5.5 (`claude-opus-5-5`), from `ai-scripts/session_usage.py this`. No `/usage` percentage was taken.

| Reading | Replies | New input | Cache written | Cache read | Output | Working time |
|---|---:|---:|---:|---:|---:|---:|
| End | 21 | 3,117 | 318,921 | 1,926,286 | 35,286 | 6 min |

The reading leaves out this Report's final edits, the commit and the message to the planner.

## Review

_(fresh session "Cbrief 019 review", Claude Opus 5.5, 2026-12-19)_

**Result:** the work is sound, and everything in the brief was done. Only words changed, and I found no wrong figure, row number, quote, page number or link. There is one follow-up that matters: the City's own table puts the $969,110 grant under sundry revenue, not City funding, so four pages, the notes, the skill and rule D01 lean too far towards City money. Three others are small. None changes a figure. I fixed nothing.

**What I checked**

- **Exhibition Place pairs:** I read all eight workbooks with my own code. Every amount, row number, service and label in the pages and the notes matches. There is no larger pair in 2019 to 2021, and none in 2026.
- **Other pairs:** I looked in every program and year for a revenue row of $250,000 or more that equals an expense row. In 2023 to 2026, almost all the others involve reserves, capital, recoveries or internal charges. The exception is $400,000 in Financial Operations and Control in 2025 (rows 4829 and 4667), a round amount that may be a coincidence.
- **PDF evidence:** the debt interest, the Atmospheric Fund, the land transfer tax and the Planning Act labels are all on the pages or rows cited. I read the two Exhibition Place tables as images, because their text comes out in the wrong order.
- **Who has checked it (2023):** it says what the cbrief-018 review covered and what it didn't, in line with that review's own words.
- **Mappings:** since the brief was written, two cells have changed, the reasons for D01 and D02. D02's new count is right: 21 negative rows, −44,270,001.93.
- **Rebuild:** `normalize_year.py 2023` exits 0 and leaves every file in `output/` the same, with both new reasons in place.
- **Files that must not change:** nothing in `output/`, `data/`, `working/` or `scripts/` changed. All 146 source files and the four published spreadsheets match their checksums.
- **Links:** all eight that were added open. The Google ones have the right year and revision in their titles, and the two PDFs are identical to our copies. Links within the pages all go to a heading that exists.
- **Stale wording:** no sentence still says that 2023 is unreviewed, except in finished briefs.
- **The skill:** the five lessons and the two general ones are there.

**Not checked:** whether the links to the spreadsheets work for someone who isn't signed in to Google in a browser (a script opened them without signing in), and the parts of the pages that this brief didn't change.

**Problems and follow-ups**

**1. The City's notes count the $969,110 grant as sundry revenue, not as City funding.** The pages say that the notes show no amount under "Other Subsidies (City Fundings)" for 2023. That's true, but the same table shows where the money is. Its "Sundry and Other Revenues" line equals our rows only if the grant is included:

| Budget | `Other Recoveries` + `Sundry Revenue` + grants | The notes' "Sundry and Other Revenues", $ thousands | Source |
|---|---:|---:|---|
| 2022 | 17,772,458 | 17,772.5 | 2023 notes, PDF p. 11 |
| 2023 | 18,224,747 | 18,224.7 | 2023 notes, PDF p. 11 |
| 2025 | 17,150,153 | 17,150 | 2026 notes, PDF p. 17 |
| 2026 | 33,448,673 | 33,449 | 2026 notes, PDF p. 17 |

- The 2026 grants are two rows: $969,110 (row 3664) and $748,749 (row 3640). The other years have only the $969,110.
- So the notes don't support reading the grant as City money. What is left is the label, "municipal" in 2019 to 2024, and the matching expense. It may still be City money, but the files don't show it.
- Affected: the weak points on all four pages, `notes/known-data-problems.md`, step 4 of the skill, and D01's reason for 2023, which says that the grant "may belong to the category that the program's budget notes call City funding".
- *Suggested fix:* say that the notes count it under "Sundry and Other Revenues", with the sum as evidence. Drop "more likely to be City money" on the 2024 and 2025 pages and in the notes. On the 2023 page, the reason given for calling the larger pair's evidence weaker needs the same change. The 2025 page says that we have no 2025 notes, but the 2026 notes give the 2025 budget.

**2. A second version of the reserve list rules out one explanation of the $1,000,000.** `notes/known-data-problems.md` says that the list is headed "2023 Tabled", so the approved amounts may differ. We also have the list headed "2023 Mayor's Proposed" (`2023.Mayor's Proposed Budget Corporate Accounts Reserve Contributions and Withdrawals.backgroundfile-234125.pdf`, PDF p. 1). It has the same five amounts and the same total. So the mayor's version doesn't explain the difference, though a later change by Council still could.
- *Suggested fix:* add one sentence to the note.

**3. One sentence on the 2026 page is stronger than it needs to be.** After saying that the larger pair no longer matches, it says "So nothing in the 2026 file suggests that they are the same money." The expense is larger than the revenue, so part of it could still be linked, as in the four years before.
- *Suggested fix:* "The 2026 file alone doesn't show a link."

**4. Wording to update after this review.**
- "Not reviewed yet" on all four pages lists additions that this review has now covered. On the 2025 and 2026 pages, I checked only what this brief added, not the earlier items in that paragraph.
- The 2023 page's list of notes on revenue says "One grant may be the City's own money" (under "About these groups"). It could mention the larger row too.

**Questions for Henrik**

1. **Make follow-ups 1 to 4 before the 2023 spreadsheet is built?** *Recommendation:* yes, because the spreadsheet's notes will repeat the page's. It is a small wording job.
2. **Change D01's reason for 2023 again?** *Recommendation:* yes. Replace "which may belong to the category that the program's budget notes call City funding, though they show no amount in it for 2023" with "which the program's budget notes count under Sundry and Other Revenues, not under their category for City funding". It changes no figure.

**What the skill should learn:** when a category that we expected to hold an amount is blank, add up the table's other lines to find where the City put it. A blank shows only where the money isn't.
