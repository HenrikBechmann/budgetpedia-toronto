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

### Part 1: the checks (a subagent on Opus, 2026-12-30)

Each planted mistake was made only in a copy of the project. "Before" is the code at 1dc0f86.

| Finding | What was built | The planted mistake | Before | After |
|---|---|---|---|---|
| E-01 | `ai-scripts/check_approvals.py`. It exits with 1 when there is something for a person to answer | Nine of part E's, and a removed row | No such tool | Each listed, exit 1 |
| E-02 | `check_page.py` exits with 1 when a claim fails, and ties the opening sentences that give the surplus to the statement | Three wrong figures on the 2025 page | Two "not checked", one listed as failed; exit 0 | Exit 1 for each |
| E-03 | `--check` in `export_statscan.py` and `export_staff_positions.py` | A wrong price index, and a wrong staff count | No such option | Exit 1 for each |
| E-04 | `ai-scripts/check_front_page_links.py` | A link to the wrong year, and an old "Last updated" date | No such tool | Both named, exit 1 |
| E-05 | `check_organization.py` compares areas with the budget books | Fire Services one year too long in its old area | Exit 0 | Exit 1, naming it |
| E-09 | `check_about.py` holds the printed words, the file and the PDF page behind the seven phrases, and looks for them | A wrong figure in both the About and the script | Exit 0 | Exit 1 |
| E-10 | The missing-year check runs first | 2026 taken out of `staffing.csv` | "ZeroDivisionError" | "output/staffing.csv has no rows for 2026" |
| E-34 | One list of years, `YEARS` in `export_dashboard.py`, used by 12 scripts. `ai-scripts/README.md` lists the missing tools | A file for 2027 in `output/` | Exit 0 in the five scripts tried | All 12 stop, and say where to add it |

**All seven phrases in the About are right.** But the $342.2 million that Toronto Community Housing gets from the City isn't printed in the budget book. It's the sum of four amounts on PDF p. 151: 332.6 + 3.3 + 5.1 + 1.2. The 2026 page cites the page without saying so. Henrik agreed on 2026-12-30 to say so on that page, and it was added in a commit of its own, after the fixes.

**Not checked by the new tools:** our split of agencies into large and other, because the book has none. Two of the known exceptions in E-05 rest on Henrik's decision of 2026-12-21 to keep Arena Boards and Community Centres with the agencies.

**Found and not fixed:** `check_page.py` can still miss a wrong amount beside a row number. On the 2025 page (line 393), $1,221,942 for $1,221,924 was listed as not checked.

**Nothing else changed.** Checksums of `working/`, `output/`, `data/`, `docs/`, `mappings/` and `web/` before and after differ only in `lenses.csv` and the new `mappings/README.md`, both from part 2. In the copy, `export_dashboard.py` and seven other scripts wrote the same files with the old and new code.

The planner session read the changes, and ran the new checks on the real files, with `check_page.py` for all eight years. Every one exits with 0.

### Part 2: the documents (planner session, 2026-12-30)

| Finding | What was done |
|---|---|
| E-06, E-07, E-34, E-36 | New [scripts/README.md](../scripts/README.md): every script in order, the checks before publishing, the lists of years, and how to rebuild a published spreadsheet to compare it |
| E-08, E-32, E-36, E-43 | `CLAUDE.md` went from 26.4 to 18.7 KB. Moved to [mappings/README.md](../mappings/README.md), `scripts/README.md` and [notes/source-files.md](../notes/source-files.md), all new. Corrected: the TypeScript line, the articles folder, the sentence on "the full list" of terms, and the two summary tables that no script reads |
| E-31 | `README.md` has the approved wording. The size of the PDFs is corrected there and in `.gitignore` |
| E-33, E-37 | `agenda.md` went from 60.8 to 18.9 KB. The published files are in [published-files.md](published-files.md), with every row unchanged |
| E-35 | Reworded: the source of the By functions lens in `lenses.csv`, the note on services in `known-data-problems.md`, and the "Not covered yet" list of `prepare-budget-year`. `CLAUDE.md` names the method note. The two `cbrief-072` notes keep their names, because a finished brief links to them, and both give their dates in the first lines |
| E-38 to E-40 | 91 finished briefs are in [history.md](history.md), and `README.md` here has only the rules and the open queue. `status` is now one word everywhere. That changed 27 briefs: the 26 with more after the word, and cbrief-065, which was wrong without it |
| E-41 | A note in cbrief-047's Review |
| E-42 | The branch and folder are removed. The folder held no work of its own. The project's `data/` had 384 files before and after |
| E-44 | `notes/.gitkeep` and `sessions/.gitkeep` removed |

**Checks:**

- **Links:** 150 links between files in the 38 changed documents. Three don't work: two headings quoted from another page in cbrief-072, and a path shortened with "…" in cbrief-040. All three are old, and aren't meant as links.
- **`CLAUDE.md`:** every passage taken out was compared with the new files. The closest match for each says the same thing. The list of which brief built which year is now only in `history.md`.
- **`mappings/README.md`** names every kind of file in the folder, and no others.

## Review

_(added by a fresh session)_
