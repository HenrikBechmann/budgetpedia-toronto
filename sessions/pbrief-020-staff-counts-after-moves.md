---
title: Staff counts in the year that a service moves, starting with the Housing Secretariat and Shelter in 2022
status: queued
written: 2026-12-25
depends_on: cbrief-060 (run this after version 1.5.0 is deployed)
---

# pbrief-020: Staff counts in the year that a service moves

## Brief

**Goal:** settle what the dashboard and `output/staffing.csv` should show for the Housing Secretariat (P02) and Shelter (P42) in 2022, and whether any other program has the same problem in the year of a move.

**Where it comes from:** Henrik asked whether the next year's figures could be the basis for a corrected estimate, when a service moves and the staff count doesn't (2026-12-25). The planner's first look says yes for 2022. Check everything below again; none of it has been reviewed.

**What the planner found**

1. **The count and the dollars describe different structures.** Council approved 54 positions for Housing and 1,127 for Shelter. The approved 2022 Shelter budget note (`2022.Shelter, Support and Housing Administration.96c0-…-Budget-Note.pdf`, PDF p. 11) has that count beside a budget that still holds Social Housing System Management, $562,857.5 thousand. The detailed budget has $558.2M of that service under Housing, and only $4.6M under Shelter. So the count is from before the move, and the detailed budget from after most of it. This looks like timing, not a forgotten update.
2. **The City restated the 2022 positions a year later.** The 2023 budget notes, in Table 1, column "2022 Budget", row "Approved Positions", all positions, capital included:

   | | Approved in 2022 | Restated in the 2023 notes | Source of the restated figure |
   |---|---:|---:|---|
   | Housing Secretariat | 54 | 230.0 | `2023.Housing Secretariat.backgroundfile-231042.pdf`, PDF p. 16 |
   | Shelter, Support and Housing Administration | 1,127 | 946.1 | `2023.Shelter, Support and Housing Administration.backgroundfile-231127.pdf`, PDF p. 12 |
   | Both | 1,181 | 1,176.1 | |

3. **So Shelter's 2022 figure on the dashboard is probably wrong.** It shows 1,090 operating positions and $107,322 of pay for each. The count includes about 176 people whose pay is under Housing. Housing shows no measure for 2022 (Henrik, 2026-12-22, pbrief-011, question E).
4. **The restated counts give averages that look odd.** Less the capital positions approved in 2022 (4 and 37), they are 226 and 909.1 operating positions:

   | Average pay | 2021 | 2022, restated count | 2023 |
   |---|---:|---:|---:|
   | Housing Secretariat | $128,628 | $78,915 | $106,114 |
   | Shelter | $110,649 | $128,678 | $112,849 |

   The reason isn't known. Some leads: the restated dollars differ from the detailed budget's too (Shelter $628.0M gross against $673.6M; Housing $701.7M against $646.9M); the Shelter note gives $117,776.2 thousand of salaries and benefits for the 2022 budget (PDF p. 13); $3.3M of pay for Social Housing System Management is still under Shelter in the detailed budget; the Shelter note mentions COVID-19 pay; and the Housing note mentions vacancies. The capital split of the restated counts isn't given, so 4 and 37 are an assumption.

**Inputs:** `output/staffing.csv`, `mappings/staff-positions.estimates.csv` and `scripts/export_staffing.py`; `data/summaries/{year}.staff-positions.csv`; `mappings/program-scope-changes.csv` (12 moves: 6 in 2020, 2 in 2022, 3 in 2025, 1 in 2026); `working/2021.csv` to `working/2023.csv`; the budget notes above, and those of the year after each move; `sessions/pbrief-011-staffing-measures.md` for the rules in force. Read PDFs with `ai-scripts/pdf_text.js`.

**Work to do**

1. Check findings 1 to 4 against the files.
2. Look for the reason behind the averages in finding 4. Separate what the files show from guesses.
3. Do the same check for each of the other 10 moves, for both programs. Does the count approved in the year of the move come with the same services as the detailed budget? Where the next year's note restates the count, compare the two. Most of the budget notes from 2024 on aren't in the project, and there are none for 2027, so say plainly which moves can't be checked. If a note that would settle one is missing, name it, and don't download it.
4. Look also for a restated count that differs a lot from the approved one where no move is listed. List those, but propose nothing for them.
5. Propose what to show for each case found, with the figures before and after for the programs, their groups and the whole City.

**Rules**

- No figure is taken from pay alone. An average that we get by assuming an average isn't a finding.
- Never count the same staff in two programs. Whatever is proposed for one program of a pair has to fit the other.
- A restated count is the City's figure, but its operating share is our estimate, so it's marked as one, with its reason and source.
- The approved counts stay in the data, beside any restated ones. The City's total for 2022 doesn't change without a reason: account for the 4.9 positions between 1,181 and 1,176.1, or say that they're unexplained.

**Questions for Henrik:** bring each with a recommendation.

- A. For 2022, which of these: the restated counts for both programs, marked as estimates; no measure for either program; or a measure for the two together only? The planner has no recommendation until the averages are understood.
- B. Do the notes on the 2022 moves need new wording? They now say that "the two programs' staffing figures can't be compared across the change".
- C. Should the general rule go in the `prepare-staff-positions` skill: in a year when a service moves, check that the count and the dollars cover the same services, and look at the next year's budget note?

**Deliverable:** this file's Report, with the evidence, the proposed rows for `mappings/staff-positions.estimates.csv` and any proposed wording. Don't change the mapping file, `output/`, the scripts or the dashboard. A coding brief makes the changes after Henrik approves them.

**Out of scope:** activity trends; a split of positions by service; the audit of other years' estimates; anything under `data/`.

**Done when:**

- Each of the 12 moves has a result: the count fits, the count doesn't fit, or it can't be checked, with file and PDF page.
- The 2022 averages are explained, or the Report says what was tried and that they aren't.
- Every proposed figure has a source, a reason and its effect on the groups and the City.
- Henrik's questions are ready, each with a recommendation.

**Machine:** reading and small scripts only. No browser or build. Opus only.

## Approval

- The brief itself: Henrik, 2026-12-25 ("yes, write that brief, to run after 1.5.0"). Its results need Henrik's approval, and nothing here goes live before that.

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
