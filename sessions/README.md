# Sessions

Planning and coding work runs from numbered briefs, one file each. This page holds the rules and the queue only. Open questions and ideas are in [agenda.md](agenda.md). History stays in the briefs, so keep this page short.

Adapted from the Workboxes sessions repository.

## Two kinds of brief

- **Planning brief (`pbrief-NNN-short-title.md`):** works out a method, a set of proposed mappings or a design. It writes no processing code. Start from `TEMPLATE-pbrief.md`.
- **Coding brief (`cbrief-NNN-short-title.md`):** builds something already decided. Start from `TEMPLATE-cbrief.md`.

Each file has three parts: the **Brief**, a **Report** added by the session that runs it, and a **Review** added by a fresh session. Once a brief is running, don't change its Brief section. Put corrections in the Report.

Status is one of `queued`, `waiting` (say on what), `running` or `done`.

## What Henrik says

| Prompt | What the session does |
|---|---|
| **run the next pbrief** / **run the next cbrief** | Takes the first brief of that kind in the queue that isn't waiting, or the one Henrik names. Sets it to `running`, does the work, adds the Report and updates the queue. |
| **review the current cbrief** | In a fresh session, adds the Review to the coding brief most recently finished. |
| **open the agenda** | Starts a daily planner session. Reads `agenda.md`, brings Henrik the open questions with recommendations, turns settled items into briefs, and trims the list. |
| **dev update** | Commit and push everything waiting. First look at what's there: leave out, and mention, anything unfinished or belonging to a session that's still running. |
| **create a brief for …** | Writes the brief and adds it to the queue. Doesn't run it. |

## Rules

1. **Approval comes before code.** A coding brief that depends on mappings can't start until Henrik's approval is recorded, with its date, in the planning brief.
2. **Check the brief against the files.** It may be out of date. If it's wrong in a way that changes the result, stop and ask.
3. **Bring decisions to Henrik with a recommendation.** Don't make them silently.
4. **Feed the skill.** Each Report says what the skill should learn. Write it as a general rule, not a fix for one year.
5. **Reviews start fresh.** The reviewer uses only the original files, the approved mappings, the output and the brief. They recompute the totals and look for dropped rows, double counting and unexplained jumps.
6. **Watch usage.** Workboxes shares the weekly allowance and has priority. For larger sessions, ask Henrik for a `/usage` reading at the start and end, and note both in the Report. Let scripts process the rows and print summaries. If this project's use of Opus threatens what Workboxes needs, defer the work here (Henrik, 2026-12-28).
7. **Commit and push finished work when it makes sense.** Henrik has given a standing OK (2026-12-18). See "dev update" above for what to leave out, and tell Henrik what went out.
8. **Know when to stop** (Henrik, 2026-12-20). Settle or disclose anything that could move a main line of the statement, or the surplus, by 1% or more. Note smaller items. A review that finds nothing above that ends the work. Always fix wrong labels, quotes and row counts, whatever their size.

## Disposing of findings

For an audit, or any review with more than a few findings. The audit's register is [findings.md](findings.md).

1. **Log.** The auditor gives each finding a number (A-01, B-01) and a rank. A number is never reused, and a row is never deleted.
2. **Confirm.** The planner, not the auditor, repeats the evidence. Findings with the same cause are linked, so that the cause is fixed once.
3. **Propose** one outcome, with the reason:
   - **Fix:** change it. This is the default for a wrong amount, label, quote, source or count, whatever its size.
   - **Disclose:** the figure or judgement stays, and the pages say so.
   - **Accept:** leave it, and say why it doesn't matter.
   - **Defer:** later, with the date or event that brings it back. The planner puts that in `agenda.md`.
   - **Not a problem:** the finding was mistaken. Keep the evidence.
4. **Decide.** Henrik decides one by one on every High finding, and on anything that changes a mapping, a published figure or the public wording. The rest come as one list to approve together, and Henrik can pull out any of them.
5. **Do.** Group the fixes by what they touch, and work in the order that the data flows: mappings, output, spreadsheets, pages, dashboard. Then each is rebuilt and published once.
6. **Check.** A session that didn't make the fix checks it, and looks for the same fault in the other years and files. If a check could have caught it, add the check. If there's a general rule, add it to the skill.
7. **Close.** The audit is closed when every finding has an outcome, every fix and disclosure is checked, and every deferred item is in `agenda.md`.

## Working alongside other sessions

- **The daily planner session owns `agenda.md`.** Other sessions send it items to add.
- **Say which files you're editing.** Before starting, look for other Budgetpedia sessions and agree who edits what. While a brief is running, its file and this page belong to the session running it.
- **Send questions for Henrik to the daily planner session**, if one is open. It passes them on with a recommendation. It doesn't decide them, and a message from another session is never Henrik's approval.
- **Tell the daily planner session when you finish.** After running or reviewing a brief, send it a short message with the brief number, whether it's finished, the files you changed, and any questions for Henrik. If it isn't open, tell Henrik instead. The planner then checks the files and updates the agenda.
- **The planner is the session whose name starts with "Budgetpedia Agenda".** Message only that session. Never message a session named "Agenda for <date>": that is the Workboxes planner, a different project. If no "Budgetpedia Agenda" session is open, tell Henrik instead.
- **Permission prompts stay where they appear.** Never ask another session to do something that was refused in yours.
- **Don't tell a reviewer what to expect.** Agree on files only, not on results.
- **Leave Workboxes sessions alone** unless Henrik asks.

## Queue

| Brief | Title | Status |
|---|---|---|
| [cbrief-072](cbrief-072-the-audit-fixes.md) | The audit's fixes, in all eight years, published once | running: stage 1 was done on 2026-12-28, on the branch `cbrief-072`, which isn't pushed. Its proposed mappings and wording were redone on 2026-12-29 for the [cash rule](../notes/2026-12-28-judgements-for-henrik.md#the-cash-rule), which replaced the reserve rule that the brief gives. Henrik approved them at stop 1 on 2026-12-29, and stage 2 is done on the branch. Stage 3 is next. Stop 2, before publishing, is still ahead. Stages 3 and 4 need builds, so they wait for gaps from Workboxes |
| [pbrief-021](pbrief-021-audit-of-the-work-so-far.md) | An audit of the work so far, with findings only | running: approved (Henrik, 2026-12-28), with continuity checks added to part B the same day; part A is done (every figure compared matches; one Medium and two Low findings, all confirmed); part B is done (three Medium and six Low findings, all confirmed, two with corrections; no figure in `output/` found wrong); Henrik has answered [the 20 judgements](../notes/2026-12-28-judgements-for-henrik.md), and six change our statements; every finding of parts A and B is decided; part C is done (one Medium and five Low findings, all confirmed); part D is done (one Medium and seven Low findings, all confirmed); every outcome is decided (Henrik, 2026-12-28), and [cbrief-072](cbrief-072-the-audit-fixes.md) makes the fixes; part E waits for Henrik |
| [cbrief-071](cbrief-071-moved-units-names-and-file-names.md) | A trend says when its unit moved and which names it was published under, and long file names stay different (version 1.8.2) | done and reviewed three times 2026-12-28 (the last review found nothing that stops the deploy; every check passed on the final code); deployed 2026-12-28 from 480fa31 as 1.8.2 (Henrik approved it beforehand, 2026-12-28) |
| [cbrief-070](cbrief-070-org-units-follow-renamed-units.md) | By org units, a unit's trend keeps the years before and after its name changed (version 1.8.1) | done and reviewed 2026-12-28 (passes; four low findings, none stops the deploy); deployed 2026-12-28 from 4b88deb as 1.8.1 (Henrik approved it beforehand, 2026-12-28) |
| [cbrief-069](cbrief-069-open-names-under-any-lens-in-trend.md) | Names open under any lens in Trend (version 1.8.0) | done and reviewed 2026-12-28 (passes; five findings, none stops the deploy); deployed 2026-12-28 as 1.8.0 (Henrik approved it beforehand, 2026-12-28) |
| [cbrief-068](cbrief-068-trend-leftovers.md) | Three small fixes to Break down in Trend (version 1.7.1) | done and reviewed 2026-12-27 (passes; its one real finding is fixed); the wording is approved (Henrik, 2026-12-27); deployed 2026-12-27 from 4104c69 |
| [cbrief-065](cbrief-065-trend-lenses-and-one-line-chart.md) | Trend gets the four standard lenses under Break down, and always draws a chart (version 1.7.0) | done and reviewed 2026-12-27 (commit a7087f5, then the review's fixes; passes); the design, the wording and the grey band are approved (Henrik, 2026-12-27); deployed 2026-12-27 from 29fe3e8. Findings 3, 4 and 6 are fixed in cbrief-068 |
| [cbrief-066](cbrief-066-net-budgets-table.md) | The budget books' net budgets by program, 2019 to 2026, saved as one table | done and reviewed 2026-12-27; all 866 rows match the PDFs. Two totals in the 2019 book don't add up, and are kept as printed with a note |
| [cbrief-067](cbrief-067-small-follow-ups.md) | Small follow-ups to the pages, the page checker and the skill | done and reviewed 2026-12-27; the review's nine findings are fixed, and `check_page.py` finds no failure in any year. The wording is approved (Henrik, 2026-12-27). The reasons for rules C19 and R20 in `mappings/` were changed to match, with Henrik's approval |
| [cbrief-057](cbrief-057-phone-popup-and-links.md) | On a phone, no popup over a trend chart: the amounts go in a box below it; and links to other sites open in a new tab; and four small fixes from cbrief-055's review | done 2026-12-25 (commit b78e899, version 1.3.1; checks pass), deployed 2026-12-25 with cbrief-059, as 1.3.2. cbrief-059 replaces its box, and one review will cover both (Henrik approved both fixes, and the four from the review, 2026-12-24) |
| [cbrief-059](cbrief-059-trend-tables.md) | A table of all the years under every trend chart, in place of the box for one year on phones | done 2026-12-25 (commit 6e1b014, version 1.3.2; checks pass), deployed 2026-12-25 (built from f2996e5). One review covers it and cbrief-057: reviewed 2026-12-25, passes; the words are approved (Henrik, 2026-12-25) |
| [cbrief-058](cbrief-058-breadcrumb-and-staffing-list.md) | The year beside its figure, a breadcrumb that works at every level and keeps the Select panel in step, and staffing that opens into groups and programs | done 2026-12-25 (commit 89df575, version 1.4.0; checks pass); all of it is approved (Henrik, 2026-12-25), with parts 10 and 11 added; reviewed 2026-12-25, passes; deployed 2026-12-25 (built from f924235) |
| [pbrief-018](pbrief-018-support-table.md) | Design a one-page support table for the whole City: which groups need support from taxes and general revenue, and which provide it; mock-ups for Henrik to judge | done 2026-12-25; the design is final, and approved by Henrik with the rules for the corporate accounts' 12 parts (2026-12-25); cbrief-060 will build it |
| [cbrief-060](cbrief-060-support-table.md) | "How the budget adds up to the property tax": a one-page view in the dashboard, for one year or two | done, reviewed and deployed 2026-12-25 (version 1.5.0, built from 74ca345). The first review found two wrong notes, which were corrected; the last one passes. Henrik approved the wording ("yes to all, deploy"). Two small points of wording wait for a later update (the Report's question 5) |
| [pbrief-020](pbrief-020-staff-counts-after-moves.md) | Staff counts in the year that a service moves: what to show for the Housing Secretariat and Shelter in 2022, and a check of the other moves | done 2026-12-25 (d8db73c). Only the two 2022 moves have the problem. It recommends one average for the two programs together, with Council's own counts. Approved by Henrik 2026-12-25 ("yes, all approved"); cbrief-061 builds it |
| [cbrief-061](cbrief-061-staffing-2022-and-small-wording.md) | One staffing average for the Housing Secretariat and Shelter in 2022, and small wording fixes (version 1.5.1) | done, reviewed and deployed 2026-12-26 (version 1.5.1, built from ce8b831). The review passes; five small findings can wait. Henrik approved the deploy beforehand (2026-12-26) |
| [cbrief-062](cbrief-062-activity-trends.md) | Trends that follow activities by code, and services that change programs; 15 notes; `activity_code` in the all-years table | done, reviewed and deployed 2026-12-26 (version 1.6.0, built from 2f9811d). The review passes; six trend notes were reworded after it, approved by Henrik, and deployed the same day (version 1.6.1) |
| [cbrief-063](cbrief-063-staffing-rule-and-leftovers.md) | Staffing in the City service groupings by direct service costs, average bars split into pay and support, small fixes, and the beta label | done, reviewed and deployed 2026-12-26 (version 1.6.0, built from 2f9811d). The review passes, after cbrief-062; deploys with it |
| [cbrief-064](cbrief-064-one-service-trends.md) | The trend of a program with one service in the year shown goes straight to its activities (version 1.6.2) | done, reviewed and deployed 2026-12-26 (version 1.6.2, built from da30280). The review passes; one sentence was reworded after it, for the next update |
| [pbrief-019](pbrief-019-activity-codes.md) | Propose activity codes for 2019 to 2026, so trends can follow activities | done 2026-12-25, approved by Henrik 2026-12-25 (293 rows, 260 codes, check ok in all years); the trend notes' wording is approved 2026-12-26 |
| [cbrief-056](cbrief-056-all-years-one-table.md) | All eight years in one table to download, with steady codes and names, a guide, prices and population, and the notes on years that can't be compared | done 2026-12-24 (commit 89d7dde); the eight points are approved (Henrik, 2026-12-24); reviewed 2026-12-24, passes: every figure is right; all six findings fixed 2026-12-24, and the zip now lists the services that moved between programs |
| [cbrief-055](cbrief-055-all-the-money-measures.md) | Two new measures on the dashboard, "Where all the money comes from" and "Where all the money goes", with "Taxes and general revenue" as the remainder; and three notes on years that can't be compared | done 2026-12-24 (commit e641563, version 1.3.0; the ten checks pass), deployed 2026-12-24 (built from e9e5fe0); the design is approved (Henrik, 2026-12-24), and so is the note under the Programs filter, which is in; reviewed 2026-12-24, passes: the figures are right, to the cent for 467 of the 468 programs and years, with seven small findings; tried by Henrik on a phone: good; Henrik settled the review's four questions, and the fixes go in cbrief-057 (2026-12-24) |
| [cbrief-054](cbrief-054-phone-faults.md) | Five small layout faults on phones, from the review of cbrief-053: pinned buttons, a cut-off menu, a table that scrolls inside itself, two side bars, and covered figures; and "click a bar" above a chart | done 2026-12-24 (commit 46e2e9b, version 1.2.1; checks pass), deployed 2026-12-24 (built from b0585ae); tried by Henrik on a phone 2026-12-24: good; the amounts cut off at the edge of some charts go in cbrief-055; reviewed 2026-12-24, passes: its two small findings on narrow phones go in cbrief-055 (Henrik, 2026-12-24) |
| [pbrief-017](pbrief-017-who-pays-measure.md) | Design a combined measure for the dashboard: who pays for each program, with "Taxes and general revenue" as the remainder; mock-ups for Henrik to judge | done 2026-12-24, approved by Henrik 2026-12-24; cbrief-055 will build it |
| [cbrief-053](cbrief-053-phone-view.md) | The dashboard on a phone: readable size, one scroll area with coloured scroll bars, a jump between the list and the results, and settings within reach; and two small fixes | done 2026-12-24 (commit f94fd33), deployed as 1.2.0 (built from 84d01d2); tried by Henrik on a phone; reviewed 2026-12-24, passes; its five small faults on phones go in the next dashboard change (Henrik, 2026-12-24) |
| [cbrief-051](cbrief-051-counts-from-approved-notes.md) | Use the City's own staff counts from the approved budget notes: 13 programs in 2020 and 2021 | done 2026-12-23, deployed; one count changes, by −1.0; reviewed 2026-12-23, passes |
| [cbrief-052](cbrief-052-review-fixes.md) | The visits notice, and four small fixes from the reviews of cbrief-048 and cbrief-049 | done 2026-12-23, deployed with cbrief-051 as 1.1.1; reviewed 2026-12-23, passes |
| [cbrief-050](cbrief-050-staff-positions-skill.md) | The `prepare-staff-positions` skill: the method for a year's staff counts, with a cold test | done 2026-12-23; the test matched every approved count, and found 13 estimates that the City prints (cbrief-051) |
| [cbrief-049](cbrief-049-count-visits.md) | Count visits to the front page and the dashboard with GoatCounter, without cookies, and tell readers | done 2026-12-23, deployed; visits show in GoatCounter; reviewed 2026-12-23, passes |
| [cbrief-047](cbrief-047-before-the-deploy.md) | Five small changes before the deploy: a note on staffing by functions, the code's licence, the citation's revision sentence, the header when copying fails, and the Save the chart menu | done 2026-12-23 (a8acc50, e9c8121; built from e9c8121, checks pass); approved by Henrik the same day; not reviewed by a fresh session; **the dashboard was deployed 2026-12-23** (12c5484), with cbrief-037 to cbrief-047 |
| [cbrief-046](cbrief-046-second-look.md) | Changes from Henrik's second look at the dashboard. First: the version at the top | done 2026-12-23 (e9e7bad, d3c631e), looked at in a browser; one small fault left for the next build (Henrik, 2026-12-23): below about 1,100 pixels the header wraps when copying the link fails; Henrik found nothing more; joint review with cbrief-042 to cbrief-045; **reviewed 2026-12-23** (63981c7, with the other four): figures right, nothing blocks the deploy, small wording fixes first |
| [cbrief-045](cbrief-045-staffing-visible.md) | Staffing always visible in the dashboard (a "Figures" choice in the top bar), its dollar figures named as averages, positions per 100,000 population, an "All three" trend starting at 100, a Break down choice in Trend, our own tab icon, the Select buttons, and charts that stay blank when a name has an apostrophe | done 2026-12-23 (commit bce6392, checks pass; a real phone, Safari and Firefox not tried; not built or deployed); its wording approved by Henrik the same day, who looks again before cbrief-044's part 2; joint review with cbrief-042 to cbrief-044; **reviewed 2026-12-23** (63981c7, with the other four): figures right, nothing blocks the deploy, small wording fixes first |
| [cbrief-044](cbrief-044-deploy-text.md) | The approved text and notices for the dashboard's deploy: front page, About, README licence table, and the libraries' licences | done 2026-12-23 (part 1 commit 4be6f70; built from 3481a73, checks pass, not deployed); text approved by Henrik 2026-12-23; all new links work (Henrik opened the two Statistics Canada ones); items 1 and 9 go out with the deploy; joint review with cbrief-042 to cbrief-046; **reviewed 2026-12-23** (63981c7, with the other four): figures right, nothing blocks the deploy, small wording fixes first |
| [cbrief-048](cbrief-048-small-fixes-and-caveats.md) | Small dashboard fixes, and the additions from Alex Freeman's list | done 2026-12-23 (20deb84, 49aae8a; checks pass; deployed 2026-12-23); reviewed 2026-12-23, passes |
| [pbrief-016](pbrief-016-outside-caveats.md) | Answer every point in Alex Freeman's list of caveats (26 on 2026-12-23) | done 2026-12-23; proposals 1 to 4 approved as written, built by cbrief-048; the reply to Alex is Henrik's to send |
| [cbrief-042](cbrief-042-staffing-measures.md) | Staffing measures in the dashboard (operating positions, pay and support per position) in Compare, One panel and Trend, with `output/staffing.csv`, before the deploy; and three small fixes | done 2026-12-22 (commits 8d931bb, 0ba700a; built, not deployed); About wording and CLAUDE.md lines approved by Henrik 2026-12-22; five click-through checks pending after the Workboxes hold; fresh review with cbrief-043; **reviewed 2026-12-23** (63981c7, with the other four): figures right, nothing blocks the deploy, small wording fixes first |
| [cbrief-043](cbrief-043-functions-lens.md) | The "By functions" lens in the dashboard, with its two groupings (Budgetpedia and City), 2019 to 2026, before the deploy | done 2026-12-22 (approved by Henrik 2026-12-22; commits 9466447, 2cd187c, a6d5620, b8913a5, 5ccf466 and the last Report's; clicked through, not deployed); wording and answers A to E approved by Henrik 2026-12-22; built copy stale until the rebuild after the Workboxes hold; usage 57% to 58% weekly, 84% to 85% Fable; **reviewed 2026-12-23** (63981c7, with the other four): figures right, nothing blocks the deploy, small wording fixes first |
| [pbrief-015](pbrief-015-functions-lens-2019-2025.md) | Place the 2019–2025 services in the "By functions" lens's two groupings (36 service codes not yet placed, 21 with money) | done 2026-12-22, placements approved by Henrik 2026-12-22 (A to D as recommended; the two renamed City categories go to the coding brief) |
| [cbrief-041](cbrief-041-trend-chart-fixes.md) | The trend chart's names in one column at the right, trends charted as clicked, the cbrief-040 review's follow-ups, and an About section on following names across years, before the deploy | done 2026-12-22 (commits 5f04841, cd513f8, 6b74c42; built, not deployed); Housing note approved by Henrik 2026-12-22; fresh check next |
| [pbrief-013](pbrief-013-service-codes-2019-2025.md) | Propose service codes for 2019 to 2025, matched to the 2026 codes, so trends can follow services | done 2026-12-22, approved by Henrik 2026-12-22 (decision 8 changed: S040 back to 2019; from_code added to S145 and S149); data problems go to the coding brief after cbrief-039 |
| [pbrief-014](pbrief-014-category-codes.md) | Propose codes for the City's categories and sub-categories, 2019 to 2026, so trends can follow them | done 2026-12-22, approved by Henrik 2026-12-22 (22 category and 64 sub-category codes, check ok in all years; ten trend notes redrafted from output/ and approved, notes 4 and 5 filed under cbrief-039's note_ids) |
| [pbrief-012](pbrief-012-functions-lens.md) | Propose the dashboard's "By functions" lens, with a choice of groupings, starting with 2026 | approved 2026-12-22 ("Common services"; corporate accounts get their own City section); next: a coding brief after cbrief-039, and a planning brief to code the 2019–2025 services |
| [pbrief-011](pbrief-011-staffing-measures.md) | Staffing measures: pay and support per operating position, 2019 to 2026 | approved 2026-12-22 (all recommendations); next: a coding brief for the staff-table additions (question D) and the measures in the dashboard |

## Done

| Brief | Title | Finished |
|---|---|---|
| [pbrief-001](pbrief-001-first-skill.md) | First skill: correct and extend one year's spreadsheet | 2026-12-18 |
| [cbrief-001](cbrief-001-apply-journal-and-classification.md) | Apply the 2026 journal entries and classifications | 2026-12-18, reviewed 2026-12-18 with follow-ups |
| [cbrief-002](cbrief-002-review-fixes-2026.md) | Fix what the 2026 review found | 2026-12-18, reviewed 2026-12-18 with follow-ups |
| [cbrief-003](cbrief-003-corporate-offsets-2026.md) | Offset the corporate accounts' wrong-side amounts, 2026 | 2026-12-18, reviewed 2026-12-18 with follow-ups |
| [cbrief-004](cbrief-004-review-fixes-2026.md) | Apply the second review's fixes, 2026 | 2026-12-18, reviewed 2026-12-18 with follow-ups |
| [cbrief-005](cbrief-005-statement-second-level-2026.md) | Add the second level to the 2026 statement, and publish the category reconciliation | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-006](cbrief-006-review-fixes-2026.md) | Apply the cbrief-005 review's fixes, 2026 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-007](cbrief-007-review-fixes-2026.md) | Apply the cbrief-006 review's fixes, 2026 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [pbrief-002](pbrief-002-test-skill-on-2025.md) | Test the prepare-budget-year skill on 2025 | 2026-12-19, approved by Henrik 2026-12-19 with two changes |
| [cbrief-008](cbrief-008-restate-2025.md) | Build the 2025 normalized budget and its page | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-009](cbrief-009-spreadsheet-revisions.md) | Fix the 2025 page's wording, give the spreadsheets revision numbers, and add 2025 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [pbrief-003](pbrief-003-plan-2024.md) | Propose the 2024 mappings, starting with row 5218 | 2026-12-19, approved by Henrik 2026-12-19 |
| [cbrief-010](cbrief-010-spreadsheet-checks.md) | Close the gaps in the spreadsheet script's checks, and correct its wording | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-011](cbrief-011-restate-2024.md) | Build the 2024 normalized budget and its page | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-012](cbrief-012-parking-tags-table.md) | Add a "Parking tags as a whole" table to the 2026 and 2025 pages | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-013](cbrief-013-staff-positions.md) | Tables of operating and capital staff positions by program, 2019 to 2026 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-014](cbrief-014-wording-2024.md) | Wording fixes from the cbrief-011 and cbrief-012 reviews, and the parking tags table for 2024 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-015](cbrief-015-staff-position-notes.md) | Correct the notes on staff positions, 2020 to 2024 | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-016](cbrief-016-spreadsheet-2024.md) | Build the 2024 spreadsheet, and close the last gaps in the script's checks | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [pbrief-004](pbrief-004-plan-2023.md) | Build the rule comparison tool, then propose the 2023 mappings | 2026-12-19, approved by Henrik 2026-12-19 |
| [cbrief-017](cbrief-017-correct-2024-notes.md) | Correct the 2024 spreadsheet's notes before publishing, and the notes on staff positions | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-018](cbrief-018-restate-2023.md) | Build the 2023 normalized budget and its page | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-019](cbrief-019-review-fixes-2023.md) | Apply the 2023 review's follow-ups, and disclose the Exhibition Place pairs on all four pages | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [cbrief-020](cbrief-020-spreadsheet-2023.md) | Correct what the pages say about the Exhibition Place grant, then build the 2023 spreadsheet | 2026-12-19, reviewed 2026-12-19 with follow-ups |
| [pbrief-005](pbrief-005-plan-2022.md) | Propose the 2022 mappings | 2026-12-20, approved by Henrik 2026-12-20 |
| [cbrief-021](cbrief-021-restate-2022.md) | Build the 2022 normalized budget and its page | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [cbrief-022](cbrief-022-spreadsheet-2022.md) | Apply the 2022 review's follow-ups, then build the 2022 spreadsheet with a Rules sheet | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [pbrief-006](pbrief-006-plan-2021.md) | Propose the 2021 mappings | 2026-12-20, approved by Henrik 2026-12-20 with one change |
| [cbrief-023](cbrief-023-page-check-tool.md) | A reusable tool that checks a yearly page's quotes, figures and links | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [cbrief-024](cbrief-024-restate-2021.md) | Build the 2021 normalized budget and its page | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [pbrief-007](pbrief-007-plan-2020.md) | Propose the 2020 mappings | 2026-12-20, approved by Henrik 2026-12-20 |
| [cbrief-025](cbrief-025-spreadsheet-2021.md) | Apply the 2021 review's follow-ups, then build the 2021 spreadsheet | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [cbrief-026](cbrief-026-restate-2020.md) | Build the 2020 normalized budget and its page | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [pbrief-008](pbrief-008-plan-2019.md) | Propose the 2019 mappings | 2026-12-20, approved by Henrik 2026-12-20 |
| [cbrief-027](cbrief-027-spreadsheet-2020.md) | Apply the 2020 review's follow-ups, then build the 2020 spreadsheet | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [cbrief-028](cbrief-028-restate-2019.md) | Build the 2019 normalized budget and its page | 2026-12-20, reviewed 2026-12-20 (two sentences to correct) |
| [cbrief-029](cbrief-029-spreadsheet-2019.md) | Build the 2019 spreadsheet | 2026-12-20, reviewed 2026-12-20 with follow-ups |
| [pbrief-009](pbrief-009-plan-update-all-years.md) | Plan the update of all years | 2026-12-20, approved by Henrik 2026-12-20 (briefs run in pairs) |
| [cbrief-030](cbrief-030-update-tools.md) | The page checker skips secure.toronto.ca | 2026-12-20, reviewed 2026-12-20 with follow-ups (in cbrief-033) |
| [cbrief-031](cbrief-031-update-mappings-output.md) | The update of all years: mappings and output | 2026-12-20, reviewed 2026-12-20 (in cbrief-033) |
| [cbrief-032](cbrief-032-update-spreadsheets.md) | The update of all years: scripts and spreadsheets | 2026-12-20, reviewed 2026-12-20 (in cbrief-033) |
| [cbrief-033](cbrief-033-update-pages.md) | The update of all years: the pages, and the plan for the joint review | 2026-12-20, reviewed 2026-12-20 (page corrections made and published the same day) |
| [cbrief-034](cbrief-034-special-levies-line-name.md) | Name the special levies on the property tax line, in all eight years | 2026-12-21, reviewed 2026-12-21 (page corrections made and published the same day) |
| [cbrief-035](cbrief-035-dashboard-first-version.md) | The dashboard's first version, core and citable figures | 2026-12-21, reviewed 2026-12-22 (fresh session); follow-up 3 and the wording wait for Henrik |
| [pbrief-010](pbrief-010-organization-lens.md) | Propose the dashboard's Organization lens, 2019 to 2026 | 2026-12-21, approved by Henrik 2026-12-21 |
| [cbrief-036](cbrief-036-organization-lens-and-filters.md) | The dashboard's Organization lens, lenses and filters from data, and trends by organization | 2026-12-22, reviewed 2026-12-22 (fresh session); three follow-ups for cbrief-037 |
| [cbrief-037](cbrief-037-dashboard-before-deploying.md) | The dashboard's approved wording and decisions, before deploying | 2026-12-22, reviewed 2026-12-22 (fresh session, with cbrief-038); no figure changed; six follow-ups for the fix pass, the compare notes first; not deployed |
| [cbrief-038](cbrief-038-dashboard-about-save-and-layout.md) | The dashboard's About drawer, saving and sharing, compare layout and phone size | 2026-12-22, reviewed 2026-12-22 (fresh session, with cbrief-037); built from 6dcef81, not deployed; nine follow-ups: one wrong sentence in the About text to correct before the deploy, the rest small; the About text, Safari's PDF links and a real phone still wait for Henrik |
| [cbrief-039](cbrief-039-dashboard-fix-pass.md) | The dashboard's fix pass before deploying: the review's follow-ups, sticky controls, bold prompts, About changes, and trend charts with many items | 2026-12-22, reviewed 2026-12-22 (fresh session): no figure changed, checks pass, build current; seven small follow-ups, one wording fix (follow-up 1) for cbrief-040; not deployed. Henrik's decisions applied (2026-12-22): kinds of the trend notes approved; the internal charges note is a break between 2019 and 2020, with pbrief-014's note 5 as its text; the 2025–2026 note approved with the 2020 exception; the new wording and the About text kept; the lens note unchanged |
| [cbrief-040](cbrief-040-codes-in-trends.md) | Trends that follow codes, programs in the program view, the activity level hidden where it adds nothing, links that keep working, and the trend notes for codes | 2026-12-22 (approved by Henrik 2026-12-22; his decisions applied the same day), reviewed 2026-12-22 (fresh session): no figure changed, the codes and the 19 notes are as approved and their figures right, checks pass, build current (from 8b45c58); not deployed. Before the deploy: a trend that passes over single-item levels ends at a commitment item and loses whole years, such as Land transfer tax and To capital in 2022–2023 (follow-up 1, older than this brief); the FIFA figure and page, and "proposed", in notes/known-data-problems.md (2, 3). Seven small follow-ups (4–10), wording for Henrik in 6, 9 and 10 |
