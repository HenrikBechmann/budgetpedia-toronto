---
title: Add the second level to the 2026 statement, and publish the category reconciliation
status: done
written: 2026-12-18, updated 2026-12-19
written_at: d8b0168
depends_on: cbrief-004 and its Review
---

# cbrief-005: Add the second level to the 2026 statement, and publish the category reconciliation

## Brief

**Goal:** the 2026 statement breaks revenues and expenses into groups that readers recognize. A published table shows how it reconciles to the City's detailed budget by category. The explanation page covers both, along with the decisions made since cbrief-004.

**Inputs**
- `notes/2026-12-18-statement-second-level.md`: decisions, reasons and weak points
- `mappings/`, `output/` and `scripts/normalize_year.py`, as left by cbrief-004
- `docs/2026-budget-restated.md`, `CLAUDE.md` and `.claude/skills/prepare-budget-year/SKILL.md`
- The Review section of cbrief-004. If it changes any figure below, stop and ask.

**Approval:** Henrik, 2026-12-18, in the daily planner session: "yes to the grouping rules (subject to refinement later)", with one change: fewer revenue groups, combining investment income and the smaller lines into one, named "All other revenue" (Henrik, 2026-12-18). The rules below include that change. They also move Service And Rent's Food & Beverage ($28,000) to direct service costs, which was part of what Henrik was asked to approve.

Henrik, 2026-12-19, in the daily planner session: yes to counting the Planning Act money as revenue, with a note on the page. The figures below include it.

### First: the cbrief-004 review's fixes

Do the script checks and the page corrections first, and confirm that the statement still matches `mappings/2026.expected-totals.csv` as cbrief-004 left it. Then add the Planning Act rule, and then the groups.

- **Script checks** (Review, item 2). Add expected totals by type, category and offset. Require a category, reason and source on every rule and journal line. Check the service name and the side on every journal line, including those with an `(added)` label. Service names on J01 to J03 come from 2021, so mark them in a way the check accepts.
- **Page corrections** (items 3 and 5), and the additions in item 4.

### Planning Act money becomes revenue

This is item 1 of the cbrief-004 review. Henrik approved it on 2026-12-19.

Add rule C19 to `mappings/2026.classification.csv`, between C17 and C01. The order matters, because the first match wins.

| Field | Value |
|---|---|
| Match | Revenues, commitment item `Cont Frm Plan Act Rf` |
| adj_type, adj_category, is_offset | revenue, Planning Act contributions, no |
| Status | approved by Henrik 2026-12-19 |
| Expected | 13 rows, -1,255,069.21 |
| Rows covered | 1180, 1239, 2504, 5089, 6268, 6303, 6343, 6378, 7670, 7850, 8030, 8271, 14924 |

- **Reason to record:** developers pay this money to the City under the Planning Act, so it crosses the circle around the City. JUDGEMENT: it is outside money passing through a reserve fund, like development charges (C17) and the gas tax (J05). The budget book counts it as reserve draws.
- **Sources:** the 2026 budget book gives the source as "Contributions from Property Developers" (PDF p. 80). The 2025 financial report classes obligatory reserve funds as deferred revenue (PDF p. 9), and shows $92M "recognized to income" for Sections 37 and 45 of the Planning Act in 2025 (PDF p. 56).
- **C01** then covers 90 rows, -1,768,132,640.01, instead of 103 rows, -1,769,387,709.22.
- **Expected totals:** these lines change, and no others.

| Line | Rows before | Amount before | Rows after | Amount after |
|---|---:|---:|---:|---:|
| Revenues | 686 | -16,980,198,206.03 | 699 | -16,981,453,275.24 |
| Operating surplus | 17,675 | -1,247,865,789.73 | 17,688 | -1,249,120,858.94 |
| From reserves | 105 | -1,677,787,709.22 | 92 | -1,676,532,640.01 |
| Net internal transfers | 369 | 1,247,865,789.49 | 356 | 1,249,120,858.70 |

**On the page:**
- Say that this is restricted developer money, counted as revenue in the year the City plans to use it, and that the City can't spend it freely.
- Give the best objection: some of it was probably collected in earlier years, so it isn't all new money in 2026. The same is true of development charges, so say it for both. Without the Planning Act money, revenues and the surplus would each be $1.3M lower (0.1% of the surplus).
- Say that it is the last reserve draw whose label names an outside source. The other labels say only "Reserves" or "Res Fund", so they may also include outside money.
- Where the page compares our figures with the budget book, add this money back to the reserve draws, as for development charges.

### Call the result pro forma normalized

Henrik, 2026-12-18: the City is unlikely to answer questions, so do our best with the unclear items and add notes. The name is "pro forma normalized" (Henrik, 2026-12-19). "Normalized" is the word Henrik uses in public.

- Call it a **pro forma normalized statement** in the title of the explanation page. Say at once what both words mean, for example: "Normalized means that we rearranged the City's approved budget into an ordinary income statement. Pro forma means that this is our version, and some of it is estimated. The City didn't produce it." After that, "normalized" alone is fine.
- Credit Budgetpedia and Henrik Bechmann by name on the page. Keep the notes that say which figures are estimates, and that the work is a draft prepared with an AI assistant.
- Add one table of the estimates and open items: the amount, what we assumed, why, and how the result changes if we're wrong. Include:
  - the 42% interest share of debt charges, and the budget book's chart, which suggests about 44% (PDF p. 88)
  - the unnamed payers: Transportation $39.1M (row 17663), FIFA $32.2M and $7.5M (rows 683 and 686), and Exhibition Place $14.6M (row 3665)
  - CreateTO's $16.3M (row 1981), which stays in revenue (Henrik, 2026-12-18)
  - the $616.4M of outsourcing labelled only "Other Expenses"
  - reserve draws, whose labels mostly don't say where the money first came from
- Don't say or imply that the City was asked, or that it declined to answer.

The five budget notes that the page cites are now in `data/budget notes/`, with checksums. Keep the web links, and add the file names.

### Group rules

Create `mappings/2026.groups.csv` from this table, with a reason and source for each rule taken from the notes, and a status. The rules apply after classification and journal entries, to every output row that isn't a transfer. The first match wins. "Any" means blank in the file. Labels are spelled as the City publishes them.

| Rule | adj_type | is_offset | Category | Sub-category | Commitment item | Source row | Group | Rows | Amount |
|---|---|---|---|---|---|---|---|---:|---:|
| E01 | expense | any | Inter-Divisional Charges; Inter-Divisional Recoveries | any | any | any | Internal charges | 1,313 | 0.00 |
| E02 | expense | yes | any | any | any | any | Offsets | 126 | -121,753,609.10 |
| E03 | expense | any | Other Expenditures | Debt Charges | any | any | Debt interest | 3 | 427,565,572.98 |
| E04 | expense | any | Other Expenditures | any | Prop Assessment Serv | any | Outsourcing | 1 | 51,074,376.69 |
| E05 | expense | any | Service And Rent | any | Motel/Hotel Rent Chg; Household Stabilizat | any | Grants and transfers | 4 | 119,733,926.99 |
| E06 | expense | any | Service And Rent | Insurance; Rentals; Telecommnuncation; Taxes Realty; Postage; Training; General Travel; Conference; Business Travel; Meetings; Food & Beverage | any | any | Direct service costs | 3,455 | 281,979,592.10 |
| E07 | expense | any | Service And Rent | any | any | any | Outsourcing | 3,754 | 3,543,853,583.07 |
| E08 | expense | any | Other Expenditures | any | any | any | Grants and transfers | 258 | 2,217,947,952.80 |
| E09 | expense | any | Salaries; Benefits; Materials & Supplies; Equipment | any | any | any | Direct service costs | 8,075 | 9,211,931,020.77 |
| R01 | revenue | any | Other Revenue | Taxation | any | 6087 | All other revenue | 1 | -105,095,991.00 |
| R02 | revenue | any | Other Revenue | Taxation | Mun Land Transfer Ta | any | Land transfer tax | 1 | -849,938,024.00 |
| R03 | revenue | any | Other Revenue | Taxation | Hotel and Lodging Ta; Third Party Sign Tax | any | All other revenue | 2 | -153,837,161.00 |
| R04 | revenue | yes | any | any | Muncp Accom Tax Trsf | any | All other revenue | 1 | 34,531,210.00 |
| R05 | revenue | any | Other Revenue | Taxation | Tax Levy; Supp Taxes | any | Property tax | 3 | -6,314,005,623.19 |
| R06 | revenue | yes | any | Tax Write Offs | any | any | Property tax | 2 | 33,263,954.36 |
| R07 | revenue | any | Provincial Subsidies | any | any | any | Provincial support | 82 | -3,133,152,973.05 |
| R08 | revenue | any | any | any | (added) Provincial Gas Tax | any | Provincial support | 1 | -91,600,000.00 |
| R09 | revenue | any | Federal Subsidies | any | any | any | Federal support | 26 | -1,261,811,470.02 |
| R10 | revenue | any | any | any | Sale Of Water | any | Sale of water | 11 | -1,575,414,945.35 |
| R11 | revenue | yes | any | any | Waste Collect Rebate; Refund Of Fees | any | User fees and licences | 3 | 75,850,047.65 |
| R12 | revenue | any | User Fees & Donations | User Fees; Licences & Permits Revenue | any | any | User fees and licences | 324 | -2,721,562,590.06 |
| R13 | revenue | any | Other Revenue | Interest & Investment Income | any | any | All other revenue | 4 | -309,286,626.09 |
| R14 | revenue | any | Other Revenue | Fines & Penalty | any | any | All other revenue | 6 | -192,689,746.71 |
| R15 | revenue | any | Other Revenue | Pymt In Lieu Of Tax | any | any | All other revenue | 1 | -111,040,050.52 |
| R16 | revenue | any | any | any | Cont Frm Dev Chg Rf | any | All other revenue | 7 | -53,705,991.35 |
| R20 | revenue | any | any | any | Cont Frm Plan Act Rf | any | All other revenue | 13 | -1,255,069.21 |
| R17 | revenue | yes | any | any | any | any | All other revenue | 9 | 17,025,963.78 |
| R18 | revenue | any | Other Revenue | Miscellaneous Revenues; Other Subsidies | any | any | All other revenue | 191 | -261,971,690.15 |
| R19 | revenue | any | User Fees & Donations | Donations | any | any | All other revenue | 11 | -5,756,499.33 |

- **Order matters.** The City files water sales under "Taxation", so R05 names its items instead of taking the whole sub-category.
- **No catch-all.** A row that matches no rule stops the script.
- **E03** takes the published debt row, the entry that backs it out and the interest estimate. Together they come to the interest.

### Internal transfers

Henrik, 2026-12-18: list contributions from reserves and contributions to reserves separately, with a net reserve figure. The statement and the explanation page show:

| Item | Rows | Amount |
|---|---:|---:|
| Contributions to reserves | 256 | 1,214,318,096.54 |
| Contributions from reserves | 92 | -1,676,532,640.01 |
| *Net reserves* | *348* | *-462,214,543.47* |
| To capital | 5 | 1,120,887,706.16 |
| Parking Authority dividend | 2 | 0.00 |
| Debt principal | 1 | 590,447,696.01 |
| **Net internal transfers** | **356** | **1,249,120,858.70** |

- Rename the `adj_category` values "To reserves" and "From reserves" to match, in the classification rules, the journal entries and the expected totals. Only the names change, not which rows they cover.
- Net reserves is a subtotal. Don't add it into the net internal transfers a second time.
- On the page, say what the negative net means: the budget draws more from reserves than it puts in. Development charges, Planning Act money and the provincial gas tax aren't in the draws, because they count as revenue.

### Script

1. Add a `group` column to the normalized budget, after `adj_category`, and a `group_rule_id` column after `rule_id`. Both are blank for transfers.
2. Add the groups to the statement under Revenues and Expenses, with a new `group` column. Keep every existing line, with the two reserve lines renamed and a net reserves line added. Add the groups to `mappings/2026.expected-totals.csv`, from the table below.
3. Write `output/{year}.by-category.csv`: one line for each of the City's 15 categories and each side (Expenses, Revenues). Show the City's total and row count, then how much is treated as revenue, expense and transfer. Put added rows on their own lines. The City's columns must add up to the detailed budget.
4. Stop if a rule's row count or amount differs from the table, a row matches no rule, a group total differs from the expected totals, or a category doesn't reconcile to the cent.

### Explanation page

- **Open with Henrik's principle.** Draw a circle around the City, and count the money that crosses it. Say that the City makes much the same changes to its own budget for its financial statements (2025 financial report, PDF pp. 10 and 44).
- **Use the agreed terms.** "Detailed budget" replaces "workbook" and "spreadsheet". "Operating surplus" means outside revenue less outside expenses; define it at first use. Point out that the City's "operating budget" also includes transfers to reserves and capital. Debt principal does go to lenders, but it repays borrowing, so it isn't counted as an expense.
- **Show the second level**, with what is in each group, and the weak points from the notes. Say plainly that $616.4M of outsourcing is labelled only "Other Expenses", so its purpose isn't known (Henrik agreed, 2026-12-18). Leave out the Internal charges line, and say that it comes to zero.
- **Say what is in All other revenue**, in $ millions: investment income 309.3; other City taxes 224.4; fines and penalties 192.7; payments in lieu of tax 111.0; everything else 305.7, of which development charges are 53.7 and Planning Act money 1.3. That is 6.7% of revenues. The `group_rule_id` column lets a reader separate them. Warn readers that the City has a category with a similar name, `Other Revenue`, which is much broader: it also holds property tax, the land transfer tax and water sales.
- **Correct the $25.0M paragraph** (row 6069). It is almost certainly the City's yearly investment in Toronto Hydro (2025 financial report, PDF p. 52), though the row doesn't name Hydro. Henrik treats Hydro as an outside organization, so it stays an expense.
- **Explain the dividend.** Investment income (row 6079, $250.0M) equals the budget book's $210.0M of interest and investment earnings plus its $40.0M of dividend income (PDF p. 267). The book doesn't name the payer. The 2025 figures point to Hydro: $60.0M budgeted, and $60M paid by Hydro (2025 financial report, PDF p. 81).
- **Explain Toronto Community Housing.** The detailed budget covers only the City's grant. Its full 2026 budget is $672.1M, including $342.2M from the City (budget book, PDF p. 151). No row names it.
- **Link the category table**, and explain how a reader can use it.

### Other notes

- **`CLAUDE.md`:** add the groups file and the category table to the data layers, the agreed terms and the new review status. Under "Development charges appear as a reserve fund draw", add the Planning Act money (C19).
- **Skill:** add grouping as a step. Its general rules: test grouping rules for labels filed in unexpected places, name items instead of relying on a broad category, and publish the share of each group whose purpose isn't known. Also add the rule behind C17, C19 and J05: look for reserve draws whose labels name an outside source, and ask whether to count them as revenue.

**Output:** the groups file; rule C19 and the changed count for C01; changed expected totals; the script; the three rebuilt files and the new category table in `output/`; the page and notes.

**Checks.** The group rules were tried in a scratch copy on 2026-12-18. C19 was tried with `scripts/normalize_year.py` in another on 2026-12-19, and the statement matched the figures above. Together they give:

| Side | Group | Rows | Amount |
|---|---|---:|---:|
| Revenue | Property tax | 5 | -6,280,741,668.83 |
| Revenue | Provincial support | 83 | -3,224,752,973.05 |
| Revenue | Federal support | 26 | -1,261,811,470.02 |
| Revenue | User fees and licences | 327 | -2,645,712,542.41 |
| Revenue | Sale of water | 11 | -1,575,414,945.35 |
| Revenue | Land transfer tax | 1 | -849,938,024.00 |
| Revenue | All other revenue | 246 | -1,143,081,651.58 |
| | **Revenues** | **699** | **-16,981,453,275.24** |
| Expense | Direct service costs | 11,530 | 9,493,910,612.87 |
| Expense | Outsourcing | 3,755 | 3,594,927,959.76 |
| Expense | Grants and transfers | 262 | 2,337,681,879.79 |
| Expense | Debt interest | 3 | 427,565,572.98 |
| Expense | Offsets | 126 | -121,753,609.10 |
| Expense | Internal charges | 1,313 | 0.00 |
| | **Expenses** | **16,989** | **15,732,332,416.30** |

- C19 changes the classification of its 13 rows and the four statement lines listed above. The groups change nothing else: no other row's amount or classification changes, apart from the two renamed labels.
- A second run gives identical files.
- **Break tests**, in a scratch copy only. Each must stop the script with nothing written: a group rule removed; R05 moved above R02 with its items blanked; a misspelled group; an unapproved rule; an expected group total off by a cent; the groups file missing.

**Out of scope:** a view by function, parking tags, other years, the formatted spreadsheet, and any change to the classification rules or journal entries beyond C19, C01's new count and the two renamed labels.

**Done when:** the figures above are in `output/`, every break test stops the script, and every point under "Explanation page" is done.

## Report

_(2026-12-19)_

- **Model and usage:** Opus 5.5. No `/usage` reading taken.
- **Built:**
  - **Script checks first,** as the brief asks. `scripts/normalize_year.py` now checks types, categories, offsets and flags against expected totals. It also requires a category, reason and source everywhere, and checks the program and service names and the side of every journal line. The statement matched cbrief-004's before anything else changed.
  - **Rule C19** for the Planning Act money, and the new count for C01.
  - **The second level:** `mappings/2026.groups.csv` (29 rules), `group` and `group_rule_id` columns, the groups and net reserves in the statement, and the renamed reserve lines.
  - **`output/2026.by-category.csv`**, the reconciliation to the City's categories.
  - **The explanation page**, rewritten as a pro forma normalized statement, with every point in the brief. `CLAUDE.md` and the skill are updated.
- **Check results:**
  - **Every figure in the brief matches to the cent:** all 29 group rules, the 13 groups, the four lines that C19 changes, and the transfers table. Revenues −16,981,453,275.24 (699 rows), expenses 15,732,332,416.30 (16,989), surplus −1,249,120,858.94, net transfers 1,249,120,858.70, balance −0.24 (18,044).
  - **Nothing else changed** from cbrief-004's output: only C19's 13 rows, the two renamed labels (256 and 92 rows), the service names on four journal lines, the new columns and the date.
  - **Break tests:** 34 bad inputs each stopped the script with nothing written, and an unchanged copy passed. They cover the six in this brief and the eight from the review.
  - **A second run** gives identical files. `check_rows.py 2026` finds 18,034 of 18,034 rows in both files. Every file in `data/` matches its checksum.
  - **The page:** I recomputed the totals, groups, shares, transfers and what-if figures from `output/`, and looked up the PDF passages again.
- **What the brief got wrong:**
  - The financial report doesn't say that Toronto Hydro paid a $60M dividend. Its words are "Distribution to City" (PDF p. 81), so the page quotes that.
  - "One line for each of the City's 15 categories and each side" gives 15 lines, not 30, because each category appears on only one side.
- **Differences from the brief:**
  - **`statement_base` column**, added to every line of the statement at Henrik's request during the run: "City of Toronto budgets". Henrik expects a later skill to start from audited statements instead. The page and the skill say it too.
  - **`mappings/2026.expected-classification.csv`** is a separate file, because its lines don't fit the layout of the expected totals.
  - **Service names from 2021** on J01, J02 and J03 now start with `(2021)`. The script checks that the program used the name that year.
- **Left out, and why:**
  - **The formatted spreadsheet** (`data/products/2026.pro-forma-statement.ods`) is out of scope, so it still shows cbrief-004's figures. `scripts/export_products.py` will stop until it reads the new groups file, knows rule R20 and uses the new reserve names.
- **Decisions still needed from Henrik:**
  1. **Update the formatted spreadsheet next?** *Recommendation:* yes, after this brief is reviewed, so that it is only rebuilt once.
- **What the skill should learn** (added to the skill):
  - Test grouping rules for labels filed in unexpected places, name items instead of relying on a broad category, and don't add a catch-all.
  - Publish the share of each group whose purpose isn't known.
  - Ask about reserve draws whose label names an outside source, however small, so that like amounts are treated alike.
  - Keep expected totals by category and offset too. A wrong category can leave every total unchanged.
  - State the statement base, put the estimates in one table, and give the best case against each judgement.

## Review

_(fresh session, 2026-12-19)_

**Result:** the figures are sound and the mappings were applied as approved. No row is missing, repeated or counted twice that I could find. No finding changes revenues, expenses or the surplus. Question 1 could move $17.5M between two expense groups. The explanation page needs some added disclosures, and the script still accepts a few wrong journal lines. I fixed nothing.

- **Totals recomputed from the original files:** they match, to the cent.
  - I read the 2026 workbook with my own code and applied the rules, journal entries and groups without using the project's scripts. All 24 lines match `output/2026.statement.csv` and `mappings/2026.expected-totals.csv`, in amounts and row counts. The main ones:

    | Line | Amount | Rows |
    |---|---:|---:|
    | Revenues | −16,981,453,275.24 | 699 |
    | Expenses | 15,732,332,416.30 | 16,989 |
    | Operating surplus | −1,249,120,858.94 | 17,688 |
    | Net internal transfers | 1,249,120,858.70 | 356 |
    | Balance | −0.24 | 18,044 |

  - The table by category matches too: 15 City lines and 4 added ones, −1,179,002,313.35 over 18,034 rows.
  - Every file in `data/` matches its checksum. A clean copy of the project rebuilt `output/` byte for byte, twice, and again from an empty folder.
  - The figures I recomputed for the explanation page are correct, including the group details, the unknown amounts, the what-if figures and the budget book comparison. So are the PDF citations I checked in the two budget books, the financial report, the council agenda and the five budget notes. I read the text of budget book p. 88, but not its chart.
- **Dropped rows, double counting, unexplained jumps:** none found.
  - All 18,034 City rows are in the output once, with the same labels and amounts. The other 10 rows are the journal lines.
  - I looked again for equal amounts of $0.5M or more received by one program and paid by another. The matches left look like coincidences: the labels don't describe the same payment.
  - Since cbrief-004, the only statement change is the 13 Planning Act rows, $1,255,069.21, moved from reserve draws to revenue.
- **Mappings applied as approved:** yes.
  - `mappings/2026.groups.csv` has the brief's 29 rules, in the same order, with the same counts and amounts. Assigning every row again gave no differences in rule, type, category, group, offset or flag.
  - The other mapping changes are the ones that the brief asked for: C19, C01's count, the two reserve line names, the `(2021)` marks and the new file of expected totals.
- **Problems and follow-ups:**

  **1. Two kinds of property tax are in different groups.** `Realty Taxes`, $35.3M (14 rows), is in Direct service costs by rule E06. `Pmt In Lieu Of Taxes`, $17.5M (13 rows), is in Grants and transfers by rule E08, because the City files it under `Contributions And Transfers`. The page discusses the two together as $52.9M of property tax, but doesn't say that they are in different groups. See question 1.

  **2. The page leaves out some large or unclear items**
  - **Shelter and housing per diems, $234.8M.** Two rows labelled `Welfar Per Diem Cost` (row 14874, $217.3M, and row 4872, $17.5M) are in Outsourcing. That is 6.5% of the group, and the page doesn't mention them. See question 2.
  - **Repairs, $20.1M.** Of this, $9.1M is `Pub Transit- Clients` (13 rows, mostly row 12953). The label suggests transit fares for clients, not repairs. The City files it under `Repair & Maintenance`.
  - **Revenue with no clear source, $190.2M.** These are the rows in All other revenue labelled only `Sundry Revenue` (86 rows, $110.3M), `Contrib - Other` (21 rows, $74.0M) or `Cont-Others` (2 rows, $5.8M). They are 16.6% of that group. The page gives this kind of total for Outsourcing, but not for revenue. The largest `Sundry Revenue` row is $33.5M, in Non-Program Revenues (row 6085).
  - **Costs of collecting taxes and earning investment income, $17.0M.** The page describes these as "items such as online service fees, audit and legal costs". But $12.7M of it (row 6065) is labelled only `Other Expenses`, so most of its purpose isn't known. It is also outside the $616.4M that the page reports as unknown.
  - **Rentals.** The page says that some rented space is used for programs. It could give the clearest example: $27.1M of the $77.3M is one City Manager's row for the FIFA World Cup (row 675).
  - **Smaller points.** The $305.7M "everything else" is after subtracting the $17.0M of collection costs. The capital recoveries lower Direct service costs by $327.1M and Outsourcing by $10.4M. Grants and transfers is after a negative row of $29.4M, `Income Credits` (row 12900). The page says none of this.

  **3. The script accepts some wrong journal lines.** All the bad inputs in the brief stopped it, with nothing written. So did the cbrief-004 review's cases, and eight more of my own. The ones below got through and changed the output, with the same totals. The current files contain none of these errors.

  | Bad input | Where I tried it |
  |---|---|
  | Misspelled activity | J01 |
  | Source row that doesn't exist (99999) | J01 |
  | Principal and interest labels swapped | J04.2 and J04.3 |
  | Invented label, marked `(added)` | J01, J03.1 and J04.2 |

  - The first contradicts the page, which says that the script stops if an added row uses a name that the City doesn't use in 2026 and that isn't marked. The second breaks the rule that every row must trace to its source.
  - A status of "approved by nobody" also passes, because the script checks only that the status starts with "approved". The output doesn't change.
  - *Suggested fix:* check the activity name, require the source row to be blank on lines that have no source, and list the approved `(added)` labels with the expected totals.

  **4. After the follow-ups:** the page ("Who has checked it") and `CLAUDE.md` (Status) still say that these changes haven't been reviewed. As the Report says, `data/products/` still shows cbrief-004's figures, and `scripts/export_products.py` stops without writing anything.

- **Questions for Henrik:**
  1. **Payments in lieu of taxes, $17.5M:** move them to Direct service costs, next to realty taxes? *Recommendation:* yes. Both are taxes on property that the City uses, and nobody receives a grant. It needs a new group rule and new expected totals. Direct service costs would rise by $17.5M, Grants and transfers would fall by the same amount, and total expenses wouldn't change.
  2. **Shelter and housing per diems, $234.8M:** leave them in Outsourcing? *Recommendation:* yes, and say so on the page. They look like payments to operators for each person housed, which makes them like child care. But the label doesn't say who is paid, so list them as a judgement. The other choice is Grants and transfers, on the view that the money supports people directly.
  3. **How to make the fixes?** *Recommendation:* one short brief with your answers to questions 1 and 2, the page additions and the script checks. Run it before updating the formatted spreadsheet, so that the spreadsheet is rebuilt only once.
