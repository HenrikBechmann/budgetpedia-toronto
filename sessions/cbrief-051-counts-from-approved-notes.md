---
title: Use the City's own staff counts from the approved budget notes, 2020 and 2021
status: done
written: 2026-12-23
written_at: 84176e8
depends_on: pbrief-011 (approved 2026-12-22); cbrief-050
---

# cbrief-051: Staff counts from the approved budget notes, 2020 and 2021

## Brief

**Goal:** 13 operating counts that we marked as estimates become the City's own figures, each with its quote and page. One of them is corrected by one position.

**Why:** for these programs, Council's agenda item gives a split from before changes made in the same decision, so pbrief-011 estimated the split after them. The approved budget notes print it. The cold test in cbrief-050 found this.

| Year | Program | Code | Total | Capital | Operating, in the note | Our estimate | Note, PDF page |
|---|---|---|---:|---:|---:|---:|---:|
| 2020 | Children's Services | P07 | 1,074.8 | 0 | 1,074.8 | 1,074.8 | 4 |
| 2020 | Fleet Services | P22 | 208 | 3 | 205 | 205 | 4 |
| 2020 | Municipal Licensing and Standards | P29 | 538.5 | 0 | 538.5 | 538.5 | 5 |
| 2020 | Office of the Chief Financial Officer and Treasurer | P34 | 112 | 6 | 106 | 106 | 4 |
| 2020 | Office of the Controller | P36 | 693 | 35 | 658 | 658 | 4 |
| 2020 | **Parks, Forestry and Recreation** | P39 | 4,639.1 | 157.9 | **4,481.2** | **4,482.2** | 5 |
| 2020 | Shelter, Support and Housing Administration | P42 | 960.6 | 41 | 919.6 | 919.6 | 5 |
| 2020 | Social Development, Finance and Administration | P43 | 259 | 0 | 259 | 259 | 4 |
| 2020 | Toronto Employment and Social Services | P49 | 1,801.5 | 11 | 1,790.5 | 1,790.5 | 4 |
| 2020 | Toronto Public Library | P55 | 1,769.8 | 5 | 1,764.8 | 1,764.8 | 4 |
| 2021 | Social Development, Finance and Administration | P43 | 283 | 11 | 272 | 272 | 7 |
| 2021 | Toronto Paramedic Services | P50 | 1,725.3 | 3 | 1,722.3 | 1,722.3 | 7 |
| 2021 | Toronto Public Health | P54 | 2,412.6 | 4 | 2,408.6 | 2,408.6 | 9 |

The Lobbyist Registrar in 2020 stays an estimate, because its note gives no split.

**Inputs:** the 13 notes in `data/budget notes/`; `scripts/export_staff_positions.py` and `export_staffing.py`; `mappings/staff-positions.estimates.csv`.

**Approval:** Henrik, 2026-12-23: "all approved as recommended". The question named the 13 counts and the change to Parks, Forestry and Recreation. It was needed because this takes 13 approved rows out of the estimates file and changes one published figure.

**Output:**
- 13 `budget note` rows in the 2020 and 2021 staff tables. The script now ties such a row to a `book only` row, so it must also accept a `total` row.
- 13 fewer rows in `staff-positions.estimates.csv`, with its columns unchanged
- `output/staffing.csv` and the dashboard's data, rebuilt
- the sentences that describe the estimates, wherever they appear, such as About's "Where the counts come from" and "Staff counts are partly our estimates"

**Checks:**
- The only count that changes is Parks, Forestry and Recreation in 2020, by −1.0. The whole City goes from 52,972.0 to 52,971.0 that year. Pay and support in dollars don't change.
- The share of positions that we estimate goes from 48% to 26% in 2020, and from 48% to 45% in 2021. No other year changes.
- Every quote is on its page. Both scripts give identical files when run twice.
- Search About, the pages and the notes for the old shares, counts and descriptions.

**Out of scope:** 2022 and 2023 (for 2023 we have only staff's notes); the TTC's split.

**Done when:** the files agree with the table above, the checks pass, and the dashboard is rebuilt. It goes out with the next deploy that Henrik approves.

## Report

Done 2026-12-23 (Claude Opus 5.6), in the same session as cbrief-052. Deployed 2026-12-23 (see cbrief-052).

- **Result:** the 13 operating counts are now the City's own. Twelve keep their figures. Parks, Forestry and Recreation 2020 goes from 4,482.2 to 4,481.2, so the whole City goes from 52,972.0 to 52,971.0 that year.
- **A figure in the Brief is wrong.** It expects our estimated share for 2021 to go from 48% to 45%. It goes from 48.2% to 40.0%. 2020 goes from 48.3% to 26.0%, as expected.
- **Changed:**
  - `scripts/export_staff_positions.py`: 13 entries. A `budget note` row can now give the split of a `total` row's program as well as a `book only` one's. The script stops if the note's total isn't the budget book's.
  - `scripts/export_staffing.py`: stops if a program has both an estimate and a budget note's split.
  - `mappings/staff-positions.estimates.csv`: 13 rows fewer, same columns. The Lobbyist Registrar 2020 stays.
  - The 2020 and 2021 staff tables: 10 and 3 new rows, at the end, so that no row number changes. The notes on the 13 programs' `total` rows name them.
  - `output/staffing.csv` and the dashboard's `common.json`: rebuilt.
  - Words: two sentences in About, `CLAUDE.md`, `notes/known-data-problems.md` and the `prepare-staff-positions` skill.
- **For readers of the files on GitHub:** no file name or column changed. In `staffing.csv` the 13 rows' `count_source` goes from `estimate` to `city`, and their `count_method` from `book total less capital` to `budget note`.

**Checks**

- Each of the 13 quotes is on the page cited, with the Brief's figures, and says that Council approved it.
- The only count that changes is Parks, Forestry and Recreation 2020. Its pay per position goes from $68,608 to $68,623. Pay and support in dollars are the same for every program and year.
- The staff tables of the other six years didn't change. Both scripts gave identical files when run twice. The second run of the staff tables took the years in reverse order.
- No old share, count or description is left in About, the pages or the notes. The old figures remain in the Reports of pbrief-011, cbrief-042 and cbrief-050, as history.
- The dashboard's downloaded table differs from the last build's only in that count, its total, the 13 estimate notes, and cbrief-052's item 4.

**For the skill** (added, step 4): look for the split in the approved budget note before estimating it, even when the decision gives a split.

## Review

**Result: passes, with one word in About to change.** All 13 counts are the City's own, and only one figure moves. Reviewed 2026-12-23 by a fresh session (Claude Opus 5.6).

**What I checked**

- **The 13 quotes,** against text that I extracted from the budget notes myself. Each is on the page cited, with the Brief's figures. In one (Social Development, Finance and Administration 2020, page 4), the extracted text has stray list numbers in the middle of the sentence. All 13 notes say that Council approved or adopted the recommendations.
- **`output/staffing.csv`, old against new.** It has 468 rows both times, with the same columns and order. Exactly 13 rows changed, in their source and notes. Only Parks, Forestry and Recreation 2020 changed in its figures: 4,482.2 to 4,481.2 positions. Pay and support in dollars are the same everywhere.
- **City totals.** 2020 goes from 52,972.0 to 52,971.0, and no other year changes. The estimated share falls from 48.3% to 26.0% in 2020, and from 48.2% to 40.0% in 2021, as the Report says.
- **No double counting.** The staff tables gain 10 rows in 2020 and 3 in 2021, all `budget note` rows. The sums of the `total` and `book only` rows are unchanged: 57,269.7 and 57,802.45. The other six years' tables are identical.
- **The estimates file.** It goes from 117 rows to 104: exactly the 13 are gone, and none was added.
- **A second run in a separate copy.** The staff tables for 2020 to 2022, and `output/staffing.csv`, came out identical.
- **The estimates that remain in 2020 and 2021.** I searched the notes for a split that was missed, and found none.
- **Old figures.** None is left in About, `docs/`, `notes/`, the README, the front page or the skills.

**Findings, by importance**

1. **About calls all of these notes "approved", and one isn't.** It says "Some programs' approved budget notes give the split". The split for Solid Waste Management Services 2020 comes from staff's version, whose total equals the budget book's approved figure. The staff table says so. Suggested fix: drop the word "approved" at the next deploy.
2. **The Report leaves out one small change.** Support per position for Parks 2020 also moves, from $11,294 to $11,297.

**Not checked**

- A second run of the staff tables for 2019 and 2023 to 2026. Their files didn't change.

**Question for Henrik**

- **Drop "approved" from that sentence in About?** Recommended: yes, at the next deploy. It isn't urgent.
