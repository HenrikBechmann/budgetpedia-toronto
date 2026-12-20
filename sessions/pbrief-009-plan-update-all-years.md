---
title: Plan the update of all years
status: done
written: 2026-12-20
depends_on: all eight years reviewed and published (done 2026-12-20)
---

# pbrief-009: Plan the update of all years

## Brief

**Goal:** a plan that Henrik can approve for bringing all eight years, 2019 to 2026, to the same form as new revisions. The plan covers:

- the decisions that affect every year, each with evidence and a recommendation
- the mapping changes, as proposed files
- the differences between the years' rules, each one explained or proposed for change
- the coding briefs that will carry it out

Nothing is rebuilt or published here.

**Run it in a fresh session.** Ask Henrik for a `/usage` reading at the start and the end. Workboxes shares the allowance and has priority. Let scripts process the rows, and don't fan out to helper sessions without asking.

**Background.** Henrik agreed to the update of all years on 2026-12-20: "when all 8 years have been processed, we could update all the years with the latest revisions". The years were built one at a time, from 2026 back to 2019, and the method improved along the way. So later decisions haven't reached the earlier years, and the published spreadsheets differ in form. The agenda lists the suggested order in "The update of all years":

1. Settle what affects all years.
2. Compare the rules across all years.
3. Rebuild and review the years together.
4. Publish them together.

This brief does steps 1 and 2, and plans 3 and 4.

**Inputs**

- `sessions/agenda.md`. Read all of it. The items for this update are marked "in the update of all years", or say that the published years get something then.
- `.claude/skills/prepare-budget-year/SKILL.md`. It has the method and the stopping rule (step 6).
- `mappings/`, for all eight years. Also the Approval sections of pbrief-002 to pbrief-008, and the Reports and Reviews of the cbriefs they name.
- `output/`, `working/`, `docs/` and `data/products/revisions.csv`.
- `scripts/normalize_year.py`, `scripts/export_products.py` and `scripts/product_notes.py`. The notes at the top of `product_notes.py` explain shared and per-year words, `WORDING_ONLY` and `leave_out`.
- `notes/known-data-problems.md`, and the terms draft in `notes/2026-12-18-terminology-draft.md`.
- `ai-scripts/compare_rules.py`, `check_rows.py` and `check_page.py`.

### Part 1: decisions for all years

For each item, give the rows and dollars by year, the evidence (file, sheet and row; PDF and page), the effect on each main line and on the surplus, and a recommendation. Apply the stopping rule. Items already decided need only the proposed mapping change and its effect.

**Decided, to carry out:**

1. **"From current" and "to current" rows, 2022 to 2026** (Henrik, 2026-12-20; agenda, "Rows labelled 'from current' and 'to current'").
   - Contribution from current is an internal transfer to capital. City programs paying each other under these labels are inter-divisional charges and recoveries.
   - The agenda gives the expected internal-charges line for each year. Confirm those figures.
   - **2022 row 18255 ($1,477,508.20)** is still a question. Bring it with a recommendation.
2. **The Exhibition Place $969,110 pair comes out of revenues and expenses in all eight years** (Henrik, 2026-12-20). The agenda lists the rows. Propose how: as a rule, or as journal entries. Give the reason for the choice, following how the years already handle similar pairs.
3. **Toronto Water and Solid Waste** follow the City's label, to reserves, with a note (Henrik, 2026-12-20). From 2022 on, the City's files leave this money out. Check that every year's page and spreadsheet say so in the same way. Propose the note for the combined table.

**To decide:**

4. **The larger Exhibition Place pair** ($3,773,111 in 2023). The figures by year are in `notes/known-data-problems.md`.
5. **`Cont - Local Boards`**, about $27 million to $30 million a year. 2022 and 2023 use other labels: find them. Decide it together with the **`Trans Fr Parking` rows in programs**, $6.6 million in 2019. List them in every year.
6. **The terms** (agenda, question 4). Henrik wants them settled before the combined table. List each term that the pages and spreadsheets use differently between years. Propose one wording for each, starting from the terms draft and the agreed terms in `CLAUDE.md`.
7. **Anything else that a later year showed should change in an earlier one,** and any check that one year has and another lacks. Look in particular at:
   - rules that one year has and its neighbours lack
   - estimates made differently in different years, such as the debt split and the parking tags remainder
   - notes that one year's spreadsheet has and the others lack, such as the unexplained corporate fees
   - wording corrected in one year that is still wrong in others, such as "developers" for Planning Act money (agenda)

### Part 2: the rules across all years

- Run `compare_rules.py` for each pair of neighbouring years, and for any other pair that helps.
- Make one table of every rule code in any year, with one column per year giving its rows and dollars, or "none".
- For each difference, say whether the City's file explains it (for example, a label that changed or a row that is new), or whether it is a choice that should be the same in every year. Propose a change only for the second kind, with its effect by year.
- Report the result for each code, even when nothing changes.

### Part 3: the plan for building and publishing

Propose the coding briefs: how many, in what order, and what each one changes. Say which can run at the same time and which can't. Cover:

- **Mappings and output:** the proposed changes from Parts 1 and 2, for each year. List the new expected totals.
- **The scripts:** every change that the agenda leaves for this update. Each has its source in the agenda.
  - the "Debt Charges" naming and the two layout points for the published years
  - `WORDING_ONLY`
  - the "Why" heading
  - stopping on a code that a year leaves out but its rows use
  - stopping when a year falls back on the shared words
  - Google's rounding of downloaded figures
  - amounts with fractions of a billionth
  - the Rules sheet for the years that lack it
  - the cbrief-010 wording
- **The pages:** what changes on each year's page. Include the Toronto Hydro dividend on 2021 and 2022, the 2019 72% what-if, and a change list for readers.
- **The spreadsheets:** each year gets a new revision. Propose what its Changes sheet says. The published files stay where they are, and get no new file name.
- **The review:** how a fresh session can review eight years at once without missing one. Say what it recomputes for every year, and what it may sample.
- **Small tools:** `check_page.py --web` skipping secure.toronto.ca, and a tool for rendering PDF pages. Say whether each belongs in this work or comes before it.
- **What comes after:** the combined table. Say what it needs from this update, such as the program names matched across years. Don't plan the table itself.

**Questions for Henrik:** bring them together at the end, each with a recommendation. Send them to the Budgetpedia Agenda session, if one is open. Don't ask again about what is already decided, unless the files show it was decided on wrong facts.

**Deliverable**

- `mappings/{year}.*.proposed.csv` for each year whose mappings would change. Don't create one for a year that doesn't change.
- The Report below, with:
  - Part 1: each item, with figures by year, the evidence and a recommendation
  - Part 2: the table of rules, and the result for each code
  - Part 3: the proposed briefs
  - each year's statement as it is now, and as proposed, in $ millions, side by side. Show the change in each main line and in the surplus.
  - the questions for Henrik
  - what the skill should learn

**Out of scope**

- Changing `scripts/`, `docs/`, `output/`, the skill, `CLAUDE.md`, or the approved mapping files. Use throwaway scripts in the scratch folder to get the proposed totals.
- Anything in `data/`. The published spreadsheets stay as they are.
- The combined table, the dashboard, and the views by structure and by outputs.
- Downloading more documents. Ask first if one is needed.

**Done when**

- Every item in Part 1 has figures by year, the evidence and a recommendation, or the proposed change for an item already decided.
- Every rule code in any year has a result in Part 2.
- Every agenda item marked for this update is placed in a proposed brief, or reported as not needed, with the reason.
- The proposed totals for each year come from a scratch run of the actual rules, and their surplus is reconciled to the published surplus, change by change.
- Nothing is marked approved.

**Afterwards:** the planner checks the proposals and brings Henrik the questions. Once Henrik decides, the planner writes the coding briefs.

## Approval

**Henrik, 2026-12-20, in the Budgetpedia Agenda session: all seven questions approved as recommended**, with one change to question 7.

1. `Cont - Local Boards` and the programs' `Trans Fr Parking` rows become offsets, as recoveries from City agencies and boards (rule C35, Offsets line). The planner's check: the change is about 5% of "All other revenue" but 0.25% of revenues, so keeping them as revenue was also open. Henrik chose C35.
2. 2022 row 18255 ($1,477,508.20) is contribution from current, an internal charge.
3. The larger Exhibition Place pair stays as published, disclosed as unexplained.
4. The terminology draft is adopted: "treats savings as expenses" on all eight pages, and "added row" instead of "balancing" on the 2026 page.
5. "Planning Act money" (paid by property owners, mostly developers). The corporate fees row is "probably mostly parking tags" for 2019 to 2024 and unexplained for 2025 and 2026.
6. `output/` is rounded to the cent. `working/` keeps the City's values.
7. The briefs: T, A, B, C and R, as in Part 3, **but run in pairs to finish the same evening**: T alongside A, then B alongside C, then R. Written as [cbrief-030](cbrief-030-update-tools.md) (T), [cbrief-031](cbrief-031-update-mappings-output.md) (A), [cbrief-032](cbrief-032-update-spreadsheets.md) (B) and [cbrief-033](cbrief-033-update-pages.md) (C, with the plan for R).

**Henrik, 2026-12-20, later:** the reasons of the new and changed rules start "From pbrief-009, item N", as cbrief-031 wrote them, in place of "PROPOSED (pbrief-009, item N)". No other words changed.

The proposed mapping files are approved as they stand. The planner reran all eight years with them in a scratch copy: every check passed, the surplus is unchanged in every year, and the internal-charges changes are as on the agenda (2022 +$2,834.52, 2023 −$168,900.15, 2024 −$721,019.00, 2025 and 2026 −$256,080.00).

## Report

**Status:** finished, 2026-12-20. Nothing is marked approved. The proposed files have the status "proposed, pbrief-009 (not approved)".

**In short:**
- Three mapping changes are proposed for all eight years:
  - the Exhibition Place $969,110 pair (already decided);
  - the from/to current rows for 2022 to 2026 (already decided);
  - `Cont - Local Boards` and `Trans Fr Parking`, which is new and needs a decision.
- None of them changes the operating surplus in any year. The scratch run of the actual rules passes for all eight years, with no failures.
- The third change lowers "All other revenue" by about 5% each year ($29.0 million to $36.0 million). That is over the 1% stopping rule, so it needs Henrik's decision.
- The rules across the years differ only where the City's files differ. No other rule change is proposed.
- Four coding briefs and one review are proposed:
  - a small tools brief;
  - mappings and output;
  - then scripts and spreadsheets, alongside the pages;
  - the review of all eight years.

- **Model and usage:**
  - Model: Claude Opus 5.5 (`claude-opus-5-5`).
  - `/usage` wasn't read at the start. At the end (2026-12-20), the weekly limit was at 29% and the Fable limit at 40%, both resetting on Sunday, December 27. Those figures cover every session on the account, not only this one.
  - The context was summarized once during the run.
  - No helper sessions were used.
- **Produced:**
  - 32 proposed mapping files, four for each year: `mappings/{year}.classification.proposed.csv`, `.groups.proposed.csv`, `.expected-classification.proposed.csv` and `.expected-totals.proposed.csv`, for 2019 to 2026.
    - Each is the approved file with the proposed rules added.
    - The existing rules whose rows move have new expected rows and dollars. Their reasons start "CHANGED by pbrief-009", and their status is "proposed".
    - The expected totals are adjusted change by change.
    - Against the approved 2024 files, the only differences are the intended ones (8, 8, 8 and 14 lines).
  - This Report.
  - The scratch run is in the session's scratch folder: `p9/repo`, `p9/norm.{year}.txt` and `p9/statements.md`. It used a copy of `scripts/`, `working/` and `mappings/`, with `data/` linked. The repository's `output/` wasn't touched.

### Part 1: decisions for all years

#### 1. From and to current, 2022 to 2026 (decided; the proposed change)

Rules C28, C29 and E14 for 2020 and 2021 make "Contribution From/To Current" an internal charge. The same rows exist from 2022, with these labels:
- "Contribution From Current" and "Contribution To Current" in 2022 and 2023;
- "Cont From Current" and "Cont To Current" from 2024.

The rules weren't carried forward to those years. Proposed for 2022 to 2026:
- C28: the from-current revenue rows become an expense offset, category Inter-divisional.
- C29: the to-current expense rows become category Inter-divisional.
- E14: both go to the Internal charges line.

| Year | C28 rows | C28 $ | C29 rows | C29 $ | Internal charges line, now → proposed ($) |
|---|---:|---:|---:|---:|---|
| 2022 | 5 | −2,221,408.35 | 7 | 2,224,242.87 | 0.00 → 2,834.52 |
| 2023 | 3 | −743,900.15 | 6 | 575,000.00 | 0 → −168,900.15 |
| 2024 | 3 | −1,296,019.00 | 1 | 575,000.00 | 0 → −721,019.00 |
| 2025 | 3 | −831,080.45 | 2 | 575,000.00 | 0.03 → −256,080.42 |
| 2026 | 2 | −831,080.45 | 1 | 575,000.00 | 0 → −256,080.45 |

These match the internal-charges figures on the agenda. 2019 has no rows with these labels. In 2020 and 2021, the corporate row 217 stays C27 (to capital), as approved.

**Recommendation on 2022 row 18255: include it in C28.** The row is "Contribution From Current", $1,477,508.20, in the corporate Debt Charges revenue. The reasons:
- It isn't capital from current. The 2022 capital from current is the $150 million inter-divisional row 18258, which cancels with row 5190.
- The 2020 and 2021 reasons for C27 found that the debt-charges part of row 217 ($1.74 million and $1.66 million) was paid by the Corporate Real Estate Management and Parks "Cont To Current" rows. In 2022 those rows come to $1,649,242.87, against row 18255's $1,477,508.20.
- With it included, the two sides differ by only $2,834.52.

The alternative is to keep it as revenue. Internal charges would then be $1,480,342.72, with nothing to explain it. The proposed files include the row.

#### 2. The Exhibition Place $969,110 pair (decided; the proposed change)

Each year has a $969,110 revenue row and a $969,110 expense row in Exhibition Place. The 2020 budget note (`2020.Exhibition Place.97c6-EP-2020-Public-Book-V1.pdf`, PDF p. 17) says it's the City's subsidy for the Royal Agricultural Winter Fair's rent.

| Year | Revenue row (label) | Expense row (label, group now) |
|---|---|---|
| 2019 to 2021, 2024 | "Munic Grants/Subs", D01/R18 | "Misc", E07 Outsourcing |
| 2022 to 2023 | "Municipal Grants & Subsidies", D01/R18 | "Miscellaneous", E07 Outsourcing |
| 2025 to 2026 | "Grants & Subsidies", D01/R18 | "Misc", E07 Outsourcing |

**Proposed: a rule, not journal entries.**
- C34 names the revenue row by its row number and makes it an expense offset, category Recoveries, flag "matched pair".
- E17 puts it in Outsourcing, the group of the expense it cancels.
- This follows the precedent of C32 and E16 (2019) and C18. Journal entries are kept for balancing and splitting rows.

**Effect:** revenues ("All other revenue") and Outsourcing are each $0.97 million lower in every year. The surplus doesn't change.

#### 3. Toronto Water and Solid Waste follow the City's label (decided; notes only)

**The pages and spreadsheets agree for 2019 to 2021.** Each says the money is labelled as going to reserves, and that it compares with "To capital" from 2022:
- the 2019 to 2021 pages: line 37, lines 226, 214 and 266, lines 263, 241 and 295, and lines 504, 514 and 632;
- `scripts/product_notes.py` lines 1129–1130, 1409–1410 and 1702–1703.

**The 2022 to 2026 pages and spreadsheets don't say the reverse.**

**Proposed:**
- A note on the 2022 to 2026 pages and spreadsheets: "Before 2022, the City labelled this money as contributions to reserves. Compare this line with 'Contributions to reserves' in 2019 to 2021."
- A note for the combined table: compare "Contributions to reserves" and "To capital" together, for two reasons.

| Money | 2019 to 2021 | From 2022 |
|---|---|---|
| Toronto Water and Solid Waste | In reserves (C04: $1,218.6, $1,330.4 and $1,419.5 million) | In "To capital" (C04: $522.9 to $953.1 million) |
| Capital from current | C05, about $345 million a year, to 2023 | Relabelled in 2024 (C03: $287.0, $281.0 and $156.9 million) |

The 2023 page already warns about the second (lines 276 and 278), and the 2024 to 2026 pages explain the label (lines 287, 231 and 222).

#### 4. The larger Exhibition Place pair (to decide)

| Year | Revenue ($M) | Expense ($M) |
|---|---:|---:|
| 2019 to 2021 | none | none |
| 2022 to 2025 | about 3.6 to 3.8 | the same amount |
| 2026 | 3.73 | 4.41 (3,731,327 against 4,407,928; they don't match) |

- It's about 0.02% of revenues, well below the stopping rule.
- No document says what it is. Searches of the 2022, 2023 and 2026 Exhibition Place notes found nothing.

**Recommendation: keep it as published, and disclose it on the pages as an unexplained pair.** Treating it like the $969,110 pair would rest on a guess, and in 2026 the sides don't match.

#### 5. `Cont - Local Boards` and the programs' `Trans Fr Parking` rows (to decide)

These are program revenue rows with the commitment item "Cont - Local Boards" or "Trans Fr Parking" ("Contributions-Local Boards" and "Transfers From Parking Auth" in 2022 and 2023). They are mostly Fleet Services, CreateTO and Corporate Real Estate Management.
- The rows left at D01 are now in "All other revenue".
- The rows already handled by another rule stay as they are: the corporate dividend rows (C12), and 2021 row 14248 (C26).

The rows left at D01:

| Year | Rows | $M |
|---|---:|---:|
| 2019 | 34 | −34.27 |
| 2020 | 28 | −35.99 |
| 2021 | 25 | −29.03 |
| 2022 | 28 | −31.93 |
| 2023 | 27 | −32.09 |
| 2024 | 23 | −32.10 |
| 2025 | 26 | −32.98 |
| 2026 | 22 | −34.37 |

**The evidence.** These are payments from City agencies and boards for services the programs provide.
- 2020 Fleet Services notes, PDF p. 1: Fleet Services' users include the TTC, the Library, the Zoo, Exhibition Place, the Parking Authority and Toronto Community Housing.
- 2020 CreateTO notes, PDF pp. 1 and 4.

The agencies and boards are inside the circle. But in the detailed budget no payer row matches them:
- The "Trns-Local Bds & Agc" expense rows are the TRCA, Toronto Water's stormwater, the corporate $33.6 million in 2022 to 2024, and the Non-Program $25 million in 2025 and 2026.
- None of them matches these amounts.

**Henrik's offset test:** these are recoveries of the programs' own costs.

**Proposed rule C35** (in the proposed files):
- It applies only to the rows still at D01. They become an expense offset, category Recoveries.
- The flag is "recovery, probably from a City agency or board".
- They go to the Offsets line (group E02).

**Effect:** "All other revenue" and Offsets are both lower by the amounts above. The surplus is unchanged.

**Size:** about 5% of "All other revenue" and 0.25% of revenues. That is over the 1% stopping rule for a main line, so it needs a decision.

**Alternatives:**
- the Internal charges line: rejected, because no payer rows match;
- keep it as revenue, as published, with a note.

**Recommendation: C35, on the Offsets line.**

#### 6. Terms (agenda question 4; to decide)

**Recommendation: adopt `notes/2026-12-18-terminology-draft.md` as written.** It covers:
- the documents: detailed budget, book tables, normalized budget (pro forma normalized in titles), statement;
- the parts: row, line, category, group;
- the treatments: offset, internal transfer, added row, split;
- the results: operating surplus, reconciles, balances.

What a search of the pages found:
- "Treats savings as spending" is on all eight pages. Change it to "treats savings as expenses", following the rule against "spending" in `CLAUDE.md`.
- The 2026 page says "balancing" three times, for what the draft calls an "added row".
- "Restated" now appears only in file names and addresses. Keep it there, because the addresses are published.
- "Workbook" isn't on any page.

#### 7. What a later year showed about an earlier one

**(a) "Developers" for Planning Act money.**
- **Where it appears:**
  - the pages for 2019 (line 319), 2020 (307), 2023 (367 and 507), 2024 (375 and 512), 2025 (304) and 2026 (283);
  - the shared words for R20 and C19 in `scripts/product_notes.py` (lines 181, 219, 222, 270 and 303).
- **What the budget books say:** the 2019 book says "Contributions from property owners" (PDF p. 54), and the 2026 book "Contributions from Property Developers" (PDF p. 80).
- **Proposed:** "Planning Act money", explained once as paid by property owners, mostly developers, citing both books.

**(b) The corporate fees row.** The Non-Program Revenues row "Fees, Svc Charges" is at D01, user fees, every year. It's partly explained on the 2019 and 2020 pages (probably mostly parking tag revenue), and called unexplained on the 2021 to 2026 pages. The inference used for 2019 and 2020 works for 2021 to 2024, but not for 2025 and 2026:

| Year | Row | Fees row ($M) | Tag revenue less the Fines row ($M) |
|---|---|---:|---|
| 2019 | 15942 | 26.0 | 113.1 − 89.2 = 23.9 (2019 page, lines 194–206) |
| 2020 | 5114 | 27.3 | 25.1 (2020 page, lines 111 and 192) |
| 2021 | 4970 | 19.2 | 79.3 − 64.3 = 15.0 |
| 2022 | 18706 | 20.4 | 88.3 − 71.6 = 16.7 |
| 2023 | 5781 | 21.3 | 94.6 − 75.7 = 18.9 |
| 2024 | 5227 | 22.4 | 122.7 − 102.5 = 20.2 |
| 2025 | 7072 | 31.6 | the Fines row (219.5) exceeds tag revenue (145.0) |
| 2026 | 6072 | 26.1 | the Fines row (157.9) exceeds tag revenue (155.6) |

- **Proposed:**
  - The same wording in every year. For 2019 to 2024, say that most of it is probably parking tag revenue, with the year's figures. For 2025 and 2026, say that it's unexplained, because the inference doesn't work there.
  - No figure changes.
  - The spreadsheets other than 2022 get the note, as the agenda already says.

**(c)** The 2021 and 2022 pages don't say who we think pays the Toronto Hydro dividend. Add it, as the agenda says.

**(d)** On the 2019 page, the 72% what-if should be worked out from the typed $462 million: the surplus is $98.7 million lower, not $95.6 million (agenda).

**(e) No change needed:**
- The debt split uses the same method every year: the previous year's schedule.
- The parking tags remainder is the inference in (b).
- No check is in one year and missing from another, except the spreadsheet items listed in Part 3.

### Each year's statement, now and as proposed ($ millions)

Every line is shown. Lines without a figure in "Change" don't change. Totals are from the scratch run, rounded.

**How the surplus reconciles to the published one, change by change ($M).** Each change lowers revenues and expenses by the same amount, so the surplus doesn't move. The scratch run asserted that the surplus and the balance equal the published ones in every year.

| Year | Published surplus | C34/E17: revenues and Outsourcing | C35: revenues and Offsets | C28: revenues and Internal charges | C29: Grants and transfers to Internal charges | Proposed surplus |
|---|---:|---:|---:|---:|---:|---:|
| 2019 | 1,691.9 | −0.97 / −0.97 | −34.27 / −34.27 | none | none | 1,691.9 |
| 2020 | 1,821.3 | −0.97 / −0.97 | −35.99 / −35.99 | none | none | 1,821.3 |
| 2021 | 1,953.5 | −0.97 / −0.97 | −29.03 / −29.03 | none | none | 1,953.5 |
| 2022 | 2,007.6 | −0.97 / −0.97 | −31.93 / −31.93 | −2.22 / −2.22 | 2.22 moved, 0 net | 2,007.6 |
| 2023 | 2,123.2 | −0.97 / −0.97 | −32.09 / −32.09 | −0.74 / −0.74 | 0.58 moved, 0 net | 2,123.2 |
| 2024 | 1,638.9 | −0.97 / −0.97 | −32.10 / −32.10 | −1.30 / −1.30 | 0.58 moved, 0 net | 1,638.9 |
| 2025 | 1,817.2 | −0.97 / −0.97 | −32.98 / −32.98 | −0.83 / −0.83 | 0.58 moved, 0 net | 1,817.2 |
| 2026 | 1,249.1 | −0.97 / −0.97 | −34.37 / −34.37 | −0.83 / −0.83 | 0.58 moved, 0 net | 1,249.1 |

#### 2019

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 12,174.2 | 12,139.0 | -35.2 |
| Property tax | 4,351.2 | 4,351.2 |  |
| Provincial support | 2,511.7 | 2,511.7 |  |
| Federal support | 214.3 | 214.3 |  |
| User fees and licences | 2,403.9 | 2,403.9 |  |
| Sale of water | 1,254.4 | 1,254.4 |  |
| Land transfer tax | 729.5 | 729.5 |  |
| All other revenue | 709.2 | 674.0 | -35.2 |
| **Expenses** | 10,482.3 | 10,447.1 | -35.2 |
| Direct service costs | 6,719.4 | 6,719.4 |  |
| Outsourcing | 1,806.0 | 1,805.1 | -1.0 |
| Grants and transfers | 1,805.5 | 1,805.5 |  |
| Debt interest | 274.1 | 274.1 |  |
| Offsets | -122.7 | -157.0 | -34.3 |
| Internal charges | -0.0 | -0.0 |  |
| **Operating surplus** | 1,691.9 | 1,691.9 |  |
| **Net internal transfers** | 1,691.9 | 1,691.9 |  |
| **Balance** | 0.0 | 0.0 |  |

#### 2020

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 12,447.0 | 12,410.0 | -37.0 |
| Property tax | 4,522.5 | 4,522.5 |  |
| Provincial support | 2,314.4 | 2,314.4 |  |
| Federal support | 251.4 | 251.4 |  |
| User fees and licences | 2,497.3 | 2,497.3 |  |
| Sale of water | 1,308.1 | 1,308.1 |  |
| Land transfer tax | 794.0 | 794.0 |  |
| All other revenue | 759.3 | 722.4 | -37.0 |
| **Expenses** | 10,625.7 | 10,588.8 | -37.0 |
| Direct service costs | 6,904.4 | 6,904.4 |  |
| Outsourcing | 1,908.8 | 1,907.8 | -1.0 |
| Grants and transfers | 1,638.5 | 1,638.5 |  |
| Debt interest | 300.0 | 300.0 |  |
| Offsets | -124.8 | -160.8 | -36.0 |
| Internal charges | -1.2 | -1.2 |  |
| **Operating surplus** | 1,821.3 | 1,821.3 |  |
| **Net internal transfers** | 1,821.3 | 1,821.3 |  |
| **Balance** | -0.0 | -0.0 |  |

#### 2021

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 13,134.5 | 13,104.5 | -30.0 |
| Property tax | 4,652.6 | 4,652.6 |  |
| Provincial support | 2,420.6 | 2,420.6 |  |
| Federal support | 288.4 | 288.4 |  |
| User fees and licences | 1,540.2 | 1,540.2 |  |
| Sale of water | 1,322.1 | 1,322.1 |  |
| Land transfer tax | 694.0 | 694.0 |  |
| All other revenue | 697.6 | 667.6 | -30.0 |
| Expected COVID-19 support | 1,519.0 | 1,519.0 |  |
| **Expenses** | 11,181.1 | 11,151.1 | -30.0 |
| Direct service costs | 7,140.2 | 7,140.2 |  |
| Outsourcing | 2,076.7 | 2,075.7 | -1.0 |
| Grants and transfers | 1,802.3 | 1,802.3 |  |
| Debt interest | 293.4 | 293.4 |  |
| Offsets | -130.0 | -159.1 | -29.0 |
| Internal charges | -1.5 | -1.5 |  |
| **Operating surplus** | 1,953.5 | 1,953.5 |  |
| **Net internal transfers** | 1,953.5 | 1,953.5 |  |
| **Balance** | 0.0 | 0.0 |  |

#### 2022

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 13,943.5 | 13,908.4 | -35.1 |
| Property tax | 4,873.8 | 4,873.8 |  |
| Provincial support | 2,498.2 | 2,498.2 |  |
| Federal support | 287.6 | 287.6 |  |
| User fees and licences | 1,889.5 | 1,889.5 |  |
| Sale of water | 1,354.2 | 1,354.2 |  |
| Land transfer tax | 944.0 | 944.0 |  |
| All other revenue | 697.2 | 662.0 | -35.1 |
| Expected COVID-19 support | 1,399.1 | 1,399.1 |  |
| **Expenses** | 11,935.9 | 11,900.8 | -35.1 |
| Direct service costs | 7,507.8 | 7,507.8 |  |
| Outsourcing | 2,356.9 | 2,355.9 | -1.0 |
| Grants and transfers | 1,924.8 | 1,922.6 | -2.2 |
| Debt interest | 292.0 | 292.0 |  |
| Offsets | -145.7 | -177.6 | -31.9 |
| Internal charges | 0.0 | 0.0 |  |
| **Operating surplus** | 2,007.6 | 2,007.6 |  |
| **Net internal transfers** | 2,007.6 | 2,007.6 |  |
| **Balance** | -0.0 | -0.0 |  |

#### 2023

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 15,009.8 | 14,976.0 | -33.8 |
| Property tax | 5,207.7 | 5,207.7 |  |
| Provincial support | 2,516.7 | 2,516.7 |  |
| Federal support | 915.5 | 915.5 |  |
| User fees and licences | 2,153.3 | 2,153.3 |  |
| Sale of water | 1,388.1 | 1,388.1 |  |
| Land transfer tax | 944.0 | 944.0 |  |
| All other revenue | 951.8 | 918.0 | -33.8 |
| Expected COVID-19 support | 932.8 | 932.8 |  |
| **Expenses** | 12,886.6 | 12,852.8 | -33.8 |
| Direct service costs | 7,825.1 | 7,825.1 |  |
| Outsourcing | 2,794.1 | 2,793.1 | -1.0 |
| Grants and transfers | 2,109.0 | 2,108.4 | -0.6 |
| Debt interest | 341.6 | 341.6 |  |
| Offsets | -183.2 | -215.3 | -32.1 |
| Internal charges | 0.0 | -0.2 | -0.2 |
| **Operating surplus** | 2,123.2 | 2,123.2 |  |
| **Net internal transfers** | 2,123.2 | 2,123.2 |  |
| **Balance** | 0.0 | 0.0 |  |

#### 2024

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 15,427.0 | 15,392.7 | -34.4 |
| Property tax | 5,678.5 | 5,678.5 |  |
| Provincial support | 2,946.0 | 2,946.0 |  |
| Federal support | 1,160.1 | 1,160.1 |  |
| User fees and licences | 2,317.7 | 2,317.7 |  |
| Sale of water | 1,453.6 | 1,453.6 |  |
| Land transfer tax | 880.1 | 880.1 |  |
| All other revenue | 991.1 | 956.7 | -34.4 |
| **Expenses** | 13,788.1 | 13,753.8 | -34.4 |
| Direct service costs | 8,311.9 | 8,311.9 |  |
| Outsourcing | 2,962.7 | 2,961.7 | -1.0 |
| Grants and transfers | 2,333.7 | 2,333.1 | -0.6 |
| Debt interest | 380.8 | 380.8 |  |
| Offsets | -200.9 | -233.0 | -32.1 |
| Internal charges | 0.0 | -0.7 | -0.7 |
| **Operating surplus** | 1,638.9 | 1,638.9 |  |
| **Net internal transfers** | 1,638.9 | 1,638.9 |  |
| **Balance** | 0.0 | 0.0 |  |

#### 2025

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 16,973.6 | 16,938.8 | -34.8 |
| Property tax | 6,088.3 | 6,088.3 |  |
| Provincial support | 3,256.6 | 3,256.6 |  |
| Federal support | 1,530.8 | 1,530.8 |  |
| User fees and licences | 2,534.0 | 2,534.0 |  |
| Sale of water | 1,518.5 | 1,518.5 |  |
| Land transfer tax | 986.1 | 986.1 |  |
| All other revenue | 1,059.3 | 1,024.5 | -34.8 |
| **Expenses** | 15,156.3 | 15,121.6 | -34.8 |
| Direct service costs | 8,970.0 | 8,970.0 |  |
| Outsourcing | 3,632.1 | 3,631.1 | -1.0 |
| Grants and transfers | 2,338.6 | 2,338.0 | -0.6 |
| Debt interest | 416.5 | 416.5 |  |
| Offsets | -200.8 | -233.8 | -33.0 |
| Internal charges | 0.0 | -0.3 | -0.3 |
| **Operating surplus** | 1,817.2 | 1,817.2 |  |
| **Net internal transfers** | 1,817.2 | 1,817.2 |  |
| **Balance** | -0.0 | -0.0 |  |

#### 2026

| Line | Now | Proposed | Change |
|---|---:|---:|---:|
| **Revenues** | 16,981.5 | 16,945.3 | -36.2 |
| Property tax | 6,280.7 | 6,280.7 |  |
| Provincial support | 3,224.8 | 3,224.8 |  |
| Federal support | 1,261.8 | 1,261.8 |  |
| User fees and licences | 2,645.7 | 2,645.7 |  |
| Sale of water | 1,575.4 | 1,575.4 |  |
| Land transfer tax | 849.9 | 849.9 |  |
| All other revenue | 1,143.1 | 1,106.9 | -36.2 |
| **Expenses** | 15,732.3 | 15,696.2 | -36.2 |
| Direct service costs | 9,511.4 | 9,511.4 |  |
| Outsourcing | 3,684.1 | 3,683.1 | -1.0 |
| Grants and transfers | 2,231.0 | 2,230.4 | -0.6 |
| Debt interest | 427.6 | 427.6 |  |
| Offsets | -121.8 | -156.1 | -34.4 |
| Internal charges | 0.0 | -0.3 | -0.3 |
| **Operating surplus** | 1,249.1 | 1,249.1 |  |
| **Net internal transfers** | 1,249.1 | 1,249.1 |  |
| **Balance** | 0.0 | 0.0 |  |

### Part 2: the rules across all years

**How it was checked:**
- `compare_rules.py` was run on each pair of neighbouring years, and on 2019–2022, 2021–2024 and 2022–2026. All runs exited 0.
- The table below covers every code in the approved mappings: rows, then dollars in $ millions.
- The proposed codes aren't in it. They are C34 and E17 (1 row and $0.97 million every year), C35 (Part 1, item 5), and C28, C29 and E14 for 2022 to 2026 (Part 1, item 1).

**Results:**
- In every year, every code matches its expected rows.
- No rule matches nothing.
- No label that a rule names is missing from its year.

| Code | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| C01 | 105; −404.0 | 123; −483.5 | 110; −472.7 | 137; −545.3 | 152; −643.6 | 121; −1,193.5 | 138; −1,346.4 | 90; −1,768.1 |
| C02 | 290; 154.7 | 284; 160.8 | 274; 149.0 | 315; 155.2 | 202; 156.0 | 184; 155.5 | 189; 168.2 | 183; 209.7 |
| C03 | 1; 1.0 | 1; 1.0 | 1; 1.0 | 1; 1.0 | 1; 1.0 | 1; 287.0 | 1; 281.0 | 1; 156.9 |
| C04 | 70; 1,218.6 | 72; 1,330.4 | 69; 1,419.5 | 80; 522.9 | 78; 660.7 | 74; 704.8 | 80; 953.1 | 72; 847.7 |
| C05 | 7; 343.5 | 7; 343.5 | 6; 349.5 | 8; 347.8 | 9; 345.5 | 3; 1.8 | 4; 1.8 | 2; 1.3 |
| C06 | 686; −316.1 | 301; −157.3 | 295; −163.6 | 308; −312.5 | 303; −319.7 | 293; −313.9 | 341; −345.7 | 299; −322.6 |
| C07 | 86; −62.4 | 70; −63.2 | 72; −70.1 | 81; −79.8 | 94; −123.4 | 94; −158.4 | 114; −158.9 | 84; −92.0 |
| C08 | 23; −44.8 | 24; −45.7 | 30; −40.0 | 33; −40.8 | 33; −39.9 | 30; −22.5 | 31; −21.8 | 25; −19.9 |
| C09 | 11; −0.8 | 9; −0.7 | 9; −0.7 | 15; −0.7 | 17; −0.9 | 17; −0.9 | 17; −0.8 | 15; −0.7 |
| C10 | 1; 109.7 | 1; 85.4 | 1; 75.4 | 1; 75.4 | 1; 75.4 | 1; 75.4 | 1; 75.4 | 1; 75.4 |
| C11 | 2; 0.7 | 2; 0.6 | 2; 0.5 | 2; 0.5 | 2; 0.5 | 2; 0.5 | 2; 0.5 | 2; 0.5 |
| C12 | 1; −51.7 | 1; −54.7 | 1; −12.0 | 1; −7.1 | 1; −16.5 | 1; −22.0 | 1; −26.3 | 1; −59.4 |
| C13 | 2; 86.0 | 2; 72.8 | 2; 64.7 | 2; 52.2 | 2; 39.7 | 2; 37.1 | 2; 33.5 | 2; 33.3 |
| C14 | 1; 28.6 | 1; 30.0 | 1; 14.5 | 1; 16.9 | 1; 27.7 | 1; 31.7 | 1; 33.7 | 1; 34.5 |
| C15 | 10; 12.6 | 10; 14.7 | 10; 14.0 | 10; 13.9 | 10; 13.7 | 9; 13.8 | 9; 20.7 | 9; 17.0 |
| C16 | 1; −5.5 | 1; −5.7 | 1; −5.8 | 1; −5.8 | 1; −7.5 | 1; −7.5 | 1; −7.5 | 1; −3.1 |
| C17 | 9; −45.6 | 9; −38.4 | 5; −52.0 | 5; −65.7 | 7; −80.3 | 6; −73.9 | 8; −47.9 | 7; −53.7 |
| C18 | 1; −5.1 | 1; −5.2 | 1; −5.3 | 1; −5.5 | 1; −5.6 | 1; −5.7 | 1; −5.9 | 1; −6.0 |
| C19 | 9; −0.5 | 13; −1.1 | 9; −2.1 | 13; −1.6 | 14; −2.2 | 14; −2.2 | 19; −0.5 | 13; −1.3 |
| C20 | 145; −207.0 | 135; −278.8 | 120; −192.4 | 148; −207.2 | 155; −229.8 | 145; −250.2 | 175; −308.6 | none |
| C21 | none | none | none | none | none | 1; −250.3 | 1; 34.0 | none |
| C22 | none | 1; −1.0 | 1; −5.0 | 1; −10.0 | 1; −5.9 | 1; −5.9 | 1; −5.9 | none |
| C23 | none | none | 1; −1,519.0 | 1; −1,399.1 | 1; −932.8 | none | none | none |
| C24 | none | none | none | 1; 0.1 | none | none | none | none |
| C25 | 1; −4.0 | 1; −3.4 | 1; −3.1 | 1; −3.1 | none | none | none | none |
| C26 | none | none | 1; −2.2 | none | none | none | none | none |
| C27 | none | 1; −4.5 | 1; −10.3 | none | none | none | none | none |
| C28 | none | 3; −9.9 | 3; −9.9 | none | none | none | none | none |
| C29 | none | 10; 9.0 | 7; 9.5 | none | none | none | none | none |
| C30 | 1; 66.5 | 1; 70.1 | none | none | none | none | none | none |
| C31 | 1; −45.8 | 1; −83.6 | none | none | none | none | none | none |
| C32 | 1; −40.2 | none | none | none | none | none | none | none |
| C33 | 1; −91.6 | none | none | none | none | none | none | none |
| D01 | 611; −12,228.4 | 622; −12,435.8 | 634; −11,638.9 | 736; −12,544.3 | 771; −14,059.9 | 684; −15,167.4 | 734; −17,031.3 | 663; −16,995.6 |
| D02 | 17351; 11,531.6 | 16072; 11,554.1 | 15459; 12,107.5 | 17811; 13,039.3 | 18270; 14,110.9 | 16899; 15,079.0 | 18681; 16,563.6 | 16562; 16,767.1 |
| E01 | 2585; −0.0 | 1122; −0.3 | 1171; −1.2 | 1402; −0.0 | 1375; −0.0 | 1314; 0.0 | 1436; 0.0 | 1313; 0.0 |
| E02 | 123; −122.7 | 107; −124.8 | 115; −130.0 | 133; −145.7 | 147; −183.2 | 144; −200.9 | 165; −200.8 | 126; −121.8 |
| E03 | 3; 274.1 | 3; 300.0 | 3; 293.4 | 3; 292.0 | 5; 341.6 | 3; 380.8 | 3; 416.5 | 3; 427.6 |
| E04 | 1; 45.0 | 1; 45.9 | 1; 46.5 | 1; 46.5 | 1; 46.4 | 1; 47.3 | 1; 49.1 | 1; 51.1 |
| E05 | 1; 26.5 | 2; 27.1 | 2; 27.2 | 2; 28.0 | 4; 28.7 | 2; 29.3 | 2; 30.6 | 2; 30.6 |
| E06 | 3792; 173.0 | 3795; 188.1 | 3479; 195.2 | 3890; 205.1 | 4060; 205.5 | 3686; 203.7 | 4016; 263.4 | 3455; 282.0 |
| E07 | 3641; 1,761.1 | 3639; 1,862.9 | 3496; 1,921.3 | 4102; 2,220.7 | 4207; 2,634.6 | 3859; 2,814.1 | 4367; 3,583.0 | 3756; 3,633.0 |
| E08 | 206; 1,819.1 | 210; 1,689.5 | 218; 1,775.1 | 254; 1,896.8 | 261; 2,080.3 | 237; 2,304.3 | 280; 2,308.0 | 245; 2,200.4 |
| E09 | 7797; 6,725.6 | 7589; 6,890.0 | 7374; 7,108.9 | 8450; 7,476.6 | 8645; 7,813.9 | 8073; 8,299.4 | 8906; 8,996.6 | 8075; 9,211.9 |
| E10 | 9; 17.4 | 9; 15.8 | 7; 15.6 | 11; 17.0 | 11; 17.3 | 13; 18.0 | 13; 18.7 | 13; 17.5 |
| E11 | 145; −207.0 | 134; −200.7 | 120; −192.4 | 148; −207.2 | 155; −229.8 | 145; −250.2 | 175; −308.6 | none |
| E12 | none | none | 1; 108.8 | 1; 89.7 | 1; 113.1 | 1; 101.3 | none | none |
| E13 | 4; 10.3 | 5; 11.3 | 4; 12.8 | 5; 16.4 | 5; 18.2 | 5; 40.9 | none | none |
| E14 | none | 13; −0.9 | 10; −0.3 | none | none | none | none | none |
| E15 | none | 1; −78.1 | none | none | none | none | none | none |
| E16 | 1; −40.2 | none | none | none | none | none | none | none |
| J01 | none | none | none | 1; 975.8 | 1; 999.4 | 1; 1,040.4 | 1; 1,084.8 | 1; 1,111.7 |
| J02 | none | none | none | 1; 13.2 | 1; 12.0 | 1; 15.5 | 1; 15.5 | 1; 6.2 |
| J03 | 3; −0.0 | 3; −0.0 | none | 2; 14.4 | 2; 25.4 | 2; 31.9 | 2; 41.9 | 2; 61.1 |
| J04 | 3; 0.0 | 3; 0.0 | 3; −0.0 | 3; −0.0 | 3; −0.0 | 3; 0.0 | 3; 0.0 | 3; 0.0 |
| J05 | none | 3; 0.0 | 3; 0.0 | 3; 0.0 | 3; 0.0 | 3; 0.0 | 3; 0.0 | 3; 0.0 |
| R01 | 1; −10.4 | 1; −10.2 | 1; −10.5 | 1; −10.7 | 1; −65.7 | 1; −65.2 | 1; −115.1 | 1; −105.1 |
| R02 | 1; −729.5 | 1; −794.0 | 1; −694.0 | 1; −944.0 | 1; −944.0 | 1; −880.1 | 1; −986.1 | 1; −849.9 |
| R03 | 2; −67.7 | 2; −70.6 | 2; −24.0 | 2; −26.4 | 2; −79.8 | 2; −92.9 | 2; −150.8 | 2; −153.8 |
| R04 | 1; 28.6 | 1; 30.0 | 1; 14.5 | 1; 16.9 | 1; 27.7 | 1; 31.7 | 1; 33.7 | 1; 34.5 |
| R05 | 3; −4,437.2 | 3; −4,595.2 | 3; −4,717.3 | 3; −4,926.0 | 3; −5,247.4 | 3; −5,715.6 | 3; −6,121.8 | 3; −6,314.0 |
| R06 | 2; 86.0 | 2; 72.8 | 2; 64.7 | 2; 52.2 | 2; 39.7 | 2; 37.1 | 2; 33.5 | 2; 33.3 |
| R07 | 70; −2,420.1 | 70; −2,222.8 | 82; −2,329.0 | 92; −2,406.6 | 104; −2,425.1 | 85; −2,854.4 | 97; −3,165.0 | 82; −3,133.2 |
| R08 | 1; −91.6 | 1; −91.6 | 1; −91.6 | 1; −91.6 | 1; −91.6 | 1; −91.6 | 1; −91.6 | 1; −91.6 |
| R09 | 26; −214.3 | 29; −251.4 | 30; −288.4 | 37; −287.6 | 43; −915.5 | 32; −909.8 | 38; −1,530.8 | 26; −1,261.8 |
| R10 | 4; −1,254.4 | 4; −1,308.1 | 4; −1,322.1 | 11; −1,354.2 | 11; −1,388.1 | 11; −1,453.6 | 11; −1,518.5 | 11; −1,575.4 |
| R11 | 3; 110.4 | 3; 86.0 | 3; 75.9 | 3; 75.9 | 3; 75.9 | 3; 75.9 | 3; 75.9 | 3; 75.9 |
| R12 | 278; −2,514.3 | 300; −2,583.4 | 305; −1,616.1 | 340; −1,965.4 | 347; −2,229.2 | 336; −2,393.6 | 348; −2,609.9 | 324; −2,721.6 |
| R13 | 5; −250.7 | 5; −264.8 | 5; −256.7 | 5; −218.6 | 5; −287.2 | 4; −276.8 | 4; −267.5 | 4; −309.3 |
| R14 | 4; −139.8 | 5; −163.5 | 7; −139.4 | 7; −138.7 | 8; −162.8 | 6; −200.0 | 6; −247.8 | 6; −192.7 |
| R15 | 1; −93.5 | 1; −96.4 | 1; −93.2 | 1; −95.4 | 1; −96.2 | 1; −98.6 | 1; −105.6 | 1; −111.0 |
| R16 | 9; −45.6 | 9; −38.4 | 5; −52.0 | 5; −65.7 | 7; −80.3 | 6; −73.9 | 8; −47.9 | 7; −53.7 |
| R17 | 10; 12.6 | 10; 14.7 | 10; 14.0 | 10; 13.9 | 10; 13.7 | 9; 13.8 | 9; 20.7 | 9; 17.0 |
| R18 | 205; −139.0 | 187; −157.3 | 181; −145.2 | 223; −168.3 | 233; −215.8 | 191; −223.3 | 211; −209.5 | 191; −262.0 |
| R19 | 12; −3.3 | 15; −1.7 | 12; −3.0 | 13; −2.5 | 12; −3.0 | 11; −3.5 | 11; −3.0 | 11; −5.8 |
| R20 | 9; −0.5 | 13; −1.1 | 9; −2.1 | 13; −1.6 | 14; −2.2 | 14; −2.2 | 19; −0.5 | 13; −1.3 |
| R21 | none | none | none | none | none | 1; −250.3 | 1; 34.0 | none |
| R22 | none | none | 1; −1,519.0 | 1; −1,399.1 | 1; −932.8 | none | none | none |

**The result for each code.** "Same" means the same choice every year, with rows that differ only because the City's rows differ.

| Code | What it is | Result |
|---|---|---|
| C01, C02 | Contributions from and to reserves | Same. C02's label list grows with the City's labels. |
| C03, C05 | Capital from current | **The file explains it.** The City relabelled capital from current in 2024: C05 for 2019–2023, C03 from 2024. C03's 1 row for 2019–2023 is the small row of the same label. The combined table needs the note in Part 1, item 3. |
| C04 | Toronto Water and Solid Waste contributions | **The file explains it.** The label is "to reserves" to 2021 and "to capital" from 2022. Decided: follow the label (Part 1, item 3). |
| C06 | Inter-divisional charges | Same. 2019's 686 rows are its IDR-* labels. |
| C07, C08 | Recoveries | Same. "Cost Recov-3rd Part" isn't in the 2026 file. |
| C09 | Discounts | Same. 2020 and 2021 have only "Disc Recd". |
| C10 to C14, C16, C18 | Fee rebates and refunds (C10, C11), the Parking Authority dividend (C12), tax write-offs and the hotel tax transfer (C13, C14), fees listed among corporate expenditures (C16), the Toronto Water and conservation authority pair (C18) | Same. 1 or 2 rows every year. |
| C15 | Permits and licences | Same. "Permit & Lic. Fees" isn't in the 2024–2026 files. |
| C17, C19 | Development charges and Planning Act money | Same. The wording changes in Part 1, item 7a. |
| C20, E11 | Capital recoveries | **The file explains it.** None in 2026: "Trans Fr Capital Fnd" (175 rows, −$308.6 million in 2025) isn't in the 2026 file. This is the known break between 2025 and 2026. |
| C21, R21 | Single rows, 2024 and 2025 | **The file explains it.** The rows exist only in those years. |
| C22 | Sundry Revenue in Non-Program Expenditures | **The file explains it.** Only 2020 to 2025 have the row. |
| C23, R22 | COVID support | **The file explains it.** 2021 to 2023 only. |
| C24 | 2022 only | **The file explains it.** The 2023 rows of the same kind (2267 and 2589) are zero, and fall to E03, which is why E03 has 5 rows in 2023. |
| C25 | 2019 to 2022 | **The file explains it.** The 2023 row (230) is zero, and there is none after. |
| C26 | 2021 row 14248, which covers the Parking Authority's budgeted deficit | **The file explains it.** 2021 only, the one year with a budgeted deficit. |
| C27 | To capital, 2020 and 2021 row 217 | **The file explains it.** |
| C28, C29, E14 | From and to current | **A choice that should be the same.** The rows continue from 2022 under the labels "Contribution From/To Current" and then "Cont From/To Current". Proposed for 2022 to 2026 (Part 1, item 1). |
| C30, C31, J03 | The Parking Authority's surplus | **The file explains it.** C30, C31 and the J03 split are 2019 and 2020. From 2022, J03 is the added row for the surplus that the City's file leaves out. 2021 has none, because the Authority budgeted a deficit (C26). |
| C32, C33, E16 | 2019 rules | **The file explains it.** C32 and E16 are 2019's matched pair. C33 makes 2019's provincial gas tax row (15951, $91.6 million, labelled a reserve fund draw) provincial support. From 2020 the gas tax is inside a combined reserve fund draw, and J05 splits it out. Same result. |
| D01, D02 | Defaults | Same. Their rows fall by the rows the proposed rules take. |
| E01 to E10 | Group rules | Same. E01's 2,585 rows in 2019 are its IDR-* labels (see C06). |
| E12 | Shelter rent to Outsourcing | **The file explains it.** 2019 and 2020 have no large shelter rent row: "Rental Of Prop." is $2.6 million and $7.6 million, in Direct service costs. In 2025 and 2026 the hotel rent moved to "Motel/Hotel Rent Chg" ($109.7 million and $89.2 million), which is already in Outsourcing. |
| E13 | "Finance Exp General" | **The file explains it.** It is zero in 2025 (under E08), and isn't in the 2026 file. |
| E15 | 2020 row 10217 | **The file explains it.** 2020 only. |
| J01, J02, J04, J05 | Added rows and splits | **The file explains it.** J01 and J02 are the added rows for Toronto Water and Solid Waste from 2022, when the City's file leaves their contributions out. J04 splits the debt charges row every year. J05 is 2020 to 2026 (see C33). |
| R01 to R22 | Revenue group rules | Same. R10 (Sale of water) has 4 rows to 2021 and 11 from 2022, because the City's file has more water rows. R21 and R22 follow C21 and C23. |

**Proposed changes from Part 2:** none beyond Part 1. The only choice that differed between years without a reason in the file was from and to current (C28, C29 and E14), and it is in Part 1, item 1.

Also noted: the Non-Program expense "Trns-Local Bds & Agc", $25 million in 2025 and 2026. It is already discussed on the 2025 page (line 482), and needs no change.

### Part 3: the coding briefs

There are four coding briefs and a review. The order:

```
T (tools) ─┐
           ├─ A (mappings and output) ─┬─ B (scripts and spreadsheets) ─┬─ R (review of all eight years) ─ publish
           │                           └─ C (pages) ────────────────────┘
```

- T can run at any time before C.
- B and C can run at the same time after A. They change different files: B changes `scripts/export_products.py`, `scripts/product_notes.py` and `data/products/`, and C changes `docs/`.
- To save the weekly allowance, they can also run one after the other. That's the recommendation while Workboxes has priority.

**T: small tools** (about the size of cbrief-017)
- `ai-scripts/check_page.py --web`: skip secure.toronto.ca and list those links as not checked. It's needed before C and R, which check all eight pages.
- The PDF page renderer: not needed for this update. None of the briefs needs page images, and `ai-scripts/pdf_text.js` covers the text. Keep it on the agenda until a brief needs one.

**A: mappings and output for all eight years**
- Turn the approved proposals into the mapping files:
  - copy each `.proposed.csv` over its approved file;
  - change the status to "approved by Henrik {date}";
  - remove the "CHANGED by pbrief-009" prefixes;
  - delete the `.proposed.csv` files.
  - If Henrik rejects C35 or row 18255, take them out first. The expected totals for each choice are in this Report.
- Round the amounts in `output/` to the cent, because of the fractions of a billionth. `working/` keeps the City's value. Add a line to `notes/known-data-problems.md`.
- Fix the two small points about `scripts/normalize_year.py` that cbrief-021 left (follow-up 4).
- Rerun `normalize_year.py` for 2019 to 2026. Each year's statement must match the "Proposed" column above, and its surplus must equal the published one.
- Report the rows and dollars by rule before and after.
- Expected new totals by year: the "Proposed" columns above. The full expected files are the `.proposed.csv` files.

**B: scripts and spreadsheets for all eight years**

The script changes (each from the agenda):
- `WORDING_ONLY` lists for the years published before cbrief-025 (2022 to 2026). They include the "Debt Charges" naming and the two layout points on the Open items sheet.
- The "Why" heading on the Rules sheet.
- Stop when a year leaves out a code that its rows use (cbrief-027 review, follow-up 2).
- Stop when a year with its own step for a code would fall back on the shared words (the cbrief-029 break test).
- Google's rounding of downloaded figures. Try a formula that Google exports exactly, check the 2022 and 2023 files after the change, and check the other years for the first time.
- The Rules sheet for 2023 to 2026, which don't have one (the published 2023, 2024, 2025 and 2026 files have no "Rules" sheet).
- The cbrief-010 wording (2025 and 2026).
- Words for the new codes C34, E17 and C35 in every year, and for C28, C29 and E14 in 2022 to 2026.
- The shared words for C19 and R20: "Planning Act money" (Part 1, item 7a).
- The corporate fees note in every spreadsheet, worded as in Part 1, item 7b.
- The backward note on Toronto Water and Solid Waste in 2022 to 2026 (Part 1, item 3).
- The agreed terms.

Then build the new revisions:
- 2019 to 2025 become revision 2, and 2026 revision 3.
- The published files stay put. `export_products.py` refuses to overwrite them.
- Don't list the new revisions as published until the review is done.

Each Changes sheet says, for its year:
- "Exhibition Place's $969,110 rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and Outsourcing, because the City pays itself. Revenues and expenses are each $0.97 million lower. The surplus is unchanged."
- If C35 is approved: "Payments from City agencies and boards to City programs, and transfers from the Parking Authority, are now offsets against the programs' costs: $X million. Revenues and expenses are each lower by that amount. The surplus is unchanged."
- 2022 to 2026: "Contributions from and to current are now internal charges, as in 2020 and 2021: revenues $X million lower, and expenses lower by the same amount."
- 2023 to 2026: "A Rules sheet explains every code."
- 2022 to 2026: the "Debt Charges" naming and the Open items layout.
- Every year: the wording changes (Planning Act money, the corporate fees, the terms), and for 2022 to 2026, the note on Toronto Water and Solid Waste before 2022.
- 2025 and 2026: the cbrief-010 wording.

**C: the pages for all eight years**
- Every page:
  - the treatments that changed, with their figures by year;
  - a "Changes since revision 1" list for readers (revision 2 for 2026), matching the Changes sheet;
  - the agreed terms ("treats savings as expenses");
  - the corporate fees wording (Part 1, item 7b).
- 2019: the 72% what-if, $98.7 million.
- 2019, 2020 and 2023 to 2026: "Planning Act money".
- 2021 and 2022: who we think pays the Toronto Hydro dividend.
- 2022: row 18255 and its reason.
- 2022 to 2026: the backward note on Toronto Water and Solid Waste. Also the larger Exhibition Place pair, disclosed as unexplained (if Henrik agrees).
- 2026: "balancing" becomes "added row".
- Run `check_page.py` (with `--web`) on all eight.

**R: the review of all eight years** (one fresh session)

It recomputes these for every year, with its own script, from `working/` and the approved mappings alone:
- the statement;
- the by-category table;
- the rows and dollars of every rule;
- the surplus, against the published one.

It checks these for every year:
- each spreadsheet's totals against `output/`;
- its sheet list (the Rules sheet is there);
- its Changes sheet against the change list in this plan;
- its checksum;
- `check_page.py` on each page.

It may sample:
- the wording of two years in full (2019 and 2026, the ends);
- one or two items from each change list in the other years.

So that no year is missed, it fills in a table with one row per year and one column per check. A blank cell is a failure.

**What comes after: the combined table.** It needs from this update:
- the same groups and lines in every year (true once A is done);
- each year's comparability notes:
  - Toronto Water and Solid Waste to 2021;
  - capital from current from 2024;
  - capital recoveries in 2025 and 2026;
  - the 2021–2022 break;
  - the debt split as an estimate.

It also needs, separately:
- the program names matched across years (32 of 88 names are in all eight years), as an approved mapping table that separates renames from reorganizations;
- the price index and population, which are already in `data/summaries/`.

### Questions for Henrik

1. **`Cont - Local Boards` and the programs' `Trans Fr Parking` rows** (Part 1, item 5): make them offsets, as recoveries from City agencies and boards, on the Offsets line? **Recommended: yes (rule C35).** "All other revenue" falls by $29.0 to $36.0 million a year, about 5%, and the surplus is unchanged. The alternative is to leave them as revenue, with a note.
2. **2022 row 18255** (Part 1, item 1): treat it as contribution from current, so that it's an internal charge? **Recommended: yes.** It pays for the debt charges that Corporate Real Estate Management and Parks send to current, and with it the two sides differ by only $2,834.52.
3. **The larger Exhibition Place pair** (Part 1, item 4): keep it as published, and disclose it as unexplained? **Recommended: yes.** It's about 0.02% of revenues, nothing explains it, and in 2026 the sides don't match.
4. **Terms** (Part 1, item 6): adopt the terminology draft, with "treats savings as expenses" and "added row" in place of "balancing"? **Recommended: yes.**
5. **Planning Act money and the corporate fees** (Part 1, item 7): use "Planning Act money" (paid by property owners, mostly developers)? Say that the corporate fees are probably mostly parking tags in 2019 to 2024, and unexplained in 2025 and 2026? **Recommended: yes to both.**
6. **Round `output/` to the cent?** **Recommended: yes**, in brief A. `working/` keeps the City's values.
7. **The briefs:** T, A, then B and C, then R, as above. Run B and C one after the other to save the allowance? **Recommended: yes, one after the other**, while Workboxes has priority.

### What the skill should learn

- **When a year's labels change, carry the rules forward by meaning, not by label.** C28, C29 and E14 stopped matching in 2022 because the City changed "Contribution From Current" to new labels. Before closing a year, search for the earlier year's rules under new labels.
- **A matched pair found in one year is a question for every year.** Search the other years for the same pair before deciding it.
- **When a new rule takes rows from a default rule, change the default's expected rows and dollars too,** and those of the group rule that held them. Otherwise `normalize_year.py` stops, as it should.
- **For a revenue labelled as coming from another City body, apply the offset test and look for the payer's row.** If there's none, treat it as a recovery and say the payer is probable.
- **When the same row is explained in different years, compare the explanations.** An inference made for one year should be tried on the others, and its limits stated, such as the parking tags in 2025 and 2026.

## Review

_(only if Henrik asks for one)_
