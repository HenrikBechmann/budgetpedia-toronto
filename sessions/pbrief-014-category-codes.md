---
title: Propose codes for the City's categories and sub-categories, 2019 to 2026, so trends can follow them
status: done 2026-12-22 (codes and the ten notes approved by Henrik, 2026-12-22)
written: 2026-12-22
depends_on: Henrik's decision of 2026-12-22 below; each year's approved mappings in mappings/{year}.groups.csv
---

# pbrief-014: Propose codes for the City's categories and sub-categories, 2019 to 2026

## Brief

**Goal:** a code for every category and sub-category in every year from 2019 to 2026, approved by Henrik, so that the dashboard's trends can follow them. This makes the "By inputs" lens chartable below our statement's lines. A later coding brief makes the dashboard use the codes. This is one of two planning briefs that Henrik wants finished before the dashboard is deployed. The other, [pbrief-013](pbrief-013-service-codes-2019-2025.md), does services, and can run at the same time.

**Decisions already made**

- **Match every level except commitment items, before the deploy:** services, categories and sub-categories (Henrik, 2026-12-22).
- **Codes, not names** (pbrief-010, pbrief-012). A pure rename keeps its code. A change of scope gets a new code, linked to the old one by `from_code`.
- **No name is forced into a match.** A name with no partner in other years gets its own code, marked as starting or ending.
- **The About text** now says: "**The City's categories, and what goes into them, change between years,** most of all salaries and benefits, charges between divisions, and transfers to capital." So a match where the contents changed needs a note, or a trend shows a jump that isn't real.

**Inputs**

- `working/{year}.operating-budget.csv`. Counted by the planner on 2026-12-22: categories, 15 to 17 a year, 22 distinct, 10 the same in all eight years; sub-categories, 60 or 61 a year, 64 distinct, 59 the same in all eight. Across the years, 20 sub-categories appear under more than one category, for example where Salaries And Benefits was split into Salaries and Benefits from 2021. No row has a blank category or sub-category.
- `mappings/category-names.2019-2026.csv`: the 22 category names, with row counts by year and notes (a planning list; no script reads it). Start from it.
- `mappings/{year}.groups.csv` and `output/{year}.by-category.csv`: how each year's categories reach our statement's lines. The same category can go to different lines in different years. That is fine for codes: a code names the City's category, and the lens keeps placing it under the line the year's rules give.
- `notes/known-data-problems.md`, "Categories change between years": the amounts and years already known, such as capital recoveries moving from revenues to negative expenses in 2026, and capital from current moving into Contribution To Reserves/Reserve Funds from 2024.
- The budget books' notes on changes of presentation, cited by file name and PDF page.

**Method**

1. Let a script draft the matches and print summaries.
2. Sort every proposal into the same two lists as pbrief-013: **A**, the same or respelled, for approval in bulk; **B**, the judgement calls (splits, merges, moves of contents, starts and ends), each with its reason, evidence and the amounts on both sides of the change.
3. Use the check script that pbrief-013 writes in `ai-scripts/` if it exists by then. Otherwise write it, and tell the planner, so the two sessions don't write two. Each row of `working/` gets exactly one category code and one sub-category code, and rows and dollars add up in every year.

**Questions for Henrik, each with a recommendation**

1. **Where the codes live.** *Recommendation:* two new files, `mappings/codes.categories.csv` and `mappings/codes.sub-categories.csv`, with the same columns as `codes.services.csv` (code, published name, years, display name, change, from code, source, status). The expense or revenue side goes in each row, since some names could be used on both sides.
2. **Is a sub-category's code tied to its category?** *Recommendation:* no. A sub-category keeps its code when the City moves it to another category, as when Salaries And Benefits was split, and its rows by year record the category it sat in. This keeps sub-category trends unbroken across the split.
3. **A category split, such as Salaries And Benefits (2019, 2020) into Salaries and Benefits (from 2021).** *Recommendation:* three codes: the old one ending in 2020, and two new ones starting in 2021 with `from_code` pointing to it. The coding brief can then offer a combined line for the trend. Propose the alternatives you find, with the amounts.
4. **A category whose contents moved without a rename,** such as capital from current from 2024. *Recommendation:* keep the code, and attach a note shown with the trend (in `mappings/lens-notes.csv` or a new notes column, whichever the coding brief prefers), giving the year and the amount that moved.

**Deliverable** (every row marked `proposed (pbrief-014)` until Henrik approves it):

- `mappings/codes.categories.csv` and `mappings/codes.sub-categories.csv`, covering 2019 to 2026.
- The notes for moved contents, drafted in the Report for Henrik, word for word.
- In the Report: lists A and B, the check's output, and the trends that would show a jump without a note.

**Out of scope:** dashboard code; services (pbrief-013); activities and commitment items; changing any year's `groups.csv` or the statements; deploying.

**Working alongside others:** cbrief-039 is changing the dashboard, and pbrief-013 is running beside this. This brief writes only its two new mapping files, its own brief file and, if needed, the check script (agreed with pbrief-013 through the planner). Stage files by name only.

**Done when:**

- Every row from 2019 to 2026 has exactly one category code and one sub-category code, and the check shows rows and dollars adding up in every year.
- Every list B proposal has a reason, a source and its amounts.
- Henrik's decisions are recorded under Approval, with the date.

**Usage:** a small session (86 names). Ask Henrik for a `/usage` reading at the start and end.

## Approval

- **The codes** (Henrik, 2026-12-22: "agreed to all", recorded by the planner): the rule (a code follows the name, a note follows the contents), list A in bulk (5 categories, 48 sub-categories, 7 display names), questions 1 to 4 as recommended, and list B as proposed, B1 to B12, including B2 (a new code C17 for Other Revenue). Every row of `mappings/codes.categories.csv` and `codes.sub-categories.csv` is marked `approved (Henrik, 2026-12-22; proposed by pbrief-014)`.
- **The ten notes: sent back** (Henrik, 2026-12-22). They were drafted from `working/`, but the dashboard shows `output/`, where journal entries J01 to J03 add rows from 2022. For example, Contribution To Reserves/Reserve Funds is $1,569.5M (2021), $679.1M (2022), $817.7M (2023) in `output/`, and Contribution To Capital $349.5M, $1,344.0M, $1,365.8M. So notes 3 and 4 describe the City's file, not what readers see, and notes 5 and 10 may too. Redraft all ten from `output/` figures, checking each amount there, and bring them back for approval word for word.
- **The ten notes, as redrafted from `output/`** (Henrik, 2026-12-22: "agreed to all", recorded by the planner): approved word for word as in the Report's "Notes redrafted from output/", with two filings:
  - Note 4 is filed as the approved statement note `water-waste-capital-2022`, with its codes added.
  - Note 5 is filed as `internal-charges-2020`, which becomes a **break** between 2019 and 2020 (not a period), for the statement's Internal charges line and the codes alike. It ends with an added sentence: "But a program's costs in 2019 aren't comparable with later years." pbrief-014's finding of the $150.0M corporate pair (2022–2025; $60.0M in 2026) settled that note's years.
- **For the coding brief:** keep the notes in one file with cbrief-039's trend notes (`mappings/trend-notes.csv`), with a codes column, and keep their wording consistent.

## Report

- **Model and usage:** Claude Opus 5.5. `/usage` at the start (relayed by the planner, 2026-12-22): weekly 52%, Fable 77%, resetting Sun Dec 27, with cbrief-039 and pbrief-013 running too. End (relayed by the planner, 2026-12-22): weekly 53%, Fable 77%, resetting Sun Dec 27. These are figures for the whole account.
- **Produced:** `mappings/codes.categories.csv` (22 codes, 23 rows) and `mappings/codes.sub-categories.csv` (64 codes, 85 rows), every row `proposed (pbrief-014)`. They were drafted by a one-off script (in the session's scratch folder, not kept) and checked with pbrief-013's `ai-scripts/check_codes.py`. No other file changed, apart from this brief and its line in the queue.
- **Decisions still needed from Henrik:** the ten notes, redrafted from `output/` (see "Notes redrafted from output/"). Lists A and B and questions 1 to 4 are approved.
- **What the skill should learn:** see the end of this Report.
- **After approval (2026-12-22):** nothing more to apply here. The code rows were marked approved by the planner. The ten notes go into `mappings/trend-notes.csv` as recorded under Approval: note 4 as `water-waste-capital-2022`, and note 5 as `internal-charges-2020`, a break, with its added sentence. cbrief-039 makes those changes, and the codes column comes in the next coding brief. This session didn't touch that file.

### The check

`.venv/bin/python ai-scripts/check_codes.py --level category` and `--level sub_category`, 2019 to 2026, on both `working/` and `output/`: **all years ok at both levels.** Every row has exactly one code, and rows and dollars by code add up to each year's totals. For example, 2026 `working/` has 18,034 rows and −$1,179,002,313.35, and 2026 `output/` has 18,044 rows and −$0.24, all coded. The one warning is expected: C00 and SC00 (the 2021 filler rows) have no rows in `output/`, because `normalize_year.py` leaves the filler rows out.

`output/` has one label that `working/` doesn't: `(added) Dividend To City`, which journal entry J03 puts on the Parking Authority's dividend in 2022 to 2026 (5 rows, $131.2M together). It gets codes C99 and SC99, marked as ours, not the City's.

### How the codes are made

- **Categories** C01 to C20, and **sub-categories** SC01 to SC62, numbered by side (expenses, then revenues), then by category, then by name. C00 and SC00 are the 2021 filler rows. C99 and SC99 are our added label. The prefixes don't clash with P (programs), S (services) or A (areas).
- **Columns:** as `codes.services.csv`, with `expense_revenue` in place of `program_code`. The sub-category file adds `category`: one row for each category a sub-category sat in, with its years, as in question 2. So the sub-category file can say that Casual Salaries was in Salaries And Benefits in 2019–2020 and in Salaries from 2021.
- **The rule used (to approve):** a code follows the name. A new name for the same contents is a respelling and keeps the code. A new name with different contents (a split or a merge) gets a new code, with `from_code`. A name that stays while its contents change keeps its code, and gets a note. This follows the brief's questions 3 and 4.
- **Display names:** the published name, except for five misspellings and abbreviations and the two labels below (list A2).

### List A: same or respelled, for approval in bulk

- **A1. Categories (5):** C04 Materials & Supplies, C05 Equipment, C11 Provincial Subsidies, C12 Federal Subsidies, C19 Contribution From Reserves/Reserve Funds. The same name in all eight years, and no move of contents found.
- **A1. Sub-categories (48):** every SC code whose `change` starts with "same" and that isn't in list B. 36 have the same name and category in all eight years. 11 keep their name while their category changes: SC01, SC02, SC06 and SC08 (Salaries And Benefits, then Salaries, from 2021); SC52 (Licences & Permits Revenue, then User Fees & Donations); SC54 to SC59 (Sundry and Other Revenues or Other Subsidies, then Other Revenue). One, SC16 Food & Beverage, sits under both Materials & Supplies and Service And Rent every year; its code covers both.
- **A2. Display names (7):** `Telecommnuncation` → Telecommunication; `Professtional & Consulting` → Professional & Consulting; `Computes` → Computers (its commitment items are `Comp - Software`, `Comp - Hardware`, `Computers - Software` and `Computers - Hardware`); `Furn & Fixtures` → Furniture & Fixtures; `Pymt In Lieu Of Tax` → Payments In Lieu Of Tax; `0` → (filler rows); `(added) Dividend To City` → Dividend To City (added). `xTransfers From Capital` → Transfers From Capital was already approved (2026-12-21, `display-labels.csv`). The coding brief can move these into `display-labels.csv` if it prefers one place.

### List B: judgement calls

Amounts in $ millions, from `working/` unless marked. The notes named here are drafted word for word in the next section.

| # | Codes | Proposal | Evidence and amounts |
|---|---|---|---|
| B1 | C01 → C02, C03 | **Salaries And Benefits splits in 2021.** Three codes: C01 ends 2020; C02 Salaries and C03 Benefits start 2021 with `from_code` C01. Note `salaries-benefits-split`. | 2020: C01 6,092.5. 2021: C02 4,781.9 + C03 1,450.7 = 6,232.6. C03 is exactly SC10 Allowances + SC11 Benefits (786.3 + 664.4); C02 is the other seven. *Alternatives:* (a) give C01's code to Salaries, the larger part (78%), and a new one to Benefits: a Salaries trend would then fall by 1,310.6 in 2021 for no budget reason; (b) one code for all three names: loses the split from 2021. Both rejected. |
| B2 | C13, C16 → C17 | **Sundry and Other Revenues and Other Subsidies merge into Other Revenue in 2021.** New code C17, `from_code` C16;C13. Note `revenue-categories-2021`. | 2020: C16 7,630.3 + C13 18.1 = 7,648.4. 2021: C17 7,724.6, of which 163.6 are the inter-divisional recoveries (B6), leaving 7,561.0. Its sub-categories (SC54 to SC59) don't change, so trends below the category are unbroken. *Alternative:* keep C16's code with a rename, since 99.8% of it carries over. Rejected for consistency with B1 (new name, different contents), but it's a close call. |
| B3 | C14, C15 | **Licences & Permits Revenue ends in 2020; its sub-category moves into User Fees & Donations**, which keeps its code and gets a note. Note `revenue-categories-2021`. | C15: 139.0 (2019), 141.6 (2020). SC52 in C14 from 2021: 125.8. C14 falls from 2,449.1 (2020) to 1,624.9 (2021) even with the licences added; most of the fall is the TTC's fares (SC53 User Fees, TTC +788.5, a real change, see below). |
| B4 | C07, C08, SC42, SC43 | **Capital from current moves from Contribution To Capital to Contribution To Reserves/Reserve Funds in 2024.** Both keep their codes; note `capital-from-current-2024`. | Capital & Corporate Financing: `Contribution To Capital` 343.7 (2023, row 218); `Cont To Res Fnds` 287.0 (2024, row 109), 281.0 (2025, row 114), 156.9 (2026). The budget books list the same amounts as capital (2024 PDF p. 107; 2025 PDF p. 105; 2026 PDF p. 265), as `docs/2024-` to `2026-budget-restated.md` already say. C07 falls from 345.5 to 1.8. |
| B5 | C08, SC43 | **Toronto Water's capital contributions leave the detailed budget in 2022.** Code kept; note `toronto-water-2022`. | C08: 1,569.5 (2021), 679.1 (2022). Toronto Water's contributions to reserves: $957M (2021), $12M (2022). `notes/known-data-problems.md`, "Totals are not comparable across 2021/2022", with the budget books' pages. |
| B6 | C09, C10, C17, C20, SC48, SC62 | **Inter-divisional charges and recoveries:** in 2021 they sit under Other Expenditures and Other Revenue. The categories C10 and C20 skip 2021; the sub-categories SC48 and SC62 run unbroken, with the 2021 category on their own row. Note `inter-divisional`. | SC48: 316.1, 157.0, 162.4, 312.5, 319.7, 313.9, 345.7, 322.6 (2019–2026). 2019 is before the City removed some charges (2020 book, PDF p. 136: "adjusted retroactively to remove interdepartmental charges and recoveries"). 2022–2025 include a $150.0M charge in Non-Program Revenues and recovery in Capital & Corporate Financing (2022 rows 5190 and 18258; 2023 rows 5769 and 226; 2024 rows 5196 and 114; 2025 rows 7056 and 119), which the books show as revenue against capital from current. Not in 2026. |
| B7 | C18, SC60; SC05, SC37; C02, C06 | **Capital recoveries change sides in 2026.** C18 and SC60 (Transfers From Capital, respelled `xTransfers` in 2025) end in 2025. In 2026 the recoveries are negative expenses in SC05 Other (C02 Salaries) and SC37 Services (C06 Service And Rent). Codes kept; note `capital-recoveries-2026`. | C18: 250.2 (2024), 308.6 (2025). 2026: `Contra-Cap-S&B` −327.1 in SC05, `Contra-Cap-Othr` −10.4 in SC37; 337.5 together, as in `notes/known-data-problems.md`. SC05 goes from 21.8 (2025) to −302.5 (2026). |
| B8 | SC04, SC09, SC07 | **Gapping and Vacancy Adjustments:** two codes, SC09 Vacancy Adjustments with `from_code` SC04 Gapping. Note `vacancy-reductions`. | Both are reductions for positions expected to be vacant (2019 book PDF p. 89; "Salary Gapping" in the 2022 book's glossary, PDF p. 904). SC04: −195.7 (2019), 0.0 (2020), none (2021), −0.0 (2022), −0.3 (2023). SC09: −155.7, −139.9, −169.8 (2024–2026). In 15 programs the 2024 adjustments (−147.3) come with a rise in Permanent Salaries (+195.2), and in several almost exactly (Transportation −26.7/+26.5, Corporate Real Estate −5.8/+5.8). This suggests, but doesn't show, that from 2020 to 2023 the reductions were netted inside Permanent Salaries. *Alternative:* one code for both: its trend would read −196, 0, 0, 0, 0, −156, … and look like a real change. Rejected. |
| B9 | SC10, SC07, SC04, SC44 | **Police 2020, and the Conservation Authority from 2020.** Codes kept; note `police-2020`. | Police: Allowances 208.5 (2019), 0 (2020), 224.7 (2021); Gapping −104.8 (2019), 0 (2020); Permanent Salaries 915.8, 1,086.2 (+170.4), 873.2. Toronto and Region Conservation Authority: 51.4 gross line by line in 2019 (Permanent Salaries 26.4, Allowances 15.2), then a 9.5 grant in SC44 Contributions And Transfers from 2020. SC10 Allowances falls 732.3 → 527.1 → 786.3. |
| B10 | SC03, SC11 | **WSIB moves from Disability to Benefits in 2021.** Codes kept; note `wsib-2021`. | `WSIB Admin` and `WSIB, Med & Pen`: 15.4 (2019) and 21.6 (2020) in SC03 Disability; 24.2 (2021) in SC11 Benefits. SC03 falls 23.2 → 1.4. |
| B11 | C99, SC99, C09 | **The Parking Authority's dividend:** our own label, 2022 to 2026, codes C99 and SC99. In 2019–2021 the dividend is part of a City row in C09 Other Expenditures (journal entry J03 splits it), so its trend starts in 2022. Note `parking-dividend`. Small (below 1% of C09). | `output/`: 7.1 (2022), 16.5 (2023), 22.0 (2024), 26.3 (2025), 59.4 (2026). `mappings/{year}.journal-entries.csv`, J03. |
| B12 | C00, SC00 | **The 2021 filler rows** (3,689 rows, all zero) get codes of their own, so the check adds up on `working/`. They aren't in `output/`. | `notes/known-data-problems.md`, "Row-level defects". |

### Notes for moved contents, word for word

Each is for the trend of the codes named. The `note_id` is a proposal; the coding brief decides where they go. `mappings/lens-notes.csv` is one place. Another is `mappings/trend-notes.csv`, which cbrief-039 started for the statement's lines (not yet committed when this was written), with a column for codes added. Two of its notes cover the same ground at the statement level (`internal-charges-2020`, `water-waste-capital-2022`), so the wording should be kept consistent with them.

1. **`salaries-benefits-split`** (C01, C02, C03): "Until 2020 the City shows salaries and benefits as one category. From 2021 it splits them into Salaries and Benefits. To compare across the change, add the two: $6,092.5 million in 2020, and $4,781.9 million of salaries plus $1,450.7 million of benefits, $6,232.6 million together, in 2021."
2. **`revenue-categories-2021`** (C13, C14, C15, C16, C17): "The City reorganized its revenue categories in 2021. Sundry and Other Revenues ($7,630.3 million in 2020) and Other Subsidies ($18.1 million) became Other Revenue ($7,724.6 million in 2021, including $163.6 million of recoveries from other City divisions, which have a category of their own in other years). Licences & Permits Revenue ($141.6 million in 2020) became part of User Fees & Donations ($125.8 million in 2021). The sub-categories didn't change, so they can be followed across 2021."
3. **`capital-from-current-2024`** (C07, C08, SC42, SC43): "Money the City sets aside from its operating budget for capital projects, called capital from current, is labelled Contribution To Capital until 2023 ($343.7 million that year) and Contribution To Reserves/Reserve Funds from 2024 ($287.0 million in 2024, $281.0 million in 2025, $156.9 million in 2026). The budget books list these amounts as capital. To compare across the change, add the two lines."
4. **`toronto-water-2022`** (C08, SC43): "From 2022 the detailed budget leaves out most of the money that Toronto Water, Solid Waste Management Services and the Toronto Parking Authority put aside for capital. Toronto Water's contributions to reserves fall from $957 million in 2021 to $12 million in 2022. The budget books still list these amounts. So this line falls in 2022 for a reason that has nothing to do with the budget."
5. **`inter-divisional`** (C09, C10, C17, C20, SC48, SC62): "Charges between City divisions, and the matching recoveries: the 2019 detailed budget includes some that the City removed from 2020, and restated 2019 without them in its 2020 budget book. So the 2019 figure ($316.1 million) is about twice the 2020 one ($157.0 million). In 2021 the City puts the charges under Other Expenditures ($162.4 million) and the recoveries under Other Revenue ($163.6 million). From 2022 to 2025 they include a $150.0 million charge and recovery between two corporate accounts, which the budget books show as revenue against capital from current."
6. **`capital-recoveries-2026`** (C02, C06, C18, SC05, SC37, SC60): "Until 2025 the City shows what it recovers from capital projects as revenue, Transfers From Capital ($308.6 million in 2025). In 2026 it shows these recoveries as negative expenses instead: $327.1 million in salaries (sub-category Other) and $10.4 million in Services. So Transfers From Capital ends in 2025, and the Other sub-category turns negative in 2026."
7. **`vacancy-reductions`** (SC04, SC07, SC09): "Gapping and vacancy adjustments both reduce the salary budget for positions expected to be vacant part of the year. The detailed budget shows $195.7 million of gapping in 2019, almost none from 2020 to 2023, and vacancy adjustments from 2024 ($155.7 million that year). In many programs the 2024 adjustments come with a rise in Permanent Salaries of about the same size, which suggests that from 2020 to 2023 the reductions were taken off Permanent Salaries without being shown. This is our reading, not something the City states."
8. **`police-2020`** (SC04, SC07, SC10, SC44): "In 2020 the detailed budget shows no allowances or gapping for the Toronto Police Service; its Permanent Salaries rise by $170.4 million that year, and its allowances return in 2021 ($224.7 million). From 2020 the Toronto and Region Conservation Authority appears as a $9.5 million grant, under Contributions And Transfers, instead of line by line ($51.4 million of expenses in 2019, including $41.6 million of salaries and allowances)."
9. **`wsib-2021`** (SC03, SC11): "Workers' compensation (WSIB) costs moved from Disability to Benefits in 2021: $21.6 million in 2020, $24.2 million in 2021. So Disability falls to about $1.4 million from 2021."
10. **`parking-dividend`** (C09, C99, SC99): "The Toronto Parking Authority's dividend to the City is part of a larger City row under Other Expenditures in 2019 to 2021. From 2022 the detailed budget leaves it out, and our statement adds it under a label of our own, Dividend To City (added)."

*Sent back (Henrik, 2026-12-22): drafted from `working/`. The redrafts below replace them.*

### Notes redrafted from output/ (for approval, word for word)

Every amount below was checked in `output/`, mostly with `check_codes.py --level category --by-code` and `--level sub_category --by-code`, and the rest with row queries. In `output/`, category and sub-category totals are the City's in every year, with two exceptions. Journal entries J01 to J03 add rows from 2022, $996.3M to $1,119.6M a year in Contribution To Capital and $7.1M to $59.4M in Dividend To City (added). The other entries (J03 in 2019 and 2020, J04 and J05) split a row within its own sub-category, so its total stays the same. Notes 1, 2, 7, 8 and 9 therefore keep their figures, which equal `output/`. Notes 3, 4, 5, 6 and 10 are rewritten. Their wording follows `mappings/trend-notes.csv` and the About page's "What our statements fix".

1. **`salaries-benefits-split`** (C01, C02, C03). No change: "Until 2020 the City shows salaries and benefits as one category. From 2021 it splits them into Salaries and Benefits. To compare across the change, add the two: $6,092.5 million in 2020, and $4,781.9 million of salaries plus $1,450.7 million of benefits, $6,232.6 million together, in 2021."
2. **`revenue-categories-2021`** (C13, C14, C15, C16, C17). No change: "The City reorganized its revenue categories in 2021. Sundry and Other Revenues ($7,630.3 million in 2020) and Other Subsidies ($18.1 million) became Other Revenue ($7,724.6 million in 2021, including $163.6 million of recoveries from other City divisions, which have a category of their own in other years). Licences & Permits Revenue ($141.6 million in 2020) became part of User Fees & Donations ($125.8 million in 2021). The sub-categories didn't change, so they can be followed across 2021."
3. **`capital-from-current-2024`** (C07, C08, SC42, SC43): "Until 2023 the City labels the money it sets aside from operating revenues for capital (capital from current) as a contribution to capital ($343.7 million in 2023). From 2024 on it labels it as a contribution to reserve funds ($287.0 million in 2024, $281.0 million in 2025, $156.9 million in 2026). So in 2024 Contribution To Capital falls from $1,365.8 million to $1,067.6 million, and Contribution To Reserves/Reserve Funds rises from $817.7 million to $1,147.3 million. Most of what is left in Contribution To Capital is money we add: what Toronto Water, Solid Waste and the Parking Authority put aside for capital ($1,065.9 million in 2024), which the City's detailed budgets leave out. Add the two lines together before comparing."
4. **`water-waste-capital-2022`** (C07, C08, SC42, SC43), which replaces `toronto-water-2022`: "Before 2022 the City labels the money that Toronto Water and Solid Waste put aside for capital as contributions to reserves ($963.6 million in 2021). From 2022 on, its detailed budgets leave this money out. Our statements add it, with the Parking Authority's, as money moved inside the City, under Contribution To Capital ($996.3 million in 2022). So in 2022 Contribution To Reserves/Reserve Funds falls from $1,569.5 million to $679.1 million, and Contribution To Capital rises from $349.5 million to $1,344.0 million. Add the two lines together before comparing: $1,919.0 million in 2021, $2,023.1 million in 2022."
5. **`inter-divisional`** (C09, C10, C17, C20, SC48, SC62): "Charges between City programs, and the recoveries that offset them, are about twice as large in 2019 ($316.1 million) as in 2020 ($157.0 million of charges, $157.3 million of recoveries): in 2020 the City stopped charging between most of its tax-supported divisions. In 2021 the City puts them under Other Expenditures ($162.4 million) and Other Revenue ($163.6 million), so their own categories have no 2021 figure, but the sub-categories carry on. From 2022 to 2025 they include a $150.0 million charge and recovery between two corporate accounts, Non-Program Revenues and Capital & Corporate Financing, and in 2026 one of $60.0 million. Without it, the charges are $162.5 million in 2022 and $195.7 million in 2025. For the City as a whole, charges and recoveries net to almost nothing."
6. **`capital-recoveries-2026`** (C02, C06, C18, SC05, SC37, SC60): "Before 2026 the City lists the money its programs recover from the capital budget as revenue, in its category Transfers From Capital ($308.6 million in 2025). In 2026 it lists it as negative expenses instead ($337.5 million): $327.1 million in Salaries, under Other, and $10.4 million in Service And Rent, under Services. So Transfers From Capital ends in 2025, and Other turns negative in 2026 (−$302.5 million). The City's categories can't be compared across the change. Our statements take the recoveries off expenses in every year, so expenses as a whole can."
7. **`vacancy-reductions`** (SC04, SC07, SC09). No change: "Gapping and vacancy adjustments both reduce the salary budget for positions expected to be vacant part of the year. The detailed budget shows $195.7 million of gapping in 2019, almost none from 2020 to 2023, and vacancy adjustments from 2024 ($155.7 million that year). In many programs the 2024 adjustments come with a rise in Permanent Salaries of about the same size, which suggests that from 2020 to 2023 the reductions were taken off Permanent Salaries without being shown. This is our reading, not something the City states."
8. **`police-2020`** (SC04, SC07, SC10, SC44). No change: "In 2020 the detailed budget shows no allowances or gapping for the Toronto Police Service; its Permanent Salaries rise by $170.4 million that year, and its allowances return in 2021 ($224.7 million). From 2020 the Toronto and Region Conservation Authority appears as a $9.5 million grant, under Contributions And Transfers, instead of line by line ($51.4 million of expenses in 2019, including $41.6 million of salaries and allowances)."
9. **`wsib-2021`** (SC03, SC11). No change: "Workers' compensation (WSIB) costs moved from Disability to Benefits in 2021: $21.6 million in 2020, $24.2 million in 2021. So Disability falls to about $1.4 million from 2021."
10. **`parking-dividend`** (C09, SC44, C99, SC99): "In 2019 and 2020 the City's detailed budget holds the Toronto Parking Authority's whole surplus in one row, under Other Expenditures and Contributions And Transfers ($66.5 million in 2019, $70.1 million in 2020). Our statements split it into the dividend paid to the City ($51.7 million and $54.7 million) and the rest, kept for the Authority's capital, but both stay in that row's category. In 2021 the Authority budgeted a deficit, and no row pays a dividend. From 2022 on the City's detailed budgets leave the surplus out. Our statements add it, as money moved inside the City: the dividend under a label of our own, Dividend To City (added), from $7.1 million in 2022 to $59.4 million in 2026, and the rest under Contribution To Capital."

**Where the figures come from** (all in `output/`; $ millions):
- **Note 3:** in 2023, Contribution To Capital is 1,365.8, made of 343.7 from Capital & Corporate Financing, 1.8 from other City rows and 1,020.4 from J01 to J03. In 2024 it is 1,067.6: 1.8 City and 1,065.9 J01 to J03. Contribution To Reserves/Reserve Funds in Capital & Corporate Financing rises from 27.9 to 308.3, of which 287.0 is the capital from current row (109).
- **Note 4:** 2021, Toronto Water and Solid Waste's contributions to reserves are 1,032.7 in all, of which 963.6 is for capital (`docs/2021-budget-restated.md`, change 2). In 2022 the added rows are J01 975.8, J02 13.2 and J03 7.3, which make 996.3. Toronto Water's own contributions to reserves are 957.2 (2021) and 12.4 (2022).
- **Note 5:** 2022 rows 5190 and 18258, …, 2025 rows 7056 and 119, and 2026 rows 6060 (`IDC-Admin Charges`, 60.0) and 110 (`IDR-General`, −60.0). They all go on the statement's Internal charges line, with the recoveries as offsets. Charges less the corporate pair: 162.5, 169.7, 163.9, 195.7 (2022–2025) and 262.6 (2026). Most of the rise in 2026 wasn't traced. City Manager Services shows 74.1 of charges that year.
- **Note 10:** 2019 row 18323 and 2020 row 14758, `Trns-Local Bds & Agc`, split by J03 into `(added) Dividend To City` and `(added) Contribution To Capital` within the same sub-category. 2021: no J03. `docs/2021-budget-restated.md` (adjustment 4) covers the $12.0 million special dividend from earlier earnings, which is on the revenue side. In 2022 the label `(added) Dividend To City` is used as the category, so it gets C99.
- **What changed from the first drafts:**
  - Note 3's 2024 fall was "343.7 to 1.8" in `working/`. Readers see 1,365.8 to 1,067.6.
  - Note 4 described the City's file, in which the money disappears. Readers see it on another line, so the note now matches the approved `water-waste-capital-2022`, and should be filed under that note_id with codes added, rather than as a separate note.
  - Note 5 now uses the approved `internal-charges-2020` explanation. It also shows that the rise back above $300 million in 2022 is the $150 million corporate pair. That answers cbrief-039's open question on that note's years.
  - Note 6 now matches `capital-recoveries-2026`.
  - Note 10 gives the 2019–2020 split and 2021.
- **No code row needs changing.**

### Jumps that are budget changes, not moves (no note proposed)

A scan of every year-to-year change of more than 25% and $20M, by sub-category, with the programs behind it. These show real changes in the approved budgets as far as the files go, so a trend should show them. Where a cause is suggested, it's a guess, not traced.

| Sub-category | Change | Main program |
|---|---|---|
| User Fees | 2,447.4 → 1,496.1 (2021) | TTC +788.5 (fares; COVID, guess) |
| Provincial Subsidies | 2,222.8 → 3,848.0 (2021) | Non-Program Revenues −1,519.0 (COVID funding, guess) |
| Rentals; Food & Beverage | 44.3 → 145.7; 15.3 → 53.4 (2021) | Shelter, Support & Housing +102.1; +39.4 (shelter hotels, guess) |
| Rentals | 138.2 → 58.1 (2025) | Toronto Shelter and Support −92.2 |
| Contracted Services; Federal Subsidies | +495 and −628 (2023); +683 and −621 (2025) | Children's Services (child care funding, guess) |
| Contribution From Reserves | 726.1 → 1,269.7 (2024); → 1,823.1 (2026) | Non-Program Revenues −321.4 (2024); Toronto Shelter and Support −270.6 (2026) |
| Miscellaneous Revenues | 378.0 → 665.0 (2024) → 370.2 (2025) | Non-Program Revenues −278.9, then +309.5 |
| Services | 610.2 → 828.5 (2022) | Non-Program Expenditures +110.6 |
| Part Time Salaries | 139.6 → 192.1 (2023) → 143.8 (2024) | Toronto Public Health +47.5, then −52.9 |
| Equipment | 88.3 → 35.3 (2026) | TTC −28.9; Toronto Parking Authority −22.3 (not traced) |
| Insurance; Miscellaneous Expenditures | 74.1 → 101.0 (2025); 77.9 → 97.9 → 54.7 | TTC |
| Transfers From Capital | 207.0 → 278.8 → 192.4 (2020, 2021) | Shelter, Support & Housing −80.4, then +78.3 |

A second scan looked inside each program for one sub-category falling while another rose by about the same amount. Apart from B8 to B10, the pairs it found look like coincidences of size (for example the TTC's Equipment and Allowances in 2026). They weren't traced item by item.

### Answers to the brief's questions (recommendations, for Henrik)

1. **Where the codes live:** as recommended, two files, with `expense_revenue` on each row. No name is used on both sides, but the column keeps the key safe.
2. **Sub-category codes not tied to the category:** as recommended. The `category` column records where each sat, by years.
3. **The split:** three codes (B1). The same rule gives B2.
4. **Contents moved without a rename:** keep the code, and attach a note (B3 to B10).

### What the skill should learn

- **Before comparing a category or sub-category across years, look one level down.** A same-named line can change contents (capital from current, WSIB, capital recoveries). Commitment items show the move: find the item that leaves one line and the one that appears in another, by program.
- **Look for a single program with a zero year.** A sub-category that drops by a large amount for one year is often one program presenting its budget differently (the Police in 2020, the Conservation Authority from 2020), not a change in the budget.
- **A code follows the name; a note follows the contents.** New name with new contents: new code with `from_code`. Same name with new contents: same code, with a note giving the year and the amount.


## Review

_(only if Henrik asks for one)_
