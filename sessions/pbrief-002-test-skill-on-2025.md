---
title: Test the prepare-budget-year skill on 2025
status: done
written: 2026-12-19
depends_on: none. Better after the cbrief-007 review, because that brief changed the skill
---

# pbrief-002: Test the prepare-budget-year skill on 2025

## Brief

**Goal:** find out how well the `prepare-budget-year` skill works on a year it wasn't written from. There are two results: proposed mappings for 2025, and a list of what the skill got wrong, left out or left unclear. The second matters as much as the first.

Henrik approved writing this brief on 2026-12-19. The 2025 mappings have not been approved.

**Run it in a fresh session,** one that hasn't worked on 2026. Follow the skill as written, steps 1 to 7. Where it doesn't fit 2025, do what it says under "Stop and ask when".

**Inputs**
- `.claude/skills/prepare-budget-year/SKILL.md`, the method.
- The approved 2026 files in `mappings/`, as the model for columns and wording. Their rules are a starting point, not an answer. Test each one against the 2025 rows before reusing it.
- `working/2025.operating-budget.csv` and the City's 2025 workbook. Other years' working files, where the skill compares years.
- The PDFs in `data/`, for 2025 and for any other year the skill names.
- `ai-scripts/check_rows.py` and `ai-scripts/pdf_text.js`.

**Don't read these until the proposals are written:** `sessions/agenda.md`, the cbriefs, `notes/` and `docs/`. They contain earlier findings and would hide gaps in the skill. `CLAUDE.md` loads by itself and already says some things about 2025. In the Report, list anything you took from it that the skill alone wouldn't have told you.

**Known limits**
- `scripts/export_summaries.py` stops on the 2025 budget book, because some printed totals don't match the lines that it reads (tried in a scratch copy, 2026-12-19). It hasn't been worked out whether the book or the script is at fault. Read the tables from the PDF instead (Appendix 1.1, PDF pp. 102–107), and don't fix the script here.
- `scripts/normalize_year.py` needs approved files, so it can't run yet. Use throwaway scripts in the scratch folder to apply the proposals and get totals. Don't add them to the repository.

**Questions for Henrik:** none before starting. Collect the questions that come up and bring them together at step 7, each with a recommendation. Send them to the Budgetpedia Agenda session if it's open. Ask earlier only if the answer changes everything after it.

**Measure the usage.** Henrik wants the figures for planning the other years (2026-12-19). It's a measurement, not a limit, so don't cut the work short to save tokens.
- Run `.venv/bin/python ai-scripts/session_usage.py this` at the start, after steps 2, 4 and 5, and at the end. Each reading is a running total, so subtract the one before it to get the cost of those steps.
- Henrik can also give a `/usage` percentage at the start and end, which is the only way to see the share of the allowance. Ask for it once, and don't wait for it. If the quota resets during the run, say so, because the two percentages can't then be compared.
- In the Report, give a table by group of steps: replies, the four token counts and working time. Say what used the most, and what a second year run with the same skill could skip.

**Deliverable**
- `mappings/2025.journal-entries.proposed.csv`
- `mappings/2025.classification.proposed.csv`
- `mappings/2025.groups.proposed.csv`
- The Report below, with:
  - the short statement for 2025, in $ millions, marked as proposed
  - every check from step 6, with its numbers, including any that fail
  - each 2026 rule as reused, changed, dropped or new, with rows and dollars for both years
  - the open questions, each with a recommendation
  - what the skill should learn: for each point, the step, what happened, and the wording you suggest

**Out of scope**
- Editing the skill. List the changes instead, so that the test shows the skill as it was.
- The approved, expected-totals and added-labels files, anything in `output/`, the explanation page and the formatted spreadsheet. They follow Henrik's approval.
- Changes to 2026, to the scripts, or to anything in `data/` or `working/`. If the skill needs a document that isn't here, say which one and ask before downloading it.
- Comparing 2025 with 2026 for readers. The comparison of rules is only a check.

**Done when**
- Every 2025 row has exactly one proposed type, and every row that isn't a transfer is in exactly one proposed group.
- Every proposed entry and rule has a reason and a source, and estimates are marked.
- Every check in step 6 is reported with its numbers. A check that fails or can't be done is reported as such, not worked around.
- Every departure from the skill is in the Report.
- The usage table is in the Report.
- Nothing is marked approved.

**Afterwards:** the planner compares the proposals with what the project had already noticed about 2025, and brings Henrik the questions. Once Henrik decides, the skill is corrected and a coding brief applies the 2025 mappings.

## Approval

**Approved by Henrik, 2026-12-19**, in the Budgetpedia Agenda session. Questions 1, 2 and 5 to 8 were approved as recommended in the Report. Questions 3 and 4 were decided differently.

| # | Question | Decision |
|---|---|---|
| 1 | Capital recoveries, 308.6M (C20, E11) | They lower Direct service costs. |
| 2 | Row 7082, +34.0M (C21, R21) | It stays a reduction of revenue. Disclose it. |
| 3 | Debt interest | **43%, not 40%** (J04). The City's 2025 report takes out $552M of principal when it converts the approved budget (PDF p. 12), and the interest and principal it paid give 43.5% (p. 58). 2026 stays at 42% until its own report is out. |
| 4 | Rows 7045 and 7047, 7.5M and 5.9M | **Both lower expenses** (C16 and the new C22). The files don't show which expense either one recovers, so disclose them as unexplained. 2026 doesn't change. |
| 5 | Conservation authority, 5.9M (C18) | Offset, and disclose the $17,228.65 difference. The authority's 2025 budget notes are now in `data/budget notes/`. They name Toronto Water as the payer (PDF pp. 2, 7 and 10). |
| 6 | Planning Act draws, 0.5M (C19) | Keep the rule. Disclose that the book shows 0.2M. |
| 7 | Other restricted reserve funds | They stay transfers. Publish the list. |
| 8 | `Cost Recov-3rd Part`, 1.9M (C08) | A recovery. |

The link between the `Investment Income` row and the book's dividend line (R13) is now marked as an inference.

**The approved files** are `mappings/2025.*.csv`, without `.proposed`. The figures in the Report below are the proposed ones. The decisions on questions 3 and 4 changed these, in $ millions:

| | Proposed | Approved |
|---|---:|---:|
| All other revenue | 1,065.2 | 1,059.3 |
| **Revenues** | 16,979.5 | **16,973.6** |
| Debt interest (ESTIMATE) | 387.4 | 416.5 |
| Offsets | −194.9 | −200.8 |
| **Expenses** | 15,133.2 | **15,156.3** |
| **Operating surplus** | 1,846.3 | **1,817.2** |
| Debt principal (ESTIMATE) | 581.1 | 552.1 |
| **Net internal transfers** | 1,846.3 | **1,817.2** |
| Balance | 0.0 | 0.0 ($0.13) |

**How they were checked:** the planner worked out the expected totals with its own code. `scripts/normalize_year.py 2025`, run in a scratch copy, matched every line. On the same day, Henrik asked for a check that the right files were used. The 2025 workbook is identical to the City's current download, its totals match the 2025 budget book, and every PDF cited is the edition it should be.

## Report

**Status:** finished 2026-12-19. Everything below is **proposed**. Henrik has approved none of it.

**In short:** the skill worked on 2025. All 16 published categories reconcile, every row has one type and one group, and the statement balances to $0.13. No 2026 rule was dropped. Two new rules were needed, and three checks found something to disclose. There are 8 questions for Henrik and 15 suggested changes to the skill.

### Model and usage

Claude Opus 5.5 (`claude-opus-5-5`), from `ai-scripts/session_usage.py this`. Each line is the difference between two readings.

| Steps | Replies | New input | Cache written | Cache read | Output | Working time |
|---|---|---|---|---|---|---|
| Start: reading the brief and the skill | 2 | 158 | 22,079 | 63,365 | 486 | 0 min |
| 1–2: check the file, balance it | 5 | 780 | 44,797 | 324,074 | 4,040 | not captured |
| 3–4: debt, classification, and drafting the groups | 9 | 1,401 | 180,173 | 820,223 | 35,520 | 7 min, including steps 1–2 |
| 5: write the three files and check them separately | 2 | 312 | 23,254 | 305,013 | 4,717 | 1 min |
| 6–7: remaining checks, notes, this Report | 7 | 1,090 | 85,367 | 518,253 | 15,699 | 3 min |
| **Total** | 25 | 3,741 | 355,670 | 2,030,928 | 60,462 | 11 min |

- **The split is approximate.** The reading "after step 4" was taken after most of step 5 was drafted. The reading after step 2 lost its working time, because I kept only its last line.
- **Not counted:** adding this table, the commit, and the message to the planner. The conversation was also summarized twice when it grew too long, and I didn't check whether the tool counts that.
- **What used the most:** steps 3 and 4, with over half of the cache written and 59% of the output. Nearly all of that was step 4. It went on reading budget book tables, and on tracing labels and amounts across 2024, 2025 and 2026.
- **What another year could skip:** most of the rule testing, if a kept script prints each rule's rows and dollars beside an approved year's. Finding the book's tables again, if the skill names them by title. The exact-cents search: it found only one possible link, so limit it to the corporate accounts.
- **`/usage`:** no percentage at the start. Henrik can give one for the end. Nothing in this session showed a quota reset.

### Produced

- `mappings/2025.journal-entries.proposed.csv`: 10 lines in 5 entries
- `mappings/2025.classification.proposed.csv`: 23 rules
- `mappings/2025.groups.proposed.csv`: 32 rules

The throwaway scripts stayed in the scratch folder.

### Proposed 2025 statement, $ millions (approved budget, not actuals)

| | Proposed 2025 |
|---|---|
| Property tax | 6,088.3 |
| Provincial support | 3,256.6 |
| User fees and licences | 2,534.0 |
| Federal support | 1,530.8 |
| Sale of water | 1,518.5 |
| Land transfer tax | 986.1 |
| All other revenue | 1,065.2 |
| **Revenues** | **16,979.5** |
| Direct service costs | 8,970.0 |
| Outsourcing | 3,632.1 |
| Grants and transfers | 2,338.6 |
| Debt interest (ESTIMATE) | 387.4 |
| Offsets | −194.9 |
| Internal charges | 0.0 |
| **Expenses** | **15,133.2** |
| **Operating surplus** | **1,846.3** |
| Contributions to reserves, 1,402.2, less draws, 1,254.8 | 147.5 |
| To capital | 1,117.7 |
| Debt principal (ESTIMATE) | 581.1 |
| Parking dividend, paid and received | 0.0 |
| **Net internal transfers** | **1,846.3** |
| **Balance** | **0.0** ($0.13) |

### Step 6 checks

| Check | Result | Numbers |
|---|---|---|
| Working file against the workbook | Pass | 20,552 of 20,552 rows identical |
| Rows classified | Pass | 20,552 of 20,552, once each |
| Published total plus balancing entries | Pass | −1,142,211,259.53 + 1,142,211,259.66 = 0.13 |
| Split entries (J04, J05) | Pass | 0.00 each |
| Water, Waste, Parking after their entries | Pass | 0.00 each. All other programs together: 0.13 |
| Inter-divisional charges plus recoveries | **Not exactly zero** | 0.03 on 345.7M, over 1,436 rows. The skill says "Zero". It looks like rounding in the published file |
| Surpluses against the book (PDF p. 103) | Pass | 1,084,766, 15,525 and 41,920 thousand |
| Capital from current (pp. 103, 105, 107) | Pass | 280,958 thousand gross. The book's net, 130,958, is after a 150,000 recovery |
| Net debt charges | Pass | 968,531 gross less 241,053 revenue = 727,479 thousand, with rounding |
| Total revenues | Pass | 19,273,559,217.38. The book: 18,849,103 + 424,456 of special levies = 19,273,559 thousand |
| Each category against the book (p. 110) | **Two differ, explained** | Provincial subsidies are 91,599.7 thousand lower in the file, and reserve draws 91,600.1 higher. That is the gas tax (J05). All others match within 0.5 thousand |
| Offsets | Pass | 695 rows. Revenues go from 17,992.5M to 16,979.5M and expenses from 16,146.2M to 15,133.2M, 1,013.1M less each. The surplus is the same to the cent |
| Rows grouped | Pass | Every revenue and expense row, once. No transfers |
| Groups | Pass | They add up to both totals |
| Each of the City's categories | Pass | 16 of 16, to the cent |

Three checks beyond the skill's list:

- **Corporate accounts against the book, program by program.** Non-Program Revenues: revenue 2,589,520 and expenses 425,017 thousand. Non-Program Expenditures: revenue 198,068. All match.
- **A second script**, sharing no code with the first, read the three files back and applied them. It gave the same rows and dollars for every rule, and the same totals. It is still the same session's work, not an independent review.
- **Development charges** match the book's reserve fund table: 6,352 + 41,588 thousand (p. 59). **Planning Act draws don't match** (question 6).

Disclosures that step 5 asks for:

- **Purpose not known:** 508.6M of outsourcing (14.0%, 204 rows) is labelled only "Other Expenses". 145.8M of all other revenue is labelled only "Sundry Revenue", "Contrib - Other" and the like. That is 111.8M (10.5%) after row 7082, which lowers it by 34.0M.
- **Negative labels among expenses, leaving out offsets and recoveries:** 4 labels, 188 rows, −172.0M. They are `Vacancy Adjustments` (180 rows, −139.9M), `Income Credits` (1 row, −30.9M), `Grants` (row 5557, −1.2M) and `Benefits To Be Dist` (6 rows, −$0.17). The files don't explain the income credits.

### The 2026 rules against 2025

Amounts in $ millions, with the City's signs. "Changed" means that the matching changed. Each one's new reason is in the file. No rule was dropped.

| Entry | 2025 | 2026 |
|---|---|---|
| J01 Water's surplus | 1,084.8 | 1,111.7 |
| J02 Waste's surplus | 15.5 | 6.2 |
| J03 Parking's surplus: dividend, own capital | 26.3; 15.6 | 59.4; 1.7 |
| J04 Debt line, interest, principal | −968.5; 387.4; 581.1 | −1,018.0; 427.6; 590.4 |
| J05 Reserve draw, gas tax, remainder | 575.7; −91.6; −484.1 | 421.7; −91.6; −330.1 |

| Classification rule | What it gives | Status | 2025 rows | 2025 | 2026 rows | 2026 |
|---|---|---|---|---|---|---|
| C17 | revenue: Development charges | reused | 8 | −47.9 | 7 | −53.7 |
| C19 | revenue: Planning Act contributions | reused | 19 | −0.5 | 13 | −1.3 |
| C01 | transfer: Contributions from reserves | reused | 138 | −1,346.4 | 90 | −1,768.1 |
| C02 | transfer: Contributions to reserves | reused | 189 | 168.2 | 183 | 209.7 |
| C03 | transfer: Contributions to reserves | reused | 1 | 281.0 | 1 | 156.9 |
| C04 | transfer: Contributions to reserves | reused | 80 | 953.1 | 72 | 847.7 |
| C05 | transfer: To capital | reused | 4 | 1.8 | 2 | 1.3 |
| C20 | expense: Recoveries from capital, offset | **new** | 175 | −308.6 | – | – |
| C06 | expense: Inter-divisional, offset | reused | 341 | −345.7 | 299 | −322.6 |
| C21 | revenue: Reduction of corporate revenue | **new** | 1 | 34.0 | – | – |
| C07 | expense: Recoveries, offset | reused | 114 | −158.9 | 84 | −92.0 |
| C08 | expense: Recoveries, offset | changed | 31 | −21.8 | 25 | −19.9 |
| C09 | expense: Discounts received, offset | reused | 17 | −0.8 | 15 | −0.7 |
| C10 | revenue: User fees, offset | reused | 1 | 75.4 | 1 | 75.4 |
| C11 | revenue: User fees, offset | reused | 2 | 0.5 | 2 | 0.5 |
| C12 | transfer: Parking Authority dividend | changed | 1 | −26.3 | 1 | −59.4 |
| C13 | revenue: Taxation, offset | reused | 2 | 33.5 | 2 | 33.3 |
| C14 | revenue: Taxation, offset | reused | 1 | 33.7 | 1 | 34.5 |
| C15 | revenue: Collection and investment costs, offset | reused | 9 | 20.7 | 9 | 17.0 |
| C16 | expense: Corporate expenses, offset | reused | 1 | −7.5 | 1 | −3.1 |
| C18 | expense: Recoveries, offset | changed | 1 | −5.9 | 1 | −6.0 |
| D01 | revenue: as published | reused | 735 | −17,037.2 | 663 | −16,995.6 |
| D02 | expense: as published | reused | 18,681 | 16,563.6 | 16,562 | 16,767.1 |

| Group rule | What it gives | Status | 2025 rows | 2025 | 2026 rows | 2026 |
|---|---|---|---|---|---|---|
| E01 | Internal charges | reused | 1,436 | 0.0 | 1,313 | 0.0 |
| E11 | Direct service costs | **new** | 175 | −308.6 | – | – |
| E02 | Offsets | reused | 164 | −194.9 | 126 | −121.8 |
| E03 | Debt interest | reused | 3 | 387.4 | 3 | 427.6 |
| E04 | Outsourcing | reused | 1 | 49.1 | 1 | 51.1 |
| E05 | Grants and transfers | reused | 2 | 30.6 | 2 | 30.6 |
| E06 | Direct service costs | reused | 4,016 | 263.4 | 3,455 | 282.0 |
| E07 | Outsourcing | reused | 4,367 | 3,583.0 | 3,756 | 3,633.0 |
| E10 | Direct service costs | reused | 13 | 18.7 | 13 | 17.5 |
| E08 | Grants and transfers | reused | 280 | 2,308.0 | 245 | 2,200.4 |
| E09 | Direct service costs | reused | 8,906 | 8,996.6 | 8,075 | 9,211.9 |
| R21 | All other revenue | **new** | 1 | 34.0 | – | – |
| R01 | All other revenue | changed | 1 | −115.1 | 1 | −105.1 |
| R02 | Land transfer tax | reused | 1 | −986.1 | 1 | −849.9 |
| R03 | All other revenue | reused | 2 | −150.8 | 2 | −153.8 |
| R04 | All other revenue | reused | 1 | 33.7 | 1 | 34.5 |
| R05 | Property tax | reused | 3 | −6,121.8 | 3 | −6,314.0 |
| R06 | Property tax | reused | 2 | 33.5 | 2 | 33.3 |
| R07 | Provincial support | reused | 97 | −3,165.0 | 82 | −3,133.2 |
| R08 | Provincial support | reused | 1 | −91.6 | 1 | −91.6 |
| R09 | Federal support | reused | 38 | −1,530.8 | 26 | −1,261.8 |
| R10 | Sale of water | reused | 11 | −1,518.5 | 11 | −1,575.4 |
| R11 | User fees and licences | reused | 3 | 75.9 | 3 | 75.9 |
| R12 | User fees and licences | reused | 348 | −2,609.9 | 324 | −2,721.6 |
| R13 | All other revenue | reused | 4 | −267.5 | 4 | −309.3 |
| R14 | All other revenue | reused | 6 | −247.8 | 6 | −192.7 |
| R15 | All other revenue | reused | 1 | −105.6 | 1 | −111.0 |
| R16 | All other revenue | reused | 8 | −47.9 | 7 | −53.7 |
| R20 | All other revenue | reused | 19 | −0.5 | 13 | −1.3 |
| R17 | All other revenue | reused | 9 | 20.7 | 9 | 17.0 |
| R18 | All other revenue | reused | 212 | −215.4 | 191 | −262.0 |
| R19 | All other revenue | reused | 11 | −3.0 | 11 | −5.8 |

- **C12, C18 and R01** changed only their row number.
- **C08** adds one label, `Cost Recov-3rd Part` (question 8).
- **C07** is reused, but only because C21 comes first. On its own it would also have caught row 7082 and added 34.0M to expenses.
- **Rules whose dollars moved most:** C03 (+79%), C07 (+73%), C12 (−56%), C16 (2.4 times as much) and C19 (−61%). C03 and C12 match the book. C07 is spread over many programs. C16 and C19 are in questions 4 and 6.

### Decisions still needed from Henrik

In order of how much they move.

1. **Capital recoveries, 308.6M (C20, E11): which expense line do they lower?** In 2025 the City posts them as revenue. In 2026 it nets them against costs, 97% of them staff costs. *Recommend:* lower Direct service costs, so that the two years' lines mean the same thing. The other choice is the Offsets line. The totals don't change.
2. **Row 7082, +34.0M: a positive amount labelled "Other Recoveries" among the revenues.** The files don't say what it is. *Recommend:* leave it as a reduction of revenue, as the City's own total does, and disclose it. Treating it as an expense would raise revenues and expenses by 34.0M each and leave the surplus alone.
3. **Debt interest: 40% or 43%?** The skill's method gives 40% (2024 report, PDF p. 60). The 2025 report's budget note removes 552M of principal (PDF p. 12), which is 57% of the line and leaves 43%. That would raise interest by about 29M and lower the surplus by the same. The 552M may not cover the same debt. *Recommend:* keep 40%, the same method as 2026, and disclose 43% as a cross-check.
4. **Row 7045, −7.5M "Fees, Svc Charges", and row 7047, −5.9M "Sundry Revenue".** Both are revenue in Non-Program Expenditures, and the files explain neither. Rule C16 offsets the first against expenses, as in 2026 (3.1M). The second stays revenue. The agenda counts the 2026 C16 row as an offset under Henrik's test of 2026-12-19, but doesn't say which expense it recovers. *Recommend:* keep both as proposed and disclose them. If the C16 row isn't known to recover an expense, both belong in revenue, in both years. The surplus is the same either way.
5. **Conservation authority, 5.9M (C18).** Toronto Water's payment and the authority's receipt differ by $17,228.65. In 2026 they match to two cents. *Recommend:* offset it, as in 2026. The authority's 2025 budget notes might confirm the payer. We don't have them, and I haven't downloaded them: `https://www.toronto.ca/legdocs/mmis/2025/bu/bgrd/backgroundfile-252448.pdf`. *Recommend:* download them.
6. **Planning Act draws, 0.5M (C19).** The file shows 0.5M, or 1.7M before a positive row that cancels a negative grant. The book shows 0.2M (p. 60). *Recommend:* keep the rule and disclose the difference.
7. **Other restricted reserve funds.** The book lists draws from funds that may hold outside money, in $ thousands: State of Good Repair 104,521; Building Code Act 22,334; Third Party Agreements 20,499; Community Services 13,187; Community Initiatives 2,507 (pp. 58–61). No row in the file names them. *Recommend:* leave them as transfers and publish the list.
8. **`Cost Recov-3rd Part`, 1.9M (C08).** *Recommend:* treat it as a recovery, like the labels beside it.

**Left as in 2026, for information:**

- `Cont To Current` (0.6M), `Cont From Current` (−0.8M), contributions from local boards (−27.3M) and the smaller Parking Authority payments (−5.7M) may be internal. The skill lists payments between the City and its boards as "Not covered yet".
- 5.3M labelled `Ere-Purch, Services` (row 14638) is in Grants and transfers, but may be bought services.

**Settled by the project's notes, read after the proposals were written:**

- **Row 7067, 25.0M to local boards and agencies.** This was going to be a question. The notes say that the same 2026 row is almost certainly the yearly Toronto Hydro investment, and stays an expense. The 2025 report supports that for 2025 too ("from 2025 through 2034", PDF p. 52). The proposal already has it as an expense.
- **Capital recoveries.** Henrik's view is already that they offset expenses in every year, so only the line is open (question 1).

### What the skill should learn

| # | Step | What happened | Suggested wording |
|---|---|---|---|
| 1 | 4 | Row 7082 is a positive row among the revenues. The "Other recoveries" rule would have turned it into an expense | "Before applying any recovery rule, list the rows with an unexpected sign on both sides: negative expenses and positive revenues. Give each large one its own rule, ahead of the general ones." |
| 2 | 4 | The book's reserve fund summary confirmed the gas tax and development charges, and showed funds that no label names. The skill doesn't mention it | "Read the budget book's reserve fund summary. Compare its withdrawals with the draws whose labels name a source, and list the restricted funds that no row names." |
| 3 | 4, 5 | The skill gives unattributed offsets their own line, but also says to put the same kind of cost in one group. For capital recoveries these conflict | "When one year nets a recovery against a cost and another lists it as revenue, put it in the same group in both years, and say how much moved." |
| 4 | 4 | C16 was approved before the test for corporate offsets. Its reason says that the files don't show what the row is for, so a new session can't tell why it passes | "When a test is added, apply it again to the earlier rules, and record in each rule's reason how it passes." |
| 5 | 4 | The authority's pair differs by 0.3%. The skill allows "a few cents" | "If a paid and received pair is close but not equal, compare the same pair in the years around it. Offset it only if it is the same pair each year, state the difference, and mark it INFERENCE." |
| 6 | 4 | The 25.0M row looked like an open question. It had been settled for 2026, but neither the skill nor the mappings say so | "Record the items that were considered and left alone, with the reason, in `mappings/`, so that the next year doesn't reopen them." |
| 7 | 4 | A positive reserve draw and a negative grant of the same amount cancel inside one program, which made the draws look smaller | "Look for equal amounts with opposite signs inside a program. Report the draws with and without them." |
| 8 | 4 | Four rules and the split entries name row numbers, which change every year | "A rule that names a row must also say how to find it: program, label, and the book line it matches." |
| 9 | 4 | 424.5M of special levies sits inside the general rule for contributions to reserves | "Give the special levies their own rule or flag. They explain the whole difference from the book's total." |
| 10 | 4 | The skill assumes that budget notes are at hand. There are none for 2025 | "At the start, list the year's documents that are missing, and say which judgements depend on them." |
| 11 | 3 | The following year's report gives a different share, 43% against 40% | "If a report for the budget year exists, compare the ratio with the principal in its budget note, and disclose the difference." |
| 12 | 2, 6 | Page numbers are given for 2026 only. In 2025 the same tables are on PDF pp. 103 (non-levy operation), 105 (gross), 107 (revenue) and 110 (by commitment item group) | "Name each table by its title, and give page numbers only as examples." |
| 13 | 6 | The inter-divisional check expects exactly zero and got 0.03 | "Zero, within $1. Report the amount." |
| 14 | 6 | Net debt and capital from current match the book only after looking at gross and revenue separately. Checking each corporate program also settled which side row 7082 is on | "Compare each corporate program's revenue and gross expenditure with the book, not only the net." |
| 15 | Stop and ask | "Far more or fewer dollars" has no threshold. Five rules moved by more than half | "More than 25% and $5 million. If a book figure explains the change, cite it. If not, ask." The numbers are only a suggestion |

**What worked:** the program-by-program gap test, the dividend test, the gas tax comparison, the named warning about `xTransfers From Capital`, and the advice to test each group rule's labels. All of them led straight to the answer.

### Departures from the skill

- **Capital recoveries are in Direct service costs (E11).** Read literally, step 5 gives them a line of their own (question 1).
- **C18 offsets a pair that differs by more than a few cents,** without a 2025 document that names the payer (question 5).
- **The inter-divisional total of 0.03 was accepted** as zero.
- **I collected the questions instead of stopping at each one,** as this brief asks. These met a "Stop and ask" condition: a category that appears in only one of the two years (`xTransfers From Capital`), recoveries with no rule (row 7082, `Cost Recov-3rd Part`), five rules with much larger or smaller dollars, and the book disagreeing with the file (gas tax, Planning Act).

### Taken from `CLAUDE.md`, beyond what the skill says

- `xTransfers From Capital` is 308.6M in 2025, and 2026's `Contra-Cap` items are the same kind of money. The skill gives the names, not the amount.
- No 2025 row is the size of the gas tax.
- The special levies explain the gap between the file's revenues and the book's total. The skill says so for 2026 only.
- Row 19958 has stray spaces in column I but holds real data.

## Review

_(only if Henrik asks for one)_
