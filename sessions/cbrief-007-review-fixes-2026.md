---
title: Apply the cbrief-006 review's fixes, 2026
status: done
written: 2026-12-19
written_at: 00cd39b
depends_on: cbrief-006 and its Review
---

# cbrief-007: Apply the cbrief-006 review's fixes, 2026

## Brief

**Goal:** the explanation page discloses the large negative amounts and the newer shelter evidence, and the script rejects the five wrong inputs that still get through. No figure, group or total changes.

**Inputs**
- The Review section of `cbrief-006-review-fixes-2026.md`
- `mappings/`, `output/` and `scripts/normalize_year.py`, as left by cbrief-006
- `docs/2026-budget-restated.md`, `notes/2026-12-18-statement-second-level.md`, `CLAUDE.md` and `.claude/skills/prepare-budget-year/SKILL.md`
- The City's 2024 and 2025 financial reports, in `data/financial reports/`

**Approval:** Henrik, 2026-12-19, in the planner session: "yes, write the brief for the five fixes". The five are the ones in the cbrief-006 Review, which the planner had just listed. This covers the reason and source text of rule E07 (section 1) and the longer list of approved labels (section 3). That list only records labels that Henrik approved with the journal entries on 2026-12-18. No other mapping change is approved.

### 1. Newer evidence on shelter contracts (Review, item 1)

The page and rule E07 cite the list of commitments in the 2023 financial report. Two later reports have the same kind of list. The planner checked both pages.

| Report | Non-profit shelter contracts | Short-term hotel rooms |
|---|---|---|
| 2023 (PDF p. 70) | $91M | $47M |
| 2024 (`2024.9515-2024-City-of-Toronto-Financial-Report.pdf`, PDF p. 73) | $104M | not listed |
| 2025 (`2025.8df0-2025-CoT-Annual-Financial-Report.pdf`, PDF p. 71) | $133M, of which $106M is due in 2026 | not listed |

On the page, in the section on hotel rent and per diems:

- **Per diems:** lead with the 2025 figure, because it covers 2026. Keep saying that the list doesn't mention per diems, so the link is our inference.
- **Hotel rent:** say that the 2024 and 2025 lists don't have the hotel line, that they don't say why, and that the 2026 budget still has $89.2M for hotel rent. Put this with the case against.
- **Sources:** add the 2024 report, and say what the 2025 report is now also used for.

Update E07's reason and source to match. Leave its rule, group, counts and status as they are.

### 2. Large negative amounts (Review, item 2)

Seven labels have negative rows among the expenses that aren't offsets. They come to −$550,581,715.72. The page gives three of the five large ones:

| Group | Label | Rows | Amount | On the page now |
|---|---|---:|---:|---|
| Direct service costs | `Contra-Cap-S&B` | 142 | −327,095,062.89 | Yes |
| Direct service costs | `Vacancy Adjustments` | 195 | −169,773,344.16 | **No** |
| Grants and transfers | `Income Credits` | 1 | −29,365,018.63 | Yes |
| Direct service costs | `Full Time Reg Py Sap` (row 6029) | 1 | −13,783,800.00 | **No** |
| Outsourcing | `Contra-Cap-Othr` | 25 | −10,425,466.09 | Yes |
| Direct service costs | `Misc Materials` | 1 | −139,023.00 | Too small to list |
| Direct service costs | `Benefits To Be Dist` | 26 | −0.95 | Too small to list |

- **Vacancy adjustments:** disclose them where the page describes direct service costs. They are 195 rows in 32 programs, all negative, filed under `Salaries`. They lower salaries from $6,390.6M to $6,220.8M, or by 2.7%. They look like the savings the City expects from unfilled jobs. That is our reading of the label, unless the budget book says so. Search it, and cite the page if it does.
- **Row 6029:** the planner found this one while checking the Review. It is in Non-Program Expenditures, under Corporate Accounts. Its label is an ordinary one for regular pay and doesn't explain a negative amount. Give the amount and say that the file doesn't explain it. Look for it in the budget book's table of corporate expenditures (PDF p. 265) first.

### 3. Script checks (Review, item 3)

Make `scripts/normalize_year.py` stop, with nothing written, when:

- **any journal line has a `kind` other than `split` or `balancing`,** or the lines of an entry don't share one. Only the first line is checked now, which also lets a false source row through.
- **a label on a balancing line differs from the approved list,** in either direction. These lines have no City row to be compared with, so J01 can be given the City's salary labels today. Extend `mappings/2026.added-labels.csv` to list every service, activity, category, sub-category and commitment item on a balancing line, marked or not. That adds 17 rows to the six it has: five each for J01.1, J02.1 and J03.2, and two for J03.1. Their status is "approved by Henrik 2026-12-18". On split lines, the list still covers only `(added)` labels.
- **a status isn't in one of the forms that the mappings use,** or any date in it is impossible or in the future. The forms are "approved by", "approved mappings,", "approved grouping rules," and "approved as a subtotal of the two lines above,", each followed directly by "Henrik" and a date, with an optional second date. Today "approved, but not by Henrik 2026-12-18" passes.

Every status in the current mappings already meets the last check (tested 2026-12-19, not yet in the script).

Update what the page, `CLAUDE.md` and the skill say about `added-labels.csv`, and the page's list of what stops the script.

### 4. Rent in two groups (Review, item 4)

Add a short note beside the one on rentals. `Rental-Oper. Costs` ($8.0M, 52 rows) is in Outsourcing, because the City files it under `Contracted Services`. The other rentals ($77.3M) are in Direct service costs. No group changes.

### 5. Review status (Review, item 5)

The page ("Who has checked it") and `CLAUDE.md` (Status) say that cbrief-006 hasn't been reviewed. It has been, as the fifth review. Say what it found. Then say that this brief's changes haven't been reviewed, until they are.

### 6. Skill and notes

Add these general rules to the skill:

- List every negative label among the expenses, with its dollars, and disclose the large ones together. Don't wait to come across them one at a time.
- When citing a financial report for evidence, check the later reports too. Say if the item has disappeared from them.
- The forms a status may take, from section 3.

Add the newer evidence to `notes/2026-12-18-statement-second-level.md`.

**Output:** the page, the script, the list of approved labels, E07's text, `CLAUDE.md`, the skill and the notes. `output/` shouldn't change.

**Checks**
- Recompute every figure from `output/` before putting it on the page, and read the PDF pages cited.
- The script runs, and `output/` is identical to before, byte for byte. It doesn't use the grouping rules' reason text or the list of labels. If it does change, stop and find out why.
- **Break tests**, in a scratch copy only. Each must stop the script with nothing written:
  - the Review's five inputs: J03.2 with an unknown `kind` and source row 99999; J04.3 with an unknown `kind`; J01 with the City's salary labels; and the two statuses, "approved, but not by Henrik 2026-12-18" and "approved by Henrik 2099-01-01"
  - an entry with one `split` line and one `balancing` line
  - a future second date, as in "approved by Henrik 2026-12-18 and 2099-01-01"
  - one of the 17 new rows missing from the list

**Out of scope:** the formatted spreadsheet and its Drive copy, which the planner session updates after this brief; the 2025 test; other years; any other mapping change.

**Done when:** every break test stops the script, `output/` is unchanged, and every point in sections 1, 2, 4 and 5 is on the page.

## Report

- **Model and usage:** Claude Opus 5.5, 2026-12-19. No `/usage` reading was taken.
- **Built:**
  - **Page:** a new section, "Negative amounts among the expenses", lists the five large labels together. The 2024 and 2025 shelter evidence, the missing hotel line, the note on rent in two groups, the sources, the review status and the list of what stops the script are updated.
  - **Script:** three checks. Every journal line is `split` or `balancing`, and an entry doesn't mix them. Every label on a balancing line matches the approved list, in both directions. Every status has one of the approved forms, with real dates that aren't in the future.
  - **Mappings:** `2026.added-labels.csv` goes from 6 rows to 23. E07 has new reason and source text only.
  - **`CLAUDE.md`, the skill and the notes** are updated to match.
- **Check results:**
  - The script passes all 76 checks on the final mappings. All four files in `output/` are identical to before, byte for byte.
  - Every file in `data/` still matches its checksum.
  - **Break tests:** 31 bad inputs, each in its own scratch copy, all stopped the script with nothing written. They are the Review's five, two entries that mix kinds, a blank kind, four more bad statuses, a wrong service label, a listed label that isn't used, and each of the 17 new rows missing in turn. An untouched copy ran normally.
  - **The old script accepted all five of the Review's inputs,** so those tests show a real change.
  - The negative rows, recomputed from `output/`: 391 rows, 7 labels, −$550,581,715.72. The five on the page come to −$550,442,691.77. Salaries go from $6,390,570,238.33 to $6,220,796,894.17 (−2.7%). `Rental-Oper. Costs` is $7,991,192.40 in 52 rows, and the other rentals $77,317,732.45.
  - I read the PDF pages cited: 2023 report p. 70, 2024 report p. 73, 2025 report p. 71, and budget book pp. 94 and 265. The shelter and hotel figures match the brief.
  - The links within the page work. I didn't open the web links.
- **What the brief got wrong:** nothing that changes a result. Three things the files add:
  - **The hotel line may be missing because of its size.** The reports say that the lists cover the City's "most significant" obligations. Their smallest items are $60M in 2024 and $50M in 2025, and the hotel line was $47M. The page says that this is possible, not that it is the reason.
  - **The budget book supports the reading of vacancy adjustments.** It says that "Salary budgets should be adjusted for staff turnover and positions that may be vacant during the year" (PDF p. 94). It doesn't mention these rows, and I found no total for them, so the link is still our reading.
  - **The book doesn't explain row 6029.** Its closest line is "Other Corporate Expenditures", −$21,977 thousand (PDF p. 265). The row may be part of it, but the book doesn't say what the line contains.
- **Choices I made:**
  - After an approved status, only a rule number and "figures from cbrief-NNN" may follow, as in the current files. Any other words stop the script, such as "approved by Henrik 2026-12-18, withdrawn later".
- **Left out, and why:** the formatted spreadsheet and its Drive copy, the 2025 test and other years, all out of scope.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn** (added):
  - List every negative label among the expenses, with its dollars, and disclose the large ones together.
  - When citing a financial report, check the later ones too, and say if the item has disappeared. Check whether the list has a size cut-off before reading anything into that.
  - The forms that an approved status may take.
  - List every label on a balancing line, because there is no City row to compare it with.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound, and everything in the brief was done. No figure, group or total changed. Every bad input that the brief lists now stops the script. There are three small follow-ups, and none changes a figure. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2026 workbook with my own code and applied the rules, entries and groups without the project's scripts. All 24 lines match `output/2026.statement.csv` and `mappings/2026.expected-totals.csv`, in amounts and row counts:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −16,981,453,275.24 | 699 |
    | Expenses | 15,732,332,416.30 | 16,989 |
    | Operating surplus | −1,249,120,858.94 | 17,688 |
    | Net internal transfers | 1,249,120,858.70 | 356 |
    | Balance | −0.24 | 18,044 |

  - The 22 lines of expected classifications and the 19 lines of the table by category match too.
  - All 55 files in the checksum list are unchanged. A scratch copy rebuilt `output/` byte for byte, with the old files in place and again from an empty folder.
- **Dropped rows, double counting, unexplained jumps:** none found. All 18,034 City rows are in the output once, with the City's labels and amounts. The other 10 rows are the journal lines. `output/` hasn't changed since the cbrief-006 review.
- **Mappings applied as approved:** yes.
  - In the grouping rules, only E07's reason and source changed.
  - The list of labels kept its six rows and gained the 17 in the brief. They match the journal entries that Henrik approved on 2026-12-18. The one later change to those labels is the `(2021)` mark on the service names, added 2026-12-19.
- **The page:** sections 1, 2, 4 and 5 of the brief are all there.
  - The table of negative amounts is right: 391 rows, 7 labels, −$550,581,715.72. So are the salary and rental figures.
  - The shelter and hotel figures match the 2023, 2024 and 2025 reports on the pages cited. So do the smallest items in the 2024 and 2025 lists, $60M and $50M.
  - I searched the 2026 budget book and the three 2026 agenda items for hotel rent and per diems. Nothing there adds to the evidence or contradicts it.
  - The links within the project work.
- **Break tests:** 58 bad inputs, each in its own scratch copy, all stopped the script with nothing written. They include every case in the brief. The old script, with the old list of labels, accepted the cbrief-006 review's five, as the Report says.
- **Not checked:** the formatted spreadsheet and its Drive copy (out of scope), the web links, and the PDF citations that this brief didn't change.

**Problems and follow-ups**

**1. Row 6029 can't be the whole explanation for the book's negative line.** The page says that the row (−$13.8M) may be part of "Other Corporate Expenditures" (−$22.0M, PDF p. 265). It could say a little more:

- The detailed budget's expenses for Non-Program Expenditures come to $541,240,033.72. That is the book's total for the same table, to the thousand.
- Row 6029 is the only negative expense row in that program. So at least $8.2M of other negative amounts must be netted inside rows that are positive overall.
- *Suggested fix:* one sentence on the page. It also shows readers that the list of negative rows can't show every reduction.

**2. The script doesn't check the line numbers in a journal entry.** Two lines of J05 can both be numbered 1, or a line can have no number, and the script writes the result. The totals stay right, but two output rows then have the same entry and line, so they can't be told apart by it. The current files have no such error.

- *Suggested fix:* require each entry's lines to be numbered 1, 2, 3 and so on.
- The status check also passes dates and references that make no sense: a date in 1999, a second date earlier than the first, a rule "Z99" or a brief "cbrief-999". This matters less, because the form and Henrik's name are still required. Rejecting a second date that is earlier than the first would be enough.

**3. After this review:** the page ("Who has checked it") and `CLAUDE.md` (Status) still say that this brief's changes haven't been reviewed.

**Question for Henrik**

- **When to make these fixes?** *Recommendation:* update the review status now. Put the other two in the coding brief that follows the 2025 test. That test doesn't run this script, so it needn't wait.
