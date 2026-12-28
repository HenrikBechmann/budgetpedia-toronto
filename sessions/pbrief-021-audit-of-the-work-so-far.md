---
title: An audit of the work so far, with findings only
status: running
written: 2026-12-28
written_at: 87c651f
depends_on: none
---

# pbrief-021: An audit of the work so far, with findings only

## Brief

**Goal:** know how far the work can be relied on before anything else is built on it. The result is one list of findings, most serious first, for Henrik to decide on. The audit changes nothing else.

**Why now:** every part has been reviewed, but mostly one at a time, and each review looked at what had just changed. The eight years were last reviewed together on December 20. The codes, the lenses, the staffing figures, the all-years table and the dashboard came after that. The years were also worked backwards, from 2026 to 2019, and the method was corrected after each one.

### How it runs

- **Five parts, each in its own fresh session, one after another.** Part A comes first. Henrik can stop after any part.
- **Opus only,** for every part and any subagent (Henrik, 2026-12-28). Fable is kept for Workboxes. A session that finds itself on Fable stops before doing any work and tells Henrik.
- **Findings only.** No script, mapping, output, page or skill changes. Fixes come later, in coding briefs, once Henrik has decided which. No new dashboard features meanwhile.
- **Tell Henrik right away,** through the planner, if a published figure is wrong by enough to move a main line of a statement, or the surplus, by 1% or more. Everything else waits for the list.
- **Every finding goes in this file's Report,** with a number (A-01, B-01), where it is, the evidence, its size in dollars or rows, and a suggested fix. Also say what was checked and found right, and what couldn't be checked. Add one row for each to [findings.md](findings.md). What happens to them next is in [README.md](README.md#disposing-of-findings).
- **It can wait.** If the audit's use of Opus threatens what Workboxes needs, it's deferred (Henrik, 2026-12-28). Each part writes its results to this file as it goes, so that it can stop and be picked up later.
- **Ranks:**
  - *High:* moves a main line of a statement, or the surplus, by 1% or more, or would mislead a reader about what a figure is.
  - *Medium:* a smaller wrong amount, or a wrong label, quote, source, count or name.
  - *Low:* everything else, such as untidy files.
- **An auditor starts from the files, not from our earlier conclusions.** In parts A and B, don't read the Reports or Reviews in other briefs until your own results are written down. Then compare, and say where they differ.

**Workboxes has priority on this machine.** Ask its planner, through ours, before any build, browser, LibreOffice run or script that uses a full processor for more than a minute. Until it agrees, run short scripts only, one at a time. If it sends a hold, stop. Parts A to D should need nothing heavier. Part E does, and waits for a slot.

### Part A: the figures

Write new code that starts from the City's workbooks in `data/`. Don't read or import anything in `scripts/` or `ai-scripts/`.

1. For each year, apply the approved mappings and journal entries, and recompute the statement, the reconciliation and the table by category. Compare them with `output/`, to the cent, and compare the row counts.
2. Check that every City row appears exactly once in `output/`, with its original labels, amount and row number, and that every added row is marked `journal`.
3. Recompute these from the same base, and compare: the all-years zip, the latest published spreadsheet of each year (its cell values and formulas, read without LibreOffice), the dashboard's data files, `output/staffing.csv`, and the front page's chart figures.
4. Compare the City's own totals with the budget books, every year, and explain each difference. Do this from the PDFs before reading `notes/known-data-problems.md`.
5. Take the figures in the opening section and the result table of each yearly page in `docs/`, and check them too.

### Part B: the judgements

This is the most important part, because a wrong mapping can still add up perfectly.

1. **Sort some rows blind.** Before opening `mappings/`, take the 60 largest rows by dollars in each year, plus 40 chosen at random, and decide from the City's labels alone whether each is a revenue, an expense, an offset or a transfer. Save the answers, then compare them with ours. Report every disagreement, including those where ours turns out to be better.
2. **The same thing, treated the same way.** Make a table of every rule against the eight years. For each rule missing from some years, find out whether the City's rows changed or we did. These rules aren't in all eight: C20 to C33. Look also for rows with the same labels and different treatment.
3. **Reasons and sources.** For every rule, and every journal entry, that moves $50 million or more in any year, open the cited page. Check that it says what we say it does, about that year. Sample 40 of the smaller ones.
4. **The largest estimates.** Start with these, and add others that are found:
   - Splitting debt charges into interest and principal (J04), in every year.
   - Expected COVID-19 support (C23), 2021 to 2023.
   - Expected federal shelter funding (C21), 2024 and 2025.
   - Special levies counted as property tax, with the matching transfer to reserves (C04).
   - Costs charged to capital projects (C20), 2019 to 2025, and how 2026 differs.

   For each one, say what the surplus would be under the most reasonable alternative.
5. **The groupings.** Check the statement's groups (`{year}.groups.csv`), the program codes, and the Budgetpedia groups by function. Look for a unit whose code hides a real change in what it does.

### Part C: the known soft spots

1. The staffing estimates in `mappings/staff-positions.estimates.csv`: 70 of the 468 counts in `output/staffing.csv` are estimates. Check the method and the arithmetic of each kind.
2. The corrections made to the yearly pages after the review of December 20 (four what-ifs and one sentence), which no separate session has reviewed.
3. The six trend notes changed in version 1.6.1, also not reviewed. Then the amounts quoted in all the other notes in `trend-notes.csv` and `support-notes.csv`.
4. The "Weak points" and "Estimates and open items" sections of the eight pages. Is each still true? Is anything missing that parts A and B found? Do the eight pages say the same thing where the facts are the same?
5. The "Still open from earlier days" list in `agenda.md`: which items are settled, out of date or forgotten.

### Part D: what can be used again

Sort the method, the scripts, the checks and the two skills into three groups, with a reason for each:

- **General:** would work on any government's or organization's financial figures.
- **General after a change:** say what the change is, and how large.
- **Fits only these budget files.**

Also list what is written in code but should be in a mapping file (years, names, labels, row numbers), anything done twice in two places, and what a newcomer would need to be told.

### Part E: housekeeping

1. **Rebuild everything from scratch,** in a separate copy of the repository outside the project folder, following only the instructions in `CLAUDE.md`. Compare the result with what's in git and with the live site. *Needs a slot from Workboxes.*
2. Check `data/MANIFEST.sha256`, the checksums in `data/products/revisions.csv`, and `ai-scripts/check_drive_sources.py`.
3. Check `CLAUDE.md`, `README.md`, the skills, `CHANGELOG.md` and the notes against the files. List what's wrong, out of date or repeated, and what could be shorter.
4. Check that each brief's status is right. For example, cbrief-065 still says `running`.
5. List files and code that nothing uses. Delete nothing.
6. Say which of our checks could pass while the thing they check is wrong. Try a few planted mistakes, in a copy.

### For Henrik to judge

Every auditor here is a Claude session, and so was everyone who did the work. They may share the same blind spots, and `CLAUDE.md`, which each session reads, already says what we think. No outside reader has been arranged. So part B also gives Henrik **20 judgements to make**, chosen by dollars at stake and by how easily they could go the other way.

Each one gives the City's own words, the amount and year, and the possible treatments, with what each does to the surplus. It doesn't say which one we chose, or what the auditor thinks. Those go in a separate list, to open afterwards.

**Inputs:** `data/`, `working/`, `mappings/`, `output/`, `docs/`, `CLAUDE.md`, and both skills. Parts C to E also use the briefs and notes.

**Questions for Henrik:**
1. *How much of the dashboard is included?* Recommended: its figures, and the words that explain them. Its code and layout were reviewed with each version.
2. *Stop between parts?* Recommended: stop for Henrik after part B, since what it finds decides how much C to E matter. Otherwise go straight on.

**Deliverable:** this file's Report, one section for each part, and a combined list of findings at the top. Also `notes/2026-12-28-judgements-for-henrik.md` and `notes/2026-12-28-judgements-our-answers.md`.

**Out of scope:** fixing anything, new features, dashboard code and layout, Safari and iPhone, and anything for 2027.

**Done when:**
- Each part says what it checked, what it found and what it couldn't check.
- Every finding has a rank, evidence, a size and a suggested fix.
- The auditor's own code and saved blind answers are kept until Henrik has decided on the findings.
- Henrik has the 20 judgements, and the list to decide from.

## Approval

Approved as written, with both recommendations (Henrik, 2026-12-28). Henrik also asked for a methodical way to dispose of the findings, and said that the audit can be deferred if it threatens the Opus quota for Workboxes. Both were added to the Brief before it ran.

### Added to part B: continuity from year to year (Henrik, 2026-12-28)

Approved while part A was running, so it's here and not in the Brief. It is item 6 of part B, and has the same standing as the others. The Brief checks the notes we wrote. This looks for breaks that we missed.

1. **Find the jumps.** Before opening `trend-notes.csv`, `program-scope-changes.csv`, the code tables' `change` columns or `notes/known-data-problems.md`, list every large change between one year and the next: by statement line, program, service, category and sub-category, and staffing measure. Use the City's published names first, then our codes. A starting point for "large" is 25% and $10 million, 5% for a main line of the statement, and 10% and 20 positions for staffing. Adjust these if the list is too long or short, and say what was used. Include anything that appears or disappears.
2. **Explain each one,** with evidence: a real budget change, a relabelling or move by the City, or something we did. A pair of opposite changes of about the same size in one year suggests a move. If the files don't explain a jump, say so. Don't guess.
3. **Compare with our notes.** Which breaks have no note? Which notes describe a break that isn't there, or give the wrong years or lines?
4. **Follow the names.** For each program, service and activity that was renamed, split, merged or moved, check that the codes connect the right things, and that no money is lost or counted twice between the years. Look too for one code that joins two different things, and for two codes that should be one.
5. **Check the opening figures.** Where a budget book or budget note restates the previous year's budget, compare it with that year as we have it. A difference can show a move that the City made without saying so.

Report the jumps as a table: what, the two years, the amounts, the explanation, the evidence, and whether a note covers it. A break with no note is a finding. It ranks High if a reader comparing the two years would draw a wrong conclusion about a main line.

## Report

_(one section for each part, with the model and usage)_

### Part A: the figures

*Run 2026-12-28 on Claude Opus 5.6 (`claude-opus-5-6`), by a separate subagent. All the code is new, and nothing in `scripts/` or `ai-scripts/` was opened or imported, apart from running `ai-scripts/pdf_text.js` to get the text of PDFs. The code and working files are in `/private/tmp/claude-501/s/977680337677/scratchpad/audit-a/`, which a restart of the machine could clear.*

#### Item 1: the statements, recomputed from the City's workbooks

**All eight years match, to the cent.** I read each of the 8 workbooks, applied the year's `classification.csv` and `groups.csv` (first matching rule wins, as the skill says), added its journal entries, and compared the result with `output/`.

| Compared | How many | Differences |
|---|---:|---:|
| Statement lines, amount and row count | 196 | 0 |
| Reconciliation steps: rows, revenue, expense, transfer, total, and the reason and source text against the mappings | 270 | 0 |
| By-category rows, every column except the date | 152 | 0 |
| `expected-totals.csv`, line by line | 196 | 0 |
| `expected-classification.csv` | 229 | 0 |
| Expected rows and amounts of every rule (230 classification, 279 group) | 509 | 0 |

Each year's total is within 41 cents of zero (2024 is the largest).

**Tests that the comparison can fail.** Removing rule C19 in 2026, adding one cent to one 2022 row, dropping one 2019 row, and swapping two group rules in 2024 were each noticed.

#### Item 2: every City row, once

**Every City row is there once, unchanged.** I compared all 151,417 rows of the eight `normalized-budget.csv` files with the workbooks and my own result, on every column except the date.

- **151,346 City rows,** none missing, repeated or extra, with labels identical character for character.
- **Four amounts are rounded to the cent** (2019 row 9107, 2020 row 5066, 2021 rows 1537 and 4941), as the guide says.
- **71 added rows,** all marked `journal`, and none of ours is marked `published`.
- **3,689 rows of the 2021 workbook and one of 2024 are left out.** Each has no labels, and an amount of zero or nothing.
- **The entries hold.** Every split takes out exactly the City's amount, with the City's labels, and its lines add up to zero. Every balancing entry (2022 to 2026: Water, Waste and Parking) equals what that program's rows leave over, to the cent.
- **`working/`** matches the workbooks on every row too, including the filler rows of 2021.

**Tests that the comparison can fail.** For each year, dropping one row and changing one amount by a cent, in memory, were both noticed.

#### Item 3: the files made from the statements

**Every amount matches, to the cent.** I compared each file with the statements that I recomputed for item 1, not with `output/`. Two small findings: A-01 and A-02.

| File | Compared | Differences |
|---|---|---:|
| All-years zip, main table | 151,417 rows: amounts, labels, treatment, statement line, and our codes and names, worked out from the code tables | 0 |
| The zip's smaller tables and guide | 43 notes, 12 services that moved, 8 years of prices and population (against the Statistics Canada files), and the main figures in the guide | 0 |
| Latest spreadsheet of each year (8 .ods files) | Checksums, and all 151,417 rows of the Rows sheets. All 3,700 formulas, worked out again by my own code and compared with the values saved in the file. The Statement sheets against `statement.csv`. The figures on the Changes sheets against the earlier revisions (540 of 547; 7 labels I couldn't match) | 0 |
| Dashboard, `year-YYYY.json` | 151,417 rows, every column that shows a label, code or amount | 0 |
| Dashboard, `support.json` (property tax page) | 1,508 figures, from the rules in `support-parts.csv`. Every row fits exactly one rule, and the page adds up to the property tax within 41 cents in each year | 0 |
| Dashboard, `common.json` and `lenses.json` | 196 statement lines, 43 notes, 12 moves (before, after and stayed), 468 staffing rows, prices, population, 609 code names, and where each program (469 places by year in the Organization lens, 468 in Budgetpedia's groups) and service (1,254) is put | 0 |
| `output/staffing.csv` | 468 rows: pay, recoveries and support from my rows, the averages, and each count against the staff tables or the estimates | 0 |
| Front page | The .csv (8 years, 7 columns), the table under the chart (24 figures), the 48 points drawn in the two charts, and the amounts in the notes ($337.5 million, $1.0 to $1.2 billion, "flat from 2025 to 2026") | 0 |

**A few amounts in the spreadsheets are typed in, not worked out.** All 16 are on the Open items sheets, such as $243.4 million for Toronto Community Housing in 2019. They come from PDFs, and each has its source beside it. Item 4 checks the Community Housing ones. I didn't check the others here.

**Tests that the comparisons can fail.** I changed an amount or dropped a row in memory for the zip, the spreadsheets (each year), the dashboard's year files (each year), the property tax page, the staffing file and the front page. Each was noticed.

**Not checked:** how the pages look or behave, the words on the spreadsheets, whether the staff tables quote the City's documents correctly, and whether the deployed site has these same files.

**A-01 (Medium). Two code tables have a comma that breaks their columns.** In `mappings/codes.categories.csv` (23 rows) and `mappings/codes.sub-categories.csv` (85 rows), the status `approved (Henrik, 2026-12-22; proposed by pbrief-014)` has a comma and isn't in quotes. So every row has one more field than the header. A program that reads the file can cut off the status, shift every column, or refuse it. The guide sends outside readers to these files. No amount is affected, and every other CSV in the project has the right number of fields. *Suggested fix:* put the status in quotes, and check in the build that every row has as many fields as its header.

**A-02 (Low). Staffing: some recoveries are in neither pay nor support, and the dashboard doesn't say so.** Before 2026 the City doesn't say which of its recoveries from capital pay for staff. We take them off pay at each program's 2026 share. The rest, $7.9 to $9.5 million a year from 2019 to 2025, all in six programs, is left out. The dashboard's About calls support "the rest of the program's direct costs", so pay and support should add up to direct service costs, and for those six they don't. It matters most for Engineering and Construction Services: $4.3 million in 2019, against support of $2.4 million. *Suggested fix:* one sentence in About, and in the note beside those programs.
