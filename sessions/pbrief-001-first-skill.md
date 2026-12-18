---
title: First skill, correct and extend one year's spreadsheet
status: done
written: 2026-12-18
depends_on: none
---

# pbrief-001: First skill, correct and extend one year's spreadsheet

## Brief

**Goal:** a first version of a reusable skill that takes one year's budget spreadsheet and proposes the corrections and extensions it needs, following Henrik's method.

**Inputs**
- Henrik's description of the steps. This is the main input, and the work can't start without it.
- `CLAUDE.md`: file layout, data layers and known problems.
- `working/2026.operating-budget.csv`, read through scripts that print summaries.

**Decided (Henrik, 2026-12-18)**
- Start with 2026. It's the most recent year, and it has no filler rows or stray spaces in its labels.
- The skill is called `prepare-budget-year`.

**Questions for Henrik**
1. What do you correct, and how do you recognize it?
2. Which columns or rows do you add, and where do their values come from?
3. Which decisions need your judgement, and which can follow a rule?
4. What should the result look like? A few sample rows or a list of columns is enough.

**Deliverable**
- `.claude/skills/prepare-budget-year/SKILL.md`: the steps, how to make each judgement, when to stop and ask, and what to check.
- Proposed corrections and extensions for 2026 in `mappings/`, each marked as proposed, with a reason and source.
- A draft coding brief for applying them.

**Out of scope**
- Code that applies the corrections or extensions.
- Combining or comparing years, and the dashboard.
- Changes to anything in `data/` or `working/`.

**Done when**
- Every step Henrik described is in the skill, or listed in the Report as left out, with the reason.
- Every proposed correction and extension has a reason and source.
- Henrik has approved, corrected or rejected each one, recorded under Approval.
- The skill says what to do when a year doesn't fit its rules.

**Afterwards:** a fresh session runs the skill on a different year. Whatever it gets wrong shows what the skill is missing.

## Approval

**2026-12-18:** Henrik approved the 2026 journal entries (J01–J04) and classification rules (C01–C12, D01, D02) as written: "I approve the mappings". The files were then renamed without `.proposed`.

Not changed by this approval: tax write-offs stay as expenses. Claude had recommended moving them to offsets, but the approved rules don't do that. Open until Henrik decides.

## Report

- **Model and usage:** Opus 5.5. No `/usage` reading taken.
- **Produced:**
  - `.claude/skills/prepare-budget-year/SKILL.md`
  - `mappings/2026.journal-entries.csv`: 4 entries, 7 lines
  - `mappings/2026.classification.csv`: 14 rules covering all 18,034 rows
  - `sessions/cbrief-001-apply-journal-and-classification.md`, a draft
- **Result as approved** (2026, $ millions, City's signs):

  | | |
  |---|---:|
  | Revenues | −16,928.9 |
  | Expenses | 15,826.3 |
  | Operating surplus | −1,102.6 |
  | Net internal transfers | 1,102.6 |
  | Balance | 0.0 |

  The exact balance is −$0.24, which is rounding in the published file.
- **Matches with the 2026 budget book, PDF p. 263:** the Water, Waste and Parking surpluses, capital from current (96,941 thousand) and net debt charges (718,067 thousand, after reserve draws). The book's notes 1 and 2 say the surpluses are capital contributions and, for Parking, partly a dividend to the City.
- **Open points** (each is handled in the approved rules as described):
  1. Other Recoveries ($92.0M, 84 rows): the file shows the program but not who pays. Proposed as offsets throughout. The largest, Exhibition Place ($14.6M, Exhibitions & Events), could be outside income from event clients.
  2. Tax write-offs ($33.3M) and tax increment grants ($41.3M, TIEGs): left as expenses. Under the discount rule they could offset tax revenue.
  3. Contributions from local boards ($28.7M), the smaller Parking Authority payments ($5.7M) and Legal Services' "Cont From Current" ($0.8M): left as revenue. Some may be internal.
- **Left out:** parking tag enforcement (step 5 of the method), which Henrik has put off until later.
- **What the skill should learn:** already in the draft. The main lessons are that a zero balance doesn't prove the classifications, that the City's labels don't reliably show what is for capital, and that the City can move an offset from one side to the other between years.

## Review

_(only if Henrik asks for one)_
