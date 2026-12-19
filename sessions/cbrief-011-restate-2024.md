---
title: Build the 2024 normalized budget and its page
status: done
written: 2026-12-19
written_at: 8692c54
depends_on: pbrief-003, approved 2026-12-19
---

# cbrief-011: Build the 2024 normalized budget and its page

## Brief

**Goal:** 2024 has the same files in `output/` as 2025 and 2026, and its own page for outside readers. No 2025 or 2026 figure changes.

**Inputs**
- `mappings/2024.*.csv`, all six approved files. The reasons and sources in them are newer than the pbrief-003 Report.
- `sessions/pbrief-003-plan-2024.md`: the Approval section for the decisions and the newer evidence, then the Report and its Follow-up.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2025-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- The 2024 PDFs in `data/`, including the seven for 2024 in `data/budget notes/`

**Approval:** Henrik approved the 2024 mappings on 2026-12-19, as recorded in pbrief-003. Henrik also said to use the detailed budget as the base: where another City document differs, it is evidence only.

### 1. The 2024 output

Run `.venv/bin/python scripts/normalize_year.py 2024`. It must match the three files that the planner worked out separately: `2024.expected-totals.csv`, `2024.expected-classification.csv` and `2024.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2024 page

Write `docs/2024-budget-restated.md`, following step 8 of the skill. Take the 2025 page's structure, not its wording: check every sentence against 2024. State both principles under "The idea behind it", as the other two pages now do.

It must disclose all of these:

- **Row 5218, $250.3M** (C21). We count it as federal support for sheltering refugee claimants. Give the evidence on both sides, and say that no page names the row. Show what changes if it is other revenue, or an offset.
- **Debt interest is an estimate** of 42% (J04), from the City's 2024 report. Show what one point changes.
- **Capital recoveries,** $250.2M (C20), listed by the City as revenue. Show both totals without this change.
- **Three unexplained corporate amounts:** $27.4M (row 5191, C07), $7.5M (C16) and $5.9M (C22). We lower expenses with them. Show what changes if they are revenue.
- **Shelter rentals,** $101.3M (E12). We count them as outsourcing, with hotel rent. The label says only rentals.
- **General financial expenses,** $40.9M (E13), almost all the TTC's.
- **The CreateTO dividend,** $30.0M (row 5216). We count it as outside revenue. Give the reason and the best case against it.
- **The provincial gas tax** (J05): that its place in row 5209 is an inference, and what the rest of the row is.
- **Development charges,** $73.9M (C17), including why they are 54% above 2025's, and the $0.8M inside row 5189 that stays a transfer.
- **Planning Act money,** $2.2M (C19), including the $1.78M that the reserve forecast puts in the Land Acquisition fund.
- **The conservation authority,** $5.7M (C18), and the $16,808.44 difference. The 2025 page already explains it.
- **Draws on reserves that name no source.** Say what rows 113, 5189 and 5210 are. List the restricted funds that no row names, with their operating draws, from the reserve forecast. They stay transfers. The forecast came with the proposed budget, so say that the approved amounts may differ.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing, and the sundry items in all other revenue.
- **Negative labels among the expenses,** in one table, with the ones the files don't explain. Include row 13447, Income Credits, −$44.0M.
- **How the detailed budget differs from the budget book:** the special levies and the gas tax. Also the two small differences nobody has explained: about $10 thousand between two categories, and $845 thousand in the tax write-offs.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2024 with other years line by line. The page may say where the years' methods or the City's labels differ.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other two pages. GitHub can't display it.

### 3. Pointers

Update the README (status, start here, and the sentence saying for which years the budget book's total is explained) and the status line in `CLAUDE.md`.

**Output:** `output/2024.normalized-budget.csv`, `2024.statement.csv`, `2024.reconciliation.csv` and `2024.by-category.csv`, with the same columns as 2025. Also the page, the README and `CLAUDE.md`.

**Checks**
- All 18,585 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,087,830,164.08, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2024.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- Every figure and quote on the page is checked by script, after the page is written, against `output/`, the workbook or the cited PDF page.
- The 2025 and 2026 output files are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, and anything on Google Drive. The 2024 spreadsheet gets its own brief after this one is reviewed.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- Other years, and comparisons between years.

**Done when:** the four output files and the page exist, every check above is reported, and the queue and Report are updated.

## Report

- **Model and usage:** Claude Opus 5.5, 2026-12-19. No `/usage` reading was taken. From `ai-scripts/session_usage.py`, shortly before this Report: 34 replies, 5,139 new input tokens, 712,371 written to cache, 2,961,946 read from cache, 93,353 output, 21 minutes of working time. The session's context was summarized once along the way.
- **Built:**
  - **Output:** the four `output/2024.*` files, with the same columns as 2025.
  - **Page:** `docs/2024-budget-restated.md`.
  - **Pointers:** `README.md` and the status line in `CLAUDE.md`. The "Using the figures" sentence in the README already said 2024 to 2026, so it didn't change.
- **Check results, output:**
  - **Rows:** all 18,585 City rows, once each and in order, with 10 journal rows after them. Labels and amounts are the same as in `working/`, and `normalize_year.py` and `ai-scripts/check_rows.py` both matched them to the workbook. Every row has one classification rule.
  - **Totals:** published −1,087,830,164.08; balance −0.41. Revenues 15,427,022,302.04 (721 rows), expenses 13,788,120,875.50 (17,483), surplus 1,638,901,426.54 and net internal transfers 1,638,901,426.13 (391). All 24 lines of the statement match `2024.expected-totals.csv` to the cent, with the same row counts. The classification and added labels match their approved files too.
  - **Journal entries:** J01 to J03 add 1,040,383,946.99, 15,524,757.55 and 31,921,459.13, which brings Toronto Water, Solid Waste and the Parking Authority to 0.00 each. J04 and J05 net to 0.00.
  - **Internal charges:** 313,936,522.40 charged and the same recovered, a net of 0.00.
  - **Offsets:** 765,013,606.24 moves from revenue to lower expenses, and 158,397,163.09 of negative expenses moves to lower revenue. Each row moves whole, so both sides change by the same amount.
  - **Groups:** all 18,204 revenue and expense rows have one group, and no transfer has any. The groups add to the totals exactly.
  - **Categories:** all 16 reconcile to the cent.
  - **A second run** gives identical files. The 2025 and 2026 output files are unchanged. All 64 source files match their checksums.
- **Check results, against the budget book** (thousands of dollars, ours first):
  - **Match to the nearest thousand:**
    - Total with special levies: 17,474,347 (17,119,552 + 354,795).
    - Surpluses: Water 1,040,384, Solid Waste 15,525, Parking 31,921.
    - Debt charges: 906,699 gross, 180,860 revenue, 725,839 net. Capital from current: 287,039, 150,000 and 137,039.
    - Gross and revenue: Capital & Corporate Financing 1,215,034 and 330,860; Non-Program Expenditures 836,503 and 287,799; Non-Program Revenues 252,258 and 2,367,363; community centres 11,562 and 332; arenas 10,793 and 10,031; the three rate programs together 1,047,604 and 2,135,434.
    - Categories, PDF p. 112, without the rate programs: salaries and benefits 6,984,160; materials 737,459; equipment 69,317; service and rent 2,942,874; contributions to capital 1,768; contributions to reserves 680,493 after taking out the levies; other expenditures 3,568,048; federal 909,779; provincial 2,944,612, counting the gas tax; user fees 1,692,236; licences 135,192; transfers from capital 227,181.
  - **Differ:**
    - Reserve draws are 1,175,858 against 1,175,848, and sundry revenue 2,571,362 against 2,571,372. The two cancel, within rounding. Nobody has explained them.
    - Tax write-offs are 25,541 against 24,696, a difference of 845. The program's total matches.
    - The land transfer tax line is 880,085 against 899,752. The page covers it.
- **Check results, page:**
  - A script ran 520 checks on the figures, labels, row numbers, quotes and cited PDF pages, and all passed on the final version. It lists the numbers it didn't cover, and I read those by eye.
  - The first run caught four mistakes, now fixed: a City label with its words in the wrong order; a 2025 label called empty when its amounts are zero; the evidence on row 5218 leaving out the years that don't fit (2020, 2021 and 2025); and a page citation that only half supported its point.
  - All links within the repository work. The workbook and toronto.ca PDF links open, and the files are the same size as ours. Two council links (2024.MPB15.1 and 2024.CC15.1 on `secure.toronto.ca`) refuse automated checks, so someone should click them.
- **What the brief got wrong:** nothing that changes a result.
- **Findings about the approved mappings.** I changed none, and the page discloses them:
  - **Row 5214, $45,297,000, "Interest Income",** is probably interest on late taxes. The budget book lists "Tax Penalty Revenue" of 45,272 thousand. Rule R13's reason calls it investment income. Both are in all other revenue, so no statement line would change.
  - **Row 18583, $230,000,** Yonge-Dundas Square, matches a Planning Act draw in the reserve forecast, but its label names no source. It stays a transfer.
  - **Row 2099, $1,784,757,** is labelled as Planning Act money, but the forecast shows that draw in the Land Acquisition fund. It stays revenue, as C19 says.
- **Left out, and why:** the 2024 formatted spreadsheet and Google Drive, which are out of scope. The lessons below aren't in the skill yet, because the brief doesn't list the skill as something to change.
- **Decisions still needed from Henrik:**
  1. **Correct R13's reason to say that row 5214 is probably late-tax interest?** *Recommendation:* yes, after the review. It changes words only. 2025 row 7079 has the same pattern, so do both.
- **What the skill should learn:**
  - Check the City's labels on the page against the file by script, word for word. A label retyped from memory can be wrong and still look right.
  - When the page says what other years show, check every year, and report the ones that don't fit.
  - Say "zero" or "no rows", not "empty". They are different facts.
  - Have the page check list the numbers it didn't test, so that gaps are visible.
  - Compare single rows with the budget book's lines, not only the totals of a category. An item can sit under a misleading label without changing any total.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound, and everything in the brief was done. The 2024 figures match the City's file to the cent, and the mappings were applied as approved. I found no wrong figure, quote or citation on the page. There are three follow-ups, all on wording. None changes a figure in `output/`. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2024 workbook with my own code and applied the rules, entries and groups without the project's scripts. All 24 lines match `output/2024.statement.csv` and `mappings/2024.expected-totals.csv`, in amounts and row counts:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −15,427,022,302.04 | 721 |
    | Expenses | 13,788,120,875.50 | 17,483 |
    | Operating surplus | −1,638,901,426.54 | 18,204 |
    | Net internal transfers | 1,638,901,426.13 | 391 |
    | Balance | −0.41 | 18,595 |

  - The 24 lines of expected classifications, the table by category and the reconciliation match too.
  - A scratch copy rebuilt `output/` for 2024, 2025 and 2026 byte for byte, with the old files in place and again from an empty folder.
  - All the files in the checksum list are unchanged.
- **Dropped rows, double counting, unexplained jumps:** no dropped rows and no large double counting.
  - All 18,585 City rows are in the output once, in order, with the City's labels and amounts. The other 10 rows are the journal lines. The workbook's 1,372 blank rows are the only ones skipped.
  - I looked for revenue that we count as outside money and that equals a City expense. It raised only follow-up 2.
  - I compared large labels with 2023 and 2025. The jump that needs a judgement is row 5218, which the page covers (see follow-up 1).
- **Mappings applied as approved:** yes. Nothing in `mappings/` or `scripts/` has changed since the approval commit (1fe7da4). Every rule matches the rows and dollars that it lists.
- **The page:**
  - Every disclosure that the brief lists is there.
  - The figures and row numbers match my own recomputation, and what it says about other years matches those years' files.
  - The quotes and figures from City documents are on the PDF pages cited. The reserve fund tables agree with the City's forecast, including the debt servicing lines that the 2025 page missed at first.
  - The links within the project work. The toronto.ca PDFs and the workbook links open, and the files are the same size as our copies.
- **Break tests:** 15 bad inputs, each in its own scratch copy, all stopped the script with nothing written. They cover dropped, repeated, swapped, relabelled and changed rows, wrong or missing rules, an unapproved rule, a changed debt split, and changed labels and totals. An untouched copy passes.
- **The Report:** its results agree with mine wherever I checked the same thing.
- **Not checked:**
  - the two `secure.toronto.ca` council links, which refuse automated checks (I used our printed copies). Someone should click them.
  - whether the 2024 workbook still matches the City's website
  - the PDF pages cited only in the mapping files

**Problems and follow-ups**

**1. The page leaves out its best evidence on row 5218, the $250.3M "Other Recoveries".** The page rests on the budget book and the nine-month variance report. The year-end report (`2024.Operating Variance Report Year Ended December 31.backgroundfile-257057.pdf`) shows the $250M leaving the corporate accounts. In thousands of dollars:

| Net budget | As approved | In the year-end report | Change |
|---|---:|---:|---:|
| Other Corporate Revenues | −589,794 (book, PDF p. 105) | −339,794 (PDF p. 13) | 250,000 exactly |
| Toronto Shelter and Support Services | 488,956 (detailed budget) | 241,178 (PDF p. 12) | −247,778 |

- The shelter division's revenue budget rises from 299,944 to 605,135 (PDF p. 16). That is 305,191, so other changes are mixed in.
- **INFERENCE:** during the year, the City moved the $250M from the corporate line to the shelter division. That explains why the nine-month report says that the division has this budget, although the approved budget doesn't show it there. The year-end report doesn't state the move, and I didn't find a document that does.
- The City's 2024 financial report also says that it recognized $262M from the federal Interim Housing Assistance Program in 2024, and $192M in 2023 (`2024.9515-2024-City-of-Toronto-Financial-Report.pdf`, PDF p. 77). That is what was received, not what was budgeted.
- This supports counting the row as federal support. It doesn't explain the other $300,000.
- *Suggested fix:* add the table and the financial report's figure to the page's evidence, with the inference marked. Cite the same pages in the source of rule C21.

**2. A small payment between City programs is counted on both sides.** Three revenue rows, $1,296,019 in all, are labelled "Cont From Current", which suggests money from the City's own operating budget. They are row 1911 (Customer Experience, $480,133) and rows 4518 and 4607 (Legal Services, $575,700 and $240,186).

- The Toronto Police Services Board has an expense of $575,000 labelled "Cont To Current" (row 14243). It is probably the other side of row 4518, though the amounts differ by $700.
- The surplus doesn't change. Revenues and expenses may each be about $0.6M to $1.3M too high.
- The page says that $32.1M of internal payments may remain, but doesn't include these rows in that figure. The 2025 and 2026 budgets have the Legal Services and Police rows too. The plans for those years noted them, but their pages don't.
- *Suggested fix:* one sentence under "Some internal payments may remain", on all three pages. The treatment stays the same.

**3. Places that still say 2024 hasn't been reviewed:** the page (at the top and under "Who has checked it"), `README.md` and `CLAUDE.md`.

**Questions for Henrik**

1. **Make follow-ups 1 to 3?** *Recommendation:* yes, in one short brief. The source of C21 is in a mapping file, so that change needs approval.
2. **Correct R13's reason to say that 2024 row 5214, and 2025 row 7079, are probably interest on late taxes?** This is the Report's question. *Recommendation:* yes, in the same brief. For 2024, the row is $45,297,000, and the budget book lists "Tax Penalty Revenue" of 45,272 thousand (PDF p. 109). It changes words only.
