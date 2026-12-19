---
title: Build the rule comparison tool, then propose the 2023 mappings
status: done
written: 2026-12-19
depends_on: none. Can run at the same time as cbrief-015 and cbrief-016
---

# pbrief-004: Build the rule comparison tool, then propose the 2023 mappings

## Brief

**Goal:** proposed mappings for 2023, ready for Henrik to approve, and a small kept tool that compares a year's rules with an approved year's. This is also the skill's first test on a year whose labels are written differently, so record where it falls short.

Henrik asked for this brief on 2026-12-19. No 2023 mapping has been approved.

**Run it in a fresh session,** one that hasn't worked on 2024, 2025 or 2026. Do Part 1 first. In Part 2, follow the skill as written, steps 1 to 7. Where it doesn't fit 2023, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method. cbrief-016 may add two lessons to it while this runs. Read it once at the start, and don't edit it.
- The approved 2024, 2025 and 2026 files in `mappings/`, as models for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2023 rows before reusing it.
- The Approval sections of `pbrief-002-test-skill-on-2025.md` and `pbrief-003-plan-2024.md`, for decisions that may apply again.
- `working/2023.operating-budget.csv` and the City's 2023 workbook. Other years' working files, where years are compared.
- The PDFs in `data/`, for 2023 and for any other year the skill names.
- `ai-scripts/`, and `notes/known-data-problems.md`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, the rest of pbrief-002 and pbrief-003, `docs/`, and the other files in `notes/`. They would hide gaps in the skill. `CLAUDE.md` loads by itself. In the Report, list what you took from it, or from the leads below, that the skill alone wouldn't have told you.

### Part 1: the comparison tool

Two planning sessions each wrote a throwaway version of this. Write one to keep, in `ai-scripts/`, with a row in `ai-scripts/README.md`.

- **What it prints:** for each rule in one year's classification and groups files (proposed or approved), the rows and dollars it matches, beside the same rule's rows and dollars in an approved year.
- **What it flags:** rules that match nothing, and rules that moved by more than 25% and $5 million.
- **Labels:** it lists labels that are in one year and not the other, with their dollars, and can take a table of label pairs (see Part 2).
- **It only reads.** It writes nothing in the repository, and it uses the same matching as `scripts/normalize_year.py`, so that the two can't disagree.
- **Proof:** run it on 2024, 2025 and 2026. It must reproduce every rule's `expected_rows` and `expected_amount` in the approved files. Then change one rule in a scratch copy, and show that the tool reports the difference.

### Part 2: 2023

**Start with the labels.** The City wrote most commitment item labels differently in 2022 and 2023. For example, 2023 has "Provincial Grants & Subsidies" and "Contrib From Dev Chg Reserve Funds", where 2024 has "Prov Grants/Subs" and "Cont Frm Dev Chg Rf". Only 193 of the 688 labels in 2023 are also in 2024, and only 16 of the 64 that the 2024 rules name. A rule copied from 2024 can therefore match nothing without an error.

| Year | Labels | Also in the next year | Also in 2024 |
|---|---:|---:|---:|
| 2019 | 709 | 668 | 655 |
| 2020 | 681 | 672 | 661 |
| 2021 | 679 | 195 | 658 |
| 2022 | 690 | 682 | 193 |
| 2023 | 688 | 193 | 193 |
| 2024 | 673 | 673 | – |

So 2022 and 2023 are the odd years, and 2019 to 2021 are written like 2024. Propose a table that pairs the labels, `mappings/label-pairs.2022-2023.proposed.csv`, with the 2022/2023 label, the label in the other years, the reason, the source, and how sure the pair is.

- **Cover first** the labels that the approved rules name, then the largest of the rest. Say how many labels and how many dollars are left unpaired. Don't guess in order to finish the list.
- **Don't pair on spelling alone.** Compare the program, service, sub-category and amounts on both sides. Two labels can look alike and differ in scope: "Motel/Hotel Rental Charges" is $21.4M in 2023, and "Motel/Hotel Rent Chg" is $31.0M in 2024.
- **The pairs help to find rows.** The 2023 rules still name the City's 2023 labels, exactly as the file has them.
- Each pair is a judgement, so Henrik approves the table. Later it also serves 2022 and the combined table.

**Other leads.** The planner looked at these briefly. They are leads, not findings. Check each one. The skill should lead you to most of them by itself. If it doesn't, say so in the Report.

- **Size and balance:** 20,127 rows, expenses of $15,431.1M and revenues of $16,468.0M. The gap is −$1,036,817,808.94: Toronto Water −$999,369,969.32, Solid Waste −$12,004,002.04, Toronto Parking Authority −$25,443,837.55, and 3 cents in everything else. It matches Council's decision (2023.MPB4.1, PDF p. 5) and the budget book (PDF p. 99). About 170 rows have stray spaces in a label.
- **Budget book:** totals on PDF p. 8, with the special levies left out; the main table on p. 99; the tables of expenditures and revenues on pp. 101 and 103. Look at images of these pages, because their columns don't come out in order as text.
- **Row 5794, `Provincial Grants & Subsidies` in Non-Program Revenues, −$932.8M.** This is the largest open question. It may be provincial COVID-19 support. Compare it with the book's COVID-19 Recoveries line and the agenda items. Say what the files show, and keep it apart from the inference.
- **Row 5780, a reserve fund draw of $92.5M** in Non-Program Revenues. In 2024 the similar row held $91.6M of provincial gas tax, and a remainder.
- **Row 5754, a reserve fund draw of $173.5M** in Non-Program Expenditures.
- **Row 5725, $135.6M of salaries** in Non-Program Expenditures. That is unusual there.
- **Rows 5756, 5759, 5760 and 5761:** revenue inside Non-Program Expenditures (fees $7.5M, Other Recoveries $24.8M, sundry $5.9M, tax levy $6.8M). Look at each one by itself.
- **Debt:** row 220 is $833.2M. The 2023 financial report (PDF p. 40) shows $523M of long-term debt repaid in 2023 and $465M in 2022. Look for its conversion of the approved budget, which the skill prefers.
- **Capital & Corporate Financing:** `Contribution To Capital` is $343.7M (row 218). Its category is $345.5M for the whole file, and only $1.8M in 2024. 2024 has a large contribution to reserve funds that 2023 lacks, so the City may have changed the route.
- **Capital recoveries:** −$229.8M under `Transfers From Capital`, listed as revenue.
- **Development charges:** 7 rows, −$80.3M. No label names the Planning Act.
- **Parking Authority dividend:** row 5800 is −$16.5M, less than the Authority's surplus. The label `Transfers From Parking Auth` is also in City Clerk's, Corporate Real Estate, Economic Development, Legal and Transportation (rows 692, 1840, 3040, 5082 and 20037). Those may be something else.
- **Row 15158, `Income Credits`, −$44.0M,** in Toronto Employment & Social Services: the only negative expense over $3M outside the recoveries between divisions. 2023 has no large vacancy adjustment like 2024's.
- **`Contribution From/To Current`:** rows 5057, 5067 and 15967, all small.

**Known limits**
- **The 56 budget notes for 2023 are staff's recommended budget,** not what Council approved. Use Council's decisions (2023.MPB4.1, CC4.1 and CC4.2) for the approved figures.
- `scripts/export_summaries.py` hasn't been tried on 2023. You can try it in a scratch copy. If it stops, read the tables from the PDF, and don't fix the script here.
- `scripts/normalize_year.py` needs approved files. Use throwaway scripts in the scratch folder to apply the proposals and get totals.

**Questions for Henrik:** none before starting. Bring them together at step 7, each with a recommendation, with row 5794 and the label pairs first. Send them to the Budgetpedia Agenda session if it's open.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start, after Part 1 and at the end. Compare Part 2 with the pbrief-003 run. Let scripts process the rows and print summaries.

**Deliverable**
- The tool in `ai-scripts/`, with its row in `ai-scripts/README.md`.
- `mappings/label-pairs.2022-2023.proposed.csv`
- `mappings/2023.journal-entries.proposed.csv`
- `mappings/2023.classification.proposed.csv`
- `mappings/2023.groups.proposed.csv`
- The Report below, with:
  - the tool's proof on the three approved years
  - the label pairs: how many, their dollars, how sure, and what is left
  - row 5794: the evidence, the choices and the recommendation
  - the short statement for 2023, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2024 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill, `scripts/`, `CLAUDE.md`, or anything in `data/`, `working/` or `output/`.
- The approved mappings. If 2023 shows that one of them may be wrong, report it.
- The approved, expected-totals and added-labels files, the explanation page and the spreadsheet. They follow Henrik's approval.
- The 2022 mappings. Use 2022 only to compare.
- Downloading documents. If one is needed, say which and ask first. Nothing is to be requested from the City.

**Done when**
- The tool reproduces the approved years' expected rows and amounts.
- Every 2023 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed pair, entry and rule has a reason and a source, and estimates are marked.
- Every lead above is confirmed, corrected or reported as unexplained.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2023 mappings.

## Approval

_(Henrik's decisions, with the date)_

## Approval

**Approved by Henrik, 2026-12-19**, in the Budgetpedia Agenda session: all ten as recommended in the Report, including finding and downloading the missing documents.

The documents were read after the approval. They changed no figure, but they changed some of the reasons, as noted here.

| # | Question | Decision | What the City's other documents added |
|---|---|---|---|
| 1 | Row 5794, $932.8M (C23, R22) | Its own line, "Expected COVID-19 support", with no split | – |
| 2 | The label pairs | All 496, with the confidence column kept. Keep the City's label beside the paired one | – |
| 3 | Row 5775, $768,000 (C15) | A collection cost | – |
| 4 | Rows 5756, 5759 and 5760 (C16, C07, C22) | They lower expenses, disclosed as unexplained. Row 5761 stays revenue | Nothing. Still unexplained |
| 5 | Debt (J04) | 59% principal, 41% interest, an estimate | – |
| 6 | Shelter property rent, $113.1M (E12) | Outsourcing | – |
| 7 | General financial expenses, $18.2M (E13) | Direct service costs | – |
| 8 | Public Health row 16719, $5.95M (C08) | An offset, as labelled | – |
| 9 | Exhibition Place row 3630, $969,110 | Revenue for now, disclosed. Decide for all years together | – |
| 10 | The missing documents | Find and download them | **Found,** and listed below |

**What the documents show**

- **The gas tax is confirmed (J05).** The City's list of corporate reserve draws has $91,600,000 from the gas tax fund, $544,600 from the sick leave fund and $333,800 from the police sick pay fund. Together they equal row 5780 to the dollar. It's no longer an inference.
- **Row 5754 ($173.5M) is explained, and the Report was wrong about part of it.** The row equals six draws on that list: insurance, employee and retiree benefits, sick leave, workers compensation, innovation, and $300,000 of development charges. It doesn't include the $14.1M for planning applications under Bill 109. The staff report says that this money moves from the corporate accounts to the programs once the budget is approved (PDF pp. 4 and 10). City Planning's row 1296 ($6,686,900) equals its $6.487M share plus $200,000 from a technology fund, within rounding.
- **The development charges (C17) match the reserve forecast,** except row 221, which is $0.8M less than the forecast's debt servicing draws.
- **Rows 221, 223 and 224 aren't fully explained.** They come to $134.7M. The list names nine funds for debt servicing, $155.8M in all, which is $21.1M more. No document found says why.
- **The doubt about Planning Act row 2990 is confirmed (C19).** The forecast shows $1.78M of it as coming from the Land Acquisition fund, as in 2024. The detailed budget's label is followed.
- **The $300,000 of development charges inside row 5754 stays a transfer,** as $0.8M did in 2024, because the row's label names no source. Disclose it on the page.

**The documents,** in `data/budget notes/` with checksums. They came with the proposed budget, so the approved amounts may differ.

- the staff report's Appendix 3, on corporate reserve contributions and draws, and the version that came with the Mayor's proposed budget. The draws are the same in both
- Briefing Note 14 on reserves, and its appendix with the reserve forecast
- Briefing Note 2 on parking tags

**The approved files** are `mappings/2023.*.csv` and `mappings/label-pairs.2022-2023.csv`, without `.proposed`. No amount differs from the proposals in the Report.

**How they were checked:** the planner worked out the expected totals with its own code, which also reproduces the approved files for 2024, 2025 and 2026. `scripts/normalize_year.py 2023`, run in a scratch copy, passed every check and matched every line. The balance is −$0.03.

The output is built by [cbrief-018](cbrief-018-restate-2023.md), which also adds the Report's nine lessons to the skill.

## Report

**Status:** finished 2026-12-19. Everything below is **proposed**. Henrik has approved none of it.

**In short:** the skill worked on 2023. Every row has one type, every row that isn't a transfer has one group, and the statement balances to −$0.03. Of the 58 rules, 55 carry over from 2024 with at most a new spelling or row number, one gains a label, and two are new. Row 5794 is the COVID-19 support that the City expected from both the provincial and federal governments. Most of it never arrived. The label table has 496 pairs, 20 of them uncertain. There are 10 questions for Henrik.

### Part 1: the comparison tool

`ai-scripts/compare_rules.py YEAR [OTHER]` prints each rule's rows and dollars beside the same rule's in an approved year. It uses the matching functions in `scripts/normalize_year.py`, and it only reads. It exits with an error when a rule differs from its own expected figures, matches nothing it should, or leaves a row without a rule. `--pairs` takes the label table, and `--borrow` applies another year's rules.

| Proof | Result |
|---|---|
| Approved rules reproduced | 2024: 58 of 58. 2025: 56 of 56. 2026: 51 of 51 |
| Row-by-row assignments against `output/` | 18,595, 20,562 and 18,044 rows, none different |
| Scratch copy, one label misspelled in rule C10 | Reported: no rows, where 1 row and $75,371,017.00 were expected |
| Scratch copy, one of C08's 16 labels misspelled | Reported: 29 rows instead of 31 |
| Scratch copy, rule E09 deleted | Reported: 8,906 rows and $8,996,616,322.34 without a group |
| Scratch copy, C20's category respelled | Reported: no rows instead of 175, and 175 rows without a group |
| Scratch copy of these 2023 proposals, one label in C15 misspelled | Reported in all four rules affected |

**What it can't see:** a row that should have its own rule but falls into a default. See row 5775 below.

### Label pairs

`mappings/label-pairs.2022-2023.proposed.csv` has **496 pairs**. 489 of the labels are in 2023. The other 7 are only in 2022.

| How sure | Meaning | Pairs | 2023 dollars, signs ignored | Named by the approved rules |
|---|---|---:|---:|---:|
| High | The same amount, to the cent, in two or more of the same places in a neighbouring year, or in one place if it is $1,000 or more | 391 | $11,395.5M | 36 |
| Medium | Same sub-category or shared place, and totals within 25% of a neighbouring year | 85 | $8,227.5M | 7 |
| Low | Only the name and the place support it | 20 | $51.1M | 1 |

- **Not in the table:** 196 of the 688 labels ($12,313.6M) are spelled the same in both, so they need no pair.
- **Left unpaired:** three 2023 labels, five rows, zero dollars (Semi Private Medical, Summer Camps, Fringe Benefits Redistributed). In 2022 also Hardware.
- **Medium includes the largest labels,** such as regular pay ($4,918.8M), the land transfer tax and nonprofit subsidies. They change every year, so no amount repeats to the cent. The names leave little doubt.
- **The largest low pairs:** Motel/Hotel Rental Charges ($21.4M), Utility Cut Repair Recoveries ($12.5M), F/P/M-Provincial Contribu ($4.5M), Contracted Services - Road Maintenance ($4.2M) and IDR - Affordable Housing ($2.9M). Only the utility cut pair is named by a rule (C08). Transportation's budget notes explain why its amount falls in 2024.
- **Eight pairs join two labels to one.** 2022 and 2023 have separate standby labels for road ploughing, sanding and salting, and sidewalk ploughing. They also split overpaid assistance into Family and EI.
- **A trap:** `Late Payment Charges` in 2022 and 2023 is `Late Pymnt Charges` elsewhere. `Late Payment Charges - Ar Invoices` is the one that matches `Late Payment Charges` elsewhere. Pairing by spelling alone would swap them.

**What the pairs prevent:** 2024's rules, applied to 2023 unchanged, leave 20 rules with no rows and 158 rows (−$1,283.1M) without a rule. With the pairs, every row has a rule, and only the gas tax rule matches nothing, because it needs its journal entry.

### Row 5794: −$932,776,827.90

**What the files show**
- The row is Non-Program Revenues, `Provincial Grants & Subsidies`. It equals the budget book's COVID-19 Recoveries line, 932,777 thousand (PDF pp. 99 and 103).
- The book says the budget "was balanced based on the expectation of continued COVID-19 support funding from the Government of Canada and Province of Ontario with a total funding amount of $933 million" (PDF p. 87).
- The staff report says the same, and that capital funding would have to be redirected if the money wasn't fully received (PDF pp. 7 to 9).
- The shelter program's budget notes say that its 2023 revenue is in the Non-Program Revenue Budget and has "yet to be confirmed by the provincial and federal governments" (PDF p. 22).
- The year-end variance report divides the $932.8M by use: transit 366.4, shelters 317.2, public health 87.4 and other 161.8. The City received $109.9M, and offsets came to $83.6M. A reserve covered the other $739.3M (PDF p. 2, table 2).

**What no document found shows:** how much was expected from each government. There is little inference here, because the amounts match and the text is plain. The City's label, "Provincial", is wrong.

| Choice | Provincial support ($M) | Its own line ($M) | Total revenues ($M) |
|---|---:|---:|---:|
| (a) Provincial support, as labelled | 3,449.5 | – | 15,009.8 |
| **(b) Its own line, "Expected COVID-19 support" (recommended)** | 2,516.7 | 932.8 | 15,009.8 |
| (c) Split between the governments | unknown | – | 15,009.8 |

**Recommendation: (b),** with rules C23 and R22 and the flag "expected, not committed; federal and provincial". It stays revenue, because the approved budget relied on it. Choice (a) would put federal money in the provincial line. Choice (c) would need an invented ratio. 2024's expected shelter money (C21) is a precedent for the flag, but that money went under Federal support because its payer was clear.

The choice doesn't change the surplus. A reader still needs to know that **44% of 2023's operating surplus is this money.** Without it, the surplus would be $1,190.5M.

### Proposed statement, 2023

**Proposed, not approved.** Statement base: City of Toronto budgets. $ millions.

| | 2023 proposed | 2024 approved |
|---|---:|---:|
| Property tax | 5,207.7 | 5,678.5 |
| Provincial support | 2,516.7 | 2,946.0 |
| Expected COVID-19 support | 932.8 | – |
| Federal support | 915.5 | 1,160.1 |
| User fees and licences | 2,153.3 | 2,317.7 |
| Sale of water | 1,388.1 | 1,453.6 |
| Land transfer tax | 944.0 | 880.1 |
| All other revenue | 951.8 | 991.1 |
| **Revenues** | **15,009.8** | **15,427.0** |
| Direct service costs | 7,825.1 | 8,311.9 |
| Outsourcing | 2,794.1 | 2,962.7 |
| Grants and transfers | 2,109.0 | 2,333.7 |
| Debt interest (ESTIMATE) | 341.6 | 380.8 |
| Offsets | −183.2 | −200.9 |
| Internal charges | 0.0 | 0.0 |
| **Expenses** | **12,886.6** | **13,788.1** |
| **Operating surplus** | **2,123.2** | **1,638.9** |
| Debt principal (ESTIMATE) | 491.6 | 525.9 |
| To capital | 1,365.8 | 1,067.6 |
| To reserves | 817.7 | 1,147.3 |
| From reserves | −552.0 | −1,101.9 |
| Parking dividend | 0.0 | 0.0 |
| **Net internal transfers** | **2,123.2** | **1,638.9** |

**What differs from 2024**
- **The surplus is $484.3M higher, mostly because of how the two budgets filled their gaps.** 2023 counted on COVID-19 money, which is revenue. 2024 drew far more from reserves, which isn't.
- **Capital and reserves aren't comparable line by line.** In 2023, $343.7M of capital from current is labelled as a contribution to capital (row 218). In 2024, the City labels it as a contribution to a reserve fund. Add the two lines before comparing.

### Questions for Henrik

1. **Row 5794, $932.8M:** give it its own line, "Expected COVID-19 support", with no split? **Recommended.**
2. **The label pairs:** approve all 496, with the confidence column kept? **Recommended.** The 20 low ones are $51.1M, and only one affects a rule. Keep the City's own label beside the paired one in any combined table, above all for the eight pairs that join two labels.
3. **Row 5775, `Permit & License Fees`, $768,000, in Non-Program Revenues:** add it to the collection and investment costs (C15)? **Recommended.** With it, those rows match the book's lines to within $1 thousand. 2024 has no such row.
4. **Unexplained revenue inside Non-Program Expenditures:** keep the 2024 treatment? Fees ($7.5M, row 5756), sundry ($5.9M, row 5760) and Other Recoveries ($24.8M, row 5759) would lower expenses, disclosed as unexplained. The Tax Levy ($6.8M, row 5761) would stay revenue. **Recommended.** No 2023 document explains them.
5. **Debt: 59% principal, 41% interest (ESTIMATE)?** **Recommended.** It comes from the 2023 financial report's conversion, the skill's first choice. Payments made in 2023 give 44.6% interest, but $80M of that is Toronto Community Housing's. Each point moves $8.3M between interest and principal.
6. **Shelter property rent, $113.1M (row 10701):** Outsourcing, as in 2024 (E12)? **Recommended.** The evidence is a little stronger: the program's budget notes say that its COVID-19 shelter costs include room rents, though they don't name the row.
7. **General financial expenses, $18.2M (E13):** Direct service costs, as in 2024? **Recommended.** I ask because the amount more than doubles in 2024, and no document found says why. The TTC's share goes from $17.5M to $39.6M.
8. **Public Health row 16719, $5.95M, `Recoveries From Province`:** leave it as an offset (C08)? **Recommended,** because the City labels it a recovery and every approved year treats the label that way. The other view is that it's provincial money for COVID-19 nurses in schools. That would add $5.95M to both provincial support and expenses.
9. **Exhibition Place row 3630, $969,110:** leave it as revenue for now, disclose it, and decide for all years together? **Recommended.** The program's budget notes call it City funding, so the City may be counting its own money as revenue and as an expense. The same amount is there in 2019 to 2025, including the approved 2024 and 2025, and 2026 has $1.7M under the same sub-category.
10. **Three documents aren't in the project for 2023:** may a session look for them on the City's website and download them? They are the staff report's Appendix 3 (corporate reserve draws by fund, possibly the same as the book's Briefing Note 14), the reserve forecast, and the parking tags note. **Recommended, before the explanation page is written.** They could show which funds are behind $271.7M of unnamed draws (rows 5754, 223 and 224), and whether any of it is outside money.

### Step 6 checks

I checked the proposals with separate code that reads the City's workbook directly. The same code, run on 2024, reproduces the approved statement to the cent.

| Check | Result |
|---|---|
| Working file against the workbook | Pass. 20,127 of 20,127 rows identical |
| Workbook against the City's current download | **Not done.** I relied on `notes/known-data-problems.md`, which says that all eight matched on 2026-12-19 |
| Rows classified | Pass. 20,127, each once |
| Published total plus balancing entries | Pass. −1,036,817,808.94 + 1,036,817,808.91 = −$0.03 |
| Each split entry | Pass. J04 and J05 are exactly zero |
| Each rate-supported program after its entry | Pass. All three exactly zero |
| Inter-divisional charges plus recoveries | Pass. ±319,734,333.75, exactly zero |
| Surpluses | Pass. Water 999,370, Solid Waste 12,004 and Parking 25,444 thousand, with revenue and gross expenditure matching too. Water also matches Council's decision (2023.MPB4.1, PDF p. 5) |
| Capital from current | Pass. Rows 217 and 218 are 344,720 thousand. Revenue 150,000 |
| Debt charges | Pass, with one line moved. Rows 221, 223 and 224 equal the book's revenue, 134,650 thousand. The book's 838,836 of expenditure is row 220 (833,246) plus 5,590 of row 219 |
| Each program, corporate ones included | Pass. Revenue and gross expenditure match the book (PDF pp. 98 to 103) within rounding |
| Total revenues | Pass, once one program is added. 16,467,962 = the book's 16,166,079 + special levies 292,483 + **Toronto Atmospheric Fund 9,400** thousand |
| Each category, without the rate-supported programs | **Two differ, and the same program explains both.** Salaries are 3,300 and Service And Rent 6,100 thousand above the book (PDF p. 106). Sundry revenue is 9,400 above. The rest match within rounding |
| Offsets | Pass. They lower revenues and expenses by the same 889,697,747.11 and leave the surplus at 2,123,228,483.02 |
| Rows grouped | Pass. All 19,687 revenue and expense rows, once. No transfers |
| Groups | Pass. They add up to total revenues and total expenses |
| Each of the City's categories | Pass. 16 categories, all to the cent |
| Totals on pages and spreadsheets | Not applicable yet |

**The Toronto Atmospheric Fund** (rows 14473 to 14476) is in the workbook but not in the budget book. Its own budget notes show the same $9.4M.

**The category check can't find the gas tax this year.** The 2023 book counts it as a reserve draw, so provincial subsidies match exactly without it.

**Unexpected signs:** 22 negative expenses, −$44,270,002.16: Income Credits (row 15158, −$44.0M), Gapping (row 197, −$270,000) and cents. One positive revenue, $1.00 (row 14410).

**Purpose not known:** $426.5M of outsourcing (15.3%) is labelled only Other Expenses. Of all other revenue, $91.4M (9.6%) is Sundry Revenue and $37.3M (3.9%) is Contrib - Other.

**Equal amounts with opposite signs inside a program:** seven pairs over $0.5M, and none hides a draw on reserves.

### The 2024 rules on 2023

Amounts in $ millions, with the City's signs. "Spelling" means that the same labels are named as 2023 writes them.

| Rule | What it covers | 2023 rows | 2023 amount | 2024 rows | 2024 amount | Status |
|---|---|---:|---:|---:|---:|---|
| C23 | Expected COVID-19 support | 1 | −932.8 | – | – | **New** |
| C17 | Development charges | 7 | −80.3 | 6 | −73.9 | Reused, new spelling |
| C19 | Planning Act contributions | 14 | −2.2 | 14 | −2.2 | Reused, new spelling |
| C01 | Contributions from reserves | 152 | −643.6 | 121 | −1,193.5 | Reused |
| C02 | Contributions to reserves | 202 | 156.0 | 184 | 155.5 | Reused, new spelling |
| C03 | Contributions to reserves | 1 | 1.0 | 1 | 287.0 | Reused, new spelling |
| C04 | Contributions to reserves | 78 | 660.7 | 74 | 704.8 | Reused |
| C05 | To capital | 9 | 345.5 | 3 | 1.8 | Reused |
| C20 | Recoveries from capital | 155 | −229.8 | 145 | −250.2 | Reused, new spelling |
| C06 | Inter-divisional | 303 | −319.7 | 293 | −313.9 | Reused |
| C07 | Recoveries | 94 | −123.4 | 94 | −158.4 | Reused |
| C08 | Recoveries | 33 | −39.9 | 30 | −22.5 | Reused, new spelling |
| C09 | Discounts received | 17 | −0.9 | 17 | −0.9 | Reused, new spelling |
| C10 | User fees | 1 | 75.4 | 1 | 75.4 | Reused, new spelling |
| C11 | User fees | 2 | 0.5 | 2 | 0.5 | Reused |
| C12 | Parking Authority dividend | 1 | −16.5 | 1 | −22.0 | Reused, new spelling and row number |
| C13 | Taxation | 2 | 39.7 | 2 | 37.1 | Reused |
| C14 | Taxation | 1 | 27.7 | 1 | 31.7 | Reused, new spelling |
| C15 | Collection and investment costs | 10 | 13.7 | 9 | 13.8 | **Changed:** Permit & License Fees added |
| C16 | Corporate expenses | 1 | −7.5 | 1 | −7.5 | Reused, new spelling |
| C18 | Recoveries | 1 | −5.6 | 1 | −5.7 | Reused, new row number |
| C22 | Corporate expenses | 1 | −5.9 | 1 | −5.9 | Reused, new row number |
| D01 | as published | 771 | −14,059.9 | 684 | −15,167.4 | Reused |
| D02 | as published | 18,270 | 14,110.9 | 16,899 | 15,079.0 | Reused |
| C21 | Expected federal shelter funding | – | – | 1 | −250.3 | **Dropped** |
| E01 | Internal charges | 1,375 | 0.0 | 1,314 | 0.0 | Reused |
| E11 | Direct service costs | 155 | −229.8 | 145 | −250.2 | Reused |
| E02 | Offsets | 147 | −183.2 | 144 | −200.9 | Reused |
| E03 | Debt interest | 5 | 341.6 | 3 | 380.8 | Reused |
| E04 | Outsourcing | 1 | 46.4 | 1 | 47.3 | Reused, new spelling |
| E05 | Grants and transfers | 4 | 28.7 | 2 | 29.3 | Reused, new spelling |
| E12 | Outsourcing | 1 | 113.1 | 1 | 101.3 | Reused, new spelling and row number |
| E06 | Direct service costs | 4,060 | 205.5 | 3,686 | 203.7 | Reused |
| E07 | Outsourcing | 4,207 | 2,634.6 | 3,859 | 2,814.1 | Reused |
| E10 | Direct service costs | 11 | 17.3 | 13 | 18.0 | Reused, new spelling |
| E13 | Direct service costs | 5 | 18.2 | 5 | 40.9 | Reused, new spelling |
| E08 | Grants and transfers | 261 | 2,080.3 | 237 | 2,304.3 | Reused |
| E09 | Direct service costs | 8,645 | 7,813.9 | 8,073 | 8,299.4 | Reused |
| R22 | Expected COVID-19 support | 1 | −932.8 | – | – | **New** |
| R01 | All other revenue | 1 | −65.7 | 1 | −65.2 | Reused, new row number |
| R02 | Land transfer tax | 1 | −944.0 | 1 | −880.1 | Reused, new spelling |
| R03 | All other revenue | 2 | −79.8 | 2 | −92.9 | Reused, new spelling |
| R04 | All other revenue | 1 | 27.7 | 1 | 31.7 | Reused, new spelling |
| R05 | Property tax | 3 | −5,247.4 | 3 | −5,715.6 | Reused, new spelling |
| R06 | Property tax | 2 | 39.7 | 2 | 37.1 | Reused |
| R07 | Provincial support | 104 | −2,425.1 | 85 | −2,854.4 | Reused |
| R08 | Provincial support | 1 | −91.6 | 1 | −91.6 | Reused |
| R09 | Federal support | 43 | −915.5 | 32 | −909.8 | Reused |
| R10 | Sale of water | 11 | −1,388.1 | 11 | −1,453.6 | Reused |
| R11 | User fees and licences | 3 | 75.9 | 3 | 75.9 | Reused, new spelling |
| R12 | User fees and licences | 347 | −2,229.2 | 336 | −2,393.6 | Reused |
| R13 | All other revenue | 5 | −287.2 | 4 | −276.8 | Reused |
| R14 | All other revenue | 8 | −162.8 | 6 | −200.0 | Reused |
| R15 | All other revenue | 1 | −96.2 | 1 | −98.6 | Reused |
| R16 | All other revenue | 7 | −80.3 | 6 | −73.9 | Reused, new spelling |
| R20 | All other revenue | 14 | −2.2 | 14 | −2.2 | Reused, new spelling |
| R17 | All other revenue | 10 | 13.7 | 9 | 13.8 | Reused |
| R18 | All other revenue | 233 | −215.8 | 191 | −223.3 | Reused |
| R19 | All other revenue | 12 | −3.0 | 11 | −3.5 | Reused |
| R21 | Federal support | – | – | 1 | −250.3 | **Dropped** |

**Rules that moved by more than 25% and $5 million**

| Rule | Why | Evidence |
|---|---|---|
| C01, draws on reserves | 2024 has a $321.4M draw in Non-Program Revenues that 2023 lacks | The workbooks |
| C03 and C05, reserves and capital | The City relabelled capital from current in 2024 | Budget book PDF p. 101, and the same row in 2019 to 2022 |
| C08, named recoveries | Utility cut repair was phased out, nurses in schools ended, and funeral recoveries fell | Two sets of budget notes. Nothing explains funerals ($2.4M to $0.4M) |
| C12, Parking dividend | $16.5M in 2023, $22.0M in 2024 | Both budget books |
| E13, general financial expenses | The TTC's share more than doubled in 2024 | **None found.** Question 7 |

### The leads

| Lead | Finding |
|---|---|
| Size and balance | **Confirmed,** with one correction: 165 rows have stray spaces, not about 170 |
| Row 5780, $92.5M | **Settled, as an inference.** $91,600,000 of gas tax and $878,400 of other draws, as in 2024 (J05). The book's 91,600 thousand is under Non-Program Revenues, that program's total matches, and this is its only reserve draw |
| Row 5754, $173.5M | **Partly explained.** The book's Programs Funded from Reserve Funds is 166,705 thousand, $6.8M less. It includes $14.1M for planning applications under Bill 109. No document names the other funds. Stays a transfer |
| Row 5725, $135.6M of salaries | **Unexplained.** It was $51.1M in 2021, $177.3M in 2022 and $247.6M in 2024. INFERENCE: it includes parking tag enforcement (62,515 thousand) and employee liabilities (70,782), which the book lists in this block. Stays a direct service cost |
| Rows 5756, 5759 and 5760 | **Unexplained.** Question 4 |
| Row 5761, tax levy | **An inference:** it pays for part of the tax write-offs. Less this levy, row 5750 is 820 thousand above the book's line |
| Debt, row 220 | **Settled.** The 2023 report's conversion takes out $495M of principal (PDF p. 73). Question 5 |
| Contribution To Capital, row 218 | **Confirmed.** The City changed the label, not the money |
| Capital recoveries, $229.8M | **Confirmed.** 155 rows, treated as in 2024 |
| Development charges, $80.3M | **Confirmed** by label only, because 2023 has no list of draws by fund |
| "No label names the Planning Act" | **Wrong.** `Contribution From Planning Act Rf` has 14 rows, −$2,191,653.90 (C19). $1.78M of it (row 2990) may really come from a land fund, as in 2024 |
| Parking dividend, row 5800 | **Confirmed.** $16.5M, as in the book. The other $9.0M of the surplus goes to capital. The five other rows ($6.4M) stay revenue, as in 2024 |
| Row 15158, Income Credits | **Confirmed but unexplained.** The same −$44.0M in every year from 2020 to 2024 |
| Contribution From/To Current | **Small.** Legal rows 5057 and 5067 are −$743,900.15, and Police Services Board row 15967 is +$575,000. INFERENCE: 15967 is the other side of 5057 (−$575,700). Left in place |

**Conservation authority (C18):** row 14471 is $74.16 less than Toronto Water's payment (row 17118). The authority's budget notes name Toronto Water as the payer, so the approved rule holds.

**The approved mappings:** nothing in 2023 shows that one is wrong. Question 9 would affect every year.

### What the skill should learn

1. **Step 1, labels.** The skill checks category spellings but not commitment items, and 495 of 688 differ here. *Suggested:* "Before reusing a rule, run `ai-scripts/compare_rules.py {year} {approved year}`. If many labels aren't in the approved year, pair them first. Match amounts to the cent in the same program, service and activity. Don't pair on spelling alone."
2. **Step 4, rows that fall into a default.** Row 5775 is a collection cost, but the 2024 rule didn't name its label. No check failed. *Suggested:* "After applying the rules, list every row in the corporate programs that only a default rule caught. Look above all at expenses in Non-Program Revenues and revenue in Non-Program Expenditures."
3. **Step 4, the gas tax.** The skill finds it by comparing provincial subsidies with the book's table. *Suggested:* "The comparison of categories fails when the book itself counts the gas tax as a reserve draw (2023). Then look for a Provincial Revenue line in the corporate revenue table, and compare the program's total."
4. **Step 4, expected money.** 2023 and 2024 both balanced on money that no government had promised. *Suggested:* "Search the budget book and staff report for 'expectation', 'expected' and 'confirmed'. Flag such money as expected. If the label names one government and the text names two, give it its own line. Compare it with the year-end variance report, and tell the reader how much arrived."
5. **Step 6, the book's coverage.** *Suggested:* "If total revenues are over by more than the special levies, look for a program in the workbook that the book leaves out (2023: Toronto Atmospheric Fund, $9.4M)."
6. **Step 1, budget notes.** They explained a fall in recoveries, who pays the authority, and what three vague rows were. *Suggested:* "Read the budget notes of each program that has a large unexplained row. Say whether they describe staff's recommended budget or Council's."
7. **Step 4, City money inside an outside-money category.** *Suggested:* "Check Other Subsidies for grants from the City to its own agencies (Exhibition Place, $969,110)."
8. **Step 4, capital.** The skill says that since 2024 capital from current has been labelled as a reserve contribution. *Suggested addition:* "Before 2024 it is labelled `Contribution To Capital`. So compare the sum of the two lines across years, not each one."
9. **Step 5, relabelled costs.** With a label table, compare groups after pairing. Otherwise nearly every label looks new.

### What didn't come from the skill alone

- **From the leads:** the label problem and the idea of a table, the page numbers, and row 5794's likely subject. The skill's steps lead to the gas tax, the debt ratio, the dividend, Income Credits and the unexpected corporate revenue by themselves. They wouldn't have led to row 5725 or to the label table.
- **From `CLAUDE.md`:** the warnings on comparing years, the stray spaces, and the warning about unexplained corporate rows.
- **Found without either:** row 5775, the Atmospheric Fund, the Planning Act rows, the school nurses, and Exhibition Place's City grant.

### Departures from the skill

- **Step 1:** I didn't compare the workbook with the City's current download.
- **Step 1:** two of the three kinds of council document are missing for 2023, so step 4's check of reserve draws against funds **wasn't done**. I can't list the restricted funds that no row names.
- **Order:** the label pairs came before the skill's steps, as the brief asks.
- **Evidence:** I cite staff's recommended budget notes, but never for an approved total.
- **Tables:** `scripts/export_summaries.py 2023`, tried in a scratch copy, stops with "expected 7 columns of figures, found 10" and writes nothing. I read the book's tables from the PDF instead.

### Model and usage

Claude Opus 5.5 (`claude-opus-5-5`), from `ai-scripts/session_usage.py this`. Each line is the difference between two readings.

| Steps | Replies | New input | Cache written | Cache read | Output | Working time |
|---|---:|---:|---:|---:|---:|---:|
| Start: reading the brief and the skill | 2 | 158 | 25,372 | 63,228 | 608 | 0 min |
| Part 1, and the first research for Part 2 | 13 | 2,026 | 310,264 | 1,150,494 | 24,171 | 7 min |
| Part 2: evidence, label pairs, the three files, the checks, this Report | 25 | 3,893 | 459,363 | 2,620,279 | 69,282 | 17 min |
| **Total** | 40 | 6,077 | 794,999 | 3,834,001 | 94,061 | 24 min |

- **Compared with 2024 (pbrief-003: 27 replies, 447,526 cache written, 62,046 output, 13 min):** Part 2 wrote about the same amount of cache and 12% more output. Some of its research is counted under Part 1, so the real increase is larger. The label pairs and the 56 budget notes were the extra work.
- **Not counted:** placing this Report, the commit and the message to the planner. The conversation was summarized once when it grew too long, and I didn't check whether the tool counts that.
- **`/usage`:** no percentage taken.

### Produced

- `ai-scripts/compare_rules.py`, and its row in `ai-scripts/README.md`
- `mappings/label-pairs.2022-2023.proposed.csv`: 496 pairs
- `mappings/2023.journal-entries.proposed.csv`: 10 lines in 5 entries
- `mappings/2023.classification.proposed.csv`: 24 rules
- `mappings/2023.groups.proposed.csv`: 34 rules
- This Report, and the brief's line in `sessions/README.md`
