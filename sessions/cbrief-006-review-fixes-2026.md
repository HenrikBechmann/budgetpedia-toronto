---
title: Apply the cbrief-005 review's fixes, 2026
status: done
written: 2026-12-19
written_at: 43e6d84
depends_on: cbrief-005 and its Review
---

# cbrief-006: Apply the cbrief-005 review's fixes, 2026

## Brief

**Goal:** the explanation page discloses the large and unclear items that the review found, the script rejects the wrong journal lines that got through, the two kinds of property tax are in the same group, and hotel rent for shelters is in the same group as the shelter per diems. The formatted spreadsheet can then be rebuilt once.

**Inputs**
- The Review section of `cbrief-005-statement-second-level-2026.md`
- `mappings/`, `output/` and `scripts/normalize_year.py`, as left by cbrief-005
- `docs/2026-budget-restated.md`, `notes/2026-12-18-statement-second-level.md`, `CLAUDE.md` and `.claude/skills/prepare-budget-year/SKILL.md`

**Approval:** Henrik, 2026-12-19, in the session that reviewed cbrief-005: "yes to all three", answering these questions:
1. Move payments in lieu of taxes ($17.5M) to Direct service costs? This approves rule E10 and the new totals in section 1.
2. Leave the shelter and housing per diems ($234.8M) in Outsourcing, and say on the page that this is a judgement?
3. Put the fixes in one short brief, run before the formatted spreadsheet is updated?

Henrik, 2026-12-19, later the same day, in the planning session: "yes, move the hotel rent to outsourcing", answering whether to move the two hotel rent rows ($89.2M) from Grants and transfers to Outsourcing and add that to this brief. This approves the change to E05 and the new totals in sections 1 and 2. It replaces Henrik's decision of 2026-12-18 on hotel rent.

Nothing else in the mappings is approved to change. The list of added labels in section 3 only records labels that Henrik approved with the journal entries on 2026-12-18.

### 1. Payments in lieu of taxes (question 1)

The City budgets two kinds of property tax. `Realty Taxes` ($35.3M, 14 rows) is in Direct service costs. `Pmt In Lieu Of Taxes` ($17.5M, 13 rows) is in Grants and transfers, because the City files it under `Contributions And Transfers`. Move the second next to the first.

Add rule E10 to `mappings/2026.groups.csv`, between E07 and E08. The first match wins, so it must come before E08.

| Rule | adj_type | is_offset | Category | Sub-category | Commitment item | Source row | Group | Rows | Amount |
|---|---|---|---|---|---|---|---|---:|---:|
| E10 | expense | any | Other Expenditures | any | Pmt In Lieu Of Taxes | any | Direct service costs | 13 | 17,532,797.80 |

E08 then covers 245 rows, 2,200,415,155.00, instead of 258 rows, 2,217,947,952.80.

With section 2, three lines of the statement and the expected totals change, and no others:

| Group | Rows before | Amount before | Rows after | Amount after |
|---|---:|---:|---:|---:|
| Direct service costs | 11,530 | 9,493,910,612.87 | 11,543 | 9,511,443,410.67 |
| Outsourcing | 3,755 | 3,594,927,959.76 | 3,757 | 3,684,106,494.23 |
| Grants and transfers | 262 | 2,337,681,879.79 | 247 | 2,230,970,547.52 |

**Status to record:** "approved by Henrik 2026-12-19" for E10. Give E05, E07, E08 and the three changed lines of the expected totals that date too, because their counts and amounts change.

**Reason to record:** both are taxes on property that the City uses, and nobody receives a grant.

### 2. Hotel rent and per diems (question 2, and Henrik's later decision)

**Hotel rent moves to Outsourcing.** Two rows are labelled `Motel/Hotel Rent Chg`: row 14803 ($89,170,243.64, Toronto Shelter and Support Services) and row 14369 ($8,290.83, Toronto Public Health). Together they are $89,178,534.47. Take that label out of rule E05, so that the rows fall to E07:

| Rule | Commitment item | Group | Rows before | Amount before | Rows after | Amount after |
|---|---|---|---:|---:|---:|---:|
| E05 | Household Stabilizat | Grants and transfers | 4 | 119,733,926.99 | 2 | 30,555,392.52 |
| E07 | any | Outsourcing | 3,754 | 3,543,853,583.07 | 3,756 | 3,633,032,117.54 |

Household stabilization stays in Grants and transfers. Rewrite E05's reason so that it no longer mentions hotels, and add the hotel rent to E07's reason.

**Reason to record:** the City buys hotel rooms, and files them under `Service And Rent`. Its 2023 financial report lists "Short term hotel accommodations for meeting the increased demand of shelter beds" ($47M) among its commitments (`2023.95d9-2023-City-of-Toronto-Financial-Report.pdf`, PDF p. 70). That is evidence for 2023, not 2026.

**Per diems stay in Outsourcing.** Two rows are labelled `Welfar Per Diem Cost`: row 14874 ($217,256,533.64, Toronto Shelter and Support Services) and row 4872 ($17,547,681.78, Housing Secretariat). Together they are $234,804,215.42.

On the page, list the two as one judgement. Together they are $323,982,749.89, or 8.8% of Outsourcing.

- **For Outsourcing:** the City files both under `Service And Rent`, the per diems as `Contracted Services`. The hotel rent buys rooms. The per diems look like payments to operators for each person housed, much as child care is paid for.
- **Against:** both support people directly, and the per diem label doesn't say who is paid. The files found so far don't say who runs the hotel sites from day to day.
- **If the reader disagrees about both:** Outsourcing falls to $3,360.1M and Grants and transfers rises to $2,555.0M. Total expenses don't change.

### 3. Script checks (Review, item 3)

Make `scripts/normalize_year.py` stop, with nothing written, when:

- a journal line's activity isn't one the City uses for that program and service, and isn't marked. For a service marked `(2021)`, look in the 2021 working file, as the service check does.
- a balancing line has a source row. These lines add an amount that the City's file leaves out, so there is no row to name. The script already stops if a split names a row that doesn't exist; keep that check.
- the `(added)` labels differ from an approved list, in either direction. Keep the list in `mappings/2026.added-labels.csv`, by entry, line and column, with a status, so that swapping the labels on J04.2 and J04.3 is caught too. Today it has six: category, sub-category and commitment item on J03.1, and commitment item on J04.2, J04.3 and J05.2. Stop if the file is missing.
- a status doesn't start with "approved" and name Henrik and a date. "Approved by nobody" passes now.

The current mappings already meet the activity, source row and status checks (tested 2026-12-19).

### 4. Explanation page (Review, items 2 and 4)

Recompute each figure from `output/` before using it.

- **Repairs:** $9.1M of the $20.1M is `Pub Transit- Clients`, which looks like transit fares for clients.
- **Revenue with no clear source:** $190.2M in All other revenue is labelled only `Sundry Revenue`, `Contrib - Other` or `Cont-Others` (109 rows, 16.6% of the group). Give it the same prominence as the $616.4M in Outsourcing. Some of these payers are discussed elsewhere on the page, so don't count them as extra.
- **Costs of collecting taxes and earning investment income:** $12.7M of the $17.0M (row 6065) is labelled only `Other Expenses`. Correct the description, and say that it is outside the $616.4M.
- **Rentals:** $27.1M of the $77.3M is one row for the FIFA World Cup (row 675).
- **Smaller points:** "everything else" ($305.7M) is after subtracting the $17.0M. Capital recoveries lower Direct service costs by $327.1M and Outsourcing by $10.4M. Grants and transfers is after a negative row of $29.4M, `Income Credits` (row 12900).
- **Property tax the City may pay itself ($52.9M):** once E10 is in, both kinds are in Direct service costs. Say so.
- **What the script checks:** make the page's claim match the checks in section 3.
- **Review status:** cbrief-005 is now reviewed, here and in `CLAUDE.md`. Say that this brief's changes are not, until they are.

### 5. Notes and skill

- Update the figures and decisions in `notes/2026-12-18-statement-second-level.md`. Add the hotel rent decision as a new dated row, and mark the 2026-12-18 row as replaced for hotel rent only. `Services` in Outsourcing becomes $933.5M (1,396 rows), on the page too.
- Add to the skill: look for the same kind of cost filed in two categories, and report the unknown share of revenue groups as well as expense groups. Also: ask what the City's money buys. Paying a supplier for a service to people is outsourcing; giving money to people or organizations is a grant or transfer.

**Output:** the groups file, expected totals, the list of added labels, the script, the rebuilt files in `output/`, the page, the notes, `CLAUDE.md` and the skill.

**Checks**
- E10 and the changes to E05, E07 and E08 were tried together on 2026-12-19, with the current script in a scratch copy. Every check passed and it gave the figures above. Total expenses stay at 15,732,332,416.30 over 16,989 rows.
- Only 15 rows change group: E10's 13 and the 2 hotel rent rows. No amount, type, category or offset changes. Revenues, the surplus, the transfers and the balance stay the same.
- `2026.reconciliation.csv` and `2026.by-category.csv` don't change, apart from `produced_on`.
- A second run gives identical files.
- **Break tests**, in a scratch copy only: each bad input in the Review's table, the "approved by nobody" status, E10 placed after E08, and the list of added labels missing. Each must stop the script with nothing written.

**Out of scope:** the formatted spreadsheet, which the planner session updates after this brief (Henrik, 2026-12-19); other years; any other change to the mappings.

**Done when:** the figures above are in `output/`, every break test stops the script, and every point in section 4 is on the page.

## Report

_(2026-12-19)_

- **Model and usage:** Opus 5.5. No `/usage` reading taken.
- **Built:**
  - **Mappings:** rule E10, the changes to E05, E07 and E08, the three changed lines of the expected totals, and the new `mappings/2026.added-labels.csv` with the six approved labels.
  - **Script:** `scripts/normalize_year.py` now checks each journal line's activity, requires a blank source row on balancing lines, compares the `(added)` labels with the approved list, and requires every status to say "approved" and name Henrik and a real date.
  - **Explanation page:** every point in section 4, and a new section on hotel rent and per diems.
  - **Notes, skill and `CLAUDE.md`:** updated as section 5 asks. The notes' figures now match the current output.
- **Check results:**
  - **Every figure in the brief matches the files to the cent.** Direct service costs 9,511,443,410.67 (11,543 rows), Outsourcing 3,684,106,494.23 (3,757), Grants and transfers 2,230,970,547.52 (247), total expenses 15,732,332,416.30 (16,989), surplus −1,249,120,858.94, balance −0.24 (18,044).
  - **Only 15 rows changed,** in group and grouping rule only: 13 from E08 to E10, and 2 from E05 to E07. Three lines of the statement changed. The reconciliation and the table by category are the same as before, including their date, because cbrief-005 was produced on the same day.
  - **A second run** gives identical files. `check_rows.py 2026` finds 18,034 of 18,034 rows in both files. Every file in `data/` matches its checksum.
  - **Break tests:** 32 bad inputs each stopped the script with nothing written, and an unchanged copy passed. They cover every case that the brief lists. The rest are variations, such as a balancing line that names a real row, an approved label that isn't used, and "approved by nobody" in each of the six files.
  - **The page:** I recomputed the changed figures from `output/`, checked the links, and looked up the 2023 financial report passage.
- **What the brief got wrong:** nothing that changes a result.
- **Differences from the brief:**
  - **More evidence on the per diems.** The table that lists the hotel rooms (2023 financial report, PDF p. 70) also lists "Contracts with non-profit organizations for additional shelter services", $91M. The page cites it, and says that the link to the per diems is our inference.
  - **Developer tax grants (TIEGs).** The page said that their treatment hadn't been decided. The Agenda session reported that Henrik decided on 2026-12-19 to keep them as an expense, and recorded it in `agenda.md` (commit 1f7a942). At its request, the page now says so. No mapping changed.
  - **An added service needs an added activity.** If a future entry marks its service `(added)`, its activity must be marked too, because there is nothing in the City's file to compare it with.
- **Left out, and why:** the formatted spreadsheet, which is out of scope. It still shows cbrief-004's figures.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn** (added to the skill):
  - Ask what the City's money buys, and call it a judgement if the label doesn't say who is paid.
  - Look for the same kind of cost filed in two categories.
  - Report the unknown share of revenue groups as well as expense groups, and say when a total is after negative rows.
  - Keep an approved list of the labels we add. No total shows that two labels were swapped.

## Review

_(fresh session, 2026-12-19)_

**Result:** the figures are sound, and the mappings were applied as approved. No row is missing, repeated or counted twice that I could find. Every bad input that the brief lists now stops the script. No finding below changes a figure. The follow-ups are newer evidence for the page, one large item it leaves out, and a few wrong inputs that the script still accepts. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2026 workbook with my own code and applied the rules, entries and groups without the project's scripts. All 24 lines match `output/2026.statement.csv` and `mappings/2026.expected-totals.csv`, in amounts and row counts:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −16,981,453,275.24 | 699 |
    | Expenses | 15,732,332,416.30 | 16,989 |
    | – Direct service costs | 9,511,443,410.67 | 11,543 |
    | – Outsourcing | 3,684,106,494.23 | 3,757 |
    | – Grants and transfers | 2,230,970,547.52 | 247 |
    | Operating surplus | −1,249,120,858.94 | 17,688 |
    | Balance | −0.24 | 18,044 |

  - The City's 15 categories and the 22 lines of expected classifications match too.
  - Every file in `data/` matches its checksum. A clean copy rebuilt `output/` byte for byte, twice, and again from an empty folder.
- **Dropped rows, double counting, unexplained jumps:** none found.
  - All 18,034 City rows are in the output once, with the same labels and amounts. The other 10 rows are the journal lines.
  - Compared with cbrief-005's output, exactly 15 rows changed, in `group` and `group_rule_id` only: 13 from E08 to E10, and 2 from E05 to E07. The reconciliation and the table by category didn't change.
- **Mappings applied as approved:** yes.
  - E10 comes between E07 and E08. E05, E07, E08 and the three expected totals have the brief's counts, amounts and dates. The six added labels are the ones listed in the brief.
  - Assigning every row again gave no differences in rule, type, category, group, offset or flag.
- **The page:** every point in section 4 is there. The figures that this brief added or changed are correct, the links within the project work, and the 2023 passage is on PDF p. 70 as cited.
- **Break tests:** I tried 41 bad inputs in scratch copies. 36 stopped the script with nothing written, including every case in the brief. The other five are in item 3.
- **Not checked:** the formatted spreadsheet (out of scope), the web links, and the PDF citations that this brief didn't change.

**Problems and follow-ups**

**1. There is newer evidence on shelter contracts, and it cuts both ways.** The page and rule E07 cite the list of commitments in the 2023 financial report. The 2024 and 2025 reports have the same kind of list:

| Report | Non-profit shelter contracts | Short-term hotel rooms |
|---|---|---|
| 2023 (PDF p. 70) | $91M | $47M |
| 2024 (PDF p. 73) | $104M | not listed |
| 2025 (PDF p. 71) | $133M, of which $106M is due in 2026 | not listed |

- The 2025 figure is better support for treating the per diems as payments to operators, because it covers 2026. It still doesn't mention per diems, so the link stays an inference.
- The hotel line is gone from the two later lists. The page says that the hotel evidence is for 2023 only, but not that later reports drop it. A skeptical reader could find that. The lists don't say why, and it doesn't show that the hotel rent stopped: the 2026 budget has $89.2M for it.
- The grouping still looks right to me, because it rests mainly on the label and the City's own category.
- Files: `data/financial reports/2024.9515-2024-City-of-Toronto-Financial-Report.pdf` and `2025.8df0-2025-CoT-Annual-Financial-Report.pdf`.

**2. The page doesn't mention vacancy adjustments, −$169.8M.** These are 195 negative rows (`Vacancy Adjustments`) in Salaries. They look like the savings the City expects from unfilled jobs. They lower direct service costs by 1.8%. The page already discloses two smaller negative amounts of this kind, $29.4M of income credits and $10.4M of capital recoveries in outsourcing, so this one belongs there too.

**3. The script still accepts a few wrong inputs.** The totals stay the same in each case, and the current files contain none of these errors.

| Bad input | What happens |
|---|---|
| J03.2 with an unknown `kind` and source row 99999 | Passes, and the false source row is written to the output. Only the first line of an entry has its `kind` checked, and the source row check covers only lines marked `balancing`. |
| J04.3 with an unknown `kind` | Passes. The output doesn't change. |
| J01 given the City's own labels for salaries | Passes. Water's $1,111.7M capital contribution is then filed under `Salaries` in the normalized budget and in the table by category. |
| Status "approved, but not by Henrik 2026-12-18" | Passes |
| Status "approved by Henrik 2099-01-01" | Passes |

- The first contradicts the page, which says that the script stops if a balancing row claims to come from one of the City's rows.
- *Suggested fix:* check `kind` on every line, and require the lines of an entry to share it. Check the labels of balancing lines against an approved list, as `(added)` labels are now. Require the exact words "approved by Henrik" or "approved …, Henrik" that the files use, and reject dates in the future.

**4. Smaller point: rent is in two groups.** `Rental-Oper. Costs`, $8.0M (52 rows), is in Outsourcing because the City files it under `Contracted Services`. The other rentals, $77.3M, are in Direct service costs. It is 0.2% of Outsourcing, so a note on the page is enough.

**5. After the follow-ups:** the page ("Who has checked it") and `CLAUDE.md` (Status) still say that this brief's changes haven't been reviewed.

**Question for Henrik**

- **How to make the fixes?** *Recommendation:* one short brief covering items 1 to 5, run before the skill is tested on 2025, because that test will use the same script. None of them changes a figure, so the rebuilt spreadsheet doesn't have to wait. No group needs to change.
