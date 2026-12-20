---
title: The update of all years: the pages, and the plan for the review
status: waiting (on cbrief-030 and cbrief-031)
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

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session: the review of cbrief-030 to cbrief-033)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **The table of checks by year:**
- **Problems and follow-ups:**
