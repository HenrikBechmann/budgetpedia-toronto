---
title: Two new measures on the dashboard, "Where all the money comes from" and "Where all the money goes"
status: running
written: 2026-12-24
written_at: f9d354d
depends_on: pbrief-017 (Henrik's approval recorded in its Approval section) and cbrief-054 (done; it changes the same files)
---

# cbrief-055: "Where all the money comes from" and "Where all the money goes"

## Brief

**Goal:** the dashboard has two more measures, which make a pair. For a program, a group of programs or the whole City, one shows every source of its money and the other every use, as stacked bars of the same length. Every amount is positive. What pays for the rest of a program is shown as "Taxes and general revenue".

**Why:** Henrik, 2026-12-24: revenues as negative numbers under net cost are "a little hard to read".

**Don't start until** both of these are true:
1. cbrief-054 is done and committed. It changes `Chart.tsx`, `Metrics.tsx`, `Panel.tsx`, `about.md`, `index.css` and the package files.
2. pbrief-017's Approval section records Henrik's decisions on the design.

**Inputs:**
- [pbrief-017](pbrief-017-who-pays-measure.md), Report: the design, its reasons, the edge cases and the eight-year checks. Where this brief and that Report differ, stop and ask the planner.
- `notes/2026-12-24-where-the-money-comes-from-mockup.html`: the approved layout. Its `const D=` holds each 2026 program's and group's figures by year, in $ millions, to check against. Don't copy its code.
- `notes/2026-12-24-taxes-and-general-revenue-by-program.csv`: the remainder for every program and year, in dollars. A negative amount means that the program pays in.
- `web/dashboard/src/`, `scripts/export_dashboard.py`, `mappings/trend-notes.csv`, and the `dataviz` skill, for the charts.

**Approval:** Henrik, 2026-12-24: "yes to all five recommendations and the two trend notes" (pbrief-017, questions 1, 3, 4, 5 and 6), and "'all' helps" (question 2, the names). "Taxes and general revenue": "that's more accurate". pbrief-017's Approval section is the record of these. In the planner session, also 2026-12-24, Henrik approved the exact wording of the three notes in part 5 ("ok"), and the line about net cost in part 4 ("yes, add the net cost line"). Net cost stays: "I don't want to remove net cost if that loses anything".

### 1. The arithmetic (`model.ts`)

Work the figures out in `model.ts`, from the rows that the dashboard already loads. Components don't add things up. Every row of a program goes into exactly one of these:

| Rows (`type`, then `line` or `adj_category`) | Amount | Comes from | Goes |
|---|---|---|---|
| Revenue: provincial support, federal support, expected COVID-19 support | reversed | Provincial and federal support | |
| Revenue: property tax and special levies, land transfer tax | reversed | Taxes and general revenue | |
| Any other revenue of the four corporate accounts (P06, P30, P31, P32), except the category `Development charges` | reversed | Taxes and general revenue | |
| Any other revenue | reversed | Fees and other revenue of its own | |
| Transfer: contributions from reserves; Parking Authority earlier earnings | reversed | From reserves | |
| Internal charges, negative rows (recoveries); Parking Authority dividend, negative rows | reversed | From other City programs | |
| Internal charges, positive rows; Parking Authority dividend, positive rows | as is | | To other City programs |
| Expense: direct service costs, and offsets | as is | | Direct service costs |
| Expense: outsourcing | as is | | Outsourcing |
| Expense: grants and transfers | as is | | Grants and transfers |
| Expense: debt interest; transfer: debt principal | as is | | Debt charges |
| Transfer: contributions to reserves; to capital | as is | | To reserves and capital |

A row that fits none of these is an error, not something to leave out. The list of corporate accounts is a grouping, so it belongs in a mapping file or in the exported data, not in code (CLAUDE.md, "Taxonomies must be able to change").

Then, in this order:
1. **For a group,** charges and dividends between City programs are netted: only the difference is shown, on one side. For the whole City, what's left over goes with direct service costs.
2. **Taxes below zero** (more refunds than taxes) go to "Refunds of taxes and fees", on the "goes" bar.
3. **The remainder** is everything on the "goes" side less everything on the "comes from" side. Above zero, it's added to "Taxes and general revenue". Below zero, it's "To general revenue" on the "goes" bar.
4. **Any other source below zero** goes to "Refunds of taxes and fees" too.
5. **A kind of cost below zero** (direct costs, outsourcing or grants) comes off the program's largest kind of cost. If its costs are below zero in total, they're money coming in, with its own revenue.

The planner ran these rules, as written here, over all 151,417 rows on 2026-12-24. They gave the mock-up's figures for all 571 selections and years in it, and the CSV's for all 468 programs and years.

Work in full precision, and round only for display. With a filter, the same steps apply to the programs it leaves in. That total isn't the City's, so say so in the panel, because charges and taxes don't all cancel.

### 2. The layout

- **Measure menu:** the two names, after the four that exist. Those four keep their names, figures and links.
- **One program:** both bars, "comes from" first, each with a table of its parts, amounts and percents. The tables also have these lines, indented: own revenue as user fees and licences, sale of water, and other; government support as provincial, federal, and expected COVID-19; debt charges as interest ("our estimate") and borrowing repaid; reserves and capital as two.
- **A group or the whole City:** the same two bars and tables, and below them the list of the programs or groups in it. The list has one stacked bar each, for the measure chosen. It follows the left side's own levels ("By program" or "By org units"), and picking a row goes down to it, as now.
- **The corporate accounts in the whole City's list** show only what they use themselves, labelled "(own use)", with this note, its amount taken from the data: "The City collects its taxes in the corporate accounts. Their bar shows only what they use themselves, such as debt charges. The other $6,917.7M is in the bars of the programs that use it." In 2021 they pass on more than their taxes: the rest comes off government support. Selected alone, they show everything.
- **The list's table** has a line "Less money that moves between them", so that it adds up to the group.
- **"How this compares with Revenues and Expenses":** the small table in the mock-up, for every selection. It starts from the figure that the Revenues or Expenses measure shows, and adds up to the total here. It answers the first question that a careful reader will ask.
- **Dollars or percent:** dollars first, percent of each bar as a choice.
- **Small parts:** under half a pixel, not drawn, but in the table. A part has its figure on it only if it fits. Pointing at it, or reaching it by keyboard, shows its name, amount and percent.
- **On a phone (360 pixels):** as in the mock-up's two phone frames, inside the layout of cbrief-053 and cbrief-054. The page mustn't scroll sideways. In the new charts, no amount may be cut off at the right edge at 320 or 360 pixels, as some are in the charts that exist (found by cbrief-054).
- **The same fault in the charts that exist** (Henrik approved mending it here, 2026-12-24). On narrow phones, some bar charts in One panel and Compare cut off the end of an amount at the right edge: at 320 pixels by up to 12 pixels in One panel and 21 in Compare, and at 360 by 1 and 5 to 6. A negative amount can touch its name, as in "Offsets −$156.1M" in Compare, at 390 pixels too (found by cbrief-054's review). At 844 pixels, sideways, a number on the axis loses 2 pixels in one view. cbrief-054's Report has the details. Every name, amount and axis number must be whole and apart from its neighbour, on phones from 320 pixels wide, upright or sideways. Change only the chart drawn for a phone's screen: the one used on larger screens, and for "Save the chart" and Save as PDF, stays as it is. Commit it separately from the new measures.
- **The measurements table at 320 pixels** (from cbrief-054's review; Henrik approved adding it here, 2026-12-24). In Compare, when both programs have long names and an amount is long, such as "−$2,562.4M", the table can still scroll sideways by 2 pixels, and a long word can break badly ("Conventiona-l"). It must fit at 320 pixels. In the review's trial, a smaller gap between the columns (`column-gap: 4px` at `web/dashboard/src/index.css:364`) removed the scrolling. Put it in the same commit as the fix above.
- **The Trend's totals on a phone:** in the mock-up at 360 pixels, the whole City's eight totals (such as "18,621.8") were wider than their columns, and the columns drifted away from their own years (found by pbrief-017, 2026-12-24). Every total must be legible, and sit above its own column and year, at 320 and 360 pixels. If the full totals don't fit, shorten them, for example to "18.6B", and leave the exact ones to the table. The mock-up's own fix was a box that scrolls sideways. Don't copy it unless it fits the scrolling that cbrief-053 and cbrief-054 set up.

**Colours** (checked in pbrief-017 for colour-blind and normal vision). The same money has the same colour on both bars. Some fills are pale, so the table is always shown with the chart.

| Part | Colour | | Part | Colour |
|---|---|---|---|---|
| Fees and other revenue of its own | `#f2a600` | | Direct service costs | `#f47230` |
| Provincial and federal support | `#6b7d12` | | Outsourcing | `#8a5a00` |
| From reserves; to reserves and capital | `#a3195b` | | Grants and transfers | `#00b894` |
| From, and to, other City programs | `#c49ef0` | | Debt charges | `#2a4a9e` |
| Taxes and general revenue; to general revenue | `#257de0` | | Refunds of taxes and fees | `#8a96a1` |

### 3. How it fits the rest

| Part | What to do |
|---|---|
| Below a whole program (a service or an activity) | Not available: transfers often don't sit with the services that use them. Follow what staffing does: keep the choice, show the matching ordinary measure (Revenues for "comes from", Expenses for "goes"), and say so in words above the figures: "This measure covers whole programs." The panel's title, the downloads and "Cite" must name the measure that's really shown |
| By inputs, on the left | Not available, in the same way: "One type of expense has no funding of its own." |
| By functions, on the left | Not available for now, in the same way. Its groups hold services, not whole programs |
| The right side's "broken down by" | No effect on these measures: greyed out, with the reason |
| Compare | A and B on one scale. The measurements table has a row for each part, with the difference and the change. Shares are shown, because no amount is negative |
| Trend | One selection at a time, as stacked columns by year, with a table. "By inputs" is greyed out. For several programs, point to "Net cost" |
| Per 100,000 population, 2026 dollars | Apply as they do now |
| See the rows, Download the rows | All of the selection's rows: revenue, expense and transfer. Say that "Taxes and general revenue" is worked out, and has no rows of its own in a program |
| Download the table | The table as shown, with its indented lines |
| Cite | The measure's name and total, and "Taxes and general revenue is Budgetpedia's calculation." |
| Printing, and the page's title | As for the other measures |

**Links** (`url.ts`): `measure=from` and `measure=to`, and `bars=percent` for percent. Old links open exactly as they do now, and `LINK_FORMAT` stays 1. Add to `linkProblems()`: a link with a measure that the dashboard doesn't know says so, and shows Expenses. Today it shows Expenses without a word.

### 4. Wording

- Under "Where all the money comes from": "Revenues, plus money from reserves, from other City programs, and from taxes and general revenue." For the whole City: "Revenues, plus money from reserves."
- Under "Where all the money goes": "Expenses, plus money for reserves and capital, borrowing repaid, and costs and money passed on to other City programs." For the whole City: "Expenses, plus money for reserves and capital, and borrowing repaid."
- With the remainder: "Taxes and general revenue is what a program needs once its other money is counted. We work it out, and it matches the program's net budget in the City's budget book." The second sentence is only for a single program, and only where check 4 shows that it's true.
- For the program that holds the Toronto Community Housing subsidy in 2019 to 2023, instead: "We work it out. The City's budget book lists the subsidy to Toronto Community Housing on a line of its own, and we count it here."
- Always: "Most taxes go into one pool, so this doesn't say that a given tax pays for a given program."
- **Under "Net cost", wherever that measure is shown** (panel, Compare and Trend), and in About's entry on it: "This leaves out transfers, such as money from reserves, so it can differ from the net budget in the City's budget book." For example, Shelter's net cost for 2026 is $504.9M here, and its net budget in the book is $235.2M. Its figures don't change.
- **About (`about.md`):** a short section on the two measures, in the same plain words: what each counts, how they differ from Revenues and Expenses, where "Taxes and general revenue" comes from, and why they stop at whole programs.
- Say "approved budget", never "spending". No wording may say that a given tax dollar pays for a given program.

### 5. The notes on years (`mappings/trend-notes.csv`)

Add one column at the end, `measures`: empty means every measure, as now, and `from` means only that one. Others read this file from GitHub, so change no other column, and say in the Report that it was added. Add three rows. Henrik approved the wording on 2026-12-24, so use it exactly, with the status "approved (Henrik, 2026-12-24; cbrief-055)".

1. `shelter-federal-support-2025`, break, 2024-2025, codes `P31|P42|S111`
   - Text: "In 2024 the detailed budget shows only $11.2 million of federal support in Toronto Shelter and Support Services. Another $250.3 million is in the City's corporate accounts, labelled only Other Recoveries. We think that it is federal money for sheltering refugee claimants. In 2025 the shelter division's own budget has $311.2 million of federal support. So its revenues rise, and its net cost falls, by more than the change in its funding."
   - Source: docs/2024-budget-restated.md (row 5218); output/2024 and output/2025
2. `court-fines-2025`, break, 2024-2025, codes `P14|P31|S030|S031|S032`
   - Text: "Fines in Court Services' budget fall from $97.5 million in 2024 to $28.2 million in 2025, while fines in the City's corporate accounts rise from $102.5 million to $219.5 million. We think that most of the drop is fines that moved to the corporate accounts, because the 2025 budget book adds money, in Financial Operations and Control, for an Administrative Penalty System for speed and red light cameras. The City's files don't say so. So Court Services' net cost isn't comparable between the two years."
   - Source: output/2024 and output/2025; 2025 budget book, PDF pp. 106 (Court Services' revenue falls by $69.3 million) and 111 (the penalty system)
3. `covid-support-2021-2023-from`, period, 2021-2023, lines `Expected COVID-19 support`, measures `from`
   - Text: "From 2021 to 2023 the approved budgets count on COVID-19 support that the City expected from the federal and provincial governments: $1,519.0 million, $1,399.1 million and $932.8 million. It is all in the City's corporate accounts, not divided among the programs. So a program whose costs rose or whose revenue fell in the pandemic shows more taxes and general revenue in these years."
   - Source: docs/2021-budget-restated.md; output/2021 to output/2023
   - It shows for any program or group under "Where all the money comes from", though it has no row on that line. The whole City and the corporate accounts keep the note that exists, `covid-support-2021-2023`. Never show both.

The notes that exist show under the new measures wherever their lines or codes are among the selection's rows, transfers included.

**One entry to take out of `mappings/program-scope-changes.csv`** (Henrik approved, 2026-12-24): the row `2026,Facilities Management,P12,…,P19,…`. It isn't a move. The service (S028) stayed in Corporate Real Estate Management, and what is under Environment, Climate and Forestry is one row of $0.04, with a code of its own (S043). Take out only that row. The dashboard's list of moves, in the Organization trend's notes, then has 12. The reason for S043 in `mappings/service-functions.budgetpedia.csv` cites this move ("The same service, then under P12, … it moved since"), so it will be wrong. Propose a corrected reason in the Report, for Henrik to approve; its group doesn't change. Look for any other mention.

### 6. Version

1.3.0, with a line in About's list of changes if there is one. Commit before building.

**Output:** the dashboard's code and About text; `mappings/trend-notes.csv`; `mappings/program-scope-changes.csv` (one row fewer); `scripts/export_dashboard.py`; and CLAUDE.md's line on `trend-notes.csv` if the new column needs a word there (ask the planner first). A mapping file for the corporate accounts, if you choose one, needs a reason and a source for each row.

**Then rebuild the table of all eight years** (cbrief-056), because its zip carries the notes. Change "23 notes" to "26 notes" in `docs/2019-2026-all-years-table.md`. In its part "Services move between programs", change 13 moves to 12, and take out the Facilities Management 2026 exception, which leaves one. Then run `.venv/bin/python scripts/export_all_years.py`, which stops until the guide agrees. If the new `measures` column should show in the zip's notes file, ask the planner first. Do this once, when the notes are final, because each rebuild adds about 3 MB to git. A push with a new zip needs `git -c http.postBuffer=20000000 push origin main`.

**Order of work:** the arithmetic first, with checks 1 to 5, and commit it. Then one program, the list, Compare, Trend, and the phone.

**Checks.** Write them as a script that can be run again, and give the numbers in the Report:
1. **Every row is used once.** For each year and program, the rows sorted into parts equal the program's rows in `output/{year}.normalized-budget.csv`, in count and dollars. It fails if a row fits no part, or two.
2. **The two bars are equal** for every program, group and the whole City, in all eight years, to within a dollar. No part is negative.
3. **The remainders** of all programs add up to zero in each year, to within a dollar, and each equals the CSV in `notes/`.
4. **The budget books.** For every program and year, compare the remainder with the net budget in that year's own book, beside the same program's name. pbrief-017 found every remainder of $1M or more in 2019 to 2025 on the right pages, but didn't check the names, or eight to eleven smaller amounts a year. List every difference over $50,000. The wording in part 4 depends on this.
5. **The parts** equal the mock-up's figures for every 2026 program and group, in every year that it has.
6. **The comparison table** starts from the figure that the dashboard shows for Revenues and Expenses, and adds up to the total, for every selection.
7. **Nothing else moved.** Record the four existing measures' totals, tables and downloads for a set of links before and after. They're identical, apart from the new line under net cost. On larger screens, their charts look the same as before.
8. **Links:** every new address opens what it was made from, including Compare and Trend. Every kind of unavailable selection shows its reason, and names the measure really shown. An unknown measure shows its message.
9. **By eye,** at desktop width and at 360 pixels: Shelter, Toronto Water, Toronto Building, Non-Program Expenditures, the corporate accounts, a group, the whole City, and the whole City in 2021. Include the whole City's Trend at 320 and 360 pixels, which has the longest totals. Try the keyboard as well.
   For the charts that exist, measure the text at the right edge, instead of only looking: at 320, 360, 390 and 844 pixels, in One panel and both Compare panels, with long names, large amounts and negative ones. Run the same check on 1.2.1 first, where it should find the fault.
10. `check_organization.py`, the export and the build pass.

**Workboxes** has priority on this machine. Ask its planner for a time before builds, dev servers or browsers.

**Out of scope:** services and activities; By functions; flow (Sankey) charts, which Henrik ruled out on 2026-12-21; dropping or renaming a measure that exists; `output/` and `data/`; the front page; and deploying, which waits for Henrik.

**Done when:** the ten checks are in the Report with their numbers, the work is committed, and Henrik can try a local build. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_
