---
title: The dashboard's approved wording and decisions, before deploying
status: done 2026-12-22, reviewed 2026-12-22 (fresh session, with cbrief-038) with follow-ups for the fix pass (not deployed)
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
    - **Correction (cbrief-039):** "(in dollars of each year, or 2026 dollars if chosen)" is wrong. The code tests B's amount in the dollars of its own year, whatever is chosen (`App.tsx`, `changeFrom={(scaled: number) => scaled / B.f >= MIN_BASE}`), so with 2026 dollars chosen an amount shown as just over $1 million can still have its change hidden.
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

_(added by a fresh session, 2026-12-22, Claude Fable 5.2, with Claude Haiku 5.5 for one web page. One review covers cbrief-037 and cbrief-038. The data, the checks and this brief's items are here. The About text, the layout, saving, printing and the phone size are in cbrief-038's Review. Reviewed at fdb8441. The built copy in `web/public/dashboard/` is from 6dcef81, and is the same, file for file, as a build of fdb8441. The later commit faebb6a changes only the agenda. No `/usage` readings were taken. Scripts and copies are in the scratchpad only. Nothing in the repository was changed except the two Review sections, the two briefs' status lines and the queue.)_

- **Totals recomputed from the original files:**
  - **The exporter, run again** into a scratch folder, twice (the second time at fdb8441): it exits 0, and `check_organization.py` passes (62 codes, 469 name-years, 469 placements, 8 of them our own). All ten files (`common.json`, `lenses.json`, the eight year files) are byte for byte the same as the committed ones and as the built copy's.
  - **What the two briefs changed in the data** (b8be8f7 to fdb8441): no year file changed, so no amount changed. In `common.json`, only the text of the 2023–2024 trend note (item 56). In `lenses.json`, the tax-supported note (item 60), the three lens labels and their `in_sentence` words, and the list of units with no 2026 place (P00 taken out; P13 for 2019 stays).
  - **By my own script, from `output/` and the mapping files:** the dashboard has the same rows as `output/` in every year (published plus added: 2019 19,428 + 6, 2020 17,779 + 9, 2021 17,127 + 6, 2022 19,714 + 10, 2023 20,127 + 10, 2024 18,585 + 10, 2025 20,552 + 10, 2026 18,034 + 10). Every type and statement line agrees with `output/{year}.normalized-budget.csv`. Every statement line (24 to 26 a year) agrees with `output/{year}.statement.csv` and with `common.json`. Every row's `program_code` matches `codes.programs.csv`. The By org units sums, placed my own way from `program-organization.csv`, agree with `lenses.json` at all three looked-up levels (167 to 191 cells a year). For 2026 the groups' expenses are Agencies $5,578.8M, City operations $9,412.3M and Corporate accounts $705.0M.
  - **Year totals** (the exporter's log, equal to mine), in $ millions, as revenues, expenses, transfers: 2019 12,139.0, 10,447.1, 1,691.9. 2020 12,410.0, 10,588.8, 1,821.3. 2021 13,104.5, 11,151.1, 1,953.5. 2022 13,908.4, 11,900.8, 2,007.6. 2023 14,976.0, 12,852.8, 2,123.2. 2024 15,392.7, 13,753.8, 1,638.9. 2025 16,938.8, 15,121.6, 1,817.2. 2026 16,945.3, 15,696.2, 1,249.1. In every year revenues less expenses equal transfers, to the rounding.
  - **Rate-supported** rows and expenses are the same as both Reports and cbrief-036's Review, every year (2019 3,464 rows, $819.2M … 2026 4,864 rows, $952.7M).
  - **The working files:** 2019 to 2021 sum to zero. In 2022 to 2026 revenues exceed expenses by $1,003.4M, $1,036.8M, $1,087.8M, $1,142.2M and $1,179.0M, the known problem. So the About text's "$1.0 to $1.2 billion" is right.
  - **The dashboard's own model code** (`data.ts` and `model.ts`, run in Node on the committed data) against my totals: no differences. That covers the city totals for expenses, revenues, transfers and net in every year, By org units at the top level for all four measures, the areas (12 to 14 a year), the funding filter's rows and amounts, the statement-line trend against `statement.csv`, and the By org units trend as published and in the 2026 structure.
  - **The checks, on broken copies.** (1) Toronto Police Service's rows counted in Toronto Water's place: the new exporter stops (exit 1), and the old one (b8be8f7) passes. That is the fault the Report says the new check catches. (2) The same rows left out of the lens sums: both stop. (3) A second code given the name "Toronto Police Service" for 2026, in a copy of the mappings: `check_organization.py` stops it. (4) The same with that script switched off: the exporter's own check stops it ("18072 rows of 18044"). (5) Toronto Police Service's rows counted in Exhibition Place's place, which is in the same group: the exporter passes. See follow-up 2.
  - **Code:** `tsc --noEmit` passes for both configurations. `oxlint src` gives 15 warnings, as before. `vite build` into the scratchpad exits 0. With `complete` set to false in a copy of `lenses.json`, the build stops with the `committed-groupings` message and writes nothing (item 8).
- **Dropped rows, double counting, unexplained jumps:**
  - **None found.** The row counts and every cell above agree, so nothing is dropped or counted twice between `output/` and the dashboard. The 2021 filler rows (3,689, from 20,816 in `working/` to 17,127 published rows) stay out, as before.
  - **Units with no 2026 place:** only P13, in 2019 ($134.2M of expenses, shown as "Not in the 2026 structure"). P00 has no rows in any year, so taking it off the list drops nothing.
  - **No new jumps.** The briefs changed no amounts, and cbrief-036's Review covered the same year files.
- **Mappings applied as approved:**
  - **`lenses.csv`:** the labels "By program", "By inputs" and "By org units", and `in_sentence` (program, inputs, org units). Each status cell names Henrik's approval of 2026-12-22. **`filters.csv`:** the tax-supported note now reads "Every program not in the rate-supported group: the programs funded by the property tax levy." (item 60). The other mapping files changed since b8be8f7 belong to pbrief-011 and pbrief-012. The exporter doesn't read them: its output is unchanged.
  - **Item 58, the mayoral decisions.** The City's list of mayoral decisions (toronto.ca, "Date modified: December 21, 2026", read 2026-12-22) has all three, with the titles the note relies on: 6-2023 (delegating powers to Council and the City Manager; "Rescinded by Mayoral Decision 5-2027"), 5-2027 (rescinding 6-2023 and setting a new delegation) and 7-2027 ("To amend the organizational structure of the City of Toronto"). The list gives no dates, and I didn't read the scanned decisions, so the dates rest on the Report. See follow-up 5.
  - **The approved wording, read in the source and the data:** items 1, 8, 15, 44, 52, 56 and 60 are as approved. Nothing on screen says "Organization" or "people". "Spent" appears only in "not what was actually spent". Item 2 (the front page) is held for the deploy, as the Report says: `web/public/index.html` line 133 still has the old sentence.
- **Problems and follow-ups:**
  1. **Compare mode's notes miss most pairs of years (follow-up 8).** A note shows only when both years are inside its range. So 2021 with 2022 shows the 2021–2022 note, but 2020 with 2023, and 2019 with 2026, show none, though both pairs cross that break. And 2025 with 2026, the example in cbrief-035's Review ("Transfers From Capital… only in B"), shows none, because no trend note covers those years. This follows the brief's words but not its purpose. **Recommendation:** in the fix pass, mark each note as a lasting break (shown when the two years are on opposite sides of it) or a period (shown when either year is in it, as for COVID-19 support). The 2021–2022 note is a break by its own words ("Before 2022"). Whether the 2019–2020 and 2023–2024 notes are lasting is for the planner and Henrik: I checked only their own pairs. A 2025–2026 note (capital recoveries) is new wording for Henrik. The About text's weak points already have a sentence for it.
  2. **The exporter's second count looks only at each lens's top level** (test 5 above). A program counted in the wrong area or agency of the right group would pass. The published figures aren't at risk today: the browser places rows from the codes and the lookup, not from those sums, and my recomputation agrees at all three levels. **Recommendation:** extend the check to every looked-up level, with the next change to the exporter.
  3. **One sentence of the Report is wrong.** It says a change is hidden when B's amount is under $1 million "(in dollars of each year, or 2026 dollars if chosen)". The code tests the amount in the dollars of its own year, whatever is chosen (`App.tsx` line 227, the same at ede5ba3). I read this in the code and didn't run it. With 2026 dollars chosen, an amount shown as just over $1 million can have its change hidden. **Recommendation:** leave the code. It's the steadier rule. Correct the sentence when the Report is next touched.
  4. **"These units have no place in the 2026 structure."** is plural, and the list now holds one unit (`Trend.tsx` line 263). **Recommendation:** word it for one or more, in the fix pass.
  5. **The City's list says 5-2027 and 7-2027 were "Amended by Mayoral Decision 11-2027".** I didn't read 11-2027. It can't change the placements, which follow each year's budget book. It could change what the note says the mayor took back, or how the areas were reorganized. **Recommendation:** read 11-2027 before the deploy, since readers see the note, and change the note only if it's no longer right. New wording goes to Henrik.
  6. **Item 2, the front page's new sentence,** still waits for the deploy.

  By rule 8: nothing here moves a statement line or the surplus. Follow-up 1 is missing notes, follow-up 3 a wrong sentence in the Report, and the rest are small.
