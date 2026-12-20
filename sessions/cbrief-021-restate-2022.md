---
title: Build the 2022 normalized budget and its page
status: done
written: 2026-12-20
written_at: 4893c20
depends_on: pbrief-005, approved 2026-12-20
---

# cbrief-021: Build the 2022 normalized budget and its page

## Brief

**Goal:** 2022 has the same files in `output/` as 2023 to 2026, and its own page for outside readers. No figure for another year changes.

**Inputs**
- `mappings/2022.*.csv`, all six approved files, and `mappings/label-pairs.2022-2023.csv`
- [pbrief-005](pbrief-005-plan-2022.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2023-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- `notes/known-data-problems.md`
- The 2022 PDFs in `data/`, including the 12 for 2022 in `data/budget notes/`

**Approval:** Henrik approved the 2022 mappings on 2026-12-20, in the planner session, as recorded in pbrief-005. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2022 output

Run `.venv/bin/python scripts/normalize_year.py 2022`. It must match the three files that the planner worked out separately: `2022.expected-totals.csv`, `2022.expected-classification.csv` and `2022.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2022 page

Write `docs/2022-budget-restated.md`, following step 8 of the skill. Take the 2023 page's structure, not its wording: check every sentence against 2022. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong.

**Near the top, with the result**

- **Expected COVID-19 support, $1,399.1M** (row 18719, C23). It is 70% of the operating surplus, which would be $608.5M without it. Say "expected", never "approved by the governments". The City's label says provincial, but the budget book says both governments, and no document gives shares.
  - "To date only $19 million in 2022 COVID-19 support funding has been secured" (Briefing Note 18, PDF p. 3).
  - Say what happened by year-end: $850.3M received, $153.5M of savings, and a $395.3M shortfall (year-end variance report, PDF pp. 1 and 2), and what covered the shortfall (p. 4). The same report's table of corporate accounts shows $867.4M for the COVID-19 recovery line (p. 17). Use $850.3M, and explain the other figure if the report does.

**Estimates and judgements**

- **Debt interest is an estimate** of 40% (J04), from the City's 2022 financial report. Show what one point changes ($7.3M), and the other evidence in J04's reason.
- **Debt principal outside the corporate accounts,** $137,500 (row 2088, C24).
- **Loan repayments recovered from the City's agencies,** $3,076,866 (row 18262, C25). They lower expenses. That the agencies are the payers is an inference. Give the other view, which is revenue.
- **Capital recoveries,** $207.2M (C20), listed by the City as revenue. Show both totals without this change.
- **Shelter rentals,** $89.7M (row 9651, E12). We count them as outsourcing, with hotel rent. The label says only rentals.
- **Public Health rent,** $5.56M (row 14961). It stays in direct service costs. Give the other view.
- **General financial expenses,** $16.4M (E13), almost all the TTC's.
- **Parking Authority's remaining surplus,** $7.3M (J03). The 2022 book doesn't say where it goes. The 2024 book does.

**Amounts that the files don't explain**

- **Four corporate amounts that lower expenses:** $10.0M (row 18701, C22), $5.8M (row 18698, C16), $5.6M (row 18260, C07) and $2.35M (row 18700, C07). Show what changes if they are revenue.
- **Corporate revenue that stays revenue:** $1.45M of fines (row 18699), $6.8M of tax levy (row 18702), and four rows in the book's Debt Charges line (18255, 18257, 18259 and 18261, $5.7M together). Row 18255 is labelled "Contribution From Current".
- **The "Contribution From Current" and "To Current" rows,** 12 in all. They nearly cancel: the difference is $2,834.52. If they are the City's own money, revenues and expenses are each about $2.2M too high, and the surplus is the same.
- **Both Exhibition Place pairs:** $3,801,300 (rows 18543 and 3313) and $969,110 (rows 18548 and 3331). They stay as published. Henrik will decide later, for all years together.
- **Income Credits,** −$44.0M (row 13610), and the other negative labels among the expenses, in one table.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing ($412.3M), the sundry items in all other revenue, and row 5159 ($177.3M of corporate salaries).

**Reserves and outside money**

- **The provincial gas tax,** $91.6M (J05). The City's list of reserve draws has exactly this amount. The split of the remaining $724,700 is an inference.
- **Development charges,** $65.7M (C17). Two rows don't match the City's reserve forecast: the Housing Secretariat's is $15.0M less, unexplained, and debt servicing's is $2.5M less. For debt servicing, the City's list of corporate reserve draws matches our row to the dollar ($20,200,856 and $9,595,322, PDF p. 1), and the forecast has the 2021 file's amount. We follow the detailed budget.
- **Planning Act money,** $1.6M (C19).
- **The conservation authority,** $5.5M (C18), and the $72.36 difference.
- **Street furniture advertising,** $32.1M (row 19668). It is outside money that the City then puts in a reserve fund.
- **The versions of the documents.** The reserve list, the forecast and the budget notes came with the proposed budget. The list's total still equals the approved file's rows within a dollar.

**Comparisons and checks**

- **How the detailed budget differs from the budget book:** the special levies ($233.6M), and the Toronto Atmospheric Fund ($9.0M, rows 12966 to 12969 and 19278). Together they explain the whole difference in revenues and in gross expenditures.
- **Parking tags as a whole,** in a table like the other pages', from the City's 2022 Briefing Note 5 and the budget book. Say what can and can't be found in the detailed budget.
- **The City's 2022 labels.** The page quotes them as the City wrote them that year.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2022 with other years line by line. The page may say where the years' methods or the City's labels differ.

Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The number in a budget note's file name is the one in its address. The detailed budget's link must download the file, as on the other pages.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, and the known problem on budget book totals. The levies and the Atmospheric Fund explain 2022 too, so 2019 to 2021 are the years not checked.
- **`notes/known-data-problems.md`:**
  - the 2022 gas tax, now checked
  - the reason for the 2022 budget book difference
  - the two reserve forecast figures that don't match
  - rows 2088 and 18262
  - the "Contribution From Current" rows looked at closely in 2022

### 4. The skill

Add the lessons under "What the skill should learn" in the pbrief-005 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Changes and additions:

- **Fines in Non-Program Expenditures** stay revenue (Henrik, 2026-12-20). A fine is paid by someone outside the City.
- **Step 3, debt:** add 2022's ratio (60% principal, 40% interest; 2022 report, PDF p. 79) to the list of years.
- **Loan repayments recovered from the City's agencies** lower expenses (Henrik, 2026-12-20).
- Leave out the lesson marked "For the next brief". It is about briefs, not budget years.

Correct any sentence in the skill that 2022 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2022.normalized-budget.csv`, `2022.statement.csv`, `2022.reconciliation.csv` and `2022.by-category.csv`, with the same columns as 2023. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 19,714 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,003,351,699.34, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2022.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- Every figure and quote on the page is checked by script, after the page is written, against `output/`, the detailed budget or the exact PDF page cited. If the session is summarized partway, run these checks again on the finished page.
- The output files for 2023 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2022 spreadsheet gets its own brief after this one is reviewed. It will add the Rules sheet.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(session "Next cbrief run", Claude Fable 5.2, 2026-12-20)_

**In short:** everything in the brief is done, and every check passed. 2022 has the same four output files as 2023 to 2026, and its own page. No mapping, expected file or other year's figure changed. Nobody has reviewed it yet. There is one question for Henrik, about a page number in a mapping's source.

- **Built:**
  - **Output:** `output/2022.normalized-budget.csv`, `2022.statement.csv`, `2022.reconciliation.csv` and `2022.by-category.csv`, with the same columns as 2023.
  - **Page:** `docs/2022-budget-restated.md`, with everything the brief lists.
  - **Pointers:** `README.md`, `CLAUDE.md` and `notes/known-data-problems.md`. The changes are listed under "Departures" where they go beyond the brief.
  - **Skill:** the lessons from pbrief-005, the brief's four changes, the lessons from this session, and the years that 2022 adds to existing sentences.

### Checks: the output

| Check | Result |
|---|---|
| Working file against the workbook | All 19,714 rows identical: seven labels, amount and row number (`ai-scripts/check_rows.py` and the script's own check) |
| Rows in the output | 19,714 City rows, each once, then 10 journal rows: 19,724 |
| Rows classified | 19,714 of 19,714 |
| Published total | −1,003,351,699.34, unchanged. Summing the workbook's `Open Data` sheet directly gives the same |
| Balancing entries | J01 adds 975,792,798.53, and Toronto Water then sums to 0.00. J02 adds 13,157,459.61, and Solid Waste Management Services sums to 0.00. J03 adds 14,401,441.32 (7,079,990.12 dividend and 7,321,451.20 capital), and Toronto Parking Authority sums to 0.00 |
| Published total plus balancing entries | 0.12, within $1 of zero |
| Split entries | J04 backs out 730,121,230.35 and adds 292,048,492.14 and 438,072,738.21: exactly zero. J05 backs out 92,324,700.00 and adds 91,600,000.00 and 724,700.00: exactly zero |
| Inter-divisional charges plus recoveries | 312,478,063.64 − 312,478,063.64 = 0.00 |
| Revenues | 13,943,526,227.41, as in `2022.expected-totals.csv` |
| Expenses | 11,935,915,395.71, as expected |
| Operating surplus | 2,007,610,831.70 |
| Net internal transfers | 2,007,610,831.82, as expected |
| Every line of the statement | Matches `2022.expected-totals.csv` to the cent |
| Type, category, offset and flag | Every one matches `2022.expected-classification.csv` |
| Added labels | Every one is as approved in `2022.added-labels.csv` |
| Offsets | 605 rows lower revenues and expenses by 824,118,245.69 each: 665,316,539.30 of revenue rows counted as negative expenses, and 158,801,706.39 of expense rows counted as negative revenue. The surplus doesn't change |
| Rows grouped | 772 revenue rows and 18,402 expense rows, each in one group. None of the 550 transfer rows is in a group |
| Groups | The eight revenue groups add up to 13,943,526,227.41, and the six expense groups to 11,935,915,395.71 |
| Each of the City's categories | All 16 reconcile to the cent |
| Columns | The four files have the same headers as 2023's |
| A second run | Identical files |
| Other years | All 16 output files for 2023 to 2026 unchanged, by checksum |
| Source files | All 329 match `data/MANIFEST.sha256` |

### Checks: against the budget book

Thousands of dollars. All of these match to the nearest thousand.

| Check | Detailed budget | Budget book | PDF page |
|---|---:|---:|---|
| Toronto Water's surplus | 975,793 | 975,793 | 99 |
| Solid Waste's surplus | 13,157 | 13,157 | 99 |
| Toronto Parking Authority's surplus | 14,401 | 14,401 | 99 |
| Capital from current: gross, revenue, net | 342,882; 150,000; 192,882 | the same | 101, 103, 99 |
| Debt charges: gross, revenue, net | 730,121; 82,908; 647,213 | the same | 101, 103, 99 |
| Non-Program Expenditures: revenue, gross | 207,916; 806,678 | the same | 103, 101 |
| Non-Program Revenues: revenue, gross | 2,974,302; 250,432 | the same | 103, 101 |
| Capital & Corporate Financing: revenue, gross | 232,908; 1,094,300 | the same | 103, 101 |
| Total revenues | 15,228,412 | 14,985,849 + 233,588 of special levies + 8,975 for the Toronto Atmospheric Fund | 103, 99 |
| Total gross expenditures | 14,225,060 | 13,982,497 + 233,588 + 8,975 | 101 |
| Each category, without the three fee-funded programs, the levies and the Atmospheric Fund | Every line | Within $1 thousand of the book's table | 106 |

- **Inside Non-Program Revenues, three lines differ from a row:** +25 (tax penalties), −3,670.5 (land transfer tax) and −2,056 (investment income). The program's total matches. The page lists them.
- **The City's list of corporate reserve draws** comes to $342,197,343, and the six rows that hold them to $342,197,342.96.

### Checks: the page

- **Every figure and quote was checked by script,** after the page was written, against `output/`, the detailed budget and the exact PDF page cited. The last run was after the last change to the page, and after the session was last summarized: 319 claims passed, 165 strings were found on the cited PDF pages, and nothing failed.
- **Also covered:** 25 quotes of 25 characters or more, 68 row numbers, 41 links and anchors inside the page, and every cited PDF page number.
- **About 106 numbers weren't tested by a claim.** The script lists them. They are anchors, rule numbers, page numbers, file names and addresses, checked by eye. Two are approximate: "about $7 million" (an inference from 2025 and 2026) and "about 0.9 MB" (868,090 bytes).
- **The check found one error on the page:** the reserve forecast's development charge figures are on PDF pp. 1 and 2, not p. 1 alone. It is corrected. The check's own assertions were wrong ten times, and were corrected without changing the page.
- **Links:** the 14 links to the City's PDFs each returned a PDF. Two kinds of link weren't followed, and the page says so:
  - The Council agenda item's site refuses automated requests (HTTP 403).
  - The eight links that download the detailed budgets have the repository owner's name in their address. This session doesn't send that to an outside service without being asked. Instead, each linked file was found at that path on `origin/main`. The links have the same form as the 2023 page's.

### What the brief had wrong

Nothing. Every figure and page number in the brief was checked against the PDFs. Smaller notes:

- **Mapping C18's source** cites the conservation authority's notes at "PDF pp. 2 and 10". The figure is on pp. 7, 9, 10 and 11, and not on p. 2. The page cites the right ones. See the question below.
- **The 2022 book's appendix tables have no note about the Toronto Atmospheric Fund.** Its $9.0M is on the fund's own page (PDF p. 744).
- **The year-end variance report gives two figures for the COVID-19 support received:** $850.3M (PDF pp. 1 and 2) and $867.4M (PDF pp. 17 and 21). It doesn't explain the difference, and the page says so.
- **Row 17838's extra $10,000** is the contribution to the Wayfinding reserve.
- **The book's Parking Authority page** calls the whole $14.4M a capital contribution, and doesn't mention the dividend. The page marks the split of the rest as an inference.
- **The briefing notes' headers** give only the day and month. The year is from their titles and text.

### Departures

- **The page has a table of eight restricted reserve funds** that give $101.1M to operating budgets, from the reserve forecast. Pbrief-005 didn't make this check, and the skill asks for it. It is a disclosure under "weak points". The draws stay transfers, and no mapping changed.
- **`notes/known-data-problems.md` has more than the brief's five items.** Also added: the 2022 row of expected COVID-19 support, the revenue rows inside Non-Program Expenditures with Henrik's decision on fines, the revenue rows in Capital & Corporate Financing, the tax penalty row, the parts of the parking tag lines, the "Capital Contribution" pages, the Exhibition Place source for 2022, and a short section on the corporate reserve draws.
- **`CLAUDE.md` has two more small corrections:** the skill has now been used on 2022, and the explanation pages cite budget notes for 2022 to 2026, not 2024 to 2026.
- **The GitHub links were checked locally,** as described above.

### For Henrik

1. **Mapping C18's source names a wrong page** (see above). I recommend changing "PDF pp. 2 and 10" to "PDF pp. 7, 9, 10 and 11" in `mappings/2022.classification.csv`. Only the source text would change, and no figure. It needs your approval, because mappings were out of scope. **Settled (Henrik, 2026-12-20):** the planner changed it to "PDF pp. 7 and 10" and rebuilt 2022. Only that source text changed, in the mapping and in `output/2022.reconciliation.csv`.
2. **Nothing else needs a decision.** Three items are disclosed on the page and left alone:
   - The eight restricted funds, $101.1M. If all of it were outside money, the surplus would be about 5% higher.
   - The Housing Secretariat's development charge row, which is $15.0M less than the reserve forecast. Nothing explains it. It is under the 1% line ($20.1M).
   - The debt servicing row, which is $2.5M less than the forecast. The forecast has the 2021 amount.
3. **Next:** a review of this brief in a fresh session, then the 2022 spreadsheet.
4. **A reusable page check** would save most of the work of the check above. Each year's has been written from scratch, and this one is only in the session's scratchpad. I recommend a small brief for a tool in `ai-scripts/`.

### What the skill should learn

All of these are now in the skill.

- **From pbrief-005:** every lesson except the one marked for the next brief. The skill already asked for the version of each document, so only the usual case was added: the notes on the council item are the recommended ones, and the book is the approved one.
- **From the brief:** fines in Non-Program Expenditures stay revenue; 2022's debt ratio; loan repayments recovered from the City's agencies lower expenses.
- **From this session:**
  - Make the list of restricted reserve funds while planning, so that Henrik approves it.
  - A forecast figure for a program can be the sum of several funds on more than one page. Its labels can be cut short.
  - The book can give a line of its own to money that the file keeps inside two programs. Add the programs together.
  - Council's decision gives the date of approval, and can show what an unlabelled row pays for.
  - A briefing note's header may give only the day and month.
  - The City's actual interest and principal cover its agencies too, so look for the City's own interest.
  - Test every link, and say which couldn't be tested. City addresses have the committee's code.
  - When the page check fails, find out whether the page or the check is wrong.
  - Quote the City's words exactly, capital letters included.
  - Read the pages that a mapping's source cites before repeating them.
  - How to run the PDF tool, and to keep searches narrow.
- **Corrected sentences:** the years covered by the tax penalty row, the parking tag costs, the Atmospheric Fund, the expected support, the special levies and the fees inside Non-Program Expenditures. The 2021 report's debt schedule lists principal only, like 2023's.

### Usage

- **At the start** (`ai-scripts/session_usage.py this`): 4 replies, 1,669 output tokens, 0 minutes of working time.
- **At the end:** 103 replies, 267,377 output tokens, 76 minutes of working time. The log runs from 06:25 to 07:41.
- These are from the session's own log, not a `/usage` reading from Henrik.
- The session was summarized seven times. The page checks were run again after the last one.
- No subagents were used. Scripts processed the rows and the PDF text.

## Review

_(added by a fresh session)_
