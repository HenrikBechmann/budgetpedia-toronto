---
title: The housekeeping fixes from part E of the audit
status: running
written: 2026-12-30
written_at: cd6d0b5
depends_on: pbrief-021
---

# cbrief-073: The housekeeping fixes from part E of the audit

## Brief

**Goal:** make the fixes that Henrik approved for findings E-01 to E-44 ([findings.md](findings.md)). The evidence for each is in part E of [pbrief-021](pbrief-021-audit-of-the-work-so-far.md). When they're done and checked, the audit closes and this version becomes the baseline.

**Approval:** Henrik, 2026-12-30: "yes, approved, the whole list". It covers the 21 fixes, the new wording in `README.md`, leaving E-41, E-43 and E-44 as they are, and removing the branch and folder of cbrief-072.

**Rule for all of it:** no published figure, label or file changes. `working/`, `output/`, `data/`, `docs/` and the dashboard's data files stay byte for byte the same. The one change in `mappings/` is the wording of a source note in `lenses.csv` (E-35), which may also show in the dashboard's `lenses.json` at the next export.

### Part 1: the checks (E-01 to E-05, E-09, E-10, E-34)

| Finding | What to build |
|---|---|
| E-01 | A new tool, `ai-scripts/check_approvals.py`. It lists every row in `mappings/` that was changed, added or removed since a given commit, and says which ones have the same approval as before. By default it compares with the last commit that changed `data/products/revisions.csv`, the last publishing. It can't know whether a change was approved, so it lists them for a person to answer |
| E-02 | `check_page.py` exits with 1 when a claim fails. It ties the main figures in the sentences of a page's opening sections (revenues, expenses, surplus) to the statement |
| E-03 | `--check` for `export_staff_positions.py` and `export_statscan.py`, working as in `export_net_budgets.py`: compare with the source, write nothing, exit 1 on a difference |
| E-04 | A new tool, `ai-scripts/check_front_page_links.py`. It reads the name of the file behind each link on the front page and in `README.md`, and compares the year and revision with the newest in `revisions.csv`. It also shows the "Last updated" date |
| E-05 | `check_organization.py` compares each program's area with the subtotal it stands under in `2019-2026.net-budgets.csv`. The known exceptions are listed, each with its reason |
| E-09 | Compare the seven phrases in `check_about.py` with their documents, and record the file and PDF page beside each. If one is wrong, stop and tell the planner: the wording is Henrik's |
| E-10 | The missing-year check runs before `check_about.check()` |
| E-34 | Every list of years: use one shared list, or make the script stop when a year in `output/` isn't in its list. Choose the smaller change. Add the two missing tools to `ai-scripts/README.md` |

**Checks:** plant the mistake that part E planted for each (in a copy, never here), and show that it's caught now. Then run each changed script on the real files, and show that nothing in the folders above changed.

### Part 2: the documents (E-06 to E-08, E-31 to E-33, E-35 to E-44)

Done by the planner session.

- `README.md` and `.gitignore`: the approved wording, and the other places named in E-31.
- `CLAUDE.md`: correct it, and move passages to `mappings/README.md`, `scripts/README.md` and `notes/source-files.md`. No rule may be lost.
- `agenda.md`: cut it. Keep every idea that wasn't built. The published files go to `sessions/published-files.md`.
- `sessions/README.md`: finished rows go to `sessions/history.md`, corrected, with short statuses.
- The front matter of the 12 briefs, the note in cbrief-047's Review, and the small wording in E-35.

**Checks:** every link in the changed files works. Every link to a published file is still there, unchanged. Each passage taken out of `CLAUDE.md` is in its new place.

**Out of scope:** new features, a deploy, and anything that changes a figure.

**Done when:** both parts are committed, a session that didn't make the fixes has checked them, and every E row in `findings.md` is closed.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
