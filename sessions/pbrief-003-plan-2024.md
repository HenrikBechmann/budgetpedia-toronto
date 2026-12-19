---
title: Propose the 2024 mappings, starting with row 5218
status: done
written: 2026-12-19
depends_on: none. Can run at the same time as cbrief-010
---

# pbrief-003: Propose the 2024 mappings, starting with row 5218

## Brief

**Goal:** proposed mappings for 2024, ready for Henrik to approve. It is also the first test of the skill since it was corrected from the 2025 test, so record where it still falls short.

Henrik asked for this brief on 2026-12-19. No 2024 mapping has been approved.

**Run it in a fresh session,** one that hasn't worked on 2025 or 2026. Follow the skill as written, steps 1 to 7. Where it doesn't fit 2024, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2025 and 2026 files in `mappings/`, as models for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2024 rows before reusing it.
- The Approval section of `pbrief-002-test-skill-on-2025.md`, for decisions that may apply again.
- `working/2024.operating-budget.csv` and the City's 2024 workbook. Other years' working files, where the skill compares years.
- The PDFs in `data/`, for 2024 and for any other year the skill names.
- `ai-scripts/`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of pbrief-002, `notes/` and `docs/`. They would hide gaps in the skill. `CLAUDE.md` loads by itself. In the Report, list what you took from it, or from the leads below, that the skill alone wouldn't have told you.

### Start with row 5218

Non-Program Revenues, Other Revenue, "Other Recoveries": **−$250,300,000**. It's about 1.4% of the year's revenue, so decide what it is before writing the general rules. The planner looked at it briefly. These are leads, not findings:

- The same row is −$0.5M in 2020 and 2021, −$0.3M in 2022, 2023 and 2026, and +$34.0M in 2025. So 2024 looks like the usual −$0.3M plus −$250M.
- The 2024 budget book counts $250M of "required" intergovernmental funding, for refugee support, towards balancing the budget (PDF pp. 8 and 93). It says that the City expects the federal Interim Housing Assistance Program to cover about $250M of shelter costs for refugee claimants in 2024 (PDF pp. 102 and 103).
- **Evidence the other way:** the book's federal subsidies (909,779 thousand, PDF p. 112) equal the file's Federal Subsidies rows exactly. So the book doesn't count this row as a federal subsidy. Its "Other Corporate Revenues" go from 4,452 to 589,861 thousand (PDF p. 109), and the book doesn't explain the increase there.
- No row or page found so far says outright that row 5218 is the refugee money.

Say what the files show, and keep it apart from the inference. Look for other evidence, including the 2024 agenda items and the financial reports. Then set out the choices (federal support, other revenue, or an offset to expenses) with the effect of each on revenues, expenses and the surplus. Recommend one. If it is expected federal money, the general rule for recoveries would be wrong for this row.

The choice between these moves the totals, but not the surplus. So finish the other steps without waiting for Henrik's answer, and give the statement using your recommendation.

### Other leads for 2024

Check each one. The skill should lead you to most of them by itself. If it doesn't, say so in the Report.

- **Totals:** the book's total of 17,119,552 thousand (PDF p. 9) plus the special levies of 40,699 and 314,096 (p. 105) equals the file's revenues to the thousand.
- **Gas tax:** the book gives 91,600 thousand (PDF p. 109) and counts it as provincial (p. 112, note 1). The file's provincial subsidies, without the three rate-supported programs, plus 91,600 equal the book's 2,944,612 to the thousand. Row 5209 is a reserve fund draw of $92,478,400, which probably holds the gas tax. Explain the other $878,400, or report it as unexplained.
- **Row 5210,** a $321.4M draw from reserves in Non-Program Revenues.
- **Row 5191,** "Other Recoveries" of −$27.4M in Non-Program Expenditures. It was −$24.8M in 2023, and only −$0.25M in 2025 and 2026.
- **Capital recoveries:** −$250.2M under `Transfers From Capital`, listed as revenue. In 2025, the same category was spelled `xTransfers From Capital`.
- **Debt principal:** the 2024 financial report takes $522M of principal out of the approved budget (PDF p. 12). Compare it with the interest and principal paid.
- **Provincial New Deal money:** the book includes $382M (PDF p. 100). Find where the file shows it, or say that it can't be found.
- **Layout:** row 19958 is blank except for spaces, and the file has 1,372 blank rows. The working file has 18,585 rows.

**Known limits**
- `scripts/export_summaries.py` stops on the 2025 book and hasn't been tried on 2024. You can try it in a scratch copy. If it stops, read the tables from the PDF (Appendix 1.1, PDF pp. 105–112), and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals. Don't add them to the repository.

**Questions for Henrik:** none before starting. Bring them together at step 7, each with a recommendation, with row 5218 first. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end, and compare it with the pbrief-002 run. To save effort, write one throwaway script that prints each rule's rows and dollars beside 2025's, and limit any search for matching amounts to the corporate accounts. If that script would serve every year, say so in the Report.

**Deliverable**
- `mappings/2024.journal-entries.proposed.csv`
- `mappings/2024.classification.proposed.csv`
- `mappings/2024.groups.proposed.csv`
- The Report below, with:
  - row 5218: the evidence, the choices and the recommendation
  - the short statement for 2024, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2025 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill, the scripts, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The 2025 and 2026 mappings. If 2024 shows that one of them may be wrong, report it.
- The approved, expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- Downloading documents. If one is needed, say which and ask first. Nothing is to be requested from the City.

**Done when**
- Every 2024 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2024 mappings.

## Approval

**Approved by Henrik, 2026-12-19**, in the Budgetpedia Agenda session: all eight as recommended in the Report. Henrik added one instruction: use the detailed budget as the base. Where another City document differs, it is evidence only.

Henrik also approved downloading the 2024 budget notes. They were read after the approval. They changed no figure, but they changed some of the reasons, as noted here.

| # | Question | Decision | What the City's other documents added |
|---|---|---|---|
| 1 | Row 5218, $250.3M (C21, R21) | Federal support, marked as an inference | **Stronger, still an inference.** The 2024 variance reports say that the approved budget includes "a budgeted recovery of $250 million" from the federal program, under the shelter program (both PDF p. 2). No page names the row. The shelter program's budget notes, written before Council's decision, say that the money isn't confirmed and isn't in the budget (PDF pp. 11 and 14). |
| 2 | Row 5191, $27.4M (C07) | An offset, disclosed as unexplained | Nothing. Still unexplained. |
| 3 | Shelter rentals, $101.3M (E12) | Outsourcing | Supported, not settled. The shelter notes give $274.0M for temporary hotels, including room rents (PDF pp. 11 and 23). They don't name the row. |
| 4 | General financial expenses, $40.9M (E13) | Direct service costs | – |
| 5 | Debt interest (J04) | 42%, an estimate | – |
| 6 | Development charges, $73.9M (C17) | Outside revenue | **Confirmed.** The City's reserve forecast shows every row's amount. Another $0.8M is inside row 5189, whose label names no source, so it stays a transfer. |
| 7 | CreateTO dividend, $30.0M (D01) | Outside revenue, disclosed | **The Report's reason was wrong.** CreateTO's own revenue is in the file (rows 1890 to 1892, $18.5M, which exactly covers its costs). The dividend is revenue because it was to be declared by Build Toronto Inc. (2024.CC15.1, PDF p. 8 of our copy), a City corporation with no rows in the file. |
| 8 | The $878,400 left in row 5209 (J05) | A transfer | **Explained,** to the dollar: draws on the sick leave fund and the police sick pay fund. |

**Other rows that are now explained,** to the dollar: 112 and 113 (debt servicing) and 5189 (six corporate draws). Row 5210 is the Tax Rate Stabilization reserve plus the Capital Financing reserve, within rounding.

**One new doubt.** The Planning Act rule (C19) includes $1.78M for Economic Development & Culture that the reserve forecast shows as coming from the Land Acquisition fund instead (PDF p. 26). The detailed budget's label is followed, and the difference is recorded in the rule's reason. Disclose it on the page.

**The documents,** in `data/budget notes/` with checksums:

- the shelter and housing budget notes
- the Mayor's report, and its appendix with the reserve forecast
- Briefing Note 35 on reserves
- the January budget report's appendix on corporate reserve draws

The two variance reports aren't saved. The reason for C21 has their addresses.

**The approved files** are `mappings/2024.*.csv`, without `.proposed`. No amount differs from the proposals in the Report.

**How they were checked:** the planner worked out the expected totals with its own code, which also reproduces the approved totals for 2025 and 2026. `scripts/normalize_year.py 2024`, run in a scratch copy, passed every check and matched every line.

## Report

**Status:** finished 2026-12-19. Everything below is **proposed**. Henrik has approved none of it.

**In short:** the skill worked on 2024. Every row has one type, every row that isn't a transfer has one group, and the statement balances to −$0.41. All the approved 2025 rules carry over: four needed changes and two grouping rules are new. Row 5218 is very probably expected federal money for refugee shelter, but no document names the row. One category check is off by about $10 thousand. There are 8 questions for Henrik.

### Row 5218: −$250,300,000

**What the files show**
- The row is Non-Program Revenues, "Other Recoveries". It was −$500,000 in 2020 and 2021, −$300,000 in 2022, 2023 and 2026, and +$34,005,762.09 in 2025. So 2024 is the usual $300,000 plus exactly $250,000,000.
- The book's "Other Corporate Revenues" rise by 585,409 thousand, from 4,452 to 589,861 (PDF p. 109), and return to 4,452 in the next two years' plans. The row changes explain all of it: 250,000 here, 30,000 in row 5216 (the CreateTO dividend), and 305,409 of the reserve draw in row 5210.
- The book counts "$250 million" of "required" intergovernmental funding, for refugee support, towards balancing the budget (PDF pp. 8 and 93). It estimates 2024 refugee shelter costs at $250 million and expects the federal Interim Housing Assistance Program to cover them (PDF pp. 102 and 103).
- **New:** in 2024 the shelter program's only federal row is 15286, −$11,241,025.75, for another activity. In 2025 the program gains federal row 17019, for emergency shelter, of exactly −$300,000,000.00. So the 2024 money isn't in the shelter program's own rows.
- The 2024 financial report records $262M from the federal program that year (PDF p. 77), with $214M still receivable at year end (PDF p. 53).

**The other way:** no page names row 5218. The book puts it under corporate revenues, and its federal subsidies (909,779 thousand, PDF p. 112) equal the file's Federal Subsidies rows without it. The 2024 council agenda PDFs don't mention it.

**The inference:** this row is the $250M that the City expected from the federal program. The exact amount, the single year, and the move to the shelter program in 2025 all fit.

| Choice | Revenues ($M) | Expenses ($M) | Surplus ($M) | Federal support ($M) |
|---|---|---|---|---|
| **Federal support (recommended, C21 and R21)** | 15,427.0 | 13,788.1 | 1,638.9 | 1,160.1 |
| All other revenue | 15,427.0 | 13,788.1 | 1,638.9 | 909.8 |
| Offset to expenses (C07, the general rule) | 15,176.7 | 13,537.8 | 1,638.9 | 909.8 |

**Recommendation:** federal support, marked as an inference in the file and on the page. An offset would be wrong if this is the federal money, because the shelter costs it pays for would disappear from expenses. The rule takes the whole row. The usual $300,000 would be a recovery if taken alone, but splitting it out needs an extra entry for 0.002% of revenue.

### Proposed statement, 2024

**Proposed, not approved.** Statement base: City of Toronto budgets. $ millions.

| | 2024 proposed | 2025 approved |
|---|---|---|
| Property tax | 5,678.5 | 6,088.3 |
| Provincial support | 2,946.0 | 3,256.6 |
| User fees and licences | 2,317.7 | 2,534.0 |
| Sale of water | 1,453.6 | 1,518.5 |
| Federal support | 1,160.1 | 1,530.8 |
| Land transfer tax | 880.1 | 986.1 |
| All other revenue | 991.1 | 1,059.3 |
| **Revenues** | **15,427.0** | **16,973.6** |
| Direct service costs | 8,311.9 | 8,970.0 |
| Outsourcing | 2,962.7 | 3,632.1 |
| Grants and transfers | 2,333.7 | 2,338.6 |
| Debt interest (ESTIMATE) | 380.8 | 416.5 |
| Offsets | −200.9 | −200.8 |
| Internal charges | 0.0 | 0.0 |
| **Expenses** | **13,788.1** | **15,156.3** |
| **Operating surplus** | **1,638.9** | **1,817.2** |
| Debt principal (ESTIMATE) | 525.9 | 552.1 |
| To capital | 1,067.6 | 1,117.7 |
| To reserves | 1,147.3 | 1,402.2 |
| From reserves | −1,101.9 | −1,254.8 |
| Parking dividend | 0.0 | 0.0 |
| **Net internal transfers** | **1,638.9** | **1,817.2** |

### Decisions still needed from Henrik

1. **Row 5218 ($250.3M):** count it as federal support, marked as an inference? **Recommended.** See above.
2. **Row 5191 ($27.4M "Other Recoveries", Non-Program Expenditures):** nothing found says what it recovers. It was $24.8M in 2023 and $0.25M in 2025 and 2026. **Recommended:** leave it as an offset under the general rule (C07), and disclose it as unexplained. Counting it as revenue would raise revenues and expenses by $27.4M each.
3. **Shelter rentals ($101.3M, row 15210):** move them to Outsourcing (new rule E12)? In 2025 the same label falls to $7.1M while motel and hotel rent rises from $31.0M to $109.7M, and hotel rent is already Outsourcing. **Recommended,** so that the years compare. About $7M of it may be ordinary rent.
4. **General financial expenses ($40.9M, 97% the TTC's):** count them as Direct service costs instead of Grants and transfers (new rule E13)? In 2025 the label is zero and the TTC has $33.5M of new insurance rows. **Recommended.**
5. **Debt interest at 42%:** the 2024 financial report's $522M of principal is 57.6% of the debt line. The City paid 43.4% interest that year. **Recommended:** 42%, following the skill's rule. Each point is $9.1M.
6. **Development charges ($73.9M):** keep counting them as outside revenue, as in 2025? They are 54% above 2025's, which triggers "stop and ask". Nearly all of the change is one Housing row of $31.6M. The 2024 book has no table of withdrawals by reserve fund to confirm it. **Recommended:** the same rule.
7. **The CreateTO dividend ($30.0M, row 5216):** count it as outside revenue? Council added it as a one-time amount. Unlike Parking's, CreateTO's own revenue isn't in the file, so nothing is counted twice. But CreateTO is a City agency, so it could also be seen as money inside the circle. **Recommended:** revenue, disclosed. *(The reason is corrected in the follow-up below: CreateTO's revenue is in the file.)*
8. **The $878,400 left in row 5209 after the gas tax:** leave it as a reserve draw, unexplained? **Recommended.**

No more documents are needed to finish. The shelter, housing and corporate accounts budget notes for 2024, and Briefing Note #35 on reserves (named on the book's PDF p. 52), aren't in `data/`. They might settle 1, 2, 3 and 6. Downloading them is a choice for Henrik. *(Done on 2026-12-19. See the follow-up below.)*

### The other leads

| Lead | Result |
|---|---|
| Totals | **Confirmed.** 17,119,552 + 40,699 + 314,096 = 17,474,347 thousand, the file's revenues |
| Gas tax, row 5209 | **Confirmed** at $91.6M. The other $878,400 is **unexplained**. The same row was exactly $91,600,000 in 2019, and $724,700 above it in 2020 to 2022 |
| Row 5210, $321.4M | **Stays a transfer.** 305,409 thousand of it is in the book's Other Corporate Revenues, and 15,997 in its land transfer tax line. The file names no source. That it belongs to the book's $388M of "bridging strategies" (PDF pp. 8 and 93) is an inference |
| Row 5191, $27.4M | **Unexplained.** It is inside the book's Other Corporate Expenditures revenue line (121,488 thousand, PDF p. 109) |
| Capital recoveries, $250.2M | **Confirmed.** Same treatment as 2025. Only the spelling of the category differs |
| Debt principal, $522M | **Confirmed** (2024 financial report, PDF pp. 12 and 76). Paid in 2024: interest $422M, principal $550M (PDF p. 60) |
| New Deal, $382M | **Found by inference.** Shelter row 15248 is $201.5M higher than in 2023, and the financial report gives $200M for shelters (PDF p. 77). Transit row 15304 ($175.3M) and roads row 18331 ($6.9M) are new. 200 + 175.3 + 6.9 = 382.2. All are already provincial subsidies |
| Layout | **Confirmed.** 1,371 rows are wholly blank, and row 19958 has only spaces, 1,372 in all. 18,585 rows of data |

### Checks (skill, step 6)

| Check | Result |
|---|---|
| Working file against the workbook | 18,585 of 18,585 rows identical. The workbook matches the manifest. I didn't compare it with the City's current download; `CLAUDE.md` records that as done 2026-12-19 |
| Rows classified | 18,585 of 18,585, once each |
| Published total plus balancing entries | −1,087,830,164.08 + 1,087,830,163.67 = **−0.41** |
| Split entries | J04 0.00, J05 0.00 |
| Rate-supported programs after their entries | Water 0.00, Waste 0.00, Parking 0.00 |
| Inter-divisional charges plus recoveries | 0.00 (313,936,522.40 each way) |
| Surpluses (thousands) | Water 1,040,384, Waste 15,525, Parking 31,921: match PDF p. 105 |
| Capital from current (thousands) | 287,039 gross, 137,039 net: matches |
| Debt charges (thousands) | 906,699 gross. Net 725,839, after the draws in rows 112 and 113: matches |
| Corporate programs, gross / revenue (thousands) | Capital & Corporate Financing 1,215,034 / 330,860. Non-Program Expenditures 836,503 / 287,799. Non-Program Revenues 252,258 / 2,367,363. All match PDF pp. 107 and 109 |
| Total revenues | 17,474,347 thousand: matches |
| Each category against PDF p. 112 | All within rounding, after allowing for the gas tax, **except two.** Reserve draws are 10 thousand higher in the file (1,267,458 against 1,267,448) and other revenue is 9 thousand lower (8,254,055 against 8,254,064). **Unexplained.** The total still matches, so about $10 thousand sits in a different category |
| Tax write-offs | **A small difference.** Row 5164 less the levy in row 5193 is 25,541 thousand. The book has 24,696. The 845 thousand is unexplained |
| Offsets | With them undone, the surplus is the same, 1,638,901,426.54 |
| Rows grouped | Every revenue and expense row, once. No transfers |
| Groups add up to the totals | Differences 0.00 and 0.00 |
| Each of the City's 16 categories | Its parts add up to the City's total, to the cent |
| Totals on pages and spreadsheets | Not applicable yet |

**Is the checking code right?** The same throwaway code, run on 2025 with its approved files, reproduces all 23 figures of the 2025 statement to the cent. The label, split and line-number checks in `scripts/normalize_year.py` also pass on the proposed entries.

**Purpose not known:** $508.5M of Outsourcing (17.2%) is labelled only "Other Expenses". $155.6M of All other revenue (15.7%) is labelled only "Sundry Revenue", "Contrib - Other" or similar. $30.0M of that is the CreateTO dividend.

**Negative expenses:** 195 rows, −$199.7M. Vacancy Adjustments are −$155.7M (177 rows), in Direct service costs. Income Credits are −$44.0M (row 13447), in Grants and transfers. The rest come to under $4. **Positive revenues:** one row of $1.00 (12476).

**Equal and opposite amounts inside a program:** 18 pairs of $100,000 or more. None hides a draw as in 2025. The largest are Exhibition Place (3,575,943) and Municipal Licensing (3,284,485.45).

**Restricted reserve funds that no row names:** the 2024 book describes its funds (PDF pp. 46 to 51) but has no table of withdrawals. So this list can't be given with amounts, and the State of Good Repair comparison can't be done. These draws stay transfers.

### Each 2025 rule on 2024

No rule was dropped. C21 and R21 keep their number and label, but 2025's version was about a different amount.

**Entries:** J01 Water 1,040,383,946.99 (2025: 1,084,766,004.71). J02 Waste 15,524,757.55 (15,524,765.03). J03 Parking, 21,972,007.00 dividend and 9,949,452.13 to capital (26,279,515.00 and 15,640,974.92). J04 debt, 42% and 58% (43% and 57%). J05 gas tax, 91,600,000.00 (the same), from row 5209.

**Classification**

| Rule | Status | 2024 rows | 2024 $ | 2025 rows | 2025 $ |
|---|---|---|---|---|---|
| C17 | reused | 6 | -73,919,832.39 | 8 | -47,940,187.48 |
| C19 | reused | 14 | -2,249,108.18 | 19 | -484,763.82 |
| C01 | reused | 121 | -1,193,542,321.23 | 138 | -1,346,368,288.31 |
| C02 | reused | 184 | 155,458,705.14 | 189 | 168,190,581.35 |
| C03 | reused | 1 | 287,038,973.00 | 1 | 280,957,676.99 |
| C04 | reused | 74 | 704,834,839.78 | 80 | 953,075,790.85 |
| C05 | reused | 3 | 1,767,900.00 | 4 | 1,767,900.00 |
| C20 | changed: category spelling | 145 | -250,160,337.17 | 175 | -308,616,098.60 |
| C06 | reused | 293 | -313,936,522.40 | 341 | -345,723,265.68 |
| C21 | changed: now federal money, row 5218 | 1 | -250,300,000.00 | 1 | 34,005,762.09 |
| C07 | reused | 94 | -158,357,024.67 | 114 | -158,949,161.26 |
| C08 | reused | 30 | -22,490,311.38 | 31 | -21,802,977.68 |
| C09 | reused | 17 | -906,366.14 | 17 | -766,366.13 |
| C10 | reused | 1 | 75,371,017.00 | 1 | 75,371,017.00 |
| C11 | reused | 2 | 479,030.65 | 2 | 479,030.65 |
| C12 | reused, row 5220 | 1 | -21,972,007.00 | 1 | -26,279,515.00 |
| C13 | reused | 2 | 37,075,854.44 | 2 | 33,498,978.61 |
| C14 | reused | 1 | 31,700,000.00 | 1 | 33,720,000.00 |
| C15 | reused | 9 | 13,771,261.00 | 9 | 20,721,665.15 |
| C16 | reused | 1 | -7,520,161.18 | 1 | -7,520,161.18 |
| C18 | reused, row 12695 | 1 | -5,742,883.30 | 1 | -5,886,455.38 |
| C22 | reused, row 5192 | 1 | -5,900,000.00 | 1 | -5,900,000.00 |
| D01 | reused | 684 | -15,167,350,524.56 | 734 | -17,031,327,738.95 |
| D02 | reused | 16,899 | 15,079,019,654.51 | 18,681 | 16,563,565,317.25 |

Two passed the skill's limit of 25% and $5 million. C17 is question 6. C04 is down 26%, and the rows explain it: in 2025, corporate contributions were $139M higher, shelter $62M and the special levies $70M.

**Groups**

| Rule | Status | 2024 rows | 2024 $ | 2025 rows | 2025 $ |
|---|---|---|---|---|---|
| E01 | reused | 1,314 | 0.00 | 1,436 | 0.03 |
| E11 | changed: category spelling | 145 | -250,160,337.17 | 175 | -308,616,098.60 |
| E02 | reused | 144 | -200,916,746.67 | 165 | -200,825,121.63 |
| E03 | reused | 3 | 380,813,400.98 | 3 | 416,468,536.96 |
| E04 | reused | 1 | 47,291,427.40 | 1 | 49,068,527.79 |
| E05 | reused | 2 | 29,339,359.70 | 2 | 30,555,392.52 |
| E12 | **new** | 1 | 101,301,634.80 | – | – |
| E06 | reused | 3,686 | 203,703,805.61 | 4,016 | 263,366,419.86 |
| E07 | reused | 3,859 | 2,814,084,935.11 | 4,367 | 3,583,011,889.80 |
| E10 | reused | 13 | 18,026,738.81 | 13 | 18,654,113.54 |
| E13 | **new** | 5 | 40,911,757.98 | – | – |
| E08 | reused | 237 | 2,304,332,212.72 | 280 | 2,308,037,904.38 |
| E09 | reused | 8,073 | 8,299,392,686.23 | 8,906 | 8,996,616,322.34 |
| R21 | changed: now Federal support, row 5218 | 1 | -250,300,000.00 | 1 | 34,005,762.09 |
| R01 | reused, row 5225 | 1 | -65,230,798.00 | 1 | -115,093,913.00 |
| R02 | reused | 1 | -880,085,000.00 | 1 | -986,058,563.00 |
| R03 | reused | 2 | -92,862,110.48 | 2 | -150,772,027.00 |
| R04 | reused | 1 | 31,700,000.00 | 1 | 33,720,000.00 |
| R05 | reused | 3 | -5,715,597,474.57 | 3 | -6,121,846,020.19 |
| R06 | reused | 2 | 37,075,854.44 | 2 | 33,498,978.61 |
| R07 | reused | 85 | -2,854,374,772.37 | 97 | -3,165,006,971.84 |
| R08 | reused | 1 | -91,600,000.00 | 1 | -91,600,000.00 |
| R09 | reused | 32 | -909,778,807.81 | 38 | -1,530,779,665.09 |
| R10 | reused | 11 | -1,453,566,079.54 | 11 | -1,518,455,904.05 |
| R11 | reused | 3 | 75,850,047.65 | 3 | 75,850,047.65 |
| R12 | reused | 336 | -2,393,560,986.26 | 348 | -2,609,855,117.27 |
| R13 | reused | 4 | -276,837,334.97 | 4 | -267,534,579.18 |
| R14 | reused | 6 | -200,019,925.53 | 6 | -247,752,392.61 |
| R15 | reused | 1 | -98,638,900.05 | 1 | -105,649,368.05 |
| R16 | reused | 6 | -73,919,832.39 | 8 | -47,940,187.48 |
| R20 | reused | 14 | -2,249,108.18 | 19 | -484,763.82 |
| R17 | reused | 9 | 13,771,261.00 | 9 | 20,721,665.15 |
| R18 | reused | 191 | -223,329,059.64 | 211 | -209,513,984.65 |
| R19 | reused | 11 | -3,469,275.34 | 11 | -3,009,233.02 |

- **E12 and E13** are questions 3 and 4. Without them, Direct service costs would be $60.4M higher, Outsourcing $101.3M lower and Grants and transfers $40.9M higher.
- **R16, R17, R01 and R03** also moved by more than the limit. R16 is C17 again. R17 matches the book. R01 is the Vacant Home Tax (55,000 thousand in the book, 105,000 in 2025). R03 is the hotel tax (82,350 thousand, 140,199 in 2025).
- **R09** rose in 2025 partly because the shelter money moved into it.
- I found nothing that shows a 2025 or 2026 mapping to be wrong. If E12 is approved, 2025's remaining $7.1M of shelter rentals stays in Direct service costs, where it is.

### What the skill should learn

1. **Step 4, large corporate rows.** The 2025 rule for this label would have been wrong for 2024, and the general one too. *Suggested:* "When a budget book line changes sharply, list the rows behind it in both years and explain the change row by row. Amounts that fit exactly show which row holds what."
2. **Step 4, large corporate rows.** The best evidence for row 5218 was in the 2025 file. *Suggested:* "Look in the next year's file for the same money in its proper place. A one-year amount in the corporate accounts often moves to the program it was for."
3. **Step 4, large corporate rows.** *Suggested:* "Compare the row with its usual amount in other years. If it is the usual amount plus a round number, look for the round number in the book's text, not only its tables."
4. **Step 1, files.** Council's late changes explained the CreateTO dividend and $52.2M of reserve draws. *Suggested:* "Read council's budget decision for amendments made after the proposed budget. They often appear as round amounts in the corporate accounts."
5. **Step 5, groups.** Two labels changed between 2024 and 2025 without the cost changing (E12 and E13). *Suggested:* "For each group, list the labels that moved by more than 25% and $5 million from an approved year, and look in the same program for a label that moved the other way. If the cost was only relabelled, keep it in one group."
6. **Step 4, reserve funds.** *Suggested:* "Some budget books have no table of reserve fund withdrawals (2024). Say so, list the funds the book describes, and don't claim that the draws were checked."
7. **Step 4, dividends.** Parking's dividend is a transfer, and CreateTO's isn't. *Suggested:* "Treat a dividend from a City body as a transfer only if that body's revenue is in the file. Otherwise it is revenue. Say which." *(Reworded in the follow-up below.)*
8. **Step 4, rules from another year.** *Suggested:* "Check how the year spells a category before reusing a rule. Capital recoveries are `Transfers From Capital` in some years and `xTransfers From Capital` in 2025. A rule that matches no rows is a spelling until shown otherwise."
9. **Step 3, debt.** *Suggested:* "A schedule in an earlier report may list principal only, as the 2023 report does. It then gives no ratio." Also add 2024 to the examples: 58% principal, 42% interest.
10. **Step 6, checks.** *Suggested:* "Report category differences above rounding even when the total matches, with the amount and the two categories."
11. **A kept script would serve every year.** It would print each rule's rows and dollars beside an approved year's, flag moves over the limit, and list labels that moved. It replaced most of the rule testing here. It belongs in `ai-scripts/`.

### Departures from the skill

- **Step 1:** I didn't compare the workbook with the City's current download, for the reason given in the checks table.
- **Step 4:** the reserve fund table check couldn't be done, because the book has no such table.
- **Step 4:** I limited the search for matching cents to the corporate accounts, as the brief asks. It found nothing meaningful.
- **Step 7:** the questions go to the planner session for Henrik. I carried on past the "stop and ask" points, as the brief allows for row 5218, and used my recommendations in the statement.
- **`scripts/export_summaries.py 2024`**, tried in a scratch copy, reads the net and expenditure tables and then stops on the revenue table: "expected 7 columns of figures, found 8". I read the tables from the PDF.

### What didn't come from the skill

- **From the brief's leads:** the pages about the $250 million, row 5191's history, row 5210, the $522M, the New Deal, the split of the gas tax row, and the book's total. The skill names row 5218's amount itself, and its steps lead to the gas tax, the debt figure and row 5191. They would probably not have led me to the New Deal or to the refugee pages.
- **From `CLAUDE.md`:** that the workbooks match the City's downloads, the layout defects, the 2024 amounts of several labels, and the spelling change of the capital category.
- **Read earlier than the brief allows:** one of my first commands printed the start of `sessions/agenda.md`, and another printed pbrief-002, not only its Approval section. I saw nothing in them about the 2024 mappings. pbrief-002's headings and usage table were read again after the proposals were written.

### Model and usage

Claude Opus 5.5 (`claude-opus-5-5`), from `ai-scripts/session_usage.py this`. Each line is the difference between two readings.

| Steps | Replies | New input | Cache written | Cache read | Output | Working time |
|---|---|---|---|---|---|---|
| Start: reading the brief and the skill | 4 | 470 | 40,236 | 173,059 | 1,893 | 0 min |
| 1–6: evidence, row 5218, the three files, the checks | 19 | 2,960 | 354,930 | 1,921,475 | 49,263 | 10 min |
| 7: figures checked again, this Report | 4 | 621 | 52,360 | 397,675 | 10,890 | 3 min |
| **Total** | 27 | 4,051 | 447,526 | 2,492,209 | 62,046 | 13 min |

- **Not split further:** I took no reading between steps 1 and 6.
- **Not counted:** this table, the commit and the message to the planner. The conversation was summarized when it grew too long, and I didn't check whether the tool counts that.
- **Compared with 2025 (pbrief-002):** 26% more cache written, 3% more output. Row 5218, and searching the PDFs for it, was the extra work.
- **`/usage`:** no percentage taken.

### Produced

- `mappings/2024.journal-entries.proposed.csv`: 10 lines in 5 entries
- `mappings/2024.classification.proposed.csv`: 24 rules
- `mappings/2024.groups.proposed.csv`: 34 rules
- This Report, and the brief's lines in `sessions/README.md`

### Follow-up: what the extra documents show (2026-12-19)

Henrik asked for the four documents named under the questions. This section was added after the Report was finished. **No rule, amount or statement figure changes.**

**The files**

| Document | Where the link was | Result |
|---|---|---|
| Shelter budget notes, `backgroundfile-242343` | Council item 2024.MPB15.1 (PDF p. 7 of our copy) | Saved in `data/budget notes/` |
| Housing budget notes, `backgroundfile-242345` | Same item (PDF p. 11) | Saved |
| Briefing Note #35 on reserves, `backgroundfile-242546` | Link inside the 2024 budget book (PDF p. 52) | Saved |
| Corporate accounts budget notes | Same item (PDF p. 23) links none | **Not found.** There seems to be none for 2024 |

The planner session was downloading the same files at the same time. It also saved the Mayor's report on the proposed budget (`backgroundfile-242895`) and the forecast of reserve balances (`backgroundfile-242897`). The forecast turned out to be the most useful.

Two other City documents helped. Appendix 3 is now in `data/budget notes/`, and the variance report in `data/operating budget variances/`:

- **The nine-month 2024 operating variance report:** [backgroundfile-251139](https://www.toronto.ca/legdocs/mmis/2024/ex/bgrd/backgroundfile-251139.pdf)
- **Appendix 3 to the January 2024 staff budget report,** the corporate accounts' reserve draws in dollars: [backgroundfile-242118](https://www.toronto.ca/legdocs/mmis/2024/bu/bgrd/backgroundfile-242118.pdf)

**What they say about the questions**

| Question | Result |
|---|---|
| 1. Row 5218, $250.3M | **Stronger, still an inference.** The variance report says: "Included in the 2024 Operating Budget, Toronto Shelter and Support Services has a budgeted recovery of $250 million in the Interim Housing Assistance Program (IHAP) funding" (PDF p. 2). So the money is in the approved budget. The shelter program's rows don't show it, and its notes, written before the budget was final, say that no such revenue is included (PDF pp. 11 and 14). No page says that row 5218 holds it |
| 2. Row 5191, $27.4M | **Still unexplained** |
| 3. Shelter rentals, $101.3M | **Supported, still an inference.** The program's notes put temporary hotels at $274.0M, room rents, food and security included (PDF pp. 11 and 23). The Motel/Hotel label holds only $31.0M. The notes don't name row 15210 |
| 6. Development charges, $73.9M | **Confirmed by fund,** within rounding, for all six rows. In thousands: debt servicing 37,149, Housing 31,566, Library 4,406, Controller 604, Toronto Water 195 (forecast, PDF pp. 1 and 2) |
| 7. CreateTO dividend, $30.0M | **Still revenue, but my reason was wrong.** CreateTO's revenue is in the file (rows 1890 to 1892, $18.5M) and exactly covers its own costs. The planner found this. Nothing is counted twice because council asked for the dividend from Build Toronto Inc., a City corporation with no rows in the file (2024.CC15.1, PDF p. 8 of our copy) |
| 8. The $878,400 in row 5209 | **Explained.** Sick Leave Reserve Fund 544,600 plus Police Central Sick Pay 333,800. Appendix 3 gives the dollars. The forecast gives the part of the sick leave draw that is in this program (PDF p. 21). Both are the City's own reserves, so it stays a transfer |

Questions 4 and 5 aren't affected.

**Other leads**

- **Gas tax:** the forecast shows $91.6M drawn from the gas tax fund by Non-Program Revenues (PDF p. 7), and row 5209 is that program's only reserve fund draw.
- **Row 5210, $321.4M:** it equals 305,409 thousand from the Tax Rate Stabilization Reserve (PDF p. 17) plus 15,997 thousand from the Capital Financing Reserve (PDF p. 12). Both are the City's own reserves, so it stays a transfer.
- **Restricted reserve funds that no row names:** the forecast does list withdrawals by fund, so this check is possible after all. One case so far: Non-Program Expenditures draws $800,000 from a development charge fund (XR2120). It is in row 5189, whose label names no source, so it stays a transfer.

**Changes to what the skill should learn**

- **Lesson 6, replace with:** "If the budget book has no table of reserve fund withdrawals, look for the City's forecast of reserve balances, published with the proposed budget. It gives them by fund and program. An appendix to the staff budget report may give the corporate accounts' draws in dollars, but for the staff version of the budget, so compare it with the final rows."
- **Lesson 7, replace with:** "For a dividend from a City body, find which body pays it and look for that body's rows. If the money it pays from is in the file, the dividend is a transfer. If not, it is revenue. Say which."
- **New, step 4:** "The year's operating variance reports describe what the approved budget includes. They can explain a corporate row that the budget book doesn't."

## Review

_(only if Henrik asks for one)_
