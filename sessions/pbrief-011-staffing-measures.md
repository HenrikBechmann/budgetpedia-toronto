---
title: Staffing measures: pay and support per operating position, 2019 to 2026
status: done (approved by Henrik, 2026-12-22)
written: 2026-12-22
depends_on: cbrief-013 and cbrief-015 (the staff position tables); pbrief-010 (program codes); Henrik's decisions of 2026-12-19 and 2026-12-21 on staffing measures
---

# pbrief-011: Staffing measures: pay and support per operating position, 2019 to 2026

## Brief

**Goal:** a method, approved by Henrik, for two measures per program and year, and the proposed estimates that fill the gaps in the staff counts. Then a coding brief can put them in the dashboard. The measures:

- **Pay per operating position:** salaries and benefits, after recoveries from capital, divided by operating positions.
- **Support per operating position:** the program's other direct service costs, divided by operating positions. Divided by pay instead, it is the support weighting in Henrik's article.

This is step 6 of the order in `agenda.md` ("Average direct cost per staff position"). The dashboard design lists "pay and support per position where staff counts exist" among the comparison measurements.

**What is already decided:**
- Divide by operating positions only (Henrik, 2026-12-21).
- No contracted services count as support (Henrik, 2026-12-19).
- Salaries are taken after recoveries from capital (Henrik, 2026-12-19).
- The refined products leave out the corporate accounts, unless the point is to compare budget totals (Henrik, 2026-12-19).
- This is analytics: accuracy has to be meaningful, not precise. The TTC's counts will need estimating, and Henrik expects a basis can be found (2026-12-21).
- Staff figures come from the council agenda items first, for their operating and capital split. Budget book totals are an estimate, with a note (2023 is staff's recommended figures).

**Inputs:**
- `data/summaries/{year}.staff-positions.csv`, 2019 to 2026, from `scripts/export_staff_positions.py` (cbrief-013, corrected by cbrief-015). Add up only the `total` and `book only` rows. Each row has the City's words and the PDF page.
- `mappings/codes.programs.csv` (pbrief-010): one code per unit across all years. The staff tables' program names can now be matched by code, so the 58 name matches in `agenda.md` that were waiting for Henrik mostly become lookups. In a first count, 48 to 53 of each year's 52 to 56 rows match a published name in the detailed budget for that year. Propose matches for the rest, each with a reason (renames apart from reorganizations, as for every mapping).
- `output/{year}.normalized-budget.csv` and `output/{year}.statement.csv`: the statement's lines, including direct service costs and salaries and benefits.
- Henrik's article, "A general performance metric for tracking City of Toronto staff operations" (November 2021), as a PDF in `data/articles/`. Its support weighting was 27.87% for the whole City in 2021. It counted minor contracted services as support, which Henrik has since decided against.
- The trial of 2026-12-19, in `agenda.md` under "Staffing measures for direct service costs": direct service costs other than salaries and benefits, divided by salaries and benefits, were 16.9% in 2024, 16.4% in 2025 and 14.5% in 2026 (17.3%, 16.6% and 15.1% with the corporate accounts). Fleet Services went from 160% to 97% in 2026, when its positions went from 211 to 410.2. The trial was never published.
- `notes/known-data-problems.md`, on categories that change between years: salaries and benefits, inter-divisional charges and capital recoveries.
- `sessions/agenda.md`: the items "Cost per staff" and "Staffing measures for direct service costs".

**The gaps** (from the staff tables; check each before relying on it):
- **Toronto Police Service, 2021 to 2026:** the City gives a total (7,524 in 2021, 8,419 in 2026) but not the operating and capital split. 2019 and 2020 say 0 capital positions out of 7,881. Over 7,000 positions a year, the largest gap.
- **The TTC:** from 2020 on, the agenda items give Conventional and Wheel-Trans together (16,167 in 2020, 18,644 in 2026), while the detailed budget has two programs (P56 and P57). In 2022 there is no split at all: the 15,875.1 and 592 are the budget book's totals. Capital positions are a large share (2,373 of 15,314 in 2019, 3,345 of 18,644 in 2026).
- **Toronto Water, Solid Waste and the Parking Authority, 2020 to 2022 (Parking to 2025):** budget book totals only, with no split.
- **Others without a split:** the TRCA in 2019 (812.9), and smaller ones: the accountability offices, City Council and the Mayor's Office, from 1 to 44 positions each.
- **Capital recoveries:** in 2026 they come off salaries (`Contra-Cap-S&B`, −$327.1M). In 2024 and 2025 they are a category of their own (−$250.2M and −$308.6M). Earlier years need checking. Put them on the same basis in every year before any trend.

**Questions for Henrik**, each to be brought with a recommendation:
1. **Police's split, 2021 to 2026.** Recommendation to test: treat all positions as operating, as in 2019 and 2020, with a note citing those years. Look first in the budget notes and the variance reports for a stated split.
2. **The TTC.** Recommendation to test: split each year's combined operating positions between Conventional and Wheel-Trans by their shares of salaries and benefits in the detailed budget, and check the method on 2019, where the City gives both. For 2022, apply the 2021 and 2023 capital shares to the book's totals. Show the TTC's measures as estimates.
3. **Rate-supported programs, 2020 to 2022.** Use the capital share of the nearest year with a split, or show no measure for those years?
4. **Where the measures show.** Recommendation: in the dashboard's measurements for a whole program, and for groups of whole programs (an Organization area, or the rate-supported filter), but never for a service or an activity, since positions are given by program only. A program with an estimated count shows the measure marked as an estimate.
5. **Whether to publish the support weighting itself** beside the per-position figures, and how to explain why it isn't comparable with the article's 27.87%.

**Method, for the session to settle and show:**
- Which statement lines and City categories count as pay and as support, for each year, after the changes between years in `known-data-problems.md`. Internal charges: the brief should propose whether they count as support (they are costs to the program but not to the City).
- How capital recoveries are put on one basis across the years, with the amounts moved each year.
- A trial table, not published: pay and support per operating position for each program and year, the whole City's figures, and the support weighting, with every estimate marked. Explain any program whose figure moves by more than 25% in a year, or say that the files don't explain it.

**The five lessons of cbrief-015** (from its Report and Review; not yet in any skill). Propose where each belongs: in `prepare-budget-year`, in a new skill for staff positions, or in this project's notes.
1. Before calling a difference between a decision and a summary table unexplained, look at the program's own pages in the same book. They may print both figures.
2. When two printed totals disagree, test each one against the change printed beside it.
3. When a note cites evidence, have the script check that the words are on the page cited.
4. When a note cites a document for one year as evidence about another, say which years the document covers, and that the rest is our reading.
5. When a note points to another row, use the name that the row has in that table.

**Deliverable:**
- In the Report: the method, the trial table's main figures, the proposed matches and estimates, each with a reason and source, and the questions above with recommendations.
- Proposed mapping files, with `status = proposed`, for Henrik to approve: matches from staff table names to program codes (if any are needed beyond the published names), and the estimated position counts, each with its basis. Estimates go in a file of their own, so they can't be mistaken for the City's figures.
- No processing code. The trial may use a scratch script, which isn't kept.

**Out of scope:**
- Building the measures into the dashboard (a later coding brief).
- Capital positions as a measure of their own.
- Actual staffing (the variance reports' actuals): these are approved budgets.
- Asking the City for anything.

**Done when:**
- Every program in every year has an operating position count that is either the City's or a proposed estimate with its basis, or is marked as having none, with the reason.
- The trial's whole-City figures for 2024, 2025 and 2026 are compared with the trial of 2026-12-19, and any difference is explained.
- Capital recoveries are on one stated basis in every year.
- Each of the five lessons has a proposed home.
- Henrik has the questions, each with a recommendation.

## Approval

- **Questions 1 to 5, further questions A to E, and both mapping files** (Henrik, 2026-12-22: "agreed to all"): the Report's recommendations as written. Police counted all operating for 2021–26, marked as an estimate. The TTC's combined count split by pay share, with the City's 13,841 for 2022. The budget notes' splits for Water, Solid Waste and Parking in 2020–21, and the mean capital share for 2022. Measures shown for whole programs and groups only, with estimates marked. The support weighting shown only for the whole City or a group, with a sentence on why it differs from the article's 27.87%. No measure for City Council, the Mayor's Office, the TRCA, or the Housing Secretariat in 2022. The "book total less capital" rule. A coding brief later adds the six budget-note figures and the TTC's 2022 count to the staff tables.
- The planner marked every row of `staff-positions.program-codes.csv` and `staff-positions.estimates.csv` `approved (Henrik, 2026-12-22; proposed by pbrief-011)`.

## Report

- **Model and usage:** Opus 5.5. `/usage` at the start: 49% of the week, 72% Fable (passed on by the planner). The limits were reset and doubled during the run, so an end reading can't be compared with that one. Tokens from `ai-scripts/session_usage.py 18f31321`: 48 replies, 102 new input, 195,018 cache written, 4,332,972 cache read, 48,409 output. The log shows only the part of the run after the context was summarized (10:10 to 10:20), so the whole run used more.
- **Produced:**
  - This Report.
  - `mappings/staff-positions.program-codes.csv` (433 rows, `status = proposed`): every `total` and `book only` row of the staff tables, matched to a program code.
  - `mappings/staff-positions.estimates.csv` (123 rows, `status = proposed`): every program-year whose operating count isn't the City's figure as the staff table gives it. Each row is an estimate with its basis, a City figure taken from a budget note, or "none" with the reason.
  - No processing code. The trial ran from scratch scripts, which aren't kept.
- **Decisions still needed from Henrik:** questions 1 to 5 below, A to E under "Further questions", and approval of the two mapping files.
- **What the skill should learn:** see "Where the five lessons belong" and "General rules" below.

### Method

**Pay** is the salaries and benefits in the statement's direct service costs, less the recoveries from capital that pay for staff.
- City categories: "Salaries And Benefits" (2019, 2020), then "Salaries" and "Benefits" (2021 on). They're all in direct service costs in every year.

**Support** is the rest of direct service costs, apart from the capital recoveries.
- City categories: Materials & Supplies, Equipment, Service And Rent (the parts not contracted out), and Other Expenditures.
- Contracted services are in Outsourcing, so they're left out, as decided.
- Grants, debt interest, offsets and internal charges are left out too.

**Internal charges** (inter-divisional charges) are left out. They're a cost to the program but not to the City. Counting them would count some costs twice across a group of programs: Fleet's fuel and parts would count once in Fleet and again in the programs it charges. They could be shown beside the measure as a separate figure.

**Positions** are operating positions only, from the staff tables' `total` and `book only` rows, matched to program codes. Where a table gives no operating count, the estimates file gives one or says none.

**Capital recoveries, on one basis.**
- In 2026 the City books them as `Contra-Cap-S&B`, −$327.1M inside Salaries, and `Contra-Cap-Othr`, −$10.4M inside Outsourcing. So 96.9% recovers pay.
- Before 2026 they're a category of their own: "Transfers From Capital", called "xTransfers From Capital" in 2025.
- Program by program, 2025's amounts are close to 2026's `Contra-Cap-S&B`:

  | Program | 2025 Transfers From Capital | 2026 Contra-Cap-S&B |
  |---|---|---|
  | Engineering and Construction | −$72.2M | −$71.4M |
  | Technology Services | −$32.6M | −$40.3M |
  | Transportation | −$28.2M | −$28.5M |
  | Corporate Real Estate Management | −$22.9M | −$24.5M |
  | Toronto Water | −$15.0M | −$17.9M |

- **Basis:** before 2026, each program's recoveries in direct service costs are taken off its pay, at the share that program books against salaries in 2026. That share is 100% where the program has no 2026 split, and below 99% only for Engineering and Construction (92.3%), Legal (98.9%), PPFA (95.7%), Toronto Water (97.6%) and Transportation (89.1%). The rest is left out of support, as 2026's `Contra-Cap-Othr` is: it's in Outsourcing.
- **Taken off pay** (all programs; the corporate accounts have no capital recoveries):

  | Year | Taken off pay |
  |---|---|
  | 2019 | $198.6M |
  | 2020 | $192.3M |
  | 2021 | $183.9M |
  | 2022 | $199.0M |
  | 2023 | $221.8M |
  | 2024 | $241.9M |
  | 2025 | $299.1M |
  | 2026 | $327.1M, already in Salaries |

  Of 2019's $207.0M in direct service costs, $8.4M is left out as non-pay.
- **Not moved:**
  - 2020: one "Transfers From Capital" row of −$78.1M under grants and transfers, in Shelter, Support and Housing Administration. It isn't pay.
  - 2026: `Contra-Cap-Othr`, as above.

### The trial (not for publication)

**Whole City.** These are the programs with an operating count and pay above zero. The corporate accounts, City Council, the Mayor's Office and the TRCA are left out.

| Year | Operating positions | Pay | Support | Pay per position | Support per position | Support weighting | Estimated positions |
|---|---|---|---|---|---|---|---|
| 2019 | 52,224 | $5,519M | $937M | $105,687 | $17,947 | 17.0% | 68 (0%) |
| 2020 | 52,972 | $5,735M | $959M | $108,269 | $18,108 | 16.7% | 13,780 (26%) |
| 2021 | 53,459 | $5,896M | $1,034M | $110,281 | $19,348 | 17.5% | 21,387 (40%) |
| 2022 | 55,136 | $6,153M | $1,052M | $111,589 | $19,075 | 17.1% | 24,692 (45%) |
| 2023 | 56,145 | $6,491M | $1,080M | $115,618 | $19,238 | 16.6% | 21,975 (39%) |
| 2024 | 57,658 | $6,802M | $1,148M | $117,974 | $19,904 | 16.9% | 22,846 (40%) |
| 2025 | 59,930 | $7,409M | $1,213M | $123,628 | $20,240 | 16.4% | 23,450 (39%) |
| 2026 | 61,224 | $8,143M | $1,187M | $133,002 | $19,380 | 14.6% | 23,721 (39%) |

"Estimated positions" counts only the true estimates: Police, the TTC split, the small offices taken as all operating, and Toronto Water and Solid Waste in 2022. Almost all of it is Police and the TTC.

Two other kinds of count are not in that column:
- **The City's own figures, put together** (the "book total less capital" rule below): 11,807 positions in 2020, 10,347 in 2023, and fewer in the other years.
- **City figures taken from budget notes:** 3,130 positions a year in 2020 and 2021.

**Compared with the trial of 2026-12-19.** That trial divided dollars only: direct service costs other than salaries and benefits, over salaries and benefits.
- Done the same way over every program, it gives 16.9%, 16.4% and 14.5% for 2024 to 2026. With the corporate accounts it gives 17.3%, 16.6% and 15.1%. Both match that trial exactly.
- This trial's 2026 figure is 14.6%, not 14.5%. The difference comes from the programs it leaves out: City Council, the Mayor's Office and the TRCA.
- Fleet Services' support weighting goes from 160% in 2025 to 97% in 2026, as in that trial. This trial adds the per-position figures: its support per position goes from $186,500 to $115,900 as positions go from 207 to 341.1.

**Selected programs** (an asterisk marks an estimated count):

| Program | 2019 | 2022 | 2026 |
|---|---|---|---|
| Toronto Police Service | 7,881 positions, pay $129k, support $3.6k | 7,604\*, $149k, $3.9k | 8,419\*, $185k, $4.7k |
| TTC Conventional | 12,941, $107k, $25.6k | 13,275\*, $113k, $28.7k | 14,685\*, $139k, $28.0k |
| TTC Wheel-Trans | 637, $109k, $24.2k | 566\*, $113k, $26.6k | 614\*, $139k, $17.0k |
| Toronto Fire Services | 3,211, $142k, $3.7k | 3,205, $154k, $4.4k | 3,379, $165k, $5.2k |
| Paramedic Services | 1,482, $132k, $6.3k | 1,793, $140k, $7.2k | 2,357, $155k, $10.3k |
| Toronto Public Library | 1,732, $87k, $18.5k | 1,804\*, $89k, $18.7k | 1,996, $109k, $18.0k |
| Toronto Water | 1,721, $104k, $75.1k | 1,756\*, $103k, $70.5k | 1,842, $118k, $83.7k |
| Parks and Recreation | 4,383, $67k, $11.5k | 4,587, $71k, $12.0k | 4,831, $77k, $12.7k |
| Fleet Services | 184, $107k, $157.7k | 206, $95k, $167.2k | 341, $120k, $115.9k |
| Transportation Services | 1,047, $81k, $55.3k | 1,236, $87k, $47.2k | 1,479, $108k, $39.9k |

**What the files show, and what is our reading.**
- **What the files show:** support per position ranges from about $4,000 (Police, Fire) to over $100,000 (Fleet, the Parking Authority). It's highest where a program buys goods that it passes on to others or uses up on the City's behalf:
  - Fleet: fuel and parts;
  - Toronto Water: chemicals and utilities;
  - the Parking Authority: realty taxes;
  - Transportation: road materials and utilities.
- **Our reading:** the measure compares a program with itself over time better than it compares programs with each other.
- **Police's pay per position** is the pay per approved position. Both budget notes say fewer positions are funded than approved:
  - 7,450 funded in 2020 (`2020.Toronto Police Service.9789-TPS-2020-Public-Book-V1.pdf` p. 5);
  - 7,388 in 2021 (`2021.Toronto Police Service.9179-Police-2021-Public-Book.pdf` p. 7).

  So pay per filled position would be higher.

**Moves of more than 25% in a year.** These are pay or support per position, for programs with 20 positions or more.

*Explained by the files:*
- **Services moved between programs** (`mappings/program-scope-changes.csv`):
  - Environment, Climate and Forestry 2026: Urban Forestry and Facilities Management came in. Operating positions went from 126 to 525, and support per position from $2.2k to $7.6k.
  - Development Review 2026: positions went from 50 to 392.9.
  - Financial Operations and Control 2025: Purchasing moved out.
  - Housing Secretariat 2022: see Further question E.
- **Counts that change with the City's own figures:**
  - Engineering and Construction 2026: operating positions fell from 159.1 to 81.7 while capital positions rose to 551.4, so support per position doubled.
  - Fleet 2026: operating positions went from 207 to 341.1.
- **City Manager 2025 and 2026:** the FIFA World Cup service's rentals, $7.1M in 2025 and $28.2M in 2026.
- **The Parking Authority 2026:** Equipment was $22.3M in 2025 and nothing in 2026. The files don't say why.

*Our reading, not stated in the files:*
- **COVID:**
  - TO Live 2021: 52 operating positions, against 236 in 2020. Pay per position rose from $77k to $107k, and fell back to $67k in 2022 when positions came back.
  - Exhibition Place 2021: 248, against 352.
  - Shelter, Support and Housing Administration: support per position went from $10.8k in 2019 to $21.7k, $54.1k, $21.9k and $34.9k from 2020 to 2023. That is $9.3M, then $20.0M, $57.8M, $23.8M and $36.3M.
- **The 2026 election:** the City Clerk's support per position went from $14.3k to $21.8k in 2026.

*Not explained by the files:*
- The Toronto Atmospheric Fund 2023: 16 positions became 33 with flat pay, so pay per position fell from $180k to $100k.
- CreateTO 2022: pay per position fell from $163k to $118k.
- Technology Services 2021 and 2025: support up more than 25%.
- Toronto Emergency Management 2024 and 2026.
- Toronto Cyber Security 2023 and 2024.
- PPFA 2020, and Engineering and Construction 2021 and 2023: support down.
- The Auditor General 2020: support down from $7.7k to $4.2k.

Most of these last moves are in support of a few hundred thousand dollars or less.

### Proposed matches (`staff-positions.program-codes.csv`)

All 433 total and book-only rows match a code:
- 311 match the detailed budget's name for that year exactly;
- 62 differ only by "&" against "and", or the kind of apostrophe;
- 24 match the name the detailed budget uses in another year for the same code: Toronto Fire Services, the OCFO and Treasurer, the Integrity Commissioner, TO Live and TAF in 2019, Information and Technology 2020, Environment and Energy 2022, PFR, SDFA, PPFA, CISO and City Manager's Office in 2025, PPFA 2026;
- **36 are proposed:**
  - The TTC names. 2019 has Conventional Service → P56 and Wheel-Trans service → P57. From 2020, "Toronto Transit Commission" → P56 and P57 together, split in the estimates file.
  - Non-Program, Non-Program (Parking Tags) and Parking Tag Operations → P30. The positions are parking tag operations (the 394 of the Police Parking Enforcement Unit, which the tables also list as a repeat), and Non-Program Expenditures is the only corporate account with salaries ($146.8M in 2019, $85.4M in 2026).
  - Transit Expansion Office → P60.
  - Office of the Auditor General → P05.
  - Toronto Lobbyist Registrar → P37.
  - Ombudsman Toronto → P38.
  - "Policy Planning Finance and Administration" (2021, no commas) → P40.
  - Office of the CISO (2022) → P35.
  - "Parks, Forestry, & Recreation" (2023) → P39.
  - "Housing Secretariat and the Housing Development Office" (2026) → P02. The budget book's table calls it Housing Secretariat, with the same 279 positions.

All of these are renames. None is a reorganization.

Every program with a budget has a staff row except Capital & Corporate Financing and Non-Program Revenues (corporate accounts), and the TRCA from 2020 on.

### Proposed estimates (`staff-positions.estimates.csv`)

Each row has the City's total and operating count as the staff table gives them, the count used, the method, its basis and the source.

| Method | Programs and years | Basis |
|---|---|---|
| All operating | Police 2021–26; Parking Authority 2022–25; Auditor General, Integrity Commissioner, Lobbyist Registrar, Ombudsman and Police Services Board, in years without a split | The City states all-operating in other years (Police 2019 and 2020: `2020.Toronto Police Service.9789-TPS-2020-Public-Book-V1.pdf` p. 5, "7,881.0 operating service delivery positions"), and the program has no capital recoveries |
| TTC split by pay | P56 and P57, 2020–26 | The City's combined operating count, split by each part's share of pay. Tested on 2019, where the City gives both: Wheel-Trans 642.8 against the City's 637 (+0.9%). 2022: the 2023 TTC budget note (`2023.Toronto Transit Commission.backgroundfile-231069.pdf` p. 11) gives 13,841 "Approved Operating Positions" for 2022. This method gives Wheel-Trans about 566, against the book's 592 total positions |
| Book total less capital | 33 program-years from 2020 to 2026 | The item's total is from before the changes made in the same item, or in 2023 by Council (the staff table's note says so). The budget book's total includes them. Operating = book total less the item's capital positions, so the changes are taken as operating |
| Book total less capital share | Toronto Water and Solid Waste, 2022 | The book's total less the mean capital share of 2021 (budget note) and 2023 (agenda item): 6.74% gives Water 1,756.4; 4.90% gives Solid Waste 1,083.5 |
| City figure in a budget note | Toronto Water, Solid Waste and Parking Authority, 2020 and 2021 | The budget notes state the split. Water: 95 capital and 1,725.3 operating in 2020 (TW note p. 5), 116.0 and 1,725.3 in 2021 (p. 7). Solid Waste: 50.4 and 1,077.9 in 2020 (p. 6, the staff version of the note), 47.6 and 1,077.7 in 2021 (p. 9). Parking: 326.5 operating in both (pp. 5 and 6). The file names are in the estimates file |
| None | Corporate accounts; City Council and the Mayor's Office (all years); TRCA (all years); TAF 2019; Housing Secretariat 2022 | See Further questions |

The six budget-note figures are the City's, not estimates. They sit in this file only until they reach the staff tables (Further question D).

### The five questions

1. **Police's split, 2021 to 2026.** The budget notes, the variance reports' staffing pages and the agenda items give totals only. The 2021 budget note (`2021.Toronto Police Service.9179-Police-2021-Public-Book.pdf` p. 7) gives a "staff complement ... of 7,524 positions". Police have no capital recoveries in any year.
   *Recommendation:* all operating, marked as an estimate, citing the 2020 note. Disclose that the count is approved positions, above the funded number.
2. **The TTC.**
   *Recommendation:* split the City's combined operating count by each part's share of pay.
   - The 2019 test is close (+0.9%).
   - For 2022, use the 2023 budget note's 13,841, a City figure, instead of the brief's idea of capital shares.
   - Because the split is by pay, Conventional and Wheel-Trans get the same pay per position by construction. So show the TTC's pay per position for the pair. Show support per position for each part, marked as an estimate.
3. **Rate-supported programs, 2020 to 2022.**
   *Recommendation:*
   - Use the budget notes' own splits for 2020 and 2021, which are better than an estimate.
   - For 2022, use the mean capital share of 2021 and 2023. The 2023 notes give only 2022 totals.
   - The Parking Authority is all operating in every year where it's stated.
4. **Where the measures show.**
   *Recommendation:* as the brief proposed.
   - Show them for whole programs, and for groups of whole programs, such as an Organization area or the rate-supported filter.
   - Never show them for a service or activity.
   - Mark an estimated count wherever it's used.
   - Add a group's positions and dollars before dividing. Don't average the programs' figures.
   - A group in which some programs have no count leaves them out of both the positions and the dollars, and says so.
5. **Whether to publish the support weighting.**
   *Recommendation:* publish pay per position and support per position. Show the weighting only as a figure for the whole City or a group, in the About text, not as a third measure per program. Per program it is very uneven (Fleet 97% to 160%, Police about 3%), and it is easy to misread as overhead.
   - It isn't comparable with the article's 27.87% for 2021 (this trial: 17.5% for 2021).
   - The article counted minor contracted services as support. They are now out, as Henrik decided.
   - It included corporate accounts and programs with no staff count.
   - It didn't take capital recoveries off pay on this basis.

   Say this in one sentence where the weighting is shown.

### Further questions

- **A. City Council and the Mayor's Office:** no measure.
  - Their counts appear to cover elected officials only: City Council has 25 positions against $19.1M to $29.7M of pay, and the Mayor's Office 1 against $2.5M to $3.1M. The pay covers their staff too.
  - That's our reading; the City doesn't say.
- **B. The TRCA:** no measure.
  - From 2020 the detailed budget holds only the City's payments to it, with no salaries.
  - The 2019 count (812.9) is for an outside authority, and gives $51,000 of pay per position.
- **C. The "book total less capital" rule.**
  - Where the agenda item's total is from before changes in the same item, and the staff table's note explains the difference fully or partly, use the book's total less the item's capital positions. This takes the changes as operating, and marks the count as an estimate.
  - Differences that the note leaves unexplained stay as the City's figure: Parks, Forestry and Recreation 2019 (−1.3), and the rest under 1.
  - Approve or correct. The alternative is the item's own operating count, which leaves the added positions out of the count while their pay is in the budget.
- **D. The six budget-note figures** (Water, Solid Waste and Parking, 2020 and 2021) and the TTC's 2022 combined count.
  - Proposed: a coding brief that adds them to `data/summaries/{year}.staff-positions.csv` through `export_staff_positions.py`, with the words checked on the page cited.
  - The estimates file then keeps only true estimates.
- **E. The Housing Secretariat 2022:** no measure.
  - The table gives 54 positions, 50 operating. But the program's pay is $17.8M, of which $14.4M is in Social Housing System Management, which moved in from Shelter, Support and Housing Administration in 2022. That would be $357,000 per position.
  - The files don't say whether the moved staff were counted in Shelter's 1,090 or nowhere.
  - Shelter's 2022 measure may be understated per position if the staff were moved but are still counted there. That's our reading, worth a note.

### Where the five lessons belong

The method for the staff tables isn't in any skill. `export_staff_positions.py` does the arithmetic, and its rules are in the cbrief-013 and cbrief-015 briefs.

*Proposed:* a new skill, `prepare-staff-positions`, for reading a year's staff counts from agenda items, budget notes and the budget book. These lessons would be its first rules, with the two general rules below.

1. Look at the program's own pages before calling a difference unexplained → **the new skill**.
2. Test each of two disagreeing totals against the change printed beside it → **the new skill**, and also `prepare-budget-year`, since it applies to any two printed totals.
3. Have the script check that cited words are on the cited page → **project notes** (CLAUDE.md, "Rules for working with the data"). It applies to every script that quotes a PDF.
4. Say which years a document covers when using it for another year → **project notes**, beside "Separate what the files show from guesses about why".
5. Name another row by its name in that table → **the new skill**.

### General rules

- **Budget notes:** before estimating a split, look in the program's budget note for the year. In 2020 and 2021 they state operating and capital positions where the agenda item gives only a total.
- **Later notes for earlier years:** a later year's budget note can give an earlier year's approved count. The 2023 TTC note gives 2022's operating positions.
- **Totals before changes:** when an agenda item's total is from before changes in the same item, the budget book's total is the one that matches the approved budget's dollars.
- **Capital recoveries:** before any trend in pay, take capital recoveries off salaries at one stated share, using the year in which the City itself splits them.
- **Count against pay:** a count that is out of step with its program's pay (more than about $250k, or less than about $50k, per position) is a sign that the count and the dollars cover different things. Look for the reason before using it.

## Review

_(only if Henrik asks for one)_
