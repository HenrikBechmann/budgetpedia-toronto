---
title: Build the 2023 normalized budget and its page
status: done
written: 2026-12-19
written_at: 6eb2718
depends_on: pbrief-004, approved 2026-12-19. Can run at the same time as cbrief-017, except for Part 4
---

# cbrief-018: Build the 2023 normalized budget and its page

## Brief

**Goal:** 2023 has the same files in `output/` as 2024 to 2026, and its own page for outside readers. No figure for another year changes.

**Inputs**
- `mappings/2023.*.csv`, all six approved files, and `mappings/label-pairs.2022-2023.csv`. Their reasons and sources are newer than the pbrief-004 Report.
- [pbrief-004](pbrief-004-plan-2023.md): the Approval section for the decisions and the newer evidence, then the Report. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2024-budget-restated.md`, as the model for the page
- `scripts/normalize_year.py`
- `notes/known-data-problems.md`
- The 2023 PDFs in `data/`, including the 61 for 2023 in `data/budget notes/`

**Approval:** Henrik approved the 2023 mappings on 2026-12-19, in the planner session, as recorded in pbrief-004. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2023 output

Run `.venv/bin/python scripts/normalize_year.py 2023`. It must match the three files that the planner worked out separately: `2023.expected-totals.csv`, `2023.expected-classification.csv` and `2023.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2023 page

Write `docs/2023-budget-restated.md`, following step 8 of the skill. Take the 2024 page's structure, not its wording: check every sentence against 2023. State both principles under "The idea behind it".

It must disclose all of these:

- **Expected COVID-19 support, $932.8M** (row 5794, C23). Put this near the top, with the result, because it is 44% of the operating surplus. Say what the surplus would be without it. The City's label says provincial, but the budget book says it was expected from both governments, and no document gives shares. Say that the City received $109.9M, and what covered the rest (year-end variance report, PDF p. 2). Say "expected", never "approved by the governments".
- **Debt interest is an estimate** of 41% (J04), from the City's 2023 report. Show what one point changes.
- **Capital recoveries,** $229.8M (C20), listed by the City as revenue. Show both totals without this change.
- **Three unexplained corporate amounts:** $24.8M (row 5759, C07), $7.5M (row 5756, C16) and $5.9M (row 5760, C22). We lower expenses with them. Show what changes if they are revenue. The tax levy in the same program ($6.8M, row 5761) stays revenue.
- **Shelter rentals,** $113.1M (row 10701, E12). We count them as outsourcing, with hotel rent. The label says only rentals.
- **General financial expenses,** $18.2M (E13), almost all the TTC's.
- **The Public Health recovery from the province,** $5.95M (row 16719). We follow the City's label and lower expenses. Give the other view.
- **Exhibition Place's "municipal" grant,** $969,110 (row 3630). The program's budget notes call it City funding, so the same money may be counted as revenue and as an expense. It stays revenue for now.
- **The provincial gas tax,** $91.6M (J05). This year the City's list of reserve draws confirms the whole row to the dollar, including the $878,400 of sick leave and police sick pay draws. Don't call it an inference.
- **Development charges,** $80.3M (C17). The reserve forecast matches every row except row 221, which is $0.8M less than the forecast's debt servicing draws. Another $0.3M is inside row 5754, and stays a transfer.
- **Planning Act money,** $2.2M (C19), including the $1.78M that the reserve forecast puts in the Land Acquisition fund.
- **The conservation authority,** $5.6M (C18), and the $74.16 difference.
- **Draws on reserves that name no source.** Row 5754 ($173.5M) equals six named funds. Rows 221, 223 and 224 ($134.7M together) are $21.1M less than the nine funds on the City's list, and no document found says why. List the restricted funds that no row names, with their operating draws, from the reserve forecast. The list and the forecast came with the proposed budget, so say that the approved amounts may differ.
- **Capital and reserves together.** In 2023, $343.7M of capital from current is labelled as a contribution to capital (row 218). From 2024 the City labels it as a contribution to a reserve fund. Tell the reader to add the two lines before comparing years.
- **Amounts whose purpose isn't known:** "Other Expenses" in outsourcing, the sundry items in all other revenue, and row 5725 ($135.6M of corporate salaries).
- **Negative labels among the expenses,** in one table, with the ones the files don't explain. Include row 15158, Income Credits, −$44.0M.
- **The "Contribution From Current" rows,** as on the other pages.
- **How the detailed budget differs from the budget book:** the special levies ($292.5M), and the Toronto Atmospheric Fund ($9.4M, rows 14473 to 14476), which the book leaves out.
- **Parking tags as a whole,** in a table like the other pages', from the City's 2023 briefing note 2 and the budget book. Say what can and can't be found in the detailed budget.
- **The City's 2023 labels.** The page quotes them as the City wrote them that year. They are spelled differently from the ones in 2024 to 2026.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2023 with other years line by line. The page may say where the years' methods or the City's labels differ.

**Sources:** link each PDF to the City's copy, and check that each link works. The number in a budget note's file name is the one in its address. The detailed budget's link must download the file, as on the other pages.

### 3. Pointers

Update the README (status, start here, and the sentence saying for which years the budget book's total is explained) and the status line in `CLAUDE.md`.

### 4. The skill

If cbrief-017 is still running, wait until its change to the skill is committed. Then add these to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style:

- The nine lessons under "What the skill should learn" in the pbrief-004 Report, with the changes below.
- **Lesson 3, the gas tax:** look first at the staff report's appendix of corporate reserve draws. In 2023 its figures equal the row to the dollar.
- **Step 3, debt:** add 2023's ratio (59% principal, 41% interest; 2023 report, PDF p. 73) to the list of years.
- **Step 1, missing documents:** a year's budget notes can be on the agenda page of another committee or meeting. In 2023 the reserve appendix, the reserve forecast and the parking tags note were on the Budget Committee's pages, not Council's. Try them before saying that a document doesn't exist.
- **Step 4, reserve draws:** a list of draws can include money that the approved file has already moved to the programs. In 2023, $14.1M listed for the corporate accounts isn't in the corporate rows, because the staff report moved it to the programs. Read the report's recommendations for such transfers.

Correct any sentence in the skill that 2023 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2023.normalized-budget.csv`, `2023.statement.csv`, `2023.reconciliation.csv` and `2023.by-category.csv`, with the same columns as 2024. Also the page, the README, `CLAUDE.md` and the skill.

**Checks**
- All 20,127 City rows are in the output once, with 10 journal rows after them.
- The published total is −1,036,817,808.94, and the balance is within $1 of zero.
- Revenues, expenses and net internal transfers match `2023.expected-totals.csv` to the cent.
- All 16 of the City's categories reconcile to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- The 2023 workbook is compared with the City's current download. pbrief-004 didn't do this.
- Every figure and quote on the page is checked by script, after the page is written, against `output/`, the workbook or the cited PDF page.
- The output files for 2024 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, and anything on Google Drive. The 2023 spreadsheet gets its own brief after this one is reviewed.
- Changes to any mapping. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`, which can't read the 2023 book's tables yet. Use the PDF.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(session "Cbrief 018", Claude Opus 5.5, 2026-12-19)_

**In short:** everything in the brief is done, and every check passed. 2023 has the same four output files as 2024 to 2026, and its own page. No mapping, expected file or other year's figure changed. Nobody has reviewed it yet.

- **Built:**
  - **Output:** `output/2023.normalized-budget.csv`, `2023.statement.csv`, `2023.reconciliation.csv` and `2023.by-category.csv`, with the same columns as 2024.
  - **Page:** `docs/2023-budget-restated.md`, with everything the brief lists.
  - **Pointers:** `README.md` (status, start here, using the figures) and the status line in `CLAUDE.md`.
  - **Skill:** the nine lessons, the brief's four changes, and corrections to sentences that 2023 shows to be wrong or incomplete. These are the years covered, the gas tax comparison, the special levies, and the labels of the unexplained corporate rows.

### Checks: the output

| Check | Result |
|---|---|
| `normalize_year.py 2023` | Exit 0. It matches the expected totals, the expected classification and the added labels |
| Rows | All 20,127 City rows, once, then 10 journal rows. `ai-scripts/check_rows.py 2023` matched `working/` and `output/` to the workbook |
| Published total | −1,036,817,808.94. After the entries, −0.03 |
| Statement | Revenues 15,009,835,734.93 (810 rows), expenses 12,886,607,251.91 (18,877), surplus 2,123,228,483.02. Net internal transfers 2,123,228,482.99 (450). All match `2023.expected-totals.csv` to the cent |
| Entries | J01 to J03 add 999,369,969.32, 12,004,002.04 and 25,443,837.55. Each program then comes to 0.00. J04 and J05 net to 0.00. The other programs together come to −0.03 |
| Internal charges | 319,734,333.75 charged and the same recovered |
| Offsets | 732,710,506.95 moves from revenue to lower expenses, and 156,987,240.16 from expenses to lower revenue. Whole rows move, so the surplus doesn't change |
| Groups | Every revenue and expense row has one group, and no transfer has any |
| Categories | All 16 reconcile to the cent |
| `compare_rules.py 2023 2024 --pairs …` | No problems |
| Workbook against the City's current download | Identical (sha256 `cbf8a9cd…14e1`). The City's copy is dated 2023-04-04 |
| A second run | Identical files |
| Other years | All 12 output files for 2024 to 2026 unchanged |
| Source files | All 146 match `data/MANIFEST.sha256` |

### Checks: against the budget book

Thousands of dollars. All of these match to the nearest thousand.

| What | Amounts | PDF page |
|---|---|---:|
| Total | 16,467,962 = 16,166,079 + 292,483 of special levies + 9,400 for the Toronto Atmospheric Fund | 106, 99 |
| Surpluses | Water 999,370; Solid Waste 12,004; Parking 25,444 | 99 |
| Capital from current | 344,720 gross, 150,000 revenue, 194,720 net. The gross is rows 217 and 218 together | 99, 101, 103 |
| Debt charges and technology upkeep, net | 725,483 (704,186 + 21,297) | 99 |
| Capital & Corporate Financing | Gross 1,204,853; revenue 284,650 | 101, 103 |
| Non-Program Expenditures | Gross 673,065; revenue 220,675 | 101, 103 |
| Non-Program Revenues | Gross 316,193; revenue 2,728,115 | 101, 103 |
| Categories, without the rate programs, the levies and the Atmospheric Fund | Every line of the table | 106 |

**Lines that differ inside programs whose totals match.** The page covers the first three.
- **Debt charges:** the book has 838,836, and row 220 is 833,246. The other 5.6 million is probably in row 219.
- **Land transfer tax:** the book is 3.7 million higher than the row.
- **Tax write-offs:** 31.3 million in the rows, 30.5 million in the book.
- **Row 5786, `Interest Income`:** $25 thousand more than the book's Tax Penalty Revenue, as in 2024 to 2026.

### Checks: the page

- **Figures:** a script works the figures out again from `output/` and the workbook, and compares them with the finished page. All 299 statements passed.
- **PDF figures:** a second script looked for 99 of them on their cited pages, and found 98. The other was a wrong citation, below. I worked out the reserve fund table again from the forecast.
- **Quotes and labels:** every quote is on its cited PDF page, and every label quoted as the City's is in the file.
- **Numbers no script tested:** it lists them. They are mostly page numbers, headings and the PDF figures above. I read them by eye.
- **Mistakes this caught, now fixed:**
  - capital from current, where the page's parts didn't add up to the net because row 217 was left out
  - two wrong page citations: debt interest paid, and the development charge draws for debt
  - a claim that no note explains the Legal Services part of the parking tags table. The 2024 note does
- **Links:** all open, except the page for agenda item 2023.MPB4.1. `secure.toronto.ca` refuses scripts (error 403), so someone should click it.

### Findings for the planner

I changed no mapping, and none looks wrong.

1. **Corporate contributions.** The City's list (Appendix 3) has exactly $1,000,000 more going into reserves than rows 217, 219 and 5719 together. The likeliest reading is that its $1,994,000 for the police is in row 5719. It changes no figure.
2. **Row 5796, `Sundry Revenue`, $41.4M.** The files don't say what it is. The budget book's casino revenue line is a lead, and the page says so. It stays revenue.
3. **`CLAUDE.md`, Known problems, is out of date.** It says that the special levies explain the total for 2024 to 2026 and that the other years haven't been checked. 2023 is now explained too, by the levies and the Atmospheric Fund. `notes/known-data-problems.md` already says so. The brief covers only the status line, so I left it.

**Decisions needed from Henrik:** none.

**What the brief got wrong:** nothing that changes a result.

**Departure:** the conversation was summarized when it grew too long, partway through checking the page. I ran the page checks again afterwards, on the finished page.

### What the skill should learn

These came up while writing the page. They aren't in the skill yet, because the brief limits what to add.

- **Step 4:** compare the City's list of corporate *contributions* to reserves with the file too, not only its draws.
- **Step 6:** when the book shows gross, revenue and net for a line, rebuild all three. A net that doesn't follow from the rows shows that a row is missing from the explanation.
- **Step 8:** when a note leaves something open, read the next year's note on the same subject. It may say what the earlier one covered.
- **Step 8:** check a PDF figure on the exact page cited, not just somewhere in the document. Two figures here were right and their page numbers were wrong.
- **Step 8:** after a long session is summarized, run the page checks again on the finished page. Don't rely on the earlier result.

### Model and usage

Claude Opus 5.5 (`claude-opus-5-5`), from `ai-scripts/session_usage.py this`. No `/usage` percentage was taken.

| Reading | Replies | New input | Cache written | Cache read | Output | Working time |
|---|---:|---:|---:|---:|---:|---:|
| Start, after reading the brief | 4 | 471 | 67,577 | 171,339 | 2,408 | 0 min |
| End | 43 | 6,234 | 1,026,891 | 3,945,769 | 104,989 | 28 min |

The last reading leaves out this Report's final edits, the commit and the message to the planner.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound, and everything in the brief was done. The 2023 figures match the City's file to the cent, and the mappings were applied as approved. I found no wrong figure, quote or citation on the page. There are four follow-ups: one more pair of rows to disclose, two pieces of better evidence, and wording that is out of date. None changes a figure in `output/`. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2023 workbook with my own code and applied the rules, entries and groups without the project's scripts. All 25 lines match `output/2023.statement.csv` and `mappings/2023.expected-totals.csv`, in amounts and row counts:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −15,009,835,734.93 | 810 |
    | Expenses | 12,886,607,251.91 | 18,877 |
    | Operating surplus | −2,123,228,483.02 | 19,687 |
    | Net internal transfers | 2,123,228,482.99 | 450 |
    | Balance | −0.03 | 20,137 |

  - The 24 lines of expected classifications, the groups and all 16 categories match too.
  - A scratch copy rebuilt `output/` for 2023 to 2026 byte for byte. 2023 and 2024 also came out the same from an empty folder.
  - All 146 files in the checksum list are unchanged.
- **Dropped rows, double counting, unexplained jumps:** no dropped rows and no large double counting.
  - All 20,127 City rows are in the output once, in order, with the City's labels and amounts. The other 10 rows are the journal lines. The workbook has no blank rows.
  - I looked for revenue that we count as outside money and that equals a City expense. It raised only follow-up 1.
  - I compared large labels with 2022 and 2024. I found no jump that needs a note the page lacks.
- **Mappings applied as approved:** yes. The 2023 mappings haven't changed since the approval commit (4f49a7a), and cbrief-018 didn't touch `scripts/`. All 24 classification rules match the rows and dollars that they list.
- **The page:**
  - Every disclosure that the brief lists is there.
  - The figures and row numbers that I compared match my own recomputation, and what it says about other years matches those years' files.
  - The quotes and figures from City documents are on the PDF pages cited. The reserve fund table agrees with my own sums from the City's forecast.
  - The 17 toronto.ca PDFs and the 4 workbook links open.
- **The skill:** the nine lessons and the brief's four changes are there.
- **Break tests:** 13 bad inputs, each in its own scratch copy, all stopped the script with nothing written. They cover dropped, repeated, swapped, relabelled and changed rows, wrong, missing or unapproved rules, a changed debt split, and changed labels and totals. An untouched copy passes.
- **The Report:** its results agree with mine wherever I checked the same thing.
- **Not checked:**
  - the `secure.toronto.ca` link for agenda item 2023.MPB4.1, which refuses automated checks (I used our printed copy). Someone should click it.
  - whether the 2023 workbook still matches the City's website, and whether the linked PDFs are the same size as our copies
  - the PDF pages cited only in the mapping files

**Problems and follow-ups**

**1. Exhibition Place has a second, larger pair of matching rows, and the page mentions only the smaller one.** The page says that the $969,110 "municipal" grant (row 3630) equals an expense in the same program (row 3616), so it may be counted twice. These two rows, both in the service "Exhibition Place Asset Management", match in the same way:

| Row | City's label | Amount |
|---|---|---:|
| 3625 | Revenue, `Sundry Revenue` | −3,773,111 |
| 3597 | Expense, `Miscellaneous` | 3,773,111 |

- The same two labels match exactly in 2022 (3,801,300), 2024 (3,575,943) and 2025 (3,662,811). In 2026 they don't. The 2024 plan (pbrief-003) listed the 2024 pair, but the 2024 page doesn't mention it.
- **INFERENCE:** the two rows are linked, because the amount changes each year and still matches. The files don't say what it is. It could be one part of the City paying another, or outside money that is passed on. So this is weaker evidence than for the grant, which the program's notes call City funding.
- The surplus doesn't change. If the money is internal, revenues and expenses are each $3.8M too high.
- *Suggested fix:* one sentence beside the $969,110 paragraph, with the inference marked. Leave the treatment as it is, and decide it with the grant, for all years together. The 2024 and 2025 pages mention neither pair, so add both there at the same time. The 2026 page could add the $969,110 one, which is still there (rows 3658 and 3664).

**2. The page leaves out its best support for the debt estimate.** It gives what the City paid in 2023, $421M of interest, which is a 44.6% share against our 41%. The approved reason for J04 adds that $80M of that interest is Toronto Community Housing's, and that the City's own is $333M, close to our $341.6M. The financial report confirms it (`2023.95d9-2023-City-of-Toronto-Financial-Report.pdf`, PDF p. 83). Without this, a reader sees a gap that is mostly explained.
- *Suggested fix:* add one sentence under the evidence table in change 2.

**3. The budget book says something about the Atmospheric Fund that the page only infers.** The page says "The book's tables don't have it." In its agency section, the book has the note "*Budget figures don't include Toronto Atmospheric Fund" (PDF p. 134).
- *Suggested fix:* quote and cite it where the page explains the $9.4M.

**4. Wording that is out of date, and small points.**
- **Places that still say 2023 hasn't been reviewed:** the page (at the top and under "Who has checked it"), `README.md` and `CLAUDE.md`.
- **`CLAUDE.md`, Known problems:** it says that the levies explain 2024 to 2026 and that the other years haven't been checked. 2023 is explained too, by the levies and the Atmospheric Fund. This is the Report's finding 3. The status line also says that the skill was tested only on 2025.
- **Land transfer tax (optional).** The page says that we can't place the $3.7M between the row and the book. One lead: the row is 944,020,547.41 in both 2022 and 2023, and the book has 947,691 thousand for both years (2023 book, PDF p. 103). So the gap was already there in 2022.
- **Planning Act row 5753, $150,000.05 (optional).** It is the one Planning Act row, besides row 2990, with no matching draw in the City's forecast. But the same program has an expense of $150,000 labelled "Section 37/45 Payments To 3rd Parties" (row 5747). **INFERENCE:** it is Planning Act money passed on to someone outside, which supports counting it as outside revenue.
- **D02's reason (mapping wording, needs approval).** It says that the rule includes 22 negative rows, −44,270,002.16 in all. It has 21, −44,270,001.93. The other is row 14444, −0.23, which rule C02 catches. The page has it right.

**Questions for Henrik**

1. **Make follow-ups 1 to 4?** *Recommendation:* yes, in one short brief, before the 2023 spreadsheet is built, because its notes will repeat the page's. It includes the 2024 to 2026 pages for follow-up 1, and D02's wording, which needs your approval.
2. **How should the two Exhibition Place pairs be treated?** *Recommendation:* keep both as they are and disclose them. Decide for all years together, as you already chose for the grant.
