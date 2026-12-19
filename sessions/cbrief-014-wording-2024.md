---
title: Wording fixes from the cbrief-011 and cbrief-012 reviews, and the parking tags table for 2024
status: done
written: 2026-12-19
written_at: 73f002e
depends_on: none
---

# cbrief-014: Wording fixes from the cbrief-011 and cbrief-012 reviews, and the parking tags table for 2024

## Brief

**Goal:** the 2024 page has its best evidence for row 5218, a parking tags table and the right review status. All three pages mention the small payments between City programs, and the parking sections for 2025 and 2026 are corrected. Two mapping reasons and the skill are up to date. **No figure in the statements changes.**

**Approval:** Henrik approved all of this on 2026-12-19, in the planner session, including the new wording for rules C21 and R13, and the three fixes from the cbrief-012 review. Only the `reason` and `source` text of those rules may change.

**Inputs:** the Review in [cbrief-011](cbrief-011-restate-2024.md), the Report and Review in [cbrief-012](cbrief-012-parking-tags-table.md), the three pages in `docs/`, and the City documents cited below. Check every figure here against its source. Amounts are in thousands of dollars unless marked.

### 1. Parking tags on the 2024 page

Add "Parking tags as a whole" in the same place and style as on the 2025 page, with a link from the fines figure.

| Line | Amount | Source |
|---|---:|---|
| Parking Enforcement Unit | 52,839.3 | 2024.MPB15.1, PDF p. 21 |
| Payments to the Province | 10,500.6 | Detailed budget, row 5183 |
| Costs | 63,339.9 | 2024 budget book, PDF p. 107 |
| Revenue | 122,705.7 | 2024 budget book, PDF p. 109 |
| Revenue less costs | 59,365.8 | Worked out |
| Support from other programs, not included above | 11,633.2 | 2025 Briefing Note 9, PDF p. 3: Revenue Services 5,093.5, Court Services 1,659.4, Legal Services 4,880.4 |

- **Say why the support figure comes from the 2025 note.** The 2024 note (Briefing Note 4, backgroundfile-242417) gives 16,845.3. Its Revenue Services line is 10,500.6, the same as the payments to the Province. It probably repeats them by mistake. Mark that as an inference.
- **Council's decision** says that Parking Tag Operations are approved "as set out in Briefing Note 4" (2024.MPB15.1, PDF p. 23).
- **What the statement treats differently.** The unit's budget includes 2,268.4 contributed to capital, 724.7 contributed to reserves and 878.4 drawn from reserves (backgroundfile-242384, PDF p. 12).
- **The unit's own revenue** is 1,498.4, so tags bring in about 121,207.3. Check this against the 2025 note's 2024 column.
- **The `Fines` row** in the corporate accounts is row 5213, $102,458,897.26. For 2024 it is smaller than the parking revenue. The 2026 and 2025 pages say that the files don't explain the difference; check whether that holds here.
- **Rows that can be matched.** We found no row for the capital contribution of 2,268.4 in a quick search. Look again, and say what you find. The Office of the Controller has a service named `RS-Parking Ticket` (rows 6068 to 6119), and a second one that combines parking tickets with property tax and utility accounts. The support figure already covers ticket processing, so don't add them.

**Where the unit's salaries are (all three pages).** The 2025 and 2026 pages say that nothing in the files shows this, which is wrong. Don't copy that sentence to the 2024 page, and correct it on the other two. The budget book lists "Parking Tag Enforcement & Operations Exp" as one line of its Non-Program Expenditures total, and that total equals the gross expenses of the same program in the detailed budget:

| Year | Book's total | Of which parking | Detailed budget |
|---|---:|---:|---:|
| 2024 | 836,503 (PDF p. 107) | 63,340 | 836,502.7 |
| 2025 | 740,516 (PDF p. 105) | 70,359 | 740,516.3 |
| 2026 | 541,240 (PDF p. 265) | 76,594 | 541,240.0 |

Suggested wording, for the end of "Why this is only a table": "The budget book's total for Non-Program Expenditures includes the cost of parking tags, and it matches the detailed budget's total for that program. So the salaries are in that program, but the file doesn't show which rows hold them."

**Two more corrections on the 2026 page:**

- It says that the revenue in the table includes $1.4 million drawn from reserves. No 2026 document says that the $155.6 million includes the unit's own revenue. Say that it probably includes the unit's own $2.3 million, as it did in 2025, and that $1.4 million of that is drawn from reserves.
- It gives the 2025 support figure, $14.4 million, without its main caveat. Add a sentence: the figure is too high for parking alone, because the Legal Services part also covers disputes over red light and speed camera penalties (Briefing Note 9, PDF p. 3).

### 2. Row 5218 ($250.3 million) on the 2024 page and in rule C21

Add this to the page's evidence, and cite the pages in C21's `source` in `mappings/2024.classification.csv`. The report is `2024.Operating Variance Report Year Ended December 31.backgroundfile-257057.pdf`.

| Net budget | As approved | In the year-end report | Change |
|---|---:|---:|---:|
| Other Corporate Revenues | −589,794 (budget book, PDF p. 105) | −339,794 (PDF p. 13) | 250,000 |
| Toronto Shelter and Support Services | 488,956 (detailed budget) | 241,178 (PDF p. 12) | −247,778 |

- The shelter program's revenue budget goes from 299,944 to 605,135 (PDF p. 16). That is 305,191, so other changes are mixed in.
- **Mark as an inference:** the City moved the $250 million to the shelter program during the year. No page says so.
- The City's 2024 financial report says that it recognized $262 million from the program in 2024 and $192 million in 2023 (PDF p. 77). That is money received, not budgeted.
- None of this explains the other $300,000 in the row. Keep the case against.

### 3. Rule R13's reason, 2024 and 2025

In `mappings/2024.groups.csv`, add that row 5214 ($45,297,000, "Interest Income") is probably interest on late taxes, because the budget book lists "Tax Penalty Revenue" of 45,272 thousand (PDF p. 109). Add the same point for row 7079 in `mappings/2025.groups.csv`, with the 2025 book's figure and page. Mark both as inferences. The 2024 page already says this. Check that the 2025 page does too, and add a sentence if not.

### 4. Payments between City programs, on all three pages

Add a sentence or two under "Some internal payments may remain". A few rows are labelled "Cont From Current", which suggests money from the City's own operating budget. We count them as revenue, and they aren't in the figure that the paragraph gives.

| Year | Revenue rows | Total | "Cont To Current" expense, Toronto Police Services Board |
|---|---|---:|---|
| 2024 | 1911 ($480,133), 4518 ($575,700), 4607 ($240,186) | $1,296,019 | Row 14243, $575,000 |
| 2025 | 6280 ($575,700), 6375 ($255,380.45) | $831,080.45 | Row 15956, $575,000 |
| 2026 | 5345 ($575,700), 5436 ($255,380.45) | $831,080.45 | Row 14046, $575,000 |

The Police Services Board's payment is probably the other side of the $575,700 in Legal Services, although they differ by $700. Mark that as an inference. The surplus doesn't change either way. Check that no other row has these labels.

### 5. Review status and a saved copy

- **2024 page:** the top and "Who has checked it" say that nobody has reviewed it. Say that a separate Claude session reviewed it on 2026-12-19 and what it found, and that no separate person has. Follow the 2025 page. The changes made by this brief go under "Not reviewed yet". `README.md` and `CLAUDE.md` are already updated.
- **2026 page:** Sources says of the staff report (backgroundfile-261659) that we "didn't keep a copy". We now have one: `2026.Staff Report Tax Supported Budget.backgroundfile-261659.pdf`.
- **2024 page, Sources:** add the two parking documents, the 2025 briefing note and the year-end variance report.
- **`notes/known-data-problems.md`:** update the line on "Other Recoveries" if the new evidence changes it, and add the "Cont From Current" rows.

### 6. Lessons for the skill

Add these to `.claude/skills/prepare-budget-year/SKILL.md`, as general rules. Merge them with what is there, and don't repeat a rule.

1. Check the City labels quoted on a page against the file by script, word for word.
2. When a page says what other years show, check every year, and report the ones that don't fit.
3. Say "zero" or "no rows", not "empty".
4. Have the page check list the numbers that it didn't test.
5. Compare single rows with the budget book's lines, not only category totals.
6. Compare the budget in the year-end variance report with the approved one. A change can show what an unexplained corporate row was for. (The skill already mentions this; check that it's enough.)
7. Look for "Cont From Current" and "Cont To Current", which suggest payments between City programs.
8. When an activity's money is spread over several programs, a small table beside the statement can show it without changing a mapping. Use the City's own totals, say what they include that the statement treats differently, and list the rows that can and can't be matched. Check whether "revenue" includes draws from reserves.
9. Before saying that the files don't show where an amount is, compare the program's total with the budget book's total for the same group. If they match, every line in the book's group is inside that program, even when no row names it.

**Checks**

- Rebuild 2024 and 2025 with `scripts/normalize_year.py` in a scratch copy. Every file in `output/` is identical to the one there now. The reasons for C21 and R13 aren't copied into any output file, so a difference means that something else changed.
- In `mappings/`, only the `reason` and `source` of C21 (2024) and R13 (2024 and 2025) differ.
- `git diff` shows no change to a figure that was already on a page.
- Every new figure and quote is found in its source by script. List the ones checked by eye, with the page.
- `working/` and `data/` are unchanged, and the three published spreadsheets match `data/products/revisions.csv`.
- Links inside the pages work.

**Out of scope:** any figure in a statement, any other rule, the spreadsheets and `scripts/product_notes.py`, and the 2024 spreadsheet, which is the next brief.

**Done when:** the six parts are in the files, the checks pass, and the Report gives their results.

## Report

Run on 2026-12-19. All six parts are in the files. Only words changed: no figure in the statements, the mappings or the spreadsheets is different.

- **Model and usage:** Claude Opus 5.5. No `/usage` reading was taken.
- **Done:**
  1. The 2024 page has the section "Parking tags as a whole", linked from the fines figure, with its sources.
  2. Row 5218 on the 2024 page now has the year-end report's budgets and the financial report's results as evidence. That the City moved the $250 million is marked as an inference. C21's `source` text matches.
  3. R13's `reason` text is corrected for 2024 and 2025.
  4. All three pages explain the "From Current" and "To Current" rows. `notes/known-data-problems.md` covers them for 2019 to 2026.
  5. The 2024 page gives its review's results. Each page lists what hasn't been reviewed since. The 2026 page names the saved staff report.
  6. The lessons are in the skill, in steps 1, 4, 6 and 8 and in "Not covered yet".
- **Check results:**
  - **Rebuild:** 2024 and 2025 were rebuilt in scratch copies after the mapping edits, with the old output files present and again from an empty `output/` folder. All four files for each year are byte-identical to the current ones.
  - **Mappings:** a field-by-field comparison shows three changed fields: C21 `source` (2024), and R13 `reason` (2024 and 2025).
  - **Figures already on the pages:** none was changed or lost. The sentence on row 7015 of the 2025 page was rewritten, and keeps its row and amount.
  - **Links:** no internal link is broken (37 on the 2024 page, 30 each on 2025 and 2026). The three toronto.ca PDFs that are new to the pages download, and are identical to our copies.
  - **Files that mustn't change:** all 136 files in `data/MANIFEST.sha256` match. `working/` and `output/` are unchanged. The three published spreadsheets match `revisions.csv`.
  - **New figures and quotes, by script:** those tested were found on the cited PDF page or row, apart from the ones below.
  - **Read by eye:** the tables in Briefing Note 9, PDF p. 3, which are images: 5,093.5, 1,659.4, 4,880.4 and 11,633.2 for 2024 support, and 14,378.5 for 2025.
  - **Not tested by script:** worked-out figures (the arithmetic was checked separately), row ranges, dates, and the file numbers in links. The review results on the 2024 page were compared with cbrief-011's Review by reading.
  - **Not tested at all:** the two council web links on the 2024 page, which the cbrief-011 review said a person needs to click.
- **What the brief got wrong, or didn't have:** nothing that changes a figure in the statements.
  - The `RS-Parking Ticket` range, rows 6068 to 6119, includes three revenue rows. The costs are rows 6068 to 6116.
  - The corporate `Interest Income` row is $25 thousand above the book's Tax Penalty Revenue in 2026 too, not only in 2024 and 2025 (row 6078, $59,279,999.69; 59,255 in the book, PDF p. 267).
  - The caution about support costs applies to 2024 as well. Briefing Note 9's Legal Services amount includes red light and speed camera disputes (PDF p. 3).
  - Two rows of zero also have the Current labels in 2025: 1633 and 2112.
  - Briefing Note 4 says that tag revenue is recorded in the Non-Program Revenue corporate account (PDF p. 1). So part of it must be in rows other than `Fines`.
- **Inferences about the Parking Enforcement Unit's 2024 amounts ($ thousands):**
  - Its capital contribution (2,268.4) has no row of its own. Row 5154, `Cont To Reserves`, is exactly 50.0 more. In 2025 (row 7008) and 2026 (row 6023) the row equals the contribution.
  - Its 878.4 from reserves equals what is left of row 5209 after the gas tax.
  - No row was found for its 724.7.
- **Added beyond the brief:** the fines label on the 2025 page. It said that fines include penalties for late property tax, which would contradict the new bullet on row 7079.
- **Left out, and why:** the same correction for 2026, because the approval doesn't cover it. See the question below.
- **Decisions still needed from Henrik:** whether to correct the 2026 wording on late property tax penalties. The fines label on the 2026 page and the reason for R14 in `mappings/2026.groups.csv` say that fines include them, but they are probably in the interest row (6078). Recommended: correct both, and add the point to 2026's R13, in the next brief. Only words would change.
- **What the skill should learn:** already in the skill, from part 6. One more came up in this run and isn't there: when a finding corrects one year's wording, search the other years' pages and mapping reasons for the same claim before closing.

## Review

_(fresh session, 2026-12-19)_

**Result:** the work is sound. Nothing in the statements changed, and every figure, row number and page citation that I checked is right. One sentence about row 5218 on the 2024 page is misleading (follow-up 1). Follow-up 2 is optional, and would make the parking tags section stronger. I fixed nothing.

- **Totals recomputed from the original files:** they match. I read the rows from the City's workbooks with my own code, and the other figures from the cited PDF pages. I read the tables in Briefing Note 9 as pictures.

  | Parking tags, 2024 | $ thousands |
  |---|---:|
  | Unit (agenda item, PDF p. 21) | 52,839.3 |
  | Payments to the Province (row 5183) | 10,500.6 |
  | Costs | 63,339.9 (the book: 63,340) |
  | Revenue (Briefing Note 4, PDF p. 4) | 122,705.7 (the book: 122,706) |
  | Revenue less costs | 59,365.8 |
  | Support (5,093.5 + 1,659.4 + 4,880.4, less 0.1 of rounding) | 11,633.2 |
  | Revenue less costs and support | 47,732.6 |

  - The evidence for row 5218 matches its sources: both net budgets before and after, the shelter division's revenue budget, and the $262 million and $192 million in the financial report.
  - The "From Current" and "To Current" rows match in all eight years, in number, row and amount.
- **Dropped rows, double counting, unexplained jumps:** none. The table keeps the support costs out of the total, and warns against subtracting its figures from the statement.
- **Mappings applied as approved:** the commit (5243fb2) changes three mapping fields: C21 `source` (2024), and R13 `reason` (2024 and 2025). I rebuilt 2024, 2025 and 2026 in scratch copies, with the old output in place and from an empty `output/`. Every file is identical to the current one.
- **Files that mustn't change:** all 140 files in the checksum list match (four were added after the Report's count of 136). The three published spreadsheets match `revisions.csv`.
- **The pages:**
  - No figure that was there before is lost. No internal or project link is broken. Four of the toronto.ca PDFs download, and are identical to our copies.
  - "We found no row" for some of the unit's amounts holds. I searched the 2024 workbook for them again.
  - No page still says that nothing in the files shows where the salaries are, or that nobody has reviewed the 2024 work.
- **The skill:** all the lessons from part 6 are there, as general rules.
- **The Report:** its results agree with mine wherever I checked the same thing. Its question, about penalties for late property tax in 2026, was settled after the brief (a5921ef). I read that change too: its figures are right.
- **Not checked:** the two `secure.toronto.ca` links, and the figures for City boards that the cbrief-011 review had already covered.

**Problems and follow-ups**

**1. The 2024 page says of the year-end report: "Two of those budgets aren't the approved ones." Most of them aren't.** I compared the net budgets of 38 tax-supported programs, all the large ones, with the detailed budget (PDF pp. 12 and 13). 35 differ by more than $1 thousand. The total, $5,303.9 million, is the same in both. The largest changes are:

| Net budget, $ thousands | As approved | In the year-end report | Change |
|---|---:|---:|---:|
| Other Corporate Revenues (a line of Non-Program Revenues) | −589,794 | −339,794 | 250,000 |
| Toronto Shelter and Support Services | 488,956 | 241,178 | −247,778 |
| Other Corporate Expenditures (a line of Non-Program Expenditures) | 148,289 | −39,959 | −188,248 |
| TTC Conventional | 1,075,600 | 1,143,319 | 67,719 |
| Toronto Police Service | 1,173,915 | 1,235,315 | 61,400 |
| Fire Services | 518,031 | 539,305 | 21,274 |

- A skeptical reader who opens the report will see the other changes, and may think that we picked two.
- The inference still stands. Other Corporate Revenues is the only Non-Program Revenues line whose net budget changed, and it changed by exactly $250 million. The shelter division is the only program outside the corporate accounts with a drop of that size.
- *Suggested fix:* replace the sentence with: "Most programs' budgets changed during the year, while the total stayed the same. Two of the largest changes nearly match." After the table, add: "The other large drop, $188.2 million, is in Other Corporate Expenditures. The report doesn't link it to any other change."
- C21's `source` doesn't make the claim, so no mapping needs to change.

**2. Optional: the City published the 2024 parking tags result itself, and the page doesn't say so.** Table 4 of Briefing Note 9 (PDF p. 3, a picture) has a column for the 2024 budget: costs with support of 74,973.1, revenue of 122,705.7, and a result of 47,732.5. That is our table's last line, within rounding.
- It is also the best evidence for leaving out Briefing Note 4's support figure: a year later, the City's own total for 2024 no longer used it.
- *Suggested fix:* add to the first bullet under the table: "That note's own result for 2024 is $47.7 million, the same as ours (PDF p. 3)."

**Question for Henrik**

1. **Make both changes on the 2024 page?** *Recommendation:* yes, in the next brief that edits the page. Only words change: no figure or mapping.

**What the skill should learn:** step 1 already says to compare the year-end report's budgets line by line. Add that the page must say how many other budgets changed, and show the largest ones that don't fit.
