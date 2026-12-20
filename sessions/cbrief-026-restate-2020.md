---
title: Build the 2020 normalized budget and its page
status: done
written: 2026-12-20
written_at: d1b4303
depends_on: pbrief-007, approved 2026-12-20; cbrief-025, done and committed
---

# cbrief-026: Build the 2020 normalized budget and its page

## Brief

**Goal:** 2020 has the same files in `output/` as 2021 to 2026, and its own page for outside readers. No figure for another year changes.

**Before starting:** check that [cbrief-025](cbrief-025-spreadsheet-2021.md) is done and committed. It changes `README.md`, `CLAUDE.md` and the 2021 page, and this brief uses all three.

**Inputs**
- `mappings/2020.*.csv`, all six approved files
- [pbrief-007](pbrief-007-plan-2020.md): the Approval section for the decisions, then the Report. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2021-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2020 PDFs in `data/`. The program notes are the approved versions, with two exceptions: Solid Waste's shows what staff recommended (PDF p. 6), and Toronto Community Housing's has no recommendations page. The staff report and the reserve forecast show what staff recommended.

**Approval:** Henrik approved the 2020 mappings on 2026-12-20, in the planner session, as recorded in pbrief-007. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2020 output

Run `.venv/bin/python scripts/normalize_year.py 2020`. The script shouldn't need any change. The result must match the files that the planner worked out separately: `2020.expected-totals.csv`, `2020.expected-classification.csv` and `2020.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2020 page

Write `docs/2020-budget-restated.md`, following step 8 of the skill. Take the 2021 page's structure, not its wording: check every sentence against 2020. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong. The reasons in the mappings have more of the sources.

**Near the top, with the result**

- **This budget is from before the pandemic.** Council approved it on February 19, 2020. It has no line for expected COVID-19 support, and it doesn't show what happened later that year.
- **Reserves and capital can't be compared directly with 2022 to 2026.** As in 2021, the file includes money that Toronto Water ($921.2M, row 15976) and Solid Waste (such as $18.8M, row 12853) put aside for capital, labelled as contributions to reserves. We follow the City's label. From 2022 on, the files leave this money out, and there we show it as going to capital. Work out which Solid Waste rows belong in this note, using the budget book and the reserve forecast. Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 45% (J04), from the 2020 financial report. Show what one point changes ($6.7M). Give the second piece of evidence, the sinking fund levies in the budget book, and what 60%, the 2021 share, would give (a surplus $33.3M higher).
- **Row 10217, $78.1M in Shelter** (E15). The City lists it as a transfer from capital. We set it against grants, because it seems to pay for Toronto Community Housing repairs. Say that the money is probably provincial, and why. Counted as provincial support, revenues and expenses would each be $78.1M higher, and the surplus the same.
- **Refugee money that wasn't confirmed, $76.9M** inside row 9800 (C31). Quote the budget book (PDF p. 199). Say what the variance report shows (PDF p. 27), and that the surplus would be 4% lower without it.
- **The Parking Authority's surplus, $70.1M** (row 14758; C30, J03 and C12). The City lists it as an expense. Explain the split: the $54.7M dividend, which cancels with row 5133, and $15.4M that we take to be for the Authority's own capital. Mark the second as an inference. As labelled, the surplus would be $70.1M lower.
- **Contribution from current, $4.5M** (row 217). A transfer, as in 2021. Council's decision on item EX13.2 explains $2.773M of it (PDF pp. 5, 20 and 23). The other $1.737M is an inference.
- **Internal charges don't cancel: recoveries are $1.16M higher than charges.** The gap is in the City's budget, and has two parts. $286,975.58 is in the rows with inter-divisional labels, in Toronto Water and Solid Waste. $874,056.98 is in rows labelled "from current" and "to current" (C28, 3 rows, and C29, 10 rows). Say which of those rows have no match. Show revenues and expenses both ways. The surplus is the same.
- **Capital recoveries,** $278.8M (C20, 135 rows), listed by the City as revenue. Show both totals without this change.
- **General financial expenses,** $11.3M (E13).
- **Hotel rooms for shelter,** $33.7M (row 9723), have their own label and are in outsourcing. Other shelter rent, $7.6M (row 9770), is a direct cost. There's no rule like 2021's for shelter rentals (E12), so leave that section out.
- **Loan repayments recovered from the City's agencies,** $3,366,741.09 (C25, row 222).

**Amounts that the files don't explain**

- **$12.2M between services and salaries.** The detailed budget and the budget book (PDF p. 109) differ by this much in each, in opposite directions.
- **Pay and benefits in Non-Program Expenditures,** $142.7M (rows 5051, 5066 and 5086). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses`, $302.3M (15.8% of outsourcing), and the other general labels.
- **General labels in revenue:** `Fees, Svc Charges`, $1,694.8M (96 rows in user fees and licences), and the sundry items in all other revenue. Say which programs the fees are in: $1,331.7M is the TTC's conventional service.
- **Corporate rows:** 5107 ($9.8M), 5129 ($6.5M of its $34.4M; the casino's $27.9M is an inference), 5114 ($2.2M of its $27.3M), 5093 ($5.7M), 5096 ($1.0M), and the smaller ones: 215, 219 and 221 ($4.2M together), `Other Recoveries` in 220, 5095 and 5124 ($3.9M together), and the differences from the City's documents in 5120 ($2.0M) and 5123 ($3.7M). Show what changes if the ones that lower expenses are revenue.
- **The Exhibition Place pair,** $969,110 (rows 3501 and 3507). It stays as published. A footnote in the 2020 budget note (PDF p. 17) suggests that it's the City paying the Royal Agricultural Winter Fair's rent. Henrik will decide for all years together.
- **Income Credits,** $44.0M (row 13973), and the other negative labels among the expenses, in one table.

**Reserves and outside money**

- **The provincial gas tax,** $91.6M of row 5113 (J05). The other $724,700.20 is a reserve draw.
- **Development charges,** $38.4M (9 rows), **Planning Act money,** $1.14M (13 rows), and the conservation authority, $5.2M (C18, row 13256).
- **The hotel tax:** $30.0M of the $61.6M is passed on.
- **The waste rebate,** $85.4M (row 5089), and **property tax write-offs,** $71.3M (row 5087). Say how the write-offs compare with the book.
- **Street furniture advertising** isn't in the 2020 operating budget, as far as we can tell. Mark this as an inference.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** The special levies and the Toronto Atmospheric Fund explain the whole difference: 13,534,664 + 40,699 + 91,461 + 5,630 = 13,672,454, in thousands. Name each part.
- **Parking tags as a whole,** in a table like the other pages'. The book has 114,840 thousand in revenue and 62,112 thousand in costs. No briefing note on parking tags was found for 2020, so say what can't be checked.
- **The City's 2020 labels,** quoted as the City wrote them. 2020's category names differ from 2021's.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2020 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: the items under 1% need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained.
- **`CLAUDE.md`:** the status line, and the known problem on budget book totals. 2020 is now explained, so 2019 is the only year not checked.
- **`notes/known-data-problems.md`:** the unexplained corporate rows, the budget book difference, the $12.2M, and the Exhibition Place footnote.

### 4. The skill

Add the ten lessons under "What the skill should learn" in the pbrief-007 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Also add 2020's debt ratio to the list of years.

For the last lesson, the table of category names by year, write a small CSV in `mappings/` if it doesn't fit in a few lines of the skill. It's a reference for planning, so nothing should read it.

Correct any sentence in the skill that 2020 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2020.normalized-budget.csv`, `2020.statement.csv`, `2020.reconciliation.csv` and `2020.by-category.csv`, with the same columns as 2021. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 17,779 City rows are in the output once, with 9 journal rows after them. 2020 has no filler rows.
- The published total is zero within a cent, and so is the balance.
- Revenues ($12,446,981,011.64), expenses ($10,625,704,968.95) and net internal transfers ($1,821,276,042.69) match `2020.expected-totals.csv` exactly.
- Every one of the City's categories reconciles to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `ai-scripts/compare_rules.py` runs on 2020 and 2021. Explain what it shows.
- `.venv/bin/python ai-scripts/check_page.py 2020 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2021 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2020 spreadsheet gets its own brief after this one is reviewed.
- Changes to the approved mappings. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(2026-12-20. Finished: the four output files, the page, the pointers and the skill. No script changed.)_

- **Model and usage:** Opus 5.5, no subagents. `session_usage.py this`, just before writing this: 40 replies, new input 5,770, cache written 629,502, cache read 3,392,210, output 73,344, working time 17 min. Henrik wasn't asked for a `/usage` reading. The context was summarized several times, so the checks were run again on the finished files. Results from earlier in the session are marked.

- **Built:**
  - `output/2020.*.csv`, four files, and [the 2020 page](../docs/2020-budget-restated.md).
  - `mappings/category-names.2019-2026.csv`: the City's category names, with the number of rows in each year. It's for planning. No script reads it.
  - Pointers in `README.md`, `CLAUDE.md` and `notes/known-data-problems.md`, and the lessons in `SKILL.md`.
  - Beyond the brief: the agenda's list for this moment. `README.md` and `CLAUDE.md` now say that the 2021 spreadsheet is published, with its links. The skill has the cbrief-025 review's lesson on words like "all" and "only".

- **Result, $ millions:** revenues 12,447.0, expenses 10,625.7, operating surplus 1,821.3. $76.9M of the revenue is federal refugee shelter money that the City had requested. The budget documents don't say that it was confirmed. Without it, the surplus is 1,744.4.

- **Check results:**

  | Check | Result |
  |---|---|
  | Working file against the workbook | 17,779 of 17,779 rows identical (`check_rows.py`) |
  | Rows classified | 17,779 of 17,779, once each, plus 9 journal rows (17,788 in the output). No filler rows |
  | Published total, and final balance | Both zero within a cent. The two sides are 13,672,454,065.39 each |
  | Split entries J03, J04 and J05 | Each exactly zero |
  | Rate-supported programs | Toronto Water, Solid Waste and the Parking Authority come to 0.00, 0.12 and −0.12 dollars as published. No balancing entry is needed |
  | Inter-divisional | −$286,975.58. With the "current" rows, −$1,161,032.56. Shown as its own line |
  | Expected totals, classification and labels | All match, including 29 classification rules and 34 group rules |
  | Budget book: contributions for capital | Toronto Water 921,210 and Solid Waste 18,800 thousand, both match (PDF pp. 347 and 308) |
  | Budget book: capital from current and debt charges | 340,220 and 666,665 thousand gross, both match (PDF p. 104) |
  | Corporate programs, gross | 1,026,797, 541,696 and 114,265 thousand, all match (PDF p. 104) |
  | Corporate programs, revenue | 71,023, 188,047 and 1,601,665 thousand, all match (PDF p. 106). Inside the last one, the land transfer tax is 3.7M lower than the book's line and investment income is 2.0M higher |
  | Total revenues | 13,534,664 + 132,160 of special levies + 5,630 for the Toronto Atmospheric Fund = 13,672,454 thousand, matches (PDF pp. 102, 104 and 625) |
  | Categories against the book (PDF p. 109) | Salaries and benefits are 12.2M higher in the book, and service and rent 12.2M lower. The total is the same. On the page |
  | Offsets | 562 rows. They change revenues and expenses equally |
  | Rows grouped | 662 revenue and 16,630 expense rows, once each, and no transfers. The groups add up |
  | The City's categories | All 17 reconcile to the cent |
  | Large corporate rows | Each one that the files don't explain is on the page |
  | Other years | All 24 output files for 2021 to 2026 are identical to before |
  | Source files | All 329 checksums in `data/MANIFEST.sha256` match |

- **`compare_rules.py 2020 2021`:** "Problems: none". Every rule gives its expected rows and amount. The differences between the years are explained:
  - Only in 2020: C30 (the Parking Authority's surplus row), C31 (the requested shelter money) and E15 (row 10217). Only in 2021: C23 (COVID-19 support), C26 (the Parking Authority's deficit) and E12 (shelter rentals).
  - Larger in 2020: transit and other fees, 2,583.4M against 1,616.1M, and the hotel tax, 70.6M against 24.0M. Both are from before the pandemic. Capital recoveries are 278.8M against 192.4M, mostly row 10217. The parking dividend is 54.7M against 12.0M.

- **`check_page.py 2020 --web`:** 407 passed, 0 failed, 364 not checked (317 figures; the rest are page references, quotes, rows and one web address).
  - An earlier run had three failures: one wrong page number (921,210 is on PDF p. 347, not p. 344), and two sentences that the script misread. The sentences were reworded.
  - **Figures:** a separate script recomputed 210 page figures from `output/`, and all match. Another looked for 70 figures and quotes on the cited PDF pages and found 66. I confirmed the other four by reading the pages. The rest are repeats or sums, checked by eye.
  - **Links** (earlier in the session): 68 City PDF links and the four workbook downloads opened, with the same sizes as our copies. The council agenda page refuses automated requests (403), so someone should open it by hand.
  - One mistake was found only by reading: the first draft said that Shelter's revenue came in lower. The variance report says that it was $65.9M over budget (PDF p. 27). It's fixed, and the lesson is in the skill.

- **What I'd correct in the brief:**
  - It asks for a table of other negative labels among the expenses. There is only one, `Income Credits`, so the page has a paragraph instead.
  - The budget book gives February 20 as the approval date (PDF p. 93). Council's decision says February 19, and the page uses that. The water and waste budgets were approved earlier, on December 17, 2019.
  - Row 10217 is $52 thousand more than the 78,011 thousand in the program's budget notes.

- **What the skill learned:** the ten lessons from pbrief-007, each in its step, plus 2020's debt ratio and special levies, and the lesson on reading the whole sentence around a quote. One sentence that 2020 shows to be wrong was corrected: in a year that already balances, the budget book doesn't always leave out what the rate-supported programs put aside for capital.

- **For the reviewer to look at first:** $79.1M of restricted reserve draws in the forecast couldn't be matched to rows. It's above 1% of the surplus, so the page discloses it. Also row 10217 (E15), the $76.9M, and the $6.5M of row 5129 that is left after the casino money, which is an inference.

- **Question for Henrik, not urgent:**
  - **Exhibition Place's $969,110 grant, for all years together.** The 2020 notes say that it's a City subsidy for the Royal Agricultural Winter Fair's rent (PDF p. 17), for 2019 and 2020. The notes that we have for later years don't repeat this, but the amount is the same in all eight years. **Recommendation:** take the pair out of revenue and expenses in every year, when all the years are next updated. Revenues and expenses would each fall by $1.0M, and the surplus wouldn't change.

- **Left for later:** the review in a fresh session, then the 2020 spreadsheet.

## Review

_(fresh session, 2026-12-20)_

**Result:** the work is sound, and everything in the brief was done. The 2020 figures match the City's file to the cent, and the mappings were applied as approved. The page leaves out one thing that rule 8 says to disclose: its investment income includes a $105.0 million dividend, almost certainly from Toronto Hydro. Adding it changes no figure. Once that's on the page, this review ends the work. There are four smaller, optional follow-ups. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2020 workbook with my own code and applied the rules, entries and groups without the project's scripts. It has one sheet, `open data`, and no hidden ones. The sheet has 17,779 rows and adds up to zero.

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −12,446,981,011.64 | 662 |
    | Expenses | 10,625,704,968.95 | 16,630 |
    | Operating surplus | −1,821,276,042.69 | 17,292 |
    | Net internal transfers | 1,821,276,042.69 | 496 |
    | Balance | 0.00 | 17,788 |

  - `2020.statement.csv`, `2020.normalized-budget.csv`, `2020.by-category.csv` and `2020.reconciliation.csv` in `output/` have no differences from mine.
  - A scratch copy rebuilt `output/` for 2020 to 2026. All 28 files are identical, apart from the production date.
  - All 329 files in `data/MANIFEST.sha256` are unchanged.
- **Dropped rows, double counting, unexplained jumps:** none above the 1% line, apart from the dividend (follow-up 1).
  - All 17,779 rows are in the output once. The other 9 are the journal lines.
  - I looked for revenue that equals an expense in the same program. There are two meaningful pairs: Exhibition Place's $969,110, which the page discloses, and one in Solid Waste, which it doesn't (follow-up 5).
- **Mappings applied as approved:** yes. Nothing in `mappings/` for 2020 has changed since the approval (commit 8b026b7). All 29 classification rules and 34 group rules match the rows and dollars that they list. No row is unmatched or without a group.
- **The page:**
  - The 2020 figures, shares, row numbers and row counts that I compared match my own. So do the figures that it quotes from other years' files.
  - The reconciliation to the budget book adds up.
  - I looked for the quotes and main figures on the PDF pages cited, and all are there.
  - `check_page.py 2020 --web`: 407 passed, 0 failed, 364 not checked. `check_rows.py` passes for every year. `compare_rules.py 2020 2021` has no problems.
- **The skill, and the other files:** the ten lessons from pbrief-007 are there, each in a fitting step, and the facts that I compared are true. `README.md`, `CLAUDE.md` and `notes/known-data-problems.md` have their pointers.
- **Break tests:** 28 bad inputs, each in its own scratch copy. All stopped with a message, and nothing was written. They cover rows dropped, doubled, swapped or changed; amounts that cancel out; rules that are unapproved, missing, reordered or changed; a wrong debt split; a changed label or expected total; and each of the seven input files missing. An untouched copy passes.
- **Not checked:**
  - the link to the council agenda item, which refuses automated requests. Commit 56a5a87 records that it has been checked.
  - whether the 2020 workbook and the PDFs still match the City's website
  - whether each approved mapping is the right judgement. I checked only that it was applied as approved.
  - most of the reasons and sources written in the mapping files

**Problems and follow-ups**

**1. The page doesn't say that investment income includes a $105.0 million dividend.** It's 0.8% of revenues and 5.8% of the surplus, so it's above the 1% line. The pages for 2023 to 2026 have a bullet about the dividend. The 2020 page mentions only "the book's two lines".

- Row 5120, `Investment Income`, is $232,561,199.47. The budget book has $125,533 thousand of interest and investment earnings and $105,000 thousand of dividend income (PDF p. 106). Together that's $230.5 million, $2.0 million less than the row.
- The City's variance report for 2020 says that the dividend fell short because of "lower Toronto Hydro earnings in 2019" (`2020.Operating Variance Report Year Ended December 31.backgroundfile-168632.pdf`, PDF p. 61). It shows $105.0 million budgeted and $92.6 million received (PDF p. 22). The City's 2020 financial report has $93 million of dividends received (PDF p. 76).
- **INFERENCE:** that the whole $105.0 million is Hydro's, and that it's in row 5120.
- The treatment is as approved, and the same as in the other years: Hydro is an outside organization, so its dividend is revenue. If the dividend were internal, revenues would be $12,342.0 million and the surplus $1,716.3 million.
- *Suggested fix:* add a bullet under "About these groups", "**Investment income includes a dividend**", with this evidence. Add a line to the estimates table with the figures if it were internal. The 2021 and 2022 pages mention the dividend, but not who we think pays it. Add that at their next update.

**2. The `Sick Pay` row can be partly explained (optional).** The page says that $142.7 million of corporate pay and benefits isn't explained. Row 5086 is $31.5 million of it. The City planned to take the same amount, $31,500 thousand, from its Sick Leave Reserve Fund for the same program (reserve forecast, `backgroundfile-146010`, PDF p. 7). *Suggested fix:* say so, as an inference. $111.2 million is then left unexplained.

**3. There is more evidence for the refugee money in row 9800 (optional).** The same page of the book has another $6.3 million for the regional refugee response in 2020 (PDF p. 199). With the $76.9 million, that's $83.2 million, against $83.6 million in the row. *Suggested fix:* add one sentence.

**4. The page doesn't explain the $4.6 million `Tax Levy` in row 5097 (optional).** The book has $4,616 thousand as both a cost and a revenue, for tax rebates to registered charities (PDF pp. 104 and 106). *Suggested fix:* add that to the bullet about the row.

**5. Solid Waste has a pair of rows that cancel out (optional).** Both are $2.5 million in the activity Energy Generation: row 11010, `Sundry Revenue`, and row 11006, `Rental Of Mach&Equip`. The files don't say whether they're linked. It's 0.02% of revenues, and the surplus is the same either way. *Suggested fix:* a line in `notes/known-data-problems.md`.

**When these are applied,** also update the wording that says 2020 hasn't been reviewed: the top of the page, its "Who has checked it" section, `README.md` and `CLAUDE.md`.

**Questions for Henrik**

1. Should the page disclose the dividend as in follow-up 1? Recommended: yes, before the spreadsheet is built, so that its notes can say the same.
2. Should follow-ups 2 to 5 go in at the same time? Recommended: yes. They're a few sentences, and change no figure.
3. The Report's question about the Exhibition Place pair ($969,110) is still open. I agree with its recommendation: take the pair out in every year at the next update, not in 2020 alone.

**Usage:** 2026-12-20 14:00 to 14:08, 8 min of working time, claude-opus-5-5, 14 replies, new input 2,026, cache written 330,977, cache read 1,000,671, output 35,454. This was read just before the commit.
