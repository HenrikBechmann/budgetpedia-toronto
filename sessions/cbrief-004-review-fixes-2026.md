---
title: Apply the second review's fixes, 2026
status: done
written: 2026-12-18
written_at: e6da570
depends_on: cbrief-003 (its Review section, which must be committed or present in the working folder)
---

# cbrief-004: Apply the second review's fixes, 2026

Written by the session that reviewed cbrief-002 and cbrief-003. A different, fresh session should review the result.

## Brief

**Goal:** the 2026 figures count development charges as outside revenue and the Toronto Water payment to the conservation authority only once, the script refuses the bad input that the review got past it, and the explanation page is accurate and complete enough to publish.

**Inputs**
- The Review section of `cbrief-003-corporate-offsets-2026.md`. Item numbers below refer to it.
- `mappings/2026.classification.csv` and `mappings/2026.journal-entries.csv`
- `scripts/normalize_year.py`, `docs/2026-budget-restated.md`, `CLAUDE.md`, and `.claude/skills/prepare-budget-year/SKILL.md`
- `data/budget agendas/2026.Budget.Agenda Item History - 2026.MPB38.1.pdf`, for links to the City's budget notes

**Approval:** Henrik, 2026-12-18, in the review session.
- Mapping change A: "yes", answering whether development charges should count as outside revenue.
- Mapping change B: "yes, approve the $6.0M offset and write the first brief".
- Debt split: "agree", to keeping 42% interest, citing the budget book's chart and asking the City for exact figures.

Nothing else in the mappings is approved to change.

### Mapping changes

| Rule | Place | Side | Match | adj_type | adj_category | is_offset | Rows | Amount |
|---|---|---|---|---|---|---|---:|---:|
| C17 | Before C01 | Revenues | `Cont Frm Dev Chg Rf` | revenue | Development charges | no | 7 | −53,705,991.35 |
| C18 | Before D01 | Revenues | `Contrib - Other`, source row 12110 | expense | Recoveries | yes | 1 | −6,033,616.76 |

New expected values: C01 103 rows, −1,769,387,709.22; D01 663 rows, −16,995,563,390.47.

Reasons and sources to record:
- **C17.** *Files show:* rows 108, 3986, 4050, 6050, 6188, 14657 and 15261 are labelled as contributions from the development charge reserve fund. The 2025 financial report treats development charges as deferred revenue until used (PDF pp. 46 and 49). *Judgement:* developers pay them, so they are outside money passing through a reserve fund, like the gas tax in J05. The budget book counts them as reserve draws.
- **C18.** *Files show:* Toronto Water pays $6,033,616.74 (row 15253), and the Toronto and Region Conservation Authority records $6,033,616.76 (row 12110). The authority's [2026 budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261780.pdf) (PDF p. 9) say the $6.034 million comes from Toronto Water. Row 15253 stays an expense. The authority isn't a City agency (budget book PDF p. 236), but its City funding is a program in the workbook, so Water's share is listed twice.

### Script

1. **Approved totals.** Add `mappings/2026.expected-totals.csv`, with every line of the statement: section, item, amount, rows, status. Fill it from the "After" column below. Stop if the statement differs in any line, amount or row count, or if the file is missing.
2. **Splits.** Stop if two split entries back out the same source row.
3. **Journal lines.** Stop if a line's year isn't the year being run. For splits, also stop if any label differs from the source row. The commitment item may differ only if it starts with `(added)`.
4. **Offsets.** Stop if `is_offset` isn't `yes` or `no`.

### Look for payers the workbook doesn't name

Do this before rewriting the page. The agenda item links each program's budget notes. Check these, and record the file and PDF page for anything found:

| Amount | Row | Notes to check |
|---|---|---|
| $39.1M, Transportation, `Contrib - Other` | 17663, matched by a reserve deposit in 17632 | Transportation Services (agenda PDF p. 12) |
| $32.2M, FIFA, `Contrib - Other` | 683 | City Manager Services (p. 18) |
| $16.3M, CreateTO, `Cont - Local Boards` | 1981 | CreateTO (p. 20) |
| $14.6M, Exhibition Place, `Other Recoveries` | 3665 (rule C07) | Exhibition Place (p. 20) |

Read downloaded notes from a scratch folder. Don't add them to `data/`; list them in the Report so Henrik can decide. If a source shows that a payment is internal, **don't change the mapping**. Put it in the Report as a question, with the amount and the effect on the surplus.

### Explanation page

- **Correct** the sentence saying the surplus is partly "adding to reserves". After this brief, reserves fall by $463.5M: $1,214.3M in and $1,677.8M out. The surplus plus that net draw pays for $1,120.9M of capital and $590.4M of debt principal.
- **Update** every figure the two mapping changes affect, including the table from the City's totals to ours and the two what-if figures: $1,166.4M at a 50/50 debt split, and $1,038.2M if insurance, vehicle and sick leave set-asides count as expenses.
- **Explain** both changes with their evidence. In the comparison with the budget book, add development charges to the reserve line, as was done for the gas tax. Leaving out the three fee-funded programs, they are $53,511 thousand.
- **Disclose** capital recoveries: $337.5M that lowers expenses, why, and the case against (item 1).
- **Add to the weak points:** TIEGs and similar tax rebates, $49.8M, kept as expenses (item 7); property tax the City may pay itself, $52.9M (item 8); the matching Transportation reserve deposit (item 4); and the budget book's debt chart as a cross-check (item 3, PDF p. 88). Say that the chart values are read by eye.
- **Revise** the `Contrib - Other` paragraph. With the conservation authority removed, $74.0M is left. Use whatever the payer check finds.
- **Explain the signs** beside the main table: the City's files, and ours, list revenues and surpluses as negative numbers.
- **Describe the script's checks accurately**, as they stand after this brief.
- **Review status:** cbrief-002 and cbrief-003 were reviewed by a separate Claude session, not a separate person. This brief's changes haven't been.

### Other notes

- **`CLAUDE.md`:** update the review status. Under "Known problems", add that development charges appear as a reserve fund draw, in 2026 only so far as checked. Add the expected-totals file to the `mappings/` row of the data layers table.
- **Skill:** add the general rules from the Review. Look for equal amounts paid by one program and received by another. Look for outside money in every restricted reserve. Check a program's budget notes for payers the workbook doesn't name. Check that plain-language sentences about totals agree with the signs of their parts.

**Output:** the three files in `output/`, rebuilt by the script with the same columns; the changed classification file; the new expected-totals file; and the changed script, page and notes.

**Checks.** The mapping changes were tried in a scratch copy, with these results:

| | Before | After |
|---|---:|---:|
| Output rows (City rows + added lines) | 18,034 + 10 | 18,034 + 10 |
| Revenues | −16,932,525,831.44 (680 rows) | −16,980,198,206.03 (686 rows) |
| Expenses | 15,738,366,033.06 (16,988 rows) | 15,732,332,416.30 (16,989 rows) |
| Operating surplus | −1,194,159,798.38 | −1,247,865,789.73 (17,675 rows) |
| To reserves | 1,214,318,096.54 | 1,214,318,096.54 (256 rows) |
| To capital | 1,120,887,706.16 | 1,120,887,706.16 (5 rows) |
| From reserves | −1,731,493,700.57 | −1,677,787,709.22 (105 rows) |
| Parking Authority dividend | 0.00 | 0.00 (2 rows) |
| Debt principal | 590,447,696.01 | 590,447,696.01 (1 row) |
| Net internal transfers | 1,194,159,798.14 | 1,247,865,789.49 (369 rows) |
| Balance | −0.24 | −0.24 (18,044 rows) |

- The City's 18,034 rows still total −1,179,002,313.35.
- Only eight rows change classification: 108, 3986, 4050, 6050, 6188, 12110, 14657 and 15261.
- A second run gives identical files.
- **Break tests.** Each must stop the script with nothing written. The first nine got through in the review:
  1. J05 entered again as J06
  2. $10M moved between two lines of J05
  3. J04 line 3 marked as an expense
  4. C01 marked as an expense
  5. A misspelled transfer category
  6. A journal line with the wrong year
  7. A journal line with the wrong program
  8. A journal line with the wrong category label
  9. An `is_offset` value other than `yes` or `no`
  10. The expected-totals file missing, or off by a cent
- Repeat cbrief-002's break tests too. Test only in a scratch copy, never in the project's own `working/` or `output/`.

**Out of scope:** the second level of the statement, parking tags, other years, the formatted spreadsheet, removing the `produced_on` column, and any mapping change not listed above.

**Done when:** the "After" figures are in `output/`, every break test stops the script, every point under "Explanation page" is done, and no note gives the old figures as current.

## Report

- **Model and usage:** Opus 5.5. No `/usage` reading was taken.
- **Built:**
  - `mappings/2026.classification.csv`: rules C17 and C18 added, as approved. The counts and totals of C01 and D01 changed to match. No other rule changed.
  - `mappings/2026.expected-totals.csv`: new, ten lines, from this brief's "After" column.
  - `scripts/normalize_year.py`: compares the statement with the expected totals, and checks splits, labels, years and `is_offset`.
  - `output/` rebuilt, the explanation page updated, and changes made to `CLAUDE.md` and the skill.
- **Check results:**

  | Line | Amount | Rows |
  |---|---:|---:|
  | Revenues | −16,980,198,206.03 | 686 |
  | Expenses | 15,732,332,416.30 | 16,989 |
  | Operating surplus | −1,247,865,789.73 | 17,675 |
  | Net internal transfers | 1,247,865,789.49 | 369 |
  | Balance | −0.24 | 18,044 |

  - Every line matches the "After" column to the cent. A second run gave identical files, with the same columns as before.
  - Only eight rows changed classification: 108, 3986, 4050, 6050, 6188, 14657, 15261 and 12110.
  - `check_rows.py` finds 18,034 of 18,034 City rows in `working/` and `output/`. All files under `data/` match their checksums.
  - **Break tests:** 23 bad inputs, each in a scratch copy. All 23 stopped the script with nothing written, and an unchanged copy passed.
- **Added beyond the brief:** in the first round of tests, a wrong category label on balancing entry J02 got through. The script now also requires each added row's labels to appear together somewhere in the City's file for that year, unless one is marked `(added)`. All the tests were rerun after that.
- **Payer check.** No mapping was changed because of it. The links are in the page's Sources.

  | Amount | What the budget notes show | Still unknown |
  |---|---|---|
  | Transportation, $39.1M, row 17663 | The exact amount goes into the Public Realm Reserve Fund (261731, p. 33). The notes link the fund to street furniture revenue, last payment in 2026 (p. 13). | The payer's name. Outside money is an inference. |
  | FIFA, $32.2M, row 683 | Included in "Sundry and Other Revenue" (261682, p. 17). A corporate "Host City Supporter" agreement is mentioned (p. 7), but not linked to it. | The payer |
  | CreateTO, $16.3M, row 1981 | $9.5M for advisory and operations management, $6.8M for the Port Lands (261791, p. 13). Some is recovered from City capital projects (p. 10). | How much the City itself pays |
  | Exhibition Place, $14.6M, row 3665 | Wage recoveries from events are mentioned (261777, pp. 9–11), with no matching figure. | The payer, and whether it is a recovery or income |

- **What the brief got wrong:** nothing that changes the result. Two points on wording:
  - The $49.8M of tax rebates comes from the budget book (PDF p. 265). Only the TIEGs ($41.3M, row 6047) have a matching row in the workbook. The page says so.
  - The second review says the surplus falls if the Transportation or FIFA money is internal. That holds only if it comes from a reserve. If another City program pays it, revenues and expenses fall equally. The page says this.
- **Left out, and why:**
  - The five budget notes are not in `data/`. They were downloaded to a temporary folder only.
  - `notes/2026-12-18-statement-second-level.md` belongs to the planner session. Its totals (15,738.4 and 16,932.5) are from before this brief, and the planner has been told.
- **Decisions still needed from Henrik:**
  1. **CreateTO, $16.3M:** offset it as a recovery? Both sides would fall equally and the surplus wouldn't change. *Recommendation:* leave it as revenue and disclose it, as the page does now, because the notes don't separate City clients from outside ones.
  2. **Keep the five budget notes in `data/`?** *Recommendation:* yes, in their own folder with checksums, because the page cites them and web addresses can change.
  3. **Ask the City** who pays the FIFA and Transportation amounts, and for the figures behind the debt chart (PDF p. 88)? *Recommendation:* yes, in one request.
- **What the skill should learn** (added to it):
  - Check every restricted reserve for outside money, even where the budget book calls it a reserve draw.
  - Look for equal amounts paid by one program and received by another.
  - Read a program's budget notes when the workbook doesn't name a payer, and don't treat a likely payer as confirmed.
  - Write the expected totals from the approved figures, never from a failed run.
  - Check sentences about totals against the signs of their parts.

## Review

_(fresh session, 2026-12-18)_

**Result:** the figures are sound and the mappings were applied as approved. No row is missing, repeated or counted twice that I could find. Nothing here changes a figure unless Henrik decides question 1 below. The explanation page needs four small corrections, and the script's checks have a gap that matters for cbrief-005. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2026 workbook with my own code and applied the rules and journal entries without using the project's scripts. All ten lines match `output/2026.statement.csv` and `mappings/2026.expected-totals.csv`:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −16,980,198,206.03 | 686 |
    | Expenses | 15,732,332,416.30 | 16,989 |
    | Operating surplus | −1,247,865,789.73 | 17,675 |
    | Net internal transfers | 1,247,865,789.49 | 369 |
    | Balance | −0.24 | 18,044 |

  - Every file in `data/` matches its checksum. A clean copy of the project rebuilt `output/` byte for byte.
  - The budget book comparisons on the page are correct, and so are the PDF citations I checked in the book, the financial report, the council agenda and the five budget notes.
- **Dropped rows, double counting, unexplained jumps:** none found.
  - All 18,034 City rows are in the output once, with the same labels and amounts. The other 10 rows are the journal lines.
  - I looked for equal amounts paid by one program and received by another, from $0.5M up. The conservation authority payment (C18) is the only confirmed double count, and it is now offset.
  - FIFA money passed on to seven programs, $74.1M in all, is not counted twice. Each internal charge (rows 656–662) has an equal recovery. The council agenda lists the same amounts (`2026.Budget.Agenda Item History - 2026.MPB38.1.pdf`, PDF p. 18).
  - The changes from cbrief-003 come only from the seven C17 rows and the one C18 row.
- **Mappings applied as approved:** yes.
  - Assigning every row again from the rules gave no differences in rule, type, category, offset or flag.
  - Since cbrief-003, only C17, C18, the counts and totals of C01 and D01, and the new expected totals have changed. The journal entries haven't.
- **Problems and follow-ups:**

  **1. Planning Act money is treated differently from development charges.** Thirteen rows labelled `Cont Frm Plan Act Rf`, −$1,255,069.21 in all, still count as draws on the City's own reserves. The largest is $800,000 at the TTC (row 14924).
  - The budget book describes this reserve as "Contributions from Property Developers" (PDF p. 80). The financial report passage that the page cites for development charges covers both kinds (PDF p. 46).
  - Counting them as revenue would raise revenues and the surplus by $1.3M, or 0.1% of the surplus.

  **2. The script accepts some wrong mapping files.** All the bad inputs in the brief stopped it, with nothing written. So did the earlier briefs' cases that I repeated. Eight new ones got through and changed the output. The statement totals stayed the same, so nothing warned of it. The current files contain none of these errors.

  | Bad input | Where I tried it |
  |---|---|
  | Misspelled category | C17, and journal line J04.2 |
  | Blank category | C18 |
  | Offset changed from yes to no | C18 |
  | Flag removed | C02 |
  | Invented service name | J01 |
  | Wrong revenue or expense side | J03.1 |
  | Blank reason and source | J04.2 |

  - *Why:* the expected totals don't cover categories or offsets within revenues and expenses. The label check skips service names, and skips any line that has an `(added)` label.
  - *Suggested fix:* add expected totals by type, category and offset. Require a category, reason and source. Check the service name and the side on every journal line.
  - cbrief-005 groups rows by category and offset, so this is best fixed first or as part of it.

  **3. Corrections to the explanation page**
  - **Transportation, $39.1M (row 17663).** The page suggests that this is street furniture money, with the last payment in 2026. The same budget notes still show $15.6M going into that reserve in both 2027 and 2028 (261731, p. 33). So the agreement probably doesn't explain the whole amount, and the page should say so.
  - **Debt line in the budget book comparison.** It says "after money drawn from reserves". The 299,946 thousand subtracted includes 45,907 thousand of development charges (row 108), which the page now counts as revenue. Name them, as the reserve line does.
  - **Development charges.** The page leaves out the best objection. The City's accounts recognize these charges when it spends on growth-related capital (financial report, PDF p. 49), but $45.9M of the $53.7M here goes to debt charges.
  - **What the script checks.** The page says that added rows can't use labels the City doesn't use unless they are marked `(added)`. Service names aren't checked. The ones on J01, J02 and J03 aren't in the 2026 file and aren't marked. The mapping says they come from 2021; the page should say so too.

  **4. Worth adding, not errors**
  - **Capital recoveries.** Exhibition Place's notes say that $1.0M recovered from the capital budget moved from revenue to a "contra expense account, following updated reporting guidelines" (261777, p. 10). This is direct evidence that the `Contra-Cap` rows reflect a change in how the City reports.
  - **Exhibition Place, $14.6M (row 3665).** Its notes show $16.2M of one-time event fees and wage recoveries being reversed in 2027 (p. 11). Some of the $14.6M may therefore come from the World Cup. Add it to the questions for the City.
  - **FIFA.** A further $7.5M of "Sundry Revenue" (row 686) also has no named payer. With row 683, it makes up the notes' $39.7M.

  **5. After the follow-ups:** the page (under "No separate person has checked it") and `CLAUDE.md` still say that these changes haven't been reviewed.

- **Questions for Henrik:**
  1. **Planning Act money, $1.3M:** count it as revenue, like development charges? *Recommendation:* yes, for consistency. It needs a new rule and new expected totals, and it would change some of the figures in cbrief-005. If not, the page should disclose it.
  2. **Fix the script's checks before cbrief-005 runs, or as part of it?** *Recommendation:* put this, the page corrections and question 1 in one short brief that runs first.
  3. **The three decisions in the Report** (leave CreateTO's $16.3M as revenue, keep the five budget notes in `data/`, and send the City one request). *Recommendation:* I agree with the Report on all three. Add Exhibition Place's $14.6M and the other $7.5M for FIFA to the request.
