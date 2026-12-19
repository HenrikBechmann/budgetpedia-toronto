---
title: Offset the corporate accounts' wrong-side amounts, 2026
status: done
written: 2026-12-18
written_at: 55c689a
depends_on: cbrief-002 done
---

# cbrief-003: Offset the corporate accounts' wrong-side amounts, 2026

Written by the planning session.

## Brief

**Goal:** in the corporate accounts, costs listed among revenues lower revenue, and revenue listed among expenditures lowers expenses. Reserve movements stay internal transfers.

**Inputs**
- `mappings/2026.classification.csv`, as changed by cbrief-002
- `scripts/normalize_year.py`, `docs/2026-budget-restated.md`, `CLAUDE.md`, and `.claude/skills/prepare-budget-year/SKILL.md`
- `data/summaries/2026.*.csv`, the budget book's summary tables

**Approval:** Henrik, 2026-12-18, in the planning session: "yes", answering whether to offset the hotel tax transfer, the collection, investment and similar costs, the tax levy and the fees, and to keep reserve movements as internal transfers.

The question gave $61.1M. The rules below come to $60,956,347.40, because the question's total wrongly included row 6061 (see "Leave alone").

### New rules, placed before D01

| Rule | Side | Program | Commitment items | adj_type | adj_category | Rows | Amount |
|---|---|---|---|---|---|---|---|
| C14 | Expenses | Non-Program Revenues | `Muncp Accom Tax Trsf` | revenue | Taxation | 1 | 34,531,210.00 |
| C15 | Expenses | Non-Program Revenues | `Bank Service Charges`, `Bus. Meeting Exp`, `C-Svs Mgmt/Res &Dev`, `Honoraria`, `Interest Costs`, `Online Services Fees`, `Other Expenses`, `Prof Srv - Audit`, `Prof Srv - Legal` | revenue | Collection and investment costs | 9 | 17,025,963.78 |
| C16 | Revenues | Non-Program Expenditures | `Tax Levy`, `Fees, Svc Charges` | expense | Corporate expenses | 2 | −9,399,173.62 |

All three have `is_offset` = yes. New expected values: D01 663 rows, −16,995,339,165.61; D02 16,562 rows, 16,767,129,850.59.

Reasons and sources to record:
- **All three:** budget book PDF pp. 265 and 267. The book lists these amounts on the opposite side of the block they belong to.
- **C14:** the book shows hotel tax revenue of 143,126 thousand with expenditures of 62,431 thousand against it. This transfer is 34,531 of that. The other 27,900 goes to reserves and is already a transfer. The files don't say who receives the 34,531.
- **C15:** the book spreads these costs over Interest/Investment Earnings, Municipal Land Transfer Tax, Other Corporate Revenues and Other Tax Revenues. The workbook doesn't show which row belongs to which line, so they get one category of their own.
- **C16:** both rows are in the book's Other Corporate Expenditures line. The files don't say what they are for.

### Leave alone

- **Row 6061**, `IDC-Other Services`, $134,000. It already cancels city-wide against inter-divisional recoveries. Offsetting it again would break that.
- **Row 6069**, `Trns-Local Bds & Agc`, $25.0M. It stays an expense, because its purpose isn't known.
- **Row 6047**, TIEGs, $41.3M. Not decided.
- **Reserve movements** in these accounts. They stay internal transfers. Offsetting the draws would hide the use of reserves and overstate the surplus.

### Notes

- **Explanation page:** update the figures, explain the three offsets in plain language, and say that they don't change the surplus. Add the $25.0M to the weak points: it is listed under Dividend Income, its recipient isn't named, and the 2025 and 2026 budget books and agenda items don't explain it.
- **Skill:** for each corporate block, compare the book's gross and revenue tables, and look at every amount on the unexpected side. Treat reserve movements as transfers, leave inter-divisional charges alone, and ask about the rest.

**Output:** the three files in `output/`, rebuilt by the script with the same columns, plus the changed mapping and notes. The script shouldn't need changing.

**Checks.** The planning session tried this in a scratch copy, on top of cbrief-002's mapping changes:

| | After cbrief-002 | After this brief |
|---|---|---|
| Output rows | 18,044 | 18,044 |
| Revenues | −16,987,224,337.22 | −16,926,267,989.82 |
| Expenses | 15,793,064,538.84 | 15,732,108,191.44 |
| Operating surplus | −1,194,159,798.38 | −1,194,159,798.38 |
| Net internal transfers | 1,194,159,798.14 | 1,194,159,798.14 |
| Balance | −0.24 | −0.24 |

- Revenue and expenses each shrink by exactly 60,956,347.40.
- Inter-divisional charges and recoveries still net to what they did before.
- A second run gives identical files.

**Out of scope:** the second level of the statement, other years, and any offset not listed here. Put new candidates in the Report.

**Done when:** the figures above are in `output/`, the notes match them, and no note gives older figures as current.

## Report

- **Model and usage:** Opus 5.5, 2026-12-18. No `/usage` reading taken. Ran in the same session as cbrief-002, after its checks passed.
- **Built:** rules C14, C15 and C16, the three rebuilt files in `output/`, and the updated explanation page, `CLAUDE.md` and skill. The script didn't need changing.
- **Check results:** every figure in the brief's table was reached to the cent.
  - 18,044 rows. Revenues −16,926,267,989.82; expenses 15,732,108,191.44. Each shrank by exactly 60,956,347.40.
  - Surplus −1,194,159,798.38, net transfers 1,194,159,798.14 and balance −0.24, all unchanged.
  - C14: 1 row, 34,531,210.00. C15: 9 rows, 17,025,963.78. C16: 2 rows, −9,399,173.62. D01: 663 rows, −16,995,339,165.61. D02: 16,562 rows, 16,767,129,850.59.
  - Inter-divisional charges and recoveries are still 322,596,129.18 each.
  - Compared with the output after cbrief-002, only those 12 rows changed.
  - A second run gave identical files. `ai-scripts/check_rows.py 2026` also passes.
- **What the brief got wrong:** nothing that stopped the run. One statement may be incomplete: see the question below.
- **Left out, and why:** rows 6061, 6069 and 6047 and the reserve movements, as instructed.
- **Question raised for Henrik (answered, see below):** should the $6.3M `Tax Levy` row in C16 (row 6054) go back to revenue?
  - *What the files show:* the tax write-offs in the same program (row 6046, $31,532,841.62) less this levy ($6,257,841.62) come to exactly $25,275,000.00. The cents match. The budget book's Tax Deficiencies / Write Offs line is $25,000 thousand.
  - *Inference:* the levy pays for part of the write-offs. Rule C13 already counts those against tax revenue, so the two would belong on the same side.
  - *Effect:* revenues and expenses would each be $6,257,841.62 higher. The surplus wouldn't change.
  - *Recommendation:* yes, move it back.
- **Change after the run:** Henrik answered yes on 2026-12-18, in the daily planner session, which made the change. `Tax Levy` came out of C16, so row 6054 falls to D01. **These figures replace the ones above and in the Brief:**
  - Revenues −16,932,525,831.44; expenses 15,738,366,033.06. Each is 6,257,841.62 higher than before the change.
  - C16: 1 row, −3,141,332.00. D01: 664 rows, −17,001,597,007.23. The offsets in this brief now total 54,698,505.78.
  - Surplus, net transfers, balance and the number of rows are unchanged. Only row 6054 differs from the earlier output.
  - A second run gave identical files. `ai-scripts/check_rows.py 2026` passes.
- **What the skill should learn:** added to the skill: compare the book's gross and revenue tables for each corporate block, and look at every amount on the unexpected side. Added after Henrik's answer: look for pairs of rows whose cents match, because they may belong on the same side.

## Review

Covers cbrief-002 and cbrief-003. Added 2026-12-18 by a fresh Claude session, not a separate person. Nothing was fixed. Parking tags and the statement's second level are left out, as known future work.

### Verdict: the figures are sound, but not ready to publish yet

There are no arithmetic or tracing errors. Every output row and total was reproduced from the City's workbook to the cent. What needs to change is mostly on the explanation page.

**Before publishing:**

1. **Correct a false statement on the page.** It says the $1,194.2M is assigned to debt, infrastructure "and adding to reserves". The page's own table shows reserves falling by $517.2M: $1,214.3M in and $1,731.5M out.
2. **Disclose the $337.5M of capital recoveries** that lower expenses (item 1 below).
3. **Fix or disclose the $6.0M counted twice** between Toronto Water and the Toronto and Region Conservation Authority (item 9).
4. **Apply Henrik's two answers** on development charges (item 2) and the debt split (item 3). See below.

### Henrik's answers, 2026-12-18

Given in the review session, after the Review was written. None is applied yet.

- **Conservation authority (item 9): approved.** "yes, approve the $6.0M offset and write the first brief". The figures for this and the development charges together are in [cbrief-004](cbrief-004-review-fixes-2026.md).
- **Development charges (item 2): "yes".** Count the $53.7M as outside revenue. This needs a new rule placed before C01, matching revenue rows labelled `Cont Frm Dev Chg Rf`. Expected results, with nothing else changed:

| | Now | After |
|---|---:|---:|
| New rule | – | 7 rows, −53,705,991.35 |
| C01 | 110 rows, −1,823,093,700.57 | 103 rows, −1,769,387,709.22 |
| Revenues | −16,932,525,831.44 | −16,986,231,822.79 |
| Operating surplus | −1,194,159,798.38 | −1,247,865,789.73 |
| From reserves | −1,731,493,700.57 | −1,677,787,709.22 |
| Net internal transfers | 1,194,159,798.14 | 1,247,865,789.49 |

  Expenses and the balance don't change. The budget book counts these charges as reserve draws, so the page's comparison with the book needs a line for them, as it has for the gas tax.
- **Debt split (item 3): "agree".** Keep 42% interest for now, cite the budget book's chart (PDF p. 88) as a cross-check, and ask the City for the exact figures.
- **The final product should be "legible".** This belongs with the formatted spreadsheet under "Problems and follow-ups".

### Totals recomputed from the original files

Own code, written before reading the script, the briefs or their reports.

- **City rows:** 18,034, totalling −1,179,002,313.35. All match `output/` on row number, seven labels, amount and classification. No differences.
- **Added rows:** all 10 journal lines match.
- **Statement:** revenues −16,932,525,831.44; expenses 15,738,366,033.06; surplus −1,194,159,798.38; net transfers 1,194,159,798.14; balance −0.24. Every line matches.
- **Reconciliation:** all 26 steps match, in amounts and row counts.
- **Budget book:** program totals agree within $1 thousand. So do federal, provincial, reserve draw and debt totals. Every 2026 figure in `data/summaries/` is on the PDF page it cites.
- **Checksums:** every file in `data/MANIFEST.sha256` passes.

### Dropped rows, double counting, unexplained jumps

No rows are dropped or repeated. One double count is confirmed by the City's budget notes (item 9) and another is likely (item 8).

**Judgement items of 1% or more.** "Size" compares the amount with the $1,194.2M surplus, even where the surplus wouldn't change.

| # | Item | $M | % of line | Size, % of surplus | Change in surplus |
|---|---|---:|---|---:|---|
| 1 | Capital recoveries netted from expenses | 337.5 | 2.1% of expenses | 28.3% | −337.5 if shown as a transfer |
| 2 | Development charges treated as internal | 53.7 | 3.1% of reserve draws | 4.5% | +53.7 if counted as revenue |
| 3 | Debt split uses a less direct source | about 23 | about 5% of interest | about 2% | about −23 |
| 4 | Transportation contribution that matches a reserve deposit | 39.1 | 0.2% of revenues | 3.3% | −39.1 if internal |
| 5 | FIFA contribution, payer not named | 32.2 | 0.2% of revenues | 2.7% | −32.2 if internal |
| 6 | Transfer to boards listed under Dividend Income | 25.0 | 0.2% of expenses | 2.1% | None if offset |
| 7 | Tax rebates to developers (TIEGs) kept as an expense | 41.3 | 0.3% of expenses | 3.5% | None if offset |
| 8 | Property tax the City may pay itself | 52.9 | 0.3% of both sides | 4.4% | None if offset |

1. **Capital recoveries.**
   - *Files show:* `Contra-Cap-S&B` (142 rows, −$327.1M) and `Contra-Cap-Othr` (25 rows, −$10.4M) are negative expenses under D02. The book says capital positions are in the operating budget "with full recovery from capital projects" (PDF p. 250).
   - *For netting:* the statement is meant to show the cost of operations. Staff time spent on capital projects isn't an operating cost, so removing it gives a truer figure.
   - *Against:* money sent *to* capital is shown as a transfer, so a reader may expect money *from* capital to be shown the same way. The files also don't show that every recovery pays for capital work.
   - *Recommendation:* keep netting, and disclose the amount and the reason on the page. Henrik's 2024 budget catalogue did the same, but Henrik says not to treat it as settled, so this rests on the reasons above.
2. **Development charges.**
   - *Files show:* seven rows labelled `Cont Frm Dev Chg Rf` (108, 3986, 4050, 6050, 6188, 14657, 15261) are reserve draws under C01. Developers pay these charges. The City's 2025 financial report records them as deferred revenue until used (PDF pp. 46 and 49).
   - *Inference:* this is the same situation as the gas tax, which J05 moved to revenue.
   - *Recommendation:* count them as revenue too. If not, the page should say why the gas tax is different.
3. **Debt split.**
   - *Files show:* J04's 42% interest share comes from a financial report schedule that includes Toronto Community Housing's debt. The 2026 budget book has a chart of the City's own debt charges (PDF p. 88, Figure 1a). Read by eye, 2026 is about $425M interest and $535M sinking fund, or about 44% interest.
   - *Limits:* chart readings are approximate, and the chart covers only debt existing at the end of 2025.
   - *Recommendation:* ask the City for the figures behind the chart and use that ratio. Until then, cite the chart as a cross-check. It supports the estimate to within about 2% of the surplus.
4. **Transportation, row 17663 (`Contrib - Other`, −$39,084,220).**
   - *Files show:* row 17632, in the same service, is a deposit to reserves of exactly the same amount.
   - *Inference:* the money comes in and goes straight to a reserve. The payer isn't named.
   - *Recommendation:* ask the City who pays. Add the match to the page, which now gives only the amount.
5. **FIFA, row 683.** Already disclosed. Ask the City who pays.
6. **Row 6069.** Left as an expense, as approved, and disclosed. The page could add that the book nets it against dividends: $40M less $25M is $15M (PDF pp. 263, 265 and 267).
7. **TIEGs, row 6047.** cbrief-003 says "Not decided", but the page doesn't mention it. Waste rebates are offset against revenue and these aren't. Tax Increment Funding ($7.2M) and the heritage rebate ($1.25M) raise the same question. *Recommendation:* Henrik decides; disclose it until then.
8. **Property tax and payments in lieu.**
   - *Files show:* 27 expense rows across City programs. The largest are 14005 (Parking, $23.3M), 1616 (Corporate Real Estate, $11.0M), 16032 and 17083 (Water, $6.2M and $4.9M).
   - *Inference:* much of this probably returns to the City as tax revenue. Some may go to landlords or the province.
   - *Recommendation:* add it to the weak points.

**Smaller items**

9. **Conservation authority, counted twice: $6.0M** (0.04% of each side, no effect on the surplus). Water pays $6,033,616.74 (row 15253) and the authority records $6,033,616.76 (row 12110). Near-identical pairs appear in 2021, 2024 and 2025. The page wrongly includes this in the $80.0M whose payer "we can't see". *Recommendation:* offset it, with Henrik's approval.
   - *Confirmed after the Review was written, when Henrik asked:* the authority's [2026 budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261780.pdf) (PDF p. 9) give "a total water revenue contribution of $6.034 million or 49.1%" of its operating budget, and attribute this year's increase to "contributions from Toronto Water". The notes are linked from agenda item 2026.MPB38.1 (PDF p. 21, item 62). They aren't in `data/`.
   - The agenda links notes like these for other programs too. They may name other payers that the workbook doesn't, as in items 4 and 5.
10. **Payments from boards and Parking:** $34.4M by my count (`Cont - Local Boards` $28.7M, `Trans Fr Parking` $5.7M without the dividend). The page says "about $35 million".
11. **City programs' water bills:** $16.4M, probably also in water sales. No effect on the surplus.
12. **Legal Services, row 5449:** $1.6M recovered from the province is offset by C08, though it is provincial money. No effect on the surplus.
13. **Economic Development, rows 2894 and 2827:** $4,681,000 comes in as a contribution and goes to a reserve, the same pattern as item 4.

### Mappings applied as approved

**Yes, exactly.** J05, the wider C09, the J01 and J02 reasons, and C14 to C16 match the approvals, including Henrik's later answer on `Tax Levy` (row 6054). Rows 6061, 6069 and 6047 and the reserve movements were left alone as instructed.

**Break tests**, each in its own scratch copy:

- A clean copy reproduced all three files in `output/` byte for byte. A second run changed nothing.
- **14 tests stopped the script with nothing written:** a changed program or activity label; two amounts that cancel; a dropped, repeated or swapped row; J01 or J05 off by a cent; an unapproved entry or rule; a wrong row count; an unknown type; a missing rule; and rules in the wrong order.
- **9 tests got through.** None of these errors is in the current files.

| Bad input the script accepted | Surplus, $M (correct: 1,194.2) |
|---|---:|
| J05 entered a second time as J06 | 1,285.8 |
| $10M moved between two lines of J05 | 1,204.2 |
| Debt principal (J04 line 3) marked as an expense | 603.7 |
| Rule C01 marked as an expense | 3,017.3 |
| Misspelled category, wrong year, wrong program, wrong category label, or invalid `is_offset` | Unchanged |

*Recommendation:* store each year's approved statement totals and stop if the result differs. Also stop if two splits use the same source row, or if a journal line's year and labels don't match its source row. The zero balance can't catch any of these.

### The explanation page

The figures I compared with `output/` all match. So do the cited 2019 row and the cited pages of the budget book, the financial report and agenda item 2026.MPB38.1.

- **Wrong:** the "adding to reserves" sentence. On the page's figures, the surplus plus a $517.2M net draw on reserves pays for $1,120.9M of capital and $590.4M of debt principal.
- **Missing:** items 1, 2, 7, 8 and 9, the match in item 4, and the chart in item 3.
- **Unclear:** the page shows the surplus as +1,194.2, but `2026.statement.csv` shows −1,194,159,798.38. Signs are explained only under "Check it yourself". Explain them beside the main table.
- **Overstated:** the page says the script stops if an amount or label differs or the result doesn't balance. That is true for the City's rows, but not for mistakes in the added entries.

### Problems and follow-ups

- **Status notes to update:** the explanation page, `CLAUDE.md` and `sessions/README.md` still say these changes haven't been reviewed.
- **What the skill should learn:** look for equal amounts paid by one program and received by another, and for outside money in every restricted reserve, not only the gas tax. Check that a plain-language sentence about a total agrees with the signs of its parts.
- **Raised by Henrik during the review:** the `produced_on` column is noisy. Henrik wants a formatted spreadsheet with indented lines and underlined totals, and pointed to the 2024 budget catalogue for layout ideas. This needs its own brief, because it changes a `CLAUDE.md` rule and the script.
- **Limits of this review:** it can't say who pays the unnamed contributions. Earlier years were checked only for the rows and patterns mentioned here. The 2024 catalogue was read in part, after the findings were formed. No finding or recommendation depends on it.
