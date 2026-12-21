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

_(added by a fresh session: the review of cbrief-030 to cbrief-033)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **The table of checks by year:**
- **Problems and follow-ups:**
