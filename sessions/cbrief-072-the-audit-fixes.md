---
title: The audit's fixes, in all eight years, published once
status: running (stage 1 done 2026-12-28, on the branch; stop 1 waits for Henrik)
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

_(one section for each stage)_

## Review

_(added by a fresh session)_
