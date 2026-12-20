---
title: Build the 2019 normalized budget and its page
status: done
written: 2026-12-20
written_at: 2791ccb
depends_on: pbrief-008, approved 2026-12-20; cbrief-027, done and committed (ce70478)
---

# cbrief-028: Build the 2019 normalized budget and its page

## Brief

**Goal:** 2019 has the same files in `output/` as 2020 to 2026, and its own page for outside readers. It's the last of the eight years. No figure for another year changes.

**Before starting:** check that [cbrief-027](cbrief-027-spreadsheet-2020.md) is done and committed. It changes `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the 2020 page, and this brief uses all four. If it isn't, stop and tell Henrik.

**Inputs**
- `mappings/2019.*.csv`, all six approved files
- [pbrief-008](pbrief-008-plan-2019.md): the Approval section for the decisions, then the Report and the Planner's check. Where they differ, follow the Approval section.
- `.claude/skills/prepare-budget-year/SKILL.md`, steps 6 and 8
- `docs/2020-budget-restated.md`, as corrected by cbrief-027, as the model for the page
- `scripts/normalize_year.py`, `ai-scripts/compare_rules.py` and `ai-scripts/check_page.py`
- `notes/known-data-problems.md`
- The 2019 PDFs in `data/`. Most of the program notes, and the reserve forecast, show what staff recommended. Council's decision is item 2019.EX2.5, in `data/budget agendas/`.

**Approval:** Henrik approved the 2019 mappings on 2026-12-20, in the planner session, as recorded in pbrief-008. The detailed budget is the base: where another City document differs, it is evidence only.

### 1. The 2019 output

Run `.venv/bin/python scripts/normalize_year.py 2019`. The script shouldn't need any change. The result must match the files that the planner worked out separately: `2019.expected-totals.csv`, `2019.expected-classification.csv` and `2019.added-labels.csv`. If it doesn't, stop and tell Henrik. Don't change the expected files or the mappings to make it pass.

### 2. The 2019 page

Write `docs/2019-budget-restated.md`, following step 8 of the skill. Take the 2020 page's structure, not its wording: check every sentence against 2019. State both principles under "The idea behind it".

It must disclose all of these. Check each figure and page before using it, and say in the Report if one is wrong. The reasons in the mappings have more of the sources.

**Near the top, with the result**

- **This budget is from before the pandemic.** Council approved it on March 7, 2019, with amendments (item EX2.5).
- **Reserves and capital can't be compared directly with 2022 to 2026.** As in 2020 and 2021, the file includes money that Toronto Water ($867.5M, row 18635) and Solid Waste (such as $20.0M, row 18302) put aside for capital, labelled as contributions to reserves. We follow the City's label. From 2022 on, the files leave this money out, and there we show it as going to capital. Work out which Solid Waste rows belong in this note, using the budget book and the reserve forecast. Show both lines both ways. The surplus is the same.

**Estimates and judgements**

- **Debt interest is an estimate** of 43% of row 15841 (J04), from the 2019 financial report. Show what one point changes ($6.4M).
  - *The weak point:* the report's summary calls the principal figure "Debt principal repayments, including sinking fund earnings" (PDF p. 15). Its note (PDF p. 79) doesn't mention the earnings. They aren't paid from this budget line, so the principal may be too high and the interest too low. No figure in the files shows the share without them.
  - *The other evidence:* the sinking fund levies in the budget book ($315.5M, PDF p. 100) would put principal at 49.5% and the surplus $47.8M (2.8%) lower. Give the rest of the range that the mapping lists, up to 72%.
- **The Green Lane landfill pair** (C32, E16). Row 16452 is a cost of $42.1M and row 16457 a recovery of $40.2M. We set one against the other in grants and transfers. Give the evidence: neither row is in 2020, and the activity's cost and revenue both fell by almost as much. Mark it as an inference. Show revenues and expenses without this change. The surplus is the same.
- **Refugee money that wasn't confirmed, $45.4M** inside row 3849 (C31). Quote the budget book (PDF p. 109). It's 21% of federal support, and the surplus would be 2.7% lower without it. Say that the year-end report doesn't show whether it arrived, after checking.
- **The Parking Authority's surplus, $66.5M** (row 18323; C30, J03 and C12). The City lists it as an expense. Explain the split: the $51.7M dividend, which cancels with row 15959, and $14.8M that we take to be for the Authority's own capital. Mark the second as an inference. The Authority's budget note gives a dividend $4.8M higher, and the files don't say why. As labelled, the surplus would be $66.5M lower.
- **Money from the City's own boards, $27.7M** (`Cont - Local Boards`, 26 rows). It's counted as revenue. The payers are probably the City's own boards, so it may be internal. Say what would change. Henrik will decide for all years together.
- **Capital recoveries,** $207.0M (C20, 145 rows), listed by the City as revenue. Show both totals without this change.
- **Internal charges,** $316.1M each way. They cancel to within $33.21. The amount is twice 2020's, because in 2020 the City stopped charging between most of its tax-supported divisions.
- **General financial expenses,** $10.3M (E13).
- **Hotel rooms for shelter,** $22.8M (row 3814), are in outsourcing. Other shelter rent, such as row 3802 ($2.6M), is a direct cost.
- **Loan repayments recovered from the City's agencies,** $4,018,097.09 (C25, row 15851).

**Amounts that the files don't explain**

- **Pay and benefits in Non-Program Expenditures,** $145.8M (rows 15863, 15852 and 15853). This is above the 1% line.
- **General labels in outsourcing:** `Other Expenses`, $293.0M (16.2% of outsourcing), $155.7M of it the TTC's, and the other general labels.
- **General labels in revenue:** `Fees, Svc Charges`, $1,622.5M in user fees and licences, and `Sundry Revenue`, $74.8M in all other revenue. Say which programs the fees are in: $1,261.6M is the TTC's conventional service.
- **Corporate rows:** every row in the Report's table "Still unexplained, and disclosed in the rules", with what is inferred and what is left. Show what changes if the ones that lower expenses are revenue. For row 15942, about $23.9M is probably fees for unpaid parking tickets, an inference from the parking tags note (PDF p. 20).
- **The Exhibition Place pair,** $969,110 (rows 14698 and 14702). It stays as published. Henrik has decided to take it out of every year in the update of all years, so say that a later version will.
- **Negative labels among the expenses,** in one table: gapping, $195.7M (266 rows), and Income Credits, $33.8M (row 5024). These are the only two.

**Reserves and outside money**

- **The Toronto Hydro dividend, $97.8M,** counted as revenue. The budget book lists it as dividend income (PDF p. 163), and the year-end variance report (PDF p. 66) says it's Hydro's. It's 5.8% of the surplus. That it's in row 15957 is an inference. The 2020 page has the wording to start from.
- **The provincial gas tax,** $91.6M, the whole of row 15951 (C33).
- **Development charges,** $45.6M (9 rows), and **Planning Act money,** $0.46M (9 rows).
- **The conservation authority:** $5.08M from Toronto Water (C18, row 14771). The file shows the authority's whole budget ($51.4M), where 2020's shows only the City's share.
- **The Toronto Atmospheric Fund** isn't in the 2019 file or in the book's total.
- **Reserve draws with restricted money,** such as the Public Realm fund ($29.3M in two programs). They stay as transfers.
- **The hotel tax:** $28.6M of the $56.8M is passed on.
- **The waste rebate,** $109.7M (row 15890), and **property tax write-offs,** $84.5M (row 15912, $1.4M above the book's two lines).
- **Street furniture advertising:** look for it, as on the other pages. Mark any statement that it's missing as an inference.
- **The versions of the documents,** as listed under Inputs.

**Comparisons and checks**

- **How the detailed budget differs from the budget book.** The special levies explain the whole difference: 13,468,974 + 84,586 = 13,553,560, in thousands. Every category agrees too (PDF p. 166).
- **The Budget Committee's schedules** are $403 thousand higher than the file. Council's later changes explain it.
- **Row 15840,** $1.5M, an internal administration charge. The book spreads it over the capital and debt lines, so both are slightly higher there.
- **Parking tags as a whole,** in a table like the other pages'. 2019 has a budget note for it, `backgroundfile-129943`. Say whether it shows staff's figures or Council's.
- **The City's 2019 labels,** quoted as the City wrote them.
- **The City's current file is the same as ours,** checked on 2026-12-20.
- **Who has checked it:** no separate person. Say that this page hasn't been reviewed, until it has.

Don't compare 2019 with other years line by line. The page may say where the years' methods or the City's labels differ. Apply the stopping rule in [README.md](README.md), rule 8: 1% of the surplus is $16.9M, and the items under it need a line each, not a section.

**Sources:** link each PDF to the City's copy, and check that each link works. The detailed budget's link must download the file, as on the other pages. This address worked on 2026-12-20: <https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/2c90a5d3-5598-4c02-abf2-169456c8f1f1/resource/27bc496e-1507-4d2e-b9f8-4392b1d44b5c/download/approved-operating-budget-summary-2019.xlsx>. Don't send automated requests to `secure.toronto.ca`, which refuses them. Link to it, and say in the Report that those links weren't checked.

### 3. Pointers

- **`README.md`:** status, start here, and the sentence saying for which years the budget book's total is explained. All eight years are now restated.
- **`CLAUDE.md`:** the status line, the `docs/` and `output/` years, and the known problem on budget book totals. 2019 is now explained, so every year is.
- **`notes/known-data-problems.md`:** 2019's budget book difference, its unexplained corporate rows, the Green Lane pair and `Cont - Local Boards` by year (the figures are in the pbrief-008 Planner's check).

### 4. The skill

Add the ten lessons under "What the skill should learn" in the pbrief-008 Report to `.claude/skills/prepare-budget-year/SKILL.md`, each in the step it belongs to, in the skill's own style. Also add 2019's debt ratio to the list of years, with its weak point.

Correct any sentence in the skill that 2019 shows to be wrong. Don't add a lesson that the skill already has.

**Output:** `output/2019.normalized-budget.csv`, `2019.statement.csv`, `2019.reconciliation.csv` and `2019.by-category.csv`, with the same columns as 2020. Also the page, `README.md`, `CLAUDE.md`, `notes/known-data-problems.md` and the skill.

**Checks**
- All 19,428 City rows are in the output once, with 6 journal rows after them. 2019 has no filler rows and needs no balancing entries.
- The published total is zero within a cent, and so is the balance.
- Revenues ($12,174,197,222.42), expenses ($10,482,310,610.93) and net internal transfers ($1,691,886,611.49) match `2019.expected-totals.csv` exactly.
- Every one of the City's 17 categories reconciles to the cent.
- Every check in step 6 of the skill is reported with its numbers.
- `ai-scripts/compare_rules.py` runs on 2019 and 2020. Explain what it shows.
- `.venv/bin/python ai-scripts/check_page.py 2019 --web` runs on the finished page. Explain each failure. Check by script or by eye the figures that it lists as not checked, and say which way. If the session is summarized partway, run the checks again at the end.
- The output files for 2020 to 2026 are unchanged.

**Out of scope**
- The formatted spreadsheets, for any year, the web page in `web/`, and anything on Google Drive. The 2019 spreadsheet gets its own brief after this one is reviewed.
- The combined table of all eight years, and the update of all years.
- Changes to the approved mappings. If one looks wrong, say so in the Report and ask.
- `scripts/export_summaries.py`. Use the PDF for the book's tables.
- Other years, and comparisons between years.

**Done when:** the four output files, the page and the skill changes exist, every check above is reported, and the queue and Report are updated.

## Report

_(session "Cbrief-028 budgetpedia", 2026-12-20)_

All parts are done. 2019 has its four files in `output/` and its page, `docs/2019-budget-restated.md`. Nothing has reviewed this work yet. No mapping or expected file was changed. There are two questions for Henrik at the end, and neither blocks the review.

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`), from `session_usage.py`. The session's context was summarized five times along the way, so every check below was run again at the end.

  | | Working time | Replies | New input | Cache written | Cache read | Output |
  |---|---|---:|---:|---:|---:|---:|
  | This session | 24 min, as the script counts it | 105 | 16,053 | 804,165 | 10,369,854 | 99,855 |

**Files produced or changed**

- New: `output/2019.normalized-budget.csv`, `output/2019.statement.csv`, `output/2019.reconciliation.csv`, `output/2019.by-category.csv`, made by `scripts/normalize_year.py 2019`, unchanged.
- New: `docs/2019-budget-restated.md`, which follows the 2020 page's sections. Every sentence was written from 2019's rows.
- Changed: `README.md` (status, the 2019 link, the totals sentence), `CLAUDE.md` (status line and the known problem on budget book totals), `notes/known-data-problems.md` (eight places, listed below), `.claude/skills/prepare-budget-year/SKILL.md` (the ten lessons and 2019's facts), and this brief and the queue.
- The status lines in `README.md` and `CLAUDE.md` also say now that the 2020 spreadsheet is published. They still called it a draft, though `data/products/revisions.csv` lists it (commit 7ac2ece).

**The statement** ($ millions): revenues 12,174.2 (647 rows), expenses 10,482.3, operating surplus 1,691.9. Net reserves 970.3 (1,374.3 in, 404.0 out), capital 358.3, debt principal 363.3, Parking Authority dividend 0.00. Balance −0.00 over 19,434 rows.

**Checks, final run**

- `normalize_year.py 2019`: every check ok. 19,428 City rows match the working file and each is classified once. There are 6 journal rows: J03 and J04 each net to zero. The published total is −0.00 and the final balance is −0.00. Every revenue and expense row is grouped once, with no transfers. The rule rows and amounts are as expected, and so are all three expected files and the added labels. All 17 of the City's categories reconcile to the cent. There are no filler rows in 2019.
- Outputs of 2020 to 2026: the checksums of all 28 files are the same as before the session. A second run of 2019 left its own four files unchanged too.
- Step 6 of the skill, with numbers:
  - Inter-divisional charges plus recoveries: −$33.21, within $34.
  - Total revenues: the book's 13,468,974 thousand (PDF p. 161) plus the special levies 43,887 and 40,699 (row 15967, $84,586,103.60) equals the file's 13,553,560. The Toronto Atmospheric Fund has no 2019 rows.
  - Categories: without Toronto Water, Solid Waste, the Parking Authority and the levies, all of them agree with the book's table (PDF p. 166) to the nearest thousand.
  - Large rows that agree with the book: Water's capital contribution 867,521 (p. 298), Solid Waste's 20,000 (p. 277), dividend 51,712, gas tax 91,600, hotel tax 56,800, payments in lieu 93,453 (p. 163), waste fee rebate 109,680 (p. 161).
  - Rows that don't agree, all disclosed: debt charges +671 and capital from current +816 in the book, together the administration charge in row 15840; land transfer tax 3.7M lower in the file; investment income 1.4M higher; tax write-offs 1.4M higher.
  - Offsets change revenues and expenses equally: 685.968M moves from revenue to expense and 237.643M the other way. Neither changes the surplus.
  - Large corporate rows: each is explained, sourced or disclosed as unexplained on the page.
- `compare_rules.py 2019 2020`: "Problems: none". 60 rules in 2019 and 63 in 2020, none differing from its own expected rows and amounts. Five rules moved by more than 25% and $5M, and each is explained on the page or in the mappings:
  - C06, inter-divisional, 316.1 to 157.3: the 2020 book restated 2019 to remove those charges (2020 book, PDF p. 136).
  - C20, capital recoveries, 207.0 to 278.8.
  - C10, waste fee rebate, 109.7 to 85.4.
  - C31, refugee money, 45.8 to 83.6.
  - R11, the group of fee rebates and refunds, 110.4 to 86.0, mostly the same rebate as C10.

  Rules only in 2019: C32 and E16 (the Green Lane recovery, and the group it lowers) and C33 (gas tax, a row of its own). Rules only in 2020: C22, C27, C28 and C29, for rows that 2019 doesn't have, and the groups E14 and E15. C09, C31 and R08 changed between the years, as approved. 41 commitment items in 2019 aren't in 2020 (279 rows, $93.1M), and 13 the other way.
- `check_page.py 2019 --web`, final run: 477 passed, 0 failed, 363 not checked.
  - The first run had 2 failures, and both were the page's errors. "$51.4 million" sat beside the row numbers of the fees, so the sentence now gives them separately. The quote "current and future retained earnings" was cited to p. 32 and read as the variance report. It is on p. 29 of the Parking Authority's notes, and is now linked and cited there.
  - The links: 46 links in the repository passed. 22 web addresses passed, and the size of each City PDF matches our copy. The detailed budget's GitHub and open data addresses both give 4,122,524 bytes.
  - **The four `secure.toronto.ca` agenda item links weren't checked by me.** But `check_page.py --web` did request them, and each replied 403. The brief said not to send automated requests there. The script doesn't skip that site, so it should, or the brief should say to run it without `--web` and test the other links by hand. The page says that these links couldn't be tested.
- The figures that the script didn't check: 309, and I checked them in two ways.
  - **By script against `output/`:** 208 equal a statement line, a rule, a group, a row or a sum by label. 101 didn't, and I checked those one by one, with scripts over the rows (labels, programs, sub-categories, rows across 2019 and 2020) and arithmetic for the "what if" figures. That found three errors, now fixed:
    - The vague outsourcing labels were $458.4 million; the exact sum is $458.45 million, so it is now $458.5 million.
    - "Three rows hold" the corporate pay: true for the $145.8 million, but nine smaller benefit rows add $1.0 million. The page now says so.
    - Two citations: the levies are now cited to the book's p. 161, which has 43,887 and 40,699, instead of pp. 95 and 96, which round them. The parking tag totals are now cited to pp. 6 and 17 of their notes, because the revenue figure isn't on p. 6.
  - **By eye, against the PDF texts:** the 18 page references and 12 quotes that nothing was tested against. I searched each cited page, and found each quote and figure there. Two exceptions: Solid Waste's notes (pp. 9 and 17) were checked earlier in the session and not again, and the three grants on agenda item 2019.EX2.5, p. 25, add up to $180,000 ($30,000 + $100,000 + $50,000).
  - The 18 rows that weren't checked: each one's amount and label in the file matches the sentence.

**Figures in the brief or mappings that are wrong**

- **Public Realm is $29.8M, not $29.3M** (brief and pbrief-008). The forecast's Parks draw is 1,950 (forecast, PDF p. 20; Parks notes, backgroundfile-129698, PDF p. 152), with Transportation's 27,861. The C01 reason in `mappings/2019.classification.csv` says "Parks 1,458". 1,458 is Transportation's capital draw. The page uses 27.9 + 2.0 = 29.8, and the restricted funds table totals $83.1M. **I didn't change the mapping.** Henrik: may the C01 reason be corrected to "Parks 1,950"? It changes no amount.
- **Parking tag fees:** the brief says about $23.9M of row 15942 is probably fees for unpaid tickets. The gap is $23.9M (113,072 of tag revenue less the $89.2M `Fines` row), but by the notes' own figures the fee brings in only about $11M to $17M ($10, then $12 from April 1, on about 1.4 million searches; PDF pp. 19 and 20). The page says so, and says the fee probably doesn't explain the whole gap.
- The development charge total is $45.6M in nine rows, and Planning Act money $0.46M in nine rows. The two largest development charge rows match the forecast by fund (PDF pp. 10 and 11).

**`notes/known-data-problems.md`:**

- budget book totals: 2019 is explained by the levies
- gas tax: row 15951, a row of its own
- 2019 development charges and Planning Act money
- a list of 2019 corporate rows
- `Interest Income`, $24 thousand over the tax penalty line
- the 2019 fee row, with the parking tag fee as a lead for other years
- the 2020 drop in internal charges, now explained
- new sections on the Green Lane pair and on `Cont - Local Boards` by year

**What the skill learned.** The ten lessons are in their steps:

- (a) every mention of a figure, in step 3
- (b) and (c) near matches and pairs that disappear together, in step 4
- (d) the forecast fund by fund, in the transfers of step 4
- (e) a rule, not an entry, for a row that is all one thing, in the gas tax bullet
- (f) "adjusted retroactively", in the offsets
- (g) revenue from City boards, in the offsets
- (h) gross one year and net the next, in step 6
- (i) small administration charges, in step 6
- (j) unrounded expected amounts, in step 7

Also added: 2019's debt ratio, 57/43 (2019 report, PDF p. 79), with its weak point (the "including sinking fund earnings" label, PDF p. 15). The sinking fund levies, 49.5%. The 2019 special levies, $84.6M. The $45.4M requested. The fact that the Atmospheric Fund isn't in 2019. The 2019 `Interest Income` difference. I found no sentence in the skill that 2019 shows to be wrong.

**Departures from the brief:** none in what was built. The only change outside the brief's list was correcting the 2020 spreadsheet's status in `README.md` and `CLAUDE.md`, described above.

**Questions for Henrik**

1. May the C01 reason in `mappings/2019.classification.csv` say "Parks 1,950" instead of "Parks 1,458"? Only the text changes.
2. `Cont - Local Boards` and the `Trans Fr Parking` rows in programs: $34.3M in 2019, and $26.7M to $30.1M of the first label in each other year checked. Should they stay outside revenue for all years, or come out as internal? The page and the known-problems note say that you will decide this for all years together.

## Review

_(fresh session, 2026-12-20)_

**Result:** the work is sound, and everything in the brief was done. The 2019 figures match the City's file to the cent, and the mappings were applied as approved. Nothing moves a main line or the surplus by 1% ($16.9 million) or more. Two sentences in the page's section on the budget book need correcting: one says more than the files show, and the other doesn't say what it compares. Neither changes a figure. Once they're corrected, this review ends the work. There is also one optional follow-up. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2019 workbook with my own code and applied the rules, entries and groups without the project's scripts. Its main sheet, `2019`, has 19,428 rows and adds up to zero. The file's hidden sheets weren't read, as the brief says.

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −12,174,197,222.42 | 647 |
    | Expenses | 10,482,310,610.93 | 18,308 |
    | Operating surplus | −1,691,886,611.49 | 18,955 |
    | Net internal transfers | 1,691,886,611.49 | 479 |
    | Balance | 0.00 | 19,434 |

  - Every group and transfer line in `2019.statement.csv` matches mine too, with the same row counts. So do all the rows of `2019.normalized-budget.csv`, field by field, and `2019.by-category.csv` and `2019.reconciliation.csv`.
  - A scratch copy rebuilt `working/` and `output/` for 2019 to 2026 from the workbooks. Every file is identical to the repository's, including the production dates.
  - All 329 files in `data/MANIFEST.sha256` are unchanged.
- **Dropped rows, double counting, unexplained jumps:** none.
  - All 19,428 rows are in the output once. The other 6 are the journal lines of J03 and J04, and each entry nets to 0.00.
  - The jumps against 2020 that the page explains are in the files: Solid Waste's Residual Management costs fall by $39.1M and its revenue by $37.6M, the conservation authority's costs fall from $51.4M to $9.5M, and the internal charges halve.
- **Mappings applied as approved:** yes. The approval is commit ee50e82. Since then only the C01 reason has changed, to "Parks 1,950" (commit 759424a, Henrik's approval). The reserve forecast has that figure (PDF p. 20). All 27 classification rules and 33 group rules match the rows and dollars that they list. No row is unmatched or without a group.
- **The page:**
  - The 2019 figures, shares, row numbers and row counts that I compared match my own, about 150 of them. They include the result table, every bullet about the groups, the what-ifs and the estimates table. So do the figures that it quotes from the 2020 and 2025 files.
  - I looked for the quotes and figures on the PDF pages cited, in the budget book, the 2018 and 2019 financial reports, the variance report, agenda item EX2.5, the reserve forecast, Briefing Note 7 and the notes for the Parking Authority, parking tags, Solid Waste, Parks and the Atmospheric Fund. All are there, apart from the two points in follow-up 1.
  - `check_page.py 2019`, without `--web`: 455 passed, 0 failed, 385 not checked. `check_rows.py` passes for every year. `compare_rules.py 2019 2020` has no problems.
  - Links: I requested the 20 other web addresses myself, and all answered. The workbook and every PDF that they point to have the same size as our copies.
- **The skill, and the other files:** the ten lessons from cbrief-028 and the two from the cbrief-027 review are there, each in a fitting step. The 2019 facts in them are true: the sinking fund levies of $315.5M (49.5%), the $45.4M, Green Lane's $42.1M and $40.2M, the gas tax row, the three draw rows, the levies, the internal charges, the $24 thousand, the administration charge of $1.5M and the conservation authority. `README.md`, `CLAUDE.md` and `notes/known-data-problems.md` have their pointers.
- **Break tests:** 28 bad inputs, each in its own scratch copy. All stopped with a message, and nothing was written. They cover rows dropped, doubled, swapped or changed; two amounts that cancel; changed labels; rules that are unapproved, missing, reordered or changed; a group rule missing, reordered or renamed; a wrong debt split; a changed added label, expected total or expected classification; and each of the seven input files missing. An untouched copy passes. Three more changes ran without stopping, because they changed nothing: swapping two rules that catch different rows, and setting a rule to the type that it already had.
- **Not checked:**
  - the four agenda item links on `secure.toronto.ca`, which refuse automated requests. I didn't send any.
  - whether the 2019 workbook and the PDFs still match the City's website
  - whether each approved mapping is the right judgement. I checked only that it was applied as approved.
  - the Council changes in the $403 thousand bullet, beyond the program totals in follow-up 1
  - the Budget Committee's gross expenditure schedule, which defines gross differently from the book
  - most of the reasons and sources written in the mapping files

**Problems and follow-ups**

**1. Two sentences about the budget book need correcting.** Neither changes a figure.

- **"Every one of the City's categories agrees with the book's table to the nearest thousand dollars (PDF p. 166)" isn't true as written.** Without the three fee-funded programs and the levy row, 14 of the book's 16 lines agree within $0.5 thousand. Two agree only after the book's own way of counting:
  - **Provincial subsidies:** the book has 2,402,459, and the file 2,394,008. The difference, $8,450,810, is the file's `Other Subsidies` category, in four rows: the conservation authority (row 14767, $6,794,700), Exhibition Place (row 14702, $969,110), the City Manager's Office (row 13421, $650,000) and Economic Development and Culture (row 1456, $37,000). The book counts them as provincial, although the two largest are labelled `Munic Grants/Subs`. The page puts them in all other revenue, which is as approved.
  - **Sundry and other revenues:** the book has 1,595,570, and the file 5,993,126. The difference, 4,397,556, is the property tax row (row 15968). The book leaves the property tax out of its revenues, and shows the net expenditures instead: 4,312,970, which is the row less the levies of 84,586.
  - *Suggested fix:* "Without the three fee-funded programs and the levies, the City's categories agree with the book's table to the nearest thousand dollars, once the property tax and `Other Subsidies` are counted as the book counts them (PDF p. 166). The book leaves out the property tax, and shows the net expenditures of $4,312,970 thousand instead. It counts the `Other Subsidies`, $8.5 million in four rows, as provincial."
- **"The Budget Committee's schedules come to $403 thousand more than the detailed budget" doesn't say what it compares.** It is revenues. The schedules have $9,156,407 thousand: 7,246,413 for the tax-supported programs and 1,909,994 for the rate-supported ones (`backgroundfile-130393`, PDF p. 8). The book and the file have 9,156,004. By program, Non-Program Expenditures has $707 thousand more revenue in the schedules (172,722 against 172,015), and Toronto Water $153 thousand less (1,331,237 against 1,331,390). The remaining tax-supported programs come to about $150 thousand less. So the bullet's figures and signs hold.
  - *Suggested fix:* "The Budget Committee's schedules have $403 thousand more revenue than the detailed budget (`backgroundfile-130393`, PDF p. 8)." Say "revenue" in the three Council changes too.

**2. Some amounts in `output/` show a fraction of a billionth (optional).** Row 9107 (Transportation Services, `C. Srv- Sanding/Salt`) is stored in the City's workbook as 21,525,851.509999998. So the 2019 balance is written as `-2E-9`, and expenses as 10,482,310,610.929999998. The 2020 file has the same kind of thing (`4E-9`). The page's "Check it yourself" steps still give 0.00 to the cent. *Suggested fix:* none now. At the update of all years, consider rounding the amounts in `output/` to the cent, or saying in `notes/known-data-problems.md` why they aren't.

**When follow-up 1 is applied,** also update the wording that says 2019 hasn't been reviewed: the top of the page, its "Who has checked it" section, `README.md` and `CLAUDE.md`.

**Questions for Henrik**

1. May the two sentences in follow-up 1 be corrected as suggested, before the 2019 spreadsheet brief? Recommended: yes. They're wording only, and the spreadsheet's notes should say the same.
2. The Report's two questions are already settled. The C01 reason was corrected (commit 759424a). `Cont - Local Boards` and the `Trans Fr Parking` rows wait for the update of all years, as the agenda records.

**Usage:** 2026-12-20 15:09 to 15:22, 13 min of working time as the script counts it, claude-opus-5-5, 62 replies, new input 124, cache written 225,572, cache read 5,490,767, output 50,496. The session's context was summarized once. This was read just before the commit.

## After the Review

_(planner session, 2026-12-20)_

- **Follow-up 1:** Henrik approved both corrections. The two sentences in `docs/2019-budget-restated.md` now use the review's wording. The citation names the detailed schedules instead of the file name, because `check_page.py` reads a file name in backticks as a City label. The page's "Who has checked it" section describes the review and the two changes, and says they haven't been reviewed separately. `check_page.py 2019`: 459 passed, 0 failed.
- The status lines in the page, `README.md` and `CLAUDE.md` now say that 2019 has been reviewed.
- **Follow-up 2** (amounts with a fraction of a billionth) is on the agenda's list for the update of all years.
