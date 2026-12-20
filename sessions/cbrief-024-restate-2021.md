---
title: Build the 2021 normalized budget and its page
status: done
written: 2026-12-20
written_at: 47bd833
depends_on: pbrief-006, approved 2026-12-20
---

# cbrief-024: Build the 2021 normalized budget and its page

## Brief

**Goal:** 2021 has the same files in `output/` as 2022 to 2026, and its own page for outside readers. No figure for another year changes.

**Inputs**
- `mappings/2021.*.csv`, all six approved files
- [pbrief-006](pbrief-006-plan-2021.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section. The Report's statement is from before the changes to row 217 and the other "current" rows.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2022-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2021 PDFs in `data/`. The program notes are the approved versions. The staff report, its appendices and the reserve forecast show what staff recommended.

**Approval:** Henrik approved the 2021 mappings on 2026-12-20, in the planner session, as recorded in pbrief-006. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The script

Change `scripts/normalize_year.py`:

- **Filler rows.** Skip a row whose seven label columns are all `0` or empty, after the comparison with the workbook. Print how many were skipped and what they add up to, and stop if that isn't zero. 2021 has 3,689. No other year should have any that reach this step.
- **Row order.** Stop if the row numbers in `working/` don't rise.
- **Missing files.** Give the usual "Stopped" message for a missing classification, journal or working file.

Make `ai-scripts/compare_rules.py` leave out the same filler rows. Keep C06 as it is, with its list of labels: no sub-category column is needed.

Test each change by breaking a scratch copy. Then rebuild 2022 to 2026 and confirm that their output files are identical.

### 2. The 2021 output

Run `.venv/bin/python scripts/normalize_year.py 2021`. It must match the files that the planner worked out separately: `2021.expected-totals.csv`, `2021.expected-classification.csv` and `2021.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 3. The 2021 page

Write `docs/2021-budget-restated.md`, following step 8 of the skill. Take the 2022 page's structure, not its wording: check every sentence against 2021. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong.

**Near the top, with the result**

- **Expected COVID-19 support, $1,519.0M** (row 4969, C23). Give its share of the operating surplus, and the surplus without it. Say that about 60% was secured when the budget was approved, and that the City received $1,578.3M. The reason in C23 and the year-end variance report have the sources.
- **Reserves and capital can't be compared directly with 2022 to 2026.** The 2021 file includes Toronto Water's $946.5M (row 15428) and Solid Waste's $17.1M (row 10932), labelled as contributions to reserves. We follow the City's label. The 2022 to 2026 files leave this money out, and there we show it as going to capital. Say that the 2021 budget book calls it a "Capital Contribution" (PDF pp. 325, 332, 394 and 399), and that the reserve forecast lists it as contributions to reserve funds (PDF pp. 13 and 35). Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 40% (J04), from the 2021 financial report. Show what one point changes ($7.3M), and that actual payments would give about 37%.
- **Contribution from current, $10.3M** (row 217, C27). Explain the term once, in plain words, with the names readers may meet: capital from current, CFC. The City lists the row as revenue. We count it as a transfer, which lowers "To capital". Give the evidence, its limit, and the surplus if it were revenue.
- **The Parking Authority's special dividend, $12.0M** (row 4981, C12), and **its deficit cover, $2.2M** (row 14248, C26). Both come from earlier earnings. Quote Council's words on the second.
- **Internal charges don't cancel: recoveries are $1.52M higher than charges.** The gap is in the City's budget, and has two parts. $1.17M is in the rows with inter-divisional labels (C06). Say where it seems to be (Solid Waste), and mark that as an inference. $0.35M is in the rows below.
- **Ten rows labelled "from current" or "to current"** (C28 and C29): $9.87M listed as revenue, and $9.52M as expenses. We count them as charges between City programs. Say why, with the 2019 labels: Legal Services and the Police, and the Police Services Board and Legal Services. Say which rows have no match (4329, and the five in Corporate Real Estate Management and Parks), so that counting them is our judgement. Show revenues and expenses both ways. The surplus is the same. Explain how these rows differ from row 217, which has the same label.
- **Capital recoveries,** $192.4M (C20), listed by the City as revenue. Show both totals without this change.
- **Shelter rentals,** $108.8M (E12), and what the City's briefing note shows about motel and hotel rooms.
- **General financial expenses,** $12.8M (E13).
- **Loan repayments recovered from the City's agencies,** $3,076,866 (C25).

**Amounts that the files don't explain**

- **Pay and benefits in Non-Program Expenditures,** $131.4M (rows 4913 to 4915). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses` ($305.8M), and 23.7% with three other labels.
- **General labels in revenue:** `Fees, Svc Charges` ($848.5M), and the sundry items in all other revenue.
- **Corporate rows:** 4970 ($19.2M), 4983 ($10.5M), 4960 ($9.1M), 4946 and 4951 ($10.8M together), 210, 211 and 214 ($4.2M together), and `Other Recoveries` in 216, 4950 and 4982 ($2.0M together). Show what changes if the ones that lower expenses are revenue (C07, C16 and C22).
- **Both Exhibition Place pairs.** They stay as published. Henrik will decide later, for all years together.
- **Income Credits,** and the other negative labels among the expenses, in one table.

**Reserves and outside money**

- **The provincial gas tax,** $91.6M (J05). For 2021 the reserve forecast also shows the rest of the row: sick leave and police sick pay (PDF pp. 26 and 27).
- **Development charges,** $52.0M (C17), **Planning Act money,** $2.1M (C19), and the conservation authority, $5.3M (C18).
- **Street furniture advertising,** $29.0M (row 16738). It is outside money that the City then puts in a reserve fund.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** Use the sum in pbrief-006's Report, under Checks, and name each part.
- **Three category differences from the book** (PDF p. 108), with the late Council change marked as an inference.
- **The filler rows:** 3,689 rows with no labels and no money. We skip them, and the totals don't change.
- **Parking tags as a whole,** in a table like the other pages'. Say what can and can't be found in the detailed budget.
- **The City's 2021 labels,** quoted as the City wrote them.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2021 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages.

### 4. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, the term below, and the known problem on budget book totals. 2021 is now explained, so 2019 and 2020 are the years not checked.
- **`CLAUDE.md`, Agreed terms,** add: *Contribution from current* (also capital from current, CFC): money that Council directs from the operating surplus to capital costs. It's an internal transfer.
- **`notes/known-data-problems.md`:** the unexplained corporate rows, the fillers and the budget book difference. The sections on "From Current" and on internal charges that don't cancel are already up to date.

### 5. The skill

Add the lessons under "What the skill should learn" in the pbrief-006 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Leave out "For the coding brief". Also:

- **Contribution from current** (Henrik, 2026-12-20) is an internal transfer, from the operating surplus to capital. In the detailed budget, only rows in the corporate accounts have turned out to be that so far (2021 row 217).
- **The same label on payments between City programs** (Henrik, 2026-12-20). From 2020 on, some inter-divisional charges and recoveries are labelled `Cont To Current` and `Cont From Current`. Treat them as inter-divisional. To tell which is which, look at the program, look for the other side, and compare the same service in the 2019 file, which still has the inter-divisional labels. List the rows with no match on the page. Replace the skill's present sentence on these labels with this and the point above.
- **Inter-divisional charges and recoveries don't always cancel** (Henrik, 2026-12-20). In the labelled rows they do, to within $34, in 2019 and from 2022 to 2026, but not in 2020 ($286,975.58) or 2021 ($1,173,183.00). Correct the skill's sentence that says they must net to zero: look for the reason, show the gap on its own line, and don't adjust it.
- **A table in a PDF may be a picture.** Then a text search won't find its figures, so look at the page image.
- **Debt:** add 2021's ratio to the list of years.

Correct any sentence in the skill that 2021 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2021.normalized-budget.csv`, `2021.statement.csv`, `2021.reconciliation.csv` and `2021.by-category.csv`, with the same columns as 2022. Also the page, the two scripts, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 17,127 real City rows are in the output once, with 6 journal rows after them. The 3,689 fillers are reported and add up to zero.
- The published total is zero within a cent, and so is the balance.
- Revenues, expenses and net internal transfers match `2021.expected-totals.csv` exactly.
- All 14 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `.venv/bin/python ai-scripts/check_page.py 2021 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2022 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2021 spreadsheet gets its own brief after this one is reviewed.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(2026-12-20. Finished: the scripts, the four output files, the page, the pointers and the skill.)_

- **Model and usage:** Opus 5.5, no subagents. `session_usage.py this`, just before writing this: 61 replies, new input 9,190, cache written 1,301,606, cache read 5,664,041, output 104,943, working time 34 min. The context was summarized several times, because the page and its sources are long. Every result below is from a run on the finished files, unless it says otherwise.

- **Built:**
  - `output/2021.*.csv`, four files, and [the 2021 page](../docs/2021-budget-restated.md).
  - `normalize_year.py` finds the filler rows, reports them and leaves them out. It's stricter than the brief: every filler's amount must be zero, not only their sum. It also reports rows that are out of order, and names a missing mapping file instead of failing with an error.
  - `compare_rules.py` leaves the fillers out too.
  - Pointers in `README.md`, `CLAUDE.md` and `notes/known-data-problems.md`, and the lessons in `SKILL.md`.

- **Result, $ millions:** revenues 13,134.5, expenses 11,181.1, operating surplus 1,953.5. $1,519.0M of the revenues is COVID-19 support that the City expected. Without it the surplus is 434.5.

- **Check results:**

  | Check | Result |
  |---|---|
  | Working file against the workbook | 20,816 of 20,816 rows identical, in order |
  | Filler rows | 3,689, sum 0.00, each one zero |
  | Rows classified | 17,127 of 17,127, once each, plus 6 journal rows (17,133 in the output) |
  | Published total, and final balance | Both zero within a cent |
  | Split entries J04 and J05 | Each exactly zero |
  | Rate-supported programs | Toronto Water, Solid Waste and the Parking Authority come to 0.00, 0.13 and 0.00 dollars as published. No balancing entry is needed |
  | Inter-divisional | −$1,173,183.00. With the "current" rows, −$1,522,332.19. Shown as its own line |
  | Expected totals and classification | All match, including the 64 rule counts and amounts that the script prints |
  | Budget book: contributions for capital | 946,512 and 17,137 thousand, both match (PDF p. 101) |
  | Budget book: Parking deficit, debt charges, capital from current | 2,237, 733,486 and 347,331 thousand, all match (PDF pp. 101 and 103) |
  | Corporate programs | Non-Program Expenditures gross 543,276 and Non-Program Revenues 2,867,510 thousand, both match (PDF pp. 103 and 105) |
  | Total revenues | 14,012,927 + 2,237 + 181,989 + 7,900 = 14,205,053 thousand, against 14,205,052. Rounding |
  | Total gross expenditures | 13,051,514 + 963,649 + 181,989 + 7,900 = 14,205,052 thousand, matches |
  | Categories against the book (PDF p. 108) | Most match. Service and rent: the book is 2,500 thousand higher. Other expenditures: 2,000 lower. So its total is 500 higher. On the page |
  | Offsets | Change revenues and expenses equally |
  | Rows grouped | 666 revenue and 16,001 expense rows, once each, no transfers. The groups add up |
  | The City's categories | All 14 reconcile to the cent |
  | Other years | 2022 to 2026 rebuilt. All 20 output files are identical to before |
  | `compare_rules.py 2021` against each of 2022 to 2026 | "Problems: none" |
  | Source files | Every checksum in `data/MANIFEST.sha256` matches |

  - **Breaking the scripts on purpose** (done before the page was written, not repeated): each break stopped the run as it should.
  - **`check_rows.py 2021` reports a false failure.** It counts the 3,689 fillers as missing from `output/`. `working/` passes. I didn't change the tool, because the brief doesn't list it.

- **`check_page.py 2021 --web`:** 547 passed, 0 failed, 443 not checked (377 figures, 27 page references, 18 quotes, 18 rows, 2 names in code style, 1 web address).
  - The first run had one failure: $0.5M given for two rows together. The page was right, and now gives both amounts.
  - **Figures:** two separate scripts recomputed 259 figures from `output/`, finding each one in its sentence. They found two rounding mistakes, now fixed: 1,934.3 should have been 1,934.2, and 1,942.9 should have been 1,943.0. The figures that neither script covers are repeats, sums, or figures from PDFs. I checked those by eye or on the cited page.
  - **PDF pages:** a script tested figures on the cited pages. Of the ones it didn't find, one was a mistake: the sick leave sentence quoted the forecast in more detail than the forecast gives. It's fixed. The rest were on the other of two cited pages, or were sums.
  - **Links:** every City PDF link tested earlier opened, with the same size as our copy. The agenda page refuses automated requests (403), so that link is untested.

- **What I'd correct in the brief:**
  - It says that Exhibition Place has two matching pairs. 2021 has one, the $969,110 grant (rows 3434 and 3431).
  - It expects several other negative labels among the expenses. There is one row, `Income Credits`, −$44.0M (row 13545).
  - The capital line in pbrief-006's like-for-like comparison is from before row 217 changed. The page uses the new one.
  - The skill's step 3 left out that the 2020 report also lists principal only.

- **What the skill learned:** the ten lessons from pbrief-006, each in its step, and the brief's points on contribution from current, the "current" labels, internal charges that don't cancel, PDF tables that are pictures, and the 2021 debt ratio. Three statements that 2021 shows to be wrong were corrected: that internal charges always cancel, the names of the surplus services, and the year ranges. One addition of my own: in a year that already balances, the book's gross expenditure also leaves out what the rate-supported programs put aside.

- **Question for Henrik:**
  - **Is row 4951 a reserve draw?** It's $5,000,000 of `Sundry Revenue` in Non-Program Expenditures, and rule C22 counts it as lowering expenses. Council approved a one-time $5.0M withdrawal from the Tax Rate Stabilization Reserve to start the vacant home tax (agenda item 2021.EX21.2, PDF p. 26). The amount is the same. Against it: the reserve forecast shows no such draw (PDF p. 21), the City's list of corporate draws already equals the draw rows in the file, and the same label has $10.0M in 2022 and $5.9M in 2023 to 2025. If it is that draw, expenses are $5.0M higher and the surplus is $5.0M lower (0.3%). **Recommendation:** leave C22 as it is. The page mentions the possibility.

- **Left for later:** the review, then the 2021 spreadsheet. `export_summaries.py` still needs its fix for the 2021 table headings.

## Review

_(fresh session, 2026-12-20)_

**Result:** the work is sound, and everything in the brief was done. The 2021 figures match the City's file to the cent, and the mappings were applied as approved. I found one wrong statement on the page, about the Parking Authority's dividend. It changes no figure. There are three follow-ups, all in wording. Nothing undisclosed reaches the 1% line of rule 8, so this review ends the work once the wording is fixed. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2021 workbook with my own code and applied the rules, entries and groups without the project's scripts. The sheet has 17,127 rows with labels and 3,689 filler rows, each with an amount of zero. The total is zero within a cent.

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −13,134,524,109.30 | 666 |
    | Expenses | 11,181,067,467.74 | 16,001 |
    | Operating surplus | −1,953,456,641.56 | 16,667 |
    | Net internal transfers | 1,953,456,641.56 | 466 |
    | Balance | 0.00 | 17,133 |

  - All the groups and transfer lines in `output/2021.statement.csv` match. So do all the rows of `2021.by-category.csv`, and the 23 rule steps in `2021.reconciliation.csv`.
  - `output/2021.normalized-budget.csv` equals my version in every label, type, category, flag, group, rule and amount.
  - A scratch copy rebuilt `output/` for 2021 to 2026, and every file is identical.
  - Every file in `data/MANIFEST.sha256` is unchanged.
- **Dropped rows, double counting, unexplained jumps:** none that the page doesn't disclose.
  - All 17,127 rows are in the output once. The other 6 are the journal lines.
  - I looked for revenue that equals an expense in the same program. The only meaningful pair is Exhibition Place's $969,110 grant (rows 3434 and 3431), which the page discloses.
  - I looked at the large or vaguely labelled rows, and compared the corporate programs' labels with 2019, 2020, 2022 and 2023. I found no unexplained corporate row above the 1% line that the page leaves out.
- **Mappings applied as approved:** yes. Nothing in `mappings/` has changed since the approval (commit def9507). All 29 classification rules and 35 group rules match the rows and dollars that they list.
- **The page:**
  - I found every disclosure that the brief lists.
  - The 2021 figures, row numbers and row counts that I compared match my own, and so does the arithmetic in the "if we're wrong" tables. The figures for the shelter label in 2019 and 2020, the two 2019 police and legal rows, and the 2025 insurance rows match those years' files.
  - I looked for the quotes and main figures on the PDF pages cited. All are there, apart from follow-up 1. The ones that a script missed differ only in format.
  - The eight restricted funds ($77.2M) match the reserve forecast.
  - `check_page.py 2021 --web`: 547 passed, 0 failed, 443 not checked. `compare_rules.py` has no problems against any of 2022 to 2026.
- **The skill, and the other files:** the ten lessons from pbrief-006 are there, each in a fitting step. The skill says that internal charges cancel within $34 in 2019 and from 2022 on, and gives the gaps for 2020 and 2021. Those figures match the files. `README.md`, `CLAUDE.md` and `notes/known-data-problems.md` have the pointers that the brief asked for.
- **Break tests:** 23 cases, each in a scratch copy.
  - An untouched copy passes.
  - 21 bad inputs stopped the script with a "Stopped" message, and nothing was written. They cover filler rows with money, dropped or moved; real rows dropped, doubled, swapped or changed; wrong, unapproved and reordered rules; a changed debt split; and each of the seven input files missing.
  - The comparison with the workbook catches a filler row with money before the filler check runs. So I switched that comparison off for one more case, with two fillers that cancel out. The filler check stopped it.
  - This settles the two small script points from the 2022 review: rows out of order, and missing files.
- **The Report:** its results agree with mine wherever I checked the same thing. Its first two corrections to the brief are right: Exhibition Place has one matching pair, and row 13545 is the one negative expense row. The false failure in `check_rows.py` has since been fixed (commit 6446c20), and the tool passes.
- **Not checked:**
  - the link to agenda item 2021.EX21.2, which refuses automated requests. Someone should click it.
  - the download links on GitHub. I didn't open them.
  - whether the 2021 workbook and the PDFs still match the City's website
  - the workbook's hidden sheets
  - whether each approved mapping is the right judgement. I checked only that it was applied as approved.
  - most of the reasons and sources written in the mapping files
  - the skill's new statement that the 2020 financial report lists debt principal only

**Problems and follow-ups**

**1. The page is wrong about where $8 million of the Parking Authority's dividend came from.** In change 4, it says: "The staff's budget had $8 million, and a motion added $4 million (PDF p. 49)." The staff's budget had none of it.

- The staff's revenue table has nothing for "Parking Authority Revenues" in 2021. The change from the 2020 budget is −54,739.1 thousand, or −100% (`2021.Staff Report Appendices.backgroundfile-163792.pdf`, PDF p. 4).
- The staff report says the same: it lists Parking Authority revenues of $54.7 million among the reductions (`2021.Staff Report Tax Supported Budget.backgroundfile-163794.pdf`, PDF p. 6).
- Council's decision increases the "2021 Staff Recommended Operating Budget" by the whole $12 million (agenda item 2021.EX21.2, PDF p. 26). The motion on p. 49 adds $4 million "to the $8 million special dividend", which was in the recommendation that it amends.
- **INFERENCE:** the $8 million was added at the Budget Committee or Executive Committee stage. I didn't find the document that shows which.
- The reason for rule C12 in the mappings says that Council added the dividend, "8 million and then 4 million". That isn't the same mistake, and can stay.
- *Suggested fix:* "The staff's budget had no dividend (staff report's appendices, PDF p. 4). The budget that reached Council had $8 million, and a motion there added $4 million (agenda item, PDF p. 49)."

**2. The gap in the variance report's COVID-19 table can be placed (optional).** The page says that the last column adds up to $19.0 million less than its total, and that the report doesn't explain it. The gap is in one row. For "Municipal", 459.7 plus 18.2 is 477.9, but the report prints 458.9, exactly 19.0 less. The other rows and the total add up (variance report, PDF p. 2). It looks like a misprint, which is an inference.
- *Suggested fix:* add one sentence saying so.

**3. Wording that is out of date after this review.** These places still say that 2021 hasn't been reviewed: the page (at the top and under "Who has checked it"), `README.md` (Status) and `CLAUDE.md` (Status).
- *Suggested fix:* use the words used for 2022.

**Questions for Henrik**

1. **Make the three follow-ups at the start of the 2021 spreadsheet's brief?** *Recommendation:* yes, as was done for 2022. The spreadsheet's notes will repeat the page's words, so the page should be right first.

**Usage:** the session was summarized once partway through, and the usage tool shows only the part after that: 13 replies and 27,606 output tokens just before writing this. No subagents were used. Scripts processed the rows and the PDF text.
