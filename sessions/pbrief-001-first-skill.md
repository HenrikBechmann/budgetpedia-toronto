---
title: First skill, correct and extend one year's spreadsheet
status: waiting (Henrik's description of the steps)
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

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
