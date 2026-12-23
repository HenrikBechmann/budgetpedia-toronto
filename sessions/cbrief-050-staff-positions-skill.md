---
title: The prepare-staff-positions skill
status: done
written: 2026-12-23
written_at: 84176e8
depends_on: pbrief-011 (approved 2026-12-22)
---

# cbrief-050: The prepare-staff-positions skill

## Brief

**Goal:** a skill that holds the method for a year's staff counts, so that 2027 can be done from it. Until now the rules were spread over cbrief-013, cbrief-015, pbrief-011, cbrief-042 and the scripts.

**Inputs:** the lessons in those four briefs and their reviews; `scripts/export_staff_positions.py` and `scripts/export_staffing.py`; the staff tables and the two mapping files.

**Approval:** Henrik, 2026-12-23: "let's do the review, the skill, and then call it a day". pbrief-011 (approved 2026-12-22) says which lessons belong in it.

**Output:**
- `.claude/skills/prepare-staff-positions/SKILL.md`
- one rule in `prepare-budget-year`: when two printed totals disagree, test each against the change printed beside it

**Checks:** a cold test. A fresh session gets only the skill and the City's PDFs, copied to a folder of their own, and works out the counts for a sample of programs by hand. Its answers are compared with the approved ones. No year is unseen, because all eight were used to write the skill, so this tests whether the skill can be followed, not whether it covers a new year's surprises.

**Out of scope:** changes to the scripts, mappings, staff tables or `output/`. Two general rules for CLAUDE.md are proposed to Henrik, not added.

**Done when:** the skill is written, the cold test's result is in the Report, and the skill's status says what was and wasn't tested.

## Report

Done 2026-12-23 by the planner's session (Claude Opus 5.6).

- **Built:** `.claude/skills/prepare-staff-positions/SKILL.md`. `prepare-budget-year` has the rule on two printed totals.
- **Added beyond the Brief:** pbrief-016's two lessons, in `prepare-budget-year`: name one-time items, and look for a planned move when a program's amount jumps.
- **The cold test:** a fresh agent worked out 2020 for 18 lines, in a folder with only the skill, the City's PDFs for 2019 to 2021, the program codes and the dollars by program. 2020 has the most traps. It didn't open the project's folder, but the project's CLAUDE.md and memory index load by themselves; they have no 2020 counts.
  - **Counts:** all equal the approved ones. For the lines with a measure, that is `operating_positions` in `output/staffing.csv`. City Council has none in both, and parking tags have 394 or 397 with no measure.
  - **Pay per position:** within 0.2% for all 16 lines that have a measure. Water and Solid Waste differ most, because the test took off all capital recoveries instead of each program's 2026 share.
  - **Wording:** it reported where it had to guess. The corrections are in the skill, except the TTC item below.
- **What the test found in our work:** pbrief-011 estimated operating positions for 11 programs in 2020 and 3 in 2021 as the book's total less the item's capital positions, because the item's split is from before changes. The approved budget notes print the split after the changes for 10 of the 11 and all 3. I checked each on its page. Twelve equal our estimate. Parks, Forestry and Recreation in 2020 is 4,481.2 in the note (p. 5) and 4,482.2 in our estimate, because one of the added positions is a capital one. [cbrief-051](cbrief-051-counts-from-approved-notes.md) proposes the correction.
- **Not tested:** a year that nobody had read before, adding a year to the scripts, the whole-year checks, and the skill's wording after the corrections.

**Questions for Henrik**

1. The two general rules for `CLAUDE.md` that pbrief-011 proposed, under "Rules for working with the data":
   - "When a script writes a quote from a PDF, have it check that the words are on the page it cites."
   - "When a document for one year is evidence about another, say which years it covers, and that the rest is our reading."

   *Recommendation:* add both.
2. **The TTC's split, for later.** The budget book gives Wheel-Trans its own total (623 in 2020). In 2019 its operating count equalled that total. Using the book's total, instead of splitting by pay, would give Wheel-Trans 623 rather than 619.9 in 2020. It's a change to an approved method, and small. *Recommendation:* decide it when 2027 is prepared, after checking every year.

## Review

_(only if Henrik asks for one)_

**Answer to question 1:** approved by Henrik, 2026-12-23 ("all approved as recommended"). Both rules are in `CLAUDE.md`.
