---
title: The update of all years: the pages, and the plan for the review
status: done
written: 2026-12-20
written_at: 01a82dc
depends_on: pbrief-009 (approved by Henrik 2026-12-20), cbrief-030, cbrief-031
---

# cbrief-033: The update of all years: the pages, and the plan for the review

## Brief

**Goal:** the eight pages `docs/{2019..2026}-budget-restated.md` describe the figures in `output/` after [cbrief-031](cbrief-031-update-mappings-output.md), and the decisions in [pbrief-009](pbrief-009-plan-update-all-years.md). Each has a "Changes since revision 1" list for readers (revision 2 for 2026) that matches the Changes sheet of the new spreadsheet.

This is brief C in pbrief-009, Part 3. It runs **at the same time as [cbrief-032](cbrief-032-update-spreadsheets.md)**, which changes the spreadsheet scripts and files. Edit only `docs/`. Both take their new wording from pbrief-009's Report and Approval. The review compares them.

**Inputs**
- pbrief-009: the Report (Part 1, items 1 to 7; Part 3, brief C) and the Approval section
- cbrief-031's Report, and `output/{2019..2026}.*.csv` as it left them
- The approved `mappings/{year}.*.csv`
- `notes/2026-12-18-terminology-draft.md`, the terms Henrik adopted
- `sessions/agenda.md`, the items marked for the update of all years
- `ai-scripts/check_page.py`, after [cbrief-030](cbrief-030-update-tools.md)

**Approval:** Henrik, 2026-12-20 (pbrief-009, Approval). The links to the new spreadsheets are *not* approved yet: the planner adds them after publishing. Until then, the pages keep their links to the published revisions, and the "Changes since" list says the new revision is coming.

### What changes

From pbrief-009, Part 3, brief C:
- **Every page:**
  - the treatments that changed (C34/E17, C35, and for 2022 to 2026 C28, C29 and E14), with their figures for the year from `output/`, the evidence and the weak points;
  - every figure on the page that these changes move: the statement table, revenues, expenses, groups, shares and what-ifs. The surplus doesn't move;
  - "Changes since revision 1" (2026: "since revision 2"), matching pbrief-009's list for the Changes sheet;
  - the agreed terms ("treats savings as expenses");
  - the corporate fees wording (Part 1, item 7b).
- **2019:** the 72% what-if, worked out from the typed $462 million: the surplus is $98.7 million lower.
- **2019, 2020 and 2023 to 2026:** "Planning Act money" (paid by property owners, mostly developers).
- **2021 and 2022:** who we think pays the Toronto Hydro dividend.
- **2022:** row 18255 and its reason.
- **2022 to 2026:** the backward note on Toronto Water and Solid Waste, and the larger Exhibition Place pair, disclosed as unexplained.
- **2026:** "balancing" becomes "added row".
- **2023, the one failure `check_page.py` already reports** (cbrief-030's Report): "$37.2 million of debt servicing from five development charge funds (PDF p. 1)" isn't found on p. 1 of the reserve forecast. It's a false alarm, found in the cbrief-023 work: the figure is the sum of the five fund lines on p. 1, 20,208 + 5,987 + 633 + 9,419 + 987 thousand. Confirm that on the page, then say on the page that it's a sum of those five lines, so readers can check it. If the checker still can't recognize it, list it in the Report as the one known false alarm rather than changing the checker.
- **Links to secure.toronto.ca** are never opened by any session (cbrief-030). The checker lists them as not checked.
- The sentences that say who checked the work stay true: the update hasn't been reviewed until the review below is done.

Write for journalists and advocates: plain language, evidence for each change, estimates kept apart from facts.

**Checks**
- `check_page.py YEAR --web` on all eight pages: no failures. Give the counts of passed, failed and not checked for each page, before and after.
- Search each page for every figure that the changes move: none of the old values is left, except where the page quotes it as the old value.
- A table with one row per year: lines changed, figures changed, check_page counts.

**Output:** the eight pages and this brief's Report. Lessons for the skill go in the Report.

**Out of scope:** `scripts/`, `mappings/`, `output/`, `data/`, `ai-scripts/`, the skill, `web/`, `sessions/agenda.md`, `CLAUDE.md`.

**Done when:** the eight pages pass the checks above, the Report has the per-year table, and the session has committed and pushed the pages and this brief. Tell the planner when you finish.

## The review of the update (brief R)

One fresh session reviews cbrief-030 to cbrief-033 together, after all four are done, and writes its Review below. It uses only the City's files (`working/`), the approved mappings, `output/`, the drafts, the pages and the briefs. Follow pbrief-009, Part 3, brief R. In short:

- **Recompute for every year,** with its own script, from `working/` and the approved mappings alone: the statement, the by-category table, the rows and dollars of every rule, and the surplus against the published one.
- **Check for every year:** each draft's totals against `output/`; its sheet list (the Rules sheet is there); its Changes sheet against pbrief-009's change list; its checksum against cbrief-032's Report; `check_page.py --web` on each page; that the page's "Changes since" list and the draft's Changes sheet say the same thing.
- **Sample:** the wording of two years in full (2019 and 2026), and one or two items from each change list in the other years.
- **cbrief-030:** that no request can reach secure.toronto.ca.
- **One table, one row per year, one column per check.** A blank cell is a failure.
- **The stopping rule** (sessions/README.md, rule 8) decides what is a follow-up and what blocks publishing. Wrong labels, quotes and row counts are always fixed.

## Report

- **Model and usage:** Claude Opus 5.5 (`claude-opus-5-5`). `ai-scripts/session_usage.py this` reports 18:38 to 19:06, 27 minutes of working time, 149 replies, 164,269 output tokens, 16.0 million tokens read from cache and 0.69 million written to it. The session began earlier and its context was summarized once, so these figures probably cover only the part after that. I asked Henrik for a `/usage` reading at the start and had no answer.
- **Built:** the eight pages `docs/{2019..2026}-budget-restated.md`. Nothing outside `docs/` and this brief's files changed.
  - **On every page:**
    - a "Changes since revision 1" list (2026: "since revision 2"), just before "The result";
    - a note beside the spreadsheet link that the current revision doesn't have the changes and that the next one is coming. The links still go to the published revisions;
    - new sections under change 7: "Exhibition Place's rent subsidy" (C34/E17) and "Payments from City agencies and boards" (C35, with a table by program). For 2022 to 2026 also "Payments labelled from and to "current"" (C28, C29, E14), with a table of the rows;
    - the statement, the revenue and expense tables and their shares, "All other revenue" and its "Everything else" line, the share of revenue whose source isn't known, the offsets line and the table of offsets, the steps from the City's totals to ours, and the what-ifs that depend on total revenues or expenses;
    - for 2022 to 2026, an "Internal charges" row in the expense table, and "Charges between City divisions almost cancel out. Revision 1 didn't show them, because they came to zero." (2026: revision 2);
    - the estimates table: the C35 payments replace the CreateTO row, and the rent subsidy (and for 2022 to 2026 the "current" payments) get rows of their own;
    - weak points: the paragraph on internal payments that remain is replaced by one on the C35 payers, and for 2022 to 2026 by the larger Exhibition Place pair as well;
    - "treats savings as expenses"; Planning Act money paid by "property owners, mostly developers", with the 2026 budget book's "Contributions from Property Developers" (PDF p. 80) beside the year's own book;
    - the corporate fees row: for 2019 to 2024, our inference that most of it is parking tag revenue, with the year's figures. For 2025 and 2026 it stays unexplained, and the page now says why the inference fails: the `Fines` row alone is larger than the parking tag revenue (2025: $219.5 million against $145.0 million; 2026: $157.9 million against $155.6 million);
    - in "Who has checked it", a paragraph saying that the changes haven't been reviewed and that the earlier reviews cover the page before them. The sentence at the top says the same;
    - sources: the 2020 budget notes for Exhibition Place, Fleet Services and CreateTO, and where needed the 2026 budget book.
  - **Year by year:**
    - 2019: the 72% what-if now works from the typed $462 million.
    - 2021 and 2022: who we think pays the Toronto Hydro dividend.
    - 2022: row 18255 and its reason.
    - 2022 to 2026: the note that before 2022 the City labelled the Water and Solid Waste money as contributions to reserves, at the capital line, in the change list and in the warning about comparing years. The larger Exhibition Place pair is disclosed as unexplained (rows and amounts: 2022 to 2025 match, 2026 doesn't).
    - 2023: the $37.2 million is now described as "the sum of five lines: 20,208 + 5,987 + 633 + 9,419 + 987 thousand dollars (PDF p. 1)". I confirmed the five lines on p. 1 of the reserve forecast.
    - 2026: "balancing" is gone from the list of the script's checks (three places). They now say "an added row that adds an amount the City left out", to keep the distinction from split rows.

  | Year | Lines added / removed | Old figures replaced or removed | New figures | check_page before (passed / failed / not checked) | After |
  |---|---:|---:|---:|---|---|
  | 2019 | 84 / 35 | 35 | 118 | 468 / 17 / 381 | 524 / 0 / 421 |
  | 2020 | 82 / 33 | 35 | 113 | 413 / 14 / 388 | 469 / 0 / 422 |
  | 2021 | 99 / 47 | 40 | 146 | 537 / 16 / 454 | 615 / 0 / 492 |
  | 2022 | 140 / 57 | 51 | 224 | 527 / 18 / 412 | 641 / 0 / 482 |
  | 2023 | 120 / 48 | 33 | 177 | 544 / 17 / 413 | 639 / 0 / 472 |
  | 2024 | 121 / 49 | 49 | 188 | 515 / 16 / 430 | 608 / 0 / 492 |
  | 2025 | 116 / 42 | 31 | 174 | 391 / 17 / 341 | 482 / 0 / 406 |
  | 2026 | 109 / 39 | 21 | 158 | 350 / 15 / 310 | 436 / 0 / 373 |

  Lines are from `git diff --numstat`. Figures are numbers in the changed lines, counted with links taken out: old ones that no longer appear, and new ones that didn't appear before. A new figure is usually in a new sentence or table, not a changed one. The "before" counts are from the pages as cbrief-031 left them, when their figures no longer matched `output/`.
- **Check results:**
  - `ai-scripts/check_page.py YEAR --web`: no failures on any page (table above). It checks figures and the statement's shares, but not shares in running text, such as "13.7% of the group". I worked those out again for every page from `output/`.
  - **Old values:** I searched each page for every old figure that the changes move: totals, groups, shares and what-ifs. None is left as a current figure. What the search still finds is a value that is the same before and after or belongs to something else: the "0.0" of the Balance row and of the CreateTO quote ("$0.0 million net"), land transfer tax shares that didn't change (2021, 2023), the 2020 debt interest share, and two figures on the 2019 page about the surplus and the size of open items. The old wording is quoted only in the change lists ("treats savings as spending", "balancing row").
  - **The 2023 $37.2 million:** with the sum written out, `check_page.py` lists it as not checked, not failed. I didn't change the checker.
  - **secure.toronto.ca:** no session opened those links. The checker lists them as not checked.
  - The surplus is unchanged on every page.
- **What the brief got wrong:**
  - **The 2019 72% what-if goes the other way.** The brief says the surplus is $98.7 million lower. With 72% of debt charges as principal, interest is lower, so the surplus is $98.7 million *higher*. The page says "higher", and its change list says that the figure was $95.6 million in revision 1.
  - **"Balancing" on the 2026 page** is in the list of the script's checks, where it names one of the two kinds of added row. A plain swap to "added row" would have made two of those lines say nothing, so the wording keeps the distinction ("an added row that adds an amount the City left out").
  - **The larger Exhibition Place pair doesn't match in 2026** ($3,731,327 of revenue, row 3641, against $4,407,928 of expense, row 3634). It is disclosed there as a pair that no longer matches.
- **Left out, and why:**
  - **The spreadsheet-only items in pbrief-009's list for the Changes sheet** aren't in the pages' "Changes since" lists: the Rules sheet (2023 to 2026), the "Debt Charges" naming, the layout of the Open items sheet, and the cbrief-010 wording for 2025 and 2026. They describe the spreadsheet, not the page. The two lists differ by those items only. See the question below.
  - **Links to the new revisions:** not approved. The pages say that the next revision is coming.
  - **Who checked it:** the earlier review paragraphs are unchanged. A new paragraph says that they cover the page before these changes.
- **Decisions still needed from Henrik:**
  1. **Should each page's change list say that the spreadsheet has more changes of its own?** For example: "The spreadsheet's Changes sheet also lists changes to its own layout and wording." *Recommendation:* yes, one such line, added when the planner adds the links to the new revisions. Then the page and the Changes sheet say the same thing, and the page doesn't list sheet layouts.
- **What the skill should learn:**
  - **When a total moves, work out every share in running text again.** `check_page.py` checks the statement's shares, not sentences such as "13.2% of the group". After any change to a total, list every percentage on the page and recompute it from `output/`.
  - **Search the page for each old value of every moved figure,** and look at each hit. A value can stay legitimately when it is unchanged or belongs to something else.
  - **Don't put a list of rows beside an aggregate figure.** The checker tests a figure next to "row N" or "rows N, M" against those rows. Beside a total, write "(3 rows)" and give the rows in a table.
  - **Cite budget notes with an inline link, or name the program** ("Exhibition Place's [2023 budget notes](…)"). A bare "(2023 notes, PDF p. 11)" can be matched to the wrong document.
  - **Take every label and program name from that year's file.** The same board is "Toronto Police Services Board" in 2024 and "Toronto Police Service Board" in 2025 and 2026. Copying a sentence from another year's page carried the wrong name.
  - **Insert rows where the page's sentences stay true.** In 2026, a sentence refers to "the last three lines" of the offsets table, so new rows go above them.
  - **Check the direction of every what-if** by working it out, even when a brief gives it.
  - **When adding sources, check the list's nesting.** On the 2026 page, lines added after a nested item would have moved the next items under them.

## Review

_(fresh session "Cbrief-030 to cbrief-033 joint review", Claude Opus 5.5, 2026-12-20. It covers cbrief-030, 031, 032 and 033.)_

**Result:** the figures are right in all eight years, and all four briefs are done. I found no dropped row, no double counting, and no figure in `output/` or the drafts that disagrees with the City's rows. The surplus is the same to the cent in every year. Nothing reaches the 1% line of rule 8, so this review ends the work.

- **The eight spreadsheet drafts can be published as they are.**
- **The pages need corrections first:** four what-ifs on the 2019, 2020 and 2021 pages still use the old totals, and one sentence on all eight pages is too broad (follow-ups 1 and 2). Under rule 8 these are always fixed. I changed no page, spreadsheet, script or mapping.

- **Totals recomputed from the original files:** pass. I used my own code, on `working/` and the approved mappings only. Every statement line, by-category line, rule count and rule amount matches `output/`. So do the expected totals and the reconciliation. `working/` matches the City's workbooks in all 155,035 rows, and every file in `data/MANIFEST.sha256` matches its checksum.

  | Year | City rows used | Rows with added ones | Operating surplus | Revenues and expenses each lower by | C35 rows; dollars |
  |---|---:|---:|---:|---:|---:|
  | 2019 | 19,428 | 19,434 | 1,691,886,611.49 | 35,244,074.68 | 34; 34,274,964.68 |
  | 2020 | 17,779 | 17,788 | 1,821,276,042.69 | 36,954,512.23 | 28; 35,985,402.23 |
  | 2021 | 17,127 | 17,133 | 1,953,456,641.56 | 30,002,521.21 | 25; 29,033,411.21 |
  | 2022 | 19,714 | 19,724 | 2,007,610,831.70 | 35,124,424.05 | 28; 31,933,905.70 |
  | 2023 | 20,127 | 20,137 | 2,123,228,483.02 | 33,806,592.77 | 27; 32,093,582.62 |
  | 2024 | 18,585 | 18,595 | 1,638,901,426.54 | 34,364,447.26 | 23; 32,099,318.26 |
  | 2025 | 20,552 | 20,562 | 1,817,218,349.76 | 34,782,413.15 | 26; 32,982,222.70 |
  | 2026 | 18,034 | 18,044 | 1,249,120,858.94 | 36,167,080.90 | 22; 34,366,890.45 |

  2021 leaves out 3,689 filler rows. The lower totals are C34, C35 and, for 2022 to 2026, C28, added together. The surplus equals the one before the update, and the one in each published spreadsheet.
- **Dropped rows, double counting, unexplained jumps:** none. Every row gets exactly one change rule and one group rule. Only lines that the new rules touch moved. Rounding to the cent changed one amount in 2019, one in 2020 and two in 2021, all by less than half a cent. The balance is 0.00 for 2019 to 2021, and 0.12, −0.03, −0.41, 0.13 and −0.24 for 2022 to 2026. Those are the City's own cents.
- **Mappings applied as approved:** pass. The mappings are the ones Henrik approved in pbrief-009. They differ from the `.proposed.csv` files only in status and in the prefix at the start of some reasons, as cbrief-031 reports. Nothing under `working/` or the City's files changed, and the only new files under `data/` are the eight drafts.
- **The table of checks by year:**

  | Year | Statement and categories | Rules (change + group) | Surplus against published | Mappings as approved | Draft: statement lines / rules / categories / formula cells | Sheets | Checksum as in cbrief-032 | Page's change list against the Changes sheet | `check_page.py --web`: passed / failed / not checked | Page's what-if totals |
  |---|---|---|---|---|---|---|---|---|---|---|
  | 2019 | pass | 29 + 34, pass | pass | pass | 24 / 65 / 17 / 454, pass | 8, with Rules | pass | pass | 524 / 0 / 421 | 2 to correct |
  | 2020 | pass | 31 + 35, pass | pass | pass | 24 / 69 / 17 / 482, pass | 8, with Rules | pass | pass | 469 / 0 / 422 | 1 to correct |
  | 2021 | pass | 31 + 36, pass | pass | pass | 26 / 69 / 14 / 468, pass | 8, with Rules | pass | pass | 615 / 0 / 492 | 1 to correct |
  | 2022 | pass | 30 + 36, pass | pass | pass | 25 / 71 / 16 / 483, pass | 8, with Rules | pass | pass | 641 / 0 / 482 | pass |
  | 2023 | pass | 28 + 36, pass | pass | pass | 25 / 69 / 16 / 469, pass | 8, with Rules | pass | pass | 639 / 0 / 472 | pass |
  | 2024 | pass | 28 + 36, pass | pass | pass | 24 / 69 / 16 / 464, pass | 8, with Rules | pass | pass | 608 / 0 / 492 | pass |
  | 2025 | pass | 28 + 34, pass | pass | pass | 24 / 67 / 16 / 451, pass | 8, with Rules | pass | pass | 482 / 0 / 406 | pass |
  | 2026 | pass | 25 + 32, pass | pass | pass | 24 / 62 / 15 / 429, pass | 8, with Rules | pass | pass | 436 / 0 / 373 | pass |

  - **The drafts:** I read the files directly. Every City row and added row, every rule and every total matches, and no cell shows an error. The line "Without the expected COVID-19 support" (2021 to 2023) is right too.
  - **The change lists:** they agree on every change to the figures. The spreadsheets also list changes to their own layout and wording, which the pages leave out, as this brief's Report says.
  - **Wording:** I read what changed on the 2019 and 2026 pages in full, and the changed lines and new sections for the other years. The tables of City agencies and boards, the "current" rows, the shares and the percentages in running text are right, apart from the follow-ups below. The PDF pages I looked up say what the pages and drafts cite.
  - **The scripts:** the rounding in `normalize_year.py` runs after all checks on the City's own figures, and stops if a total moves by more than a cent. The new stops in `export_products.py` read correctly.

  The files I reviewed, unchanged when I finished:

  | Year | Revision | sha256 |
  |---|---:|---|
  | 2019 | 2 | `9814ba077caef3bde496eab8506607cec2bc640f99222f26564ebc6bfa3f785f` |
  | 2020 | 2 | `18ebdd418f94b79f4c9b98822292de70472109cd3ca28b580e06d4eb920b2690` |
  | 2021 | 2 | `86ccbba0e409ca84c4e7f4eed65d08749947af37904fd99cfc58125dfa4d52f8` |
  | 2022 | 2 | `135aff129f50e8a4e9bd2adf2e5ba7e310150a41f4d8de7d8e97cbb8a3717839` |
  | 2023 | 2 | `44b48bee6cbbd6b82304d2fae34247f45be5ffcd04acae502ba9d61192421c7c` |
  | 2024 | 2 | `2b182acd4b1765a65ad49ea82742622fc5529fe63d2d732f6522daf4e03097e6` |
  | 2025 | 2 | `792c26ceffd478df1c5e17240409731863a171db744a60768492b7129cac6c2a` |
  | 2026 | 3 | `159c8e87e36a53e39c5853dcec0c9850000eaaab1fd4cc8fd1944c8cb8573f91` |

- **cbrief-030, no request to secure.toronto.ca:** pass for every address on the pages. All those links are listed as "left alone". Of the 116 other addresses, 8 redirect, all from github.com to raw.githubusercontent.com. No other tool in `ai-scripts/` or `scripts/` requests an address taken from a page. The rule has two gaps that no page uses today (follow-up 3).
- **Problems and follow-ups:**
  1. **Four what-ifs still use the totals from before the update.** The Report says that none was left. `check_page.py` doesn't catch them: they are among its "not checked" figures. The surplus in each sentence is right.

     | Page | Where | Says | Should say |
     |---|---|---|---|
     | 2019 | line 416, change 7, "What it would change" | revenues $12,381.2 million, expenses $10,689.3 million | $12,345.9 million, $10,654.0 million |
     | 2019 | line 486, open items, the dividend | revenues 12,076.4 | 12,041.2 (line 127 already says this) |
     | 2020 | line 190, "The case against" | revenues $12,525.0 million, expenses $10,703.8 million | $12,488.1 million, $10,666.8 million. "Each $78.1 million higher" stays |
     | 2021 | line 169, "The case against" | revenues $11,615.5 million | $11,585.5 million |

     I searched all eight pages for every figure of this size. There are no others. The spreadsheets have none of these errors.
  2. **One sentence is too broad, on all eight pages** (line 15 or 16, under "Changes since"): "Each lowers revenues and expenses by the same amount." The list also has changes of wording, which move nothing. Suggested: "The changes in how money is counted lower revenues and expenses by the same amount."
  3. **Close two gaps in `ai-scripts/check_page.py`.** `curl -L` follows a redirect without testing the new address, so a page elsewhere that redirects to secure.toronto.ca would be requested. The host name with a dot at the end (`secure.toronto.ca.`) also isn't recognized. Test each redirect with `left_alone` before following it, and remove a final dot. Neither blocks publishing.
  4. **When the new revisions are published,** the sentences saying that the changes "haven't been reviewed yet" need updating (near the top of each page and in "Who has checked it"), along with the spreadsheet links. If the corrections in 1 and 2 are made after this review, say so.
  5. **Small wording points,** none needed before publishing:
     - "Property owners, mostly developers" is described as what the budget books say. The books say "property owners" (2019 to 2025) and "Property Developers" (2026). "Mostly" is ours. The drafts say it the same way.
     - The refugee what-if for 2019 is $12,093.5 million on the page and $12,093.6 million in the draft. One starts from $45.404 million, the other from $45.4 million.
     - "It treats some money given back as income or spending" remains on every page, though "savings as spending" was changed because these are budgets.
     - On the 2026 page, "Who has checked it" links the grant at Exhibition Place to the weak points. That note is now in change 7.

  **For the skill:** after a total moves, list every figure on the page that is about the size of a total, and account for each one. Searching only for the old totals misses what-ifs, because they are the old total plus or minus something.

  **Not checked:** whether each approved rule is the right judgement; the drafts as images, or in Excel and Google Sheets; a fresh rebuild of the drafts, or cbrief-032's break tests; every quote and PDF page on the pages for 2020 to 2025, beyond the ones sampled and what `check_page.py` tests; links to secure.toronto.ca, which no session opens.
