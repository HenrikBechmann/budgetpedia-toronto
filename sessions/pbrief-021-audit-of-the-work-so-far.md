---
title: An audit of the work so far, with findings only
status: queued
written: 2026-12-28
written_at: 87c651f
depends_on: none
---

# pbrief-021: An audit of the work so far, with findings only

## Brief

**Goal:** know how far the work can be relied on before anything else is built on it. The result is one list of findings, most serious first, for Henrik to decide on. The audit changes nothing else.

**Why now:** every part has been reviewed, but mostly one at a time, and each review looked at what had just changed. The eight years were last reviewed together on December 20. The codes, the lenses, the staffing figures, the all-years table and the dashboard came after that. The years were also worked backwards, from 2026 to 2019, and the method was corrected after each one.

### How it runs

- **Five parts, each in its own fresh session, one after another.** Part A comes first. Henrik can stop after any part.
- **Opus only,** for every part and any subagent (Henrik, 2026-12-28). Fable is kept for Workboxes. A session that finds itself on Fable stops before doing any work and tells Henrik.
- **Findings only.** No script, mapping, output, page or skill changes. Fixes come later, in coding briefs, once Henrik has decided which. No new dashboard features meanwhile.
- **Tell Henrik right away,** through the planner, if a published figure is wrong by enough to move a main line of a statement, or the surplus, by 1% or more. Everything else waits for the list.
- **Every finding goes in this file's Report,** with a number (A-01, B-01), where it is, the evidence, its size in dollars or rows, and a suggested fix. Also say what was checked and found right, and what couldn't be checked. Add one row for each to [findings.md](findings.md). What happens to them next is in [README.md](README.md#disposing-of-findings).
- **It can wait.** If the audit's use of Opus threatens what Workboxes needs, it's deferred (Henrik, 2026-12-28). Each part writes its results to this file as it goes, so that it can stop and be picked up later.
- **Ranks:**
  - *High:* moves a main line of a statement, or the surplus, by 1% or more, or would mislead a reader about what a figure is.
  - *Medium:* a smaller wrong amount, or a wrong label, quote, source, count or name.
  - *Low:* everything else, such as untidy files.
- **An auditor starts from the files, not from our earlier conclusions.** In parts A and B, don't read the Reports or Reviews in other briefs until your own results are written down. Then compare, and say where they differ.

**Workboxes has priority on this machine.** Ask its planner, through ours, before any build, browser, LibreOffice run or script that uses a full processor for more than a minute. Until it agrees, run short scripts only, one at a time. If it sends a hold, stop. Parts A to D should need nothing heavier. Part E does, and waits for a slot.

### Part A: the figures

Write new code that starts from the City's workbooks in `data/`. Don't read or import anything in `scripts/` or `ai-scripts/`.

1. For each year, apply the approved mappings and journal entries, and recompute the statement, the reconciliation and the table by category. Compare them with `output/`, to the cent, and compare the row counts.
2. Check that every City row appears exactly once in `output/`, with its original labels, amount and row number, and that every added row is marked `journal`.
3. Recompute these from the same base, and compare: the all-years zip, the latest published spreadsheet of each year (its cell values and formulas, read without LibreOffice), the dashboard's data files, `output/staffing.csv`, and the front page's chart figures.
4. Compare the City's own totals with the budget books, every year, and explain each difference. Do this from the PDFs before reading `notes/known-data-problems.md`.
5. Take the figures in the opening section and the result table of each yearly page in `docs/`, and check them too.

### Part B: the judgements

This is the most important part, because a wrong mapping can still add up perfectly.

1. **Sort some rows blind.** Before opening `mappings/`, take the 60 largest rows by dollars in each year, plus 40 chosen at random, and decide from the City's labels alone whether each is a revenue, an expense, an offset or a transfer. Save the answers, then compare them with ours. Report every disagreement, including those where ours turns out to be better.
2. **The same thing, treated the same way.** Make a table of every rule against the eight years. For each rule missing from some years, find out whether the City's rows changed or we did. These rules aren't in all eight: C20 to C33. Look also for rows with the same labels and different treatment.
3. **Reasons and sources.** For every rule, and every journal entry, that moves $50 million or more in any year, open the cited page. Check that it says what we say it does, about that year. Sample 40 of the smaller ones.
4. **The largest estimates.** Start with these, and add others that are found:
   - Splitting debt charges into interest and principal (J04), in every year.
   - Expected COVID-19 support (C23), 2021 to 2023.
   - Expected federal shelter funding (C21), 2024 and 2025.
   - Special levies counted as property tax, with the matching transfer to reserves (C04).
   - Costs charged to capital projects (C20), 2019 to 2025, and how 2026 differs.

   For each one, say what the surplus would be under the most reasonable alternative.
5. **The groupings.** Check the statement's groups (`{year}.groups.csv`), the program codes, and the Budgetpedia groups by function. Look for a unit whose code hides a real change in what it does.

### Part C: the known soft spots

1. The staffing estimates in `mappings/staff-positions.estimates.csv`: 70 of the 468 counts in `output/staffing.csv` are estimates. Check the method and the arithmetic of each kind.
2. The corrections made to the yearly pages after the review of December 20 (four what-ifs and one sentence), which no separate session has reviewed.
3. The six trend notes changed in version 1.6.1, also not reviewed. Then the amounts quoted in all the other notes in `trend-notes.csv` and `support-notes.csv`.
4. The "Weak points" and "Estimates and open items" sections of the eight pages. Is each still true? Is anything missing that parts A and B found? Do the eight pages say the same thing where the facts are the same?
5. The "Still open from earlier days" list in `agenda.md`: which items are settled, out of date or forgotten.

### Part D: what can be used again

Sort the method, the scripts, the checks and the two skills into three groups, with a reason for each:

- **General:** would work on any government's or organization's financial figures.
- **General after a change:** say what the change is, and how large.
- **Fits only these budget files.**

Also list what is written in code but should be in a mapping file (years, names, labels, row numbers), anything done twice in two places, and what a newcomer would need to be told.

### Part E: housekeeping

1. **Rebuild everything from scratch,** in a separate copy of the repository outside the project folder, following only the instructions in `CLAUDE.md`. Compare the result with what's in git and with the live site. *Needs a slot from Workboxes.*
2. Check `data/MANIFEST.sha256`, the checksums in `data/products/revisions.csv`, and `ai-scripts/check_drive_sources.py`.
3. Check `CLAUDE.md`, `README.md`, the skills, `CHANGELOG.md` and the notes against the files. List what's wrong, out of date or repeated, and what could be shorter.
4. Check that each brief's status is right. For example, cbrief-065 still says `running`.
5. List files and code that nothing uses. Delete nothing.
6. Say which of our checks could pass while the thing they check is wrong. Try a few planted mistakes, in a copy.

### For Henrik to judge

Every auditor here is a Claude session, and so was everyone who did the work. They may share the same blind spots, and `CLAUDE.md`, which each session reads, already says what we think. No outside reader has been arranged. So part B also gives Henrik **20 judgements to make**, chosen by dollars at stake and by how easily they could go the other way.

Each one gives the City's own words, the amount and year, and the possible treatments, with what each does to the surplus. It doesn't say which one we chose, or what the auditor thinks. Those go in a separate list, to open afterwards.

**Inputs:** `data/`, `working/`, `mappings/`, `output/`, `docs/`, `CLAUDE.md`, and both skills. Parts C to E also use the briefs and notes.

**Questions for Henrik:**
1. *How much of the dashboard is included?* Recommended: its figures, and the words that explain them. Its code and layout were reviewed with each version.
2. *Stop between parts?* Recommended: stop for Henrik after part B, since what it finds decides how much C to E matter. Otherwise go straight on.

**Deliverable:** this file's Report, one section for each part, and a combined list of findings at the top. Also `notes/2026-12-28-judgements-for-henrik.md` and `notes/2026-12-28-judgements-our-answers.md`.

**Out of scope:** fixing anything, new features, dashboard code and layout, Safari and iPhone, and anything for 2027.

**Done when:**
- Each part says what it checked, what it found and what it couldn't check.
- Every finding has a rank, evidence, a size and a suggested fix.
- The auditor's own code and saved blind answers are kept until Henrik has decided on the findings.
- Henrik has the 20 judgements, and the list to decide from.

## Approval

Approved as written, with both recommendations (Henrik, 2026-12-28). Henrik also asked for a methodical way to dispose of the findings, and said that the audit can be deferred if it threatens the Opus quota for Workboxes. Both were added to the Brief before it ran.

## Report

_(one section for each part, with the model and usage)_
