---
title: The audit's fixes, in all eight years, published once
status: running (stop 1 passed 2026-12-29; stages 1 to 5 done, on the branch; stop 2 is next)
written: 2026-12-28
written_at: 3ac662c
depends_on: pbrief-021 (every outcome approved by Henrik 2026-12-28)
---

# cbrief-072: The audit's fixes, in all eight years, published once

## Brief

**Goal:** every finding of [pbrief-021](pbrief-021-audit-of-the-work-so-far.md) with the outcome "fix" or "disclose" in [findings.md](findings.md) is done. The mappings, `output/`, staffing, spreadsheets, pages, dashboard and front page all agree, and each is published once.

**Approval:** Henrik approved all the outcomes on 2026-12-28. The reasons and the three rules (reserve, purpose, source) are in [the judgements file](../notes/2026-12-28-judgements-for-henrik.md). *Not approved yet:* the exact mapping lines, the new public wording, and publishing. Those are the two stops below.

**This changes published figures.** The operating surplus rises in every year, by 0.5% (2019) to 4.4% (2026).

### The stages

| Stage | What | Ends with |
|---|---|---|
| 1 | Proposed mappings and draft wording | **Stop 1:** Henrik approves the mappings and the wording |
| 2 | Mappings, `output/`, staffing, scripts, skill | All checks pass |
| 3 | Spreadsheets and pages | Eight drafts and eight pages agree |
| 4 | Notes, the all-years table, dashboard, front page | A build that isn't deployed |
| 5 | Review by a fresh session | **Stop 2:** Henrik approves publishing |

Each stage can be a session of its own, and adds its own Report. A stage starts only when the one before it is committed.

### Before starting

- **Workboxes has priority on this machine.** Its browser soak runs until at least 07:00 on Tuesday, December 29. Ask its planner before any build, LibreOffice run, test suite or browser.
- **Opus only.**
- **Work on a branch, `cbrief-072`, in a git worktree of its own.** Others read `output/` from `main` every day, so new figures must not reach `main` before the pages that explain them. The PDFs and `.venv` aren't in git: link to them from the worktree, and check with `git status` that the links aren't added. Don't push the branch.
- **Published `.ods` files never change.** New revisions get new files.

### Stage 1: proposed mappings and wording

Write the mapping changes as `.proposed.csv` files beside the approved ones, as in [cbrief-031](cbrief-031-update-mappings-output.md). Nothing in `output/` changes in this stage.

**The rules that change**

| Finding | Years | Now | Proposed |
|---|---|---|---|
| J-04 | All | C04 takes the special levies to "Contributions to reserves" | New rule C36, before C04: "To capital". Rows 15967, 5134, 4991, 5200, 5802, 5229, 7090, 6090 (2019 to 2026) |
| J-09 | 2019–2021 | C04 takes the Toronto Water and Solid Waste rows too | New rule C37, before C04: "To capital". Rows 18635 and 18302 (2019), 15976 and 12853 (2020), 15428 and 10932 (2021). The other, smaller contributions of the two programs stay in C04, as they do from 2022 on |
| J-10 | 2024–2026 | C03: "Contributions to reserves" | C03: "To capital". Rows 109, 114, 105 |
| J-13 | All | C01 takes Toronto Building's draws to "Contributions from reserves" | New rule C41, before C01: revenue. New group rule R25: "User fees and licences". Six rows a year, listed below |
| J-06 | 2020 | C20 and E15 take row 10217 off grants | New rule C38, before C20: revenue. New group rule R23: "Provincial support". E15 goes |
| J-19 | 2025, 2026 | D02 and E08: grants | New rule C39, before D02: transfer, a new line, "Investments". Rows 7067 and 6069 |
| B-02 | 2025 | C21 and R21 mean something else than in 2024 | New numbers in 2025: C40 and R24. (R21 has the same fault as C21, and isn't in the finding) |
| B-01 | 2019–2024 | Reasons in C12 and D01 say that rows stay in revenue | Correct the sentences. No figure changes |

Change the expected rows and dollars of every rule that loses or gains rows, and both expected files for each year. Check that no number from C36 to C41, or R23 to R25, is already used.

**What stays as it is,** under the reserve rule: the gas tax (C33, J05 and R08), and development charges and Planning Act money (C17, C19, R16 and R20).

**Toronto Building's rows** (J-13), all in the category `Contribution From Reserves/Reserve Funds`:

| Year | Rows | Total |
|---|---|---:|
| 2019 | 7856, 7949, 8033, 8121, 8213, 8302 | −7,640,117.01 |
| 2020 | 13335, 13410, 13481, 13557, 13635, 13711 | −10,105,364.90 |
| 2021 | 12878, 12953, 13024, 13100, 13178, 13254 | −10,267,683.52 |
| 2022 | 19280, 19288, 19296, 19304, 19312, 19320 | −15,326,922.51 |
| 2023 | 14887, 14895, 14903, 14911, 14919, 14927 | −19,542,891.57 |
| 2024 | 12770, 12846, 12919, 12995, 13073, 13149 | −29,504,742.42 |
| 2025 | 14021, 14103, 14183, 14265, 14349, 14431 | −23,248,748.60 |
| 2026 | 12191, 12272, 12350, 12431, 12514, 12595 | −29,421,879.94 |

The judgements file says how well these match the City's permit fee fund, year by year. Try to match 2025 and 2026 as well.

**Try to match the other obligatory funds to rows:** the community services funds and the third-party agreements (2024 forecast, PDF pp. 8 and 9; 2025 budget book, PDF pp. 57 to 61). For each, check whether the budget has already counted the money as revenue. Propose a rule only where a City document ties a fund to a row. Henrik decides at stop 1. List the rest on the pages.

**What each year should come to,** in millions of dollars. The planner worked these out by moving rows of today's `output/`. Work them out again from `working/` and the proposed rules, and stop if they differ.

| | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Revenues, now | 12,139.0 | 12,410.0 | 13,104.5 | 13,908.4 | 14,976.0 | 15,392.7 | 16,938.8 | 16,945.3 |
| **Revenues, new** | 12,146.6 | 12,498.2 | 13,114.8 | 13,923.7 | 14,995.6 | 15,422.2 | 16,962.0 | 16,974.7 |
| Expenses, now | 10,447.1 | 10,588.8 | 11,151.1 | 11,900.8 | 12,852.8 | 13,753.8 | 15,121.6 | 15,696.2 |
| **Expenses, new** | 10,447.1 | 10,666.8 | 11,151.1 | 11,900.8 | 12,852.8 | 13,753.8 | 15,096.6 | 15,671.2 |
| Surplus, now | 1,691.9 | 1,821.3 | 1,953.5 | 2,007.6 | 2,123.2 | 1,638.9 | 1,817.2 | 1,249.1 |
| **Surplus, new** | 1,699.5 | 1,831.4 | 1,963.7 | 2,022.9 | 2,142.8 | 1,668.4 | 1,865.5 | 1,303.5 |
| Contributions to reserves, new | 402.2 | 420.0 | 423.9 | 445.5 | 525.3 | 505.5 | 696.8 | 598.6 |
| Contributions from reserves, new | −396.4 | −381.8 | −370.8 | −438.4 | −532.4 | −1,072.4 | −1,231.5 | −1,647.1 |
| Net reserves, now | 970.3 | 1,100.3 | 1,188.4 | 225.4 | 265.8 | 45.4 | 147.5 | −462.2 |
| **Net reserves, new** | 5.8 | 38.2 | 53.0 | 7.1 | −7.2 | −566.9 | −534.7 | −1,048.5 |
| To capital, new | 1,330.4 | 1,426.5 | 1,484.8 | 1,577.6 | 1,658.3 | 1,709.5 | 1,823.1 | 1,736.6 |
| Investments, new | | | | | | | 25.0 | 25.0 |

**Net reserves falls in every year.** It is close to zero from 2019 to 2023, and well below zero from 2024 to 2026. Today it's negative only in 2026. A reader could take that to mean that the City's reserves are shrinking by that amount, and the statement can't show that:
- "To capital" now includes money that is put into reserve funds for capital, such as the special levies.
- Some draws come from money that never passed through the operating budget on its way in, such as the third-party funds that we can't match to rows.

The pages, spreadsheets and dashboard must say this wherever they show the line.

**The other mapping files that Henrik sees at stop 1,** also as `.proposed.csv`: the property tax page's parts, the staff estimates (C-01, C-02), the staffing categories (D-01), and the staff names and judgements with their reasons (D-05). Stage 2 says what goes in each.

**Draft wording for Henrik,** in one file, `notes/cbrief-072-wording.md`, with the old words beside the new:
- the paragraph on the reserve rule, for all eight pages. The points to cover are in the judgements file, under "The reserve rule". Give the test in plain words, and list what it leaves open: the community services and third-party funds, Development Application Review, and Shelter's draw in 2026
- a line on the gas tax: it is the provincial one, the City's books count it both ways, and no row names the federal one
- the notes on the lines "Net reserves", "Contributions from reserves", "To capital" and "Investments"
- the "Changes since" list for each year
- every new or changed note in `trend-notes.csv`, and in the dashboard's About
- the new sentences for A-02, A-03, J-11, B-03, B-04, B-05, B-06, B-07, B-08, B-09, C-03, C-04, C-05 and C-06

**Questions for Henrik at stop 1,** with the planner's recommendations:
1. **The $1.0 million a year for the childcare capital reserve fund, 2019 to 2023** (C03 in those years). The budget books count it in capital from current, so the purpose rule points to capital. *Recommended:* move it too, so that C03 means the same in all eight years. The surplus doesn't change. Contributions to reserves and net reserves would each be $1.0 million lower than in the table above, and To capital $1.0 million higher.
2. **The name of the new line.** *Recommended:* "Investments", with a note that it's probably for Toronto Hydro. The money does leave the City, but it buys a share of a company, as debt principal repays a loan. Both are listed with the transfers.
3. **The part of Toronto Building's rows that isn't permit fees.** In 2024, $0.7 million of the $29.5 million comes from Development Application Review, which stays a transfer under the rule. The rows don't show which part. In 2023 the same amount is unexplained. *Recommended:* count the six rows whole, and say so on the pages.
4. **The property tax page's part for the $25.0 million.** It's in "Other costs" today. *Recommended:* "Set aside for other capital", renamed "Set aside for other capital and investments".

### Stage 2: mappings, output, staffing, scripts, skill

1. **Mappings.** Put the approved files in place and delete the `.proposed.csv` files. The status uses the form that `normalize_year.py` accepts.
2. **A-01:** quote the status in `codes.categories.csv` and `codes.sub-categories.csv`.
3. **`support-parts.csv`:** the special levies rule (P32) and the capital from current rule read "Contributions to reserves", and must read "To capital". Add the investment. Toronto Building's draws move from "drawn" to the program's own revenue ("costs"), so check that they do, and that what the program takes from property tax is unchanged. No row may match two parts.
4. **D-04:** `normalize_year.py` stops at a `match_` column that it doesn't use.
5. **Rebuild** `output/` for all eight years.
6. **C-01:** in `mappings/staff-positions.estimates.csv`, use the budget book's Wheel-Trans counts for 2020 to 2026: 623.0, 591.0, 592.0, 611.0, 613.2, 617 and 675.0 (PDF pp. 108, 107, 105, 105, 110, 109 and 268). The conventional service gets the rest of the TTC's operating total. Both stay marked as estimates. `export_staffing.py` gives both programs the pair's average pay (`pair_pay`, `TTC_NOTE`, `TTC`), so that has to change too.
7. **C-02:** correct the reason for the 2019 and 2020 corporate counts. In 2019 the 407 are 394 for parking tags and 13 for the Chief Transformation Office (2019.EX2.5, PDF p. 26). In 2020, 3 are unexplained.
8. **D-01:** a mapping file, by year, says which of the City's categories are pay, recoveries from capital, and support. The script stops at a category that isn't listed, and when a listed one is missing.
9. **D-03, D-06, D-07:** check that both staffing files are approved; compare years as text; stop when a year is missing from `output/staffing.csv`.
10. **D-05:** move the names in `SAME`, and the judgements beside them, from `export_staff_positions.py` to a mapping file with a reason and source for each. The reasons are new, so Henrik approves them at stop 1.
11. **The skill** (`prepare-budget-year`): the reserve rule (lines 156 to 158), which now asks whether the fund is obligatory and whether the budget has already counted the money; capital money by its purpose, not its label; what a negative "Net reserves" does and doesn't mean (line 313); and D-08. Look also at line 193 on reserve movements.
12. **`notes/known-data-problems.md`:** A-03, and what the reserve rule changes.

**Checks**
- Every year matches the table above, with question 1's change if approved.
- The row count of every `normalized-budget.csv` is the same as before, and each balance is unchanged to the cent.
- **Every program's "Taxes and general revenue" is unchanged to the cent, in every year.** The fixes move money between lines, never between programs.
- List every row whose type, line, group or rule changed. Each belongs to a finding in the table of rules.
- Staffing: only the two TTC programs change, and the TTC as a whole doesn't.
- Break tests on a copy: a renamed category, a "proposed" status, a missing year and an unknown `match_` column must each stop the script.

### Stage 3: spreadsheets and pages

**Spreadsheets.** Draft 2026 as revision 5, and 2019 to 2025 as revision 4.
- Add the notice that our own work is under **CC BY 4.0**. Only the City's licence notice is there now.
- In `product_notes.py`, correct every note on the gas tax, development charges, Planning Act money, special levies, capital from current, Toronto Water, Solid Waste and the $25.0 million. The notes on the gas tax, development charges and Planning Act money need the reserve rule as their reason. Add one for Toronto Building.
- The Changes sheet lists each change with its amount. The surplus moves this time, so say so first.
- A-03 (2019) and B-03 (2026).

**Pages.** All eight in `docs/`.
- Use the wording approved at stop 1. Part C of the audit has the list of sentences that the decisions make untrue (pbrief-021, part C, item 4). What it says about J-13 applies as written.
- Work out every total, share and what-if again. C-06's dividend what-if goes on the 2023 to 2026 pages, with the new surplus.
- Add a what-if on every page: what the surplus would be if every draw from reserves were a transfer. That takes off the gas tax, development charges and Planning Act money (137.6, 131.2, 145.7, 158.9, 174.1, 167.8, 140.0 and 146.6 million, 2019 to 2026) and Toronto Building's draws.
- Remove the sentences saying that nobody has reviewed the corrections of December 20. Part C reviewed them.
- B-04, B-07, C-04 and C-05.

**Checks**
- `check_page.py` finds no failure in any year.
- A search for each old total finds it only where the page quotes it as the old one.
- Each page's "Changes since" list agrees with its spreadsheet's Changes sheet.
- Every file in `revisions.csv` still matches its checksum.

### Stage 4: notes, all-years table, dashboard, front page

1. **Trend notes:** the ones that the decisions make untrue (pbrief-021, part C, item 3), and B-05, B-06, B-08, B-09 and C-03.
   - For B-05, first work out which programs are affected. The new note goes on those only.
   - For B-06, check the restated totals for 2020 to 2024 again before quoting any.
2. **All-years table and guide:** the guide gives the 2026 surplus, which changes. Look for other examples with old figures. What it says about the gas tax stays right. Add B-06's line.
3. **`allmoney.ts`:** "Investments" needs a place. Development charges stay a special case of revenue there (`DEVELOPMENT`, `kindOf`). Check that Toronto Building's draws land in its own revenue.
4. **The rest of the dashboard:** A-02, and every part of About that describes the surplus, reserves or gas tax. Check that saved links still open, and add to `link-renames.json` if a label went away.
5. **D-02:** the amounts in About, beside the front page's chart and in `support.ts` are calculated, or the build checks them.
6. **The checking tools:** `check_all_money.mjs` compares with fixed files in `notes/`, which will rightly fail. Replace those files from `output/`, never from the dashboard's own results.
7. **Front page:** redraw the chart. Its text says that the surplus pays for "money set aside in reserves". That needs new words.
8. **Version 1.9.0.** Build it, and don't deploy it.

**Checks:** the four `check_*.mjs` tools pass. The property tax page's total is the same as before in every year. Desktop and phone layouts are looked at in a browser, with Workboxes' OK.

### Stage 5: review

A fresh session, which did none of the stages, uses the City's files, the approved mappings, `output/`, the drafts, the pages and this brief.
- Recompute every year's statement, and every rule's rows and dollars, with its own code.
- Go through `findings.md` row by row, and say for each whether the fix is there. Look for the same fault in the other years.
- Read the new wording in full for 2019 and 2026, and sample the rest.
- Compare the spreadsheets, pages, dashboard and front page with each other.
- Review the second principle and the parking tag sections of the 2025 and 2026 pages. They still say "Not reviewed yet".

### Publishing, after stop 2

The planner does this, in one go: merge the branch, upload the eight spreadsheets and list them with `--published`, update the links and the "Who has checked it" sections, write the `CHANGELOG.md` entry with the surplus before and after, change the front page's date, and deploy. The planner also proposes to Henrik the changes that `CLAUDE.md` needs, such as the revision numbers and the terms.

### Where each finding goes

| Stage | Findings |
|---|---|
| 2 | J-04, J-06, J-09, J-10, J-13, J-19, A-01, B-01, B-02, C-01, C-02, D-01, D-03, D-04, D-05, D-06, D-07, D-08 |
| 3 | J-11, A-03, B-03, B-04, B-07, C-04, C-05, C-06 |
| 4 | A-02, B-05, B-06, B-08, B-09, C-03, D-02 |
| None | J-12: accepted, and nothing changes |

**Out of scope:** part E of the audit; other contributions to reserves that may be for capital, such as vehicle reserves; new trend features; anything under `data/` except new files in `data/products/` and `data/summaries/` that a script writes.

**Done when:** the review finds nothing that stops publishing, every row in `findings.md` with stage 2, 3 or 4 above is `done` with its checker named, and Henrik has approved publishing.

## Report

### Stage 1: proposed mappings and wording (2026-12-28)

Run on Claude Opus 5.6 (`claude-opus-5-6`), as a subagent of the planner session, on the branch `cbrief-072`. One hour of work, up to the writing of this section: 109 responses, 177,000 tokens written, 1.5 million added to the cache and 11.4 million read from it.

**Nothing is approved, and nothing that readers use has changed.** Only new files were added: the proposals (commit bd31779), the wording file, and this section.

**What Henrik reads**

- [notes/cbrief-072-wording.md](../notes/cbrief-072-wording.md): old words beside new
- `mappings/{year}.classification.proposed.csv` and `.groups.proposed.csv`, for the eight years. Lines with the status `proposed, cbrief-072 (not approved)` are new or changed. The others are copies of the approved lines.
- `mappings/{year}.expected-totals.proposed.csv` and `.expected-classification.proposed.csv`: the rows and dollars to expect
- `mappings/support-parts.proposed.csv`: the property tax page's parts
- `mappings/staff-positions.estimates.proposed.csv`: the TTC's Wheel-Trans counts, and corrected reasons for the 2019 and 2020 corporate counts
- `mappings/staffing-categories.proposed.csv` and `mappings/staff-positions.names.proposed.csv`: judgements that are in code today. They don't change a figure.
- `mappings/cbrief-072.optional-draws.proposed.csv`: draws that match a row, for question 6. They aren't in any total here.

**All eight years match the brief's table,** on revenues, expenses, surplus, reserves, to capital and investments. `normalize_year.py` ran on a scratch copy of the project with the proposed files, starting from `working/`, and finished in every year without a failed check. The number of rows, their amounts, each program's net and each year's balance are the same as today. The only rows that moved:

| Rows | Years | From | To |
|---|---|---|---|
| Toronto Building, six a year | all | Contributions from reserves | User fees and licences (C41, R25) |
| Special levies, one a year | all | Contributions to reserves | To capital (C36) |
| Toronto Water and Solid Waste, one each | 2019–2021 | Contributions to reserves | To capital (C37, C42) |
| Capital from current, one a year | 2024–2026 | Contributions to reserves | To capital (C03) |
| Shelter's row 10217 | 2020 | Recovery in expenses | Provincial support (C38, R23) |
| The $25.0 million | 2025, 2026 | Grants and transfers | Investments (C39) |
| Row 7082 | 2025 | C21, R21 | C40, R24: new numbers only |

**Other checks**

- The quotes and figures cited in the rules, the optional draws and the wording were looked up on their PDF pages by script. No cited quote is left that failed.
- The property tax page's script passes with the proposed parts. Property tax and special levies are the same in every year.
- The staffing script, with the proposed estimates, changes only TTC Conventional and Wheel-Trans in 2020 to 2026, and one note in 2019 and 2020. The TTC's total stays the same.
- With the names in a file instead of code, the staff tables for all eight years are identical, byte for byte.

**Not checked:** nothing was opened in a browser or LibreOffice. The links inside the new wording point to headings that stage 3 will add. One claim in it, that the 2026 book lists an item under "Dividend Income" (PDF p. 265), was read as text only: stage 3 should look at the page.

#### Matching the other obligatory funds to rows

**Toronto Building.** For 2020 to 2022, the six rows equal the draw from the Building Code Act fund to the nearest thousand. For 2023 they are $0.7 million more. For 2024 they equal that draw plus $0.7 million from Development Application Review. For 2019 the forecast has $10.4 million and the rows have $7.6 million, and we can't explain it.
- **2025: no match.** The book has $22.3 million for all programs together (PDF p. 58), and the six rows have $23.2 million. So at least $0.9 million comes from somewhere else.
- **2026: no match.** The book gives only the fund's net change, −$32.1 million (PDF p. 291).

**Other funds.** Each amount in the reserve forecasts was compared with the program's rows. These are the same:

| Fund | Program | Years | A year |
|---|---|---|---:|
| Ontario Cannabis Legalization (third party) | Municipal Licensing & Standards | 2020–2024 | $1.1M–$1.3M |
| Gardiner West Public Realm (third party) | City Planning | 2019–2023 | $0.8M–$1.4M |
| National Child Benefit Support (community services) | Social Development, Finance & Administration | 2021–2023 | $0.4M–$0.5M |
| Social Housing Federal (community services) | Housing Secretariat | 2023 | $3.3M |
| Section 37 and Community Benefits (Planning Act) | Yonge-Dundas Square | 2024 | $0.2M |
| Contaminated Land (third party) | Transportation Services | 2019 | $0.3M |

- **The match is by amount and program only.** No row names its fund.
- **Double counting:** the forecasts show no operating money paid into these funds in those years. Only for cannabis (provincial) and Section 37 (developers) do we know where the money came from.
- **The check matters:** TO Live's Facility Fee fund also matches its rows (2021 to 2023), but the same budget pays the fee in, so it has already been counted. It stays a transfer.
- **Tried, without a match:** the draws for cannabis by Police and Legal Services, Conservation Management, Kids @ Computers, Toronto Employment & Social Services, the other Section 37 draws, and the draws by other programs from the Building Code Act fund. For 2025 and 2026 the City gives only totals for groups of funds.

#### Questions for Henrik

*From the brief*

1. **The $1.0 million a year for the childcare capital reserve fund, 2019 to 2023 (C03).** *Recommended: move it to capital.* The fund's name says capital. In 2020 to 2023 the books' "Capital from Current" line includes it. A 2024 list shows it beside the capital from current fund (2024 Appendix 3, PDF p. 1), which suggests that it has been inside that row since. This version was run too, and passes in all eight years.
2. **The name "Investments".** *Recommended: yes,* with a note that it's probably for Toronto Hydro.
3. **The part of Toronto Building's rows that isn't permit fees.** *Recommended: count the six rows whole, and say so.* The part is $0.7 million in 2023 and 2024, and at least $0.9 million in 2025. A small double count is also possible: about $2.0 million a year was budgeted to go into the fund (2019 program notes, PDF pp. 16 and 32).
4. **The property tax page's part for the $25.0 million.** *Recommended: "Set aside for other capital and investments".* The heading in "Where all the money goes" would become "To reserves, capital and investments".

*New*

5. **Two rules instead of C37.** A rule can name only one program and one row, so Toronto Water is C37 and Solid Waste is C42. *Recommended: yes.*
6. **Count the matched draws as revenue?** *Recommended: only cannabis (2020 to 2024) and Yonge-Dundas Square (2024),* because only for those does a document show where the money came from. Revenues and the surplus would rise by another $1.1 to $1.4 million a year in 2020 to 2024.
7. **Draws by other programs from the Building Code Act fund,** $0.4 to $2.9 million a year, 2019 to 2024. *Recommended: leave them as transfers, and list them,* because no row has their amounts.
8. **Wheel-Trans in 2024.** *Recommended: 616.2, not the brief's 613.2.* The book has 613.2 before new and enhanced services and 616.2 after (PDF p. 110). Only 616.2 adds up to the TTC's total in our staff table.
9. **Six pairs of staff names that no year uses.** *Recommended: leave them out.*
10. **Which programs get the note on internal charges in 2020 (B-05).** *Recommended: the 15 in the wording file, part 4.3.* The audit's list also has P13, which has no 2020 budget.
11. **The gas tax fund.** The City's list of obligatory funds doesn't name it, and its tables put it in a group of its own (2026 book, PDF p. 292). *Recommended: keep it as revenue, and say on the pages that calling it obligatory is our reading.*
12. **Shelter's $327.7 million in 2026.** The 2026 book lists "Provincial New Deal Reserve Funds" among the obligatory funds (PDF p. 79), which the judgements file didn't consider. *Recommended: keep it a transfer, as decided, and say what we can't rule out.* The row doesn't name its fund. All third-party funds together fall by $109.9 million, capital included, and the stabilization reserves by $336.0 million (PDF pp. 291 and 292). Those are net changes, so they make this source unlikely for the whole draw, but don't disprove it.

#### What was wrong in the brief and the notes

- **C-01:** the 2024 count (question 8). The audit has the same mistake.
- **C37** can't be one rule (question 5).
- **The judgements file:**
  - Item 14 doesn't mention the provincial New Deal funds (question 12).
  - Its reason for Development Application Review is that the forecast doesn't call the fund obligatory. The forecasts for 2022 to 2024 don't use that word for any fund. The decision can stand, but the reason proves little.
  - The 2020 book's label on PDF p. 106 is "Provincial Gas Tax", not "Provincial Revenue".
  - For 2019, the $1.0 million paid into the permit fund is the forecast's figure. The rows have $0.4 million.
- **B-03:** "about $29 million higher" at 45% is $30.5 million.
- **B-09:** the fall of $788.5 million in user fees is TTC Conventional alone. With Wheel-Trans it's $793.5 million. The fall for the whole City becomes $956.9 million.
- **More rules had outdated reasons than the audit lists,** and two sources cited the wrong page or both programs' pages for one program. They are corrected in the proposed files.

#### For the later stages

- **Stage 2**
  - If question 1 is approved, change C03 in 2019 to 2023 and its expected totals, and delete the childcare line from `support-parts`: a rule that matches no row stops the build.
  - The status needs one of the forms that `normalize_year.py` accepts. Some files have Windows line ends, which should stay: `2026.classification.csv`, `2026.journal-entries.csv`, `staff-positions.estimates.csv`, and the two in A-01.
  - With the estimates' new method name, `export_staffing.py` already gives each TTC program its own average pay. `TTC`, `TTC_NOTE` and `pair_pay` can go.
  - The nine additions by Council in 2023 (`DECIDED_2023`) can stay in code: they are quoted facts, not judgements.
- **Stages 3 and 4**
  - `scripts/product_notes.py` names old rules and lines: C21 and R21 in 2025 (now C40 and R24), E15 in 2020 (gone), and levies under "Contributions to reserves".
  - `ai-scripts/check_page.py` has its own rule for "To capital".
  - The dashboard's `allmoney.ts` has no entry for "Investments".
  - Saved links to the dashboard can hold names that change.

#### What the skill should learn

- **When a rule depends on what kind of fund it is, look for the City's own list,** and see whether the document uses the term at all. A document that never uses the word is not evidence that a fund lacks the status.
- **A matching amount doesn't settle whether to count it.** Ask first whether the same budget pays the money into the fund.
- **When a table gives a count before and after changes, take the one that adds up to the total you use elsewhere.**
- **After changing a rule, read the reasons of the other rules** for words that the change has made untrue.
- **Before planning one rule for several programs or rows, check what the script can match.**

### Stage 1 redone for the cash rule (2026-12-29)

Done by the planner session, on Claude Opus 5.6 (`claude-opus-5-6`), on the branch `cbrief-072`.

**This section replaces parts of the brief and of the report above.** On 2026-12-29 Henrik replaced the reserve rule with the [cash rule](../notes/2026-12-28-judgements-for-henrik.md#the-cash-rule): a draw from a reserve is a transfer, not revenue. The one exception is the provincial gas tax, labelled as our correction to the City's record. Henrik also answered stage 1's 12 questions, taking the recommendations. Question 6 no longer applies. Shelter's row 10217 (2020) stays provincial support, also as our correction.

**The proposals still wait for approval at stop 1.** Nothing that readers use has changed.

#### What replaces the brief's figures

Published figures → proposed ones, in $ millions:

| | Revenues | Expenses | Surplus | Net reserves | To capital |
|---|---:|---:|---:|---:|---:|
| 2019 | 12,139.0 → 12,092.9 | 10,447.1 | 1,691.9 → 1,645.9 | 970.3 → −48.9 | 1,331.4 |
| 2020 | 12,410.0 → 12,448.5 | 10,588.8 → 10,666.8 | 1,821.3 → 1,781.7 | 1,100.3 → −12.4 | 1,427.5 |
| 2021 | 13,104.5 → 13,050.4 | 11,151.1 | 1,953.5 → 1,899.4 | 1,188.4 → −12.3 | 1,485.8 |
| 2022 | 13,908.4 → 13,841.1 | 11,900.8 | 2,007.6 → 1,940.3 | 225.4 → −76.5 | 1,578.6 |
| 2023 | 14,976.0 → 14,893.5 | 12,852.8 | 2,123.2 → 2,040.7 | 265.8 → −110.2 | 1,659.3 |
| 2024 | 15,392.7 → 15,316.5 | 13,753.8 | 1,638.9 → 1,562.7 | 45.4 → −672.6 | 1,709.5 |
| 2025 | 16,938.8 → 16,890.3 | 15,121.6 → 15,096.6 | 1,817.2 → 1,793.8 | 147.5 → −606.4 | 1,823.1 |
| 2026 | 16,945.3 → 16,890.3 | 15,696.2 → 15,671.2 | 1,249.1 → 1,219.2 | −462.2 → −1,132.9 | 1,736.6 |

- **The surplus falls in every year,** by 1.3% (2025) to 4.6% (2024). The brief says that it rises. It falls by the development charges and Planning Act money, and the $25.0 million investment adds that much back in 2025 and 2026.
- **"To capital" is new only.** It gains the special levies, capital from current, the money from Toronto Water and Solid Waste (2019 to 2021), and the childcare capital reserve money (2019 to 2023).
- **2025 and 2026 have the same revenues by coincidence.** The lines in them differ.

#### What replaces the brief's instructions

- **J-12 is new:** development charges and Planning Act money become draws from reserves, in all eight years.
- **J-13 changes nothing:** Toronto Building's draws stay transfers. C41 and R25 are gone.
- **Wherever stages 2 to 4 follow the reserve rule, or mention obligatory funds or permit fees,** follow the cash rule and the wording file instead. In the `prepare-budget-year` skill, that is the rule at lines 156 to 158, 193 and 313.
- **`cbrief-072.optional-draws.proposed.csv` is deleted.**
- **New proposals:** `mappings/{year}.journal-entries.proposed.csv`, 2020 to 2026. Only the reason on J05's line 2 changes.

#### Checks

- **All eight years:** `normalize_year.py` ran on a scratch copy with the new proposals, starting from `working/`, without a failed check.
- **The surplus, to the cent:** the published surplus, less development charges and Planning Act money, plus $25.0 million in 2025 and 2026.
- **Row by row, against today's `output/`:** the same number of rows, and no amount changed. Only the rows named above moved. Every year balances to zero.
- **The property tax page's script** passes with the proposed parts. Property tax and the special levies are the same.
- **The wording file's "what if" figures** were worked out again from the scratch output.
- **Not checked:** nothing was opened in a browser or LibreOffice. No separate session has read the new wording.

#### Corrected in this redo

- **Row 10217's evidence.** The first draft said that the $38.1 million in the budget notes is part of the row. It's the increase over what the program expected to receive in 2019 ($44.0 million). The 2020 page's new words say so.

#### For the later stages

- **`scripts/product_notes.py`** names C17, C19, R16 and R20, and says in many places, for several years, that development charges or Planning Act money count as revenue. Search it for both terms.
- **The dashboard's `allmoney.ts`** treats development charges as a special case (`DEVELOPMENT`, `kindOf`).
- **New spreadsheets:** revision 5 for 2026, and revision 4 for 2019 to 2025.

### Stop 1 (2026-12-29)

Henrik approved the proposed mappings and the wording file, and the start of stage 2.

### Stage 2: mappings, output, staffing, scripts, skills (2026-12-29)

Done by the planner session, on Claude Opus 5.6 (`claude-opus-5-6`), on the branch `cbrief-072`. The branch isn't pushed, and nothing that readers use has changed.

#### What was done

- **Mappings.** The 43 proposed files replaced the current ones or became new files, and the `.proposed.csv` files are deleted. Two files are new: `staff-positions.names.csv` (D-05) and `staffing-categories.csv` (D-01).
- **Status wording.** `support-parts.csv` and the three staff files now read `approved (Henrik, 2026-12-29: cbrief-072)`. "Proposed by cbrief-072" didn't work there: `export_support.py` counts any status with the word "proposed" as waiting for Henrik.
- **A-01.** The status is quoted in 23 rows of `codes.categories.csv` and 85 of `codes.sub-categories.csv`.
- **`output/`** is rebuilt for all eight years, and so is `output/staffing.csv`.
- **`normalize_year.py`** stops at a `match_` column that it doesn't use, and at a missing one, before it writes anything (D-04).
- **`export_staffing.py`** reads the categories from the mapping file, stops at an unlisted or missing category and at an unapproved row, and keeps `produced_on` when nothing has changed (C-01, C-02, D-01, D-03, D-06).
- **`export_dashboard.py`** stops when a year is missing from `staffing.csv` (D-07).
- **`export_staff_positions.py`** reads its name pairs from the mapping file (D-05).
- **`prepare-budget-year`** has the cash rule, money for capital by its purpose, what a negative "Net reserves" means, stage 1's lessons and the right status. It points to the mapping files for the debt ratios and the levies (D-08).
- **`prepare-staff-positions`** has the two new mapping files and the new method for the TTC.
- **`notes/known-data-problems.md`** has a section on Toronto Community Housing's subsidy, 2019 to 2023 (A-03), and the cash rule.
- **`CLAUDE.md`** describes the two new files, and has a line on the subsidy and one on the cash rule. Henrik hasn't seen those lines yet.

#### Checks

- **Every year matches the figures in the section above.** The surplus was checked to the cent.
- **Rows:** the same number as before in every year (19,434; 17,788; 17,133; 19,724; 20,137; 18,595; 20,562; 18,044). Each balance is the same to the cent. No column changed except the type, line, group, rule, flag, reason and date columns.
- **"Taxes and general revenue"** is the same to the cent for every program in every year.
- **Every row that changed belongs to a finding:**

| Rule | Finding | Rows | Amount ($ millions) | Now |
|---|---|---|---|---|
| C03 | J-10 | 1 a year | 1.0 (each of 2019 to 2023), 287.0, 281.0, 156.9 | To capital |
| C17 | J-12 | 9, 9, 5, 5, 7, 6, 8, 7 | 45.6, 38.4, 52.0, 65.7, 80.3, 73.9, 47.9, 53.7 | Contributions from reserves |
| C19 | J-12 | 9, 13, 9, 13, 14, 14, 19, 13 | 0.5, 1.1, 2.1, 1.6, 2.2, 2.2, 0.5, 1.3 | Contributions from reserves |
| C36 | J-04 | 1 a year | 84.6 to 458.8 | To capital |
| C37 | J-09 | 1 a year, 2019 to 2021 | 867.5, 921.2, 946.5 | To capital |
| C42 | J-09 | 1 a year, 2019 to 2021 | 20.0, 18.8, 17.1 | To capital |
| C38 | J-06 | 1, in 2020 | 78.1 | Provincial support |
| C39 | J-19 | 1 a year, 2025 and 2026 | 25.0 | Investments |
| C40 | B-02 | 1, in 2025 | 34.0 | The same group |

- **Staffing:** only the TTC's two programs have new figures. The TTC's total positions, pay and support are the same in every year. Wheel-Trans has 623, 591, 592, 611, 616.2, 617 and 675 positions from 2020 to 2026. Corporate accounts have a corrected note in 2019 and 2020.
- **All eight staff tables** came out identical with the names in the mapping file.
- **Break tests,** on copies. Each stopped with nothing written: a renamed category; a "proposed" status in each of five files; an unknown `match_` column in the classification rules and in the groups; a missing year for the dashboard.
- **The property tax page's script and `check_organization.py`** pass. Property tax and the special levies are unchanged, and nothing is marked as waiting for Henrik.
- **Not checked:** the skills haven't been run on a year. No separate session has read the changes.

#### For the later stages

- **Stage 3:** `product_notes.py` names C17, C19, C21, R16, R20, R21 and E15. It also needs the 2025 change from C21 to C40.
- **Stage 4:**
  - `web/dashboard/src/staffing.ts`, line 79, has a label for `TTC split by pay`, and needs one for `budget book's Wheel-Trans count`.
  - `allmoney.ts` needs the "Investments" line.
  - `ai-scripts/check_page.py` has a "To capital" rule of its own.
  - Saved dashboard links can hold names that change (`link-renames.json`).
  - Run `export_support.py` again after the last commit to its mapping files, so that the date it shows is right.

### Stage 3: spreadsheets and pages (2026-12-29)

Henrik approved the two new lines in `CLAUDE.md` (the subsidy and the cash rule), and the start of this stage. So "Henrik hasn't seen those lines yet", in stage 2 above, is out of date.

#### The pages: done

- **All eight pages** in `docs/` have the new figures and the approved words. `check_page.py` finds no failure in any of them.
- **Placeholders to fill in when publishing:** `{date}`, `{sheet-YEAR-rN}` and `{ods-YEAR-rN}`.
- **New words that weren't in the wording file,** for Henrik to see at stop 2:
  - The explanation of what development charges pay for, on every page. Henrik asked for it (2026-12-29).
  - 2025 and 2026: the first principle now has two exceptions, debt and investments.
  - 2025 and 2026: in the table of open items, lines for the $25.0 million and for the dividend.
- **The source of the $7.4 million** on the 2020 page is corrected: see the top of the wording file.
- **"Dividend Income", $25.0 million:** confirmed by looking at the page images (2026 book, PDF p. 265; 2025 book, PDF p. 105).

#### The spreadsheets: eight drafts built

- **The words** in `scripts/product_notes.py` are written for all eight years: 2026 revision 5, and revision 4 of 2019 to 2025. They pass the script's own checks, and every figure in them fills in from `output/`.
- **Compared with the pages:** the lists of changes give the same amounts in the four years read side by side (2026, 2025, 2020 and 2019).
- **Changed in `scripts/export_products.py`:** the licence for our own work, the note on Net reserves, a minus sign before the dollar sign, no empty line where 2026 has no footnote, and "investments" in the note on rows without a group.
- **Toronto Building has no note.** The Brief asks for one, but its draws are now ordinary transfers (J-13), so there is nothing to explain.
- **Published files:** all 25 in `revisions.csv` match their checksums.
- **For Henrik to see at stop 2:** the words that weren't in the wording file, which are the lists of changes, the steps, the new rules (childcare, Toronto Water, Solid Waste and social housing repairs), and the open items on the dividend and the largest draws.
- **The drafts** were built on 2026-12-29 from 07:32 to 07:44, one at a time. In each, the script found that every row and total matches `output/`.

  | Year | Revision | sha256 |
  |---|---|---|
  | 2026 | 5 | `a201307bdd70f36ba7a15a833dacb820179c4e3525e2f810309fdd63683216fc` |
  | 2025 | 4 | `81b1ffe19596278560437fc0f10a532e67840320c090cd6a7274090d8659c697` |
  | 2024 | 4 | `c5a1a45e3ea39e0e951f9164b62e5f1142cbdbc0b4c40e6d7060720dfbee3eea` |
  | 2023 | 4 | `696d011cbda17776d9168ce2840ef4b69adcb14b6212546db0e0290f4959cd7d` |
  | 2022 | 4 | `48dc32b9457735360f16dad333c41055935688f6b9bbd8b5b2ab10f59f6110d7` |
  | 2021 | 4 | `54ea568ec0a441e5f70e2851cc87e0e15ae0b62271cb9d8e2a4dbb24072c8029` |
  | 2020 | 4 | `2dbf54c837e65ecb26625cbaa6ed0b68f19f300e5e1b5a91ace38fab070a4ccd` |
  | 2019 | 4 | `2278f17fc9977493dbaf2bde054afc3104c033b8e74edd52d1475f527aa37429` |

- **Checked in the built files,** with a reader of its own: no formula errors and no unfilled placeholders. Every line of each year's `statement.csv` is on the Statement sheet. The number of blue figures agrees with the note under them. In 2021 to 2024, every amount in the list of changes is also on that year's page.
- **Not checked** at this stage: how the files look when opened (two were looked at later, in stage 4). The published files still match their checksums (25).
- **They are drafts.** If the review changes a mapping, a figure or the words, the year has to be built again.

#### The dashboard's About: "Weak points and issues"

Henrik decided on 2026-12-29 that this section is enough, so there is no separate page on issues. It is stage 4 work, drafted early in `web/dashboard/src/about.md`: the purpose at the top, then "Issues in the City's files" and "Limits of our own work". New points: transfers listed as expenses, and draws from reserves listed as revenue. Henrik read the words and approved them (2026-12-29). The build now checks its amounts (see stage 4).

#### The dashboard: "Net cost" becomes "Net operating"

Henrik decided this on 2026-12-29, from the Trend chart of Toronto Water, where money coming in was below zero. It is stage 4 work, done early:

- **The measure is now revenues less expenses,** so a program that brings in more than it costs is above zero. Its breakdown shows revenues as positive and expenses as negative.
- **Changed:** `rowValue` in `model.ts`, the names and notes in `App.tsx`, `Trend.tsx` and `about.md`, comments in `Metrics.tsx` and `Panel.tsx`, and the sign in `check_trend.mjs`.
- **Most programs are now below zero,** because taxes pay for them. The dashboard hides percentage changes from negative amounts, so it won't show them for those programs under this measure. Before, that was so for the few programs that bring in more than they cost.
- **Saved links still work** (`net` in the address hasn't changed), but show the figure with the other sign. `CHANGELOG.md` needs a line on this.
- **Two trend notes said "net cost":** `shelter-federal-support-2025` and `court-fines-2025`. Henrik approved new words on 2026-12-29, and they are in.
- **Checked:** the types only. `check_trend.mjs` waits for the dashboard's new data files, in stage 4.

### Stage 4: notes, all-years table, dashboard, front page (2026-12-29, done)

Started before stage 3's drafts were built, because those waited for Workboxes' browser run.

#### Done

- **The dashboard's code:** "Investments" is a kind of transfer in `allmoney.ts`. The rule that treated development charges as revenue is gone, because no row needs it now. `staffing.ts` has words for the Wheel-Trans count.
- **"To reserves, capital and investments"** is the new name of that part of the two money bars, as approved.
- **About:** the rest of the approved words are in.
- **Trend notes:** 48, up from 43. Two are gone (`water-waste-capital-2022` and `capital-from-current-2024`), seven are new and five are changed. The source column no longer has our internal finding numbers. The end of `shelter-support-2026` is corrected: the approved words said that the program's costs rise in 2026, but they fall, from $832.1 million to $726.7 million. Henrik approved the new ending on 2026-12-29.
- **The all-years guide** has the approved words. Its table of revisions, and the zip, come from the published list, so they are done when publishing.
- **The front page** has the new words, figures and chart. Its "Last updated" line changes on the day it's deployed.
- **Version 1.9.0** of the dashboard.
- **D-02:** the new `scripts/check_about.py` checks every amount and percentage in `about.md`: 57 against our data, and 9 that come from documents, listed with their sources. `export_dashboard.py` runs it first, so an old figure stops the build. The amounts in the front page's words are now calculated by `export_chart.py`. The page came out identical.
- **`check_all_money.mjs`, check 5,** compared the bars with the approved mock-up, whose figures are from before the corrections. It now works out every sum and part a second time from `output/`, by its own code, and compares the whole City with the statements. It passed: 1,778 selections and 64,158 figures, with a largest difference of 0.0003 cents. A break test shows that it catches a wrong mapping: with "Investments" counted as "To capital" in a copy of the code, it failed with 40 differences, the first being the $25.0 million in 2025. The other checks still passed.

- **The dashboard's data files** are rebuilt. `export_support.py` and `export_dashboard.py` passed their own checks. `lenses.json` and `support.json` came out unchanged.
- **The dashboard's checks:** `check_all_money.mjs`, `check_staffing.mjs` and `check_support.mjs` passed on the new files.
- **`link-renames.json`** needs no entry. The names that went away, "Development charges" and "Planning Act contributions", appear only in the list of rows, which a saved link can't hold. As a line, "Investments" is new and nothing was renamed.

#### For Henrik to see at stop 2

- **Three points put back in "Weak points and issues".** They were approved at stop 1, and the draft that Henrik approved had left them out by mistake: the interest estimate that came out 3 points low, money from reserves that isn't revenue, and the $78.1 million row in 2020.
- **The property tax page's heading** now says "Set aside for reserves, capital, investments and debt repayment". It follows from the $25.0 million, but wasn't in the approved words.

- **A note on the property tax page** said that the corporate accounts put the special levies "into reserves, for transit and housing projects". That was out of date, because the levies are now under "To capital" in all eight years. It now says that they "set the same amount aside for transit and housing projects", close to the approved name of that part. Found in the browser look.

#### The build and the browser look

- **`check_trend.mjs`:** all five parts passed.
- **Build:** version 1.9.0, from commit c47ace3, in this branch's `web/public/dashboard/`. It isn't deployed. The date on the day it's published may differ, so it is built again then.
- **Looked at** in Chromium, at desktop and phone sizes: net operating for the City (one year and trend), Toronto Water and the shelter program (table and chart), internal transfers for Toronto Water, both money measures, the property tax page for one year and two, "Weak points and issues" in About, and the front page. Nothing runs off the page and there are no page errors. The two chart warnings in the browser's log are in the live version too. On a phone, a trend chart is wider than the screen and scrolls, as in the live version.
- **Links and revision numbers** in the dashboard still point to the published revisions. They change when publishing.
- **Spreadsheets:** 2026 revision 5 and 2021 revision 4 were opened in LibreOffice as PDFs. For 2026 the Statement, the steps, the groups, the categories, Open items and the first page of Changes were looked at, and for 2021 the Statement. Text isn't cut off and the Statement fits on one page.

**Not checked:** how the other six spreadsheets look, a real phone, and other browsers.

### Published (planner, 2026-12-29)

Henrik approved the final wording, the review paragraph, the changelog entry and publishing at stop 2.

- **Spreadsheets:** 2026 revision 5 and revision 4 of 2019 to 2025 are in the Products folder on Google Drive, each as a Google Sheet and an .ods file. Downloaded again without signing in, all eight .ods files have the checksums listed below. The Google Sheets open publicly, with the right operating surplus and no formula errors. `data/products/revisions.csv` lists all 33 published files, and each matches its checksum.
- **All-years table:** its check stopped the first build, because the guide had one stale count and two percentages that the script couldn't check. The guide said that `is_offset` marks 5,278 rows. It is 5,277, because J-06 takes row 10217 of 2020 out of the offsets. `export_all_years.py` now works out the two percentages for Transportation Services from the City's tables. Every check then passed.
- **GitHub and the site:** `main` was pushed as 1dc0f86, and the site was deployed from the same commit. The first push failed when the connection dropped, so the site was about a minute ahead of GitHub. It needed `-c http.postBuffer=200000000 -c http.version=HTTP/1.1`. All 20 live files match the build. The pages, the zip and the list of revisions on GitHub match ours. 35 of the 36 links in the front page open. Statistics Canada's page refuses automated requests, so it wasn't checked.
- **Final checks:** `check_all_money.mjs`, `check_staffing.mjs` and `check_support.mjs` pass on the published data. The built site was opened in Chromium, on a desktop and an emulated phone, with no page errors.
- **Not checked:** `check_trend.mjs` wasn't run again (see the checks after the rebuild). Nobody has looked at the spreadsheets for 2020 and 2022 to 2025 by eye. The site hasn't been opened in Safari or on a real phone. Alex Freeman's figures haven't been compared with the new ones.

## Review

### What was done with the findings (planner, 2026-12-29)

The planner checked F1, F3 and M1 to M4 against the files, and all hold.

- **Fixed:** F3, which is the same as M3 (the trend note's amount, and the dashboard's data rebuilt), L1 (three amounts off by 0.1) and L4 (two row ranges).
- **For Henrik at stop 2:** F1 with M4, M1, and the other findings that change approved wording or add a note.
- **At publishing:** F4, L5, M7 and what is left of L6. The steps are in [the publishing note](../notes/cbrief-072-publishing.md). M5 and M6 are fixed there.

**Henrik approved the fixes on 2026-12-29,** with one change to the reason for the cash rule:

- **M1, the cash basis.** The first idea was to cite the budget books for it. They don't support our rule. The books for 2023 to 2026 say that the City's "modified cash" basis includes reserve draws (2023 PDF p. 77, 2024 p. 81, 2025 p. 91, 2026 p. 91). The books for 2019 to 2022 only name the basis (2019 and 2020 p. 86, 2021 p. 84, 2022 p. 55). So the pages now say that the City's budget counts money from reserves as revenue, that we don't, and why. The mappings' reasons (C01 and C17), the skill, the spreadsheets' words and the dashboard's About say the same. No amount changed: rebuilding all eight years changed only those reasons in `output/`.
- **F1 with M4, the Capital Financing Reserve.** About $40 million a year stays under reserves from 2019 to 2023, with the evidence on those pages.
- **F5, offsets in 2026.** The 2026 page says why they are $77.7 million lower. In Solid Waste, recoveries for collection and for litter each fell to about 18% of 2025.
- **M2, L2 and L3** are fixed in the words, and the largest contributions without a named fund are now listed on the 2025 and 2026 pages.
- **F7, skipped:** no separate notes for A-02 (staffing) and B-06 (program trends), because the dashboard's About covers both.

**New words since the approval, which Henrik also approved on 2026-12-29:** the paragraph on the Capital Financing Reserve (2019 to 2023), the offsets bullet (2026), and the lines on contributions without a named fund (2025 and 2026).

**A third fresh session read only the lines changed after the reviews** (2026-12-29, commit b1c8658). The amounts, row numbers and quotes were right. It found one untrue sentence, one wrong claim in the draft changelog, and reasons that went further than their evidence. The planner checked these against the files, and fixed them:

- **2019 and 2020, Solid Waste.** The pages said that the City's files give no purpose for the largest contribution. In 2020 (row 12225, $19.1 million), most of it must be for the Solid Waste Debt fund: the reserve forecast has $30.5 million for that fund (146010, PDF p. 21), and $7.8 million for the three other funds, which together equal the program's rows. The 2019 page now says that its row may be for the same thing.
- **2019 to 2022, the City's basis.** The budget books only name the basis, and the next sentence says that revenues are on a full accrual basis. So the quote is gone from those pages and from the reasons for C01. The pages rely on the detailed budget, which lists the draws among revenues.
- **All years, money for capital left under reserves.** The reason is now that we change the City's labels as little as we can.
- **2026, offsets.** We can't tell whether the costs behind them changed.
- **2025.** Shelter's $62.2 million (row 16846) joins the contributions that don't name their fund.
- **Smaller points:** two notes in the spreadsheets, "City staff's list" on the 2021 to 2023 pages, and three claims in the publishing note.

**The spreadsheets were built again** on 2026-12-29, from 16:18 to 16:30, with the new words. In each, the script found that every row and total matches `output/`. These checksums replace the ones in stage 3:

| Year | Revision | sha256 |
|---|---|---|
| 2026 | 5 | `8f3e7aba8670a0b2dfda7a37d1e42b8e38939f92037269e1ed607cc9ac02e502` |
| 2025 | 4 | `026cc46e48a9da22a0c765d29798538eb356ea417c5ef2b6a9d935f9fdf16b5c` |
| 2024 | 4 | `e02f16d89c1c84729d97c693940888c8b03811d9b8166d4ab9e1095a3ec94d29` |
| 2023 | 4 | `fa5e4afe199cdec586f956b1895c16771d45f9f5c7f6ec8b2b7adb337f5f162c` |
| 2022 | 4 | `699282f2ca1d49bb219c311dd9963d25b592be259085a42c45082f3fe6d49383` |
| 2021 | 4 | `bc1fc4098de4c0d7461127938e797d678e8c9bd942f09d414bbe1ce4e689f937` |
| 2020 | 4 | `443c46a72f876c2a61314ebcc722760ba6177132ce6d76cd564bc5ed1e3247b7` |
| 2019 | 4 | `19f10077af051bb7b8219c640fc925a93b6e2316ba2bbd9fdbbfbf7a71a5edeb` |

**Checked after the rebuild** (2026-12-29): `check_about.py`, `check_all_money.mjs`, `check_staffing.mjs` and `check_support.mjs` pass, and the dashboard's data came out unchanged. The new spreadsheets have no formula errors or unfilled placeholders, and the 25 published ones match their checksums. The dashboard, property tax page and front page were opened in Chromium at desktop and phone sizes, without page errors. The 2019 spreadsheet was opened in LibreOffice, and two of its pages were looked at. **Not run again:** `check_trend.mjs`, which takes about an hour. Since it passed, only one note's text has changed in its data, and only About's text in the dashboard's code. **Not looked at:** how the 2020 and 2022 to 2025 spreadsheets look when opened.

**Two tables above are out of date** on J-12: "Where each finding goes" and "What each year should come to". "Stage 1 redone for the cash rule" replaces them.

### Review of the figures (fresh session, 2026-12-29)

**Verdict: no wrong statement figure stops publishing.** Every line of all eight statements follows from the City's detailed budgets and the approved mappings. Two things to settle first:

1. **F1 (Medium)** needs Henrik's decision. About $40 million a year to the Capital Financing Reserve, 2019 to 2023, is still under "Contributions to reserves", but the pages say that money for capital is now under "To capital". Either the figures move or the sentences change. The surplus is the same either way.
2. **F3 (Low)** is one wrong number in a dashboard note: $956.9 million should be $957.1 million.

The rest can be fixed or accepted.

#### What was checked, and how

| Check | Result |
|---|---|
| Statements recomputed from the eight workbooks (main sheet only) and `mappings/`, with new code that uses no project script, `working/` or `output/` as input | Pass, all eight years: every statement line, every rule's rows and dollars, `by-category.csv`, `reconciliation.csv`. No row dropped, added without a mapping, or counted twice. Each year balances to within $0.41 |
| Differences from `main`'s `output/`, by rule | Pass. Only the approved rules moved rows. No row's amount or program changed |
| Eight new spreadsheets (`content.xml` read directly) against the recomputed figures | Pass |
| Published revisions against `data/products/revisions.csv` | Pass, 25 files. The eight drafts match the checksums in the Report |
| Dashboard data (`year-*.json`, `common.json`, `support.json`) | Pass, apart from F3. Revision numbers are still the published ones, which is right until publishing |
| `output/staffing.csv` | Pass, 468 rows. Only the TTC's Conventional and Wheel-Trans rows, 2020 to 2026, and the notes on the 2019 and 2020 corporate accounts changed |
| Front page's chart figures and words; amounts in the dashboard's About | Pass (`check_about.py`: 66 amounts right) |
| The pages' what-ifs: Hydro dividend and gas tax for all eight years, debt split 2026, $25.0 million investment | Pass, recomputed |
| Evidence in the City's PDFs, a sample | Pass; list below |

Surplus, before and after, in millions of dollars:

| | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Published now | 1,691.9 | 1,821.3 | 1,953.5 | 2,007.6 | 2,123.2 | 1,638.9 | 1,817.2 | 1,249.1 |
| This branch | 1,645.9 | 1,781.7 | 1,899.4 | 1,940.3 | 2,040.7 | 1,562.7 | 1,793.8 | 1,219.2 |
| Change | −2.7% | −2.2% | −2.8% | −3.4% | −3.9% | −4.6% | −1.3% | −2.4% |

These falls come from J-12 (development charges and Planning Act money are now transfers), partly offset in 2025 and 2026 by J-19 (the $25.0 million investment). J-04, J-09 and J-10 move money between the transfer lines only. J-06 moves money between two revenue lines only.

**Jumps between years.** The large ones have a trend note or an explanation on a page. The exception is the Offsets line in 2026 (F5).

**Evidence sampled, all as cited:**

- Wheel-Trans counts: 2024 budget book PDF p. 110, 2025 book p. 109, 2023 book p. 105. The approved 616.2 for 2024 is 613.2 plus 3.0 for new and enhanced services.
- Community Housing's $243.438 million: 2019 book p. 222.
- 394 + 13 positions: `2019.Budget.Agenda Item History - 2019.EX2.5.pdf` p. 26.
- Row 10217: 2020 book p. 199, and Shelter's 2020 budget note (`…8f5a-SSHA-PUBLIC-BOOK-BN.pdf`) pp. 8 and 9.
- Hydro, "$25 million from 2025 through 2034": `2025.8df0-2025-CoT-Annual-Financial-Report.pdf` p. 52. Obligatory reserve funds as deferred revenue: p. 9.
- $25.0 million and $60.0 million dividend lines: 2025 book pp. 105 and 107. Capital from current: 2026 book p. 265.
- Levies: 2019 book p. 97, 2024 book p. 16. Water and Solid Waste capital contributions: 2021 book pp. 399 and 332.
- Interdepartmental charges removed: 2020 book p. 136. Transportation and Police net budgets: 2025 book p. 102, 2026 book p. 262.

#### Findings

| ID | Rank | Finding | Fix |
|---|---|---|---|
| F1 | **Medium** | **Money for capital that goes through the Capital Financing Reserve is still under "Contributions to reserves", 2019 to 2023.** Details below | Henrik decides: move it, or disclose it and soften the sentences |
| F3 | Low | Trend note `transit-fares-2021` (`mappings/trend-notes.csv:46`, `web/dashboard/public/data/common.json:837`, `notes/cbrief-072-wording.md:889`) says user fees fall by $956.9 million. `output/` has 2,497,335,750 to 1,540,247,231, a fall of $957.1 million. It looks like a leftover from the reserve rule that was dropped. No script checks amounts in trend notes | Change to $957.1 million and rebuild the dashboard's data |
| F2 | Low | `docs/2019-budget-restated.md:329` and `docs/2020-budget-restated.md:313` say Solid Waste's other reserve contributions "are for things like vehicles and insurance". The largest is labelled only "Cont To Res Fnds": $20.2 million (2019 row 17708) and $19.1 million (2020 row 12225) | Say that the largest has no stated purpose |
| F5 | Low | Already on `main`. The Offsets line falls by a third in 2026, from $233.8 to $156.1 million, and nothing says so. "Other Recoveries" falls from $158.9 to $92.0 million, mostly in Solid Waste (46.8 to 9.5) and Transportation (41.2 to 14.0). The files don't say why. In Transportation, a $28.0 million recovery (2025 row 20499) is gone and the same activity has $14.2 million of user fees in 2026 (row 17980), so part of it may be a new label. That is a guess | A sentence on the 2026 page, or a trend note |
| F6 | Low | The largest draws from reserves are now disclosed (B-04), but not the largest contributions. 2025 rows 7052 ($133.7 million) and 7053 ($60.0 million) and 2026 row 6058 ($122.9 million) are labelled only as contributions to reserves, and we found no document that names the fund | A line on the 2025 and 2026 pages |
| F7 | Low | Two approved disclosures are only partly there, and the Report doesn't say so. A-02 asked for "a note beside the six programs", but only the About sentence exists (`web/dashboard/src/about.md:84`). B-06 asked for "a note on program trends", but only the About (`about.md:35`) and the all-years guide (line 101) have it | Add the notes, or have Henrik accept the shorter form |
| F4 | Low | `notes/cbrief-072-publishing.md` and the brief's Publishing paragraph (line 185) leave out steps: rebuilding the all-years zip and the guide's revisions table, the dashboard's data (revision numbers and links), and updating `findings.md`, where every row still says "decided". The Report does mention the first two | Add them to the publishing list |

**F1 in detail**

- **The rows.** All are under rule C04.

| Year | Row | Row's amount | Part for the Capital Financing Reserve | Source for the part |
|---|---|---|---|---|
| 2019 | 15929 | $40,000,000 | $40,000,000 | 2019 reserve forecast (129960) PDF p. 1 |
| 2020 | 5101 | $68,038,752 | $40,000,000 | 2020 forecast (146010) p. 1 |
| 2021 | 4962 | $67,703,996 | $39,665,244 | 2021 staff report appendices (163792) p. 11 |
| 2022 | 5187 | $68,038,752 | $40,000,000 | 2022 Appendix 3 (199451) p. 1 |
| 2023 | 5767 | $68,038,752 | $40,000,000 | 2023 Appendix 3 (231108) p. 1 |

- **The rest of each row** in 2020 to 2023 is $28,038,752 for tax rate stabilization, so it stays with the reserves. The 2024 list has no contribution to this fund.
- **Evidence that the fund is for capital.** `2019.Briefing Note 2 Contributions to and Withdrawals from Reserves.backgroundfile-129912.pdf` p. 5 says that it "provides financing for capital projects that would otherwise be financed through the issuance of debentures". Page 4 lists it with the funds that get yearly contributions "from the operating budgets to fund capital expenditures".
- **Our own mapping knows it.** The reasons for C04 in `mappings/{year}.classification.csv` for 2019 to 2022 name this fund. The one for 2023 doesn't.
- **The rule.** `prepare-budget-year` says money goes under "To capital" when a City document says it is for capital, even if the row says it goes to a reserve fund. The $1.0 million child care fund was moved on similar or weaker evidence.
- **The other side.** The fund sometimes pays operating costs too. $16.0 million of it was drawn into the 2024 operating budget (2024 list, 242118, p. 1). So this is a judgement, not a plain error. The brief also puts "other contributions to reserves that may be for capital, such as vehicle reserves" out of scope, but doesn't name this fund.
- **Effect if moved.** To capital rises by 2.4% to 3.0%, and contributions to reserves fall by 8% to 10%. Net reserves change from −48.9 to −88.9 (2019), −12.4 to −52.4, −12.3 to −52.0, −76.5 to −116.5 and −110.2 to −150.2 (2023), in millions. The rise in To capital from 2023 to 2024 shrinks from about $50 million to about $10 million. Revenue, expenses and the surplus don't change.
- **Sentences that say too much today.**
  - "The reserve and capital lines can now be compared across all eight years": `docs/2019:24`, `2020:25`, `2021:24`, `2022:24`, `2023:23`, `2024:23`, `2025:25`, `2026:24`, and again at `2019:327`, `2020:311`, `2021:359`.
  - "Money for capital projects is now under 'To capital', whatever the City's label says": `docs/2019:22`, `2020:23`, `2021:22`, `2022:22`, `2023:21`, `2024:21`, `2025:23`, `2026:22`.
  - Also `scripts/product_notes.py:534` and `537` (the spreadsheets) and `notes/cbrief-072-publishing.md:26`.
- **Fix, one of two.**
  - Move it: a rule for 2019 row 15929, and journal entries that split the four rows of 2020 to 2023. Then rebuild all eight years' pages, spreadsheets and dashboard data that quote these lines.
  - Leave it: say on the 2019 to 2023 pages and spreadsheets that about $40 million a year for this fund is under reserves, and why, and soften the sentences above.
- **Smaller cases to decide with it.** 2019 row 15928, $7.6 million for Strategic Infrastructure Partnerships (same list, p. 4). SmartTrack, $0.9 to $7.2 million a year. An affordable housing capital fund, $10.0 million in 2023 and in 2024, inside rows 5766 and 5195.

#### Each row of `findings.md`

| ID | Fix present | Where, and other years |
|---|---|---|
| A-01 | Yes | `mappings/codes.categories.csv` (23 rows), `codes.sub-categories.csv` (85). Every other mapping file has the right number of fields |
| A-02 | **Partly** | `about.md:84`. No note beside the six programs (F7). The $7.9 to $9.5 million is right |
| A-03 | Yes | `docs/2019-budget-restated.md:25`, `606`; `notes/known-data-problems.md:116`; `CLAUDE.md:134`; `scripts/product_notes.py:2083`, `2149` |
| B-01 | Yes | Reasons for D01 and C12 in `mappings/{2019–2024}`. No row said to stay is taken by a later rule |
| B-02 | Yes | 2025 uses C40 and R24; 2024 keeps C21 |
| B-03 | Yes | `docs/2026-budget-restated.md:335`. $30.5 million, $1,188.6 million and 2.5% recomputed |
| B-04 | Yes | `docs/2026-budget-restated.md:300–311`, `docs/2025-budget-restated.md:27`, `299`. For contributions, see F6 |
| B-05 | Yes | `trend-notes.csv:43`, 15 programs |
| B-06 | **Partly** | `about.md:35`, `docs/2019-2026-all-years-table.md:101`. No note on program trends (F7) |
| B-07 | Yes | `docs/2020-budget-restated.md:209` |
| B-08 | Yes | `trend-notes.csv:44`, `45` |
| B-09 | **Partly** | `trend-notes.csv:46–48`. The three notes are there, but one amount is wrong (F3) |
| J-04 | Yes | C36, all eight years |
| J-06 | Yes | 2020: C38 and R23, labelled as our correction |
| J-09 | Yes | C37 and C42, 2019 to 2021 |
| J-10 | Yes | 2024 to 2026: $287.0, $281.0 and $156.9 million under To capital |
| J-11 | Yes | "Our correction to the City's record" on all eight pages, such as `docs/2019:365` and `docs/2026:358` |
| J-12 | Yes | C17 and C19 are transfers in all eight years. Two tables in the brief ("Where each finding goes", "What each year should come to") are out of date on this |
| J-13 | Yes (accepted) | No change needed. Now consistent with J-12 |
| J-19 | Yes | C39, line "Investments"; `docs/2025:269`, `297`, `615`; `docs/2026:265`, `293`, `577` |
| C-01 | Yes | `staff-positions.estimates.csv`, `output/staffing.csv`. 2020 to 2026: 623, 591, 592, 611, 616.2, 617, 675 |
| C-02 | Yes | Same files. 2019 is 394 + 13; the 3 in 2020 are said to be unexplained |
| C-03 | Yes | `trend-notes.csv:12`: $24.1 million, "from 2021 to 2023" |
| C-04 | Yes | `docs/2022:25`, `691`. `docs/2026:571` agrees |
| C-05 | Yes | 2019 page, sentence replaced |
| C-06 | Yes | `docs/2023:145`, `628`; `2024:143`, `633`; `2025:147`, `568`; `2026:149`, `555`. What-ifs recomputed |
| D-01 | Yes | `mappings/staffing-categories.csv`; `export_staffing.py:98` |
| D-02 | Yes | `scripts/check_about.py`, `scripts/export_chart.py`. Amounts in trend notes are still not checked, which is how F3 got through |
| D-03 | Yes | `export_staffing.py:88` |
| D-04 | Yes | `normalize_year.py:147`, `410–411` |
| D-05 | Yes | `mappings/staff-positions.names.csv` (34 rows); `export_staff_positions.py:51` |
| D-06 | Yes | `export_staffing.py`, compares the years as text |
| D-07 | Yes | `export_dashboard.py:711`, `staffing()` |
| D-08 | Yes | `.claude/skills/prepare-budget-year/SKILL.md` |

For D-01 to D-07 the code was read, not run.

#### What wasn't checked

- The normalize and export scripts weren't run, because they overwrite files. There was no build, browser, LibreOffice or `check_*.mjs` run, so the look of the pages, spreadsheets and dashboard is unchecked.
- Wording and consistency between pages, which the other reviewer covers.
- The PDF evidence is a sample. Not reread: the 2019 budget notes for Water and Solid Waste, the levy quotes for 2020 to 2023 and 2025, and the 34 reasons in `staff-positions.names.csv`.
- Staff positions against the council agenda items, beyond the sample above.
- Amounts in trend notes were sampled, not all checked.
- The all-years zip is still the old one. It has to be rebuilt and checked when publishing.
- Whether the live site matches `main`.

### Review of the words (separate Claude session, 2026-12-29)

Branch `cbrief-072` at `be43fa0`, compared with `main`. The reviewer did none of the work. Another session recomputes the figures.

**Verdict.** No High finding. Nothing found is wrong about the treatment, the statements or the direction of a change. Fix the seven Medium findings before publishing. All are changes of wording, and no output figure changes. M3 is in a data file that the dashboard copies, so the dashboard needs a rebuild after it.

#### What was checked, and how

- **Read in full:** the 2019 and 2026 pages, every word in 2026 revision 5 and 2019 revision 4 of the spreadsheets (from the XML), the About text, the front page, `trend-notes.csv`, `support-parts.csv`, `support-notes.csv`, `lens-notes.csv`, the publishing note.
- **2020 to 2025:** every changed line of the pages and the spreadsheets' words, and the unchanged lines that mention reserves, capital, levies or the surplus.
- **Amounts, counts and directions** in new or changed text, worked out again from `output/`. The surplus, net reserves, "To capital" parts and nearly all the "if we counted it otherwise" figures agree.
- **Quotes and figures from the City's PDFs:** every new or changed citation, by page text, for all eight years. All are on the page cited.
- **Links:** 1,102 checked. Every link to a heading in `docs/` resolves, from the pages, the dashboard and the spreadsheets.
- **Old wording:** no reader text still describes the old treatment as current. Old surplus figures appear only as "not $X" or in a history of changes.
- **The same thing in different places:** names, amounts and explanations agree between spreadsheets, pages, dashboard text, front page and mappings, except as listed.

#### Medium

| # | Where | Words as they are | Evidence | Proposed |
|---|---|---|---|---|
| M1 | Each page's change list and its section on reserves (2019:20, 350; 2020:20, 340; 2021:20, 393; 2022:20, 376; 2023:19, 378; 2024:19, 387; 2025:19, 340; 2026:19, 343) | "The budget works on a cash basis" / "The City's budget works on a cash basis" | This is the reason for the main change, and no page gives a source. The City's words are more qualified. The budget books say "modified cash requirements basis" (2019 p. 86, 2020 p. 86, 2021 p. 84, 2022 p. 55, 2023 p. 77, 2024 p. 81, 2025 p. 91) or "modified cash basis" (2026 p. 91). The 2019 to 2022 books add "Revenues are on a full accrual basis, while expenses are reflected on a modified accrual basis", which sits badly with our next sentence, "Money counts as revenue when it comes in." The 2020 financial report says "modified accrual" (p. 8). The 2022 to 2025 reports say "cash basis" (2022 p. 7, 2023 p. 15, 2024 p. 10, 2025 p. 10) | Add to the section on reserves. 2026: "The 2026 budget book says that the City develops its budgets on "a modified cash basis" (PDF p. 91). Its 2025 financial report calls the method "cash basis" (PDF p. 10), and says that the budget "Does not recognize contributions to or withdrawals from reserves"." The same for each year with its own book's words and page. In 2019 to 2022 add: "The book also says that "Revenues are on a full accrual basis" (same page). We follow the cash basis, because the money was already in the City's reserves." The short form elsewhere can stay |
| M2 | `docs/2026-budget-restated.md:307` | "In 2025 the province and the federal government gave this program $597.3 million, and it drew $57.1 million from reserves. In 2026 their support is $221.5 million, and it draws $327.7 million." | These are budgets, and the words state them as money received | "The 2025 budget had $597.3 million from the province and the federal government for this program, and drew $57.1 million from reserves. The 2026 budget has $221.5 million from them, and draws $327.7 million." |
| M3 | `mappings/trend-notes.csv:46` (new note `transit-fares-2021`); copied to `web/dashboard/public/data/common.json:837` and the wording note, line 889 | "User fees and licences fall by $956.9 million in 2021" | 2,497,335,750.03 − 1,540,247,231.07 = 957,088,518.96 | "fall by $957.1 million". The TTC's $793.5 million is right |
| M4 | The "To capital" bullet on all eight pages (2019:22, 2020:23, 2021:22, 2022:22, 2023:21, 2024:21, 2025:23, 2026:22); `scripts/product_notes.py:534` and `:142` | "Money for capital projects is now under "To capital", whatever the City's label says." / "Money set aside, except for capital projects (see To capital)." | Not all of it moved. "Contributions to reserves" still has vehicle and equipment reserves (C02: $79.6 million in 2019, about $94 million in 2026). The City's books say that reserves of this kind pay for capital too (2026 book p. 78; 2019 book p. 52; 2025 book p. 52). The skill says to leave them there "unless a document settles it", but the pages and spreadsheets don't tell the reader | Bullet: "Money that the City's documents say is for capital projects is now under "To capital", even where its label says reserves." Line note: "Money set aside, except what the City's documents say is for capital projects (see To capital). Some of the rest, such as the vehicle reserves, also pays for capital." |
| M5 | `notes/cbrief-072-publishing.md`, changelog draft, second bullet | "*Net reserves* is now below zero in every year: the budgets take more out of reserves than they put in." | True only of our line. The levies and the money for Toronto Water and Solid Waste go into reserve funds, as the draft says two sentences before. In 2019 the line is −$48.9 million, but $973.1 million of such contributions is now under "To capital". The pages and About give this caution, and the draft doesn't | "*Net reserves* is now below zero in every year. That doesn't mean that the City's reserves shrink by that amount, because much of what goes into reserve funds for capital is now under *To capital*." |
| M6 | Same draft, "Data files", second bullet | "`adj_category` no longer has `Development charges` or `Planning Act contributions`. No column changed." | Others rebuild from these files. The draft leaves out the new values and the changed rule codes. Compared column by column with `main` | Add: "It has two new values, `Investments` (2025 and 2026) and `Provincial housing funding` (2020). `flag` has new values, such as `special levies`, `development charges` and `Planning Act money`. `rule_id` has new codes: C36 (special levies), C37 and C42 (Toronto Water and Solid Waste, 2019 to 2021), C38 (2020) and C39 (investments). In 2025, C21 is now C40. C03 now also covers the money set aside for capital from 2024 to 2026, and the childcare capital fund from 2019 to 2023. In `group_rule_id`, R23 (2020) and R24 (2025, in place of R21) are new, and R16 and R20 are gone." |
| M7 | `docs/2026-budget-restated.md:618`; `docs/2025-budget-restated.md:655` | "a note on [small payments between City programs](#weak-points)" | Neither page's Weak points section has that note any more. The link opens the section, but the reader won't find it | Goes away when the "Not reviewed yet" paragraph is replaced. If the history stays, say "a note, since removed, on small payments between City programs" |

#### Low

| # | Where | Finding | Proposed |
|---|---|---|---|
| L1 | 2026:441 and 549; 2026:487; 2019:308 | Figures off by 0.1. Revenues "$16,891.1 million" are 16,891.156. "$881.7 million" is 881.639. "$1,744.6 million" is 1,744.534. They seem to be sums of rounded parts | 16,891.2; 881.6; 1,744.5 |
| L2 | `about.md:112` | Reserve draws: "It was already the City's, so we count it as a transfer." Line 125 says that some of it first came from outside | "It had already come in, so we count it as a transfer." |
| L3 | 2026:353; 2025:350 | "the surplus would be $1,274.1 million. This page counted them that way before {date}." The page then showed $1,249.1 million, because the $25.0 million investment was an expense. In 2025, $1,842.2 against $1,817.2 million | Add: "The surplus was then $1,249.1 million, because the $25.0 million investment counted as an expense." 2025: $1,817.2 million |
| L4 | 2026:255; 2025:259 | The rows given for ticket costs include revenue rows (2026: 3986; 2025: 4365 to 4367). The amounts are right | "rows 3970 to 3985"; "rows 4315 to 4364" |
| L5 | `about.md:132` | "We compared the main figures on his page with ours on December 24, 2026, and they matched." True of the old figures. His page rebuilds daily, so it will differ from ours until it does, and may group things differently | "...and they matched. Our figures changed on {date}, and we haven't compared them since." Or compare again and change the date |
| L6 | Brief's front matter; queue row in `sessions/README.md` | Status is out of date | Update at close |

#### The two sections marked "Not reviewed yet": both sound

- **The second principle (2025 and 2026).** The test is clear, and the claim that an offset never changes the surplus is true: each offset step lowers revenues and expenses by the same amount, in the data for every year. It agrees with the spreadsheets and the other pages.
- **Parking tags as a whole, 2026.** The totals ($76.6, $155.6 and $79.0 million) follow from the agenda item (MPB38.1, pp. 23 and 25), the briefing note's support figure ($14.379 million) and the detailed budget. The unit's capital, reserve and salary figures are in the budget notes (p. 12).
- **Parking tags as a whole, 2025.** The totals ($70.4, $145.0 and $74.6 million) follow from MPB27.1 (p. 16), Briefing Note 9 and the detailed budget. The unit's figures are in the budget notes (p. 11). The 2026 book's $72.2 million for 2025 is on p. 265.
- L4 is the only correction. Once this review is recorded, the "Not reviewed yet" paragraphs can go (2025:655, 2026:618). The rest of each paragraph, on corrected wording, was read too, and matches the page except for M7.

#### To do on the day of publishing

- **`{date}`:** 2019:16, 360, 392, 394; 2020:16, 217, 350, 384, 388; 2021:16, 403, 448, 452; 2022:16, 386, 437, 441; 2023:15, 388, 431, 435; 2024:15, 397, 443, 447; 2025:15, 350, 383, 387; 2026:15, 353, 385, 389; publishing note:3 and 7.
- **`{sheet-YEAR-rN}` and `{ods-YEAR-rN}`:** 2019:8, 2020:8, 2021:8, 2022:8, 2023:7, 2024:9, 2025:9 (revision 4); 2026:9 (revision 5). No placeholder is left in `about.md`, `index.html`, `README.md`, `product_notes.py` or `mappings/`.
- **Spreadsheets:** each says that it is a draft made on a date, and that it is published only after a separate AI review. M4 changes `product_notes.py`, so the files must be built again, and the figures review's checksums will no longer apply to them.
- **Rebuild or update:** `output/2019-2026.normalized-budget.zip` (after M3), the dashboard (after M3 and L2), `data/products/revisions.csv`, `CHANGELOG.md`, the front page's "Last updated" line, and the status in `CLAUDE.md`. The proposed changes to `CLAUDE.md` agree with the branch.
- **"Who has checked it":** the paragraph below, on every page.

#### Paragraph for "Who has checked it"

True only once the findings are fixed. Take the sentence on the figures from the other review. The reviews were on 2026-12-29.

2019 and 2026:

> **Two separate Claude sessions reviewed the changes since revision 4,** on 2026-12-29. Other sessions had made them, following Henrik Bechmann's decisions. One worked out the figures again from the City's detailed budget. [Its result.] The other read this page and the words in the new spreadsheet in full. It compared them with our data files, the dashboard and the front page, and checked that the City's words are on the PDF pages cited for the changes. It found that this page gave no source for our main reason, the budget's cash basis. It also found a sentence that said too much about money for capital projects, one that gave budgeted amounts as money received, and a few figures that were rounded wrongly by 0.1. Those are fixed. It didn't look at the dashboard on screen.

- **2019:** "since revision 3", and leave out "one that gave budgeted amounts as money received".
- **2020 to 2025:** "since revision 3". In place of "read this page and the words in the new spreadsheet in full": "read the changed lines of this page and of the new spreadsheet, and searched the rest for words that the changes had made untrue". End the findings with "It also found a sentence that said too much about money for capital projects. Both are fixed."
- **2025 and 2026, add:** "It also checked the second principle and [parking tags as a whole](#parking-tags-as-a-whole), which hadn't been reviewed before. It found both sound, apart from a range of row numbers, which is fixed."

#### Not checked

- The dashboard and the front page as they look on screen, the spreadsheets as they open, and links to outside sites.
- The split of parking tag support by division (Legal, Revenue Services, Court Services). It is in table images that have no text. Also one 2025 claim about page 3 of `backgroundfile-261659`.
- The number of reserve draws whose fund isn't named (2019 to 2022), the 2020 page's comparison of social housing repair amounts, and the 2019 and 2020 sums of development charges from the reserve forecasts (about $410 and $386 million). The sums for 2021 to 2025 were checked.
- Unchanged text on the 2020 to 2025 pages, beyond the search described above, and older citations that this work didn't touch.
- The checking scripts (`ai-scripts/check_*.mjs`, `scripts/check_about.py`) were not run.
