# Sessions

Planning and coding work runs from numbered briefs, one file each. This page holds the rules and the open queue only. Finished briefs are in [history.md](history.md), and the published spreadsheets and their links in [published-files.md](published-files.md). Open questions and ideas are in [agenda.md](agenda.md). History stays in the briefs, so keep this page short.

Adapted from the Workboxes sessions repository.

## Two kinds of brief

- **Planning brief (`pbrief-NNN-short-title.md`):** works out a method, a set of proposed mappings or a design. It writes no processing code. Start from `TEMPLATE-pbrief.md`.
- **Coding brief (`cbrief-NNN-short-title.md`):** builds something already decided. Start from `TEMPLATE-cbrief.md`.

Each file has three parts: the **Brief**, a **Report** added by the session that runs it, and a **Review** added by a fresh session. Once a brief is running, don't change its Brief section. Put corrections in the Report.

In a brief's front matter, `status` is one word: `queued`, `waiting`, `running` or `done`. Anything more, such as what it waits on, goes in the queue below or in the Report, so that the statuses can be searched and don't go out of date.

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

Open briefs only. When a brief is finished, move its row to [history.md](history.md), with its dates.

| Brief | Title | Status |
|---|---|---|
| [cbrief-073](cbrief-073-the-housekeeping-fixes.md) | The housekeeping fixes from part E of the audit | running |
| [pbrief-021](pbrief-021-audit-of-the-work-so-far.md) | An audit of the work so far, with findings only | running: all five parts are done, and it closes when cbrief-073 is checked. Every finding and its outcome is in [findings.md](findings.md) |
