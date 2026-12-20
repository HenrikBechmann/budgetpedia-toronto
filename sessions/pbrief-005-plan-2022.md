---
title: Propose the 2022 mappings
status: done
written: 2026-12-20
depends_on: none
---

# pbrief-005: Propose the 2022 mappings

## Brief

**Goal:** proposed mappings for 2022, ready for Henrik to approve. Before that, two small jobs left from 2026-12-19: four lessons for the skill, and a check of what the planner changed after the last review.

No 2022 mapping has been approved, except the label pairs, which Henrik approved on 2026-12-19 for both 2022 and 2023.

**Run it in a fresh session.** Do Part 1 first. In Part 2, follow the skill as written, steps 1 to 7. Where it doesn't fit 2022, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2023 files in `mappings/`, as the model, and `mappings/label-pairs.2022-2023.csv`. The 2023 rules are a starting point, not an answer. Test each one against the 2022 rows before reusing it. The 2024 to 2026 files are there if a case didn't arise in 2023.
- The Approval sections of `pbrief-002-test-skill-on-2025.md`, `pbrief-003-plan-2024.md` and `pbrief-004-plan-2023.md`, for decisions that may apply again.
- `working/2022.operating-budget.csv` and the City's 2022 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2022 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

**For Part 2, don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of the earlier pbriefs, `docs/`, and the other files in `notes/`. They would hide gaps in the skill. Part 1 needs the 2025 page and the cbrief-020 Review, and that's fine.

### Part 1: two jobs left from 2026-12-19

**Add these four lessons to the skill,** each in the step where it belongs, as briefly as the text around it. They come from cbrief-020 and its review:
- Read the programs' own budget notes before saying that expected money was or wasn't committed. The total can be uncertain while part of it is promised.
- When a filter lists several labels, check that each one matches something.
- After changing a note in a spreadsheet, look at the page image again. The last word can disappear.
- When a program's total differs from its budget notes, compare every category on both sides before looking for an error. An equal difference in revenues and expenses means that the two sources cover different things, and the net budget won't show it.

**Check commit `0aa5a99`.** The planner made these changes after the cbrief-020 review, so nobody has reviewed them:
- `scripts/export_products.py`: clearer messages when a year's extra revenue line is set up wrongly, and a rounded total for "Internal charges". Test both in a scratch copy. Don't rebuild anything in `data/products/`.
- `docs/2025-budget-restated.md`: the new note on Exhibition Place's $2.5M. Check its figures against the 2026 budget notes (PDF pp. 8 and 17) and the 2025 rows.

Report what you find, and fix nothing there.

### Part 2: 2022

The planner looked at these briefly on 2026-12-20. They are leads, not findings, except where a match is stated. Check each one, and say in the Report which ones the skill wouldn't have led you to.

**Size, balance and totals**
- 19,714 rows, expenses of $14,225.1M and revenues of $15,228.4M. 167 rows have stray spaces in a label.
- The gap is −$1,003,351,699.34: Toronto Water −$975,792,798.53, Solid Waste −$13,157,459.61, Toronto Parking Authority −$14,401,441.32. The budget book has the same three amounts, in thousands (PDF p. 99).
- The book's total is 14,985,849 thousand (PDF p. 8). Add the special levies (40,699 + 192,889, p. 99) and the Toronto Atmospheric Fund (8,975, row 19278), and it equals the workbook's revenues to the thousand. This is the same explanation as for 2023.
- The main table is on PDF p. 99, and the tables of expenditures and revenues are on pp. 101 and 103. Look at images of these pages. Their columns don't come out in order as text, and they include other years' columns.

**Labels.** Only 8 of the 690 commitment items aren't in 2023, with $25,000 between them. So the 2023 rules can be tried directly: `compare_rules.py 2022 2023 --borrow`. That run left out 7 rules that name a 2023 row (C23, C12, C18, C22, E12, R22 and R01). Find each one's 2022 row.

**Corporate rows**

| Row | What it is | Amount | Lead |
|---|---|---:|---|
| 18719 | `Provincial Grants & Subsidies`, Non-Program Revenues | −$1,399.1M | Equals the book's COVID-19 Recoveries, 1,399,071 thousand (p. 99). The year-end variance report says that $1.4 billion was budgeted from both governments and $850.3M was received (PDF p. 1), and splits the $1,399.1M by service (p. 2). In 2023 the similar row became "Expected COVID-19 support", on its own line (C23, R22) |
| 18705 | Reserve fund draw, Non-Program Revenues | −$92.3M | The book has $91.6M of gas tax (p. 99). See J05 in 2023 |
| 18726 | `Transfers From Parking Auth`, Non-Program Revenues | −$7,079,990.12 | The book's Parking Authority Revenues line is 7,080 thousand. It is less than the Authority's surplus. The same label is in five other programs (rows 18296, 18405, 18487, 18660, 19640), which 2023 left as published |
| 18723 | `Tax Levy`, Non-Program Revenues | −$10.7M | In 2023 the similar row was mostly the Vacant Home Tax (R01) |
| 18715 | Land transfer tax | −$944,020,547.41 | The same to the cent as in 2023. The book shows only 725,023 thousand. Rows 5187 ($68.0M to reserves) and 5190 ($150.0M of administration charges) may explain most of the $219.0M difference |
| 18696, 18697 | Reserve draws, Non-Program Expenditures | −$167.4M, −$12.8M | What they pay for isn't known |
| 18698 to 18702 | Revenue inside Non-Program Expenditures | −$5.8M, −$1.5M, −$2.4M, −$10.0M, −$6.8M | Fees, fines, Other Recoveries, sundry and Tax Levy. Look at each one by itself |
| 5159 | Salaries, Non-Program Expenditures | $177.3M | Unusual there, as in 2023 ($135.6M) |

**Debt**
- Row 203 is $730,121,230.35. The City's 2022 report takes $439M of principal out of the approved budget (PDF p. 79), which is 60%, and leaves 40% for interest. Compare that with the $465M repaid in the year (PDF p. 50) and the $523M scheduled for 2022 a year earlier (2021 report, PDF p. 26).
- Economic Development & Culture also has `Debt Charges - Principal`, $137,500 (row 2088).

**Other rows**
- **Development charges:** 5 rows, −$65.7M. **Planning Act:** 13 rows, −$1.6M, of which $1.3M is in Non-Program Expenditures (row 18695). Neither has been checked for 2022.
- **`Contrib - Other`:** row 19277 is −$5.5M at the Toronto and Region Conservation Authority (C18 in 2023). Row 19668 is −$32.1M in Transportation Services.
- **Shelter property rent:** row 9651, $89.7M, beside $29.0M of `Motel/Hotel Rental Charges` (row 9599). See E12 in 2023. Row 14961 is $5.6M in Public Health.
- **Row 13610, `Income Credits`, −$44.0M,** in Toronto Employment & Social Services, the same amount as in 2023.
- **`Contribution From/To Current`:** 12 rows. They net to $2,834.52, but the known-problems file lists fewer. Say whether zero rows explain the difference.
- **Exhibition Place pairs:** $3,801,300 (rows 18543 and 3313) and $969,110 (rows 18548 and 3331). Leave them as published, and disclose them, as in the other years.
- **Large moves from 2023 to explain:** federal support ($287.6M, from $915.5M), recoveries (C07), the special taxes (C13 and C14) and interest on E03 before the debt split.

**Missing documents.** There are no 2022 budget notes in `data/`. For 2023, three kinds settled most of the open corporate rows: the staff report's appendix on corporate reserve draws, the reserve forecast, and the note on parking tags. Find the 2022 versions on the City's site. Look on the Budget Committee's pages and the Executive Committee's, not only Council's. Also look for the budget notes of the programs with large unexplained rows. List each address and what it settles. **Henrik has agreed to the download (2026-12-20).** Save them in `data/budget notes/`, named like the 2023 files there, with the number from the toronto.ca address. Confirm from its first page that each one is for 2022, and say whether it describes the proposed or the approved budget. Then rebuild `data/MANIFEST.sha256` with the command in `CLAUDE.md`, and check that only new lines were added. Use only public pages, and don't ask the City for anything. If a document can't be found, say where you looked.

**Known limits**
- `scripts/export_summaries.py` hasn't been tried on 2022. Try it in a scratch copy if it helps. If it stops, read the tables from the PDF, and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.

**Questions for Henrik:** bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. Compare with the pbrief-004 run (25 minutes of working time, 44 replies, about 99,000 output tokens). Let scripts process the rows and print summaries.

**Deliverable**
- The skill, with the four lessons.
- The 2022 documents in `data/budget notes/`, and the updated `data/MANIFEST.sha256`.
- `mappings/2022.journal-entries.proposed.csv`
- `mappings/2022.classification.proposed.csv`
- `mappings/2022.groups.proposed.csv`
- The Report below, with:
  - the result of the Part 1 check
  - the short statement for 2022, in $ millions, marked as proposed, beside 2023's
  - every check from step 6, with its numbers, including any that fail
  - each 2023 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the documents found, with addresses and what each one settled, and any not found
  - the open questions, each with a recommendation
  - what the skill should learn

**Out of scope**
- Editing `scripts/`, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`. The one exception is saving the 2022 documents and their checksums.
- The approved mappings. If 2022 shows that one of them may be wrong, report it.
- The expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2021 mappings. Use 2021 only to compare.

**Done when**
- Every 2022 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, a coding brief applies the 2022 mappings and corrects the skill.

## Approval

**Downloading the missing 2022 documents: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session. It covers the reserve draws list, the reserve forecast, the parking tags note, and the budget notes of programs with large unexplained rows, from the City's public website.

**The 2022 mappings: approved by Henrik, 2026-12-20,** in the Budgetpedia Agenda session: all 11 as recommended in the Report ("agreed to all 11").

| # | Question | Decision |
|---|---|---|
| 1 | Row 18719, $1,399.1M (C23, R22) | Its own line, "Expected COVID-19 support", with no split |
| 2 | Debt (J04) | 60% principal, 40% interest, an estimate |
| 3 | Row 2088, $137,500 (C24, new) | A transfer, like other debt principal |
| 4 | Row 18262, $3.1M (C25, new) | Lowers expenses. The payers are an inference |
| 5 | Row 18699, $1.45M of fines | Stays revenue |
| 6 | Row 18260, $5.6M (C07) | Lowers expenses, disclosed as unexplained |
| 7 | Rows 18255, 18257, 18259 and 18261, $5.7M together | Stay revenue, disclosed |
| 8 | Shelter rent, row 9651, $89.7M (E12) | Outsourcing |
| 9 | Public Health rent, row 14961, $5.6M | Stays in direct service costs |
| 10 | The Parking Authority's remaining surplus, $7.3M (J03) | To capital |
| 11 | The two reserve forecast figures | Follow the detailed budget, and disclose the difference |

**What the planner's check added**

- **Question 11, debt servicing:** Appendix 3 (PDF p. 1) has $20,200,856 and $9,595,322 of development charges for debt servicing, which add up to row 18254. The forecast has the 2021 file's amount. The Housing Secretariat's $15.0M difference is still unexplained.
- **Question 7, row 18255** ("Contribution From Current") is probably the City's own money. The 12 rows with these labels differ by only $2,834.52 in total. It stays revenue, as in the approved years.

**The approved files** are `mappings/2022.*.csv`, without `.proposed`. No amount or rule differs from the proposals. Eleven reasons were reworded, only to record the decisions.

**How they were checked:** the planner worked out the expected totals with its own code, which also reproduces the approved files for 2023 to 2026. `scripts/normalize_year.py 2022`, run in a scratch copy, passed every check and matched every line. The balance is $0.12.

The output is built by [cbrief-021](cbrief-021-restate-2022.md), which also adds the Report's lessons to the skill.

## Report

**Status:** finished 2026-12-20. Everything below is **proposed**. Henrik has approved none of it.

**In short:** the skill worked on 2022. Every row has one proposed type, every row that isn't a transfer has one proposed group, and the statement balances to $0.12. Of 2023's 58 rules, 57 carry over, seven of them with a new row number. One loses a label that the 2022 file doesn't have. Two rules are new: a debt principal row outside the corporate accounts (C24) and a loan repayment recovery inside the debt line (C25). None is dropped, and all five journal entries carry over. Every category matches the budget book within $1 thousand. One check fails: two figures in the City's reserve forecast don't match the file. There are 11 questions for Henrik.

### Model and usage

- **Model:** claude-fable-5-2, in the session "Next pbrief".
- **At the start:** 3 replies, 1,301 output tokens.
- **When this Report was written:** 48 minutes of working time, 99 replies, 177,740 output tokens. The closing steps after it aren't counted.
- **Compared with pbrief-004** (25 minutes, 44 replies, about 99,000 output tokens): about 1.9 times the working time, 2.2 times the replies and 1.8 times the output. Three things made it larger. Part 1 needed four scratch spreadsheet builds and six break tests. Part 2 needed 12 documents found, downloaded and read. And the context filled up and was summarized once, so some reading was repeated.
- Nothing heavy ran after the four scratch builds. No subagents were used.

### Produced

**Files**

| File | What |
|---|---|
| `.claude/skills/prepare-budget-year/SKILL.md` | Four lessons added (Part 1) |
| `data/budget notes/` | 12 PDFs for 2022, listed under Documents |
| `data/MANIFEST.sha256` | Rebuilt: 146 lines to 158. 12 added, none changed or removed, and `shasum -c` reports no failure. It doesn't have the 34 PDFs that the planner added afterwards |
| `mappings/2022.journal-entries.proposed.csv` | 5 entries, 10 lines |
| `mappings/2022.classification.proposed.csv` | 26 rules |
| `mappings/2022.groups.proposed.csv` | 34 rules |

Every line of the three files has status `proposed`, a reason and a source. Estimates are marked ESTIMATE (the debt split: J04 and E03). Guesses about why are marked INFERENCE, judgements JUDGEMENT, and what no document explains UNEXPLAINED. No script, no approved mapping and nothing in `working/`, `output/` or `data/products/` was changed.

**Part 1**

| Job | Result |
|---|---|
| Four lessons in the skill | Added. Step 4: read the programs' budget notes before saying that money was or wasn't committed. Step 6: when a program's total differs from its notes, compare every category on both sides. Step 8: check that each label in a filter matches something, and look at the page image again after changing a note |
| `export_products.py`, clearer messages (commit `0aa5a99`) | **Pass.** Six ways of breaking the inputs, in a scratch copy, on 2023. Each stopped with `STOPPED, nothing written:` and a plain reason, exit code 1, no traceback and no file written |
| `export_products.py`, rounded "Internal charges" | **Pass, with one thing not looked at.** Scratch builds of 2023 revision 2, 2024 revision 2, 2025 revision 2 and 2026 revision 3 each reported "No figure moved" and "No row has a different label, group or rule" (308, 302, 294 and 283 figures; 20,137, 18,595, 20,562 and 18,044 rows). I didn't open the scratch files to look at the "Internal charges" cell itself |
| `data/products/` | Not written. The scratch build of 2023 needed a change list for revision 2, which I added in the scratch copy only |
| `docs/2025-budget-restated.md`, Exhibition Place's $2.5 million | **Pass.** The 2025 rows and the budget notes agree with the page. Minor: the page cites PDF p. 17 only, and the totals are also on p. 8. Nothing changed |

**Proposed short statement for 2022,** in $ millions, beside the approved one for 2023

| | 2022 proposed | 2023 |
|---|--:|--:|
| Property tax | 4,873.8 | 5,207.7 |
| Provincial support | 2,498.2 | 2,516.7 |
| Federal support | 287.6 | 915.5 |
| User fees and licences | 1,889.5 | 2,153.3 |
| Sale of water | 1,354.2 | 1,388.1 |
| Land transfer tax | 944.0 | 944.0 |
| All other revenue | 697.2 | 951.8 |
| Expected COVID-19 support | 1,399.1 | 932.8 |
| **Revenues** | **13,943.5** | **15,009.8** |
| Direct service costs | 7,507.8 | 7,825.1 |
| Outsourcing | 2,356.9 | 2,794.1 |
| Grants and transfers | 1,924.8 | 2,109.0 |
| Debt interest (estimate) | 292.0 | 341.6 |
| Internal charges | 0.0 | 0.0 |
| Offsets | −145.7 | −183.2 |
| **Expenses** | **11,935.9** | **12,886.6** |
| **Operating surplus** (outside revenue less outside expenses) | **2,007.6** | **2,123.2** |
| Contributions to reserves | 679.1 | 817.7 |
| Contributions from reserves | −453.7 | −552.0 |
| To capital | 1,344.0 | 1,365.8 |
| Parking Authority dividend | 0.0 | 0.0 |
| Debt principal (estimate) | 438.2 | 491.6 |
| **Net internal transfers** | **2,007.6** | **2,123.2** |
| Balance, in dollars | 0.12 | −0.03 |

2022 has 19,714 published rows and 10 journal lines: 772 revenue, 18,402 expense and 550 transfer.

**What differs from 2023.** What the files show:

- **Expected COVID-19 support** is $1,399.1M, against $932.8M. When the budget was set, only $19 million had been secured (Briefing Note 18, PDF p. 3). The City received $850.3M in the end (variance report, PDF pp. 1 and 2).
- **Federal support** is 69% lower. Children's Services has $76.4M against $552.8M, the Housing Secretariat $96.9M against $226.8M, and shelters $86.5M against $107.8M.
- **Outsourcing** is $437M lower. Day Care Services is $557.5M against $998.6M.
- **User fees** are $264M lower. The TTC's are $787.1M against $1,004.4M.
- **All other revenue** is $255M lower, $199M of it in Non-Program Revenues. 2022 has no Vacant Home Tax ($55.0M in 2023). The hotel tax is $16.9M against $69.3M, and all of it is passed on. Investment income is $218.6M against $287.2M.
- **Recoveries under C07** are 35% lower ($79.8M against $123.4M). Non-Program Expenditures row 18700 is $2.35M against $24.8M, and Solid Waste's rows are $1.2M against $21.4M.
- **The debt line** is $730.1M against $833.2M. The split is 60% principal, against 59% in 2023.
- **The Parking Authority's dividend** is $7.1M against $16.5M, and **the special levies** are $233.6M against $292.5M.

**Step 6 checks**

| Check | Numbers | Result |
|---|---|---|
| Every row has one type | 19,714 of 19,714 rows match a rule, and none matches no rule | Pass |
| Every row that isn't a transfer has one group | 772 of 772 revenue lines and 18,402 of 18,402 expense lines, journal lines included. No transfer has a group | Pass |
| The written files give the expected rows and dollars | 60 of 60 rules, read back from `mappings/`. `compare_rules.py 2022` says "Problems: none", and no rule names a label that the file lacks | Pass |
| Balance | Published total −1,003,351,699.34. Journal lines +1,003,351,699.46. Balance 0.12. The three rate programs each come to 0.00 after their entries. The 0.12 is in the other programs as published | Pass (within $1) |
| Journal entries | J04 and J05 each sum to 0.00, and line 1 reverses the source row. Each balancing line's labels are used together in the 2022 file. The three `(2021)` service labels are in the 2021 file for the same program and activity (rows 15428, 10932 and 14248) | Pass |
| Categories against the budget book, Appendix 1.1.5 (PDF p. 106), in $ thousands | Salaries and benefits 6,272,091. Materials and supplies 688,896. Equipment 57,536. Service and rent 2,327,246. Contribution to capital 347,759. Contribution to reserves 370,281. Other expenditures with inter-divisional charges 2,963,752. Provincial subsidies 3,778,385. Federal subsidies 287,582. Contribution from reserves 608,252. Transfers from capital 191,320. Also other subsidies 17,987, licences and permits 126,771, and user fees with donations 1,331,872. The file equals the book on every line. Left out of the file first: the three rate programs, the Toronto Atmospheric Fund (8,975 on each side) and the special levies (233,588) | Pass, every line within $1 thousand |
| Totals against the book's appendices (PDF pp. 99, 101 and 103), in $ thousands | Revenues: 10,340,637 + levy 4,645,212 + special levies 233,588 + Atmospheric Fund 8,975 = 15,228,412, the file's total. Gross: 13,982,497 + 233,588 + 8,975 = 14,225,060, the file's total. Capital & Corporate Financing 232,908 and 1,094,300, Non-Program Expenditures 207,916 and 806,678, Non-Program Revenues 2,974,302 and 250,432: each equals the file. Rate programs: 975,793, 13,157 and 14,401 | Pass. The other programs weren't compared one by one |
| Bridge from published to adjusted | Revenues −15,228,411,832.27, less transfers −552,367,359.17, less rows that lower expenses −665,316,539.30, plus expense rows that lower revenues 158,801,706.39, plus journal −91,600,000.00 = −13,943,526,227.41. Expenses 14,225,060,132.93, less transfers 1,026,953,753.32, less rows that lower revenues 158,801,706.39, plus revenue rows that lower expenses −665,316,539.30, plus journal −438,072,738.21 = 11,935,915,395.71 | Pass. Offsets lower both sides by 824,118,245.69 |
| Each City category's parts add to its total | 16 of 16 categories | Pass |
| Groups add to the type totals | 8 revenue groups: −13,943,526,227.41. 6 expense groups: 11,935,915,395.71 | Pass |
| Internal charges cancel | 312,478,063.64 on each side. E01 is 0.00 over 1,402 rows. The 2022 financial report takes out the same $312M (PDF p. 79) | Pass |
| Corporate reserve list (Appendix 3) against the file | Withdrawals 342,197,343 against rows 18254, 18256, 18695, 18696, 18697 and 18705: 342,197,342.96. Contributions 230,297,148 against rows 200, 202, 5155, 5156, 5157 and 5187 | Pass |
| Reserve forecast against the file, in $ thousands | Development charges: library 4,406, Toronto Water 195 and Office of the Controller 558 match. **Housing Secretariat 45,764 against row 18614's 30,764. Debt servicing 32,341 against row 18254's 29,796.** The 32,341 is the 2021 file's amount (row 213). Planning Act: all six programs match within rounding | **Fails for two rows.** Unexplained. The forecast came with the proposed budget |
| Debt split against other figures | 439 ÷ 730.121 = 60.1%. The City's own interest paid in 2022 was $291M, against the estimate's $292.0M (PDF p. 87) | Consistent |
| Equal and opposite amounts in one program ($500,000 and up, inter-divisional rows aside) | Court Services 18414 and 1719: 2,876,000.00. Exhibition Place 18538 and 3325: 1,057,500.00. Exhibition Place 18543 and 3313: 3,801,300.00. Exhibition Place 18548 and 3331: 969,110.00. Municipal Licensing & Standards 18681 and 5070: 1,284,485.45. Non-Program Revenues 18708 and 5193: 16,875,000.00 | Six pairs. Each is covered by a rule or left as published and disclosed |
| Negative expense rows under the default | 16 rows, −44,000,001.79: Income Credits (row 13610, −44,000,000.00) and cents | Reported, unexplained |
| Shares whose purpose isn't known | Outsourcing, $2,356.9M: Other Expenses $412.3M (17%, 190 rows) and per diems $122.9M (5%). Grants and transfers, $1,924.8M: purchased services for employment $17.8M | Reported |
| Checks that couldn't be done | `scripts/normalize_year.py` needs approved files, so its own checks didn't run. A scratch copy of its matching rules did the work. `scripts/export_summaries.py` wasn't run on 2022, so the book's tables were read from the PDF's text | Not done |

**Rules: reused, changed, dropped or new.** Amounts are the City's signs: revenues negative. Group rules count journal lines.

| Rule | Category | 2022 rows | 2022 $ | 2023 rows | 2023 $ | Result |
|---|---|--:|--:|--:|--:|---|
| C23 | Expected COVID-19 support | 1 | −1,399,071,000.00 | 1 | −932,776,827.90 | reused; names row 18719 (2023: row 5794) |
| C17 | Development charges | 5 | −65,718,806.87 | 7 | −80,322,553.21 | reused |
| C19 | Planning Act contributions | 13 | −1,596,531.73 | 14 | −2,191,653.90 | reused |
| C01 | Contributions from reserves | 137 | −545,287,369.05 | 152 | −643,562,217.07 | reused |
| C02 | Contributions to reserves | 315 | 155,187,617.68 | 202 | 156,009,713.70 | reused |
| C03 | Contributions to reserves | 1 | 1,000,000.00 | 1 | 1,000,000.00 | reused |
| C04 | Contributions to reserves | 80 | 522,869,613.95 | 78 | 660,726,542.90 | reused |
| C05 | To capital | 8 | 347,759,021.69 | 9 | 345,487,472.36 | reused |
| C24 | Debt principal | 1 | 137,500.00 | – | – | **new** |
| C20 | Recoveries from capital | 148 | −207,187,850.33 | 155 | −229,766,996.38 | reused |
| C06 | Inter-divisional | 308 | −312,478,063.64 | 303 | −319,734,333.75 | reused |
| C07 | Recoveries | 81 | −79,791,288.94 | 94 | −123,397,998.29 | reused |
| C08 | Recoveries | 33 | −40,833,626.43 | 33 | −39,881,838.23 | reused |
| C25 | Recoveries | 1 | −3,076,866.00 | – | – | **new** |
| C09 | Discounts received | 15 | −691,684.96 | 17 | −906,366.14 | **changed:** one label left out, because the 2022 file lacks it |
| C10 | User fees | 1 | 75,371,017.00 | 1 | 75,371,017.00 | reused |
| C11 | User fees | 2 | 516,884.44 | 2 | 479,030.65 | reused |
| C12 | Parking Authority dividend | 1 | −7,079,990.12 | 1 | −16,466,196.45 | reused; names row 18726 (2023: row 5800) |
| C13 | Taxation | 2 | 52,183,950.95 | 2 | 39,737,384.44 | reused |
| C14 | Taxation | 1 | 16,875,000.00 | 1 | 27,700,000.00 | reused |
| C15 | Collection and investment costs | 10 | 13,854,854.00 | 10 | 13,699,808.07 | reused |
| C16 | Corporate expenses | 1 | −5,791,000.00 | 1 | −7,520,161.18 | reused |
| C18 | Recoveries | 1 | −5,466,159.00 | 1 | −5,602,812.98 | reused; names row 19277 (2023: row 14471) |
| C22 | Corporate expenses | 1 | −10,000,000.00 | 1 | −5,900,000.00 | reused; names row 18701 (2023: row 5760) |
| D01 | as published | 736 | −12,544,341,595.20 | 771 | −14,059,931,940.08 | reused |
| D02 | as published | 17,811 | 13,039,304,673.22 | 18,270 | 14,110,933,117.50 | reused |

| Rule | Group | 2022 rows | 2022 $ | 2023 rows | 2023 $ | Result |
|---|---|--:|--:|--:|--:|---|
| E01 | Internal charges | 1,402 | 0.00 | 1,375 | 0.00 | reused |
| E11 | Direct service costs | 148 | −207,187,850.33 | 155 | −229,766,996.38 | reused |
| E02 | Offsets | 133 | −145,650,625.33 | 147 | −183,209,176.82 | reused |
| E03 | Debt interest | 3 | 292,048,492.14 | 5 | 341,631,011.94 | reused |
| E04 | Outsourcing | 1 | 46,514,602.56 | 1 | 46,365,470.00 | reused |
| E05 | Grants and transfers | 2 | 27,960,700.00 | 4 | 28,660,000.00 | reused |
| E12 | Outsourcing | 1 | 89,741,694.65 | 1 | 113,111,772.80 | reused; names row 9651 (2023: row 10701) |
| E06 | Direct service costs | 3,890 | 205,086,939.61 | 4,060 | 205,454,864.10 | reused |
| E07 | Outsourcing | 4,102 | 2,220,653,223.54 | 4,207 | 2,634,621,638.10 | reused |
| E10 | Direct service costs | 11 | 16,952,266.77 | 11 | 17,341,513.77 | reused |
| E13 | Direct service costs | 5 | 16,365,213.98 | 5 | 18,239,723.98 | reused |
| E08 | Grants and transfers | 254 | 1,896,832,984.67 | 261 | 2,080,290,181.79 | reused |
| E09 | Direct service costs | 8,450 | 7,476,597,753.45 | 8,645 | 7,813,867,248.63 | reused |
| R22 | Expected COVID-19 support | 1 | −1,399,071,000.00 | 1 | −932,776,827.90 | reused; names row 18719 (2023: row 5794) |
| R01 | All other revenue | 1 | −10,658,500.00 | 1 | −65,733,675.00 | reused; names row 18723 (2023: row 5798) |
| R02 | Land transfer tax | 1 | −944,020,547.41 | 1 | −944,020,547.41 | reused |
| R03 | All other revenue | 2 | −26,391,628.00 | 2 | −79,848,669.57 | reused |
| R04 | All other revenue | 1 | 16,875,000.00 | 1 | 27,700,000.00 | reused |
| R05 | Property tax | 3 | −4,925,975,285.00 | 3 | −5,247,396,261.27 | reused |
| R06 | Property tax | 2 | 52,183,950.95 | 2 | 39,737,384.44 | reused |
| R07 | Provincial support | 92 | −2,406,638,330.85 | 104 | −2,425,101,683.56 | reused |
| R08 | Provincial support | 1 | −91,600,000.00 | 1 | −91,600,000.00 | reused |
| R09 | Federal support | 37 | −287,581,982.32 | 43 | −915,504,106.10 | reused |
| R10 | Sale of water | 11 | −1,354,168,530.16 | 11 | −1,388,083,103.17 | reused |
| R11 | User fees and licences | 3 | 75,887,901.44 | 3 | 75,850,047.65 | reused |
| R12 | User fees and licences | 340 | −1,965,374,213.26 | 347 | −2,229,171,469.10 | reused |
| R13 | All other revenue | 5 | −218,628,953.18 | 5 | −287,225,882.04 | reused |
| R14 | All other revenue | 7 | −138,697,824.09 | 8 | −162,807,296.70 | reused |
| R15 | All other revenue | 1 | −95,379,158.00 | 1 | −96,237,991.00 | reused |
| R16 | All other revenue | 5 | −65,718,806.87 | 7 | −80,322,553.21 | reused |
| R20 | All other revenue | 13 | −1,596,531.73 | 14 | −2,191,653.90 | reused |
| R17 | All other revenue | 10 | 13,854,854.00 | 10 | 13,699,808.07 | reused |
| R18 | All other revenue | 223 | −168,303,223.66 | 233 | −215,771,364.17 | reused |
| R19 | All other revenue | 13 | −2,523,419.27 | 12 | −3,029,890.99 | reused |

No 2023 rule is dropped.

| Entry | Line | 2022 $ | 2023 $ | Category |
|---|---|--:|--:|---|
| J01 | 1 | 975,792,798.53 | 999,369,969.32 | To capital |
| J02 | 1 | 13,157,459.61 | 12,004,002.04 | To capital |
| J03 | 1 | 7,079,990.12 | 16,466,196.45 | Parking Authority dividend |
| J03 | 2 | 7,321,451.20 | 8,977,641.10 | To capital |
| J04 | 1 | −730,121,230.35 | −833,246,370.58 | Debt charges backed out |
| J04 | 2 | 292,048,492.14 | 341,631,011.94 | Debt interest |
| J04 | 3 | 438,072,738.21 | 491,615,358.64 | Debt principal |
| J05 | 1 | 92,324,700.00 | 92,478,400.00 | Contributions from reserves |
| J05 | 2 | −91,600,000.00 | −91,600,000.00 | Provincial gas tax |
| J05 | 3 | −724,700.00 | −878,400.00 | Contributions from reserves |

**Leads**

| Lead | Result |
|---|---|
| Size, balance, totals | Confirmed. 19,714 rows, total −1,003,351,699.34. Toronto Water −975,792,798.53, Solid Waste −13,157,459.61, Parking Authority −14,401,441.32, all other programs 0.12. The workbook is the same file the City offers now (same checksum) |
| Labels and the seven row-named rules | Confirmed. `compare_rules.py 2022 2023 --borrow` said "Problems: none". The rows are 18719 (C23, R22), 18726 (C12), 19277 (C18), 18701 (C22), 9651 (E12) and 18723 (R01). 8 of 690 labels aren't in 2023: 17 rows, $25,000, none named by a rule |
| Row 18719 | Confirmed: the book's COVID-19 Recoveries, 1,399,071 thousand. Expected, not committed, and from two governments |
| Row 18705 | Confirmed: 91,600,000 of provincial gas tax and 724,700 of other draws |
| Row 18726 | Confirmed: the Parking Authority's dividend, the book's 7,080 thousand |
| Row 18723 | Confirmed: the book's Other Tax Revenues, 10,659 thousand. No Vacant Home Tax in 2022 |
| Row 18715 | Confirmed: the land transfer tax, the same amount as in 2023. The book's line is 3,670 thousand higher, as in 2023 |
| Rows 18696 and 18697 | Confirmed as reserve draws. Appendix 3 names the funds |
| Rows 18698 to 18702 | 18698 (fees, 5.79M) and 18701 (sundry, 10.0M) lower expenses, as the skill says. 18702 (tax levy, 6.82M) stays revenue. 18700 (other recoveries, 2.35M) is unexplained. 18699 (fines, 1.45M) is a question |
| Row 5159 | Unexplained. 177.3M of pay in Non-Program Expenditures. It stays an expense |
| Debt | Confirmed. $439M of principal (2022 report, PDF p. 79) gives 60%. The $465M (PDF pp. 50 and 65) is what the City and its agencies paid. The $523M (2021 report, PDF p. 26) is principal only, so it gives no ratio. Row 2088 needs a new rule (C24) |
| Development charges | Confirmed: 5 rows, 65.7M. Two don't match the reserve forecast |
| Planning Act | Confirmed: 13 rows, 1.6M, one of them zero |
| `Contrib - Other`, row 19277 | Confirmed: Toronto Water's payment to the conservation authority, counted twice (payer row 15444, 72.36 apart) |
| `Contrib - Other`, row 19668 | Confirmed as outside money: street furniture advertising, put aside in a reserve fund (row 17838, 10,000 more) |
| Shelter rent, row 9651 | Confirmed: 89.7M, beside the hotel label's 29.0M (row 9599) |
| Public Health, row 14961 | 5.56M of rent in Infectious Diseases. A question |
| Row 13610, `Income Credits` | Unexplained. −44,000,000, the same in 2020 to 2024. The program's 2022 budget notes don't mention it |
| `Contribution From Current` and `To Current` | Corrected. 12 rows net to 2,834.52, and three of them are zero (4398, 18644 and 19400). `notes/known-data-problems.md` lists 5 revenue and 7 expense rows, which is all 12, so it doesn't list fewer |
| Exhibition Place pairs | Confirmed, left as published and disclosed. Its 2022 budget notes show no separate line for City funding |
| Large moves from 2023 | Explained as far as the files go, under "What differs from 2023". Write-offs (C13) are 31% higher, and the files don't say why |

The skill wouldn't have led to four of these: row 2088 (its debt interest group would have taken the row without a word), row 14961, row 19668 and the 2021 report's schedule. It leads to row 13610 only as one of the negative rows under the default.

**Documents.** All 12 are linked from council item 2022.EX30.2. Each address is `https://www.toronto.ca/legdocs/mmis/2022/ex/bgrd/backgroundfile-NNNNNN.pdf`, with the number in the file name. Each is the staff-recommended version, dated January 13, 2022, except Briefing Note 18 (January 28). The budget book is the approved version, and it ties to the file.

| Number | Document | What it settled |
|---|---|---|
| 199451 | Appendix 3, corporate reserve contributions and withdrawals | Its totals equal the approved file's rows within a dollar. It names the funds behind rows 18254, 18256, 18695, 18696 and 18697, and gives the gas tax as exactly 91,600,000 (J05) |
| 199402 | Reserves and reserve funds balance forecast | Development charges and Planning Act money by program. Two figures don't match the file |
| 199495 | Briefing Note 18, continued COVID-19 support | "To date only $19 million in 2022 COVID-19 support funding has been secured" (C23) |
| 199468 | Staff report, tax supported budget | The same COVID-19 wording as the book |
| 199419 | Toronto Public Health | The province had committed full funding for items of 76.6M (C23). The Voluntary Isolation Centre, 12.3M (row 14961) |
| 199378 | Briefing Note 5, parking tags | The book's two parking tag lines: 61,317 is the police unit's 51,971.8 plus 9,345.1, and 89,433 is 88,317.7 plus 1,115.7 |
| 199391 | Toronto and Region Conservation Authority | Names Toronto Water as the payer of $5.466 million (C18) |
| 199420 | Transportation Services | The street furniture money (row 19668) |
| 199439 | Shelter, Support and Housing Administration | "26 temporary shelter sites". It doesn't name row 9651 |
| 199430 | Exhibition Place | Nothing: no separate line for City funding |
| 199406 | Toronto Employment and Social Services | Nothing: no mention of income credits |
| 199401 | Briefing Note 7, reserves | Background only. No proposal cites it |

Not downloaded: the rate programs' budget notes, because the book has their approved summaries. Not found in any document: an explanation of rows 2088, 5159, 13610, 18260, 18262, 18698, 18700 and 18701, or how the COVID-19 support divides between the two governments.

**Departures from the skill and the brief**

- I read `sessions/agenda.md` at the start, before reaching the brief's line that says not to. It can't be undone. Every proposal rests on the files it cites.
- The proposals came from a scratch copy of `normalize_year.py`'s matching rules, as the brief allows. The script itself hasn't run on 2022.
- The comparison with the budget book's programs covers the corporate and rate programs and the totals, not every program.
- The manifest was rebuilt before the planner's 34 PDFs arrived, and not again.
- Skill step 8 and the expected-totals and added-labels files are out of scope, and weren't done.
- Nothing in 2022 suggests that an approved mapping is wrong. One thing to know: 2023's debt interest group (E03) catches two rows labelled as principal (2267 and 2589). Both are zero, so no figure is affected.

### Decisions still needed from Henrik

Each has a recommendation. The proposed files already follow the recommendations.

1. **Row 18719, $1,399.1M of COVID-19 support.** Give it its own line, "Expected COVID-19 support", as in 2023? **Recommended: yes.** The evidence is stronger than in 2023: only $19 million was secured when the budget was set.
2. **Debt split.** 60% principal and 40% interest, an estimate from the 2022 financial report's $439M? **Recommended: yes.** Each percentage point is $7.3M.
3. **Row 2088, $137,500, new rule C24.** Economic Development & Culture has a row labelled as debt principal. Treat it as a transfer, like the rest of the principal? **Recommended: yes.** Otherwise it would be counted as interest.
4. **Row 18262, $3,076,866, new rule C25.** Capital & Corporate Financing has a recovery of loan repayments from the City's agencies. Let it lower expenses? **Recommended: yes.** The payers are an inference, because the paying rows weren't found. The other choice is to leave it as revenue.
5. **Row 18699, $1,450,000 of fines in Non-Program Expenditures.** The skill says to ask. **Recommended: leave it as revenue.** A fine is paid by someone outside the City.
6. **Row 18260, $5,592,786.19 of `Other Recoveries` in Capital & Corporate Financing.** Unexplained, and zero in 2023. **Recommended: let it lower expenses under C07,** like row 18700 in Non-Program Expenditures, and disclose it.
7. **Four other revenue rows inside the book's Debt Charges line:** 18255 ($1,477,508.20), 18257 ($307,391), 18259 ($250,459) and 18261 ($3,670,282). **Recommended: leave them as revenue** and disclose them. The other choice is to let all revenue on that line lower the cost of debt.
8. **Shelter rent, row 9651, $89.7M.** Count it as outsourcing, as in 2023 and 2024? **Recommended: yes.**
9. **Public Health rent, row 14961, $5.56M.** **Recommended: leave it in direct service costs,** where the same label stayed in 2023 ($1.6M). The other choice is outsourcing, like the shelter rent. That it is rooms for the isolation centre is an inference.
10. **The Parking Authority's remaining surplus, $7,321,451.20 (J03 line 2).** Treat it as going to capital? **Recommended: yes.** The 2022 book doesn't say, and the 2024 book does.
11. **The two reserve forecast figures that don't match.** **Recommended: follow the detailed budget,** as decided for 2023, and disclose the difference.

No decision is needed on these, which follow the approved years and are disclosed: the gas tax split of row 18705 (J05), the Exhibition Place pairs, Income Credits (row 13610), and the pay in row 5159.

### What the skill should learn

- **A row labelled as debt principal can sit outside the corporate debt line.** Before grouping, list every row in the Debt Charges sub-category. The debt interest group would otherwise take it without a word.
- **List every revenue row in Capital & Corporate Financing.** In 2022 nine rows add up to the book's Debt Charges revenue (82,908 thousand). Four of them have no rule, and one is a loan repayment recovery.
- **Add up the corporate reserve list before using it.** When Appendix 3's totals equal the file's rows, the recommended list is also the approved one, and it can be cited for the names of the funds.
- **The reserve forecast can disagree with the file and with Appendix 3.** Check it row by row. One 2022 figure is the previous year's.
- **The financial report's budget conversion also lists internal charges.** When that figure equals the file's inter-divisional total, the conversion is of this budget.
- **The budget book has each rate program's own summary.** When the appendix has no note about the rate programs' net amounts, look for "Capital Contribution" on the program's pages.
- **The parking tags note identifies the book's two parking tag lines:** the police unit's amount plus the non-program amount.
- **When a borrowed rule names several labels, leave out any that the year's file lacks.** `compare_rules.py` lists them.
- **Say which version each document is.** The budget notes on the council item are the recommended ones. The budget book is the approved one.
- **Fines in Non-Program Expenditures:** add them to the skill's paragraph on unexplained revenue there, once Henrik decides.
- **The PDF text tool** runs with `osascript -l JavaScript`, not `node`. Page images need poppler, which isn't installed.
- **For the next brief:** put the list of files not to read at the top, before the first instruction. And give jobs like Part 1 a brief of their own.

## Review

_(only if Henrik asks for one)_
