---
title: Trends that follow codes (services, categories, sub-categories, and programs in the program view), the activity level hidden where it adds nothing, links that keep working, and the trend notes for codes
status: queued (approved by Henrik 2026-12-22, with items 9 to 11 added after the cbrief-039 review)
written: 2026-12-22
depends_on: cbrief-039 (done) and its Review (a4d717a); pbrief-013 and pbrief-014 (codes approved 2026-12-22); Henrik's decisions of 2026-12-22 in sessions/agenda.md
---

# cbrief-040: Trends that follow codes, before the deploy

## Brief

**Goal:** the last dashboard brief before the deploy. Trends follow the approved codes, so a renamed service, category or sub-category stays one line. The program view gets trends by program code. Links made today keep working after later changes. This brief doesn't deploy. A short fresh review follows, then the deploy when Henrik says so.

**Inputs**

- `mappings/codes.programs.csv`, `codes.services.csv`, `codes.categories.csv`, `codes.sub-categories.csv`: all rows approved. Read their `status`, `change` and `from_code` columns. The rule behind them (approved): **a code follows the name; a note follows the contents.**
- `ai-scripts/check_codes.py`: it already matches every row of `working/` and `output/` to a code, at each level. Use the same matching in the exporter, or import it. Don't write a second matcher that could disagree.
- `sessions/pbrief-013-service-codes-2019-2025.md` and `sessions/pbrief-014-category-codes.md`: their Approval sections, and pbrief-014's "Notes redrafted from output/", which are approved word for word.
- `mappings/trend-notes.csv` and the cbrief-039 Report: how notes work now (`kind` break or period, `lines`, `below_lines`).
- `sessions/agenda.md`: the paragraphs "Matching names across years", "Activities" and "Before the deploy, too".
- `web/dashboard/src/url.ts`: the address state.

**Approval:** Henrik, 2026-12-22 ("agreed to all"), item by item as below, including the filing of notes 3, 4 and 6 and the wording in item 6. Items 9 to 11 were added the same day (Henrik, 2026-12-22: "yes"), after the cbrief-039 review. Wording that still goes to Henrik, in the Report: the service notes in item 5, the Conservation Authority note in item 10, the break label in item 10, and the About sentences in item 11.

**Output**

1. **Trends follow codes.**
   - Under By inputs (categories and sub-categories) and under By org units below programs (services), a trend groups the rows by code, not by name, and charts them as programs and statement lines are charted now (up to 6 lines, or the five largest and Other, with ticks).
   - A line's name is the code's display name in the latest year it has. The table under the chart gives each year's published name where it differs, so a reader can see the rename.
   - Codes the approved files mark as $0 placeholders, or the 2021 filler rows (S000, C00, SC00), never show as lines.
   - Activities and commitment items aren't coded. Their trends keep the table, with the reason in the same words as now, adjusted to the level.
2. **Trends by program code in the program view** (Henrik, 2026-12-22, cbrief-039 decision 5). Below the City's total, each program is one line by its code, as under By org units, so a renamed program stays one line there too.
3. **The activity level** (Henrik, 2026-12-22). In the outliner, show a service's activities only where it has two or more named activities, that is, other than "Not assigned". Otherwise skip the level: the service's children are the next level down. Decide per year shown; in a trend, show the level if any year in the range qualifies. "See the rows" and every download keep the activity column. Say in the Report how many services show the level in 2019 and in 2026.
4. **Links that keep working** (Henrik, 2026-12-22).
   - Put a link version in the address: `v=1`.
   - When a selection in the address no longer exists, open the nearest level above it that does, and say so in one plain line. This covers hand-made addresses too, such as `select=Expenses` (cbrief-039 Report: it shows an empty chart with no message).
   - After the deploy, our own labels (statement lines, lens groups, display labels) are fixed. Add the means to translate a later rename: a small table of old names to new, empty for now, read by `url.ts`.
   - Test, and list in the Report: a link to a missing path at each level, a link without `v`, and a link from today's build with `lines=`.
5. **The trend notes for codes.**
   - Add a `codes` column to `mappings/trend-notes.csv` (codes separated by `|`). A note shows on a trend of any code it names, with the same break or period rule as now.
   - Add pbrief-014's approved notes word for word. Notes 1, 2, 7, 8, 9 and 10 are new rows, with the ids pbrief-014 gave. Note 5 is already the `internal-charges-2020` text: add its codes.
   - Notes 3, 4 and 6 share their subject with a statement note. Keep the statement notes as they are, and give the three code notes rows of their own, with ids ending `-codes`, each shown only on the codes it names (Henrik, 2026-12-22). Note 4 quotes Contribution To Capital as $349.5M in 2021, where the statement's To capital line shows $339.2M, so it mustn't show on the statement's lines.
   - Each note's `kind` and `years`: propose them in the Report from the figures in all eight years, as cbrief-039 did. Mark them `proposed`.
   - Service notes, **wording for Henrik**, drafted from `output/` with every amount checked:
     - Engineering Transit Review & Acceptance (S040), 2026: part of the service moved to Development Review (2025 book p.145).
     - Environment & Energy (S042), 2020: the same activities, a much smaller budget.
     - Technology Services, 2025 to 2026: three services end and three begin, and the detailed budget's 2026 split differs from the budget book's.
     - Public Health, 2026: three services end and others take over their work (the 2026 book p.232).
   - The exporter shows only notes whose `status` starts with `approved`, and reports the others. Before the deploy every note must be approved.
6. **The About text.** Once trends follow codes, "Names change" is out of date. Approved wording (Henrik, 2026-12-22), in place of everything after "Some changes are new spelling, others are reorganizations.":
   > We give each program, service, category and sub-category one code for all years, so a renamed one stays one line in the trends, and we list the services that moved between units. Where a line keeps its name but what goes into it changes, its trend carries a note. We plan to match the activities that carry real detail later, such as winter road maintenance. From 2021 the City leaves most activities "Not assigned". Until activities are matched, their trends show a table instead of a chart. We don't plan to match commitment items, the lowest level, which change too often.

   Also add, under the citations (approved, Henrik, 2026-12-22): "Links show the latest revision. Earlier revisions stay downloadable from each year's page." Update the By program text and the other reasons that say a level "isn't matched yet". List every changed sentence in the Report.
7. **Data files** (Henrik, 2026-12-22, pbrief-013's approval):
   - Add two rows to `mappings/program-scope-changes.csv`: Emergency Management, P40 to P33, 2020; Toronto Office of Partnerships, P43 to P10, 2020. New rows only, with the same columns, and a reason and source for each. Others read this file from GitHub.
   - Add to `notes/known-data-problems.md`: the Technology Services 2026 split; the Engineering Review timing; the Housing Development grants (pbrief-013 Report, "Data problems found"); and the 2026 rise in internal charges, $262.6M without the corporate pair, $74.1M of it in City Manager Services (pbrief-014 Report, note 5). Trace that rise if a page or two of the 2026 budget notes explains it. Otherwise list it as not traced.
8. **Small items from the cbrief-039 Report:** in print, hide "Tick rows in the table to choose others."
9. **A dashboard version** (Henrik, 2026-12-22).
   - Show "Dashboard 1.0 · built {date}" at the foot of the page and in the About drawer. The About drawer also gives the commit the build came from.
   - The number lives in one place, `web/dashboard/package.json`. The build date and commit are added at build time.
   - The first deploy is 1.0. A deploy with new features goes up a minor number (1.1), one with only fixes a patch number (1.0.1). Each year's data keeps its own revision numbers.
   - Cite and the CSV's comment line add "Budgetpedia dashboard {version}".
   - The version stays out of the address. `v=1` (item 4) is the link format, a different thing; say so in a code comment.
10. **The cbrief-039 review's follow-ups** (its Review section, items 1 to 7):
    - 1: wherever a panel quotes the lens, say "By org units", as approved, not "org units". Item 2 rewrites the By program panel anyway.
    - 2: a trend note for the Toronto and Region Conservation Authority, 2019 to 2020 ($46.3M of expenses in 2019, $4.3M in 2020, now visible on the Other agencies chart). Draft it from `docs/2019-budget-restated.md` and `output/`, with its kind. **Wording for Henrik.**
    - 3 to 7: no negative zero ("–$0.0M"); "Other" beside the City's own "All other revenue" made clear (the cbrief-039 Report already uses "All other rows" when a row is named Other); Copy link over plain http; and a break's label "Between 2019 and 2020:" in place of "2019, 2020:" (**wording for Henrik**). Changing the measure keeping the ticks is by design: no change.
11. **The About text's weak points** (Henrik, 2026-12-22; from the cbrief-039 review's comparison with Alex Freeman's `registry/caveats.csv`). **Wording for Henrik**, each sentence with its source page:
    - A new weak point, "**Our estimates and judgements**", naming in a sentence each, with a link to the year pages that explain it: the split of debt charges between interest and principal (our estimate, every year); revenue with no named payer counted as outside revenue; the 2019 and 2020 federal refugee money, requested but not confirmed; and the expected COVID-19 support of 2021 to 2023, against what was received (for 2023, the variance report's figures). Take every amount from `output/` and the pages; give none that they don't.
    - "Two estimates" becomes accurate: it names the price index and population only, so either retitle it or fold it into the new weak point.
    - The special levies: say that they raise the operating surplus by their full amount ($458.8M of $1,249.1M in 2026), and check the figures in `output/2026.statement.csv`.
    - Not here: reserve contributions that work like costs, and the smaller caveats. They go to a planning brief after the deploy.
12. **Rebuild** `web/public/dashboard/`, and say which commit it was built from.

**Checks**

- The year files' figures don't change. If the year files change in shape (codes added), the amounts by year, program, category and statement line equal those of the 4cae0f7 build. Say how this was checked.
- `check_codes.py` gives "all years ok" at all three levels. Every row of every year in the dashboard's data has a code at each coded level, and rows and dollars by code add up to each year's totals.
- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass. Both tsc runs give 0 errors. oxlint has no new warnings.
- Click through (ask the planner first; one `vite preview` and one headless browser, closed by process id; never port 8080; Henrik's 5182 is his):
  - a service trend across a rename;
  - Salaries And Benefits across 2021;
  - a category trend with a note;
  - a program trend in the program view across a rename;
  - a service with one named activity, and one with two;
  - the link tests in item 4;
  - the About drawer, and the version at the foot of the page;
  - a print preview.
- No "spending" or "spend" on screen. All new wording is listed in the Report.

**Out of scope:**
- deploying, the front page, the licence notices and the credit to Alex Freeman, which are all held for the deploy;
- matching activities;
- the "By functions" lens and the staffing measures, which get their own coding briefs;
- small multiples;
- the combined table of all years.

**Done when:** each item is done, or listed in the Report with its reason; every check passes; and the built copy is current.

**Usage:** large. Ask Henrik for a `/usage` reading at the start and end. Run on Opus. Stage files by name, never `git commit -a` or a folder. Other sessions share the working folder. Don't push another running session's commits.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
