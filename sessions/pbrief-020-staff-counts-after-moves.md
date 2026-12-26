---
title: Staff counts in the year that a service moves, starting with the Housing Secretariat and Shelter in 2022
status: done
written: 2026-12-25
depends_on: cbrief-060 (run this after version 1.5.0 is deployed)
---

# pbrief-020: Staff counts in the year that a service moves

## Brief

**Goal:** settle what the dashboard and `output/staffing.csv` should show for the Housing Secretariat (P02) and Shelter (P42) in 2022, and whether any other program has the same problem in the year of a move.

**Where it comes from:** Henrik asked whether the next year's figures could be the basis for a corrected estimate, when a service moves and the staff count doesn't (2026-12-25). The planner's first look says yes for 2022. Check everything below again; none of it has been reviewed.

**What the planner found**

1. **The count and the dollars describe different structures.** Council approved 54 positions for Housing and 1,127 for Shelter. The approved 2022 Shelter budget note (`2022.Shelter, Support and Housing Administration.96c0-…-Budget-Note.pdf`, PDF p. 11) has that count beside a budget that still holds Social Housing System Management, $562,857.5 thousand. The detailed budget has $558.2M of that service under Housing, and only $4.6M under Shelter. So the count is from before the move, and the detailed budget from after most of it. This looks like timing, not a forgotten update.
2. **The City restated the 2022 positions a year later.** The 2023 budget notes, in Table 1, column "2022 Budget", row "Approved Positions", all positions, capital included:

   | | Approved in 2022 | Restated in the 2023 notes | Source of the restated figure |
   |---|---:|---:|---|
   | Housing Secretariat | 54 | 230.0 | `2023.Housing Secretariat.backgroundfile-231042.pdf`, PDF p. 16 |
   | Shelter, Support and Housing Administration | 1,127 | 946.1 | `2023.Shelter, Support and Housing Administration.backgroundfile-231127.pdf`, PDF p. 12 |
   | Both | 1,181 | 1,176.1 | |

3. **So Shelter's 2022 figure on the dashboard is probably wrong.** It shows 1,090 operating positions and $107,322 of pay for each. The count includes about 176 people whose pay is under Housing. Housing shows no measure for 2022 (Henrik, 2026-12-22, pbrief-011, question E).
4. **The restated counts give averages that look odd.** Less the capital positions approved in 2022 (4 and 37), they are 226 and 909.1 operating positions:

   | Average pay | 2021 | 2022, restated count | 2023 |
   |---|---:|---:|---:|
   | Housing Secretariat | $128,628 | $78,915 | $106,114 |
   | Shelter | $110,649 | $128,678 | $112,849 |

   The reason isn't known. Some leads: the restated dollars differ from the detailed budget's too (Shelter $628.0M gross against $673.6M; Housing $701.7M against $646.9M); the Shelter note gives $117,776.2 thousand of salaries and benefits for the 2022 budget (PDF p. 13); $3.3M of pay for Social Housing System Management is still under Shelter in the detailed budget; the Shelter note mentions COVID-19 pay; and the Housing note mentions vacancies. The capital split of the restated counts isn't given, so 4 and 37 are an assumption.

**Inputs:** `output/staffing.csv`, `mappings/staff-positions.estimates.csv` and `scripts/export_staffing.py`; `data/summaries/{year}.staff-positions.csv`; `mappings/program-scope-changes.csv` (12 moves: 6 in 2020, 2 in 2022, 3 in 2025, 1 in 2026); `working/2021.csv` to `working/2023.csv`; the budget notes above, and those of the year after each move; `sessions/pbrief-011-staffing-measures.md` for the rules in force. Read PDFs with `ai-scripts/pdf_text.js`.

**Work to do**

1. Check findings 1 to 4 against the files.
2. Look for the reason behind the averages in finding 4. Separate what the files show from guesses.
3. Do the same check for each of the other 10 moves, for both programs. Does the count approved in the year of the move come with the same services as the detailed budget? Where the next year's note restates the count, compare the two. Most of the budget notes from 2024 on aren't in the project, and there are none for 2027, so say plainly which moves can't be checked. If a note that would settle one is missing, name it, and don't download it.
4. Look also for a restated count that differs a lot from the approved one where no move is listed. List those, but propose nothing for them.
5. Propose what to show for each case found, with the figures before and after for the programs, their groups and the whole City.

**Rules**

- No figure is taken from pay alone. An average that we get by assuming an average isn't a finding.
- Never count the same staff in two programs. Whatever is proposed for one program of a pair has to fit the other.
- A restated count is the City's figure, but its operating share is our estimate, so it's marked as one, with its reason and source.
- The approved counts stay in the data, beside any restated ones. The City's total for 2022 doesn't change without a reason: account for the 4.9 positions between 1,181 and 1,176.1, or say that they're unexplained.

**Questions for Henrik:** bring each with a recommendation.

- A. For 2022, which of these: the restated counts for both programs, marked as estimates; no measure for either program; or a measure for the two together only? The planner has no recommendation until the averages are understood.
- B. Do the notes on the 2022 moves need new wording? They now say that "the two programs' staffing figures can't be compared across the change".
- C. Should the general rule go in the `prepare-staff-positions` skill: in a year when a service moves, check that the count and the dollars cover the same services, and look at the next year's budget note?

**Deliverable:** this file's Report, with the evidence, the proposed rows for `mappings/staff-positions.estimates.csv` and any proposed wording. Don't change the mapping file, `output/`, the scripts or the dashboard. A coding brief makes the changes after Henrik approves them.

**Out of scope:** activity trends; a split of positions by service; the audit of other years' estimates; anything under `data/`.

**Done when:**

- Each of the 12 moves has a result: the count fits, the count doesn't fit, or it can't be checked, with file and PDF page.
- The 2022 averages are explained, or the Report says what was tried and that they aren't.
- Every proposed figure has a source, a reason and its effect on the groups and the City.
- Henrik's questions are ready, each with a recommendation.

**Machine:** reading and small scripts only. No browser or build. Opus only.

## Approval

- The brief itself: Henrik, 2026-12-25 ("yes, write that brief, to run after 1.5.0"). Its results need Henrik's approval, and nothing here goes live before that.

## Report

- **Model and usage:** Claude Opus 5.6, as a subagent of the planner's session (2026-12-25). Its tokens are in that session's log.
- **Produced:** this Report only. No mapping, script, output or page was changed. The scratch scripts aren't kept.
- **Decisions still needed from Henrik:** questions A to C, the two proposed rows and the four pieces of wording, all below.
- **What the skill should learn:** the rule under question C.

### Results in short

1. **Only the two 2022 moves have the problem.** Shelter's 2022 figure on the dashboard ($107,322 for each of 1,090 positions) is wrong: Council's count goes with a budget that still has all of Social Housing System Management, and the detailed budget has 99% of that service's expenses, and 77% of its pay, under Housing.
2. **The other ten moves fit**, 2025 and 2026 included. The missing budget notes aren't needed: Council's decision prints each program's budget by service just before its count, and those budgets equal the detailed budget.
3. **The averages in finding 4 look odd because the restated counts don't fit the detailed budget either.** The City moved more pay when it restated 2022 than the detailed budget had moved. Neither count fits either program alone. The two programs together do fit.
4. **Recommendation:** for 2022, one average for the two programs together, with Council's own counts: $118,259 of pay and $21,481 of support for each of 1,140 positions.

### Findings 1 to 4, checked

**1. Confirmed, with better evidence.** Council's decision gives the count and the budget by service together (`data/budget agendas/2022.Budget.Agenda Item History - 2022.EX30.2.pdf`). Amounts are gross, in thousands.

| | Decision: services | Decision: gross | Decision: positions | Detailed budget: gross |
|---|---|---:|---|---:|
| Housing Secretariat (PDF p. 3) | New Affordable Housing Development, Housing Improvement Programs, Housing Policy & Partnerships | 72,311.7 | 54: 4 capital, 50 operating | 646,862.7 |
| Shelter (PDF p. 5) | Homeless and Housing First Solutions 689,710.9; Social Housing System Management 562,857.5 | 1,252,568.4 | 1,127: 37 capital, 1,090 operating | 678,202.5 |
| Both | | 1,324,880.1 | 1,181 | 1,325,065.2 |

The two together differ by $185.1 thousand. The approved Shelter note's total is $185.0 thousand above the decision's (1,252,753.4, PDF p. 11), so that's a change made in the same decision. The move itself is described as under way: "SSHA is working closely with the Housing Secretariat to effectively transition housing functions to the Housing Secretariat" (same note, PDF p. 10). That it's timing is our reading.

**2. Confirmed.** 230.0 (`2023.Housing Secretariat.backgroundfile-231042.pdf`, PDF p. 16) and 946.1 (`2023.Shelter, Support and Housing Administration.backgroundfile-231127.pdf`, PDF p. 12). The same tables restate 2021 too, as 200.0 and 1,015.2.

**3. Confirmed, with one correction.** 176 is the change in Housing's restated count, not the number of people whose pay the detailed budget has under Housing. Some of their pay is still under Shelter ($4.3 million gross for Social Housing System Management), so the number is lower, and the files don't give it.

**4. The arithmetic is right, and the reason is found.** Next section. One correction: the $3.3 million of pay still under Shelter is $4,302.0 thousand before capital recoveries.

### Why the averages look odd

*What the files show.* Gross salaries and benefits for 2022 come in three versions, in thousands:

| | Housing | Shelter | Both |
|---|---:|---:|---:|
| As approved (Shelter note, PDF p. 15; Housing's three services) | 5,650.7 | 137,797.5 | 143,448.2 |
| Detailed budget | 20,075.1 | 123,373.0 | 143,448.1 |
| Restated a year later (2023 notes: Housing PDF p. 18, a picture, so a text search misses it; Shelter PDF p. 13) | 25,368.6 | 117,776.2 | 143,144.8 |

- The detailed budget is the approved budget with $14,424.5 thousand of Social Housing System Management's pay moved to Housing.
- The restated version moves $5.3 to $5.6 million more. $4,302.0 thousand of it is the rest of that service's pay. The remaining $1.3 million must come from Homeless and Housing First Solutions, the only other service that Shelter has. The notes' two sides differ by $0.3 million, unexplained.
- So the restated counts beside the detailed budget's pay give Housing staff without their pay ($78,915), and Shelter pay without its staff ($128,678).

*A test.* With count and pay from the same version, the averages aren't odd:

| Average pay per operating position, 2022 | Housing | Shelter | Both |
|---|---:|---:|---:|
| Approved count, approved pay | $99,722 | $119,110 | $118,259 |
| Restated count, restated pay (capital positions of 4 and 37 are assumed) | $102,337 | $122,521 | $118,502 |
| Approved count, detailed budget's pay (the dashboard now) | none | $107,322 | – |

*What isn't explained.* Shelter's pay is still somewhat high in 2022 in every version ($110,649 in 2021, $112,849 in 2023), so the move isn't the cause. For the two together it goes from $111,108 to $118,259 to $111,629: up 6.4%, down 5.6%, inside the skill's 10% limit. Leads, not findings: the Shelter note names "filling of vacancies in 2021" and additions to staff (PDF p. 15); and COVID-19 pay may not have approved positions behind it. The 2023 note gives COVID-19 costs as one sum, with no salaries (PDF p. 22), so the files can't settle it.

**The 4.9 positions** between 1,181 and 1,176.1 are unexplained. No note has a line for them. Programs with no move were restated by similar amounts (the Controller, 733 to 729.0; Seniors Services, 3,039.0 to 3,048.9), so small changes during the year are likely, but that's a guess. The recommendation doesn't use the restated counts, so the City's total isn't affected.

### The 12 moves

"Fits" means that the budget printed with the count has the same services, and the same gross total, as the detailed budget. Decisions are in `data/budget agendas/`: 2019.EX2.5, 2020.EX13.2, 2022.EX30.2, 2024.MPB15.1, 2025.MPB27.1, 2026.MPB38.1. The 2020 notes are the approved ones, all PDF p. 4. Gross is in thousands.

| # | Year | Service | From | To | Result |
|---|---|---|---|---|---|
| 1 | 2020 | Financial Strategies, Analysis & Policy Development | CFO and Treasurer: 112 positions, 16,567.6 (`…9754-…`) | Controller: 693, 80,408.8 (`…9783-…`) | **Fits.** The decision moves 18 positions with the money (PDF p. 13) |
| 2 | 2020 | Environment & Energy | Facilities, Real Estate, Environment & Energy, whose last year is 2019: 206,795.4 (2019.EX2.5 p. 13) | Environment & Energy: 101.6, 17,095.7 (`…9767-…`; decision p. 12) | **Fits** |
| 3, 4 | 2020 | Facilities Management; Real Estate | The same | Corporate Real Estate Management: 1,031.4, 193,627.2 (`…970a-…`; decision p. 11) | **Fits.** $24.5 thousand is in the other of the two services |
| 5 | 2020 | Office of Emergency Management | Policy, Planning, Finance & Administration: 170.1, 16,946.5 (`…979d-…`; decision p. 10) | Emergency Management: 21, 3,266.1 (`…96db-…`; decision p. 9) | **Fits** |
| 6 | 2020 | Strategic Partnership | Social Development: 259, 76,830.6 (`…8f3c-…`) | City Manager: 466, 63,403.2, of which 840.0 for this service (`…984b-…`; decision p. 16) | **Fits** |
| 7 | 2022 | Homeless and Housing First Solutions | Shelter: 1,127 (2022.EX30.2 p. 5) | Housing: 54 (p. 3) | **Doesn't fit.** $16.3 million is under Housing, with no salaries |
| 8 | 2022 | Social Housing System Management | The same | The same | **Doesn't fit.** This is the one that matters: $558.2 million, $14.4 million of it pay |
| 9 | 2025 | DG Development Review | Policy, Planning, Finance & Administration: 210.1, 27,739.1 (2025.MPB27.1 p. 7) | Development Review: 50, 9,676.0 (p. 9) | **Fits** |
| 10, 11 | 2025 | Materials Management Stores & Distribution; Purchasing | Financial Operations and Control: 588, 83,028.8 (p. 11) | CFO and Treasurer: 423, 58,755.0 with Purchasing and Materials Management at 22,497.8 (p. 11), plus $80.0 thousand in Part 39 | **Fits.** The counts moved too: 702 to 542.3 and 123 to 289 operating |
| 12 | 2026 | Urban Forestry | Parks and Recreation: 5,125.5, 494,793.6 (2026.MPB38.1 p. 5), plus $150.0 thousand in Part 8 | Environment, Climate and Forestry: 528.6, 117,118.9 with Forestry at 88,052.0 (p. 15), plus $32.0 thousand in Part 41 | **Fits.** 125.6 to 524.6 operating in the new program |

**The year before each move fits too**, with the services in their old programs (for 2024: 2024.MPB15.1 pp. 8, 14 and 15).

**The next year's restated counts**, all positions:
- 2020, in the 2021 notes: CFO 112 to 117.0 (PDF p. 9); Controller 693 to 694.0 (p. 12); Real Estate 1,031.4 to 1,033.4 (p. 9); Environment 101.6 to 101.6 (p. 8, a picture); PPFA 170.1 to 169.1 (p. 9); Emergency Management 21 to 21.0 (p. 8); City Manager 466 to 465.0 (p. 11, a picture); Social Development 259 to 271.0 (p. 10). Nothing suggests that a count was on the old structure. Social Development's 12 are unexplained, and too many for a service of $840 thousand.
- 2025: not checked. The 2026 notes for Policy, Planning, Finance & Administration, Development Review, Financial Operations and Control, and the CFO aren't in the project. The result doesn't depend on them.
- 2026: there are no 2027 notes yet.

**Every other program and year was scanned the same way** (the printed budget beside each count against the detailed budget, 2019 to 2026). No other large mismatch of services came up. This was a scan by script with the exceptions read by eye, not a check of every page.

### Large restatements with no listed move

A list only, over about 3% and 5 positions. Nothing is proposed.

| Budget year | Program | Approved | Restated | Next year's note |
|---|---|---:|---:|---|
| 2019 | Employment and Social Services | 1,911 | 1,799.5 | PDF p. 2 |
| 2019 | TTC | 15,314 | 15,951 | p. 6 |
| 2019 | Transportation | 1,198.3 | 1,290.3 | p. 2 |
| 2019 | PPFA (21 of the 46 are Emergency Management's) | 211.1 | 165.1 | p. 6 |
| 2019 | Court Services | 241 | 253.2 | p. 2 |
| 2019 | Shelter | 904.3 | 935.4 | p. 7 |
| 2019 | Public Health (2.7%) | 1,881.1 | 1,932.1 | p. 6 |
| 2020 | Public Health | 1,921.1 | 2,025.9 | p. 12 |
| 2020 | Technology Services | 830 | 791.0 | p. 8. The new Chief Information Security Officer has 39.0 in its own note (p. 8), exactly the difference |
| 2020 | Social Development | 259 | 271.0 | p. 10 |
| 2022 | Public Health | 2,634.8 | 2,732.8 | p. 10 |
| 2022 | City Manager | 542 | 565.0 | p. 12 |
| 2022 | Technology Services | 770 | 795.0 | p. 11 |
| 2022 | Social Development | 302 | 314.0 | p. 13, a picture |
| 2022 | City Planning (3.0%) | 470 | 484.0 | p. 9 |
| 2022 | Emergency Management | 21 | 26.0 | p. 9 |

The counts of 2021 and of 2023 to 2025 weren't compared this way, because the notes of 2022 and of 2024 on are mostly not in the project.

### Before and after, for 2022

Averages are pay and support per operating position, in dollars of 2022.

| | Now | 1. Restated counts | 2. No measure for either | 3. The two together (recommended) |
|---|---:|---:|---:|---:|
| **Housing:** positions | none | 226 (est.) | none | 50 |
| pay; support | none | 78,915; 2,868 | none | 118,259; 21,481, for both programs |
| **Shelter:** positions | 1,090 | 909.1 (est.) | none | 1,090 |
| pay; support | 107,322; 21,872 | 128,678; 26,224 | none | 118,259; 21,481, for both programs |
| **Community and Social Services:** positions | 14,200.2 | 14,245.3 | 13,110.2 | 14,250.2 |
| pay; support | 92,074; 11,576 | 93,035; 11,585 | 90,806; 10,720 | 93,003; 11,581 |
| **City operations:** positions | 27,704.4 | 27,749.5 | 26,614.4 | 27,754.4 |
| pay; support | 104,018; 18,130 | 104,492; 18,124 | 103,883; 17,977 | 104,473; 18,121 |
| **Human services** (By functions): positions | 3,915.7 | 3,960.8 | 2,825.7 | 3,965.7 |
| pay; support | 98,197; 14,141 | 101,581; 14,143 | 94,677; 11,158 | 101,456; 14,126 |
| **Whole City:** positions | 55,136.2 | 55,181.3 | 54,046.2 | 55,186.2 |
| pay; support | 111,590; 19,075 | 111,822; 19,071 | 111,676; 19,019 | 111,812; 19,070 |

- **The groups are wrong now, not only Shelter.** They count all 1,090 of Shelter's positions and leave out the $17.8 million of pay and $0.6 million of support that moved. Option 3 puts them back: 50 positions and $222 of average pay for the whole City (0.2%), $929 for Community and Social Services (1.0%), $3,259 for Human services (3.3%). Support as a share of the City's pay stays 17.1%.
- In 2022 both programs are in the same area and the same By functions group, so the two together never split across groups.
- 2021 and 2023 don't change.

### Questions for Henrik

**A. What should 2022 show? Recommended: option 3, one average for the two together.**
- It uses Council's counts (50 and 1,090) and the detailed budget's pay, with no estimate. Moving a service between the two can't change it, and the approved version gives the same $118,259.
- Nobody is counted twice or left out, and the groups become right.
- It has a precedent: the TTC's two programs already show one average for both. Here support would be shared too.
- Its cost: neither program has an average of its own in 2022, and Housing shows 50 positions beside $17.8 million of pay. The note has to say why.
- *Option 2* is honest too, but it takes 1,140 positions and $134.8 million of pay out of every total, though the City gives both.
- *Option 1* isn't recommended: it's now known to be wrong for both programs. It also needs an assumed capital split.
- *A fourth way,* the approved count with the approved pay ($99,722 and $119,110), is consistent, but it would show pay that isn't the detailed budget's.
- How sure: very sure that the present figure is wrong and that the two together fit. It rests on printed budgets that match within 0.02%.

**B. Do the 2022 notes need new wording? Recommended: yes, for the two 2022 moves only.** The present sentence says that the programs can't be compared across the change. For 2022 that isn't enough: the count and the pay don't match within the year. Also, the counts change structure a year later than the dollars, between 2022 and 2023, where no note shows now. The other ten moves can keep their sentence.

**C. Should the rule go in `prepare-staff-positions`? Recommended: yes, in a stronger form, for every year and not only when a move is listed.** The check that works is within the same year: the budget printed beside the count. The next year's note is a second look, and it can mislead. Proposed text, for step 5:

> **Check that the count and the dollars cover the same services, in every year.** Council's decision, or the budget note, prints each program's budget by service beside its count. Compare the services and the gross total with the detailed budget's. Allow for the changes that the same decision makes. If they still differ, the count is on another structure:
> - Find the program that has the rest, and test the two together.
> - Next year's note may restate the count. Use a restated count only if the detailed budget's pay is on the restated structure too: compare the note's salaries with the detailed budget's.
> - If only the two together fit, give one average for both, with the approved counts. If nothing fits, give no measure.
> - Some of these tables are pictures, which a text search misses. Look at the page.

### Proposed rows for `mappings/staff-positions.estimates.csv` (option 3)

The first replaces the 2022 row for P02. The second is new.

```csv
2022,P02,Housing Secretariat,54,50,50,measured together,"Council's count, from before the move of Social Housing System Management and part of Homeless and Housing First Solutions from Shelter, Support and Housing Administration. The decision lists neither service in this program ($72.3 million gross), but the detailed budget does ($646.9 million). The two programs' budgets together match the detailed budget's, so average pay and support are given for both together (P02 and P42: 1,140 operating positions). The 2023 budget note restates the 2022 count as 230, capital included; that doesn't fit the detailed budget's pay either.","data/summaries/2022.staff-positions.csv row 4; 2022.Budget.Agenda Item History - 2022.EX30.2.pdf p. 3; 2023.Housing Secretariat.backgroundfile-231042.pdf p. 16",proposed (pbrief-020)
2022,P42,"Shelter, Support and Housing Administration",1127,1090,1090,measured together,"Council's count, from before the move of Social Housing System Management and part of Homeless and Housing First Solutions to the Housing Secretariat. The decision lists both services whole in this program ($1,252.6 million gross), but the detailed budget has only part of them ($678.2 million). The two programs' budgets together match the detailed budget's, so average pay and support are given for both together (P02 and P42: 1,140 operating positions). The 2023 budget note restates the 2022 count as 946.1, capital included; that doesn't fit the detailed budget's pay either.","data/summaries/2022.staff-positions.csv row 7; 2022.Budget.Agenda Item History - 2022.EX30.2.pdf p. 5; 2023.Shelter, Support and Housing Administration.backgroundfile-231127.pdf p. 12",proposed (pbrief-020)
```

If Henrik chooses option 2, P42 gets a row with an empty `operating_used` and the method `count does not fit the dollars`, and P02's basis changes to say where the staff were counted.

**For the coding brief:** `measured together` is a new method. `export_staffing.py` marks every filled estimates row as `estimate`, but these counts are the City's, so `count_source` must be `city`, with no asterisk. The pair's average, for pay and for support, goes on both rows, as `pair_pay` does for the TTC's pay. `output/staffing.csv` changes in the 2022 rows for P02 and P42 only. Its columns stay the same, but `count_method` gets a new value, so it needs a line in `CHANGELOG.md`.

### Proposed wording, for Henrik's approval

1. **Beside the 2022 figure, for either program** (`measure_note`): "Council's 2022 staff counts, 50 operating positions for the Housing Secretariat and 1,090 for Shelter, Support and Housing Administration, are from before services moved between them. The detailed budget's pay is from after most of the move. So average pay and support per position are given for the two programs together. A year later the City restated the 2022 counts as 230 and 946.1, including positions paid from the capital budget."
2. **The two 2022 moves, last sentence** (`moves.ts`): "The City doesn't count staff by service. Council's 2022 staff counts are from before this move, and the detailed budget's pay is from after most of it, so the 2022 averages are for the two programs together. The two programs' staffing figures can't be compared across the change."
3. **A new note on years, 2022 to 2023, for these two programs' staffing:** "The staff counts follow the move of housing services from Shelter, Support and Housing Administration to the Housing Secretariat a year later than the dollars do. So between 2022 and 2023 the Housing Secretariat goes from 50 operating positions to 230. That doesn't mean that the City hired 180 people." (The 230 here is 2023's operating count. It happens to equal the restated 2022 count, which includes capital positions.)
4. **About, "Who has no measure, and why":** take out the sentence on the Housing Secretariat in 2022. Add to "Where the counts come from": "In 2022 the counts for the Housing Secretariat and for Shelter, Support and Housing Administration are from before services moved between them, so their averages are given for the two together."

### What isn't settled

- The 4.9 positions, and the $0.3 million between the two sides of the restated pay.
- Why pay per position is higher in 2022 than in 2021 and 2023 for the two programs together.
- How many of the restated 230 and 946.1 are paid from capital.
- The approved 2022 budget note for the Housing Secretariat isn't in the project. It might print its salaries, which are taken here from the same three services in the detailed budget. It isn't needed for the recommendation.

## Review

_(only if Henrik asks for one)_
