---
title: The dashboard's approved wording and decisions, before deploying
status: done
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

_(added by the session that ran it, 2026-12-22)_

- **Model and usage:** Claude Opus 5.5, with Claude Haiku 5.5 for one web-fetch subagent (the mayoral decisions). `/usage` at the start, from Henrik through the planner: weekly limit 49%, Fable limit 71%, both resetting Sunday, December 27, at 12:00 AM. At the end, after the session had stopped (Henrik, through the planner, 2026-12-22): weekly limit 49%, Fable limit 72%. The run barely moved either. `ai-scripts/session_usage.py`: Opus 75 replies, output 40,439 tokens, cache read 6.6 million, cache written 214,000; Haiku 3 replies, output 4,760. The log covers the time after the context was summarized, so the counts may miss the first part of the run.
- **Built** (commits 49e2d7b, the mapping files; ede5ba3, the code and exported data):
  - **Item 1:** the footer adds "**It's a draft, made with an AI assistant.** Separate AI sessions have checked it, but no separate person has. Made by Henrik Bechmann. Budgetpedia isn't part of the City of Toronto." The name links to the same Bluesky profile as the front page.
  - **Item 15:** the selects are labelled "Select" and "Break down"; `mappings/lenses.csv` labels are "By program", "By inputs", "By org units" (status: approved, Henrik, 2026-12-22, pbrief-012 question 1). The trend's buttons read "Select by inputs instead" and "Select by org units instead".
  - **Item 44:** "Placing earlier years in the 2026 structure works by unit: each program code is placed where the 2026 structure has it. …"
  - **Item 52:** the citation starts "Budgetpedia Toronto, Henrik Bechmann, pro forma normalized statement …".
  - **Item 56:** the 2023–2024 trend note says "almost all of the money it sets aside from operating revenues for capital (capital from current)".
  - **Item 60:** the tax-supported note is "Every program not in the rate-supported group: the programs funded by the property tax levy." (`mappings/filters.csv`).
  - **Item 8:** `web/dashboard/vite.config.ts` has a build step that stops the build when `lenses.json` has no date or isn't complete ("not yet committed"). Tried before the mapping files were committed: the build stopped with the message and wrote nothing. The words stay in the code, for the dev server, but the built copy can't show them.
  - **Item 58:** checked, and the note is right. Read 2026-12-22:
    - Mayoral Decision 5-2027, https://www.toronto.ca/legdocs/mayoraldecisions/2027/mayor0005.pdf: "To rescind Mayoral Decision 6-2023 and establish a new delegation framework for certain powers under Part VI.1 of the City of Toronto Act", dated November 20, 2026, signed by Mayor Olivia Chow. The Mayor keeps the power to appoint and dismiss the City Manager and the heads of divisions that report to the City Manager or a Deputy City Manager, and the main parts of the organizational structure.
    - Mayoral Decision 7-2027, https://www.toronto.ca/legdocs/mayoraldecisions/2027/mayor0007.pdf: "To amend the organizational structure of the City of Toronto", dated November 20, 2026, in effect November 27, 2026. It names the Deputy City Managers' areas and an interim Chief Corporate Officer.
    - Mayoral Decision 6-2023, https://www.toronto.ca/legdocs/mayoraldecisions/2023/mayor0006.pdf, dated February 17, 2023, is the one 5-2027 rescinds.
    - The City's list (https://www.toronto.ca/city-government/council/council-committee-meetings/mayoral-decisions/, page modified December 21, 2026) marks 5-2027 "Amended by Mayoral Decision 7-2027 and 11-2027". The note doesn't need it, but its source could give the two PDF addresses.
    - The PDFs are scanned images, so they were read as page images, not as text.
  - **Item 2, held for the deploy** (`web/public/index.html` unchanged). Proposed: "Last updated {the deploy date}." and, under "What's next": "The dashboard is here: each year's approved budget by program, by inputs and by org units, two years side by side, and trends from 2019 to 2026. Next comes one table for all the years." The front page already has the Dashboard tab.
  - **Follow-up 3:** under net cost and internal transfers, the panel's Share column, the CSV's share column and the measurements' share row are hidden, with "Not shown: the total is near zero, so shares would mislead." In the measurements, a percentage change is shown as "–" when B's amount is negative or under $1 million (in dollars of each year, or 2026 dollars if chosen), with "Not shown: the earlier amount is negative or under $1 million." That covers the amount row, the per-100,000 row (its base is the same amount) and the matched items below. Dollar figures and differences stay.
  - **Decision 6:** the note on units with no place in the 2026 structure lists only codes that have rows in the years named. P00 ("0", 2021) dropped out; the note now reads "“Not in the 2026 structure”: “Facilities, Real Estate, Environment & Energy” (2019)."
  - **Follow-up 8:** compare mode lists the trend notes whose range takes in both years, with the same source link as in trends.
  - **Lens names from data:** the footer says "the “By org units” lens and the filters are our groupings", and the trend message "such as “By org units”", both from `lenses.json`. Nothing in `src/` says "Organization" now.
  - **A check that can fail:** the exporter's "each lens adds up" check, which compared two sums of the same numbers, is gone, and so is the filters' version of it. Instead each lens with a lookup, and its 2026 restatement, is found again from the codes to their published names and the rows with those names, and the two must give the same total for every place, type and statement line, with every row found exactly once. The filters keep their existing by-name check.
  - **Rebuilt:** `web/public/dashboard/` from commit ede5ba3 (no uncommitted changes in what it reads). It isn't in git (`.gitignore`). Not deployed.
- **Check results:**
  - `scripts/export_dashboard.py` and `scripts/check_organization.py` pass: 62 codes, 469 name-years, 469 placements (8 ours, each with a note). Every year: "By org units (also in the last year's structure) add up again by published name"; rate-supported rows and expenses as before (2019 3,464, $819.2M … 2026 4,864, $952.7M).
  - **No figure changes:** the eight `year-*.json` files are byte-identical to the copy taken before the brief. In `common.json`, only the item 56 note changed; in `lenses.json`, only the three labels, the tax-supported note, the commit dates of the two mapping files, and the gone list (P00 out).
  - **The new check fails on broken copies** (scratch copies, `--out` to the scratchpad; nothing in the project touched):
    1. Exhibition Place (P20) counted under Non-Program Expenditures' place in the lens sums: the new exporter exits 1 ("2019: under organization, found again by published name: 19434 rows of 19434; places that differ: Agencies, expense, Direct service costs, $3,449,089,549.98 against $3,485,778,022.57 …"). **The old exporter (HEAD before this brief), with the same fault, exits 0**: it couldn't catch it.
    2. Exhibition Place's rows dropped from the lens sums: the new exporter exits 1 the same way.
    3. A mappings copy giving a second code the published name "Exhibition Place" in 2026: stopped earlier, by `check_organization` ("'Exhibition Place' has two codes in 2026"), exit 1.
  - `npx tsc --noEmit -p tsconfig.app.json` and `-p tsconfig.node.json` pass. `npx oxlint src`: 15 warnings, the same as before. `npm run build` succeeds.
  - **Click-through** (headless Chromium, 13 addresses plus the citation, one short session, on the dev server another session had open on port 5182, read only): the three lenses with the new labels; net and transfers with no Share column and the note; net under By org units (Agencies); trends by line, the message with "such as “By org units”" and the two "Select … instead" buttons, and the 2026 structure (no "0" unit); compare 2021 with 2022 (the 2021–2022 note and the COVID-19 note show), 2023 with 2024 (the item 56 note shows), and net 2026 with 2025 (shares and changes hidden, both notes). The citation and footer read as above. No script errors. No "spend" or "spending" on any page captured, nor in `src/`; the footer's "not what was actually spent" was approved earlier and stays.
- **What the brief got wrong:**
  - Port 5181 couldn't be used: Vite refused a second dev server for the same folder while another session had one on 5182. That one was used, read only, and left running.
  - Item 8 can't be met by a text change: the words are in the code for the dev server. A build guard makes sure they can't reach the built copy.
- **Left out, and why:** the front page (item 2), held for the deploy as the brief says. Nothing else.
- **Decisions still needed from Henrik:**
  1. **"The total is near zero"** isn't true of every net or transfer selection: a single program's net cost can be large. Possible: "Not shown: amounts here can be negative, so shares would mislead." Keep, or change?
  2. **"The earlier amount"** is B's amount, the base of A less B. It's the earlier year by default, but not if A is set to the earlier year, or both are the same year. Possible: "the amount in B". Keep, or change?
  3. **Quoted lens names:** the footer says "the “By org units” lens" and the trend message "such as “By org units”". New phrasing, from the label as data. All right?
  4. **The front page's new text** (item 2 above), for the deploy.
  5. **The `/usage` reading at the end**, for this Report.
- **What the skill should learn:** for the dashboard (no skill yet): a check must compute its answer a second way. Two sums of the same numbers always agree. Try each new check on a broken copy, and keep the old one beside it to show the difference.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
