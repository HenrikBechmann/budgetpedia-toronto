# Dashboard wording for Henrik's approval

Every sentence and label that a reader sees on the dashboard, as of commit 97ec1e1 (2026-12-22). **Approved by Henrik on 2026-12-22 ("all agreed"), with every ⚑ suggestion as written** (cbrief-035 decision 10, cbrief-036 decision 7). The changes are made by [cbrief-037](../sessions/cbrief-037-dashboard-before-deploying.md). Words in `{braces}` are filled in on the screen. The place in the code is given so the change is easy to find.

**How to mark it:** say "ok" for a whole section, or give a number and the new words. ⚑ marks Claude's concerns, each with a suggestion.

**Changed after approval** (Henrik, 2026-12-22): "Per 100,000 people" becomes "Per 100,000 population" everywhere (items 12, 24, 29 and 36). Made after cbrief-037.

## Must add before deploying

1. ⚑ **The credit and the draft notice are missing.** The rule is to credit Budgetpedia and Henrik Bechmann by name, and say it's a draft prepared with an AI assistant. The front page ends with "It's a draft, made with an AI assistant. Separate AI sessions have checked it, but no separate person has." and "Made by Henrik Bechmann. Budgetpedia isn't part of the City of Toronto." *Suggestion:* the same two sentences in the dashboard's footer.
2. ⚑ **The front page will be out of date.** Its "What's next" says "Next come one table for all the years, and then a dashboard for exploring it here." *Suggestion:* change it when the dashboard is deployed, with the "Last updated" date.

## A. Header, footer and sources (`App.tsx`)

3. Header: "Budgetpedia Toronto" · tabs "Pages", "Overview", "Dashboard". Page title in the browser: "{selection} · Dashboard · Budgetpedia Toronto".
4. Footer: "These are approved budgets, not what was actually spent."
5. Footer: "The figures are pro forma normalized statements: our rearrangement of the City of Toronto's approved operating budgets into ordinary income statements, partly estimated. Statement base: {City of Toronto budgets}. Revenues are shown as positive amounts, except in net cost, which is expenses less revenues, so revenues count there as negative."
6. Footer, one line for each year shown: "{year}: how the figures were made · the statement as a Google Sheet · as an .ods file"
7. Footer: "Groupings as of {December 21, 2026}: the Organization lens and the filters are our groupings, from the mapping files, and can change."
8. ⚑ "Groupings from mapping files not yet committed" and "…, with changes not yet committed" (`model.ts:257–258`) appear only while a mapping file has changes not in git. *Suggestion:* keep it as a safeguard, but the deploy must never show it.
9. "Loading…", "Could not load the dashboard data", "Could not load {year}", "… Try reloading the page."

## B. Settings bar (`App.tsx:223–260`)

10. "Settings" · "View": "One panel", "Compare A and B", "Trend".
11. "Measure": "Expenses", "Revenues", "Internal transfers", "Net cost (expenses less revenues)". Greyed reasons: "Trends show the lines of the statement", "Set by the type selected on the left".
12. "Dollars": "Of each year", "{2025} dollars" · "Per 100,000 people".
13. "Programs": "All", "Rate-supported", "Tax-supported" (the Funding filter).
14. "Show": "Chart", "Table".
15. "Select by" (left) and "Break down by" (right), followed by the lens names "Program", "Inputs", "Organization".
    ⚑ pbrief-012 renames the lenses "By program", "By inputs", "By org units" and "By functions". Then "Select by By program" doubles the word. *Suggestion:* the labels become "Select" and "Break down", or the lens names drop "By" in these selects.
16. "Years": "As published", "In the 2026 structure".
17. "Selecting for panel {A}. Click a panel to select for it."

## C. Outliner, the left side (`Outliner.tsx`)

18. Top row: "City of Toronto". Under a filter: "{Rate-supported programs} › {name}".
19. "Not assigned", for rows with no value at a level.
20. A program with a note has an asterisk. Hover shows its name, then "* Our placement. {note}" where the placement is ours, or "* {note}".
21. Twist buttons: "Open", "Close" (for screen readers).

## D. Panels (`Panel.tsx`)

22. Title: "{selection}: {measure}, by {level}". Under it: "By {level}; click a row to look inside it."
23. Columns: "Amount", "Share", "Total". Units: "Millions of dollars", "Thousands of dollars", "Dollars".
24. Under the chart: "{year} approved budget, {in dollars of each year / in 2025 dollars}{, per 100,000 people}." and "Source: Budgetpedia Toronto, from City of Toronto budgets."
25. Buttons: "See the rows", "Download the table", "Cite". In compare mode: "The outliner selects for this panel" / "Click to select for this panel".
26. Lowest level reached: "This is already the lowest level of this lens." Only one row: "Everything here is in one {level}, so this lens has nothing to split." Empty: "Nothing in this selection for this measure."
27. A name missing in the other year: "{name} isn't in the {year} budget under this name. Names change between years, and matching them is still to come."

## E. Compare A and B (`Metrics.tsx`, `App.tsx:204–209`)

28. "Measurements: A compared with B". Columns: "A: {title}", "B: {title}", "A less B", "Change".
29. Rows: "Share of the City's total" (under a filter: "Share of all {rate-supported programs}"), "Per 100,000 people". The change in share is in "points".
30. "The two years are in dollars of each year, so the difference includes inflation. Choose {2025} dollars to take it out."
31. "A and B measure different things, so the difference has no meaning by itself."
32. "Items are matched by name, so a renamed item shows up twice, once on each side." Markers: "only in A", "only in B".
33. *To come, from follow-up 3:* a one-line note where a share or percentage change is hidden. Suggested: "Not shown: the total is near zero, so shares would mislead." and "Not shown: the earlier amount is negative or under $1 million."

## F. Trends (`Trend.tsx`, `model.ts:334–391`)

34. "Trends", "{2019} to {2026}". The City chart: "City of Toronto: revenues, expenses and operating surplus", with lines "Revenues", "Expenses", "Operating surplus".
35. "The operating surplus is outside revenues less outside expenses." (only where the surplus is charted)
36. Under each chart: "Approved budgets, {in dollars of each year / in 2025 dollars, per 100,000 people}." and "Source: Budgetpedia Toronto, from City of Toronto budgets."
37. Other trend titles: "{name}: {measure}, by {level}, {2019 to 2026}".
38. "As published: each year's figures under that year's own placement. A dash means the {level} wasn't there that year."
39. "In the 2026 structure: each year's figures under the 2026 placement of their program's code."
40. "Charts go down to the {areas}. Here is a table." and "There are more than 8 lines, too many to tell apart by colour. Here is a table."
41. "Charts go down to the statement's lines. Below them, the City's categories change between years, so here is a table of what each year's budget shows."
42. Table note: "As each year's detailed budget labels it. A dash means the label isn't in that year's budget: the amount may be under another name{, and the list of {categories} changes too}."
43. With the Program lens: "Trends follow the statement's lines, or the groups of a lens that places each program by its code, such as Organization. Trends by program name come later: program names and structures change between years, and they need to be matched first." Buttons: "Select by inputs instead", "Select by organization instead".
44. ⚑ "Back-classifying works by unit: each program code is placed where the {2026} structure has it. Services that moved from one unit to another stay with the unit that had them that year: they are not moved back." *Suggestion:* plainer opening: "Placing earlier years in the 2026 structure works by unit: …".
45. "The {n} moves between units recorded so far" (a link to the list) and "… These units have no place in the 2026 structure."
46. "Each year is grouped as that year's summary tables of net expenditures group it, with a few placements of our own, marked * in the tree."
47. Tooltips: "Year", "Item", "Amount".

## G. Dialogs (`Dialogs.tsx`)

48. "The rows: {name}, {year}" · "{n} rows, largest first; the first {200} are shown here, and the download has them all."
49. "Amounts and labels are as in the City's detailed budget: amounts in dollars, expenses positive, revenues negative, and names as published, even where the dashboard tidies them (a stray "z" in front, for example). Rows from the City's file give the file, sheet and row number. The download adds our code for each program (mappings/codes.programs.csv), which stays the same when a program is renamed. Rows marked as our journal entries are our adjustments, each explained on the year's explanation page."
50. Columns: "Program", "Service", "Activity", "City's category", "Sub-category", "Commitment item", "Our type", "Our statement line", "Our category", "Note", "Source", "Amount". Source cells: "{file}, sheet "{sheet}", row {n}" or "Our journal entry {J01}, mappings/{year}.journal-entries.csv". Buttons: "Download all {n} rows (CSV)", "Close".
51. "Cite this figure" · "Copy" / "Copied" · "The link opens the dashboard on this same view. The revision number names the published version of the year's figures; earlier revisions stay public."
52. The citation itself: "Budgetpedia Toronto, pro forma normalized statement of the City of Toronto's {year} approved operating budget, revision {n}. {Measure}, {selection}: {amount}, {in dollars of each year}. Statement base: City of Toronto budgets. {Groupings as of ….} {link} (retrieved {date})."
    ⚑ *Suggestion:* add "Henrik Bechmann" after "Budgetpedia Toronto", per the credit rule.
53. Splitters: "Resize the selection", "Resize the panels", "Drag to resize. Double-click to reset."

## H. Notes from the data files

54. Trend note, 2019–2020, Internal charges (`scripts/export_dashboard.py:64`): "Programs' internal charges, and the recoveries that offset them, are about twice as large in 2019 ($316.1 million) as in 2020 ($157.3 million): in 2020 the City stopped charging between most of its tax-supported divisions. For the City as a whole they net to almost nothing, so this line and the surplus barely change, but a program's costs in 2019 aren't comparable with 2020."
55. Trend note, 2021–2022, To capital and Contributions to reserves: "Before 2022 the City labels the money that Toronto Water and Solid Waste put aside for capital as contributions to reserves ($963.6 million in 2021). From 2022 on, it shows here as money to capital. Add the two lines together before comparing. The surplus doesn't change."
56. Trend note, 2023–2024, same lines: "In 2023 the City labels almost all of its capital from current as a contribution to capital, and from 2024 on as a contribution to reserve funds. Add the capital and reserve lines together before comparing."
    ⚑ "capital from current" isn't explained on the dashboard. *Suggestion:* "almost all of the money it sets aside from operating revenues for capital (capital from current)".
57. Trend note, 2021–2023, Expected COVID-19 support: "From 2021 to 2023 the approved budgets count on COVID-19 support that the City expected from the federal and provincial governments. It is revenue, on a line of its own."
58. Organization lens note (`mappings/lens-notes.csv`, "Who decides the City's structure"): the paragraph on the mayor's powers under Part VI.1 of the City of Toronto Act, 2006, Mayoral Decisions 6-2023, 5-2027 and 7-2027.
    ⚑ Decisions dated November 20, 2026 are numbered "-2027". That may be right, if the City numbers them by the term that began in November 2026, but check it against the decisions themselves before publishing.
59. Filter note, Rate-supported (`mappings/filters.csv`): the paragraph on "Non Levy Operation", the City's "rate supported" wording, the three programs netting to zero from 2019 to 2021, and their surplus of $1,003.4 million in 2022 and $1,179.0 million in 2026.
60. ⚑ Filter note, Tax-supported: "Every program not listed as rate-supported in program-filters.csv." It points readers at a file name. *Suggestion:* "Every program not in the rate-supported group: the programs funded by the property tax levy."
