---
title: Two new measures on the dashboard, "Where all the money comes from" and "Where all the money goes"
status: done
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

Done 2026-12-24 (Claude Fable 5.2). Version 1.3.0, committed as e641563 and built from it. **Not deployed.** The ten checks pass, and their numbers are below. They ran on the build from d383c30. The one commit since, e641563, changes only the note under the Programs filter, and the checks that it touches ran again on its build ("The note under a filter", below).

Two things in the Brief had no check of their own, and I found them only by reading it line by line at the end. The sentence for a total under the Programs filter (part 1) was missing, and went in (6ec419c). Printing (part 3) hadn't been tried, and works. While checking the first, I found a part of 52 cents that showed as a line of $1. A part now shows from one dollar up (d383c30).

**A change after the first Report.** Henrik then asked for "a simple filter", with the difference between the two groups "relegated to notes", and approved one sentence for it (2026-12-24; the record is in `sessions/agenda.md`, commit 88688ea). So the sentence under the title is gone, and a note below the figures has Henrik's words (e641563). No figure changed. This Report now describes that build.

**Model and usage:** Claude Fable 5.2, in one session that started at 12:45 EST on 2026-12-24. No reading was taken at the start. Henrik's readings, which the planner passed on: 7% of the weekly limit and 10% of the Fable limit that morning, 12% and 17% at about 13:12, and 19% and 32% at 16:42, near the end. They cover all of Henrik's sessions, Workboxes included, so the rise isn't this brief's alone.

**To try it.** The built copy is in `web/public/dashboard/`. From the project root, run this, then open `http://localhost:5182/dashboard/`. On a phone on the same Wi-Fi, use the Mac's address in place of `localhost`. Then choose "Where all the money comes from" or "Where all the money goes" in the Measure list.

```sh
python3 -m http.server 5182 --directory web/public
```

**Before a deploy.** `web/public/dashboard/` now holds 1.3.0, so `firebase deploy` from `web/` would publish it. The build takes its date from the front page's "Last updated" line, which I didn't touch: "December 24, 2026 (2)". For a deploy on the same day, change it to "(3)" first, commit, and build again.

**Built**

| Commit | What it holds |
|---|---|
| 4678ba8 | Part 1. The arithmetic, in a new `web/dashboard/src/allmoney.ts`. A new mapping file, `mappings/program-book-net.csv`. The checks, in `ai-scripts/check_all_money.mjs`, and `ai-scripts/book_net_budgets.py`, which reads the net budgets from the budget books. `scripts/export_dashboard.py` gives the dashboard the list of corporate accounts and the budget book results |
| 77dc204 | Part 5. Three notes on years and the `measures` column in `mappings/trend-notes.csv`. One row out of `mappings/program-scope-changes.csv` |
| 87c1691 | Parts 2 to 4. The two measures in the dashboard: a new `Money.tsx`, and changes to `App.tsx`, `Panel.tsx`, `Metrics.tsx`, `Trend.tsx`, `Chart.tsx`, `Dialogs.tsx`, `model.ts`, `url.ts`, `data.ts`, `staffing.ts`, `index.css` and `about.md` |
| c875991, eb21dce | The table of all eight years: its guide, `scripts/export_all_years.py`, and the zip, rebuilt once (3,333,227 to 3,333,741 bytes) |
| 6a88a54 | The charts that exist, on narrow phones, and the measurements table at 320 pixels |
| ef78d44 | Version 1.3.0, in `package.json` and `package-lock.json` |
| 3d3a26a, aff0f56 | The new reason for S043, as Henrik approved it, and its date in the dashboard's data |
| 6ec419c | The sentence for a total under the Programs filter, which e641563 replaces |
| d383c30 | A part shows from one dollar up |
| 6e1c7a0 | `ai-scripts/check_all_money.mjs` also lists what is left out for being under a dollar. It changes nothing in the dashboard |
| e641563 | Under the Programs filter, a note below the figures in place of the sentence under the title: `Money.tsx`, `Trend.tsx`, `App.tsx`, `model.ts` and `about.md`. The build is from this commit |

Five commits among them are the planner's. f344179 has two sentences in CLAUDE.md and the record of Henrik's approval in the agenda. 11923b7 adds `CHANGELOG.md`, which the planner writes, and 88d7de2 records Henrik's approval of it. c8dc74a adds this brief's data files to the changelog, and 88688ea records Henrik's decisions on the note and on three other questions.

**What a reader sees**

1. **Two more measures** in the Measure list, after the four that exist. For a program: both bars, "comes from" first, each with a table of its parts, amounts and shares, and the indented lines. Below them is "How this compares with Revenues and Expenses", for every selection.
2. **A group or the whole City** also has the list of what's in it, with one stacked bar each, and a table that adds up to the group. Clicking a name goes down to it. The corporate accounts show only their own use there, with the note.
3. **Compare** puts A and B on one scale, and its measurements table has a row for each part. **Trend** shows one selection as stacked columns by year, with a table.
4. **Where the measures aren't available** (a service or an activity, By inputs, By functions), the matching ordinary measure shows, with the reason above the figures. The title, the downloads and "Cite" name the measure that's really shown.
5. **With the Programs filter on,** the top of the list is the programs that the filter leaves in, and the heading names them ("Tax-supported programs"). Nothing more is said under the title. A note below the figures, with the other notes, says: "The tax-supported and rate-supported totals add up to a little more than the whole City's, because money that one group pays the other is counted in both." It shows for the filter's total in One panel, each Compare panel and Trend, and About has the same sentence. A downloaded table has it as its last line.
6. **Under Net cost:** the approved sentence about transfers, in the panel, Compare, Trend and About. No figure changed.
7. **The three notes on years.** The two breaks show under every measure. The COVID-19 note shows only under "Where all the money comes from".
8. **The charts that exist, on a narrow phone:** when a chart is under 380 pixels wide, each name goes above its bar, so that nothing is cut off. Larger screens, "Save the chart" and Save as PDF keep the chart they had.
9. **The measurements table** fits at 320 pixels.
10. **A link with a measure that the dashboard doesn't know** says so, and shows Expenses.
11. **About** has a new section, "The two measures of all the money", and the sentence under Net cost.

**For people who read our files from GitHub**

- `mappings/trend-notes.csv` has a new last column, `measures`. Empty means every measure, and `from` means only "Where all the money comes from". No other column changed. It has three new rows, which makes 26 notes.
- In the zip, `2019-2026.notes-on-years.csv` has the same column, after `source` and before `produced_on`. The planner agreed to this.
- `mappings/program-scope-changes.csv` has one row fewer, which leaves 12 moves.
- `mappings/program-book-net.csv` is new. It holds no amounts.
- In `mappings/service-functions.budgetpedia.csv`, row S043 has a new reason, source and status. Its group didn't change.
- The dashboard's `common.json` has two new keys, `corporate_accounts` and `book_net`.

**The reason for S043.** The Brief asked for a proposal. Henrik approved one through the planner on 2026-12-24 ("yes, both approved"; the record is in `sessions/agenda.md`, commit f344179), so it's in: "The service of the same name under P12 (S028) is in this group in the 2021 model. This is a single row of $0.04 under P19 in 2026, not a move." Its source cites `working/2026.operating-budget.csv` in place of the list of moves.

**Check results.** Checks 1 to 6 are one script, `node ai-scripts/check_all_money.mjs`, which can be run again. It passes on d383c30. The browser checks ran in headless Chromium, with GoatCounter blocked and nothing else requested from outside this Mac. All of them ran again on the build from d383c30, except the pictures and the four extra phone sizes in check 9, which say so.

**What ran on e641563, and what didn't.** The type check, the linter and the build ran (check 10), and so did the checks of the note: 18 views, their downloads and citations, About, and four link round trips ("The note under a filter", below). Checks 1 to 7, the other links of check 8, the keyboard, the right edge, the measurements table and printing did not run again. The commit adds 12 lines to `model.ts`, which make the note's sentence, and changes no other line of it. `allmoney.ts`, the data and the mappings are as they were. The rest of the commit is where the sentence shows in the two new measures, and one sentence of About.

1. **Every row is used once.** 151,417 rows in the eight years, each in exactly one part: 19,434 in 2019 (54 programs), 17,788 in 2020 (58), 17,133 in 2021 (59), 19,724 in 2022 (59), 20,137 in 2023 (59), 18,595 in 2024 (59), 20,562 in 2025 (60) and 18,044 in 2026 (60). For every program and year, the count and the dollars equal the program's rows in `output/{year}.normalized-budget.csv`.
2. **The two bars are equal.** 3,388 selections in the eight years: 1,658 with no filter, 1,586 tax-supported and 144 rate-supported. The largest difference between the two bars is $0.000001. No part is negative.
3. **The remainders** of all programs add up to zero in each year, to within a dollar. All 468 program-years equal the CSV in `notes/`, to the cent.
4. **The budget books.** Of the 468 program-years, 419 are within $50,000 of the net budget in that year's book. The largest difference among them is $685.
   - 410 are beside the program's own name. 9 are beside another name, which `mappings/program-book-net.csv` gives: "Environment & Energy" in 2022 (P19); in 2025 "City Manager's Office (Excluding FIFA)" (P10), "Parks, Forestry & Recreation" (P39), "Integrity Commissioner's Office" (P25), "Policy, Planning, Finance & Administration" (P40), "Social Development, Finance & Administration" (P43), "Office of the Chief Information Security Officer" (P35) and "Fire Services" (P21); and "City Manager Services (Excluding FIFA)" in 2026 (P10).
   - 24 differ by more than $50,000. Four differ by the subsidy to Toronto Community Housing, which the book lists on a line of its own: Shelter, Support and Housing Administration (P42) by $243.4M in 2019 (PDF p. 158), $251.0M in 2020 (p. 101) and $251.0M in 2021 (p. 100), and the Housing Secretariat (P02) by $272.8M in 2023 (p. 98). Two match only as a pair: in 2022 the Housing Secretariat is $404.7M over and Shelter $129.4M under, and together they are within $232 of the subsidy of $275.3M (p. 98). The other 18 are Solid Waste (P44), the Parking Authority (P51) and Toronto Water (P58) in 2021 to 2026. There the book gives what each puts aside for capital or pays as a dividend, and our remainder is zero or close to it. In 2026, for example, the book has −$1,111.7M for Toronto Water (p. 263), −$6.2M for Solid Waste and −$61.1M for the Parking Authority.
   - 25 can't be compared. Non-Program Taxation Tax Levy (P32) isn't in any book by that name (8). The three programs above are listed without a figure in 2019 and 2020 (6). The Toronto Atmospheric Fund (P47) isn't listed, or has no figure, in 2020 to 2026 (7). Transit Expansion (P60) has no figure in 2021, and CreateTO (P15) has none in 2024 to 2026 (3).
   - So the words "it matches the program's net budget in the City's budget book" show for 419 program-years, the Toronto Community Housing sentence for 4, and a sentence of its own for the 2022 pair, which Henrik approved. Everything else says only "We work it out." The mapping file records these 425.
5. **The parts** equal the mock-up's: 21,090 figures, in 570 of its 571 selections and years. The other is CreateTO in 2025, where the costs add up to zero and the bar is empty. The mock-up's $1.4M there comes from a rounding error.
6. **The comparison table.** 3,352 selections, under By program and both By org units groupings. Each table starts from the figure that the Revenues or Expenses measure shows, and adds up to its bar. The largest difference is $0.000086. 54 have refunds of $5,000 or more, 54 have costs below zero shown as money coming in, and 3 take money from other City programs off the costs. In 544 lists with 3,256 bars, the two bars of every row are equal and no part is negative.
7. **Nothing else moved.** Against a copy of 1.2.1, served beside the build (d383c30):
   - **What the pages say.** 65 links to the four measures that exist and to the staffing measures. For each of the four: One for the whole City, Shelter, Toronto Water, Non-Program Expenditures, a group, By functions and the whole City by program; Compare, 2026 with 2021, and Trend for the first three (52 links). The other 13 have a filter, 2026 dollars per 100,000 people, By inputs, 2019, the staffing measures or no measure named. For each link I compared the outliner, every panel's words, the notes at the foot, every "Download the table", the downloaded rows and the citation: 595 items, with the build's date and commit taken out. 552 are identical, and 36 links are identical in every item. Of the 127 downloads (55.9 million characters), 118 are identical. The 43 items that differ have only added lines: the sentence under net cost (9 One panels; 15 Trend panels, downloads and citations; 4 measurements panels in Compare and their 4 downloads), the new note on shelter funding (15 places) and the new note on court fines (7 places). No figure differs.
   - **The charts' drawings.** 11 views at five sizes, which is 150 charts, each compared character for character. At 1280 × 900 and 820 × 1180 it's the chart on the screen. At 320 × 568, 390 × 844 and 844 × 390 it's the copy that printing and "Save the chart" use. 50 of the 55 are identical. The other 5 are the trend of net cost at each size, which has the new sentence under its title.
   - **Compare's measurements table** at 1280, 1024, 820 and 700 pixels wide: 170 cells in three views at each width, and no cell's box differs.
8. **Links.** 38 round trips: open an address, copy the link, open the copy and compare the two pages. 36 are the same, with no page errors, and the other two are explained below. This ran on the build from d383c30.
   - **18 new addresses** open what they name. The whole City is $18,621.8M under both measures; Shelter $784.7M; Toronto Water in 2021 $1,391.6M; City operations $10,799.9M; the corporate accounts $9,151.2M; the rate-supported programs $2,221.2M; Compare, 2026 and 2021, $18,621.8M and $13,487.8M. A Compare link that doesn't name B opens the same selection a year earlier.
   - **5 views made by clicking.** Four give links that reopen them. In the fifth, my test's click on a program in the Agencies list timed out, which is the first of the two. The keyboard check does the same steps (Agencies, Large agencies $5,315.5M, Toronto Public Library $296.1M), and its link reopens the same page.
   - **15 addresses that the two measures can't show as asked.** 14 are By inputs, By functions (ours and the City's), a service, a step below a program, three in Compare (B is a service, A is a step below a program, both under By functions), four in Trend (By functions, By inputs, a service, a breakdown by inputs), the staffing measures, and "Show: Chart" with a breakdown. Each opens the ordinary measure, with its reason, and the copied link is for what's really shown. The other names "Corporate accounts" under the rate-supported filter, which leaves them out. The page shows the filter's total, and the copied link is rightly the total's own, so it isn't the address that was opened. That is the second of the two (see "Left out").
   - **4 unknown measures** (`flows`, `sankey`, `all`, `FROM`) each say "This link asks for a measure that the dashboard doesn't have, so it shows expenses."
   - **The old links** are the 65 of check 7. They open what they did in 1.2.1.
   - **On e641563,** four more round trips under a filter, all the same: the tax-supported programs' "comes from" ($16,572.3M), the rate-supported programs' "goes" ($2,221.2M), the tax-supported programs' Trend, and the rate-supported programs in Compare, 2026 and 2021 ($2,221.2M and $1,852.6M). The copy has the note as often as the page that it was copied from.
9. **By eye, the keyboard and the right edge.**
   - **Pictures.** I looked at Shelter, Toronto Water, Toronto Building, Non-Program Expenditures, the corporate accounts, City operations, the whole City and the whole City in 2021, each at 1280 pixels and on a phone 360 wide, and at the Trend at 360 and 320, where the totals read "12.5B" to "18.6B". Nothing was cut off or overlapping. These were of the build from aff0f56. The commits since change only the words under a filter and the parts under a dollar, so I didn't take them again. Of the note under a filter I looked at three pictures of e641563: the tax-supported programs at 1280 pixels, the rate-supported programs at 320, and their Trend at 360. The note sits with the other notes, in the same small grey type, and wraps inside the page.
   - **The keyboard,** on the build from d383c30, with no page errors. Tab reaches each bar, which gets a 3-pixel outline, and its label for a screen reader lists every part with its amount and share. The arrow keys move from part to part and show each one's words, without scrolling the page. Escape hides the words and the focus stays. A name in the list takes the focus, and Enter selects it. The Measure list takes typing. In Trend the eight columns take the focus in turn, and in Compare so do panel B's bars.
   - **The right edge,** in 9 views of the charts that exist, at 320 × 568, 360 × 740, 390 × 844 and 844 × 390: 52 charts with text. In 1.2.1, 29 are at fault (13 at 320, 10 at 360, 6 at 390, none at 844). The most that is cut off is 21 pixels, the worst overlap of two texts is 33.9 pixels, and 707 names are shortened with "…". In the build from d383c30, none is at fault, the least gap between two texts is 5.6 pixels, and 61 names are shortened, all at 844. At four more sizes (430 × 932, 568 × 320, 667 × 375, 740 × 360), measured on the build from aff0f56: 1.2.1 has 4 charts at fault, by 1.3 to 5.5 pixels, and 374 names shortened; the build has none at fault and 118 shortened.
   - **The measurements table** doesn't scroll sideways at 320, 360 or 390 pixels, in six views with 10 tables (d383c30). In 1.2.1 it scrolled by 1 pixel at 320 in two of them.
10. **The scripts and the build pass.** `scripts/check_organization.py`: 62 codes, 469 name-years and 469 placements, all matching `working/`. `scripts/export_dashboard.py`: 26 notes on years (21 breaks, 5 periods). `scripts/export_all_years.py --check`: 151,417 rows, 26 notes, 12 moves, every check passes. `npm run build`: the type check passes and the build is from a clean tree at e641563. The linter gives 25 warnings and no errors. That is one fewer than at d383c30, because `Money.tsx` no longer exports the old sentence's function beside its component. The three scripts ran at d383c30 and not again. No file under `mappings/`, `output/`, `working/`, `data/`, `docs/` or `scripts/` has changed since then.

Three more, which the Brief doesn't number:

- **The colours.** I ran the `dataviz` skill's checker on both bars' fills. Every pair passes for colour-blind and normal vision. Four fills have less than 3:1 contrast with white (`#f2a600`, `#c49ef0`, `#f47230`, `#00b894`), which is why the table is always shown. The grey for "Refunds of taxes and fees" (`#8a96a1`) fails the checker's test for a colour that is too grey to count as a hue. It's the Brief's colour, and it is meant as a neutral.
- **Printing** (Save as PDF), in seven views: the whole City, Shelter, Compare, Trend and net cost at desktop width, and the whole City and Trend from a phone. The bars keep their fills, no control or pointer words are printed, the heading names the measure, and the citation is there with "Taxes and general revenue is Budgetpedia's calculation." The page's title is the selection's name, as for the other measures. I looked at eight of the pages as pictures.
- **The note under a filter,** on the build from e641563, with no page errors: 18 views, 14 at 1280 pixels wide, two at 360 and two at 320.
  - **Where it shows.** 11 views have it, once in each panel that shows a filter's total, which makes 12 notes: One panel, both Compare panels, Trend, and the top of By org units. 7 views don't have it: a program or a group under a filter, Expenses and the trend of net cost under a filter, and no filter. The words are Henrik's, letter for letter. Every one is below its panel's table and none is under a title. In One and Compare it follows "Most taxes go into one pool…", and in Trend it comes before the notes on years. The old sentence is nowhere.
  - **The page.** Nothing scrolls sideways at 1280, 360 or 320 pixels, and the note ends at least 47 pixels inside the right edge.
  - **Downloads.** The 14 desktop views have 18 downloaded tables. The 8 that belong to a panel with the note end with it, once, as a comment line, and their first line doesn't have it. The other 10 don't have it, among them the two measurements tables of Compare.
  - **Citations.** None of the 16 has it.
  - **About** has the sentence once, in "A group, and the whole City", and its version line reads "built December 24, 2026 (2), from commit e641563".
  - **The figures bear the note out in every year.** The two totals together are more than the whole City's by $148.4M in 2019, $153.8M in 2020, $108.9M in 2021, $101.8M in 2022, $112.7M in 2023, $123.6M in 2024, $133.8M in 2025 and $171.8M in 2026. That is 0.7% to 1.2% of the City's total. In 2026 it's $16,572.3M and $2,221.2M against $18,621.8M. Each year's amount is the tax-supported programs' line "From other City programs", to within 51 cents. I took these from the three Trend tables that the check downloaded.

**What the brief got wrong**

- **"The category `Development charges`"** in part 1's table is our adjusted category (`adj_category`), not the City's category name.
- **Step 5** only gives the mock-up's figures when it's applied to each kind of cost in turn, after first testing whether the costs are below zero in total.
- **The three rate-supported programs don't match the budget book** in 2021 to 2026 (check 4), though pbrief-017 says that they do in 2026. They get "We work it out." alone.
- **"Because charges and taxes don't all cancel"** (part 1). In the three years I looked at, the taxes do cancel under either filter. What doesn't is the charges and the dividend between the two sets of programs. Henrik's note says the same: "money that one group pays the other".
- **The corporate accounts' note.** Its $6,917.7M holds under By org units, where the four accounts are one group. Under By program each account has a bar of its own, and together they pass on $8,104.5M, because one account also uses money that another collects. That view needed other words (see the decisions).
- **The mock-up's comparison table** has one balancing line. It also covers costs below zero, and it's negative for the whole City in 2021. Here it's split into lines that each have a name.
- **About has no list of changes,** so there's no line for 1.3.0.
- **The Facilities Management exception** was also in `scripts/export_all_years.py` and in a phrase of the guide, beyond the two places that the Brief names.
- **Check 7** expects no difference but the line under net cost. The two new notes on years also show under the four measures that exist, as part 5 intends, and the date of the groupings changed.
- **The phone faults.** `index.css:364` had moved to about line 436. A `column-gap` of 4 pixels alone left the table 4 pixels too wide, and didn't help a long word such as "Administration". In 1.2.1 the table scrolled by 1 pixel, not 2. The axis number that loses pixels sideways didn't show in my views at 844 pixels. It showed at 667 × 375.

**Left out, and why**

- **"Save the chart"** for the new bars. They are drawn by the page itself, not by the charting library, so there is no picture to save. Save as PDF prints them, and "Download the table" has every figure.
- **The front page.** It was out of scope, and it doesn't mention the new measures.
- **CLAUDE.md.** The planner made the change (f344179).
- **The notice for a selection that a filter leaves out.** A link that names "Corporate accounts" under the rate-supported filter opens the filter's total, and says "so this shows the whole City". The words are from 1.2.1, and apply to every measure, so I left them.
- **Where the keyboard's focus goes after Enter on a name in the list.** It returns to the top of the page, because the list is drawn again. The table that exists does the same in 1.2.1, so I left it.

**Decisions that Henrik has made** (2026-12-24; the record is in `sessions/agenda.md`, commit 88688ea)

The first Report asked for six decisions. Four are settled.

1. **The sentence under the Programs filter.** Mine is out, on the page and in About. Henrik's sentence is a note below the figures and a sentence of About (e641563).
2. **The corporate accounts' note under By program** stays as built: "The City collects its taxes in the corporate accounts. A bar marked “(own use)” shows only what that account uses itself. The other $8,104.5M is in the bars of the programs that use it." The Brief's words fit By org units, where they still show.
3. **Which COVID-19 note three corporate accounts show** stays as built. The note that exists follows the rows on the line "Expected COVID-19 support", so it shows for the whole City, the corporate accounts as a group, and Non-Program Revenues, which has those rows. The other three accounts, selected alone, show the new note, like any program.
4. **The grey** for "Refunds of taxes and fees" stays the Brief's colour.

**Decisions still needed from Henrik**

1. **To judge on a phone:**
   - names above the bars in the charts that exist, when the chart is under 380 pixels wide. A bar then takes about 42 pixels of height, against 24;
   - sideways, those charts keep their usual layout, and long names are still shortened with "…";
   - the Trend's totals, shortened to "18.6B" and the like, with the line "The totals above the columns are rounded to fit. The table has the exact figures.";
   - in Compare, panel A has an empty space below it when panel B is longer;
   - printed from a phone, the new measures keep the phone's layout, which takes 8 pages for the whole City against 6 from a computer.
2. **When to deploy,** after the review.

**Choices of mine, beyond the Brief**

- **Where the arithmetic is.** In a new file, `allmoney.ts`, not in `model.ts`. The rule is kept: the components add nothing up.
- **The corporate accounts** come from the group "Corporate accounts" in `mappings/program-organization.csv`, through the export. There's no new mapping file for them.
- **The control is named "Bars",** with "Dollars" and "Percent of each bar". "Show" and "Break down" are greyed out, each with its reason.
- **Reasons and messages.** For By functions: "This measure covers whole programs, and the groups under “By functions” hold services." For Compare: "Both A and B have to be whole programs or groups of them." For an unknown measure: "This link asks for a measure that the dashboard doesn't have, so it shows expenses."
- **The comparison table's lines,** such as "Refunds, shown here as money going out" and "Costs below zero, shown here as money coming in".
- **Other words:** "To general revenue is what a program has left once everything that it uses is counted. We work it out."; and "There is nothing to show: the selection's costs and the amounts taken off them add up to zero."
- **The pool sentence** shows for every selection, even a program that uses no taxes, because the Brief says "Always".
- **Notes on years** show in Compare and Trend, as for the other measures.
- **"Less money that moves between them"** shows only in dollars, and only above $50,000.
- **A part shows from one dollar up** (d383c30). The City's 2019 rows for Solid Waste Management Services (P44) add up to 52 cents more revenue than expense, so its remainder is −$0.52. Before this, that was a line "To general revenue" of $1 in its "goes" table for 2019, with the sentence on that part, and a row of "$0.0M" in its Trend and in the rate-supported programs' Trend. A part showed from 50 cents up. What the rule changes is all in 2019:
  - Solid Waste Management Services, with or without a filter: "To general revenue" of $0.52, in a bar of $362,373,819.07.
  - Under the rate-supported filter, the three selections that hold it: "To general revenue" of $0.51. They are City operations and the area below it ("Infrastructure and Development Services", or "Infrastructure Services" in the 2026 grouping), both $1,671,025,910.33, and the filter's total, $1,838,163,508.11.
  - Under the tax-supported filter, the total has a remainder of $0.51. It had the sentence "Taxes and general revenue is what a program needs once its other money is counted." for that year alone. No part of its bars changes.

  The rule only decides what is shown. No total, part or remainder is changed, and the output of checks 1 to 6 is the same as before it, character for character. `node ai-scripts/check_all_money.mjs` now ends with a list of what is left out: in check 2's 3,388 selections, 23,501 parts are shown and 109 of half a cent or more are not. The largest is $0.52, and no bar loses more than that. The 11 parts and one remainder above are the only ones of 50 cents or more. A selection is counted once for each grouping that has it, which is how these make 11. No row of a list has a total between 50 cents and a dollar.
- **The note under the Programs filter** (e641563). The words are Henrik's, and these are mine:
  - **Where it shows.** Only for the filter's own total, where the sentence it replaces showed. A program or a group under a filter doesn't have it, and nor do the four measures that were there before.
  - **In a downloaded table** it is the last line, as a comment that starts with "#". The corporate accounts' note goes there too. The first line, which describes the table, no longer has it.
  - **In a citation** it isn't there. A citation has no notes, only "Taxes and general revenue is Budgetpedia's calculation."
  - **The two names in it** come from the filter's values in `mappings/filters.csv`, the default one first, so the code names no group. A filter that doesn't have exactly two values gets no note.
  - **In Compare,** each panel that shows a filter's total has it. The measurements table below them doesn't.
- **The share-of-City row** in the measurements table has this note: "Money that moves between programs is in each program's bar, but not in the whole City's. So the programs' shares add up to more than 100%."
- **In the measurements table,** a part too small for the table's unit is shown in dollars.
- **The Trend** has its Break down as "By part", with By inputs greyed out. Its table shows "$0.0M" where a part has nothing in a year. Its line of words ends with "Taxes and general revenue is Budgetpedia's calculation.", so the download and the citation carry it.
- **The list on the left** shows Revenues or Expenses beside each name under the new measures.
- **The keyboard.** Each bar is one stop for the Tab key. The arrow keys move from part to part, and Escape puts the words away.
- **On a phone,** the indented lines, the comparison table and the list's table are all kept.
- **In the charts that exist, on a narrow phone:** names and amounts can be tapped, text has a white edge where it crosses a bar, the amount of a bar below zero sits to the right of the zero line, and an axis number near either end is set against its tick so that it stays whole.
- **In the measurements table at 320 pixels:** gaps of 4 pixels with 4 more after the last column, and long words break at a syllable.
- **The guide to the all-years table** has a sentence on the `measures` column.

**Not checked:** a real phone, an iPhone, Safari or Firefox. A screen reader itself wasn't tried, only what the browser hands to one: the bars' labels, the tables, and the words that are announced when the arrow keys move. Everything was in headless Chromium.

**What the skill should learn**

- **Before writing a Report, read the Brief line by line against the build.** A requirement that no numbered check names is the easy one to miss. Here it was a sentence in part 1 and a row of a table in part 3.
- **A claim that a figure "matches the City's" needs a test of every case, with the names checked, and a mapping file that records where it holds.** Then the page says it only there. A check of the larger amounts on the right pages wasn't enough.
- **A grouping that the arithmetic uses comes from a mapping file, through the export.** The list of corporate accounts was already there as a group of the Organization lens.
- **Run a layout check first on the version that has the fault.** If it doesn't find the fault there, it can't show that the fault is gone.
- **When a scripted check fails, find out why before changing the code.** Every failure in the link and keyboard tests here was the test's own.
- **To show that nothing else moved, set aside what must differ first** (the address, the dates, the drawing's internal numbers), then list every remaining difference line by line.
- **In a browser test, wait after a click or a key before measuring.**
- **Rebuild the all-years zip once,** when the notes are final.
- **Test the smallest amounts in the data, not only the largest.** A few cents that the City's rows are out by become a line of their own unless the page has a floor for what it shows.
- **When a change comes after the checks, say which checks ran on which commit.** Run again the ones that the change touches, and name the ones that didn't run, with the reason.
- **A sentence that sums up several years needs every year tested.** "A little more" was checked against all eight years, not the three that I had looked at.

## Review

**Result: passes. Nothing has to be fixed before the deploy.** The figures are right. My own recomputation from `output/` gives the dashboard's figures to the cent for 467 of the 468 programs and years. The other one differs by $0.7M (finding 1). The four measures that existed haven't moved. One count in the Report is wrong (finding 2). The other findings are small, and most are about layout. Reviewed 2026-12-24 by a fresh session (Claude Fable 5.2). No usage reading was taken.

**How I worked.** I reviewed the built copy of e641563 in `web/public/dashboard/`, served on this Mac on port 5197. Its files name version 1.3.0 and commit e641563. I wrote my own scripts for headless Chromium, and blocked every request outside the page's own address, so no visit was counted, here or on the live site. All the browser work was finished by 17:58 EST, before the time that Workboxes had cleared ran out at 18:15. For the figures I wrote my own code from the Brief's table and its five steps, ran it over the rows in `output/{year}.normalized-budget.csv`, and compared the results with 851 tables downloaded from the dashboard. I read `allmoney.ts` only afterwards, to explain what differed. I haven't read the agenda's notes on Henrik's own trial on a phone.

**What I checked: the figures**

- **Every row is used once.** 151,417 rows in 468 programs and years, each in exactly one part of the Brief's table. The counts by year are the Report's.
- **Programs.** For 467 of the 468, every part of both bars, both totals and both comparison tables equal the downloaded tables to the cent. The two bars are equal and no part is negative. The other is Transit Expansion in 2020 (finding 1).
- **The remainders** of all 468 equal the CSV in `notes/` to the cent. In each year they add up to zero, to within 41 cents.
- **Groups and lists.** 204 selections: the whole City by program and by org units, every group, area and agency, and both filters, in all eight years. Their 164 lists have 2,064 rows, 64 of them "(own use)". All agree to the cent, apart from Transit Expansion's row in 2020, findings 3 and 4, and a few amounts under a dollar that the page leaves out, as the Report says.
- **The corporate accounts' note.** The amount passed on is right in all eight years, in both lists: from $5,738.7M in 2019 to $8,104.5M in 2026 by program, and from $4,360.4M to $6,917.7M by org units.
- **Trend, 2026 dollars, per 100,000 people, and percent.** 140 Trend tables with 7,111 figures: every 2026 program under both measures, three groups, both filters, and the whole City in each unit. All agree but Transit Expansion's four figures for 2020. So do 32 One panels of the whole City, in 2026 dollars per 100,000 people and in percent. The price index and the population for 2019 to 2025 equal the tables in `data/summaries/`. The 2026 values are the estimates that the dashboard already discloses.
- **Compare's measurements.** For one pair (the Toronto Transit Commission's conventional service and Toronto Employment and Social Services, 2026), the totals, the difference, the change in percent, the shares, the amounts per 100,000 people and each part's row equal my figures. I read them from the page.
- **The budget books.** For all 419 programs and years that `mappings/program-book-net.csv` calls "matches", the page of that year's book has the program's name, or the label that the mapping gives, with a figure within $1,000 of my remainder. None of the 43 programs and years that the mapping leaves out has one. The six Toronto Community Housing cases are right, with the subsidy on the page that the Report cites: $243.4M, $251.0M, $251.0M and $272.8M, and in 2022 the two programs together within $232 of the subsidy.
- **The three new notes on years** are in `mappings/trend-notes.csv` letter for letter as approved, and no other row changed. Their figures are right from `output/`: $1,519.0M, $1,399.1M and $932.8M of expected COVID-19 support, all in Non-Program Revenues; $11.2M and $311.2M of federal support in the shelter division in 2024 and 2025; the $250.3M row (2024, row 5218, Other Recoveries); and fines of $97.5M in 2024 and $28.2M in 2025 in Court Services, against $102.5M and $219.5M in the corporate accounts, all of it in Non-Program Revenues. The 2025 budget book has the two lines that the court note relies on: Court Services' revenue falling by $69.3M (PDF p. 106), and the penalty system (p. 111).
- **Which notes show.** A program's "comes from" Trend shows the new COVID-19 note. The whole City, the corporate accounts as a group and Non-Program Revenues show the one that existed. No view shows both. Shelter's "goes" Trend shows neither.
- **The note under a filter.** The two filters' totals are more than the whole City's by $101.8M to $171.8M in the eight years, which is 0.7% to 1.2%. So "a little more" holds in every year. My figures equal the Report's.
- **The mappings and the guide.** `program-scope-changes.csv` has 12 rows, and only the Facilities Management row is gone. The reason for S043 is the approved one. The guide says 26 notes and 12 moves, and explains the `measures` column.
- **The scripts.** `node ai-scripts/check_all_money.mjs`, `scripts/check_organization.py` and `scripts/export_all_years.py --check` pass, with the Report's numbers, and leave the tree clean.

**What I checked: in the browser**

- **By eye.** 16 pictures at 1280 pixels, and One, Compare and Trend on a phone at 360 and 320. The layout follows the Brief, with nothing cut off or overlapping. The amounts are the Report's, such as $18,621.8M for the whole City and $784.7M for Shelter.
- **Measured.** 187 views at seven widths, from 320 to 1280 pixels. No page errors. On phones no text is partly hidden, and the page doesn't scroll sideways (see finding 5 for the list's table).
- **The right edge of the charts that existed.** 56 views at the four phone sizes. The live 1.2.1 has an amount cut off, or touching its name, in 16 of them. The most that is cut off is 19 pixels. 1.3.0 has neither in any view. The measurements table doesn't scroll sideways at 320, 360, 390 or 844 pixels.
- **Nothing else moved.** 38 links to the four measures that existed, against the live 1.2.1. All 36 downloaded tables and 5 downloads of rows are the same, apart from the address. The pages' words differ only in what was meant to change: the two new names in the Measure list, the sentence under net cost, the two new notes on years, the date of the groupings, and a soft hyphen in "Conventional".
- **Colours.** Every part has the Brief's colour.
- **The keyboard.** Tab reaches each bar, the left and right arrows move from part to part, Escape clears, and Enter on a name in the list selects it. In Trend the columns take the focus.
- **Pointer and touch.** At 360 pixels, tapping each part shows its name, amount and percent inside the screen.
- **Links.** Five views made by clicking reopen from their copied links with the same words. The 12 selections that I tried which the measures can't show each open the ordinary measure with its reason, and the title names the measure really shown: By functions in both groupings, By inputs (two), a service (two), a step below a program, two in Compare and three in Trend. A Trend link that asks for a breakdown by inputs keeps the measure, and says "By inputs: this measure has parts of its own." Three unknown measures show expenses, and say so.
- **Citations and rows.** The citation has "Taxes and general revenue is Budgetpedia's calculation." "See the rows" lists all rows, with the sentence that taxes and general revenue has none of its own.
- **Printing.** The whole City's PDF from a computer has 6 pages, complete and right. In seven views nothing is wider than the printed page (see finding 6).

**Findings, by importance**

1. **Transit Expansion in 2020 has two bars of $0.7M, though its costs add up to −37 cents.** Its rows are $5,517,401.77 of direct service costs, −$6,222,841.62 of offsets and $705,439.48 of outsourcing. The Brief's step 5 says that costs below zero in total are money coming in. Read that way, 37 cents come in, which is nothing to show. The build moves each kind of cost below zero instead, and leaves the kinds above zero as costs. So it shows $705,439.85 as "Fees and other revenue of its own", which the program doesn't have, and $705,439.48 going to outsourcing. In 2021 the same program's costs add up to exactly zero and its bars are empty, so 37 cents make the difference in its Trend. The approved mock-up has the same $0.705M, and the Report says that step 5 was fitted to the mock-up, but not what follows from it. It's the only program and year where the two readings differ. I suggest the Brief's reading: take the kinds of cost off each other first, and count only what is left below zero as money coming in.
2. **The Report's count of where the budget book sentence shows is wrong.** It says that "it matches the program's net budget in the City's budget book" shows for 419 programs and years. On the page it shows for 382, because the sentence is only written when the remainder is a dollar or more. For 28 the program has money left over: Non-Program Revenues and Toronto Building in all eight years, Court Services from 2019 to 2024, Arena Boards of Management in 2019, 2020 and 2023, and Exhibition Place in 2019, 2020 and 2026. They say "To general revenue is what a program has left once everything that it uses is counted. We work it out.", though the amount matches the book's net figure there too. For 9 the remainder is zero, and neither sentence shows. Nothing false is on the page. But About says "the panel says so where it does", which isn't so for these 37.
3. **An area with one program isn't netted.** Under By org units, the area "City Manager" holds one program in 2019, 2025 and 2026. The Brief's step 1 nets the charges of a group. The build shows this area as it shows the program: in 2026, $4.9M from other City programs and $74.1M to them, in a bar of $274.6M. Netted, the bar would be $269.7M. The difference is $0.2M in 2019 and $4.2M in 2025. The approved mock-up does the same, and the area's bar equals the page of its one program, so I'd leave it. The Report doesn't mention it.
4. **The line "Less money that moves between them" can have amounts that add.** In the whole City's list by program for 2026, it has +$158.1M under provincial and federal support and +$404.0M under reserves, beside −$382.9M and −$680.3M. The table adds up. The plus amounts are support and reserves that Non-Program Revenues passes on: they are left out of its "(own use)" bar and show in the programs' bars as taxes and general revenue. A reader may wonder how a line named "Less" adds. Also, the list of "Other agencies" in 2022 adds up to 23 cents more than its group and has no such line, because the line shows only above $50,000.
5. **The list's table scrolls sideways inside its own box.** On a phone it does so by 303 to 550 pixels at 360 wide and by 343 at 320. It also does at 768 to 1024 pixels wide under "Where all the money goes" (by 223 to 256), and in Compare at 1280 (by about 200). The page itself doesn't scroll, which is what the Brief asks, and a comment in the style sheet says that the box is meant. cbrief-054 removed the same thing from the measurements table, so it's for Henrik to judge.
6. **Printed, the list's table under "Where all the money goes" breaks names in the middle of a word,** such as "Commis sion", "Childre n's Service s" and "Outsourcin g" in a heading. It has nine columns. Every figure is whole.
7. **A long name in the list is shortened with "…"** on the screen and in print, as in "Office of the Chief Financial Officer and Tre…". The table below it has the name in full.

**Small notes**

- **Up and down arrows on a bar scroll the page,** as the browser does by default. The Report says that the arrow keys don't scroll it, which is true of left and right, the two that move along the bar.
- **A part too small to draw can't be pointed at or reached with the arrows,** such as Shelter's $0.3M of fees. It's in the table and in the bar's label for a screen reader, as the Brief asks.
- **A service opened with `measure=from`** is cited as Revenues, rightly, but the link with it still says `measure=from`. It opens the same view.
- **A group's sentence says "a program":** "Taxes and general revenue is what a program needs once its other money is counted."
- **The notice for a selection that a filter leaves out** is wrong in two ways. Toronto Water under the tax-supported filter says "which isn't in the 2026 budget, so this shows the whole City". It is in the budget, and the page shows the filter's total. The Report lists this as left alone, since the words are from 1.2.1. It should be mended in a later brief.
- **At 768 to 900 pixels wide the page scrolls sideways** by 100 to 232 pixels. The Expenses measure does the same, so it isn't from this brief.
- **The Brief says that its rules gave the mock-up's figures for all 571 selections.** On my reading of steps 1 and 5 they don't in findings 1 and 3. The build follows the mock-up there, not the Brief's words.

**Not checked**

- A real phone, an iPhone, Safari or Firefox, or a screen reader itself.
- A clean build of e641563 against the built copy. I checked only that the copy names the version and the commit, and that its figures equal mine from `output/`.
- In Compare, panel B's download and the download of the measurements table. My script took only panel A's.
- By org units with the 2026 grouping applied to earlier years, in my own comparison. The brief's script covers it, and passes.
- The linter and the type check, which need a build.

**Before the deploy**

- The Report's own steps stand: change the front page's "Last updated" line, commit, and build again.
- None of the findings changes a figure by 1% of a main line, so none has to wait for a fix. Findings 1, 2 and 4 to 6 could go in the next dashboard brief.
- Rule 8 says to fix wrong labels whatever their size. Three are wrong here: the "fees" of finding 1, About's sentence in finding 2, and the filter's notice. Each needs a decision or a build, so they belong in that brief, not in a review.

**Questions for Henrik**

1. **Transit Expansion in 2020 (finding 1):** show nothing, as in 2021, or keep the $0.7M bars of the approved mock-up? I suggest showing nothing.
2. **The budget book sentence (finding 2):** should a program with money left over also say that its amount matches the City's budget book, where it does? If not, About's sentence needs a small change.
3. **The list's table on a phone (finding 5):** is a table that scrolls sideways in its own box acceptable there?
4. **Can the fixes that follow go into cbrief-057,** or a brief after it, with the mid-word breaks in print (finding 6) and the filter's notice?
