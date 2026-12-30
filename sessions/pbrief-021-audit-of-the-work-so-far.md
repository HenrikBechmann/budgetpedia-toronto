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
| Latest spreadsheet of each year (8 .ods files) | Checksums, and all 151,417 rows of the Rows sheets. All 3,700 formulas, worked out again by my own code and compared with the values saved in the file. The Statement sheets against `statement.csv`. The 868 figures on the Changes sheets against the revisions that they name | 0 |
| Dashboard, `year-YYYY.json` | 151,417 rows, every column that shows a label, code or amount | 0 |
| Dashboard, `support.json` (property tax page) | 1,508 figures, from the rules in `support-parts.csv`. Every row fits exactly one rule, and the page adds up to the property tax within 41 cents in each year | 0 |
| Dashboard, `common.json` and `lenses.json` | 196 statement lines, 43 notes, 12 moves (before, after and stayed), 468 staffing rows, prices, population, 609 code names, and where each program (469 places by year in the Organization lens, 468 in Budgetpedia's groups) and service (1,254) is put | 0 |
| `output/staffing.csv` | 468 rows: pay, recoveries and support from my rows, the averages, and each count against the staff tables or the estimates | 0 |
| Front page | The .csv (8 years, 7 columns), the table under the chart (24 figures), the 48 points drawn in the two charts, and the amounts in the notes ($337.5 million, $1.0 to $1.2 billion, "flat from 2025 to 2026") | 0 |

**A few amounts in the spreadsheets are typed in, not worked out.** All 16 are on the Open items sheets, such as $243.4 million for Toronto Community Housing in 2019. They come from the City's files, and each has its source beside it. I checked all 16 at their sources, and all are right: the five for Community Housing, the two for refugee money, the two dividends, the Parking Authority's $4.8 million, the four totals of restricted reserve funds (34 funds, from the four reserve forecasts), the $12.2 million of 2020 salaries, and the $52.9 million of property tax in 2026.

**Tests that the comparisons can fail.** I changed an amount or dropped a row in memory for the zip, the spreadsheets (each year), the dashboard's year files (each year), the property tax page, the staffing file and the front page. Each was noticed.

**Not checked:** how the pages look or behave, the words on the spreadsheets, whether the staff tables quote the City's documents correctly, and whether the deployed site has these same files.

**A-01 (Medium). Two code tables have a comma that breaks their columns.** In `mappings/codes.categories.csv` (23 rows) and `mappings/codes.sub-categories.csv` (85 rows), the status `approved (Henrik, 2026-12-22; proposed by pbrief-014)` has a comma and isn't in quotes. So every row has one more field than the header. A program that reads the file can cut off the status, shift every column, or refuse it. The guide sends outside readers to these files. No amount is affected, and every other CSV in the project has the right number of fields. *Suggested fix:* put the status in quotes, and check in the build that every row has as many fields as its header.

**A-02 (Low). Staffing: some recoveries are in neither pay nor support, and the dashboard doesn't say so.** Before 2026 the City doesn't say which of its recoveries from capital pay for staff. We take them off pay at each program's 2026 share. The rest, $7.9 to $9.5 million a year from 2019 to 2025, all in six programs, is left out. The dashboard's About calls support "the rest of the program's direct costs", so pay and support should add up to direct service costs, and for those six they don't. It matters most for Engineering and Construction Services: $4.3 million in 2019, against support of $2.4 million. *Suggested fix:* one sentence in About, and in the note beside those programs.

#### Item 4: the City's own totals, against the budget books

**Every difference is explained, to the $1,000, in every year.** I worked from the PDFs first, and read `notes/known-data-problems.md` afterwards. The tables in the books are Appendix 1.5 (2019) and Appendix 1.1 (2020 to 2026).

Expenses, $ thousands. The 2024 and 2025 books print no grand total, so I added their two parts.

| Year | Detailed budget | Special levies | Toronto Atmospheric Fund | Water and Waste, put aside for capital | Budget book | Book's PDF page | Left |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2019 | 13,553,560 | 84,586 | | | 13,468,974 | 161 | 0 |
| 2020 | 13,672,454 | 132,160 | 5,630 | | 13,534,664 | 104 | 0 |
| 2021 | 14,205,052 | 181,989 | 7,900 | 963,649 | 13,051,514 | 103 | 0 |
| 2022 | 14,225,060 | 233,588 | 8,975 | | 13,982,497 | 101 | 0 |
| 2023 | 15,431,144 | 292,482 | 9,400 | | 15,129,262 | 101 | 0 |
| 2024 | 16,386,517 | 354,795 | in the book | | 16,031,722 | 107 | 0 |
| 2025 | 18,131,348 | 424,456 | in the book | | 17,706,892 | 105 | 0 |
| 2026 | 18,143,453 | 458,754 | in the book | | 17,684,699 | 265 | 0 |

- **Revenues** agree in the same way in all eight years. The book's revenue table leaves out the property tax itself. It also leaves out the Atmospheric Fund to 2023 and, in 2021, the Parking Authority's deficit of $2.237 million, which the detailed budget shows as revenue.
- **From 2022, revenues in the detailed budget are higher than expenses** by $1,003.4 million to $1,179.0 million. All of it is in Water, Solid Waste and the Parking Authority, and equals the book's net figure for them (PDF pp. 99, 99, 105, 103 and 263).
- **By program:** 1,341 figures (expenses, revenues and net of each program). 1,301 are on the book's page, within $1,000. The other 40 are all explained: 15 for the property tax account, 8 for the Atmospheric Fund, 3 for the rate programs in 2021, and 14 for housing, below.
- **Housing.** From 2019 to 2023 the detailed budget has the Toronto Community Housing subsidy inside another program, and the book lists it by itself: $243.438 million in 2019, $250.960 million in 2020 and in 2021 (all in Shelter, Support & Housing Administration), and $275.268 million in 2022 and $272.794 million in 2023 (both in Housing Secretariat). In 2022 the two files also split the other housing services differently between those programs, but the two programs and the subsidy together match exactly.
- **By category:** the book's tables of expenses and revenues by category (PDF pp. 166, 109, 108, 106, 106, 112, 110 and 269), 119 amounts. The differences are all in how amounts are sorted, apart from the 2021 one below. From 2022, these tables also count the rate programs' capital money as an expense, which the detailed budget leaves out. In 2020, $12.2 million is under services in the detailed budget and salaries in the book. From 2024, $91.6 million of provincial gas tax is a reserve fund draw in the detailed budget and a provincial subsidy in the book.
- **`data/summaries/2019-2026.net-budgets.csv`:** all 817 figures that aren't zero are on the PDF page that the file names. So are the labels, except one from 2025 that the book prints in two pieces.

**The 2021 book doesn't agree with itself.** Its table by category (PDF p. 108) has services $2.5 million higher than the detailed budget, and other expenses $2.0 million lower. So its net is $4,489.683 million, and the net table's is $4,489.183 million (PDF p. 101). The detailed budget matches the second.

**Tests that the comparisons can fail.** Adding $500,000 to one side of each total was noticed in all eight years. With every program figure 1% off, 28 of the 1,341 still matched, by chance. With every net budget $7,000 off, 7 of the 817 did. So a match by chance is possible for about 2 figures in 100.

**Compared with `notes/known-data-problems.md`.** I read it after the results above. It gives the same totals, the same reasons and the same amounts for every year, including the 2021 table that doesn't add up (it says that the City probably missed a late change, and calls that an inference) and the $12.2 million in 2020. I looked up 38 of its figures on the PDF pages that it cites. 30 are there as written, and the other 8 are right but not printed that way: 4 are sums of two amounts on the page, 1 is in millions on the page, and for 3 the amount is on another page and the cited page has only the note about it. Water's share of the gap from 2022 is 94% to 97%, as it says. One thing is missing from it: where the Community Housing subsidy is (the "Housing" point above). I compared only its parts about totals, gas tax and the budget books, not its other sections.

**A-03 (Low). The 2019 page says that we haven't checked where the Community Housing subsidy is, but the files show it.** `docs/2019-budget-restated.md`, under "Weak points" (line 558), and the Open items sheet of the 2019 spreadsheet say that no row names the $243.4 million and that we haven't checked which rows hold it. The 2019 budget book says it in words: the $1,003.7 million budget of Shelter, Support & Housing Administration "includes $243.438 million in operating subsidy for TCHC" (PDF p. 222; also p. 219). The detailed budget's expenses for that program are $1,003.7 million, which is the book's own line plus the subsidy, to the $1,000. The pages for 2020 to 2023 already say this. No figure changes. *Suggested fix:* say it on the 2019 page now, and in the next revision of the spreadsheet, and add a line about 2019 to 2023 to `notes/known-data-problems.md`.

#### Item 5: the yearly pages in `docs/`

**All eight pages agree with my own figures.** I checked everything from the top of each page to the end of "The result", which includes the notes on what changed since each revision.

| What | How many | Differences |
|---|---:|---:|
| Table rows and statements that I worked out again from my rows, and looked for word for word on the page. They cover the result table, where the surplus goes, the 2019 to 2021 tables that show reserves and capital both ways, the surplus to the cent (2021 to 2026), the surplus without COVID-19 support and its share (2021 to 2023), the special levies, the payments from City boards with their number of rows, and the Exhibition Place pairs | 132, most with two or more figures | 0 |
| Figures and dates from other City documents, looked up there: the $19 million, $850.3 million, $109.9 million and $1,578.3 million of COVID-19 support, the 60% (907.5 of 1,519.0), the approval dates of 2019 and 2020, and the quote from the 2020 book (PDF p. 93) | 12 | 0 |
| The 2019 page's own corrections: $12,093.5 million and not $12,093.6 million, and $98.7 million and not $95.6 million | 4 | 0 |
| What the budget books call the people who pay Planning Act money ("property owners" in 2019 to 2025, "Property Developers" in 2026) | 8 books | 0 |

- The script also listed every other dollar amount, decimal and percentage in those parts, so that none was passed over. I checked the ones it listed by hand, and they are in the table.
- **Tests that the comparison can fail:** with the largest direct cost row of each year dropped in memory, 5 to 8 of the statements on each page no longer matched.
- **Not checked:** everything below "The result" on each page, apart from the Community Housing passages for 2019, 2022 and 2023. I didn't open the links, or compare the notes about earlier revisions with those revisions, beyond the Changes sheets in item 3.
- **No findings** from this item.

**Part A is done.** Findings: A-01 (Medium), A-02 (Low) and A-03 (Low). None moves a line of a statement or a surplus.

### Part B: the judgements

*(Separate session, Claude Opus 5.6, 2026-12-28. The auditor's code and saved answers are kept outside the repository until the findings are decided. Limits on independence: every session has to read `CLAUDE.md`, which already gives some of our conclusions, and the Brief names C04, C20, C21, C23 and J04. The auditor also saw the commit messages, one of which says that Part A's figures match.)*

#### Item 1: a blind sort

- **What was done:** 800 rows, 100 a year: the 60 largest by dollars, and 40 chosen at random (seed 20261228, zero amounts left out). Each was called a revenue, expense, offset or transfer from the City's labels alone. The answers were saved at 17:33 EST, before `mappings/`, `output/`, `docs/`, `notes/` or `scripts/` was opened (SHA-256 begins `2b4ead5a`).
- **780 of 800 agree:** 472 expenses, 208 revenues, 56 transfers, 13 offsets, and 31 internal charges that I called offsets and we keep as an expense line that comes to zero.
- **8 are the debt line,** one a year. I would split it between expense and transfer, which is what J04 does.
- **12 disagree:**

| Row | Amount, $ | Blind answer | Ours | Which is better |
|---|---|---|---|---|
| 2019, 15951, Non-Program Revenues, `Cont From Res Fund` | -91,600,000 | Transfer | Revenue (C33, gas tax) | Ours. The label hides the province's money; the budget book shows it (item 3) |
| 2020, 10217, Shelter, `Trans Fr Capital Fnd` | -78,063,187 | Transfer | Offset to grants (C20, E15) | Open. See item 4 |
| 2020, 5133, Non-Program Revenues, `Trans Fr Parking` | -54,739,143 | Offset | Transfer (C12) | Ours, because the other side is a transfer (J03) |
| 2019, 18323, Parking Authority, `Trns-Local Bds & Agc` | 66,538,246 | Offset | Transfer (C30, J03) | Ours. It is the Authority's surplus, not a cost |
| 2020, 14758, the same row | 70,100,000 | Offset | Transfer (C30, J03) | Ours, as above |
| 2026, 2343, Economic Development, `Contra-Cap-S&B` | -610,000 | Offset | Expense (D02) | No difference to any total or group: 2019 to 2025's offsets from capital are in the same group (E11) |
| 2020, 452; 2023, 19280; 2019, 15819: small `Transfers From Capital` rows | -971,000 in all | Transfer | Offset (C20) | A judgement on the whole of C20. See item 4 |
| 2025, 9749; 2023, 9907: small `Other Recoveries` rows | -193,000 in all | Revenue | Offset (C07) | Either. The file doesn't name the payer, and our flag says so |
| 2020, 9404, Seniors Services, `Adm Costs Dist, Pro` | 23,000 | Offset (unsure) | Expense | Ours |

- **Can the comparison fail?** 10 answers were changed on purpose, and all 10 were caught.
- **No findings** from this item. The two real questions, row 10217 and C20 as a whole, are under item 4 and among the 20 judgements.

#### Item 2: the same thing treated the same way

- **What was done:** every rule and journal entry was laid out against the eight years, from `output/{year}.normalized-budget.csv`, with its rows and dollars. For each one missing from some years, I looked in `working/` for the rows it would have taken. I also searched all eight years for rows with the same program, service and item but a different treatment.
- **C01 to C19, C34, C35, J04, D01 and D02 are in every year.** The others are missing for these reasons:

| Rule | Years it's in | Why it isn't in the others |
|---|---|---|
| C20, recoveries from capital | 2019 to 2025 | The City changed. In 2026 it posts them as negative expenses (`Contra-Cap`, $337.5 million), and has no `Transfers From Capital` revenue |
| C21, exceptional corporate rows | 2024, 2025 | One row in each year, and the two have nothing in common except their label. See B-02 |
| C22, corporate sundry revenue | 2020 to 2025 | No such row in 2019 or 2026 |
| C23, COVID-19 support | 2021 to 2023 | No such row in the others |
| C24, a refunded capital contribution | 2022 | The only year when the row isn't zero |
| C25, loan recoveries from agencies | 2019 to 2022 | The row is zero from 2023 |
| C26, Parking's deficit | 2021 | The only year with a deficit |
| C27, contribution from current | 2020, 2021 | The row of the same name in 2022 ($1.5 million) goes to C28 instead. The reason is given: the budget book puts it on the Debt Charges line |
| C28 and C29, from and to current | 2020 to 2026 | In 2019 the City labelled these as inter-divisional, so C06 takes them |
| C30, Parking's surplus as an expense row | 2019, 2020 | No such row after 2020. J03 does the same work from 2022 |
| C31, refugee money asked for, not confirmed | 2019, 2020 | It's a flag. From 2023, federal shelter money has its own label |
| C32, waste recoveries | 2019 | No such row in the others |
| C33 and J05, provincial gas tax | C33 in 2019, J05 from 2020 | The same treatment. In 2019 the row holds nothing else, so it needs no split |
| J01 and J02, Water's and Waste's surpluses | 2022 to 2026 | Until 2021 the City posted them itself, and C04 takes them |
| J03, Parking's surplus | All but 2021 | 2021 was a deficit (C26) |

- **Same labels, different treatment:** 20 of the 27,765 combinations of program, service and item. 13 are Public Health print charges of $0.4 million or less, which follow the City's own category. The rest have a stated reason (gas tax, COVID-19, C21, shelter property rental, shelter grants, capital repayments and waste recoveries).
- **I found no difference that we made without a reason.** The large steps between years come from the City's posting (items 4 and 6).
- **Findings:** B-01 and B-02, below, both Low. Neither changes a figure.

**B-01 (Low). Some reasons in the mappings say that rows stay in revenue, but a later rule takes them.** Figures are right, and the pages describe the change correctly. Only the reasons are out of date:
  - C12 in 2019 to 2024 says that the other `Trans Fr Parking` rows stay in revenue ($1.2 to $7.0 million a year, 33 rows in all). They are offsets, under C35.
  - D01 in 2019 to 2023 says that the $969,110 Exhibition Place row is left as revenue. It is an offset, under C34.
  - D01 in 2019 to 2022 says the same of `Cont - Local Boards` rows (C35). In 2019 that is 26 rows, $27.7 million. In 2022 it also says it of `Contribution From Current` rows (C28).
  - *Suggested fix:* correct those sentences, and have `scripts/normalize_year.py` list the row numbers that a reason names when another rule takes them.

**B-02 (Low). C21 is two different things.** In 2024 it is $250.3 million of expected federal shelter money. In 2025 it is an unexplained $34.0 million that lowers revenue. A person following C21 across years in `output/` would read them as one thing. *Suggested fix:* give the 2025 row its own rule number, or say in both reasons that the number is shared.

#### Item 3: reasons and sources

- **What was done:** 23 rules and entries move $50 million or more in some year. With their other years, that is 148 reasons. I also took 40 smaller ones at random. The PDF pages they cite, in 65 documents, were read out by `ai-scripts/pdf_text.js`.
- **Every figure was looked up by script:** 646 figures in the 148 reasons, on the cited pages and in the City's rows. 593 were found. I looked at the other 53. They are sums or differences of figures that were found, or amounts written another way. In the sample of 40, 52 figures were checked and 51 found. The last is a sum.
- **Every quote of four words or more** (9) is in the document it cites, on the page it cites.
- **I read the passage itself** for the main claims of C04, C05, C10, C17, C20, C21, C23, C30, C31, C33, J01, J03, J04 and J05, and for the C14, C18, C19, C34, C35 and J02 reasons in the sample. Each says what we say, about the year we say.
- **19 of the 40 in the sample cite no PDF.** They rest on the City's label and on the same rule in another year, and the reason says so.
- **Where the evidence is weaker than the size:**
  - C02 (contributions to operating reserves, $149 to $210 million a year) and C07 (other recoveries, $62 to $159 million) rest on labels only, in most years. They are under item 4.
  - J04 for 2026 uses a different method from the other seven years. See B-03 under item 4.
- **Can the check fail?** I changed the last digit of 446 figures. The number not found rose from 53 to 340. So it catches most small errors, but not all, because a figure rounded to thousands can match by chance.
- **No findings** from this item.


#### Item 4: the largest estimates

- **What was done:** I went back to the cited pages for the five judgements that the Brief names, and for the others that move $25 million or more in some year. For each, I worked out the surplus under the most reasonable alternative from `output/`. All amounts are in millions of dollars.
- **Most of these don't change the surplus.** They decide whether an amount is counted on both sides or on neither. The ones that can change it are J04, C23, C21 for 2024, C04, C20 if it's a transfer, C02, and the outside money held in reserves.

| Judgement | Amount | Strongest case against it | Surplus the other way | Would a skeptical reader accept it? |
|---|---|---|---|---|
| **J04**, debt charges split into interest and principal | Principal 363.3 (2019) to 590.4 (2026) | The detailed budget has one line. Principal comes from a different document | Splitting by the payment schedule instead: 2026 at 45% interest, about 1,220 (−2%) | Yes for 2019 to 2025: the principal is printed in each year's financial report as a budget figure. For 2026, yes as an estimate. See B-03 |
| **C23**, COVID-19 support as revenue | 1,519.0, 1,399.1 and 932.8 (2021 to 2023) | It was hoped for, not promised. In 2023, 109.9 came, and savings of 83.6 | Without it: 434.5 (−78%), 608.5 (−70%), 1,190.4 (−44%) | Yes, because it has its own line and the pages give both surpluses. It's a budget, and Council approved it. But the surplus of these three years shouldn't be quoted without this |
| **C21**, 2024 shelter money as federal support | 250.3 | The label is only "Other Recoveries". A budget note says no funding was confirmed "and no revenue is reflected in the 2024 Budget" (Shelter, PDF p. 14) | Left out: 1,388.6 (−15%). As an offset: no change | Yes. The nine-month variance report says the program "has a budgeted recovery of $250 million" (PDF p. 2). The page quotes both sides |
| **C21**, 2025, as less revenue | 34.0 | Nothing explains it. It could be a cost | As a cost: no change, but both totals are 34.0 higher | Yes, as disclosed |
| **C04**, special levies as tax, and as money to reserves | 84.6 (2019) to 458.8 (2026) | The City leaves them out of its operating total. A reader might call them capital money | Left out of revenue: 2026, 790.3 (−37%); 2025, 1,392.7 (−23%) | Yes. They are property taxes that people pay, and the financial reports count them as tax |
| **C20**, costs charged to capital, taken off expenses | 192.4 to 308.6 (2019 to 2025) | The City listed them as revenue. Some may be real capital funding | As a transfer: 2025, 1,508.6 (−17%). As revenue: no change | Yes. The City itself moved to our treatment in 2026 (337.5), so the years compare |
| **C20**, row 10217, 2020 | 78.1 | See below | As provincial support: no change. As a transfer: 1,743.2 (−4%) | It could go either way. See below |
| **C02**, contributions to operating reserves as transfers | 149.0 to 209.7 | Insurance, sick leave and vehicle reserves pay ordinary costs | As an expense: 2026, 1,039.5 (−17%); 2025, 1,649.0 (−9%) | The weakest of the large ones, in accounting terms: these payments work like premiums. The pages give the other figure |
| **C17, C19, C33/J05**, outside money drawn from reserves | About 130 to 172 a year | The City counts these as reserve draws, and some was collected earlier | As transfers: 2026, 1,102.5 (−12%) | Yes, but see "one question of principle", below |
| **J01 to J03**, Water, Waste and Parking surpluses as money to capital | 1,003 to 1,179 (2022 to 2026) | We add rows that the City doesn't publish | No change: they only show where the surplus goes | Yes. They equal the budget book's net figures (Part A, item 2) |
| **C03 and C05**, capital from current | 287.0, 281.0 and 156.9 stay in "Contributions to reserves" (2024 to 2026) | The budget book calls it capital | No change. The line "To capital" would be 27%, 25% and 14% higher | Yes, because the pages and the trend note say so. The City's label decides |
| **C07**, other recoveries as offsets | 62.4 to 158.9 | No payer is named | No change | Yes, as a default |
| **C10 and C13**, the waste rebate and tax write-offs, taken off revenue | 75.4 to 109.7, and 33.3 to 86.0 | The City lists them as expenses | No change | Yes |
| **C12**, Parking's dividend as a transfer | 7.1 to 59.4 | None that I would press | No change | Yes |
| `Income Credits`, a negative grant that nothing explains | 29.4 to 44.0 | It may be revenue | No change | Yes, as disclosed each year |

**Row 10217, Shelter, 2020 ($78,063,187.02, labelled `Trans Fr Capital Fnd`). What the pages show, and what they don't:**

- **PDF p. 27 of the Shelter budget note:** a capital project, "TCHC-SHAIP", of $78,011 thousand in 2020. **P. 15:** provincial financing of the same amount for the program's capital plan. So $78,011 thousand of the capital budget is provincial, and the row is $52 thousand more.
- **PDF p. 9, which our reason and page don't quote for 2020** (the same words are on p. 199 of the budget book): transfers from capital rise for "implementation costs of a fully funded provincial time-limited program ($38.1 million)", and $3.6 million of operating costs of capital projects. P. 8 gives the whole line: 85,683.3, up from 44,010.0.
- **What no page shows:** row 10217 by number or amount, or that all $78.1 million is provincial. The words tie the province to the $38.1 million rise.
- **My view:** the evidence for provincial support is stronger than our page says, because the City itself calls the program fully funded by the province. As provincial support, provincial revenue is 3.4% higher, total revenues are 0.6% higher and grants 4.8% higher, with the same surplus. Our page gives these totals and the case against, so this is a judgement for Henrik, not an error. The p. 9 sentence should be added to the page whatever he decides.

**One question of principle.** We take development charges, Planning Act money and the gas tax out of reserve draws, because people outside the City paid them. Other funds are much the same: the Building Code Act fund holds building permit fees, and the 2025 financial report lists it beside development charges, as money not yet earned (PDF p. 56). Its draws are $10.5 to $31.7 million a year. We leave them as transfers because no row names the fund. The pages for 2019 to 2025 say so, and list the funds. But the City's reserve forecast for 2024 puts $28.8 million of the $31.7 million in one program, Toronto Building (PDF p. 7), and that program's reserve draws are $29.5 million. So for Toronto Building the source can be found after all. At most this is 1.9% of that year's surplus ($31.7 million of $1,638.9 million). It's among the 20 judgements.

**B-03 (Low). The 2026 page doesn't say that its method for interest came out low the year before.** For 2026 we split the debt charges by the budget book's payment schedule (42% interest). For 2025 the same method gave 40%, and the year-end report then gave 43%. The 2025 page explains this and warns not to compare 43% with 42% (lines 284 to 299). The 2026 page gives a cross-check at 44% and the effect of 50%, but not this. At 45%, interest is about $29 million higher and the surplus about 2% lower. *Suggested fix:* one sentence on the 2026 page, and in its next spreadsheet.

**B-04 (Low). The 2026 page doesn't say where the largest reserve draws of any year come from.** Contributions from reserves are $1,676.5 million, up $421.8 million from 2025, and more than the surplus.

- **Shelter:** the largest draw that names a program is row 14878, $327.7 million in Toronto Shelter and Support Services, up from $57.1 million. In the same year, that program's federal and provincial support falls from $597.3 million to $221.5 million. No page, note or trend note mentions this.
- **What the City's files say:** its stabilization reserves with the largest balances include one for Shelter and Support Services (2026 budget book, PDF p. 78). The nine-month variance report for 2024 expected a contribution to it, "to fund future shelter operations" (PDF p. 5). The last $200 million of a three-year provincial commitment for shelters was recognized in 2025 (2025 financial report, PDF p. 75).
- **What we can only infer:** that the draw is government money received earlier. If so, it's a fair reserve draw, because the City had already counted the grants as income.
- **Also missing:** the table of restricted funds that the pages for 2019 to 2025 have. The 2026 book gives only net figures by fund (PDF pp. 291 and 292), such as −$32.1 million for the Building Code Act fund. And on the 2025 page, the $484.1 million left in row 7068 after the gas tax isn't explained, while the 2024 page explains the same kind of row (5210).
- *Suggested fix:* a paragraph on the 2026 page about the reserve draws, starting with Shelter, and a line on the 2025 page.

#### Item 5: the groupings

- **Statement groups (`{year}.groups.csv`):** I looked at all 1,268 combinations of sub-category, item, offset and type across the eight years. 1,260 are always in the same group. The other 8 have a stated reason: COVID-19 support (2), the vacant home tax, row 10217, the rent paid for shelter hotels (2; $89.7 to $113.1 million a year, 2021 to 2024, in Outsourcing), waste recoveries in 2019, and C21.
- **One small oddity:** `Finance Exp General`, about $8 to $11 million a year of bank, card and collection fees, is inside "Grants and transfers". The reason for E08 says so. It's too small to matter, but a reader wouldn't look for it there.
- **By functions:** 61 program codes are each placed whole, in one group. 8 placements are ours, each with a reason. Two depend on what the unit became later (Housing Secretariat, and Environment, Climate and Forestry), and the dashboard's About says so. I would accept all 61.
- **Program codes:** no published name has two codes in one year, and no program is without a code. No code joins two unrelated units.
- **Codes that hide a real change in what a unit does:**
  - **P02, Affordable Housing Office, later Housing Secretariat:** our expenses go from $42.5 million (2021) to $646.9 million (2022), because social housing moved in from Shelter. The list of services that moved has it, and the dashboard shows the move. Not a finding.
  - **P43, Social Development:** in 2020 it took over $8.3 million and 87 positions from three other programs. Nothing says so. See B-08, below.
  - **P35 (cyber security, new in 2021) and P60 (Transit Expansion, new in 2020):** new units, and the City's books say so (2021 book, PDF p. 474; 2020 book, PDF p. 375). The City's 2021 book carries P35 back to 2020, and takes the money out of Technology Services (PDF p. 100: $10.3 million). Our code table says only when the names first appear. Also in B-08.

#### Item 6: continuity from year to year

**1. The jumps.** Two lists were saved before any note, list of moves or known problem was opened (17:33 and 18:11 EST; SHA-256 `c66b263c…` and `50d2b7d8…`). A jump is 25% and $10 million, or 5% and $10 million for the lines of the statement, or 10% and 20 positions for staffing.

| Level | Jumps | | Level | Jumps |
|---|---|---|---|---|
| City totals, as published | 7 | | Main lines of our statement | 48 |
| Categories | 28 | | Groups inside those lines | 55 |
| Sub-categories | 81 | | Program codes | 258 |
| Programs, by published name | 233 | | Activities, by published name | 593 |
| Services, by published name | 328 | | Staffing | 46 |

That is 1,677 in all, with a lot of overlap: one change can appear at five levels. A test with 8 planted jumps found all 8.

**What was explained, and what wasn't:** I went through all 103 for the statement and all 46 for staffing. The others I used to trace those, and to look for programs with a break of their own. I didn't write an explanation for each of the 1,528 other jumps. The full lists are with the auditor's working files, outside the repository.

**2 and 3. The most important jumps, and whether a note covers them.** Amounts are in millions of dollars, from our statements unless marked. "File" means that the evidence is the City's rows. Notes are in `mappings/trend-notes.csv`, or the list of services that moved.

| What | Years | From, to | Explanation | Evidence | Note? |
|---|---|---|---|---|---|
| City's published totals: revenues exceed expenses | 2021, 2022 | 0 to 1,003.4 | The City stopped posting what Water, Waste and Parking put aside | File; budget books | Yes, and we add it back |
| To capital; Contributions to reserves | 2021, 2022 | 339.2 to 1,344.0; 1,569.5 to 679.1 | Same cause: the label changes, not the money | File | Yes |
| The same two lines | 2023, 2024 | 1,365.8 to 1,067.6; 817.7 to 1,147.3 | Capital from current relabelled as money to reserves | File | Yes |
| Internal charges, gross | 2019, 2020 | 316.1 to 157.0 | The City stopped charging between most tax-supported divisions | File | On that line and its categories only. **B-05** |
| Offsets and revenue: recoveries from capital | 2025, 2026 | 308.6 of revenue to 337.5 of negative expenses | The City's posting changed | File | Yes |
| Provincial support | 2019, 2020 | 2,511.7 to 2,314.4 | 78.1 of the 197.3 is ours: row 10217 is set against grants. 55.2 more is in Shelter. The rest is spread | File; item 4 | **No. B-07** |
| Grants and transfers | 2019, 2020 | 1,805.5 to 1,638.5 | The same 78.1, and 50.0 more in Shelter | File; item 4 | **No. B-07** |
| Expected COVID-19 support | 2020 to 2024 | 0; 1,519.0; 1,399.1; 932.8; 0 | Real: one corporate row | Budget books | Yes |
| User fees | 2020, 2021 | 2,497.3 to 1,540.2 | Real: TTC −788.5, Parking −74.9, theatres, Parks, Exhibition Place, Zoo. The pandemic | 2021 book, PDF pp. 25 and 26 | **Not on this line. B-09** |
| User fees | 2021, 2022 | 1,540.2 to 1,889.5 | Real: a partial recovery | File | As above |
| Federal support | 2022, 2023 | 287.6 to 915.5 | Real: child care +476.5, housing +129.9 | File; `childcare-agreement-2023` | On the program, not the line. **B-09** |
| Federal support | 2024, 2025 | 1,160.1 to 1,530.8 | Real: child care +472.4. Moved: shelter +300.0, corporate −223.8 | File | Shelter yes; child care **no. B-09** |
| Federal support | 2025, 2026 | 1,530.8 to 1,261.8 | Real: shelter −175.8, child care −102.4 | File | **No. B-09** |
| Provincial support | 2023, 2024 | 2,516.7 to 2,946.0 | Real: shelter +201.3, TTC +175.3 (new) | File | No. Not a break |
| Provincial support | 2024, 2025 | 2,946.0 to 3,256.6 | Real: social assistance +155.3, child care +95.5 | File | No. Not a break |
| Outsourcing | 2022, 2023 | 2,355.9 to 2,793.1 | Real: payments to child care operators +440.8 | File | On the program, not the line. **B-09** |
| Outsourcing | 2024, 2025 | 2,961.7 to 3,631.1 | Real: child care operators +566.8, World Cup +35.6 | File | World Cup yes; child care **no. B-09** |
| Grants and transfers | 2022 to 2024 | 1,922.6; 2,108.4; 2,333.1 | Real: housing +192.0 and +166.4 | File | On the service, 2025 only. Not a break |
| All other revenue | 2022, 2023 | 662.0 to 918.0 | Real: investment income +64.7, vacant home tax +55.1, hotel tax +52.5 | 2023 page; 2023 book, PDF p. 99 | No. Not a break |
| Land transfer tax | 2025, 2026 | 986.1 to 849.9 | Real: the City's forecast. One row | 2026 book, PDF p. 11 | No. Not a break |
| Offsets | 2025, 2026 | −233.8 to −156.1 | Waste −37.3 and Transportation −27.2 of `Other Recoveries`. The files don't say why | File | No. Not explained |
| Contributions from reserves | 2023, 2024 | 552.0 to 1,101.9 | A corporate draw of 321.4 (row 5210), and several programs | File; 2024 page | No. The page has it |
| Contributions from reserves | 2024 to 2026 | 1,101.9; 1,254.8; 1,676.5 | A corporate draw of 484.1 in 2025, with no explanation; shelter +270.6 in 2026 | File | **No. B-04 and B-09** |
| Surplus | 2023, 2024 | 2,123.2 to 1,638.9 | Real: the COVID-19 line ends (−932.8), partly made up by other revenue | File | Yes, by the COVID-19 note |
| Surplus | 2025, 2026 | 1,817.2 to 1,249.1 | Real: expenses +574.6, revenues +6.5 | File | World Cup only. The 2026 page explains it |
| Housing Secretariat; Shelter (expenses) | 2021, 2022 | 42.5 to 646.9 for housing | Moved by the City: social housing | File; 2023 book restates 2022 | Yes, both |
| Shelter's federal support; corporate accounts | 2024, 2025 | 11.2 to 311.2; 250.3 to 0 | The City moved it | File; variance reports | Yes |
| Court fines | 2024, 2025 | 97.5 to 28.2 in Court Services | Moved to corporate accounts | File | Yes |
| Development Review; Planning; Engineering | 2025, 2026 | Several | A new division | 2025 book | Yes |
| Urban Forestry; ferries | 2025, 2026 | Several | Moved from Parks | File | Yes |
| Fleet Services (expenses) | 2019, 2020 | −1.6 to 25.5 | Internal charges ended | File; 2020 book, PDF p. 101 | **Not when viewing Fleet. B-05** |
| Legal Services (expenses) | 2019, 2020 | 26.7 to 54.4 | The same | The same | **B-05** |
| Net budgets of most programs | Every pair | See below | The City moves money between corporate accounts and programs after a budget is approved | Each next year's book | **No. B-06** |
| Social Development (positions) | 2019, 2020 | 183 to 259 | The Human Services Integration Office moved in | 2020 book, PDF pp. 212 and 214 | **No. B-08** |
| TO Live (positions) | 2020 to 2022 | 236; 52; 204 | Real: theatres closed. Pay follows | Council's decisions | No. **B-09** |
| Exhibition Place (positions) | 2020 to 2022 | 352; 248; 340 | The same | The same | No. **B-09** |
| Public Health (positions) | 2020 to 2024 | 1,911; 2,409; 2,619; 2,271; 1,874 | Real: pandemic staff. But in 2023 pay rises 4% while positions fall 13% | Council's decisions; 2023 is staff's figure | The COVID-19 note, on another line. Not explained for 2023 |
| Long-Term Care (positions) | 2021 to 2023 | 2,649; 3,038; 3,439 | Real: more hours of care, 141 temporary pandemic positions | 2022 book, PDF pp. 205 and 211 | No. Not a break |

- **Do the notes describe breaks that are there?** Yes. I recomputed at least one figure in 13 of the 43 notes, and they agree. I read all 43, and found none with a wrong year, or for a break that isn't there. I didn't recompute the figures in the other 30.
- **Staffing:** 29 of the 46 jumps have no note. In almost all of these, pay moves the same way, so they look real. The exception is Public Health in 2023, above.
- **Most jumps without a note are real changes, not breaks.** I don't suggest a note for each.

**4. Following the names.**

- Every published row has a service code. No name has two codes in one year.
- 13 service codes are found in more than one program. 11 are explained by the list of moves. The other two are rows of $0, and the code table notes them.
- The splits and merges I looked at (libraries, 311, Equity, Tenant Access, Community Safety, Public Health, Technology) are recorded as splits, merges or breaks, and none of them joins two different things.
- **Activities:** each of the City's 155,035 rows was looked up by service, activity name and year. None has two codes, and the only rows without a code are in services with fewer than two named activities, which is the stated rule. 26 of 262 codes join more than one name. I read all 26: they are respellings or renames. Where the names share few words, the code table marks the match as our reading and gives the amounts that support it. Four old names of housing activities still appear beside the new ones in 2023 to 2025, and the code adds them together, which is right.

**5. Opening figures.** Each budget book from 2020 shows the previous year's budget again, by program, for comparison. I compared those with the previous year's own book.

- **The property tax levy before growth agrees in all seven pairs,** to the thousand (from 4,312,970 in 2019 to 5,638,632 in 2025, in thousands of dollars). So the City's total doesn't change after approval.
- **The split among programs does, every year.** In millions of dollars, own budget to restated:

| Budget year | City operations | Agencies | Corporate accounts |
|---|---|---|---|
| 2019 | +41.2 | +8.2 | −49.4 |
| 2020 | +19.6 | +2.9 | −22.6 |
| 2021 | −31.4 | −6.0 | +37.5 |
| 2022 | +1.0 | +43.4 | −44.4 |
| 2023 | Not read | Not read | −28.2 |
| 2024 | −197.4 | +72.4 | +125.0 |
| 2025 | +102.9 | +71.4 | −174.2 |

  I read the totals for every year, but individual programs only for 2019, 2024 and 2025. The layout of the other tables defeated my script. In 2024 the change includes the $250 million of shelter money.

**Findings from items 5 and 6**

**B-05 (Medium). The note on internal charges doesn't appear where it's needed.** The note `internal-charges-2020` ends "a program's costs in 2019 aren't comparable with later years". But it's attached only to the categories and the line "Internal charges", so as I read the dashboard's code (`codeNotes` in `web/dashboard/src/Trend.tsx`), someone looking at a program doesn't see it. I didn't run the dashboard.

  - *Evidence:* our expenses for Fleet Services go from −$1.6 million (2019) to $25.5 million (2020), Legal Services from $26.7 to $54.4 million, and Court Services from $44.3 to $32.7 million. The City's 2020 book restates its 2019 budgets to allow for this: Fleet $0.2 to $24.5 million, Legal $19.6 to $44.8 million (net, PDF p. 101).
  - *Size:* about $27 million for Fleet and $28 million for Legal. Technology, the Controller, the Clerk and Facilities are affected too. No effect on the City as a whole.
  - The property tax page has its own note about this, for its groups. The trends of a program don't.
  - *Suggested fix:* add the program codes to the note: P08, P13, P14, P22, P24, P26 and P36 at least.

**B-06 (Medium). Nothing tells a reader that the City moves money between its corporate accounts and its programs after a budget is approved.** We compare each year's budget as approved. The City compares with last year's budget as adjusted since, and the two can give opposite answers for a program.

  - *Evidence:* the 2026 budget book, PDF p. 262, against the 2025 book's own figures. Net budgets, 2025 to 2026:

    | Program | From the 2025 budget as approved | From 2025 as the City restates it |
    |---|---|---|
    | Transportation Services | +3.0% | −7.6% |
    | Toronto Shelter and Support Services | −2.8% | +7.0% |
    | Toronto Police Service | +11.6% | +7.0% |
    | Toronto Paramedic Services | +34.3% | +24.9% |
    | Seniors Services and Long-Term Care | +43.3% | +20.4% |
    | Toronto Public Health | +20.8% | +10.1% |
    | Toronto Public Library | +11.0% | +7.8% |

  - *What the City's files don't say* is why, program by program. My reading, which is a guess: the corporate accounts hold money for pay settlements, which is handed out later. Their row for regular pay goes from $150.1 million in 2025 to −$13.8 million in 2026.
  - *Size:* $22.6 to $174.2 million a year between the corporate accounts and everything else. No main line or total for the City is affected.
  - *Where it's disclosed now:* only on the 2024 page, for 2024.
  - *Why it matters:* a journalist who says "police up 11.6%" from our figures will be told by the City that it's 7.0%. Both are right.
  - *Suggested fix:* a note that shows on every program's trend, a line in the dashboard's About and the guide to the all-years table. Later, perhaps, a table of the restated figures.

**B-07 (Medium). The effect of row 10217 isn't disclosed where years are compared, and the City's strongest sentence about it is missing from the 2020 page.** Provincial support falls $197.3 million (7.9%) from 2019 to 2020. $78.1 million of that is our own choice (item 4). Shelter's provincial support looks like this: 192.8 in 2019, then 60.6 and the 78.1 labelled as from capital, then 30.4 and no such row in 2021 (Social Housing System Management, $ millions). The 2020 page gives both versions of its totals, but not the effect on comparing with 2019. The words that call the program "fully funded" by the province are on PDF p. 9 of the budget note, and the page doesn't quote them.

  - *Size:* 3.4% of 2020's provincial support and 4.8% of its grants. The surplus doesn't change. It isn't ranked High, because the treatment is disclosed as a judgement. If Henrik decides that it's provincial support, two main lines move by more than 1%.
  - *Suggested fix:* Henrik's decision first (it's among the 20). Either way, a trend note for 2019 and 2020 on both lines, and the p. 9 sentence on the page.

**B-08 (Low). Some moves between units in 2020 and 2021 aren't recorded.** The list of services that moved is built from service names, so it misses a move that made a new service.

  - *Human Services Integration, 2020:* $8.269 million and 87 positions moved to Social Development from Children's Services, Shelter, and Employment and Social Services (2020 book, PDF pp. 212 and 214). Social Development's positions rise from 183 to 259, and nothing says why.
  - *Cyber security, 2021:* the City's 2021 book takes $10.3 million of 2020's budget from Technology Services for it (PDF p. 100).
  - *Suggested fix:* two trend notes, or two lines in the list of moves.

**B-09 (Low). Large real changes with no note on the line where they show.** No figure is wrong, and nobody would mistake the direction. But a reader who sees them will ask:

  - *User fees, 2020 to 2021:* −$957.1 million, from the pandemic. The COVID-19 note is on another line.
  - *Child care, 2024 to 2025:* federal support +$472.4 million and Outsourcing +$566.8 million. The note covers only 2022 to 2023, and only when viewing Children's Services.
  - *Shelter, 2025 to 2026:* federal and provincial support −$375.8 million, and draws from reserves +$270.6 million (with B-04).
  - *TO Live and Exhibition Place, 2021:* positions fall by 78% and 30%, then come back.
  - *Suggested fix:* extend the COVID-19 and child care notes, and add one for Shelter in 2026.

#### Compared with the earlier briefs, and with Part A

*(Read after items 1 to 6 were written down. The earlier briefs were searched for each subject above, not read from end to end.)*

- **Part A and Part B agree** where they meet: the workbook totals from 2022 on, the Community Housing subsidy, and the special levies.
- **B-05:** pbrief-014 wrote the sentence "But a program's costs in 2019 aren't comparable with later years", and attached the note to the internal charges line and the categories only. The record of cbrief-040's review says that the wording was checked, and doesn't mention programs.
- **B-06:** no brief mentions that the City restates the previous year's budget by program. Reviews compared each year with its own book, where everything agrees.
- **B-07:** this was known. pbrief-007 called the money "probably the province's", and Henrik approved setting it against grants. The planner's check quoted the "fully funded" sentence on PDF p. 9, but it didn't get into the reason in the mapping or onto the page. pbrief-008 noticed that 2019 has almost no such row, and dropped the rule for 2019. No note about comparing the two years followed.
- **B-08:** pbrief-013 and pbrief-015 call Human Services Integration a new office in 2020. They don't mention where its $8.3 million and 87 positions came from. pbrief-008 does record that Transit Expansion was a new division.
- **B-04:** pbrief-017 noticed the $327.7 million that Shelter draws from reserves in 2026, as a reason for showing transfers on the dashboard. It didn't ask where the money came from.
- **Building Code Act fund (item 4):** pbrief-002 found it for 2025 and recommended leaving it as a transfer, because no row names it. The link to Toronto Building's own rows is new here.
- **Where the earlier work is better than my first answer:** the gas tax in 2019, the Parking Authority's surplus rows, and `Contra-Cap` in 2026 (item 1).

#### The 20 judgements

They are in [notes/2026-12-28-judgements-for-henrik.md](../notes/2026-12-28-judgements-for-henrik.md). What we did is in [notes/2026-12-28-judgements-our-answers.md](../notes/2026-12-28-judgements-our-answers.md), to be opened afterwards.

The amounts were read from `working/`, except for numbers 8 and 15, whose rows were picked by our rules C02 and C07. The effects were worked out by a script. It found all 38 quotes and figures that were tested on the PDF pages cited, and didn't find a wrong one put in on purpose. Of the 20, the auditor would choose differently for two (numbers 6 and 13), and thinks that another treatment is as good for five (1, 8, 9, 10 and 19).

**Part B is done.** Findings: B-05, B-06 and B-07 (Medium), and B-01 to B-04, B-08 and B-09 (Low). None is High. No figure in `output/` was found to be wrong. The judgements that move the surplus by 1% or more are disclosed on the pages, with two gaps, both for 2026: the interest method (B-03), and Shelter's draw from reserves (B-04).

#### The planner's check of part B

*(December 28, 2026, by the planner session, with its own scripts and reading. The auditor's text above is unchanged.)*

All nine findings are confirmed, with two corrections:

- **B-08, cyber security: the move is real, but the $10.3 million is wrong.** In the table on PDF p. 100 of the 2021 book, the 2020 column has five amounts for six programs. The $10,278 thousand is 311 Toronto's (its own 2020 budget was $10,175 thousand), and the cyber office's place is blank. The right figures are on PDF pp. 475 and 476: a 2020 budget of $11.3 million gross ($10.8 million net) and 39 positions, inside Technology Services' budget and then transferred. The same error is under item 5, for P35.
- **B-05: the note does show for a program in one breakdown.** I ran the dashboard's own code for Fleet Services, Legal Services and Court Services, by expenses and by net. The note shows when expenses are broken down by the statement's lines, because "Internal charges" is then one of them. It doesn't show by services, areas or functions. The rank stays Medium.
  - *The suggested fix needs changing.* A note that has both a line and program codes shows on its line only for those programs (`noteHolds` in `web/dashboard/src/model.ts`). Adding codes to this note would hide it on the Internal charges line everywhere else. Use a second note, for the programs only.

**What was repeated:** the amounts in B-01, B-02, B-04, B-05, B-07 and B-09 from `output/`; the seven growth figures in B-06, and the 2019 and 2025 totals, from the budget books; the words that B-01 to B-04 and B-07 describe, or say are missing; and the cited pages for B-07 and B-08.

**What wasn't:** the restated totals in B-06 for 2020 to 2024, and which programs besides those three B-05 affects. Check both before any wording quotes them. B-06 says that the City moves money "after a budget is approved". The books show only that the next year's book restates the budget, so say that instead.

**Smaller:** in B-07, Shelter's provincial support leaves out the activity for the housing waiting list. For the whole service, it is $193.7, $60.8 and $31.2 million.

### Part C: the known soft spots

Run by a Claude Opus session on 2026-12-28. It used its own code and its own copies of the PDFs' text. "Known" findings (A-01 to J-19) aren't repeated here.

#### Item 1: the staffing estimates

The file `mappings/staff-positions.estimates.csv` has 105 rows: 70 estimated counts, and 35 rows that say why a program has no measure or shares one. The 70 match the rows marked `estimate` in `output/staffing.csv`.

| Kind | Rows | How it was checked | Result |
|---|---:|---|---|
| All positions taken as operating | 34 | The count against the City's document, and the capital positions in the years that have a split | All 34 match. Each of the seven programs has a year when the City gives a split, and it shows no capital positions |
| Budget book total less capital positions | 20 | Recomputed from the staff tables | All 20 match |
| Budget book total less an estimated capital share | 2 | Recomputed: Solid Waste 2022 (4.90%) and Toronto Water 2022 (6.74%) | Both match |
| TTC split by pay | 14 | Recomputed from `output/` | All 14 match. The method is weaker than it needs to be: see C-01 |
| No measure: Council, the Mayor, the conservation authority, the Atmospheric Fund, corporate accounts | 33 | The pay amounts quoted, from the detailed budget; the counts, from the City's documents | All the amounts match. One reason is wrong for two years: see C-02 |
| Two housing programs measured together (2022) | 2 | The four budget totals and both restated counts | All match (2023 housing note, PDF p. 16; 2023 shelter note, PDF p. 12) |

**A test of the method for "book total less capital".** It takes every position added late as an operating one. The largest case is City Planning in 2023: 74 positions added, for an estimate of 542.9 operating positions. In 2024 Council approved exactly 542.9 operating positions (2024.MPB15.1, PDF p. 11). The other 2023 estimates also sit between the City's figures for the years on either side, or equal the next year's.

**The quotes behind the counts.** Of the 517 quotes in the staff tables, 484 are on the cited page by an automatic match. Another 29 are rows of a budget book's table, where the PDF's text keeps names and numbers apart, so the match can't work. The other four were read by eye, and are right.

**C-01, Medium: the City gives a count for Wheel-Trans every year, and we estimate one instead.** Our reason mentions a budget book count only for 2022. But the book's table of approved positions lists Wheel-Trans on its own line in every year, and with Conventional it adds up to the TTC total in Council's decision (in 2023, 16,787.5 against 16,787). Those are total positions. But in 2019, the one year with a split for each part, all 637 of Wheel-Trans's were operating, and the detailed budget has no recovery from capital in Wheel-Trans in any year. So the book's count is the better estimate.

| Year | Budget book | Its PDF page | Ours | Ours is lower by | Average pay, ours | With the book's count |
|---|---:|---:|---:|---:|---:|---:|
| 2020 | 623.0 | 108 | 619.9 | 0.5% | $110,535 | $109,977 |
| 2021 | 591.0 | 107 | 570.9 | 3.4% | $112,239 | $108,416 |
| 2022 | 592.0 | 105 | 566.4 | 4.3% | $113,434 | $108,531 |
| 2023 | 611.0 | 105 | 578.7 | 5.3% | $120,287 | $113,927 |
| 2024 | 613.2 | 110 | 596.3 | 2.8% | $122,660 | $119,280 |
| 2025 | 617 | 109 | 582.2 | 5.6% | $132,383 | $124,914 |
| 2026 | 675.0 | 268 | 613.9 | 9.1% | $139,431 | $126,810 |

TTC Conventional would change by 0.4% or less, and the TTC as a whole not at all. Our method also makes average pay the same in both parts, which the City's counts show isn't so. *Suggested fix:* use the book's count as Wheel-Trans's operating positions, and the TTC's operating total less that for Conventional. It would stay marked as an estimate.

**C-02, Low: the reason given for the 2019 and 2020 corporate counts describes only part of them.** It says "parking tag operations, 394", beside counts of 407 and 397. For 2019, Council's decision says that the 407 are "394 positions for Parking Tag Enforcement and Operations and 13 positions for the Chief Transformation Office" (2019.EX2.5, PDF p. 26). The same words are in `output/staffing.csv`. These positions are outside every measure and total. *Suggested fix:* say in the reason what the other 13 are, and that 3 in 2020 aren't explained.

**Couldn't be checked:** whether the Police have had any capital positions since 2021, because the City gives only a total. The 2021 budget note says that 7,388 of the 7,524 approved positions are funded (PDF p. 10). So average pay per *filled* position would be higher than ours.

#### Item 2: the corrections made after the review of December 20

They are in commit bc77316. All of them are right, worked out from `output/`:

| Page | Sentence | Worked out | On the page |
|---|---|---|---|
| 2019 | Without the $207.0 million offset for costs charged to capital | Revenues $12,345.9 million, expenses $10,654.0 million | The same |
| 2019 | If the $97.8 million dividend is internal | Revenues $12,041.2 million, surplus $1,594.1 million | The same, in both places |
| 2020 | If row 10217 is provincial support | Revenues $12,488.1 million, expenses $10,666.8 million | The same |
| 2021 | Without the $1,519.0 million of COVID-19 support | Revenues $11,585.5 million, surplus $434.5 million | The same |
| All eight | "The changes in how money is counted lower revenues and expenses by the same amount" | The statements before and after differ by $30.0 to $37.0 million, equal on both sides in every year, and the surplus doesn't move | True |

The 2019 page's other correction of that day, the what-if for a 72% share of principal, is also right ($1,790.6 million, or $98.7 million higher). No findings.

#### Item 3: the notes in the dashboard

All 43 notes in `mappings/trend-notes.csv` and all 7 in `mappings/support-notes.csv` were read against `output/`. Every amount was worked out again, and every page they cite was read.

**The six notes changed in version 1.6.1 are right:**

| Note | What it says | What the files show |
|---|---|---|
| `equity-2020` | A service of its own in 2019, moved in 2020 | $2.6 million on its own in 2019. In 2020 it's in the name of the larger service (People Equity & Human Rights) |
| `311-activities-2021` | No activities in 311 Service Delivery in 2021 | None are named that year. They are in 2020 and 2022 |
| `shelter-sites-2021` | $284.0 million, then $571.6 million; $281.3 million of pandemic costs | The same. The note's page (2021 shelter note, PDF p. 12) has $281.336 million in its text. The table on that page prints 276,335.8, but the appendix (PDF p. 23) has 281,335.8, so the table seems to be the City's own slip |
| `financial-strategies-2021` | No activity from 2021 to 2023 | True. The 2023 rows are all $0 |
| `festivals-2021` | The budget doubled, and grants and transfers are new | $7.0 million, then $14.5 million, with $1.4 million of grants and $1.2 million of transfers that weren't there in 2020 |
| `financial-reporting-2024` | Three activities seem to be merged | $4.7 million for the three in 2023, $5.2 million for the one in 2024 |

**The other 37 trend notes:** every amount matches but one (C-03). So do the sums, such as World Cup costs as 23% of the rise in expenses (23.4%), and the statements about page numbers. The readings that the notes mark as ours ("we think") fit the amounts. Two examples: Shelter's housing stability activity falls by $49.7 million in 2023, and $68.7 million appears in the two new activities; and in 2024 the vacancy adjustments of Transportation, Water, Seniors Services and Real Estate are each close to the rise in their Permanent Salaries (Transportation: $26.7 million against $26.5 million).

**The seven support notes:** all the amounts and pages match.

**C-03, Low: the note `wsib-2021` has one amount slightly off, and one statement that stops being true.** It gives $24.2 million of workers' compensation costs for 2021. The two rows' labels add up to $24.149 million, so it should be $24.1 million. It also says that Disability "falls to about $1.4 million from 2021". That holds for 2021 to 2023. After that it's $1.8, $2.0 and $3.5 million (2024 to 2026). *Suggested fix:* "$24.1 million in 2021", and "about $1.4 million from 2021 to 2023".

**Not a finding, but worth a sentence:** `internal-charges-2020` explains the pair of $150.0 or $60.0 million between corporate accounts. It doesn't mention that in 2026 the World Cup adds $64.2 million of charges from the Police ($56.3 million) and the Paramedics ($7.9 million). So a reader who takes out the $60.0 million will still see 2026 rise.

**Notes that the decided changes will make untrue** (a list, not findings):

| Note | Decision | What changes |
|---|---|---|
| `internal-charges-2020` | B-05 | A second note is needed for the programs, as part A and the check of part B say |
| The two notes on Toronto Water and Solid Waste's contributions, which say "reserves" for 2019 to 2021 | J-09 | The money would be shown as going to capital in all eight years, so most of the break goes away on our lines. It stays for the City's own categories |
| The two notes on capital from current | J-10, J-04 | 2024 to 2026 would be counted as money to capital, and the special levies would leave that line |
| The two notes on recoveries from capital | J-06 | They set apart the $78.1 million of 2020 that comes off grants, which would become provincial support |

#### Item 4: the weak points and open items on the eight pages

**What was checked,** in the "Weak points" and "Estimates and open items" sections of all eight pages:

- **Amounts with a row number:** about 150, against `output/`. All match, to rounding.
- **Sums and counts without row numbers,** such as the money set aside in reserves, property tax that the City pays itself, payments from agencies and boards, costs charged to capital, hotels, and reserve draws that we couldn't match to a fund. All the amounts are right.
- **Every what-if,** worked out again from the statement's totals. All are right.
- **The tables of restricted reserve funds** (2019 to 2024), against the City's reserve forecasts. The amounts, pages and totals that were checked are right.
- **About 45 PDF citations.** All but one are on the page cited. The other is the 2026 page's "about 44%", which it says was read by eye from a chart (2026 budget book, PDF p. 88). The page has no text that could confirm it.
- **The Community Housing money.** The 2022 page says that the subsidy of $275.3 million is inside the rows of two programs. Those programs' expenses are $1,325.1 million, and the book's figures for the two, plus the subsidy, give the same.

**Findings**

**C-04 (Low). The 2022 page says that a pair of matching rows at Exhibition Place is in 2026 too, and it isn't.** `docs/2022-budget-restated.md`, line 635: "A pair like it is in every year from 2022 to 2026." The two amounts are the same in 2022 ($3,801,300), 2023 ($3,773,111), 2024 ($3,575,943) and 2025 ($3,662,811). In 2026 they are $3,731,327 (row 3641) and $4,407,928 (row 3634). The 2024, 2025 and 2026 pages have this right. *Suggested fix:* "from 2022 to 2025".

**C-05 (Low). The 2019 page says that its table of open items is complete, and it isn't.** Line 516: "These are all the items of $16.9 million or more, which is 1% of the surplus, and the smaller ones that the files don't explain." The table leaves out at least five larger items that are judgements: costs charged to capital ($207.0 million), provincial gas tax ($91.6 million), property tax that the City pays itself ($49.9 million), development charges ($45.6 million) and grants to developers ($31.2 million). The page explains each of them elsewhere, with a what-if for the ones that could move the surplus. So no information is missing, but the sentence is wrong. *Suggested fix:* "These are the items that we are least sure of. The [changes](…) above have their own what-ifs."

**C-06 (Low). The pages for 2023 to 2026 don't say what changes if the dividend, probably from Toronto Hydro, is counted as internal.** The tables for 2019 to 2022 do. The later pages say that investment income includes it, and who we think pays it. The 2025 and 2026 pages also say that we treat Toronto Hydro as an outside organization, but only in the weak point about the $25.0 million. The 2023 and 2024 pages don't say it at all. The effect is more than 1% of the surplus every year:

| Year | Dividend, $ millions | Share of the surplus | Surplus if internal |
|---|---:|---:|---:|
| 2023 | 95.4 | 4.5% | 2,027.8 |
| 2024 | 80.0 | 4.9% | 1,558.9 |
| 2025 | 60.0 | 3.3% | 1,757.2 |
| 2026 | 40.0 | 3.2% | 1,209.1 |

These use today's surplus, before J-13 and J-19. *Suggested fix:* add the line to the four tables, in the words that the 2022 page uses. J-19 is about the same company, so both can be done together.

**Small things, not findings:**

- The eight tables don't list the same items. Gas tax and development charges are in the tables for 2021 to 2024 only. The other pages cover them under their own headings.
- The 2022 page counts "133 rows" in 36 programs among the draws that we couldn't match. That includes rows of zero. Without them it's 108 rows in 33 programs. The amount, $234.2 million, is right.
- Street furniture money is called advertising on the 2021 and 2022 pages, and money from an unnamed source, with a lead, on the later ones.

**What couldn't be checked:** four lines in the 2023 and 2024 tables of restricted funds that each add several funds together (State of Good Repair, Community Services, Community Initiatives and Third Party Agreements). I didn't work out which funds they contain.

**Sentences that the decisions will make untrue.** This is a list for whoever makes the fixes, not findings. Each fix also needs the 2019 to 2026 figures in `scripts/product_notes.py` looked at, because the next spreadsheet revisions use them.

| Decision | Pages | What becomes untrue |
|---|---|---|
| J-04, special levies | All eight | "The same money goes into reserves", in the changes since the earlier revision, and the section on money moved between the City's own accounts |
| J-13, Building Code Act fund | All eight | Every surplus and revenue total, and every what-if that gives one. The withdrawals from reserves, and the draws that "we haven't matched" |
| J-13 | 2019 to 2025 | The Building Code Act line in the table of restricted funds (10.8, 10.5, 12.2, 17.6, 21.5, 31.7 and 22.3), the table's total, the same total in the table of open items, and "We left all of this in the transfers" (2019 to 2024) |
| J-19, $25.0 million | 2025, 2026 | The weak point "One $25.0 million expense may be an investment" (2025) or "is almost certainly an investment" (2026), its line in 2025's table, the expense and surplus totals, and the what-ifs |
| J-06, $78.1 million | 2020 | The line "Capital money for shelter grants", the section on that judgement, and the revenue and expense totals |
| J-09, Water and Solid Waste | 2019 to 2021 | "The money that Toronto Water and Solid Waste save for capital is on a different line", and change 2 |
| J-09 | 2022 to 2025 | "Before 2022, the City labelled the money … so compare our 'To capital projects' line with 'Contributions to reserves'" |
| J-10, capital from current | 2024 to 2026 | Anything that counts it in the contributions to reserves |
| A-03 | 2019 | "We haven't checked which rows hold it" |
| B-03 | 2026 | The line on the interest share of debt charges |
| B-04 | 2025, 2026 | The paragraphs on large reserve draws |
| Item 2 above | All eight | "so no session has reviewed those corrections" (or "that correction"), under "Who has checked it" |

#### Item 5: the list "Still open from earlier days"

Each entry in `sessions/agenda.md` was compared with the files. No new finding.

| Entry | State |
|---|---|
| Our labels are fixed, because links use them | **Still holds, and has been kept.** `link-renames.json` is empty. The names of the groups in the Budgetpedia lens and the display labels are the same as on December 23, when the dashboard went live |
| Alex Freeman's page reads our files | **Still holds.** The fixes for J-04 to J-19 will change figures and lines in `output/`, so they belong in `CHANGELOG.md` |
| Next revisions: add the CC BY 4.0 notice | **Still open, and nothing in the code will remind anyone.** `scripts/export_products.py` has only the City's licence notice (line 86), and `product_notes.py` doesn't mention ours. J-04 to J-19 will need new revisions of all eight years, so this comes due then |
| Next revisions: the Planning Act wording and 2019's amount | **Done, as it says.** Both are in `product_notes.py`. 2019 now starts from $45.404 million |
| Links in a PDF saved from Safari | **Still open.** It needs a person with Safari. Not checked here |
| Corrections after the December 20 review | **Settled** by item 2. The pages still say that nobody has reviewed them |
| `export_summaries.py` can't read the 2021 book | **Still true from reading the code, but mostly overtaken.** The program looks for the words "Appendix 1.1.1" to "1.1.3". In the 2021 book they are also on a contents page (PDF p. 99). I didn't run it. The 2021 net budgets now come from `export_net_budgets.py`, written later. Only the tables of gross expenses and revenues would be new, and nothing needs them. It could be dropped |
| In January: redraw the chart | **Still open.** The script does stop once a 2026 price index is in the file, and the file ends at 2025. The figures quoted there ($1,691.9 and $1,249.1 million) will change with J-13 and J-19, and "a transfer (C04)" will need J-04's new wording. The chart will also need redrawing when those fixes are made, which may be before January |
| Worth remembering: source files on Drive | **Agrees with the folder here:** 325 PDFs and workbooks. The Drive copy itself wasn't checked. The checksum list has 329, because it also has the four Statistics Canada files, which are in git instead |
| Worth remembering: the other entries | Rules, not tasks. They agree with `CLAUDE.md` |

**Outside that list:**

- The agenda says that no session has reviewed the six trend notes changed in version 1.6.1. Item 3 settles it: all six are right.
- **The list leaves something out.** The 2025 and 2026 pages each have a paragraph that starts "Not reviewed yet", about additions made on December 19: the second principle, parking tags as a whole, and a few notes. The agenda doesn't carry it. The amounts in the weak points were checked under item 4, but I didn't review the sections on parking tags or the second principle.

**Part C is done.** Six findings: C-01 (Medium), and C-02 to C-06 (Low). None is High, and no figure in `output/` was found to be wrong. In `output/staffing.csv`, C-01 is about a weaker estimate where the City gives a count.

#### The planner's check of part C

Done by the planner session on 2026-12-28, with its own code. All six findings are confirmed.

- **C-01:** Wheel-Trans's count was seen for all seven years, 2020 to 2026, on the pages cited. In 2026 the two parts add up to Council's total (17,969 and 675, 18,644 together). The seven gaps and the average pay were recomputed from `output/staffing.csv`, and match to within $6. That all of these positions are operating is still an assumption, supported by 2019.
- **C-02:** the sentence is on PDF p. 26 of 2019.EX2.5.
- **C-03:** the two rows' labels add up to $24.149 million in 2021. What stays in Disability is $1.4 million in 2021 to 2023, then $1.8, $2.0 and $3.5 million.
- **C-04:** the pairs match in 2022 to 2025, and not in 2026.
- **C-05:** the five items are on the page, outside the table.
- **C-06:** only the 2019 to 2022 tables have the line. The four surpluses are right.

Items 1 to 5 weren't repeated beyond the findings.

### Part D: what can be used again

Run by a Claude Opus session on 2026-12-28. It read both skills, every script in `scripts/`, every tool in `ai-scripts/`, the headers of `mappings/`, and the facts typed in the dashboard's code. Two long lists of texts were skimmed, not read line by line: the yearly blocks in `product_notes.py`, and the lists of sentences in `export_staff_positions.py`. Claims marked *tested* were tried on a separate copy, by changing one thing and running the script. Findings are D-01 to D-08, at the end.

**In short:** the method and the machinery that applies rules are mostly general. The reading of PDFs and the words for readers mostly aren't. The rules themselves are where they should be, in `mappings/`, for the statements, the lenses and the property tax page. The staffing figures are the exception: there, several rules are still in the code.

#### Item 1: three groups

**The scripts**

| Script | Group | Why, and what would change |
|---|---|---|
| `export_licences.py` | General | It works for any web project built with npm |
| `normalize_year.py` | General after a small change | It applies any rules, first match wins, and checks rows, amounts, approvals and totals. The change: the three types and their names, the reserve lines (line 59), the statement's name (58), and who approves (68) |
| `export_working.py` | General after a small change | It copies a spreadsheet to a CSV with row numbers, and stops at anything unexpected. The change: the list of sheets (21) and the column names (32) |
| `check_organization.py` | General after a small change | It checks that each unit has one code and one place a year. The change: years (39) and top groups (40) |
| `export_all_years.py` | Split. The checks and the file writing are general. The guide's figures (226–288) fit only these files | It reads the finished file back and compares it with its sources, which is worth copying anywhere |
| `export_support.py` | General after a medium change | The best example here of rules kept in a mapping file: every row must match one rule, and every label a rule names must occur. The change: what the parts can count as (70–77), and the page's idea of tax support |
| `export_dashboard.py` | General after a medium change | Lenses, groupings, filters and notes all come from mapping files. The change: the years, the base year, the estimates for 2026, the statement's line names, and the links read from the front page |
| `export_staffing.py` | Split. The arithmetic of pay and support per position is general. The labels, the TTC, parking tags and the capital share fit only these files | See D-01 and D-03 |
| `export_products.py` | Split. Numbering, protecting and comparing published revisions is general. The sheets need a medium change | The first note on taxes looks for rules R02, R05 and R10 by number (627). The numbers mean the same three lines in all eight years |
| `product_notes.py` | Split. Filling amounts into sentences from the data, and refusing typed amounts, is general. The words, over 1,500 lines, fit only these files | |
| `export_chart.py` | Fits only these files | One chart with its own words. See D-02 |
| `export_statscan.py` | General after a small change | It works for any Statistics Canada table once the file, place and known breaks are given |
| `export_net_budgets.py`, `export_summaries.py` | Fit only these budget books | They depend on where words sit on a page. The function `words()`, which reads a PDF's words with their positions, is general. So is the check that the lines add up to the printed totals |
| `export_staff_positions.py` | Fits only these documents | Its rule is general: stop at any sentence about positions that nobody has read. Its lists aren't (see D-05) |

**The checking tools in `ai-scripts/`**

| Tool | Group | Why |
|---|---|---|
| `pdf_text.js`, `pdf_page_image.js`, `session_usage.py` | General | They know nothing about budgets. The first two need a Mac |
| `check_rows.py` | General after a small change | It reads the spreadsheet a second way, without the pipeline's library. Only the sheet and years are fixed |
| `compare_rules.py` | General after a small change | It compares two years' rules, using the pipeline's own matching. The thresholds (25% and $5 million) should follow the size of the budget |
| `check_codes.py`, `check_function_groupings.py` | General after a small change | Years, and the City's label "Not assigned" |
| `check_page.py` | Split | Checking that each quote is on the page cited is general. How documents and programs are named is Toronto's |
| `compare_versions/` | General after a small change | It compares two builds of a site, view by view. The list of views is the dashboard's |
| `check_drive_sources.py` | General after a small change | It compares two lists of file names |
| `check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`, `check_trend.mjs` | Fit only this dashboard | Their approach is general: run the page's own arithmetic, and compare it with sums worked out separately |
| `book_net_budgets.py` | Fits only these books | It prints what `export_net_budgets.py` reads |

**The kinds of check**

| Check | Group |
|---|---|
| Every source row is used once, with its row number, and rows and dollars are counted before and after | General |
| Every rule matches the number of rows and dollars that were approved | General |
| Added rows are kept apart, and a split adds up to zero | General |
| Nothing unapproved is used, and nothing is written if any check fails | General |
| A quote's words are on the page cited | General |
| A published file never changes | General |
| The result is added up a second way, without the first way's code | General |
| Every unit has one code and one place in each year, and gaps between years are explained | General |
| Statement totals agree with the approved totals | General. The totals themselves are for one year |
| Revenues less expenses less net transfers is zero | General where the source holds both sides of a balanced budget. Other figures need another control total |
| The source agrees with a second official document | General as a step. Which document, and the known differences (special levies, the Atmospheric Fund), fit only these files |

**The steps of `prepare-budget-year`**

| Step | Group | Why, and what would change |
|---|---|---|
| Ground rules: ask, estimate and label, keep the publisher's labels, never merge silently | General | |
| 1. Check the files | General | The lists of documents to look for are the City's |
| 2. Balance it | General after a small change | It needs a source that should balance. Which programs don't is Toronto's |
| 3. Split debt charges | General after a small change | Needed wherever interest and principal are one amount. The sources for the split change |
| 4. Classify every row | Split. "Does the money cross the circle?" is general, and so are the tests of a rule (largest rows, rows that match nothing, pairs that cancel). Most of the examples and labels fit only these files | |
| 5. Group revenues and expenses | General after a medium change | The test, what a reader would expect, is general. The groups must be chosen again |
| 6. Check | Split, as in the table above | |
| 7. Bring it to the person who decides | General | Largest and least certain first |
| 8. Explain it | General after a small change | The page's plan is general. Its names and links aren't |

**The steps of `prepare-staff-positions`**

| Step | Group | Why, and what would change |
|---|---|---|
| 1. Find the documents, and ask which version is final | General | The order of the sources would change |
| 2. Tell the script about the year | Fits only these files | |
| 3. Compare each total with a second source | General | |
| 4. Look for missing splits | General after a small change | Needed where staff are paid from two budgets |
| 5. Match rows to program codes | General | |
| 6. Settle the counts that don't fit | Split. The order of estimates, and leaving out what can't be measured, is general. The TTC and parking tags aren't. The range for average pay should be set again | |
| 7. Take capital recoveries off pay | Fits only these files | The idea applies wherever pay is recovered from another budget. The labels and the 2026 share don't |
| 8 and 9. Check, and bring it to the person who decides | General | |

**`mappings/`:** the columns of the rules, codes, lenses, notes and scope-change files are general. Every row in them is Toronto's.

#### Item 2: written in code, but should it be in a mapping file?

`CLAUDE.md` says that a lens's groups live in mapping files, never in code, and that name mappings have their own table, with a reason and source. **For the statements, the lenses, the filters and the notes, this holds.** No rule or group of the statements is in the code, and a new grouping needs no code. The exceptions are below.

**Could go wrong without a warning**

| Where | What is in the code | What would happen |
|---|---|---|
| `export_staffing.py` 38, 39, 114–117 | The City's labels for pay and for capital recoveries | A renamed label moves money to the wrong measure (tested; D-01) |
| `export_staffing.py` 37 | The list of years | The dashboard is built without a year of staffing (tested; D-07) |
| `export_chart.py` 93–98; `about.md` 30, 85, 104–106; `support.ts` 334–335 | Amounts, shares and the 2% assumption, in sentences | The words stay as they are when the figures change (D-02) |
| `allmoney.ts` 43, 54 | The name "Development charges" | If our name for it changed, up to $47.7 million a year (2026) of corporate development charges would move to general revenue (tested). `check_all_money.mjs` and `check_support.mjs` should show it, if someone runs them |
| `export_staff_positions.py` 48–82, 253 | Which names mean the same program, and our readings of some sentences | A wrong match shows only if the totals then differ from the budget book (D-05) |
| `product_notes.py` 160–329 | The meaning of each rule number, and the reason for each group, in words shared by all years | A new year gets the usual words even where its rules differ. The skill warns about this, but no script checks it |

**Would stop with a message, so harmless**

| Where | What is in the code |
|---|---|
| `export_working.py` 21–40 | Sheets and column names |
| `normalize_year.py` 58–59, 110 | The reserve lines, the statement's name, and what counts as a filler row. The approved totals would disagree |
| `check_organization.py` 40; `export_dashboard.py` 234, 619–626 | Top groups and statement line names |
| `export_support.py` 70–77 | What the parts can count as. A renamed statement line stops it (tested) |
| `allmoney.ts` 31–43 | Which part of the bars each of our lines goes to. An unknown line is an error |
| `export_staffing.py` 50, 57 | Parking tags (P30) and the TTC (P56 and P57), by our own fixed codes |
| `export_net_budgets.py`, `export_statscan.py` | Repairs to cut-off labels, expected row counts, known breaks. Each is checked |
| `export_staff_positions.py` 123–384 | Quotes, page numbers and counts. Each quote must be on its page |
| `export_dashboard.py` 85, 767; `export_chart.py` 26 | The 2026 estimates. Both stop when the real price index arrives |
| `product_notes.py` 64–69 | Row numbers, each with its label, so a wrong row matches nothing |

The amounts in the checking tools are expected values, which is where they belong.

#### Item 3: the same thing in two places

| What | Where | Agree today? | Would a difference be caught? |
|---|---|---|---|
| The list of years | `export_working.py`, `export_dashboard.py` (which `export_all_years.py` and `export_support.py` reuse), `check_organization.py`, `export_staffing.py`, `export_staff_positions.py`, `export_chart.py`, `product_notes.py`, and four tools | Yes | Mostly. Not for staffing (D-07). A tool with a short list would check fewer years, and pass |
| 2026 as the base year | `export_dashboard.py` and `url.ts` 48 | Yes | No |
| 2% inflation for 2026 | Numbers: `export_dashboard.py` 85 and `export_chart.py` 26. Words: the front page, `about.md` 34, `support.ts` 334 and the all-years guide | Yes | Only the guide |
| Reading "2019-2026" as years (`span`) | Three scripts, two tools and the dashboard | Yes. The one in `check_organization.py` takes no lists with ";", and stops at one | Yes |
| Keeping the old `produced_on` | `normalize_year.py`, `export_all_years.py`, `export_staffing.py` | **No.** The third doesn't work (D-06) | No |
| What counts as "approved" | `normalize_year.py` asks for a name and a real date. The others ask only that the status starts with "approved". `export_staffing.py` doesn't ask | No (D-03) | No |
| Property tax support by program | `export_support.py` with its mapping file, and `allmoney.ts` | Yes, by the last recorded run | Yes, by `check_support.mjs` |
| Staffing for groups of programs | `export_staffing.py` and `staffing.ts` | Yes, by the last recorded run | Yes, by `check_staffing.mjs` |
| "Direct service costs", and P30 | `export_staffing.py` 40 and 50, `staffing.ts` 157 and 22 | Yes | Partly, by the same tool |
| The dashboard's measures | `export_dashboard.py` 123 and `url.ts` | Yes | A note naming an unknown measure stops the build. A new measure in `url.ts` isn't noticed |
| Which rows are fillers | `normalize_year.py`, `check_rows.py`, `export_all_years.py` | Yes | Yes, they check each other |
| Reasons for the rules | The `reason` columns, and short versions in `product_notes.py` | Not compared in full here | No. The skill asks a person to read them |
| Debt ratios and special levies by year | The yearly mapping files, and `prepare-budget-year` 109 and 163 | Yes, in all eight years | No (D-08) |
| A CSV reader | Three `.mjs` tools, in slightly different versions | Yes, in effect | They would fail or miscount |

Some copies are on purpose: a check should not use the code it checks. That applies to the tools in `ai-scripts/`, not to the copies within `scripts/`.

#### Item 4: what a newcomer would need to be told

**The order of the steps isn't written in one place.** `CLAUDE.md` lists the commands under topics. From the code, the order for a new or changed year is:

1. `export_working.py`, then `normalize_year.py` for the year, once its rules are approved.
2. The staff tables: `export_staff_positions.py`, then `export_staffing.py`. The second needs step 1.
3. `export_net_budgets.py` and `export_statscan.py`, if there is a new book or release.
4. The code tables, placements and trend notes, checked with `check_codes.py` and `check_organization.py`.
5. `export_products.py`, then a review, then `--published` with the reviewed file's checksum. No rebuilding in between.
6. `export_all_years.py`, which lists the published revisions, and `export_chart.py`.
7. The front page's date and links, then a commit, then `export_dashboard.py` and the build. The dashboard takes its links and date from the front page, and names the last commit.

**What to know that the files don't say clearly**

- **`expected_rows` and `expected_amount` don't prove that a rule is right.** They prove that it still does what was approved. The skill says how to choose them, but someone reading a mapping file won't know.
- **The order of the rules matters:** the first match wins. A new rule in the wrong place changes others.
- **"Approved" in a file is typed by a session.** The proof is in the brief that it names.
- **Three checks compare with fixed files.** `check_all_money.mjs` compares with a table and a mock-up in `notes/`, and `check_trend.mjs` has a typed list of known renames. When the approved fixes for J-04 to J-19 change figures, the first will fail correctly. Its fixed files will then have to be replaced, not the figures.
- **Adding a year touches at least 11 lists,** given in item 3. The skills mention four: those of the two staffing scripts, `export_dashboard.py` and `check_organization.py`.
- **Two tools aren't in the list in `ai-scripts/README.md`:** `check_function_groupings.py` and `pdf_page_image.js`.
- **`support.json` has no separate check of its own.** The header of `check_support.mjs` says that one should be written. For now, its own build checks and the comparison in item 3 cover it.
- **What isn't in a fresh copy:** the PDFs, LibreOffice and poppler, and access to the published sheets. Some tools need a Mac.
- **Knowledge found only in briefs or notes:** how wording for readers gets approved, which rounds of review each dashboard version had, and why some approaches were dropped. The reasons for the figures are in `mappings/` and `docs/`.

#### Item 5: the order of the work, for another set of figures

**Lift out first**

1. The two principles: count the money that crosses the circle, and keep the publisher's rows and labels beside ours.
2. `export_working.py`: a faithful copy with row numbers, and `check_rows.py` to test it.
3. `normalize_year.py` with its mapping columns: rules, approvals, added rows, expected totals.
4. `compare_rules.py`, for carrying rules from one year to the next.
5. The code tables with years, and `check_organization.py`.
6. The checks: quotes on pages, protected revisions, and adding up a second way.

**Rewrite**

1. The rules themselves, the groups, and the words for readers.
2. Everything that reads a table from a PDF, except `words()`.
3. The balance step, if the source isn't a balanced budget. Another control total has to take its place, chosen before any rule is written.
4. Staffing, if there is any. Put its labels in a mapping file from the start.

The dashboard's export comes last. It needs only the finished rows, the codes and the lenses.

#### The findings

No published figure was found to be wrong. Two of the eight concern something that is untrue today (D-06, and the skill's status in D-08). The others are places where a later change could go wrong without a warning.

**D-01 (Medium). The staffing figures depend on City labels typed in the code, and a new label moves money without a warning.** `scripts/export_staffing.py` lists the names of the pay categories (line 38) and of the capital recoveries (lines 39 and 114–117). Any other category in direct service costs counts as support. The City does rename these: `Salaries And Benefits` was split in two in 2021, and `Transfers From Capital` became `xTransfers From Capital` in 2025. Each test below changed one label in a copy:

| Label changed | What happened |
|---|---|
| `Benefits`, 2024 | No warning. $1,718 million moved from pay to support: pay fell by 24%, and support went from $1,223 to $2,942 million |
| `xTransfers From Capital`, 2025 | No warning. Support fell by $309 million (24%), and pay rose by $299 million |
| `Contra-Cap-S&B`, 2026 | No warning. Pay rose in every earlier year, by $100 million in 2019 to $131 million in 2025 |
| `Benefits`, 2026, and `Salaries`, 2024 | It stopped, but only because a few programs' pay fell below zero |

`export_all_years.py` stops at a category that has no code, so a person would learn that a category is new, but not that it matters for staffing. It wouldn't notice the third. *Suggested fix:* a small mapping file that says, for every category in direct service costs, whether it's pay, a recovery or support, by year. Stop at any category that isn't listed, and when 2026 has no `Contra-Cap-S&B`.

**D-02 (Low). Amounts typed in sentences on the front page's chart and in the dashboard's About aren't checked against the data.** They are in `scripts/export_chart.py` 93–98 and `web/dashboard/src/about.md` 30, 85 and 104–106. All of the ones compared are right today: $1.0 to $1.2 billion, $85 and $459 million, $337.5 million, "flat from 2025 to 2026", the eight support percentages and 42% interest. The amounts on reserves ($154.7 and $209.7 million) and the $1,039.5 million surplus agree with the yearly pages. The spreadsheets' notes refuse typed amounts for this very reason. It matters soon, for two reasons. The approved fixes J-04 to J-19 change the surplus quoted in About, $1,249.1 million. And when the 2026 price index comes out, the scripts stop and point to their own words, but not to `about.md` 34 or `support.ts` 334, which would still say that it "isn't published yet". *Suggested fix:* work the chart's amounts out in the script, add a short check for About, and use the dashboard's own list of estimates in `support.ts`.

**D-03 (Low). `export_staffing.py` never checks that its mapping files are approved.** With every row of `staff-positions.estimates.csv` (105 rows) or `staff-positions.program-codes.csv` (433 rows) set to "proposed" in a copy, it wrote the same file without a word. No other script reads either status. Every row is approved today. *Suggested fix:* the same test as in the other scripts.

**D-04 (Low). A rule can have a condition that `normalize_year.py` ignores.** The classification rules can't be limited by sub-category, service or activity, though the grouping rules can be limited by sub-category. Adding a column `match_sub_category` to the 2026 classification, with a value that doesn't exist, changed nothing: the rule (C17) still took its rows, and every check passed. The expected rows wouldn't help if they came from `compare_rules.py`, because it uses the same matching. No file has such a column today. *Suggested fix:* stop at any column starting with `match_` that the script doesn't use.

**D-05 (Low). Some name mappings and one grouping are in code, against our own rule.** `scripts/export_staff_positions.py` holds 27 pairs of names for the same program (48–68) without a reason or source, and two judgements about differences (249–261), which do have theirs. `web/dashboard/src/allmoney.ts` (31–54) sorts our statement's lines into the parts of "Where all the money comes from". The staff skill describes the first as lists to extend, so the skill and `CLAUDE.md` disagree. No wrong figure was found. *Suggested fix:* move the names to a mapping file, with reasons. For `allmoney.ts`, either do the same or record an exception.

**D-06 (Low). `output/staffing.csv` gets a new date whenever it's rebuilt, even if nothing changed.** Our rule is that `produced_on` changes only when the contents do. Rebuilt in a copy from the same inputs, all 468 rows went from 2026-12-26 to 2026-12-28, and nothing else changed. The cause is line 294: it compares the old file's years, read as text, with the new ones, which are numbers, so they never match. The dashboard shows this date beside its staffing figures. In git, each new date so far came with a real change. *Suggested fix:* compare both as text. In the copy, that kept the old date.

**D-07 (Low). The dashboard can be built without a year of staffing.** With 2026 taken out of a copy of `output/staffing.csv`, `export_dashboard.py` finished without an error. It only leaves the year out of a list that it prints. This is most likely when a year is added, because the staffing script has its own list of years. *Suggested fix:* stop unless every year of the dashboard has staffing rows, and share one list of years.

**D-08 (Low). `prepare-budget-year` holds approved facts for single years, and its status is out of date.** `CLAUDE.md` keeps the method in the skill and approved decisions in `mappings/`. The skill has the debt ratios of all eight years (line 109) and the special levies (line 163), which agree with the mappings today but can drift from them. It also says that it was tested on 2025 to 2020 (line 8) and that the approved years are 2020 to 2026 (line 31), and leaves out 2019 both times. *Suggested fix:* correct the two lines, and point to the mapping files for the yearly figures. Keep an example only where it teaches a judgement.

#### What wasn't checked

- The four `.mjs` tools and the build weren't run. That their results agree is taken from the earlier briefs.
- `export_products.py`, `export_chart.py`, `export_all_years.py` and the scripts that read PDFs were judged from the code, not run.
- The short reasons in `product_notes.py` weren't compared with all the reasons in `mappings/`.
- Toronto Community Housing's $672.1 and $342.2 million, in About, weren't traced to a source here.
- Whether the general parts really work elsewhere can only be shown by using them on other figures. Nothing here was tried on any.

**Part D is done.** Eight findings: D-01 (Medium), and D-02 to D-08 (Low). None is High, and no figure in `output/` was found to be wrong.

#### The planner's check of part D

Done by the planner session on 2026-12-28. All eight findings are confirmed. The staffing and rule tests were repeated with new code on a scratch copy.

- **D-01:** the three silent changes gave the same results: $1,718 million from pay to support in 2024, $308 million off support in 2025, and $101 to $131 million a year onto pay in 2019 to 2025.
- **D-03, D-04 and D-06:** each repeated, with the same result.
- **D-07:** confirmed by reading `export_dashboard.py` 711–736. Nothing there compares the years.
- **D-02, D-05 and D-08:** the lines cited were read. The amounts weren't traced again.

Henrik's reserve rule (J-11 and J-12) came while part D was running. It also reaches the code: `web/dashboard/src/allmoney.ts` treats a corporate account's development charges as a special case of revenue, and the skill's steps on outside money in reserves (lines 156 and 157) say to count such money as revenue. Both change with J-11 and J-12. The other scripts, mapping files and pages that treat these draws as revenue still have to be listed.

*Added later on 2026-12-28: Henrik changed the reserve rule again. The gas tax, development charges and Planning Act money stay revenue, and Toronto Building's draws become revenue (J-13). So the paragraph above no longer applies, and what part C says about J-13 does. The final rule is in [the judgements file](../notes/2026-12-28-judgements-for-henrik.md#the-reserve-rule).*

### Part E: housekeeping

Done on 2026-12-29 by two subagents on Claude Opus, one for items 1, 2 and 6 and one for items 3 to 5. Findings only: nothing in the project was changed.

**In short:** no High finding, and no wrong published figure. A rebuild from nothing gave the same files, spreadsheets and site. Four findings are Medium: three are gaps in our checks that could let a later mistake through, and one is that `README.md` still calls the project "early". The other 20 are Low.

#### Item 1: rebuild from scratch

**Everything came out the same.** On 2026-12-29 I cloned the repository at `1dc0f86` (the commit the live site was built from; the commits after it change only records in `notes/` and `sessions/`), copied the PDFs in, made a new virtual environment from `requirements.txt`, moved the made files aside, and ran each script as `CLAUDE.md` says.

| What was rebuilt | Result |
|---|---|
| `working/`, 8 files | The same, byte for byte |
| `data/summaries/`: 2026 tables, net budgets (866 rows), price index, population, staff positions for 8 years | The same, byte for byte |
| `output/`: 32 yearly files, `staffing.csv` | The same, byte for byte |
| All-years zip | The same, byte for byte, with the old zip in place. Without it, only the `produced_on` dates in two of its files differ |
| Front page's chart and its CSV; the dashboard's 11 data files; the licences file | The same, byte for byte |
| The newest spreadsheet of each year (5 for 2026, 4 for the others) | Every cell compared: 2,130,327 cells and 3,687 formulas, with links and styles. One cell differs in each file: the time that it was made |
| The site | All 21 files built from the copy have the same checksums as the ones at https://budgetpedia.ca |
| `check_organization.py`, `check_about.py` | Both pass |

- **The dates match partly by luck.** `normalize_year.py` keeps the old `produced_on` date only when it finds the old file. With no old file it writes today's date, and today happens to be the date in the files. From tomorrow, a rebuild from nothing will differ in that column. The dashboard's main script also has its build date in it.
- **The instructions have gaps (E-06).** A newcomer who runs only the commands in `CLAUDE.md` can't finish. The rebuild needed four things that they don't say: how to run `export_staffing.py` and `export_dashboard.py`, how to install and build the dashboard (`npm ci`, `npm run build` in `web/dashboard/`), and that most yearly commands must be run once for each year. `check_about.py` stops with `FileNotFoundError` until `export_staffing.py` has run.
- **`export_products.py 2026` stops as documented today (E-07).** It says "product_notes.py needs a list of changes for each 2026 revision from 1 to 6". That is right when nothing is new, but it means that no command rebuilds a published spreadsheet to check it. I did it in a second copy, by taking the newest revision out of `revisions.csv` first.

**Not checked:** how the spreadsheets look when opened, and the Google Sheets and Drive copies. The Python packages that ours depend on aren't pinned, and one came out newer than the project's (`rpds-py`), with no effect.

#### Item 2: the source files

**All of them are right.**

- **`data/MANIFEST.sha256`:** 329 files listed, 329 match, and there are no source files on disk that it doesn't list.
- **`data/products/revisions.csv`:** all 33 published spreadsheets match their checksums (5 for 2026, 4 for each other year), and the folder has no other spreadsheet.
- **`ai-scripts/check_drive_sources.py`:** 325 PDFs and workbooks here, 325 on Drive, none missing or extra. It needs no sign-in. It compares names only, not contents, and it doesn't look at the 4 Statistics Canada zips.
- **A small gap (E-08):** `data/articles/` has 2 PDFs in the manifest, but the "Source data" table in `CLAUDE.md` doesn't list the folder.

#### Item 3: the documents against the files

**Checked and found right**

- **Names.** Every path, script and rule number in `CLAUDE.md`, `README.md`, both skills, `ai-scripts/README.md` and `sessions/README.md` exists. The rule numbers in the changelog's entry for today are in the years it says.
- **Counts of source files.** 8 workbooks, 8 budget books, 8 financial reports, 27 agenda items, 261 budget notes (also by year), 11 variance reports and 4 Statistics Canada tables. The checksum list has 329 lines: the 327 files above, and two PDFs in `data/articles/`.
- **`notes/known-data-problems.md`.** The totals, the gaps, the gas tax, development charge and Planning Act figures, the 32 of 88 program names, the 180 commitment items and the repeated rows match `working/`. So do about 100 rows picked by hand. I didn't check its page references.
- **`CHANGELOG.md`, today's entry.** The table of surpluses, the range of $23.4 to $82.5 million, the $91.6 million of gas tax in all eight years, the new statement line, and 48 trend notes (43, plus 7, less 2).
- **Versions.** `README.md`, `CLAUDE.md` and `revisions.csv` agree on 2026 revision 5 and revision 4 of the others.
- **Links.** Every relative link in `README.md`, `CHANGELOG.md`, both skills and `docs/` opens a file. Of 17 outside links in `README.md` that I tried, 13 answer. The other four, to Statistics Canada, refuse automated requests (403), so I can't say if they work.
- **The audit's recorded fixes.** I looked in the files for the fixes of A-01, A-02, B-02, B-06, B-08, C-01, C-04 to C-06 and D-01 to D-08. All were made. For D-08, step 3 of the skill still gives some yearly ratios as examples. The other rows (B-01, B-03 to B-05, B-07, B-09, C-02, C-03 and the J rows) weren't looked at again.

**Wrong or out of date**

- **`README.md` (E-31).**
  - Line 5 says "Status: early". All eight years are restated, published and reviewed, and the dashboard is live.
  - Under "Plan", item 1 says "This is done". Item 2, the dashboard, doesn't, though it has been live since 2026-12-23.
  - "What's here" leaves out `web/` and `data/products/`. The row for `scripts/` mentions only the CSVs and the restated budgets.
  - It says that the PDFs are "about 460 MB in total". They are about 631 MB (317 files). `.gitignore` line 1 has the same number.
- **`CLAUDE.md` (E-32).**
  - "**TypeScript** for anything on the web, later." The dashboard is in TypeScript now.
  - The row for `mappings/` says what is in the folder, but leaves out these files that the scripts use: `{year}.journal-entries.csv`, `{year}.classification.csv`, `codes.services.csv`, `codes.categories.csv`, `codes.sub-categories.csv`, `lenses.csv`, `lens-levels.csv`, `lens-groupings.csv`, `lens-grouping-levels.csv`, `service-functions.city.csv` and `staff-positions.program-codes.csv`.
  - `data/articles/` (two PDFs) isn't in the table of source folders.
  - It calls `notes/2026-12-18-terminology-draft.md` "the full list" of terms. That note lacks four terms that `CLAUDE.md` has: net operating, investments, contribution from current, and statement base.
- **`sessions/agenda.md` (E-33).** The section headed "Carryforward from Monday, December 28" is mostly out of date since today's update:
  - Line 11: the last deploy is given as 1.8.2 from 480fa31. It is 1.9.0 from 1dc0f86.
  - Line 31: stage 3 of cbrief-072 "is next", and the branch "isn't pushed". It is published. The line also quotes a sentence about "the budget's cash-basis accounting", and that reason was withdrawn on 2026-12-29 (`notes/2026-12-28-judgements-for-henrik.md` line 536).
  - Line 35: splitting the TTC by the Wheel-Trans count is listed as work for 2027. It is done for 2020 to 2026, so 2027 only has to follow it.
  - Line 37: "Net cost stays in the Measure menu". It is now *Net operating*, with the opposite sign.
  - Line 53: add the CC BY 4.0 notice at the next revision. Done. I saw it in 2026 revision 5 and 2019 revision 4.
  - Lines 33 and 57: six trend notes, and the corrections of December 20, are said not to have been reviewed. Part C reviewed both. Line 57 adds "The pages say so", and I no longer find that on the pages.
  - Line 65: the surpluses $1,691.9 and $1,249.1 million are now $1,645.9 and $1,219.2 million. It also calls the entry for the special levies a contribution to reserves. It now goes to capital.
  - Line 278: budget book totals for 2019 to 2022 "aren't" reconciled. `notes/known-data-problems.md` explains the difference for every year.
  - Lines 282 and 296: the range of surpluses, and "$1,120.9M" going to capital in 2026, are from before today. The line "To capital" is now $1,736.6 million.
- **Things that part D said, but that never got a row in `findings.md` (E-34).** They are still open:
  - `check_function_groupings.py` and `pdf_page_image.js` aren't in `ai-scripts/README.md`.
  - Adding a year means changing at least 13 lists of years. The skills name four (`export_staff_positions.py`, `export_staffing.py`, `export_dashboard.py` and `check_organization.py`). The others are in `export_working.py`, `export_net_budgets.py`, `product_notes.py`, `export_chart.py`, `check_about.py`, `check_codes.py`, `check_function_groupings.py`, `check_rows.py` and `check_page.py`. A tool with a short list passes without checking the new year. This will matter in 2027.
  - The order in which to run the scripts isn't written anywhere but in part D's Report.
- **Small wording (E-35).**
  - `ai-scripts/README.md` says that `check_all_money.mjs` compares with the mock-up. Since today it doesn't.
  - `mappings/lenses.csv`, the row for functions: the source says that each service code is placed in both groupings. Since cbrief-058 the Budgetpedia grouping places whole programs, as `lens-groupings.csv` says.
  - `notes/known-data-problems.md` line 259 says "All five" services, and four bullets follow. It may be counting notes.
  - The "Not covered yet" list in `prepare-budget-year` has matching program names between years. `codes.programs.csv` does that now.
  - No other file links to `notes/2026-12-18-normalization-method.md`, Henrik's own method.
  - `notes/cbrief-072-publishing.md` and `cbrief-072-wording.md` are finished records, but have no date in their names, unlike the other records.

**What could be shorter: `CLAUDE.md`** (26.4 KB, E-36). No rule is lost in any of these. Together they save about 7.6 KB, or 29%. The savings are estimates.

| Passage | Now | Where it could go | Saves about |
|---|---:|---|---:|
| The row for `mappings/` | 3.7 KB | A new `mappings/README.md`, one line for each file. It would also help readers on GitHub. Keep here: who changes them, that none hold amounts, and a link | 3.2 KB |
| The commands under Tools | 2.5 KB | A new `scripts/README.md`, in the order that part D worked out, with the lists of years. Keep here: the setup, `normalize_year.py`, and the rules on publishing (never rebuild between review and `--published`) | 1.8 KB |
| "Status", with a sentence for each year | 1.4 KB | Cut to: all eight years are restated, reviewed by separate Claude sessions and not by a person, and published; the latest revisions; the earlier ones stay public. The briefs have the rest | 1.0 KB |
| The row for `budget notes/` | 1.0 KB | A new `notes/source-files.md`. Keep here: the total, that most of 2019's are staff's recommendations, and that `backgroundfile` in 2022 means the staff version | 0.8 KB |
| The rows for `{year}.staff-positions.csv` and `output/` | 1.4 KB | The first is explained in the `prepare-staff-positions` skill. Keep "add up only the `total` and `book only` rows" and "2023 is staff's figures", and the rule on rerunning the all-years table | 0.8 KB |

Keep as they are: Rules for working with the data, Agreed terms, Known problems, and Git.

**What could be shorter: `sessions/agenda.md`** (60.8 KB, E-37). It could come down to about 20 KB.

| Part | Size | Suggestion |
|---|---:|---|
| Lines 154–248: the dashboard's design, first thoughts, notes and views | 16.2 KB | Built. Can go, after moving any idea that wasn't built. I only skimmed these lines |
| Lines 298–338: published files with their links | 8.0 KB | Must be kept, but not here. Move to its own file, such as `sessions/published-files.md`. `revisions.csv` doesn't have the links |
| Lines 258–273: outline of an "Issues" page | 4.8 KB | Can go. It became "Weak points and issues" in the dashboard's About |
| Lines 146–153: history of the web site | 3.2 KB | Can go, except where the snapshot of the old site is, and the idea of a page for outside reviews |
| Line 31: "Next" | 3.1 KB | Replace with one line on part E |
| Lines 288–295: staffing measures | 2.5 KB | Can go. Built by cbrief-042. The decisions are in the skill |
| Lines 13–30: done on December 28 | 1.7 KB | Can go, except "Known and left after 1.8.2" |
| Lines 121–133: "The order" | 0.9 KB | Can go. All seven steps are done, except the sentence after them |
| Questions 1, 2 and 4 | 0.4 KB | Settled, can go |

Must stay: the rules since the deploy, the January chart with corrected figures, "Worth remembering", questions 3 and 5, the things nobody has checked, the general version of the skill, the ideas not yet built, and the Workboxes rules.

**What could be shorter: `sessions/README.md`** (33.2 KB, E-38). It says "keep this page short". The rules take 6.3 KB and the tables 26.8 KB. The Queue has 43 rows, of which only pbrief-021 is open. Moving the finished rows to a page of their own, such as `sessions/history.md`, leaves about 7 KB. Cutting each finished row's status to a word and a date takes about 12 KB off the tables, wherever they are. The details are in the briefs already. The rows also aren't in number order.

**Skimmed or not checked:** the bodies of the older briefs; the page references in `notes/known-data-problems.md`; the changelog's entries before today, except their file names; the Google Drive links; the dated notes, which are records.

#### Item 4: the briefs

**Checked and found right**

- 93 briefs and 93 rows. No brief is missing from the tables, no row lacks a file, and none is listed twice.
- Every brief has commits. cbrief-001 to 003 and pbrief-001 aren't named in a commit message, but their files are in the history.
- pbrief-021 says `running`, which is right while part E is open.

**The front matter is wrong (E-39)**

| Brief | It says | It should say |
|---|---|---|
| cbrief-065 | `running` | `done`: reviewed and deployed 2026-12-27 |
| cbrief-072 | `running`, "stop 2 is next" | `done`: published and deployed 2026-12-29 |
| pbrief-015 | "placements proposed, waiting for Henrik" | `done`: approved 2026-12-22 |
| cbrief-045 | "not built or deployed; awaiting Henrik's look … and the joint review" | `done`: reviewed and deployed 2026-12-23 |
| cbrief-042, 043, 044, 046 | "not deployed", a stale build, or a fault left for the next build | `done`: reviewed and deployed 2026-12-23. cbrief-047 fixed the fault |
| cbrief-036, 037, 038, 040 | "not deployed". 040 also says "ready for review" | `done`: reviewed 2026-12-22, deployed 2026-12-23 |

26 briefs add more after the status word (036 to 038, 040 to 049, 061 to 063 and 072; pbriefs 010 to 012 and 014 to 019). The rules allow only one of four words, so a search by status can't be trusted. All the wrong ones above but cbrief-065 come from these additions, which nobody updates.

**The row in the tables is out of date (E-40)**

| Row | It says | Now |
|---|---|---|
| cbrief-041 | "built, not deployed … fresh check next" | Reviewed 2026-12-22, deployed 2026-12-23 |
| cbrief-042 to 046 | "not deployed", or waiting for a joint review | Reviewed and deployed 2026-12-23 |
| cbrief-037 to 040 (Done) | "not deployed", or points that wait for Henrik | Deployed 2026-12-23 |
| cbrief-063 | "deployed", and then "deploys with it" | Take out the second |
| cbrief-035 (Done) | "follow-up 3 and the wording wait for Henrik" | Follow-up 3 was approved 2026-12-22 and done in cbrief-037; the wording went live 2026-12-23 |
| cbrief-057 | "one review will cover both" | That review is done, in cbrief-059 |
| pbrief-011, 012 | "next: a coding brief" | Built by cbrief-042 and cbrief-043 |
| pbrief-017, 018, 020 | cbrief-055, 060 and 061 "will build it" | Built and deployed |

**Reviews (E-41).** Only cbrief-047 was never reviewed. Its Review says "(none yet)", and its Report and its row say so too. It changed five small things just before the first deploy. Later reviews looked at the same screens. cbrief-050 says "only if Henrik asks". The reviews of cbrief-002, 030 to 032 and 057 are in another brief, and each says which. The planning briefs were approved by Henrik instead.

**Not checked:** whether each Review's follow-ups were all done. I read the start of the reviews and searched them for open words, not every line.

#### Item 5: files and code that nothing uses

**Checked and found right**

- No `.DS_Store`, `__pycache__`, log or build file is in git, and `.gitignore` covers them. The two PDFs in `data/articles/` and `web/.firebase/` are ignored too. No stashes.
- Every script in `scripts/`, every tool in `ai-scripts/` and every file in `web/public/` is used or described somewhere.
- TypeScript's check for unused names finds nothing. Every style in `index.css` is used; some class names are put together in the code. The one export that looks unused, `comparisonTotal` in `allmoney.ts`, is used by `check_all_money.mjs`. That tool passes at this commit.

**Found**

| What | How I know | Do outside readers use it? | Size | Keep? |
|---|---|---|---|---|
| The branch `cbrief-072` and its folder `budgetpedia-toronto-cbrief-072`, beside the project (E-42) | Merged into `main` by 0184166. The folder has no uncommitted work, and the branch isn't on GitHub | No | 167 MB | No. Remove both, after Henrik agrees |
| `data/summaries/2026.expenditures.csv` and `2026.revenues.csv` (E-43) | Only the script that writes them names them, and `CLAUDE.md` | They may. They are the City's own tables | 36 KB | Yes. Say in `CLAUDE.md` that they are for readers |
| `notes/2026-12-24-where-the-money-comes-from-mockup.html` and `2026-12-25-support-table-mockup.html` (E-43) | Since today no tool reads them. Finished briefs link to them | Unlikely | 239 KB | Yes, as records. Deleting them breaks the links in the briefs |
| 58 `export` words in `web/dashboard/src` (E-44) | The name is used only inside its own file, and no tool in `ai-scripts/` uses it | No | None | Leave them. They do no harm. Take each away when its file is next changed |
| `grouping_source` and `not_placed` in `lenses.json`, and `category_code` and `sub_category_code` in the `labels` of the year files (E-44) | The dashboard's code doesn't name the first two, except in a type. The last two are loaded with the other columns, and I found no use by name | No | Small | Leave the first two. Look again at the codes if the files must get smaller |
| `notes/.gitkeep` and `sessions/.gitkeep` (E-44) | The folders have files in git | No | 0 | No. The three under `data/` are needed, because those folders have no other file in git |

`notes/2026-12-24-taxes-and-general-revenue-by-program.csv` looks like a record, but `check_all_money.mjs` reads it. Don't move it.

`output/{year}.by-category.csv` and the reconciliation files are written and never read by a script. They are there for readers, and the pages cite them. `service-functions.budgetpedia.csv` and `category-names.2019-2026.csv` are explained in `CLAUDE.md`, so they aren't findings.

**Not checked:** the dashboard in a browser, and whether anyone outside downloads a given file.

#### Item 6: which checks can pass while the thing they check is wrong

I read the checks, then planted mistakes in a copy, one at a time, and put each one back (`git status` was clean after each). The first 27 trials are in the table. A 28th set changed 473 figures, page numbers, quotes and row numbers in three yearly pages.

**In short: changes to the City's rows and to our calculated figures are caught well. Changes to an approved decision, a note, a typed table or a link are mostly not.** 14 of the 27 were caught, and 13 were missed. None of the planted mistakes is in the real files.

| # | What was planted | Caught? | By which check, or which ones passed |
|---|---|---|---|
| 1 | $1 million added to a row of `working/2025` | Yes | `normalize_year.py` ("row 5000 has changed"), `check_rows.py` |
| 2 | A row dropped from `working/2023` | Yes | Both ("row 7000 is missing") |
| 3 | A row doubled in `working/2022` | Yes | Both ("row 9000 is repeated") |
| 4 | A sign swapped in `working/2024` | Yes | Both |
| 5 | $5 million moved between two rows of `output/2024`, so that the total stays the same | Yes | `check_rows.py`, `export_all_years.py`, `check_all_money.mjs` |
| 6 | Rule C35 of 2024 also takes "User Fees", $214.1 million or 1.4% of revenues | Yes | `normalize_year.py` (6 checks failed) |
| 7 | The same, with the expected figures changed to fit | **No** | All the main checks pass. Two hints: the all-years guide's count of offset rows is wrong, and `check_page.py` lists 19 failures but ends as a success |
| 8 | $49.1 million of 2025 property assessment put under grants (E04) | Yes | `normalize_year.py` |
| 9 | The same, with the expected figures changed to fit | **No** | Everything passes, and the all-years zip is written. `check_page.py` lists 4 failures but ends as a success |
| 10 | The program codes of Exhibition Place and the Zoo swapped | Yes | `check_organization.py`, `check_codes.py`, `export_all_years.py` |
| 11 | Fire Services left in its old area for one year too many (2023) | **No** | Six checks pass, `check_organization.py` among them |
| 12 | Fire Services put in the function group of City Council | **No** | `check_function_groupings.py`, the dashboard's export and `check_all_money.mjs` pass |
| 13 | A trend note's $316.1 million changed to $361.1 million | **No** | The dashboard and the all-years zip are written with it |
| 14 | The same kind of change in a note on the property tax page | **No** | `export_support.py`, `check_support.mjs` pass |
| 15 | A staffing estimate of 36 positions changed to 63 | **No** | `export_staffing.py`, `check_about.py`, `check_staffing.mjs` pass |
| 16 | 1,023.1 positions changed to 1,203.1 in the 2025 staff table, though the City's words beside it say 1,023.1 | **No** | The same three pass. The average pay falls by 15% |
| 17 | The 2022 price index changed from 153.7 to 157.3 | **No** | `export_chart.py`, `check_about.py`, `export_all_years.py`, `check_all_money.mjs` pass. Every 2022 figure in 2026 dollars moves by 2.3% |
| 18 | A figure in the net budgets table | Yes | `check_all_money.mjs`, `export_net_budgets.py --check` |
| 19 | Front page: the 2024 .ods link leads to 2023's file, and the "Last updated" date is old | **No** | `export_chart.py`, `export_dashboard.py` and the build pass, and the dashboard copies the wrong link |
| 20 | About: $91.6 million changed to $96.1 million | Yes | `check_about.py` |
| 21 | About: "six programs" changed to "eight programs" | Yes | `check_about.py` |
| 22 | About: a figure that comes from a document, changed in the text and in the check's own list | **No** | `check_about.py` looks only for the same words. This covers 7 phrases |
| 23 | An amount in `support.json` | Yes | `check_support.mjs` (3 of 6 checks failed) |
| 24 | The all-years guide's count of rows | Yes | `export_all_years.py` |
| 25 | $100 million added to a line of `output/2023.statement.csv` | Yes | `export_all_years.py`, `export_dashboard.py`, `check_all_money.mjs` |
| 26 | Property tax page: money drawn from reserves listed as the Parking Authority dividend, $740 million in 2024 | **No** | `export_support.py`, `check_support.mjs` pass, because the parts still add up |
| 27 | A PDF page number in a rule's source | **No** | Nothing reads the sources in `mappings/` |

**The yearly pages.** `check_page.py` was run on changed copies of the pages for 2026, 2023 and 2020:

| What was changed | Changed | Caught |
|---|---:|---:|
| Figures | 120 | 37 (31%) |
| Page numbers of PDFs | 120 | 61 (51%) |
| Words inside quotation marks | 113 | 51 (45%) |
| Row numbers | 120 | 60 (50%) |
| **All** | **473** | **209 (44%)** |

- **Even the 2026 headline isn't tied to anything.** On the 2026 page, the checker lists the operating surplus in the sentences of line 17 ($1,219.2 million) as "not checked". About half of all claims are: 498 of 954 on the 2026 page.
- **It always ends as a success.** With 19 failures it still returns 0 (`ai-scripts/check_page.py`, last lines), so a session that runs it with other checks can miss them.
- **The caught share is a low estimate.** Some of the quotation marks hold our own terms, not the City's words.

**Three small checks would catch 12 of the 13.** I tried the first two in a copy, and did the third by hand on the live links.

1. **Changed decisions.** List every row of `mappings/` that differs from the last published commit while its approval date is the same. A trial of about 25 lines named the exact row in all nine cases above that change a mapping (7, 9, 11 to 15, 26 and 27), and nothing on the clean files. Run over the project's history, it would have named no change to a code, group, year or amount since December 26. It would have named rewordings of reasons and notes, such as those of December 29. It can only ask "was this approved?". The answer is still a person's.
2. **The tables taken from sources.** `export_net_budgets.py` has `--check`, which found trial 18 in a second. `export_staff_positions.py` and `export_statscan.py` have none. They do give the same files again (item 1), so the same option would catch 16 and 17.
3. **The front page's links.** Drive's public page for each link has the file's name in its title. I read all 16 today: each one is the right year and the newest revision (5 for 2026, 4 for the others).

That leaves the "Last updated" date (part of 19) and the seven phrases in About from documents (22). They need a person's eye, or a list of phrases with file and page.

**Also checked on the real files, and right:**

- **Areas in the Organization lens.** I compared each program's area with the subtotal it stands under in that year's budget book, from `2019-2026.net-budgets.csv`: 400 agree, none differs, and 7 book lines have no program of ours (the Community Housing subsidy and the FIFA-only lines). The same comparison finds trial 11. It isn't in the project's checks.
- **Staffing estimates.** I worked out 53 of the 54 estimates made by the two plain methods ("all operating" and "book total less capital") again, and all 53 are what their method gives. `export_staffing.py` doesn't check this.

**What each of the checks doesn't say about itself**

- **`expected_rows` and `expected_amount`** show that a rule still does what it did, not that it is what was approved. The brief says this already. Trials 7 and 9 show that nothing after them notices either.
- **`compare_rules.py 2024 2025`** does show trial 7 (C35 goes from $33 to $246 million), in a list of nine rules that moved. It ends with "Problems: none".
- **`check_all_money.mjs`, `check_staffing.mjs`, `check_support.mjs`** work out the figures a second way, but from the same mapping and staff files. A valid but wrong code, group or count is on both sides.
- **`check_drive_sources.py`** compares names, not contents (item 2).

**The fixes for D-01 to D-08 work.** I read those findings only after my own trials. I planted a mistake for six of them and read the changes for the other two.

| ID | How it was checked | Result |
|---|---|---|
| D-01 | `Benefits` renamed in 2024 | `export_staffing.py` stops, names the category, and writes nothing |
| D-02 | Trials 20 and 21 | `check_about.py` finds both. It can't find trial 22 |
| D-03 | One estimate set to "proposed" | `export_staffing.py` stops and names the line |
| D-04 | A `match_sub_category` column added for 2026 | `normalize_year.py` stops and names it |
| D-05 | Read | 33 judgements about names are in `mappings/staff-positions.names.csv`, each with a reason, a source and an approval |
| D-06 | `staffing.csv` rebuilt with an older date in it | The older date stays on all 468 rows |
| D-07 | One year removed from `staffing.csv` (2019, 2021 and 2026 in turn) | `export_dashboard.py` stops, but with a bare `ZeroDivisionError` from `check_about.py` 110, which runs first. Its own clear message, "output/staffing.csv has no rows for 2021", comes only when that check is skipped (E-10) |
| D-08 | Read | The skill's status includes 2019, and it points to the mapping files for the yearly ratios and levies |

**The trend check.** `check_trend.mjs` was run in full in the copy, by itself: five parts one after another, from 18:35 to 19:09 EST. **All five passed**: 2,334 selections and 18,591 trends. Each part took 6 to 7½ minutes. The dashboard and data files were the rebuilt ones. No mistakes were planted for this check, so I can't say what it would miss.

**Dividing it.** It can already run side by side:

- `--part i/N` takes any N. Each selection belongs to one part, and the parts share nothing and write nothing.
- Each part uses one core and about 400 MB, because each loads all eight years.
- Five at once should take about as long as the slowest one, so 7 to 8 minutes instead of 34, if five cores are free. I didn't try that, because the heavy steps had to run one at a time.
- Checks 4, 5, 10, 11, 13 and 14 run only in part 1. They can also be run on their own with `--only 4,5,10,11,13,14`.

**Not checked in item 6**

- `check_trend.mjs` and `check_drive_sources.py` had no planted mistakes.
- The 27 trials are examples, not a full search. Mistakes in two places at once were tried only where the table says so.
- The seven phrases in About from documents weren't compared with the documents.
- One slip: a few seconds of small mapping trials, in the second copy, ran while the trend check was running. They share no files, so neither result is affected.

#### The findings

**No wrong figure was found.** All of these are places where a later mistake could pass, or where the instructions fall short. Medium is for a gap that could let a wrong figure or label reach readers.

| ID | Rank | Finding, in one line | Evidence | Size | Suggested fix |
|---|---|---|---|---|---|
| E-01 | Medium | A row in `mappings/` can change after it was approved, and nothing notices, not even when the expected figures are changed with it | Trials 7, 9, 11 to 15, 26 and 27. `scripts/normalize_year.py`, `approved()` at line 105, checks only the form of the status | None today. In the trials: $214.1 million (1.4% of 2024 revenues), $49.1 million, $740 million | A small script, run before each publishing, that lists rows changed since the last published commit whose approval date is the same |
| E-02 | Medium | `check_page.py` ends as a success even when claims fail, and it caught 44% of planted mistakes. About half of a page's claims are "not checked" | `ai-scripts/check_page.py`, the last three lines; 209 of 473 | None today: 0 failures on the 2024 and 2026 pages | Exit 1 when a claim fails. Tie the main figures of the first sections to the statement's lines |
| E-03 | Medium | The staff tables and the price index and population tables have no check against their sources, so a changed value passes everything after them | Trials 16 and 17. `export_net_budgets.py` has `--check`; `export_staff_positions.py` and `export_statscan.py` don't | None today: both give the same files again. In the trials: 15% of one program's average pay, and 2.3% on every 2022 figure in 2026 dollars | Give both a `--check`, and run it before publishing |
| E-04 | Low | Nothing checks that the front page's links lead to the right year and newest revision, or that its date is new. The dashboard copies the links from there | Trial 19; `scripts/export_dashboard.py` 742–752 | None today: all 16 links are right | Compare each link's file name on Drive with `revisions.csv`, after each publishing |
| E-05 | Low | `check_organization.py` checks that the areas agree with each other, not with the budget books | Trial 11 | None today: 400 programs and years agree | Compare each program's area with the subtotal it stands under in `2019-2026.net-budgets.csv` |
| E-06 | Low | The commands in `CLAUDE.md` don't rebuild everything: `export_staffing.py`, `export_dashboard.py`, `npm ci` and `npm run build` are missing, and `check_about.py` stops without the first | `CLAUDE.md`, "Tools" | None | Add the four commands, in order, and say which ones run once for each year |
| E-07 | Low | There is no command that rebuilds a published spreadsheet to compare it. `export_products.py 2026` stops when nothing is new | Its message: "needs a list of changes for each 2026 revision from 1 to 6" | None | A `--check` that builds the newest revision in a temporary folder and compares the cells, or a sentence saying how |
| E-08 | Low | `data/articles/` (2 PDFs) isn't in the table of source data | `CLAUDE.md`, "Source data"; `data/MANIFEST.sha256` | 2 files | Add a row |
| E-09 | Low | Seven phrases in About with figures from documents are compared only with the same phrases typed in the check | Trial 22; `scripts/check_about.py` 28–36 | None found; not traced to the documents here | Look each figure up in the page or PDF that the list names |
| E-10 | Low | When a year is missing from `output/staffing.csv`, the fix for D-07 stops the build, but the reader sees a `ZeroDivisionError` and not the message written for it | `scripts/check_about.py` 110 runs before `scripts/export_dashboard.py` 738 | None: nothing wrong can get out | Make the missing-year check before calling `check_about.check()` |
| E-31 | Medium | `README.md` says "early", lists the live dashboard as a plan, leaves out two folders, and gives the wrong size for the PDFs | `README.md` line 5, "Plan", "What's here", line 58; `.gitignore` line 1 | 460 MB against 631 MB; no figure | Correct the five places |
| E-32 | Low | `CLAUDE.md` has a line on TypeScript that is out of date, and leaves out 11 kinds of mapping file, `data/articles/`, and four terms from "the full list" | "Tools", "Data layers", "Source data", "Agreed terms" | Four places | Correct with E-36 |
| E-33 | Low | The agenda describes cbrief-072 as unfinished, and has figures from before it | `sessions/agenda.md` lines 11, 31, 33, 35, 37, 53, 57, 65, 278, 282, 296 | 11 lines | Correct with E-37 |
| E-34 | Low | Three gaps that part D described never got a row in `findings.md`, and are still open: two tools not listed, the lists of years, and the order of the scripts | Part D, items 3 and 4; `ai-scripts/README.md`; `prepare-staff-positions` line 143 | Two tools, at least 13 lists | Add the two tools; put the lists and the order in one place before 2027 |
| E-35 | Low | Small wording that no longer holds in a tool's description, a lens's source, a data note and a skill; and three notes that are hard to find or to date | See item 3 | Four places and three notes | Correct the wording; name the method note in `CLAUDE.md` |
| E-36 | Low | `CLAUDE.md` is read in every session, and about 29% of it could be elsewhere | See the table in item 3 | 7.6 of 26.4 KB | Move the passages to `mappings/README.md`, `scripts/README.md` and a note |
| E-37 | Low | Most of the agenda is settled | See the table in item 3 | About 33 KB can go, and 8 KB can move, of 60.8 KB | Cut it, and give the published files their own page |
| E-38 | Low | The queue holds 42 finished briefs | `sessions/README.md` lines 65 to 111 | About 26 of 33.2 KB | Move finished rows to their own page, with short statuses |
| E-39 | Low | 12 briefs have a wrong status in their front matter | cbrief-036 to 038, 040, 042 to 046, 065, 072; pbrief-015 | 12 briefs | Correct them; allow only the one word |
| E-40 | Low | 18 rows in the tables are out of date | cbrief-035, 037 to 046, 057, 063; pbrief-011, 012, 017, 018, 020 | See item 4 | Correct with E-38 |
| E-41 | Low | cbrief-047 was never reviewed | Its Review section | Five small changes, live since 2026-12-23 | Accept, and say so in its Review |
| E-42 | Low | The branch and folder of cbrief-072 are left over | `git worktree list` | 167 MB | Remove, with Henrik's agreement |
| E-43 | Low | Two summary tables and two mock-ups that no script uses | See item 5 | 275 KB | Keep; say why in `CLAUDE.md` |
| E-44 | Low | Small leftovers in the dashboard's code and data, and two `.gitkeep` files | See item 5 | Very small | Leave, except the two `.gitkeep` files |

#### The planner's check of part E

Done by the planner session on 2026-12-29. All 24 findings are confirmed, two with additions.

- **The source files:** checked again, 329 of 329 match.
- **The rebuild:** `working/`, `output/` and `data/summaries/` in the rebuilt copy are the same as ours. The site's files are the same as the live ones, except for one amount in the copy's `support.json`. That is trial 19 of the auditor's script, a planted mistake left in the copy's built folder. The build before it matches the live site.
- **E-01:** a trend note's amount was changed in the copy, and the trial script named that row. `approved()` in `normalize_year.py` was read.
- **E-02:** the 2026 surplus was changed on a copy of its page. `check_page.py` lists three failures, all in tables, and still ends as a success. So the surplus is tied to the statement in the tables, but not in the sentences of lines 17 and 73, where the reader meets it first. "Even the 2026 headline isn't tied to anything", in item 6, is true only of those sentences.
- **E-05:** the comparison was run on the project's own files, with the same result: 400 agree and none differs.
- **E-10:** repeated, with the same `ZeroDivisionError`.
- **E-03, E-04 and E-06 to E-09:** the lines cited were read.
- **E-31 to E-44:** the lines, sizes, statuses and folders cited were looked at. For E-31, add the paragraph of `README.md` that starts "The proposed approach is", which describes as a proposal what has been done. For E-35, add the opening comment of `check_all_money.mjs`, which still names the mock-up.
- **E-42:** the folder holds no work of its own. Its PDFs are links to the ones here, so removing it doesn't touch them.

**Not repeated:** the rebuild itself, the cell-by-cell comparison of the spreadsheets, the full trend check, 24 of the 27 planted mistakes, and the seven phrases in About (E-09).
