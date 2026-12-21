---
title: The update of all years: scripts and spreadsheets
status: done
written: 2026-12-20
written_at: 01a82dc
depends_on: pbrief-009 (approved by Henrik 2026-12-20), cbrief-031
---

# cbrief-032: The update of all years: scripts and spreadsheets

## Brief

**Goal:** draft spreadsheets for all eight years in the same form: 2019 to 2025 as revision 2, and 2026 as revision 3. Each one has a Rules sheet and a Changes sheet that lists every change since the published revision. The figures are those of `output/` after [cbrief-031](cbrief-031-update-mappings-output.md).

This is brief B in [pbrief-009](pbrief-009-plan-update-all-years.md), Part 3. It runs **at the same time as [cbrief-033](cbrief-033-update-pages.md)**, which changes only `docs/`. Don't edit `docs/`, and cbrief-033 doesn't edit your files. Both take their new wording from pbrief-009's Report and Approval, so they agree without waiting for each other. The review compares them.

**Inputs**
- pbrief-009: the Report (Part 1, items 1 to 7; Part 3, brief B) and the Approval section
- cbrief-031's Report, and `output/{2019..2026}.*.csv` as it left them
- `scripts/export_products.py`, `scripts/product_notes.py` (the notes at its top say what a year can change)
- `data/products/revisions.csv` and the published files it lists
- `sessions/agenda.md`, the items marked for the update of all years, in particular the one beginning "The script now names the City's row labelled 'Debt Charges'" and "Google's downloads round some figures"
- The Reports and Reviews of [cbrief-027](cbrief-027-spreadsheet-2020.md) (follow-up 2) and [cbrief-029](cbrief-029-spreadsheet-2019.md) (the break tests)
- `notes/2026-12-18-terminology-draft.md`, the terms Henrik adopted
- The skill's step 8, `.claude/skills/prepare-budget-year/SKILL.md`

**Approval:** Henrik, 2026-12-20 (pbrief-009, Approval). *Not approved:* listing a new revision as published, or uploading it. The planner does both after the review.

### Part 1: the scripts

From pbrief-009, Part 3, brief B, and the agenda:
1. **The script stops when a year leaves out a code that its rows use** (cbrief-027 Review, follow-up 2), even if the year's own block has words for it.
2. **The script stops when a year with its own step for a code would fall back on the shared words** (the cbrief-029 break test: 2019 without its J03 words got shared words that are false for 2019).
3. **The "Why" heading on the Rules sheet** lines up with its text.
4. **`WORDING_ONLY` lists** for the years published before cbrief-025 (2022 to 2026), including the "Debt Charges" naming and the two layout points on the Open items sheet.
5. **A Rules sheet for 2023 to 2026,** which don't have one.
6. **Google's rounding of downloaded figures.** Find a formula, or a way of writing the figure, that Google exports exactly. You can't test Google's export from here, so say in the Report exactly what the planner should check after uploading, and on which cells. Check our own .ods files in every year as before.

7. **Compare group totals to the cent** (from cbrief-031's Report). `output/` is now rounded to the cent, but `group_rows()` in `scripts/export_products.py` (about lines 338–341) compares the group totals exactly with the unrounded `expected_amount` in `mappings/{year}.groups.csv`. It will stop for the groups that hold the four rounded rows in 2019–2021. Compare to the cent, and look for any other exact comparison of `output/` amounts with the mappings.

Show each of the two new stops working with a break test, as cbrief-029 did, and put the results in the Report.

### Part 2: the words

In `scripts/product_notes.py`, for every year:
- **New codes:** words for C34, E17 and C35 in every year, and for C28, C29 and E14 in 2022 to 2026. Take each reason from the approved mappings.
- **"Planning Act money"** in the shared words for C19 and R20 (pbrief-009, Part 1, item 7a; Approval, question 5).
- **The corporate fees note,** worded as in Part 1, item 7b: probably mostly parking tags for 2019 to 2024, unexplained for 2025 and 2026.
- **Toronto Water and Solid Waste before 2022,** the backward note in 2022 to 2026 (Part 1, item 3).
- **The larger Exhibition Place pair,** 2022 to 2026, kept as published and disclosed as unexplained (Approval, question 3), where the spreadsheet already mentions the pair.
- **The agreed terms,** and "added row" instead of "balancing" for 2026.
- **The cbrief-010 wording** for 2025 and 2026.
- **The Changes sheet** for each year, as listed in pbrief-009, Part 3, brief B, with this year's figures from `output/`.

Check every sentence you change against `output/` and the approved mappings. Check words like "all", "only" and "none" against the rows. The reviewed-by note has to stay true after the review and after publishing.

### Part 3: build

Build the eight drafts with `scripts/export_products.py`, one year at a time, so that only one copy of LibreOffice runs. The published files stay put: the script refuses to overwrite them. Don't rebuild a year after the Report gives its checksum.

**Checks**
- The script's own comparison with `output/` passes for every year, and a separate throwaway script agrees: the rows, revenues, expenses, surplus and balance of each draft against `output/{year}.statement.csv`.
- Every draft has a Rules sheet, and its rows and dollars by code add up from the Rows sheet (the throwaway script).
- Each Changes sheet lists the changes for its year in pbrief-009's list, and nothing else that moved. Compare each draft with its published revision cell by cell (the planner's `/private/tmp/claude-501/s/496200254029/scratchpad/cmpods.py OLD NEW`, if you can read it, or your own) and explain every difference in the Report.
- The two break tests.
- A table with one row per year: file, sha256, rows, surplus, Rules sheet present, Changes sheet items.

**Output:** `scripts/export_products.py`, `scripts/product_notes.py`, eight new `.ods` files in `data/products/`, this brief's Report. Lessons for the skill go in the Report, not the skill (cbrief-031 has the skill).

**Out of scope:** `docs/`, `mappings/`, `output/`, `working/`, `ai-scripts/check_page.py`, `revisions.csv` (except that the script reads it), Drive, the skill, `sessions/agenda.md`, `CLAUDE.md`.

**Done when:** the eight drafts exist with the checks above passing, the Report has the per-year table, and the session has committed and pushed the files it changed, by name. Use `git -c http.postBuffer=20971520 push` for the .ods files. Tell the planner when you finish.

## Report

- **Model and usage:** Claude Opus 5.5. No `/usage` reading was taken at the start or end. The session filled its context and was summarized once, so it was a large session.

- **Built:** eight drafts, all checked. None is listed as published or uploaded.
  The drafts were rebuilt at 19:27 to 19:34 on 2026-12-20 for Henrik's decision 1 (see "Decisions", below), and checked again. These are the new checksums. The first set, in commit 51ff8ad, is replaced.

  | Year | File in `data/products/` | sha256 | Rows | Operating surplus, $ | Rules sheet | Changes items |
  |---|---|---|---:|---:|---|---:|
  | 2019 | `2019.pro-forma-normalized-statement.revision-2.ods` | `9814ba077caef3bde496eab8506607cec2bc640f99222f26564ebc6bfa3f785f` | 19,434 | 1,691,886,611.49 | yes (also in rev. 1) | 8 |
  | 2020 | `2020.pro-forma-normalized-statement.revision-2.ods` | `18ebdd418f94b79f4c9b98822292de70472109cd3ca28b580e06d4eb920b2690` | 17,788 | 1,821,276,042.69 | yes (also in rev. 1) | 8 |
  | 2021 | `2021.pro-forma-normalized-statement.revision-2.ods` | `86ccbba0e409ca84c4e7f4eed65d08749947af37904fd99cfc58125dfa4d52f8` | 17,133 | 1,953,456,641.56 | yes (also in rev. 1) | 9 |
  | 2022 | `2022.pro-forma-normalized-statement.revision-2.ods` | `135aff129f50e8a4e9bd2adf2e5ba7e310150a41f4d8de7d8e97cbb8a3717839` | 19,724 | 2,007,610,831.70 | yes (also in rev. 1) | 14 |
  | 2023 | `2023.pro-forma-normalized-statement.revision-2.ods` | `44b48bee6cbbd6b82304d2fae34247f45be5ffcd04acae502ba9d61192421c7c` | 20,137 | 2,123,228,483.02 | yes, new | 14 |
  | 2024 | `2024.pro-forma-normalized-statement.revision-2.ods` | `2b182acd4b1765a65ad49ea82742622fc5529fe63d2d732f6522daf4e03097e6` | 18,595 | 1,638,901,426.54 | yes, new | 12 |
  | 2025 | `2025.pro-forma-normalized-statement.revision-2.ods` | `792c26ceffd478df1c5e17240409731863a171db744a60768492b7129cac6c2a` | 20,562 | 1,817,218,349.76 | yes, new | 16 |
  | 2026 | `2026.pro-forma-normalized-statement.revision-3.ods` | `159c8e87e36a53e39c5853dcec0c9850000eaaab1fd4cc8fd1944c8cb8573f91` | 18,044 | 1,249,120,858.94 | yes, new | 16 |

  "Changes items" counts the bullets for the new revision, not counting the last one, which gives the number of figures moved (63 to 88 a year) and of rows with a different label, group or rule (26 to 41).
  The surplus is the same as in each year's published revision.

  **`scripts/export_products.py`**
  1. **Stop 1:** the script stops when a year leaves out a code that its rows use, even if the year's own block has words for it.
  2. **Stop 2:** the script stops when a year has its own step for part of a shared step and a code kept from that step has only the shared words. This is narrower than the brief; see "What the brief got wrong".
  3. **The "Why" heading** on the Rules sheet is indented like its text.
  4. **Rules sheets:** the script already built one for every year. 2023 to 2026 get one for the first time, because their published revisions came before it.
  5. **Group totals to the cent:** `group_rows()` allows a difference of up to a cent from `expected_amount`, as `normalize_year.py` does. It was the only exact comparison of `output/` amounts with the mappings. The script's other checks against `output/` already had a tolerance.
  6. **Shared figure sets:** `check_words()` now treats a shared block whose name ends in `_FIGURES` (such as `CURRENT_FIGURES`) as a figure set. Before, it read the figure definitions as text and stopped on them.
  7. **A "dollars" figure kind** gives amounts to the cent, and whole amounts without cents (for example "$969,110").
  8. **Changes texts** can contain figures.
  9. **The Statement's source line** now says "These are approved budget amounts, not actual results."

  **`scripts/product_notes.py`**
  - **New codes:** words for C34, E17 and C35 in every year, and for C28, C29 and E14 in 2022 to 2026.
  - **Planning Act money:** shared words for C19 and R20.
  - **Corporate fees:** the note on fees in the corporate accounts for 2021 to 2024, with the row and the source of the parking tag figure (2023: budget book, PDF p. 103; 2022: Briefing Note 5, PDF p. 2; 2021: Briefing Note 2, PDF p. 2). 2019 and 2020 already had it. 2025 and 2026 say that the fees can't be explained as parking tags.
  - **To capital:** the backward note in 2022 to 2026.
  - **The larger Exhibition Place pair:** disclosed as unexplained in 2022 and 2023, the two years whose sheets mention it.
  - **Agreed terms and cbrief-010 wording.**
  - **Open items:**
    - A new item, "Money from City agencies and boards" (helper `boards()`). It replaces each year's old item on money from boards or "Cont - Local Boards", and the CreateTO item.
    - "Payments labelled from and to 'current'" in 2022 and 2023 (helper `from_current()`). It states facts only.
    - The 2019 to 2023 items on Exhibition Place's "municipal" grant are gone, because C34 now takes the grant out.
    - In 2019 and 2020, "Other revenue in Capital & Corporate Financing" is down to two rows, because its boards row is now C35.
  - **Offsets:** the shared note on the Statement adds the C35 amount.
  - **Changes lists:** each year has its own.
    - New shared items: `CHANGE_GRANT_ITEM`, and `CHANGE_GRANT_R18` for 2019 and 2020 (below).
    - `WORDING_ONLY` goes to 2025 and 2026 in full. 2022, 2023 and 2024 get items 5 (the 'Debt Charges' naming) and 6 (the Open items layout).

- **Check results:** all pass.
  - **The script's own comparison:** every year's rows and totals match `output/` (counts in the table above; 224 to 259 totals a year).
  - **Throwaway check** (`verify.py`, reading the cell values of each .ods), every year:
    - Every Rows-sheet row matches `output/{year}.normalized-budget.csv` in amount, counted-as type, statement line, change rule and group rule.
    - Revenues, expenses, surplus and balance from the Rows sheet match `output/{year}.statement.csv`. The balance is 0.00, 0.00, 0.00, 0.12, −0.03, −0.41, 0.13 and −0.24 for 2019 to 2026, as in `output/`.
    - The Statement sheet's lines match `output/{year}.statement.csv`, 23 to 25 a year. The Balance line is left out of this check because it is rounded to thousands by design; its cents are in its note.
    - On the Rules sheet, every code's rows and dollars (62 to 71 codes a year) add up from the Rows sheet. No code on the Rows sheet is missing from the Rules sheet.
  - **Rows compared with the published revision:**
    - Every row that changed is a C35, C34, C28 or C29 row. No City label or amount changed.
    - C35 rows move from revenue to Offsets: 22 to 34 rows a year, $29.0M to $36.0M.
    - The C34 row moves from All other revenue to Outsourcing (E17), at −$969,110.
    - In 2022 to 2026, C28 and C29 rows move to Internal charges (E14). In 2022, 7 C29 rows come from Grants (E08).
  - **Text compared with the published revision:** every sheet of every year was compared line by line. Every difference is either on that year's Changes sheet or follows from an item on it:
    - totals, shares and counts;
    - the new step lines on From City to normalized;
    - the Internal charges line in 2022 to 2026, which replaces the sentence "Charges between City divisions aren't shown";
    - the C&CF item in 2019 and 2020;
    - where the page breaks fall on Open items.
  - **Gaps found by that comparison:**
    - **R18 in 2019 and 2020:** its reason still said "one row is probably the City's own money (see Open items)". That row was the Exhibition Place grant, so the sentence was out of date. I removed it, and the 2019 and 2020 Changes sheets now say so.
    - **2022 Changes list:** it was missing the 'Debt Charges' naming and the Open items layout. 2022 revision 1 was built at 09:09, before the page-break code came in at 13:38 (commit 4eadf22). Both items are now on the list.
    - I rebuilt 2019, 2020 and 2022 after these fixes and checked them again.
  - **The Open items layout:** revision 1 of 2022, 2023 and 2024 has no page breaks on Open items, and its column D heading has the old style. Revision 2 has both. 2019 to 2021 already had them.
  - **Break tests**, on copies of the notes (nothing written):
    - *Stop 1:* 2020 with J03 added to its left-out codes: "STOPPED, nothing written: the 2020 notes leave out codes that its rows use: ['J03']".
    - *Stop 2:* 2019 without its own J03 words: "STOPPED, nothing written: the 2019 notes have their own step for part of "Add the surpluses of Water, Waste and Parking", so these codes need words of their own too: ['J03']".
    - *Controls:* 2019 and 2020 unchanged both run without a stop.
  - **`check_words()` and the year checks** pass for all eight years.
  - **Google's rounding:** this could only be tested on a file already in Google, so I used Google's .ods download of 2022 revision 1.
    - Compared with our file, 71 cells are off by half a cent or more: 46 on By City category and 25 on Rules, at most $1.10.
    - All of them are formula cells. Typed numbers come through exact.
    - The errors don't fit a simple rounding to 10 digits, so I can't predict them cell by cell.
    - Opening Google's .xlsx download in LibreOffice doesn't recalculate it. Excel probably does (the file has an empty calculation setting), but that wasn't tested.
    - The drafts have the same kind of cells: dollar totals of $100M or more in By City category columns C to F, and Rules column E with its totals. Our own .ods files are exact.
    - I found no formula that Google is sure to download exactly. See "Decisions".
    - So, by decision 1 (A), By City category and Rules now say: "Downloads from Google Sheets can round the amounts on this sheet by up to about $1. The .ods file in the Products folder is exact." "Up to about $1" is measured only on 2022 revision 1; a model of rounding to 10 digits picks out the same 71 cells but predicts errors up to about $4.80.
  - **What the planner should check after uploading:**
    - In each Google Sheet, download it as .xlsx and as .ods.
    - Compare By City category columns C to F, and Rules column E (Dollars, including "Total, change rules" and the group-rule total), with our .ods.
    - The Statement, From City to normalized, Inside each group and Open items sheets are in millions, so they aren't affected.
    - If any error is much over $1, the line on those two sheets needs a larger figure before the revision is published.

- **What the brief got wrong:**
  - **Stop 2, as worded,** would stop every year. C14 and C15 (also C16 in 2026) have shared words but no shared step, so every year "falls back on the shared words" for them. Those words are true for every year.

    | Years | Codes that would stop the build |
    |---|---|
    | 2019–2022 | C15 |
    | 2023–2025 | C14, C15 |
    | 2026 | C14, C15, C16 |

    The stop I built covers the case the cbrief-029 break test found: a year with its own step for part of a shared step.
  - **"Nothing else that moved":** pbrief-009's list leaves out two results of its own changes.
    - Once C34 takes the Exhibition Place grant out, its open item goes, and so does the mention of it in R18 in 2019 and 2020. The Changes sheets list both.
    - The Internal charges line in 2022 to 2026 replaces the sentence on charges between divisions. That is part of the "current" item.
  - **The agenda's "off by up to $1"** for Google's downloads is right for 2022: the largest error is $1.10.

- **Left out, and why:**
  - I didn't upload anything or list anything as published. That needs approval.
  - I didn't test Excel's recalculation on opening, because it can't be run here.
  - **The E02 group name,** "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses", doesn't mention the C35 money that is now in the group. The Statement's Offsets note, the step on From City to normalized and the Rules sheet all explain it. The name comes from the approved groups, so I left it.

- **Decisions:** the report first asked Henrik three questions. His answers of 2026-12-20 came through the planner session, not from Henrik directly.
  1. **Google's downloads: (A).** Keep the formulas and add a line to By City category and Rules. The options were:
     - (A) Keep the formulas and add the line.
     - (B) Write the large dollar totals as typed values, with a formula next to each that checks it against the rows.
     - (C) Show the totals as text with `TEXT()`.

     What I did:
     - **The line:** "Downloads from Google Sheets can round the amounts on this sheet by up to about $1. The .ods file in the Products folder is exact."
     - **"Products folder", not "Data folder":** the planner's message said "Data folder", but the Drive folder the files are uploaded to is named "Products".
     - **Where the line is:** in `export_products.py` (`GOOGLE_ROUNDING`), not in `product_notes.py`. `check_words()` stops on any amount in the words, and this line is about Google, not the budget, so it has no figure to check it against.
     - **The Changes item:** each year's Changes sheet has a new item (`CHANGE_GOOGLE`). It says "slightly", with no amount, for the same reason.
     - **Rebuild and checks:** all eight drafts were rebuilt and checked again:
       - every year's rows and totals match `output/`, and `verify.py` agrees;
       - the surpluses are unchanged;
       - the text comparison with the first drafts shows only the build time and the two new lines;
       - the links on the Rules sheet still point to their files;
       - each Changes count is one higher.
  2. **Stop 2:** keep it as built.
  3. **The E02 name:** no change. "Recoveries" in it already covers C35, which is filed as Recoveries. Not a follow-up.

  No decisions are still needed.

- **What the skill should learn:**
  - **Compare against the published revision, sheet by sheet, before the Changes list is final.** Compare the layout as well as the text: page breaks and heading styles. To find which revisions predate a layout change, compare each revision's build time with the commit that changed the code (`git log -L`).
  - **When a rule takes a row out, search all the year's words for it,** not just its open item: the reasons for group rules, the step reasons and the notes. Search for the row number and for phrases such as "one row".
  - **Don't pair up amounts that are only nearly equal.** A draft explained the 2022 "current" payments as debt payments because two programs paid about the same amount, but the amounts don't match ($1.65M against $1.48M). State what the rows show.
  - **A shared set of figures goes in a block whose name ends in `_FIGURES`,** so that the word check knows it holds figures.
  - **When a stop is built to catch one failure, run it against every year before tightening it,** to see what else it would catch.

## Review

_(Reviewed with cbrief-030, 031 and 033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
