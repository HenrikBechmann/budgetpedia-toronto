---
title: The dashboard's approved wording and decisions, before deploying
status: queued
written: 2026-12-22
written_at: b8be8f7
depends_on: cbrief-036 and its review; Henrik's decisions of 2026-12-22, recorded in sessions/agenda.md and notes/2026-12-22-dashboard-wording.md
---

# cbrief-037: The dashboard's approved wording and decisions, before deploying

## Brief

**Goal:** the dashboard has every wording change and decision Henrik approved on 2026-12-22, and is ready to deploy when he says so. It is not deployed by this brief.

**Inputs**

- The cbrief-036 Review (2026-12-22, commit 713da53): its follow-ups 1 to 3, approved by Henrik the same day, are outputs 3, 5 and 6 below.
- `notes/2026-12-22-dashboard-wording.md`: all 60 items, approved by Henrik on 2026-12-22 ("all agreed"), including each ⚑ suggestion as written.
- The cbrief-036 Report's decisions 1 to 6 and cbrief-035's follow-up 3, approved the same day (`sessions/agenda.md`, carryforward from December 21).
- pbrief-012's question 1: the lens labels "By program", "By inputs", "By org units" and "By functions" (approved 2026-12-22). "By functions" doesn't exist yet; rename the other three.
- cbrief-035's Review: follow-ups 7 (Cite and CSV for trends), 8 (notes on years that can't be compared, in compare mode) and 13 (file names, oxlint, SVG saving), still open.

**Approval:** Henrik, 2026-12-22, as above. No mapping changes except the wording in `mappings/filters.csv` (item 60) and the lens labels in `mappings/lenses.csv`, both approved.

**Output**

1. **The ⚑ items of the wording list:**
   - 1: the footer adds "It's a draft, made with an AI assistant. Separate AI sessions have checked it, but no separate person has." and "Made by Henrik Bechmann. Budgetpedia isn't part of the City of Toronto."
   - 15: the selects are labelled "Select" and "Break down", and the lens labels change in `mappings/lenses.csv`. Change the trend's buttons to match ("Select by inputs instead" and the like).
   - 44: "Placing earlier years in the 2026 structure works by unit: …".
   - 52: the citation names "Henrik Bechmann" after "Budgetpedia Toronto".
   - 56: "almost all of the money it sets aside from operating revenues for capital (capital from current)".
   - 60: the Tax-supported note becomes "Every program not in the rate-supported group: the programs funded by the property tax levy."
   - 8: confirm the "not yet committed" text can't appear in the built copy.
   - 58: check the numbers of the mayoral decisions (5-2027, 7-2027, dated November 20, 2026) against the City's published decisions, cited by address and date read. Correct the note if they're wrong; report either way.
   - 2: the front page's "What's next" and "Last updated" date, written but kept for the deploy.
2. **Follow-up 3:** hide shares under net and under transfers, and percentage changes where the earlier amount is negative or under $1 million, each with the one-line note in item 33.
3. **Decision 6, replaced** (cbrief-036 Review, follow-up 1; Henrik, 2026-12-22): the 2021 filler rows (P00) have no rows in `output/` or the dashboard, so the "2021 filler rows ($0)" label isn't needed. Instead, the note on units with no place in the 2026 structure lists only codes that have rows, which drops "0" (2021).
4. **Follow-up 8:** compare mode shows the trend notes when the two years fall in a note's range.
5. **Lens names from data** (cbrief-036 Review, follow-up 2; Henrik, 2026-12-22): the footer (`App.tsx:318`, wording item 7) and the trend message (`Trend.tsx:52`) take the lens's name from `lenses.json`, not the word "Organization", so a rename can't leave them behind. The approved wording is otherwise unchanged.
6. **A check that can fail** (cbrief-036 Review, follow-up 3; Henrik, 2026-12-22): replace the exporter's "each lens adds up" check with one that adds each lens up by a second path, and show in the Report that it fails on a broken copy.
7. **Rebuild** `web/public/dashboard/` (follow-up 11), and say in the Report which commit it was built from.

**Checks**

- `scripts/export_dashboard.py` and `scripts/check_organization.py` pass, and the dashboard's figures still match `output/`: no figure changes in this brief.
- `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass.
- Click through: each view and lens, net cost and transfers (shares hidden, with the note), the 2026-structure trend for 2021 (no "0" unit), compare 2021 with 2022 (the note shows), a citation, the footer.
- No "spending" or "spend" on screen.

**Out of scope:** the "By functions" lens (pbrief-012); deploying (Henrik decides when); new wording beyond the list. Any wording the work needs that isn't in the list goes to Henrik in the Report.

**Done when:** each item above is done or listed in the Report with its reason, every check passes, and the built copy is current.

**Usage:** small to medium. Ask Henrik for a `/usage` reading at the start and end. Workboxes may be running headless browser tests: ask the Budgetpedia planner before long browser sessions.

## Report

- **Model and usage:** model used, `/usage` at start and end if taken
- **Built:**
- **Check results:** the actual numbers
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
